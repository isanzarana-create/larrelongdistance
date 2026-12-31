// Inscripción con pago: validación, reglas de plazas y acceso a Stripe.
// Todo lo secreto viene de variables de entorno de Netlify (nunca del repo).
import { EDAD_MAX } from './legal.mjs';
import Stripe from 'stripe';
import { get as rawGet, set as rawSet, getStrict as rawGetStrict, setStrict as rawSetStrict, claim as rawClaim, all as rawAll, sha } from './store.mjs';
import { cifrar, descifrar, huellaSecreta } from './cifrado.mjs';
import { ocuparHuecos, soltarHuecos } from './huecos.mjs';
import { CUOTA, GESTION, ACCIDENTES } from './precios.mjs';

// Con claves de prueba de Stripe (previsualizaciones, ensayo), las inscripciones se guardan en almacenes aparte
// («…-prueba»): así un pago de prueba nunca ocupa una plaza real ni marca como usado un código real de preinscripción.
const SEPARADOS = /^(inscripciones|stripe-eventos)/;
const sname = (name) => (SEPARADOS.test(name) && isTestKey() ? `${name}-prueba` : name);

// Las fichas se guardan cifradas. Fuera del cifrado solo queda lo que hace falta para contar plazas, y nada identifica al corredor:
// así las plazas se cuentan bien aunque falte la clave (si no se contaran, se vendería de más).
const guardar = (name, key, v) => (name === 'inscripciones' ? { v: 1, estado: v.estado, caduca: v.caduca, modalidad: v.modalidad, equipoId: v.equipo ? equipoId(v.equipo) : undefined, datos: cifrar(v, `${sname(name)}/${key}`) } : v);
const abrir = (name, key, v) => (name === 'inscripciones' && v && v.datos ? descifrar(v.datos, `${sname(name)}/${key}`) : v);
export const get = async (name, key) => {
  const v = await rawGet(sname(name), key);
  try { return abrir(name, key, v); } catch (e) { console.log('[inscripcion] ATENCIÓN: ficha ilegible; revisa DATOS_CLAVE', e && e.message); return null; }
};
export const set = async (name, key, value) => (name === 'preinscripciones-codigo' && isTestKey() ? false : rawSet(sname(name), key, guardar(name, key, value)));
/** Si la ficha existe pero no se puede descifrar, lanza un error: nunca se da por «no existe». */
export const getStrict = async (name, key) => abrir(name, key, await rawGetStrict(sname(name), key));
export const setStrict = async (name, key, value) => rawSetStrict(sname(name), key, guardar(name, key, value));
const all = (name) => rawAll(sname(name));

const fechaMadrid = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid' }); // una sola vez: crearlo es caro
const mesMadrid = (d) => fechaMadrid.format(new Date(d)).slice(0, 7);
/** Inscripciones cobradas en el mes natural (hora de Madrid): pagos, devoluciones totales e importe en céntimos. */
export async function cobrosDelMes(now = Date.now()) {
  const mes = mesMadrid(now); const out = { mes, pagos: 0, devoluciones: 0, importe: 0 };
  for (const { key, value } of await all('inscripciones')) {
    if (!['pagada', 'anulada'].includes(value.estado)) continue;
    let r; try { r = abrir('inscripciones', key, value); } catch { continue; }
    if (!r.pagada || mesMadrid(r.pagada) !== mes) continue;
    out.pagos++; out.importe += r.importe || 0; if (r.estado === 'anulada') out.devoluciones++;
  }
  return out;
}

/** Número de inscripción único, aunque dos pagos se confirmen en el mismo instante. */
export async function nextNumber(from, key) {
  for (let n = Math.max(1, from); n < 5000; n++) {
    const k = String(n).padStart(4, '0');
    if (await rawClaim(sname('inscripciones-numero'), k, { key })) return n;
    const owner = await getStrict('inscripciones-numero', k);
    if (owner && owner.key === key) return n; // reintento del mismo pago
  }
  throw new Error('sin número de inscripción libre');
}

