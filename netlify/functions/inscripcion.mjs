// Inscripción con pago de Ultra Trail Larre®.
// GET                 → estado (abierta/cerrada, plazas libres, cuotas).
// GET ?session_id=…   → estado de un pago concreto (para la página de confirmación).
// POST                → valida, reserva plaza 30 min y devuelve la URL de la página de pago de Stripe.
// El pago se confirma SOLO en el webhook firmado (stripe-webhook.mjs), nunca desde el navegador.
import { cfg, json, rateLimited, readBody, clientIp, pickLang } from './_lib/handler.mjs';
import { insCfg, stripe, validateIns, occupancy, holds, normTeam, keyOf, docKey, get, set } from './_lib/inscripcion.mjs';
import { newCode } from './_lib/code.mjs';
import { sha } from './_lib/store.mjs';

export const config = { path: '/api/inscripcion' };
const log = (...a) => console.log('[inscripcion]', ...a);
const PAGES = {
  es: { form: '/inscripcion/', ok: '/inscripcion/confirmacion/' },
  eu: { form: '/inscripcion/', ok: '/inscripcion/confirmacion/' },
  en: { form: '/en/registration/', ok: '/en/registration/confirmation/' }
};
const PRODUCT = {
  es: { individual: 'Inscripción individual', relevos: 'Inscripción en relevos (1 participante)', desc: 'I Edición · 29–31 oct 2027 · 227 km · Vitoria-Gasteiz', note: 'La cuota no es reembolsable por baja voluntaria (art. 17 del reglamento). Tu plaza se confirma al completarse el pago.' },
  eu: { individual: 'Izen-ematea bakarka', relevos: 'Izen-ematea erreleboka (parte-hartzaile 1)', desc: 'I. Edizioa · 2027ko urr. 29–31 · 227 km · Vitoria-Gasteiz', note: 'Kuota ez da itzultzen norberak uko eginez gero (araudiaren 17. art.). Zure plaza ordainketa amaitzean berresten da.' },
  en: { individual: 'Solo registration', relevos: 'Relay registration (1 runner)', desc: '1st Edition · 29–31 Oct 2027 · 227 km · Vitoria-Gasteiz', note: 'The fee is not refundable if you withdraw (art. 17 of the rules). Your place is confirmed once payment is complete.' }
};

const window_ = () => { const c = insCfg(); const now = Date.now(); return { open: now >= Date.parse(c.opens) && now <= Date.parse(c.closes), before: now < Date.parse(c.opens) }; };

