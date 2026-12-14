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
process.env.INSCRIPCION_ABRE = '2020-01-01T00:00:00+01:00';
process.env.INSCRIPCION_CIERRA = '2999-01-01T00:00:00+01:00';
process.env.INSCRIPCION_PLAZAS = '3';
delete process.env.URL;

const real = new Stripe('sk_test_simulada');
const sessions = new Map(); let n = 0; const createdArgs = [];
const taxRates = [];
const fake = {
  webhooks: real.webhooks,
  taxRates: { create: async (args) => { taxRates.push(args); return { id: `txr_${taxRates.length}` }; } },
  checkout: { sessions: {
    create: async (args) => { createdArgs.push(args); const id = `cs_test_${++n}abc`; const s = { id, url: `https://checkout.stripe.com/c/pay/${id}`, status: 'open', payment_status: 'unpaid', amount_total: args.line_items.reduce((t, li) => t + li.price_data.unit_amount * li.quantity, 0), metadata: args.metadata, payment_intent: `pi_${n}` }; sessions.set(id, s); return s; },
    retrieve: async (id) => sessions.get(id)
  } },
  paymentIntents: { retrieve: async (id) => ({ id, metadata: [...sessions.values()].find((s) => s.payment_intent === id)?.metadata || {}, latest_charge: { payment_method_details: { type: 'bizum' } } }) }
};
const lib = await import('../netlify/functions/_lib/inscripcion.mjs');
lib._setStripe(fake);
const ins = (await import('../netlify/functions/inscripcion.mjs')).default;
const hook = (await import('../netlify/functions/stripe-webhook.mjs')).default;
const { set } = await import('../netlify/functions/_lib/store.mjs');

let ip = 1;
const post = (data) => ins(new Request('http://x/api/inscripcion', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) }), { ip: `10.1.0.${ip++}` });
const base = (o = {}) => ({ idioma: 'es', t: 9000, modalidad: 'individual', equipo: '', codigo: '', nombre: 'Ane', apellidos: 'Etxeberria Ruiz', documento: '12345678Z', nacimiento: '1988-05-04', sexo: 'mujer', email: 'ane@example.com', telefono: '+34 600 000 000', pais: 'España', emergenciaNombre: 'Jon', emergenciaTelefono: '600111222', club: '', seguro: 'licencia', seguroEntidad: 'FVM', seguroNumero: 'A-123', observaciones: '', talla: 'M', corte: 'mujer', conocio: 'instagram', conocioDetalle: '', permisoImagen: 'si', aceptaReglamento: 'si', aceptaSeguro: 'si', aceptaNoReembolso: 'si', consentimiento: 'si', 'bot-field': '', ...o });
const send = async (type, object, id = `evt_${Math.random().toString(36).slice(2)}`) => {
  const payload = JSON.stringify({ id, object: 'event', type, data: { object } });
  const header = real.webhooks.generateTestHeaderString({ payload, secret: 'whsec_prueba' });
  return hook(new Request('http://x/api/stripe-webhook', { method: 'POST', headers: { 'stripe-signature': header }, body: payload }));
};

test('validación: DNI con letra incorrecta, menor de edad y aceptaciones', async () => {
  const r = await post(base({ documento: '12345678A', nacimiento: '2012-01-01', aceptaNoReembolso: '', email: 'x@example.com' }));
  assert.equal(r.status, 422);
  const j = await r.json();
  assert.equal(j.fields.documento, 'doc'); assert.equal(j.fields.nacimiento, 'age'); assert.equal(j.fields.aceptaNoReembolso, 'consent');
  const r2 = await post(base({ talla: 'XXXL', corte: '', conocio: 'tiktok', email: 'y@example.com' }));
  const j2 = await r2.json();
  assert.equal(j2.fields.talla, 'required'); assert.equal(j2.fields.corte, 'required'); assert.equal(j2.fields.conocio, 'required');
  assert.equal(lib.validDniNie('X1234567L'), true); assert.equal(lib.validDniNie('PA1234567'), null);
});