const EMAIL = /^[^\s@<>()"',;:]+@[^\s@<>()"',;:]+\.[^\s@<>()"',;:]{2,}$/;
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/[\r\n]+/g, (m) => (m.length > 2 ? '\n\n' : m)).trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/\s*\n\s*/g, ' ');

/** Número de una variable de entorno: admite coma decimal, «%» y «€». Vacío = 0; si no se entiende, avisa y vale 0. */
const envNum = (name) => {
  const raw = String(process.env[name] || '').replace(/[%€\s]/g, '').replace(',', '.');
  if (!raw) return 0;
  const n = Number(raw);
  if (Number.isFinite(n) && n >= 0) return n;
  console.log(`[inscripcion] ATENCIÓN: ${name} no es un número válido; se usa 0`);
  return 0;
};

export const insCfg = () => ({
  stripeKey: process.env.STRIPE_SECRET_KEY || '',
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || '',
  opens: process.env.INSCRIPCION_ABRE || '2027-01-02T00:00:00+01:00',
  closes: process.env.INSCRIPCION_CIERRA || '2027-09-30T23:59:59+02:00',
  capacity: Number(process.env.INSCRIPCION_PLAZAS || 300),
  feeSolo: Number(process.env.CUOTA_INDIVIDUAL || CUOTA.individual),
  feeRelay: Number(process.env.CUOTA_RELEVOS || CUOTA.relevos),
  // Seguro de accidentes: obligatorio para todos, también con licencia federativa. Precio público (precios.mjs).
  accidentes: { coste: cents(ACCIDENTES), precio: cents(ACCIDENTES) },
  // Seguro de cancelación: hoy no se ofrece. Si llega, se pone aquí su precio y se añade la casilla al formulario.
  cancelacion: { coste: 0, precio: 0 },
  iva: 21, // las cuotas llevan el IVA incluido (decisión de Ignacio, 14 dic 2026)
  // Seguro de accidentes: 21 % de IVA incluido, por prudencia (decisión de Ignacio, 31/12/2026). Si un asesor confirma la exención (art. 20 de la Ley del IVA): SEGURO_IVA=no en Netlify.
  seguroConIva: process.env.SEGURO_IVA !== 'no',
  taxRateId: process.env.STRIPE_TAX_RATE_ID || '',
  facturas: process.env.STRIPE_FACTURAS === 'si',
  holdMinutes: 30, // vida de la página de pago de Stripe (mínimo que permite Stripe: 30 min)
  // Plazas sin pagar que puede tener a la vez una misma conexión (las pagadas no cuentan).
  maxSinPagar: Math.floor(envNum('INSCRIPCION_MAX_SIN_PAGAR')) || 8,
  raceDate: '2027-10-29'
});

let client = null;
export function stripe() {
  const c = insCfg();
  if (!c.stripeKey) return null;
  if (!client) client = new Stripe(c.stripeKey, { httpClient: Stripe.createFetchHttpClient(), maxNetworkRetries: 2, timeout: 15000, appInfo: { name: 'ultratraillarre.org' } });
  return client;
}
/** Euros (pueden tener decimales) → céntimos enteros. */
export const cents = (eur) => Math.round(Number(eur) * 100);
/** Gastos de gestión de una modalidad, en céntimos (importe público del art. 7). Lo usan el cobro, el formulario y los correos. */
export const gestionDe = (modalidad) => cents(GESTION[modalidad === 'relevos' ? 'relevos' : 'individual']);
/** Desglose de un importe con el IVA incluido: base imponible e IVA, en céntimos. */
export const ivaDesglose = (totalCents, pct = insCfg().iva) => { const base = Math.round(totalCents / (1 + pct / 100)); return { base, iva: totalCents - base }; };

/**
 * Tipo de IVA del 21 % «incluido» en Stripe, para que el recibo del corredor muestre el desglose.
 * Se usa STRIPE_TAX_RATE_ID si existe; si no, se crea una vez por modo (prueba/real) y se guarda.
 * Si falla, devuelve null y el pago sigue igual (el importe ya lleva el IVA incluido).
 */
