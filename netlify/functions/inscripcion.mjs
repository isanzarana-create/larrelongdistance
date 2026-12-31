// Inscripción con pago de Ultra Trail Larre®.
// GET                 → estado (abierta/cerrada, plazas libres, cuotas).
// GET ?session_id=…   → estado de un pago concreto (para la página de confirmación).
// POST                → valida, reserva plaza 30 min y devuelve la URL de la página de pago de Stripe.
// El pago se confirma SOLO en el webhook firmado (stripe-webhook.mjs), nunca desde el navegador.
import { cfg, json, rateLimited, readBody, clientIp, pickLang } from './_lib/handler.mjs';
import { randomUUID } from 'node:crypto';
import { insCfg, stripe, isTestKey, validateIns, occupancy, holds, equipoId, reservarHuecos, liberarHuecos, keyOf, docKey, dataPrint, get, getStrict, setStrict, cents, gestionDe, ivaRateId } from './_lib/inscripcion.mjs';
import { newCode } from './_lib/code.mjs';
import { hayClave } from './_lib/cifrado.mjs';
import { prueba, REG_VERSION } from './_lib/legal.mjs';
import { EXCLUIDOS } from './_lib/pagos.mjs';

export const config = { path: '/api/inscripcion' };
const log = (...a) => console.log('[inscripcion]', ...a);
const PAGES = {
  es: { form: '/inscripcion/', ok: '/inscripcion/confirmacion/' },
  eu: { form: '/eu/izen-ematea/', ok: '/eu/izen-ematea/berrespena/' },
  en: { form: '/en/registration/', ok: '/en/registration/confirmation/' }
};
const PRODUCT = {
  es: { individual: 'Inscripción individual', relevos: 'Inscripción en relevos (1 participante)', gestion: 'Gastos de gestión', seguro: 'Seguro de accidentes', seguroDesc: 'Obligatorio para todos los participantes · mediadora: Belsue Mediación de Seguros, S.L.', cancelacion: 'Seguro de cancelación (Belsue)', cancelacionDesc: 'Opcional · se rige por las condiciones de Belsue', desc: 'I Edición · 29 oct–1 nov 2027 · 227 km · Vitoria-Gasteiz · IVA incluido', note: 'La cuota solo se devuelve en los casos de los arts. 16 y 17 del reglamento. Tu plaza se confirma al completarse el pago.' },
  eu: { individual: 'Izen-ematea bakarka', relevos: 'Izen-ematea erreleboka (parte-hartzaile 1)', gestion: 'Kudeaketa-gastuak', seguro: 'Istripu-asegurua', seguroDesc: 'Derrigorrezkoa parte-hartzaile guztientzat · bitartekaria: Belsue Mediación de Seguros, S.L.', cancelacion: 'Ezeztapen-asegurua (Belsue)', cancelacionDesc: 'Aukerakoa · Belsueren baldintzek arautzen dute', desc: 'I. Edizioa · 2027ko urr. 29 – aza. 1 · 227 km · Vitoria-Gasteiz · BEZa barne', note: 'Kuota araudiaren 16. eta 17. artikuluetako kasuetan soilik itzultzen da. Zure plaza ordainketa amaitzean berresten da.' },
  en: { individual: 'Solo registration', relevos: 'Relay registration (1 runner)', gestion: 'Handling fee', seguro: 'Accident insurance', seguroDesc: 'Mandatory for all participants · intermediary: Belsue Mediación de Seguros, S.L.', cancelacion: 'Cancellation insurance (Belsue)', cancelacionDesc: 'Optional · governed by Belsue’s terms and conditions', desc: '1st Edition · 29 Oct–1 Nov 2027 · 227 km · Vitoria-Gasteiz · VAT included', note: 'The fee is only refunded in the cases set out in arts. 16 and 17 of the rules. Your place is confirmed once payment is complete.' }
};

const window_ = () => { const c = insCfg(); const now = Date.now(); return { open: now >= Date.parse(c.opens) && now <= Date.parse(c.closes), before: now < Date.parse(c.opens) }; };

// Seguro de apertura: la web pública nunca acepta inscripciones con claves de PRUEBA (el corredor creería que ha pagado).
const PUBLIC_HOSTS = ['ultratraillarre.org', 'www.ultratraillarre.org'];
const testOnPublic = (url) => isTestKey() && PUBLIC_HOSTS.includes(url.hostname);

