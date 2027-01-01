// Pruebas de la inscripción con pago (sin red: Stripe y Resend simulados; la firma del webhook es la real).
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import Stripe from 'stripe';

const sent = [];
const srv = http.createServer((req, res) => { let b = ''; req.on('data', (d) => (b += d)); req.on('end', () => { sent.push(JSON.parse(b)); res.writeHead(200, { 'content-type': 'application/json' }); res.end('{"id":"m"}'); }); });
await new Promise((r) => srv.listen(0, r));
process.env.RESEND_API_URL = `http://127.0.0.1:${srv.address().port}/emails`;
process.env.RESEND_API_KEY = 're_test_key';
process.env.LARRE_STORE = 'memory';
process.env.STRIPE_SECRET_KEY = 'sk_test_simulada';
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_prueba';
process.env.INSCRIPCION_AVISO = 'si'; // el aviso por inscripción (apagado por defecto) se prueba encendido; su apagado, al final
process.env.INSCRIPCION_ABRE = '2020-01-01T00:00:00+01:00';
process.env.INSCRIPCION_CIERRA = '2999-01-01T00:00:00+01:00';
process.env.INSCRIPCION_PLAZAS = '3';
process.env.DATOS_CLAVE = Buffer.alloc(32, 7).toString('base64');
delete process.env.URL;

const real = new Stripe('sk_test_simulada');
const sessions = new Map(); let n = 0; const createdArgs = [];
const taxRates = [];
const fake = {
  webhooks: real.webhooks,
  taxRates: { create: async (args) => { taxRates.push(args); return { id: `txr_${taxRates.length}` }; } },
  checkout: { sessions: {
    create: async (args) => { createdArgs.push(args); const id = `cs_test_${++n}abc`; const s = { id, url: `https://checkout.stripe.com/c/pay/${id}`, status: 'open', payment_status: 'unpaid', amount_total: args.line_items.reduce((t, li) => t + li.price_data.unit_amount * li.quantity, 0), metadata: args.metadata, payment_intent: `pi_${n}` }; sessions.set(id, s); return s; },
    retrieve: async (id) => sessions.get(id),
    expire: async (id) => { const s = sessions.get(id); if (s.status !== 'open') throw new Error('no abierta'); s.status = 'expired'; return s; }
  } },
  paymentIntents: { retrieve: async (id) => ({ id, metadata: [...sessions.values()].find((s) => s.payment_intent === id)?.metadata || {}, latest_charge: { payment_method_details: { type: 'bizum' } } }) }
};
const lib = await import('../netlify/functions/_lib/inscripcion.mjs');
lib._setStripe(fake);
const ins = (await import('../netlify/functions/inscripcion.mjs')).default;
const hook = (await import('../netlify/functions/stripe-webhook.mjs')).default;
const { set } = await import('../netlify/functions/_lib/store.mjs');

let ip = 1;
const limpiar = async (email) => { const { del, all } = await import('../netlify/functions/_lib/store.mjs'); const k = lib.keyOf(email); await del('inscripciones-prueba', k); for (const a of ['inscripciones-documento-prueba', 'inscripciones-sesion-prueba']) for (const x of await all(a)) if (x.value.key === k) await del(a, x.key); };
const post = (data) => ins(new Request('http://x/api/inscripcion', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) }), { ip: `10.1.0.${ip++}` });
const base = (o = {}) => ({ idioma: 'es', t: 9000, modalidad: 'individual', equipo: '', codigo: '', nombre: 'Ane', apellidos: 'Etxeberria Ruiz', documento: '12345678Z', nacimiento: '1988-05-04', sexo: 'mujer', email: 'ane@example.com', telefono: '+34 600 000 000', pais: 'España', emergenciaNombre: 'Jon', emergenciaTelefono: '600111222', club: '', seguro: 'licencia', seguroEntidad: 'FVM', seguroNumero: 'A-123', observaciones: '', talla: 'M', corte: 'mujer', conocio: 'instagram', conocioDetalle: '', permisoImagen: 'si', aceptaReglamento: 'si', aceptaAptitud: 'si', aceptaSeguro: 'si', consentimiento: 'si', 'bot-field': '', ...o });
const send = async (type, object, id = `evt_${Math.random().toString(36).slice(2)}`) => {
  const payload = JSON.stringify({ id, object: 'event', type, data: { object } });
  const header = real.webhooks.generateTestHeaderString({ payload, secret: 'whsec_prueba' });
  return hook(new Request('http://x/api/stripe-webhook', { method: 'POST', headers: { 'stripe-signature': header }, body: payload }));
};

test('SEGURO_IVA=no: el seguro va exento en la factura (iva 0, causa E1) y fuera de la base', async () => {
  process.env.SEGURO_IVA = 'no';
  try {
    const r = await post(base({ email: 'ivaseguro@example.com', documento: '00000014Z' }));
    assert.equal(r.status, 200);
    const l = createdArgs.at(-1).line_items[2];
    assert.equal(l.tax_rates, undefined); assert.deepEqual(l.price_data.product_data.metadata, { iva: '0', causa_exencion: 'E1' }); assert.equal(l.price_data.unit_amount, 1200);
    const { insRunnerEmail } = await import('../netlify/functions/_lib/emails-inscripcion.mjs');
    const f = { ref: 'UTL-AAAA-BBBB', nombre: 'Ane', apellidos: 'E', modalidad: 'individual', importe: 21714, importeCuota: 18500, importeGestion: 2014, importeSeguro: 1200, documento: '12345678Z', talla: 'M', corte: 'mujer' };
    assert.match(insRunnerEmail('es', { ...f, seguroConIva: true }).text, /179,45/); assert.match(insRunnerEmail('es', f).text, /169,54/);
  } finally { delete process.env.SEGURO_IVA; await limpiar('ivaseguro@example.com'); }
});

test('edad: de 18 a 65 años el día de la salida (límite del seguro de accidentes)', async () => {
  const { validateIns } = await import('../netlify/functions/_lib/inscripcion.mjs');
  const mal = (n) => validateIns(base({ nacimiento: n })).bad.nacimiento;
  assert.equal(mal('1961-10-29'), 'age', 'cumple 66 el día de la salida');
  assert.equal(mal('1961-10-30'), undefined, 'tiene 65');
  assert.equal(mal('2009-10-29'), undefined, 'cumple 18 el día de la salida');
  assert.equal(mal('2009-10-30'), 'age', 'tiene 17');
});