export default async (req, ctx) => {
  const c = insCfg(); const base = cfg();
  const url = new URL(req.url);

  if (req.method === 'GET') {
    const sid = url.searchParams.get('session_id');
    if (sid) return sessionStatus(sid);
    const { taken } = await occupancy();
    const w = window_();
    return json(200, { open: w.open && taken < c.capacity, opens: c.opens, closes: c.closes, remaining: Math.max(0, c.capacity - taken), full: taken >= c.capacity, fees: { individual: c.feeSolo, relevos: c.feeRelay }, ready: Boolean(stripe()) });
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
  if (await rateLimited('ins', clientIp(req, ctx), 8)) return json(429, { ok: false, error: 'rate' });

  const { f, bad } = validateIns(body);
  if (Object.keys(bad).length) return json(422, { ok: false, error: 'validation', fields: bad });

  const key = keyOf(f.email);
  const now = Date.now();
  const prev = await get('inscripciones', key);
  if (prev && prev.estado === 'pagada') return json(409, { ok: false, error: 'already', ref: prev.ref });
  if (prev && prev.estado === 'procesando' && holds(prev, now)) return json(409, { ok: false, error: 'processing', ref: prev.ref });
  // Página de pago aún abierta para este correo: se reutiliza (no se reserva una segunda plaza).
  if (prev && holds(prev, now) && prev.url) return json(200, { ok: true, url: prev.url, ref: prev.ref, reused: true });

  const docOwner = await get('inscripciones-documento', docKey(f.documento));
  if (docOwner && docOwner.key !== key) {
    const other = await get('inscripciones', docOwner.key);
    if (other && (other.estado === 'pagada' || holds(other, now))) return json(409, { ok: false, error: 'document' });
  }

  // Código de preinscripción (opcional): debe existir.
  let pre = null;
  if (f.codigo) {
    pre = await get('preinscripciones-codigo', f.codigo);
    if (!pre) return json(422, { ok: false, error: 'validation', fields: { codigo: 'unknown' } });
    if (pre.usado && pre.usado !== key) return json(409, { ok: false, error: 'codeused' });
  }

  const { taken, list } = await occupancy(now);
  if (taken >= c.capacity) return json(409, { ok: false, error: 'full' });
  if (f.modalidad === 'relevos') {
    const team = normTeam(f.equipo);
    const members = list.filter((r) => r.modalidad === 'relevos' && normTeam(r.equipo) === team && r.email !== f.email && holds(r, now)).length;
    if (members >= 4) return json(409, { ok: false, error: 'teamfull' });
  }

  const ref = prev && prev.ref ? prev.ref : newCode('UTL');
  const amount = (f.modalidad === 'relevos' ? c.feeRelay : c.feeSolo) * 100;
  const P = PRODUCT[lang];
  const origin = base.siteUrl && /deploy-preview|--/.test(base.siteUrl) ? base.siteUrl : base.origin; // en previsualizaciones vuelve a la propia preview
  const pages = PAGES[lang];
  const expires = Math.floor(now / 1000) + c.holdMinutes * 60 + 30;
  const meta = { ref, key, modalidad: f.modalidad, equipo: f.equipo.slice(0, 80), codigo: f.codigo, lang };

  let session;
  try {
    session = await s.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ quantity: 1, price_data: { currency: 'eur', unit_amount: amount, product_data: { name: `Ultra Trail Larre® 2027 · ${P[f.modalidad]}`, description: P.desc } } }],
      customer_email: f.email,
      client_reference_id: ref,
      locale: lang === 'en' ? 'en' : 'es',
      metadata: meta,
      payment_intent_data: { description: `Ultra Trail Larre® 2027 · ${ref} · ${f.nombre} ${f.apellidos}`.slice(0, 1000), metadata: meta },
      custom_text: { submit: { message: P.note } },
      expires_at: expires,
      success_url: `${origin}${pages.ok}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}${pages.form}?pago=cancelado#inscribirse`
    }, { idempotencyKey: `ins-${ref}-${sha(JSON.stringify(f)).slice(0, 12)}-${Math.floor(now / 60000)}` });
  } catch (e) {
    log('Stripe rechazó la sesión', e && e.type, e && e.message);
    return json(502, { ok: false, error: 'server' });
  }

  const record = { ...f, ref, lang, estado: 'pendiente', importe: amount, sesion: session.id, url: session.url, caduca: new Date(expires * 1000).toISOString(), creada: prev?.creada || new Date(now).toISOString(), actualizada: new Date(now).toISOString() };
  await set('inscripciones', key, record);
  await set('inscripciones-documento', docKey(f.documento), { key });
  await set('inscripciones-sesion', session.id, { key });
  log(ref, 'sesión creada', session.id, f.modalidad);
  return json(200, { ok: true, url: session.url, ref });
};

/** Estado de un pago para la página de confirmación. Solo devuelve lo imprescindible. */
async function sessionStatus(sid) {
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sid)) return json(400, { ok: false });
  const link = await get('inscripciones-sesion', sid);
  if (!link) return json(404, { ok: false });
  const r = await get('inscripciones', link.key);
  if (!r) return json(404, { ok: false });
  let estado = r.estado;
  // Si el webhook aún no ha llegado, se consulta a Stripe (solo lectura; la confirmación sigue siendo del webhook).
  if (estado === 'pendiente' && r.sesion === sid && stripe()) {
    try { const ses = await stripe().checkout.sessions.retrieve(sid); if (ses.status === 'complete') estado = ses.payment_status === 'paid' ? 'procesando' : 'procesando-banco'; } catch { /* se queda en pendiente */ }
  }
  return json(200, { ok: true, estado, ref: r.ref, nombre: r.nombre });
}