export default async (req, ctx) => {
  const c = insCfg(); const base = cfg();
  const url = new URL(req.url);

  if (req.method === 'GET') {
    const sid = url.searchParams.get('session_id');
    if (sid) return sessionStatus(sid);
    const { taken } = await occupancy();
    const w = window_();
    // Caché de 15 s en la CDN: la noche de la apertura miles de visitas no leen 300 fichas cada una. Nunca cruza la hora de apertura ni la de cierre.
    const left = [c.opens, c.closes].map((d) => Math.floor((Date.parse(d) - Date.now()) / 1000)).filter((x) => x >= 0);
    const ttl = Math.min(15, ...left);
    const ready = Boolean(stripe()) && hayClave() && !testOnPublic(url);
    return json(200, { open: ready && w.open && taken < c.capacity, opens: c.opens, closes: c.closes, remaining: Math.max(0, c.capacity - taken), full: taken >= c.capacity, fees: { individual: c.feeSolo, relevos: c.feeRelay, gestion: { individual: gestionDe('individual') / 100, relevos: gestionDe('relevos') / 100 }, seguroAccidentes: c.accidentes.precio / 100 || null, seguroCancelacion: c.cancelacion.precio / 100 || null, iva: c.iva }, ready }, ttl > 0 ? { 'netlify-cdn-cache-control': `public, max-age=${ttl}` } : {});
  }
  if (req.method !== 'POST') return json(405, { ok: false, error: 'server' }, { Allow: 'GET, POST' });

  let body;
  try { body = (await readBody(req)).data; } catch { return json(400, { ok: false, error: 'server' }); }
  const lang = pickLang(body.idioma);

  if (body['bot-field']) { log('honeypot'); return json(400, { ok: false, error: 'spam' }); }
  const t = Number(body.t);
  if (!Number.isFinite(t) || t < 4000) return json(400, { ok: false, error: 'spam' });
  const w = window_();
  if (!w.open) return json(403, { ok: false, error: w.before ? 'notyet' : 'closed' });
  const s = stripe();
  if (!s) { log('STRIPE_SECRET_KEY no configurada'); return json(503, { ok: false, error: 'server' }); }
  if (!hayClave()) { log('ATENCIÓN: DATOS_CLAVE no configurada o mal escrita; sin ella no se guardan datos personales'); return json(503, { ok: false, error: 'server' }); }
  if (testOnPublic(url)) { log('ATENCIÓN: claves de prueba en la web pública; inscripción rechazada'); return json(503, { ok: false, error: 'server' }); }

  const { f, bad } = validateIns(body);
  if (Object.keys(bad).length) return json(422, { ok: false, error: 'validation', fields: bad });
  // Después de validar (un error al escribir no gasta intentos) y con margen: un club o una red móvil comparten IP.
  if (await rateLimited('ins', clientIp(req, ctx), 40)) return json(429, { ok: false, error: 'rate' });

  const key = keyOf(f.email);
  const now = Date.now();
  // Lectura estricta: si el almacén falla no se sigue. Darlo por «no existe» podría pisar una inscripción ya pagada.
  let prev, docOwner, other = null;
  try {
    prev = await getStrict('inscripciones', key);
    docOwner = await getStrict('inscripciones-documento', docKey(f.documento));
    if (docOwner && docOwner.key !== key) other = await getStrict('inscripciones', docOwner.key);
  } catch (e) { log('almacén no disponible', e && e.message); return json(502, { ok: false, error: 'server' }); }
  // El número de inscripción nunca se devuelve aquí: quien envía el formulario puede haber escrito el correo de otra persona.
  if (prev && prev.estado === 'pagada') return json(409, { ok: false, error: 'already' });
  if (prev && prev.estado === 'procesando' && holds(prev, now)) return json(409, { ok: false, error: 'processing' });
  // Página de pago aún abierta para este correo: si los datos son los mismos, se reutiliza (no se reserva una segunda plaza).
  // Si ha cambiado algo (modalidad, equipo, talla…), se cierra la anterior y se crea otra con los datos e importe nuevos.
  // También si cambia el precio de un seguro: la página antigua cobraría otro importe.
  const seguro = c.accidentes.precio, cancelacion = f.seguroCancelacion ? c.cancelacion.precio : 0;
  const huella = dataPrint({ ...f, lang, importes: [gestionDe(f.modalidad), seguro, cancelacion] });
  const open = prev && holds(prev, now) && prev.url;
  if (open && prev.huella === huella) return json(200, { ok: true, url: prev.url, reused: true });

  if (other && (other.estado === 'pagada' || holds(other, now))) return json(409, { ok: false, error: 'document' });

  // Código de preinscripción (opcional): debe existir.
  let pre = null;
  if (f.codigo) {
    pre = await get('preinscripciones-codigo', f.codigo);
    if (!pre) return json(422, { ok: false, error: 'validation', fields: { codigo: 'unknown' } });
    if (pre.usado && pre.usado !== key) return json(409, { ok: false, error: 'codeused' });
  }

  const { taken: occupied, list } = await occupancy(now);
  const taken = occupied - (prev && holds(prev, now) ? 1 : 0); // su propia reserva no cuenta contra él
  if (taken >= c.capacity) return json(409, { ok: false, error: 'full' });
  if (f.modalidad === 'relevos') {
    const team = equipoId(f.equipo);
    const members = list.filter((r) => r.modalidad === 'relevos' && r.equipoId === team && r.key !== key && holds(r, now)).length;
    if (members >= 4) return json(409, { ok: false, error: 'teamfull' });
  }

  const expires = Math.floor(now / 1000) + c.holdMinutes * 60 + 30;
  let huecos;
  try { huecos = await reservarHuecos(clientIp(req, ctx), key, expires * 1000, now); } catch (e) { log('almacén no disponible', e && e.message); return json(502, { ok: false, error: 'server' }); }
  if (!huecos) { log('tope de plazas sin pagar por conexión'); return json(429, { ok: false, error: 'holds' }); }
  const falla = async (status, error) => { await liberarHuecos(huecos, key); return json(status, { ok: false, error }); };

  if (open) {
    try { await s.checkout.sessions.expire(prev.sesion); } catch (e) {
      // Solo se puede cerrar una página abierta. Si ya está pagada, no se crea otra: evita cobrar dos veces.
      let st = null; try { st = await s.checkout.sessions.retrieve(prev.sesion); } catch { /* sin respuesta de Stripe */ }
      if (!st) return falla(502, 'server');
      if (st.status === 'complete') return falla(409, 'processing');
      if (st.status === 'open') return falla(502, 'server');
    }
  }

  // Se conserva el número solo si es la misma persona (mismo correo y mismo documento). Tras una devolución se da otro:
  // la hoja no repite números y la fila anulada debe quedar como está.
  const ref = prev && prev.ref && prev.estado !== 'anulada' && prev.documento === f.documento ? prev.ref : newCode('UTL');
  const cuota = cents(f.modalidad === 'relevos' ? c.feeRelay : c.feeSolo);
  // Seguro de accidentes: obligatorio para todos, en línea aparte.
  const gestion = gestionDe(f.modalidad);
  const amount = cuota + gestion + seguro + cancelacion;
  const P = PRODUCT[lang];
  // Se vuelve a la misma web desde la que se envió el formulario. process.env.URL no sirve: en las previsualizaciones también es la web pública.
  const origin = /^https:\/\/[a-z0-9-]+--larrelongdistance\.netlify\.app$/.test(url.origin) ? url.origin : base.origin;
  const pages = PAGES[lang];
  const meta = { ref, key, modalidad: f.modalidad, equipo: f.equipo.slice(0, 80), codigo: f.codigo, lang, talla: `${f.talla} ${f.corte}`, seguroAccidentes: seguro ? 'cobrado' : 'pendiente de precio', seguroCancelacion: cancelacion ? 'cobrado' : 'no' };
  const iva = await ivaRateId(s);
  // Seguro: 21 % incluido por defecto (decisión de Ignacio, 31/12/2026). Con SEGURO_IVA=no va exento (art. 20.Uno.16 LIVA).
  // Los metadatos iva y causa_exencion los lee TicketBAI WS para emitir la factura (docs/TICKETBAI.md). Sin ellos aplicaría su IVA por defecto.
  const exento = { metadata: { iva: '0', causa_exencion: 'E1' } };
  const segFiscal = c.seguroConIva && iva;
  const line_items = [{ quantity: 1, price_data: { currency: 'eur', unit_amount: cuota, product_data: { name: `Ultra Trail Larre® 2027 · ${P[f.modalidad]}`, description: P.desc } }, ...(iva ? { tax_rates: [iva] } : {}) }];
  if (gestion) line_items.push({ quantity: 1, price_data: { currency: 'eur', unit_amount: gestion, product_data: { name: P.gestion } }, ...(iva ? { tax_rates: [iva] } : {}) });
  if (seguro) line_items.push({ quantity: 1, price_data: { currency: 'eur', unit_amount: seguro, product_data: { name: P.seguro, description: P.seguroDesc, ...(segFiscal ? {} : exento) } }, ...(segFiscal ? { tax_rates: [iva] } : {}) });
  if (cancelacion) line_items.push({ quantity: 1, price_data: { currency: 'eur', unit_amount: cancelacion, product_data: { name: P.cancelacion, description: P.cancelacionDesc, ...exento } } });

  let session;
  try {
    session = await s.checkout.sessions.create({
      mode: 'payment',
      excluded_payment_method_types: EXCLUIDOS, // no se ofrecen aunque sigan activos en el panel de Stripe (ver _lib/pagos.mjs)
      line_items,
      customer_email: f.email,
      client_reference_id: ref,
      locale: lang === 'en' ? 'en' : 'es',
      metadata: meta,
      payment_intent_data: { description: `Ultra Trail Larre® 2027 · ${ref} · ${f.nombre} ${f.apellidos}`.slice(0, 1000), metadata: meta },
      ...(c.facturas ? { invoice_creation: { enabled: true, invoice_data: { description: `Ultra Trail Larre® 2027 · ${ref}`, metadata: { ref }, footer: lang === 'en' ? 'VAT included.' : 'IVA incluido.' } } } : {}),
      custom_text: { submit: { message: P.note } },
      expires_at: expires,
      success_url: `${origin}${pages.ok}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}${pages.form}?pago=cancelado#inscribirse`
    }, { idempotencyKey: `ins-${ref}-${randomUUID()}` });
  } catch (e) {
    log('Stripe rechazó la sesión', e && e.type, e && e.message);
    return falla(502, 'server');
  }

  const record = { ...f, ref, lang, huella, estado: 'pendiente', importe: amount, importeCuota: cuota, importeGestion: gestion, importeSeguro: seguro, seguroConIva: Boolean(segFiscal), costeSeguro: c.accidentes.coste, seguroPendiente: !seguro, importeCancelacion: cancelacion, costeCancelacion: cancelacion ? c.cancelacion.coste : 0, sesion: session.id, huecos, url: session.url, caduca: new Date(expires * 1000).toISOString(), reglamento: { version: REG_VERSION, idioma: lang, fecha: new Date(now).toISOString() }, privacidad: prueba(new Date(now).toISOString(), { reglamento: true, aptitud: true, seguro: true, privacidad: true, permisoImagen: f.permisoImagen, nombreMapa: f.nombreMapa, novedades: f.novedades, merch: f.merch }), creada: prev?.creada || new Date(now).toISOString(), actualizada: new Date(now).toISOString() };
  try {
    await setStrict('inscripciones', key, record);
    await setStrict('inscripciones-documento', docKey(f.documento), { key });
    await setStrict('inscripciones-sesion', session.id, { key });
  } catch (e) {
    // Sin ficha guardada no se manda a nadie a pagar.
    log(ref, 'no se pudo guardar la ficha', e && e.message);
    try { await s.checkout.sessions.expire(session.id); } catch { /* caduca sola en 30 min */ }
    return falla(502, 'server');
  }
  log(ref, 'sesión creada', session.id, f.modalidad);
  return json(200, { ok: true, url: session.url });
};