test('validación: DNI con letra incorrecta, menor de edad y aceptaciones', async () => {
  const r = await post(base({ documento: '12345678A', nacimiento: '2012-01-01', aceptaAptitud: '', email: 'x@example.com' }));
  assert.equal(r.status, 422);
  const j = await r.json();
  assert.equal(j.fields.documento, 'doc'); assert.equal(j.fields.nacimiento, 'age'); assert.equal(j.fields.aceptaAptitud, 'consent');
  const r3 = await post(base({ permisoImagen: '', email: 'z@example.com' }));
  assert.equal(r3.status, 200, 'sin permiso de imagen también hay inscripción');
  await limpiar('z@example.com');
  const r2 = await post(base({ talla: 'XXXL', corte: '', conocio: 'tiktok', email: 'y@example.com' }));
  const j2 = await r2.json();
  assert.equal(j2.fields.talla, 'required'); assert.equal(j2.fields.corte, 'required'); assert.equal(j2.fields.conocio, undefined);
  assert.equal(lib.validDniNie('X1234567L'), true); assert.equal(lib.validDniNie('PA1234567'), null);
});

test('crea la página de pago con métodos dinámicos, importe y caducidad', async () => {
  const r = await post(base());
  const j = await r.json();
  assert.equal(r.status, 200, JSON.stringify(j)); assert.match(j.url, /^https:\/\/checkout\.stripe\.com/); assert.match(createdArgs.at(-1).client_reference_id, /^UTL-/);
  const a = createdArgs.at(-1);
  assert.equal(a.payment_method_types, undefined, 'sin lista fija: Stripe muestra los métodos activados');
  assert.equal(a.line_items[0].price_data.unit_amount, 18500); assert.equal(a.line_items[0].price_data.currency, 'eur');
  assert.equal(a.customer_email, 'ane@example.com');
  assert.deepEqual(a.line_items[0].tax_rates, ['txr_1'], 'IVA 21 % incluido desglosado en Stripe');
  assert.equal(taxRates[0].inclusive, true); assert.equal(taxRates[0].percentage, 21);
  assert.equal(a.line_items.length, 3, 'cuota, gestión y seguro de accidentes');
  assert.equal(a.metadata.talla, 'M mujer');
  assert.equal(lib.ivaDesglose(18500).base, 15289); assert.equal(lib.ivaDesglose(18500).iva, 3211);
  assert.ok(a.expires_at - Date.now() / 1000 >= 30 * 60);
  assert.match(a.success_url, /\/inscripcion\/confirmacion\/\?session_id=\{CHECKOUT_SESSION_ID\}$/);
});

test('aptitud: sin la declaración no se inscribe; el cierre por defecto es el 30 de septiembre de 2027', async () => {
  const { validateIns, insCfg } = await import('../netlify/functions/_lib/inscripcion.mjs');
  const { readFileSync } = await import('node:fs');
  assert.equal(validateIns(base({ aceptaAptitud: '' })).bad?.aceptaAptitud, 'consent');
  const antes = process.env.INSCRIPCION_CIERRA; delete process.env.INSCRIPCION_CIERRA;
  const cierre = insCfg().closes; if (antes !== undefined) process.env.INSCRIPCION_CIERRA = antes;
  assert.equal(cierre, '2027-09-30T23:59:59+02:00');
  assert.equal(JSON.parse(readFileSync('tools/data/hechos.json', 'utf8')).inscripcionCierra, cierre);
});

test('mismo correo con página abierta: reutiliza la sesión (no reserva otra plaza)', async () => {
  const before = createdArgs.length;
  const j = await (await post(base())).json();
  assert.equal(j.reused, true); assert.equal(createdArgs.length, before);
});

test('mismo documento con otro correo: rechazado', async () => {
  const r = await post(base({ email: 'otra@example.com' }));
  assert.equal(r.status, 409); assert.equal((await r.json()).error, 'document');
});

test('código de preinscripción inexistente: error de campo', async () => {
  const r = await post(base({ email: 'c@example.com', documento: '87654321X', codigo: 'LARRE-AAAA-BBBB' }));
  assert.equal(r.status, 422); assert.equal((await r.json()).fields.codigo, 'unknown');
});

test('webhook: firma falsa rechazada', async () => {
  const r = await hook(new Request('http://x/api/stripe-webhook', { method: 'POST', headers: { 'stripe-signature': 't=1,v1=bad' }, body: '{}' }));
  assert.equal(r.status, 400);
});

test('webhook: pago completado → pagada, correos y código marcado; evento repetido no duplica', async () => {
  await set('preinscripciones-codigo', 'LARRE-2222-3333', { key: 'x', when: 'y' });
  const j = await (await post(base({ email: 'pre@example.com', documento: '11111111H', codigo: 'LARRE-2222-3333', modalidad: 'relevos', equipo: 'Los Rápidos' }))).json();
  const s = [...sessions.values()].at(-1);
  assert.equal(s.amount_total, 16464);
  sent.length = 0;
  const ev = 'evt_unico';
  const r1 = await send('checkout.session.completed', { ...s, status: 'complete', payment_status: 'paid' }, ev);
  assert.equal(r1.status, 200);
  assert.equal(sent.length, 2);
  const runner = sent.find((m) => m.to[0] === 'pre@example.com');
  assert.match(runner.subject, /Estás dentro/); assert.ok(runner.text.includes(createdArgs.at(-1).client_reference_id)); assert.ok(runner.text.includes('135,00 €'));
  assert.ok(runner.text.includes('136,07 €') && runner.text.includes('28,57 €') && runner.text.includes('164,64 €'), 'IVA incluido en los tres conceptos (164,64 €)');
  assert.ok(runner.html.includes('#A3202F') && runner.html.includes('M · mujer'), 'correo visual con la paleta de la web y la talla');
  assert.equal(runner.attachments[0].filename, 'ultra-trail-larre-2027.ics');
  assert.equal(runner.attachments[1].filename, 'ultra-trail-larre-reglamento-v2.4-es.pdf', 'adjunta el reglamento aceptado');
  assert.equal(Buffer.from(runner.attachments[1].content, 'base64').subarray(0, 5).toString(), '%PDF-');
  assert.ok(runner.html.includes('/correo/hero-es.gif') && runner.html.includes('/correo/stories-es.png') && runner.html.includes('/correo/perfil.png'), 'pieza visual: cabecera animada, perfil y stories');
  assert.match(runner.html, />00\d</, 'dorsal con el nº de inscripción en tres cifras'); assert.ok(runner.text.includes('de 3 plazas') || runner.text.includes('de 300 plazas'));
  assert.ok(Buffer.from(runner.attachments[0].content, 'base64').toString().includes('DTEND;VALUE=DATE:20271102'));
  const org = sent.find((m) => m.to[0] === 'ignacio@musubigara.org'); assert.ok(org.text.includes('bizum')); assert.ok(org.text.includes('LARRE-2222-3333')); assert.ok(!org.text.includes('11111111H'), 'el aviso interno no lleva el documento');
  const r2 = await send('checkout.session.completed', { ...s, status: 'complete', payment_status: 'paid' }, ev);
  assert.equal((await r2.json()).duplicate, true); assert.equal(sent.length, 2);
  const st = await (await ins(new Request(`http://x/api/inscripcion?session_id=${s.id}`), {})).json();
  assert.equal(st.estado, 'pagada');
  const again = await post(base({ email: 'pre@example.com', documento: '11111111H' }));
  assert.equal(again.status, 409); assert.equal((await again.json()).error, 'already');
});