test('crea la página de pago con métodos dinámicos, importe y caducidad', async () => {
  const r = await post(base());
  const j = await r.json();
  assert.equal(r.status, 200, JSON.stringify(j)); assert.match(j.url, /^https:\/\/checkout\.stripe\.com/); assert.match(j.ref, /^UTL-/);
  const a = createdArgs.at(-1);
  assert.equal(a.payment_method_types, undefined, 'sin lista fija: Stripe muestra los métodos activados');
  assert.equal(a.line_items[0].price_data.unit_amount, 18500); assert.equal(a.line_items[0].price_data.currency, 'eur');
  assert.equal(a.customer_email, 'ane@example.com');
  assert.deepEqual(a.line_items[0].tax_rates, ['txr_1'], 'IVA 21 % incluido desglosado en Stripe');
  assert.equal(taxRates[0].inclusive, true); assert.equal(taxRates[0].percentage, 21);
  assert.equal(a.line_items.length, 1, 'sin seguro de día no hay segunda línea');
  assert.equal(a.metadata.talla, 'M mujer');
  assert.equal(lib.ivaDesglose(18500).base, 15289); assert.equal(lib.ivaDesglose(18500).iva, 3211);
  assert.ok(a.expires_at - Date.now() / 1000 >= 30 * 60);
  assert.match(a.success_url, /\/inscripcion\/confirmacion\/\?session_id=\{CHECKOUT_SESSION_ID\}$/);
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
  assert.equal(s.amount_total, 13500);
  sent.length = 0;
  const ev = 'evt_unico';
  const r1 = await send('checkout.session.completed', { ...s, status: 'complete', payment_status: 'paid' }, ev);
  assert.equal(r1.status, 200);
  assert.equal(sent.length, 2);
  const runner = sent.find((m) => m.to[0] === 'pre@example.com');
  assert.match(runner.subject, /Estás dentro/); assert.ok(runner.text.includes(j.ref)); assert.ok(runner.text.includes('135,00 €'));
  assert.ok(runner.text.includes('111,57 €') && runner.text.includes('23,43 €'), 'desglose de IVA de 135 €');
  assert.ok(runner.html.includes('#A3202F') && runner.html.includes('M · mujer'), 'correo visual con la paleta de la web y la talla');
  assert.equal(runner.attachments[0].filename, 'ultra-trail-larre-2027.ics');
  assert.ok(runner.html.includes('/correo/hero-es.gif') && runner.html.includes('/correo/cinta-es.png') && runner.html.includes('/correo/stories-es.png') && runner.html.includes('/correo/perfil.png'), 'pieza visual: cabecera animada, cinta, perfil y stories');
  assert.match(runner.html, />00\d</, 'dorsal con el nº de inscripción en tres cifras'); assert.ok(runner.text.includes('de 3 plazas') || runner.text.includes('de 300 plazas'));
  assert.ok(Buffer.from(runner.attachments[0].content, 'base64').toString().includes('DTEND;VALUE=DATE:20271101'));
  const org = sent.find((m) => m.to[0] === 'ignacio@musubigara.org'); assert.ok(org.text.includes('bizum')); assert.ok(org.text.includes('LARRE-2222-3333')); assert.ok(org.text.includes('Cómo nos conoció: Instagram'));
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
  const ane = [...sessions.values()][0];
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

test('seguro de día: sin precio queda pendiente; con precio va en una segunda línea sin IVA', async () => {
  let r = await post(base({ email: 'dia1@example.com', documento: '12121212M', seguro: 'dia', seguroEntidad: '', seguroNumero: '' }));
  assert.equal(r.status, 200);
  let a = createdArgs.at(-1);
  assert.equal(a.line_items.length, 1); assert.equal(a.metadata.seguroDia, 'pendiente de precio');
  process.env.SEGURO_DIA_PRECIO = '12,50';
  const g = await (await ins(new Request('http://x/api/inscripcion'), {})).json();
  assert.equal(g.fees.seguroDia, 12.5);
  r = await post(base({ email: 'dia2@example.com', documento: '13131313S', seguro: 'dia', seguroEntidad: '', seguroNumero: '' }));
  assert.equal(r.status, 200);
  a = createdArgs.at(-1);
  assert.equal(a.line_items.length, 2); assert.equal(a.line_items[1].price_data.unit_amount, 1250); assert.equal(a.line_items[1].tax_rates, undefined);
  assert.equal([...sessions.values()].at(-1).amount_total, 18500 + 1250);
  delete process.env.SEGURO_DIA_PRECIO;
});

test('cerrada antes de la apertura', async () => {
  process.env.INSCRIPCION_ABRE = '2999-01-01T00:00:00+01:00';
  const r = await post(base({ email: 'pronto@example.com', documento: '88888888Y' }));
  assert.equal(r.status, 403); assert.equal((await r.json()).error, 'notyet');
  process.env.INSCRIPCION_ABRE = '2020-01-01T00:00:00+01:00';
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
  const fuera = insRunnerEmail('es', { ...r, numero: 301, exceso: true });
  assert.ok(!fuera.html.includes('>301<') && fuera.html.includes('UTL-AAAA-BBBB'), 'fuera de cupo: sin número, con referencia');
  const sinNum = insRunnerEmail('en', { ...r, numero: undefined });
  assert.ok(sinNum.html.includes('UTL-AAAA-BBBB') && !sinNum.html.includes('of 300 places'));
});