export async function ivaRateId(s) {
  const c = insCfg();
  if (c.taxRateId) return c.taxRateId;
  const k = `iva${c.iva}-${isTestKey() ? 'test' : 'live'}`;
  try {
    const saved = await get('config', k);
    if (saved && saved.id) return saved.id;
    if (!s.taxRates) return null;
    const rate = await s.taxRates.create({ display_name: 'IVA', description: `IVA ${c.iva} % incluido · Ultra Trail Larre`, percentage: c.iva, inclusive: true, country: 'ES', jurisdiction: 'ES', tax_type: 'vat' }, { idempotencyKey: `larre-${k}` });
    await set('config', k, { id: rate.id, creado: new Date().toISOString() });
    return rate.id;
  } catch (e) { console.log('[inscripcion] no se pudo preparar el IVA en Stripe', e && e.message); return null; }
}

/** Solo para pruebas automáticas. */
export const _setStripe = (s) => { client = s; };

export const isTestKey = () => insCfg().stripeKey.startsWith('sk_test_') || insCfg().stripeKey.startsWith('rk_test_');

// ───────────── validación (la del navegador es solo comodidad) ─────────────
const DOC = /^[A-Z0-9][A-Z0-9-]{4,19}$/;
const LETTERS = 'TRWAGMYFPDXBNJZSQVHLCKE';
export function validDniNie(doc) {
  const d = doc.toUpperCase();
  let m = d.match(/^(\d{8})([A-Z])$/);
  if (m) return LETTERS[Number(m[1]) % 23] === m[2];
  m = d.match(/^([XYZ])(\d{7})([A-Z])$/);
  if (m) return LETTERS[Number('XYZ'.indexOf(m[1]) + m[2]) % 23] === m[3];
  return null; // no es DNI/NIE: pasaporte u otro documento
}
const ageOn = (birth, on) => {
  const b = new Date(birth + 'T12:00:00Z'), d = new Date(on + 'T12:00:00Z');
  let a = d.getUTCFullYear() - b.getUTCFullYear();
  if (d.getUTCMonth() < b.getUTCMonth() || (d.getUTCMonth() === b.getUTCMonth() && d.getUTCDate() < b.getUTCDate())) a--;
  return a;
};
export const TALLAS = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
export const CONOCIO = ['instagram', 'otras-redes', 'buscador', 'amigos', 'club', 'prensa', 'carrera', 'otro'];
export const normTeam = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function validateIns(raw) {
  const f = {}; const bad = {};
  f.modalidad = String(raw.modalidad || ''); if (!['individual', 'relevos'].includes(f.modalidad)) bad.modalidad = 'required';
  f.equipo = f.modalidad === 'relevos' ? oneLine(raw.equipo, 80) : ''; if (f.modalidad === 'relevos' && !f.equipo) bad.equipo = 'required';
  f.codigo = oneLine(raw.codigo, 20).toUpperCase().replace(/\s+/g, '');
  if (f.codigo && !/^LARRE-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/.test(f.codigo)) bad.codigo = 'code';
  f.nombre = oneLine(raw.nombre, 80); if (!f.nombre) bad.nombre = 'required';
  f.apellidos = oneLine(raw.apellidos, 120); if (!f.apellidos) bad.apellidos = 'required';
  f.documento = oneLine(raw.documento, 20).toUpperCase().replace(/[\s.]/g, '');
  if (!f.documento) bad.documento = 'required';
  else if (!DOC.test(f.documento) || validDniNie(f.documento) === false) bad.documento = 'doc';
  f.nacimiento = String(raw.nacimiento || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.nacimiento) || Number.isNaN(Date.parse(f.nacimiento))) bad.nacimiento = 'required';
  else { const a = ageOn(f.nacimiento, insCfg().raceDate); if (a < 18 || a > EDAD_MAX) bad.nacimiento = 'age'; else f.edad = a; }
  f.sexo = String(raw.sexo || ''); if (!['mujer', 'hombre', 'otro'].includes(f.sexo)) bad.sexo = 'required';
  f.email = oneLine(raw.email, 160).toLowerCase(); if (!f.email) bad.email = 'required'; else if (!EMAIL.test(f.email)) bad.email = 'email';
  f.telefono = oneLine(raw.telefono, 30).replace(/[^\d+ ]/g, ''); if (f.telefono.replace(/\D/g, '').length < 9) bad.telefono = 'phone';
  f.pais = oneLine(raw.pais, 60); if (!f.pais) bad.pais = 'required';
  f.emergenciaNombre = oneLine(raw.emergenciaNombre, 120); if (!f.emergenciaNombre) bad.emergenciaNombre = 'required';
  f.emergenciaTelefono = oneLine(raw.emergenciaTelefono, 30).replace(/[^\d+ ]/g, ''); if (f.emergenciaTelefono.replace(/\D/g, '').length < 9) bad.emergenciaTelefono = 'phone';
  f.club = oneLine(raw.club, 120);
  f.talla = String(raw.talla || '').toUpperCase(); if (!TALLAS.includes(f.talla)) bad.talla = 'required';
  f.corte = String(raw.corte || ''); if (!['hombre', 'mujer'].includes(f.corte)) bad.corte = 'required';
  f.conocio = String(raw.conocio || ''); if (f.conocio && !CONOCIO.includes(f.conocio)) f.conocio = '';
  f.conocioDetalle = oneLine(raw.conocioDetalle, 120);
  f.observaciones = clean(raw.observaciones, 1000);
  const yes = (v) => v === 'si' || v === true;
  if (!yes(raw.aceptaReglamento)) bad.aceptaReglamento = 'consent';
  if (!yes(raw.aceptaAptitud)) bad.aceptaAptitud = 'consent';
  if (!yes(raw.aceptaSeguro)) bad.aceptaSeguro = 'consent';
  if (!yes(raw.consentimiento)) bad.consentimiento = 'consent';
  // Seguro de cancelación, opcional. Si ya no hay precio, se avisa: nadie debe creer que lo ha contratado.
  f.seguroCancelacion = yes(raw.seguroCancelacion); if (f.seguroCancelacion && !insCfg().cancelacion.precio) bad.seguroCancelacion = 'unavailable';
  // Opcionales y separados: nunca condicionan la inscripción (art. 7.4 RGPD; decisión de Ignacio, 23 dic 2026).
  f.permisoImagen = yes(raw.permisoImagen);
  f.nombreMapa = yes(raw.nombreMapa);
  f.novedades = yes(raw.novedades);
  // Merchandising oficial con 10 % de descuento (18 dic 2026): el código se genera al confirmarse el pago.
  f.merch = yes(raw.merch);
  return { f, bad };
}