test('pago diferido: procesando mantiene la plaza; fallido la libera', async () => {
  await post(base({ email: 'lento@example.com', documento: '22222222J' }));
  const s = [...sessions.values()].at(-1);
  await send('checkout.session.completed', { ...s, status: 'complete', payment_status: 'unpaid' });
  let g = await (await ins(new Request('http://x/api/inscripcion'), {})).json();
  assert.equal(g.remaining, 0, 'ane (pendiente) + pre (pagada) + lento (procesando) = 3 de 3');
  const full = await post(base({ email: 'tarde@example.com', documento: '33333333P' }));
  assert.equal(full.status, 409); assert.equal((await full.json()).error, 'full');
  await send('checkout.session.async_payment_failed', s);
  g = await (await ins(new Request('http://x/api/inscripcion'), {})).json();
  assert.equal(g.remaining, 1);
});

test('página caducada libera la plaza', async () => {
  const ane = [...sessions.values()].find((x) => x.metadata.key === lib.keyOf('ane@example.com'));
  await send('checkout.session.expired', { ...ane, status: 'expired' });
  const g = await (await ins(new Request('http://x/api/inscripcion'), {})).json();
  assert.equal(g.remaining, 2);
});

test('relevos: máximo 4 por equipo', async () => {
  process.env.INSCRIPCION_PLAZAS = '50';
  const docs = ['44444444A', '55555555K', '66666666Q', '77777777B'];
  for (let i = 0; i < 3; i++) assert.equal((await post(base({ email: `r${i}@example.com`, documento: docs[i], modalidad: 'relevos', equipo: 'los rapidos' }))).status, 200);
  const fifth = await post(base({ email: 'r9@example.com', documento: docs[3], modalidad: 'relevos', equipo: 'LOS RÁPIDOS' }));
  assert.equal(fifth.status, 409); assert.equal((await fifth.json()).error, 'teamfull');
});

const tarifas = async () => (await (await ins(new Request('http://x/api/inscripcion'), {})).json()).fees;

test('precio: cuota, gestión y seguro de accidentes salen de precios.mjs y se cobran en líneas aparte', async () => {
  const f = await tarifas();
  assert.deepEqual(f.gestion, { individual: 20.14, relevos: 17.64 }); assert.equal(f.seguroAccidentes, 12); assert.equal(f.seguroCancelacion, null);
  for (const [i, [modalidad, gestion]] of [['individual', 2014], ['relevos', 1764]].entries()) {
    assert.equal((await post(base({ email: `precio${i}@example.com`, documento: ['61000002T', '61000003R'][i], modalidad, equipo: modalidad === 'relevos' ? 'Equipo precio' : '' }))).status, 200);
    const a = createdArgs.at(-1);
    assert.deepEqual(a.line_items.map((l) => l.price_data.unit_amount), [modalidad === 'relevos' ? 13500 : 18500, gestion, 1200]);
    assert.deepEqual(a.line_items[1].tax_rates, a.line_items[0].tax_rates); assert.ok(a.line_items[0].tax_rates?.length); assert.deepEqual(a.line_items[2].tax_rates, a.line_items[0].tax_rates, 'el seguro lleva el 21 % incluido'); assert.equal(a.line_items[2].price_data.product_data.metadata, undefined, 'sin marca de exención');
    assert.equal(a.metadata.seguroAccidentes, 'cobrado');
  }
});

test('las variables antiguas de Netlify (porcentaje, margen y cotización) ya no cambian el precio', async () => {
  const viejas = { GASTOS_GESTION_PCT: '5', BELSUE_ACCIDENTES: '10,50', BELSUE_MARGEN_PCT: '5' };
  Object.assign(process.env, viejas);
  try { const f = await tarifas(); assert.equal(f.gestion.individual, 20.14); assert.equal(f.seguroAccidentes, 12); } finally { Object.keys(viejas).forEach((k) => delete process.env[k]); }
});

test('seguro de accidentes: sin la casilla no hay inscripción; la responsabilidad civil propia ya no se pide', () => {
  assert.equal(lib.validateIns(base({ aceptaSeguro: '' })).bad.aceptaSeguro, 'consent');
  const { f, bad } = lib.validateIns(base({ seguro: undefined, seguroEntidad: undefined, seguroNumero: undefined }));
  assert.deepEqual(bad, {}); assert.ok(!('seguro' in f) && !('seguroNumero' in f), 'no se guardan datos que no hacen falta');
});

test('seguro de cancelación: hoy no se ofrece y no se acepta en silencio', async () => {
  const r = await post(base({ email: 'sincan@example.com', documento: '61000006G', seguroCancelacion: 'si' }));
  assert.equal(r.status, 422); assert.equal((await r.json()).fields.seguroCancelacion, 'unavailable');
});