/** Estado de un pago para la página de confirmación. Solo devuelve lo imprescindible. */
async function sessionStatus(sid) {
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sid)) return json(400, { ok: false });
  const link = await get('inscripciones-sesion', sid);
  if (!link) return json(404, { ok: false });
  const r = await get('inscripciones', link.key);
  if (!r) return json(404, { ok: false });
  // Una página de pago antigua o sustituida no da acceso a la ficha actual: puede ser de otra persona con el mismo correo.
  const suya = r.sesion === sid;
  let estado = suya ? r.estado : 'caducada', pagado = suya && ['pagada', 'procesando'].includes(r.estado);
  // Si el webhook aún no ha llegado, se consulta a Stripe (solo lectura; la confirmación sigue siendo del webhook).
  if (!pagado && (!suya || estado === 'pendiente') && stripe()) {
    try { const ses = await stripe().checkout.sessions.retrieve(sid); if (ses.status === 'complete') { pagado = suya; estado = ses.payment_status === 'paid' ? 'procesando' : 'procesando-banco'; } } catch { /* se queda en pendiente */ }
  }
  return json(200, { ok: true, estado, ...(pagado ? { ref: r.ref, nombre: r.nombre, modalidad: r.modalidad, equipo: r.equipo || '', talla: r.talla, importe: r.importe, numero: r.estado === 'pagada' && !r.exceso ? r.numero : undefined } : {}) });
}