// ───────────── plazas ─────────────
// «inscripciones»: una ficha por corredor (clave = huella secreta del correo), cifrada; estado pendiente | pagada | caducada | anulada.
// Una plaza cuenta si está pagada o si tiene una página de pago abierta y aún no caducada.
export const holds = (rec, now = Date.now()) => rec.estado === 'pagada' || (['pendiente', 'procesando'].includes(rec.estado) && rec.caduca && Date.parse(rec.caduca) > now);
export async function occupancy(now = Date.now()) {
  const list = (await all('inscripciones')).map((x) => ({ ...x.value, key: x.key }));
  const taken = list.filter((r) => holds(r, now));
  return { taken: taken.length, paid: list.filter((r) => r.estado === 'pagada').length, list };
}
export const keyOf = (email) => huellaSecreta('correo:' + email);
export const docKey = (doc) => huellaSecreta('doc:' + doc);
export const equipoId = (equipo) => huellaSecreta('equipo:' + normTeam(equipo));
export const reservarHuecos = (ip, key, hasta, now) => ocuparHuecos(sname('inscripciones-huecos'), ip, insCfg().maxSinPagar, key, hasta, now);
export const liberarHuecos = (huecos, key) => soltarHuecos(sname('inscripciones-huecos'), huecos, key);
/** Huella de lo que ha escrito el corredor: si cambia algo, la página de pago anterior ya no vale. */
export const dataPrint = (f) => sha(JSON.stringify(f));