test('mismo importe en correos, aviso interno y hoja', async () => {
  const { insRunnerEmail, insInternal } = await import('../netlify/functions/_lib/emails-inscripcion.mjs');
  const { insRowOf, INS_HEADERS } = await import('../netlify/functions/_lib/sheets.mjs');
  const rec = { ref: 'UTL-AAAA-BBBB', nombre: 'Ane', apellidos: 'E', modalidad: 'individual', importe: 21714, importeCuota: 18500, importeGestion: 2014, importeSeguro: 1200, costeSeguro: 1200, importeCancelacion: 0, costeCancelacion: 0, talla: 'S', corte: 'mujer', documento: '15243687T', numero: 5 };
  for (const lang of ['es', 'eu', 'en']) { const m = insRunnerEmail(lang, rec); for (const x of [m.text, m.html]) { assert.match(x, /217[.,]14/); assert.match(x, /20[.,]14/); assert.ok(!/undefined|NaN/.test(x), lang); } }
  assert.match(insInternal(rec).text, /217,14/);
  assert.equal(insRowOf(rec).length, INS_HEADERS.length);
});

test('cerrada antes de la apertura', async () => {
  process.env.INSCRIPCION_ABRE = '2999-01-01T00:00:00+01:00';
  const r = await post(base({ email: 'pronto@example.com', documento: '88888888Y' }));
  assert.equal(r.status, 403); assert.equal((await r.json()).error, 'notyet');
  process.env.INSCRIPCION_ABRE = '2020-01-01T00:00:00+01:00';
});

test('cambiar de modalidad tras cancelar: cierra la página anterior y cobra el importe nuevo', async () => {
  const who = { email: 'cambia@example.com', documento: '14141414W' };
  const a = await (await post(base(who))).json();
  const sa = [...sessions.values()].at(-1); assert.equal(sa.amount_total, 21714);
  const b = await (await post(base({ ...who, modalidad: 'relevos', equipo: 'Cambio' }))).json();
  const sb = [...sessions.values()].at(-1);
  assert.equal(sb.metadata.ref, sa.metadata.ref); assert.notEqual(b.url, a.url); assert.equal(sb.amount_total, 16464); assert.equal(sa.status, 'expired');
  // El aviso de caducidad de la primera página no toca la nueva.
  await send('checkout.session.expired', sa);
  assert.equal((await lib.get('inscripciones', lib.keyOf(who.email))).estado, 'pendiente');
  // Si ya la ha pagado y el webhook aún no ha llegado, no se abre otra: no se cobra dos veces.
  sb.status = 'complete';
  const c = await post(base({ ...who, talla: 'L' })); assert.equal(c.status, 409); assert.equal((await c.json()).error, 'processing');
  await send('checkout.session.completed', { ...sb, payment_status: 'paid' });
  assert.equal((await lib.get('inscripciones', lib.keyOf(who.email))).estado, 'pagada');
  // Segundo pago del mismo corredor: avisa a Ignacio, y devolverlo no anula la inscripción buena.
  sent.length = 0;
  await send('checkout.session.completed', { ...sa, id: 'cs_test_otra', payment_intent: 'pi_otro', payment_status: 'paid' });
  assert.equal(sent.length, 1); assert.match(sent[0].subject, /Pago duplicado/);
  sessions.set('cs_test_otra', { ...sa, id: 'cs_test_otra', payment_intent: 'pi_otro' });
  await send('charge.refunded', { id: 'ch_x', payment_intent: 'pi_otro', amount: 13500, amount_refunded: 13500 });
  assert.equal((await lib.get('inscripciones', lib.keyOf(who.email))).estado, 'pagada');
  // Devolver el pago bueno sí la anula.
  await send('charge.refunded', { id: 'ch_y', payment_intent: sb.payment_intent, amount: 13500, amount_refunded: 13500 });
  assert.equal((await lib.get('inscripciones', lib.keyOf(who.email))).estado, 'anulada');
});

test('devolución: la hoja cambia de estado, avisa si no puede y una nueva inscripción lleva otro número', async () => {
  const vm = await import('node:vm'); const { readFileSync } = await import('node:fs');
  const { INS_HEADERS } = await import('../netlify/functions/_lib/sheets.mjs');
  // Hoja simulada que ejecuta el Apps Script real de docs/.
  const data = [];
  const rango = (r, c, h = 1, w = 1) => ({ getValue: () => data[r - 1]?.[c - 1] ?? '', getValues: () => Array.from({ length: h }, (_, i) => Array.from({ length: w }, (_, j) => data[r - 1 + i]?.[c - 1 + j] ?? '')), setValues(v) { v.forEach((f, i) => { data[r - 1 + i] = [...f]; }); return this; }, setValue(v) { data[r - 1][c - 1] = v; return this; }, setFontWeight() { return this; }, sort() {} });
  const sh = { getLastRow: () => data.length, appendRow: (f) => data.push([...f]), setFrozenRows() {}, getRange: rango };
  const box = vm.createContext({ LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) }, PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'clave-hoja' }) }, SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => sh }) }, ContentService: { MimeType: {}, createTextOutput: (t) => ({ setMimeType: () => t }) } });
  vm.runInContext(readFileSync(new URL('../docs/apps-script-inscripciones.gs', import.meta.url), 'utf8'), box);
  let caida = false;
  const hoja = http.createServer((req, res) => { let b = ''; req.on('data', (d) => (b += d)); req.on('end', () => { res.end(caida ? '{"ok":false}' : box.doPost({ postData: { contents: b } })); }); });
  await new Promise((r) => hoja.listen(0, r));
  const antes = { url: process.env.SHEETS_INSCRIPCIONES_URL, tok: process.env.SHEETS_WEBHOOK_TOKEN, plazas: process.env.INSCRIPCION_PLAZAS };
  Object.assign(process.env, { SHEETS_INSCRIPCIONES_URL: `http://127.0.0.1:${hoja.address().port}/`, SHEETS_WEBHOOK_TOKEN: 'clave-hoja', INSCRIPCION_PLAZAS: '300' });
  const emails = [];
  const pagar = async (email, documento) => { emails.push(email); const r = await post(base({ email, documento })); assert.equal(r.status, 200); const s = [...sessions.values()].at(-1); s.status = 'complete'; await send('checkout.session.completed', { ...s, payment_status: 'paid' }); return s; };
  const fila = (ref) => data.find((f) => f[1] === ref);
  try {
    const a = await pagar('devuelve@example.com', '00000001R');
    assert.deepEqual(data[0], INS_HEADERS, 'la hoja y la web tienen las mismas columnas');
    assert.equal(fila(a.metadata.ref)[2], 'pagada');
    // Devolución parcial: la plaza sigue pagada y la hoja dice cuánto se ha devuelto.
    await send('charge.refunded', { id: 'ch_p', payment_intent: a.payment_intent, amount: 18500, amount_refunded: 9250 });
    assert.equal(fila(a.metadata.ref)[2], 'pagada · devuelto 92,50 €');
    assert.equal((await lib.get('inscripciones', lib.keyOf('devuelve@example.com'))).estado, 'pagada');
    // Devolución completa.
    sent.length = 0;
    await send('charge.refunded', { id: 'ch_t', payment_intent: a.payment_intent, amount: 18500, amount_refunded: 18500 });
    assert.equal(fila(a.metadata.ref)[2], 'anulada'); assert.doesNotMatch(JSON.stringify(sent), /no se ha actualizado/);
    // Se inscribe otra vez: número nuevo, fila nueva, y la anulada no cambia.
    const b = await pagar('devuelve@example.com', '00000001R');
    assert.notEqual(b.metadata.ref, a.metadata.ref); assert.equal(fila(b.metadata.ref)[2], 'pagada'); assert.equal(fila(a.metadata.ref)[2], 'anulada');
    // Un aviso atrasado del pago antiguo no toca la inscripción nueva.
    await send('charge.refunded', { id: 'ch_t', payment_intent: a.payment_intent, amount: 18500, amount_refunded: 18500 });
    assert.equal(fila(b.metadata.ref)[2], 'pagada');
    // La hoja falla: la ficha se anula igual y el aviso pide cambiarla a mano.
    caida = true; sent.length = 0;
    await send('charge.refunded', { id: 'ch_f', payment_intent: b.payment_intent, amount: 18500, amount_refunded: 18500 });
    assert.equal((await lib.get('inscripciones', lib.keyOf('devuelve@example.com'))).estado, 'anulada');
    assert.match(JSON.stringify(sent), /no se ha actualizado/);
  } finally {
    hoja.close(); for (const e of new Set(emails)) await limpiar(e);
    for (const [k, v] of [['SHEETS_INSCRIPCIONES_URL', antes.url], ['SHEETS_WEBHOOK_TOKEN', antes.tok], ['INSCRIPCION_PLAZAS', antes.plazas]]) if (v === undefined) delete process.env[k]; else process.env[k] = v;
  }
});

test('avalancha: 60 pagos confirmados a la vez → 60 números distintos, ninguno perdido', async () => {
  process.env.INSCRIPCION_PLAZAS = '300';
  const L = 'TRWAGMYFPDXBNJZSQVHLCKE'; const doc = (i) => { const n = 20000000 + i; return String(n) + L[n % 23]; };
  const from = sessions.size;
  const rs = await Promise.all(Array.from({ length: 60 }, (_, i) => post(base({ email: `masa${i}@example.com`, documento: doc(i) }))));
  assert.ok(rs.every((r) => r.status === 200));
  const mine = [...sessions.values()].slice(from); assert.equal(mine.length, 60);
  const ws = await Promise.all(mine.map((s) => send('checkout.session.completed', { ...s, status: 'complete', payment_status: 'paid' })));
  assert.ok(ws.every((r) => r.status === 200));
  const recs = await Promise.all(Array.from({ length: 60 }, (_, i) => lib.get('inscripciones', lib.keyOf(`masa${i}@example.com`))));
  assert.ok(recs.every((r) => r.estado === 'pagada')); assert.equal(new Set(recs.map((r) => r.numero)).size, 60);
});

test('dos pagos a la vez por la última plaza: se avisa del exceso', async () => {
  const { paid } = await lib.occupancy();
  process.env.INSCRIPCION_PLAZAS = String(paid + 2);
  const a = [['u1@example.com', '31313131G'], ['u2@example.com', '32323232R']].map(([email, documento]) => base({ email, documento }));
  const before = sessions.size;
  for (const x of a) { const n = Number(x.documento.slice(0, 8)); x.documento = x.documento.slice(0, 8) + 'TRWAGMYFPDXBNJZSQVHLCKE'[n % 23]; }
  process.env.INSCRIPCION_PLAZAS = '300';
  for (const x of a) assert.equal((await post(x)).status, 200);
  process.env.INSCRIPCION_PLAZAS = String(paid + 1);
  sent.length = 0;
  await Promise.all([...sessions.values()].slice(before).map((s) => send('checkout.session.completed', { ...s, status: 'complete', payment_status: 'paid' })));
  assert.ok(sent.some((m) => m.to[0] === 'ignacio@musubigara.org' && /cubiertas las plazas/.test(m.text)));
  process.env.INSCRIPCION_PLAZAS = '300';
});

test('estado público: caché corta que nunca cruza la hora de apertura; el estado de un pago no se guarda en caché', async () => {
  let r = await ins(new Request('http://x/api/inscripcion'), {});
  assert.equal(r.headers.get('netlify-cdn-cache-control'), 'public, max-age=15');
  process.env.INSCRIPCION_ABRE = new Date(Date.now() + 5500).toISOString();
  r = await ins(new Request('http://x/api/inscripcion'), {});
  assert.match(r.headers.get('netlify-cdn-cache-control'), /max-age=[45]$/);
  process.env.INSCRIPCION_ABRE = '2020-01-01T00:00:00+01:00';
  r = await ins(new Request('http://x/api/inscripcion?session_id=cs_test_1abc'), {});
  assert.equal(r.headers.get('netlify-cdn-cache-control'), null);
});

test('correo saturado: la inscripción sigue pagada, se pide reintento a Stripe y el correo sale una sola vez', async () => {
  process.env.MAIL_RETRY_MS = '1';
  const good = process.env.RESEND_API_URL; let hits = 0, fails = 2;
  const bad = http.createServer((q, w) => { q.resume(); q.on('end', () => { hits++; const ko = hits <= fails; w.writeHead(ko ? 429 : 200, { 'content-type': 'application/json' }); w.end('{"id":"m"}'); }); });
  await new Promise((r) => bad.listen(0, r)); process.env.RESEND_API_URL = `http://127.0.0.1:${bad.address().port}/`;
  const { sendMail } = await import('../netlify/functions/_lib/mail.mjs');
  assert.equal((await sendMail({ to: 'a@example.com', subject: 's', html: 'h', text: 't' })).ok, true); assert.equal(hits, 3);
  hits = 0; fails = 99;
  const email = 'sincorreo@example.com', n = 41414141;
  assert.equal((await post(base({ email, documento: n + 'TRWAGMYFPDXBNJZSQVHLCKE'[n % 23] }))).status, 200);
  const pago = { ...[...sessions.values()].at(-1), status: 'complete', payment_status: 'paid' };
  assert.equal((await send('checkout.session.completed', pago, 'evt_saturado')).status, 500, 'error → Stripe reintenta');
  const rec = await lib.get('inscripciones', lib.keyOf(email)); assert.equal(rec.estado, 'pagada'); assert.equal(rec.correoPendiente, true);
  process.env.RESEND_API_URL = good; bad.close();
  const before = sent.length;
  assert.equal((await send('checkout.session.completed', pago, 'evt_saturado')).status, 200);
  await send('checkout.session.completed', pago, 'evt_saturado');
  assert.equal(sent.slice(before).filter((m) => [].concat(m.to).includes(email)).length, 1);
  const fin = await lib.get('inscripciones', lib.keyOf(email)); assert.equal(fin.correoPendiente, false); assert.equal(fin.numero, rec.numero);
});

test('correo rechazado por Resend (4xx): no se reintenta sin fin', async () => {
  const good = process.env.RESEND_API_URL;
  const bad = http.createServer((q, w) => { q.resume(); q.on('end', () => { w.writeHead(422); w.end('{}'); }); });
  await new Promise((r) => bad.listen(0, r)); process.env.RESEND_API_URL = `http://127.0.0.1:${bad.address().port}/`;
  const email = 'rechazado@example.com', n = 42424242;
  assert.equal((await post(base({ email, documento: n + 'TRWAGMYFPDXBNJZSQVHLCKE'[n % 23] }))).status, 200);
  assert.equal((await send('checkout.session.completed', { ...[...sessions.values()].at(-1), status: 'complete', payment_status: 'paid' })).status, 200);
  assert.equal((await lib.get('inscripciones', lib.keyOf(email))).correoPendiente, true);
  process.env.RESEND_API_URL = good; bad.close();
});

test('la web pública no acepta inscripciones con claves de prueba', async () => {
  const st = await (await ins(new Request('https://ultratraillarre.org/api/inscripcion'), {})).json();
  assert.equal(st.open, false); assert.equal(st.ready, false);
  const r = await ins(new Request('https://ultratraillarre.org/api/inscripcion', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(base({ email: 'publica@example.com' })) }), { ip: '10.9.9.9' });
  assert.equal(r.status, 503);
});

test('doce corredores con la misma IP pueden inscribirse (pagando sobre la marcha: tope de 8 sin pagar)', async () => {
  const cap = process.env.INSCRIPCION_PLAZAS; process.env.INSCRIPCION_PLAZAS = '5000';
  for (let i = 0; i < 12; i++) { const n = 43000000 + i; const r = await ins(new Request('http://x/api/inscripcion', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(base({ email: `club${i}@example.com`, documento: n + 'TRWAGMYFPDXBNJZSQVHLCKE'[n % 23] })) }), { ip: '10.8.8.8' }); assert.equal(r.status, 200); await send('checkout.session.completed', { ...[...sessions.values()].at(-1), status: 'complete', payment_status: 'paid' }); }
  process.env.INSCRIPCION_PLAZAS = cap;
});

test.after(() => srv.close());

test('correo de confirmación: idiomas, nº de dorsal y caso fuera de cupo', async () => {
  const { insRunnerEmail } = await import('../netlify/functions/_lib/emails-inscripcion.mjs');
  const r = { ref: 'UTL-AAAA-BBBB', nombre: 'Ane', apellidos: 'Etxeberria', modalidad: 'individual', importe: 18500, importeCuota: 18500, talla: 'S', corte: 'mujer', seguro: 'licencia', documento: '12345678Z', numero: 37 };
  for (const lang of ['es', 'eu', 'en']) {
    const m = insRunnerEmail(lang, r, new Date('2027-01-02T10:00:00+01:00'));
    assert.ok(m.html.includes(`/correo/hero-${lang}.gif`) && m.html.includes(`/correo/stories-${lang}.png`), lang);
    assert.ok(m.html.includes('>037<'), `${lang}: dorsal 037`);
    assert.ok(m.html.includes('>300<') && m.text.includes('300'), `${lang}: cuenta atrás 300 días el 2 de enero`);
    assert.ok(!/[{}]\$|undefined|NaN/.test(m.html + m.text), `${lang}: sin huecos`);
    assert.ok(m.html.includes('alt="') && !m.html.includes('alt=""'), `${lang}: textos alternativos`);
  }
  const fuera = insRunnerEmail('es', { ...r, numero: 301, exceso: true }, new Date('2027-01-02T10:00:00+01:00')); // fecha fija: el 1 ene la cuenta atrás marca 301 días
  assert.ok(!fuera.html.includes('>301<') && fuera.html.includes('UTL-AAAA-BBBB'), 'fuera de cupo: sin número, con referencia');
  const sinNum = insRunnerEmail('en', { ...r, numero: undefined }, new Date('2027-01-02T10:00:00+01:00'));
  assert.ok(sinNum.html.includes('UTL-AAAA-BBBB') && !sinNum.html.includes('of 300 places'));
});

test('tras pagar o cancelar se vuelve a la misma web: la preview a la preview y cualquier otra dirección a la web pública', async () => {
  process.env.INSCRIPCION_PLAZAS = '999';
  const preview = 'https://deploy-preview-15--larrelongdistance.netlify.app';
  const publica = 'https://ultratraillarre.org';
  const casos = [[preview, preview, '00000001R'], [publica, publica, '00000002W'], ['https://deploy-preview-15--otra-web.netlify.app', publica, '00000003A'], ['https://larrelongdistance.netlify.app.malo.com', publica, '00000004G']];
  process.env.URL = publica; // Netlify da aquí la dirección pública también en las previsualizaciones
  try {
    for (const [i, [desde, vuelve, documento]] of casos.entries()) {
      process.env.STRIPE_SECRET_KEY = desde === publica ? 'sk_live_simulada' : 'sk_test_simulada'; // la web pública solo funciona con claves reales
      const r = await ins(new Request(`${desde}/api/inscripcion`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(base({ email: `vuelta${i}@example.com`, documento })) }), { ip: `10.9.0.${i + 1}` });
      assert.equal(r.status, 200, JSON.stringify(await r.json()));
      const a = createdArgs.at(-1);
      assert.equal(a.success_url, `${vuelve}/inscripcion/confirmacion/?session_id={CHECKOUT_SESSION_ID}`);
      assert.equal(a.cancel_url, `${vuelve}/inscripcion/?pago=cancelado#inscribirse`);
    }
  } finally { delete process.env.URL; process.env.STRIPE_SECRET_KEY = 'sk_test_simulada'; process.env.INSCRIPCION_PLAZAS = '3'; }
});

test('euskera: formulario completo, mismas claves que el castellano y vuelta a su propia página', async () => {
  const F = (await import('../tools/i18n/inscripcion-form.mjs')).default;
  const { readFileSync, existsSync } = await import('node:fs');
  const claves = (o, p = '') => (o && typeof o === 'object' ? Object.keys(o).flatMap((k) => claves(o[k], `${p}.${k}`)) : [p]);
  assert.deepEqual(claves(F.eu), claves(F.es));
  assert.ok(existsSync('public/eu/izen-ematea/berrespena/index.html'));
  const campos = (f) => [...new Set(readFileSync(f, 'utf8').match(/ name="[^"]+"/g))].sort();
  assert.deepEqual(campos('public/eu/izen-ematea/index.html'), campos('public/inscripcion/index.html'));
  assert.match(readFileSync('public/eu/izen-ematea/index.html', 'utf8'), /name="idioma" value="eu"/);
  assert.match(readFileSync('netlify/functions/inscripcion.mjs', 'utf8'), /eu: \{ form: '\/eu\/izen-ematea\/', ok: '\/eu\/izen-ematea\/berrespena\/' \}/);
});

test('inscripción: el teléfono es obligatorio', async () => {
  const { validateIns } = await import('../netlify/functions/_lib/inscripcion.mjs');
  assert.equal(validateIns(base({ telefono: '' })).bad.telefono, 'phone');
  assert.equal(validateIns(base({ telefono: '+34 600 000 000' })).bad.telefono, undefined);
});

test('fechas de la prueba: correo, calendario y página de pago dicen lo mismo que hechos.json', async () => {
  const { readFile } = await import('node:fs/promises');
  const { insRunnerEmail } = await import('../netlify/functions/_lib/emails-inscripcion.mjs');
  const H = JSON.parse(await readFile(new URL('../tools/data/hechos.json', import.meta.url), 'utf8'));
  assert.equal(H.fechaFin, '2027-11-01');
  const fin = { es: /1 de noviembre de 2027/, eu: /azaroaren 1era/, en: /1 November 2027/ };
  const pago = { es: /29 oct–1 nov 2027/, eu: /urr\. 29 – aza\. 1/, en: /29 Oct–1 Nov 2027/ };
  const r = { ref: 'UTL-AAAA-BBBB', nombre: 'Ane', apellidos: 'E', modalidad: 'individual', importe: 18500, importeCuota: 18500, talla: 'S', corte: 'mujer', seguro: 'licencia', documento: '12345678Z', numero: 5 };
  process.env.INSCRIPCION_PLAZAS = '999';
  try {
    for (const [i, lang] of ['es', 'eu', 'en'].entries()) {
      const m = insRunnerEmail(lang, r);
      assert.match(m.text, fin[lang]); assert.match(m.html, fin[lang]);
      assert.ok(!/29\s?[–—-]\s?31|29 al 31|29tik 31/.test(m.html + m.text), `${lang}: sin la fecha antigua`);
      const ics = Buffer.from(m.attachments[0].content, 'base64').toString('utf8');
      assert.match(ics, /DTSTART;VALUE=DATE:20271029/); assert.match(ics, /DTEND;VALUE=DATE:20271102/, 'el fin es exclusivo: incluye el 1 de noviembre');
      const n = 62000001 + i;
      assert.equal((await post(base({ idioma: lang, email: `fecha${i}@example.com`, documento: n + 'TRWAGMYFPDXBNJZSQVHLCKE'[n % 23] }))).status, 200);
      assert.match(createdArgs.at(-1).line_items[0].price_data.product_data.description, pago[lang]);
    }
  } finally { process.env.INSCRIPCION_PLAZAS = '3'; }
});

test('aviso interno: sin documento, nacimiento, teléfonos, emergencia ni seguro', async () => {
  const { insInternal } = await import('../netlify/functions/_lib/emails-inscripcion.mjs');
  const r = { ref: 'UTL-AAAA-CCCC', nombre: 'Ane', apellidos: 'E', email: 'ane@example.com', modalidad: 'individual', importe: 18500, importeCuota: 18500, documento: '12345678Z', nacimiento: '1988-05-04', telefono: '+34600000000', emergenciaNombre: 'Koldo', emergenciaTelefono: '600111222', seguro: 'licencia', seguroEntidad: 'FVM', seguroNumero: 'A-123', observaciones: 'asma' };
  const m = insInternal(r);
  for (const x of ['12345678Z', '1988-05-04', '600000000', 'Koldo', '600111222', 'A-123', 'asma']) assert.ok(!m.text.includes(x) && !m.html.includes(x), x);
});
test('purga: borra lo no pagado a los 7 días y las IP a las 24 h; nunca lo pagado ni lo que está en proceso', async () => {
  const st = await import('../netlify/functions/_lib/store.mjs');
  const { purgar } = await import('../netlify/functions/_lib/purga.mjs');
  const now = Date.now(), hace = (d) => new Date(now - d * 864e5).toISOString();
  const casos = { p1: ['pendiente', 8], p2: ['caducada', 8], p3: ['fallida', 8], p4: ['pendiente', 6], p5: ['pagada', 400], p6: ['procesando', 8], p7: ['anulada', 400] };
  for (const [k, [estado, d]] of Object.entries(casos)) { await st.set('inscripciones', k, { v: 1, estado, caduca: hace(d) }); await st.set('inscripciones-documento', `d-${k}`, { key: k }); await st.set('inscripciones-sesion', `s-${k}`, { key: k }); }
  await st.set('ratelimit', 'vieja', [now - 25 * 36e5]); await st.set('ratelimit', 'nueva', [now - 25 * 36e5, now - 36e5]);
  await purgar(now);
  for (const k of ['p1', 'p2', 'p3']) { assert.equal(await st.get('inscripciones', k), null, k); assert.equal(await st.get('inscripciones-documento', `d-${k}`), null); assert.equal(await st.get('inscripciones-sesion', `s-${k}`), null); }
  for (const k of ['p4', 'p5', 'p6', 'p7']) { assert.ok(await st.get('inscripciones', k), k); assert.ok(await st.get('inscripciones-documento', `d-${k}`)); }
  assert.equal(await st.get('ratelimit', 'vieja'), null); assert.ok(await st.get('ratelimit', 'nueva'));
});

test('merchandising 10 %: el pago genera el código o reutiliza el de la preinscripción (uno por persona)', async () => {
  const { merchCodeFor } = await import('../netlify/functions/_lib/merch.mjs');
  (await import('../netlify/functions/_lib/store.mjs'))._vaciarMemoria(); // plazas libres para esta prueba
  const previo = await merchCodeFor('merchpre@example.com', 'LARRE-AAAA-BBBB', 'preinscripcion');
  assert.match(previo, /^MERCH-/);
  for (const [email, doc, esperado] of [['merchpre@example.com', '22222222J', previo], ['merchnuevo@example.com', '33333333P', null]]) {
    const pr = await post(base({ email, documento: doc, merch: 'si' })); assert.equal(pr.status, 200, JSON.stringify(await pr.clone().json()));
    const s = [...sessions.values()].at(-1);
    sent.length = 0;
    await send('checkout.session.completed', { ...s, status: 'complete', payment_status: 'paid' });
    const runner = sent.find((m) => m.to[0] === email); const org = sent.find((m) => m.to[0] !== email);
    const mc = (runner.text.match(/MERCH-[0-9A-Z]{4}-[0-9A-Z]{4}/) || [])[0];
    assert.ok(mc, 'código en el correo'); if (esperado) assert.equal(mc, esperado);
    assert.ok(runner.html.includes(mc) && org.text.includes(mc));
    assert.equal(await merchCodeFor(email, 'otra'), mc, 'un solo código por persona');
  }
});

test('confirmación: antes de pagar no da datos; pagada, devuelve lo que muestra la página y nada más', async () => {
  (await import('../netlify/functions/_lib/store.mjs'))._vaciarMemoria();
  await post(base({ email: 'conf@example.com', documento: '44444444A' }));
  const s = [...sessions.values()].at(-1);
  const estado = async () => (await ins(new Request(`http://x/api/inscripcion?session_id=${s.id}`), {})).json();
  assert.deepEqual(Object.keys(await estado()).sort(), ['estado', 'ok']);
  await send('checkout.session.completed', { ...s, status: 'complete', payment_status: 'paid' });
  const j = await estado();
  assert.equal(j.estado, 'pagada'); assert.equal(j.talla, 'M'); assert.ok(j.numero >= 1); assert.ok(j.importe > 0);
  assert.deepEqual(Object.keys(j).sort(), ['equipo', 'estado', 'importe', 'modalidad', 'nombre', 'numero', 'ok', 'ref', 'talla']);
});

// Al límite (petición de Ignacio, 30/12/2026): «todo debe ir perfecto el 2 de enero; ponlo al límite».
test('al límite: se llenan todas las plazas a la vez (ES/EU/EN, individual y relevos), ningún número se pierde ni se repite y la siguiente no entra', async () => {
  process.env.INSCRIPCION_PLAZAS = '300';
  const L = 'TRWAGMYFPDXBNJZSQVHLCKE'; const doc = (i) => { const n = 40000000 + i; return String(n) + L[n % 23]; };
  const { taken } = await lib.occupancy();
  const libres = 300 - taken; assert.ok(libres > 100, `quedan ${libres} plazas para la prueba`);
  const from = sessions.size;
  const idiomas = ['es', 'eu', 'en'];
  const rs = await Promise.all(Array.from({ length: libres }, (_, i) => post(base({
    idioma: idiomas[i % 3], email: `limite${i}@example.com`, documento: doc(i),
    ...(i % 4 === 0 ? { modalidad: 'relevos', equipo: `Equipo límite ${Math.floor(i / 16)}` } : {})
  }))));
  const malos = rs.filter((r) => r.status !== 200);
  assert.equal(malos.length, 0, `fallaron ${malos.length}: ${malos.length && (await malos[0].text())}`);
  const mine = [...sessions.values()].slice(from); assert.equal(mine.length, libres);
  // Stripe avisa de todos los pagos a la vez, y además repite la mitad de los avisos (reintentos).
  const ws = await Promise.all([...mine, ...mine.filter((_, i) => i % 2)].map((s) => send('checkout.session.completed', { ...s, status: 'complete', payment_status: 'paid' })));
  assert.ok(ws.every((r) => r.status === 200));
  const recs = await Promise.all(Array.from({ length: libres }, (_, i) => lib.get('inscripciones', lib.keyOf(`limite${i}@example.com`))));
  assert.ok(recs.every((r) => r && r.estado === 'pagada'));
  assert.equal(new Set(recs.map((r) => r.numero)).size, libres, 'cada inscrito tiene un número distinto');
  assert.ok(recs.every((r, i) => r.lang === idiomas[i % 3]), 'cada uno conserva su idioma');
  const occ = await lib.occupancy(); assert.equal(occ.taken, 300);
  const st = await (await ins(new Request('http://x/api/inscripcion'), {})).json();
  assert.equal(st.full, true); assert.equal(st.open, false); assert.equal(st.remaining, 0);
  const extra = await post(base({ email: 'la301@example.com', documento: doc(9999) }));
  assert.equal(extra.status, 409); assert.equal((await extra.json()).error, 'full');
});

test('aviso a la organización apagado por defecto (decisión de Ignacio, 30/12/2026): solo la confirmación al corredor, y la fila va a la hoja', async () => {
  process.env.INSCRIPCION_PLAZAS = '400'; delete process.env.INSCRIPCION_AVISO;
  const before = sessions.size;
  assert.equal((await post(base({ email: 'sinaviso@example.com', documento: '33333333P' }))).status, 200);
  const s = [...sessions.values()][before];
  sent.length = 0;
  assert.equal((await send('checkout.session.completed', { ...s, status: 'complete', payment_status: 'paid' })).status, 200);
  assert.ok(sent.some((m) => m.to[0] === 'sinaviso@example.com'), 'el corredor recibe su confirmación');
  assert.ok(!sent.some((m) => m.to[0] === 'ignacio@musubigara.org'), 'sin aviso por inscripción');
  const r = await lib.get('inscripciones', lib.keyOf('sinaviso@example.com'));
  assert.equal(r.estado, 'pagada'); assert.equal(r.correoPendiente, false); assert.equal(r.avisoPendiente, false);
  process.env.INSCRIPCION_AVISO = 'si'; process.env.INSCRIPCION_PLAZAS = '300';
});
