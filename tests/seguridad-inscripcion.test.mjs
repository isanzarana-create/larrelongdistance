// Seguridad de la inscripción: datos cifrados en el almacén, tope de plazas sin pagar por conexión
// y ninguna respuesta que revele la inscripción de otra persona. Sin red: Stripe y Resend simulados.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import Stripe from 'stripe';

const srv = http.createServer((q, w) => { q.resume(); q.on('end', () => { w.writeHead(200, { 'content-type': 'application/json' }); w.end('{"id":"m"}'); }); });
await new Promise((r) => srv.listen(0, r));
test.after(() => srv.close());
process.env.RESEND_API_URL = `http://127.0.0.1:${srv.address().port}/`; process.env.RESEND_API_KEY = 're_test_key';

process.env.LARRE_STORE = 'memory';
process.env.STRIPE_SECRET_KEY = 'sk_test_simulada';
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_prueba';
process.env.INSCRIPCION_ABRE = '2020-01-01T00:00:00+01:00';
process.env.INSCRIPCION_CIERRA = '2999-01-01T00:00:00+01:00';
process.env.INSCRIPCION_PLAZAS = '300';
const CLAVE = Buffer.alloc(32, 7).toString('base64');
process.env.DATOS_CLAVE = CLAVE;
delete process.env.URL;

const real = new Stripe('sk_test_simulada');
const sessions = new Map(); let n = 0; let stripeCae = false; let ultimosArgs;
const fake = {
  webhooks: real.webhooks,
  checkout: { sessions: {
    create: async (args) => { ultimosArgs = args; if (stripeCae) throw new Error('caído'); const id = `cs_test_${++n}seg`; const s = { id, url: `https://checkout.stripe.com/c/pay/${id}`, status: 'open', payment_status: 'unpaid', amount_total: 18500, metadata: args.metadata, payment_intent: `pi_${n}` }; sessions.set(id, s); return s; },
    retrieve: async (id) => sessions.get(id),
    expire: async (id) => { const s = sessions.get(id); if (s.status !== 'open') throw new Error('no abierta'); s.status = 'expired'; return s; }
  } },
  paymentIntents: { retrieve: async (id) => ({ id, metadata: {}, latest_charge: { payment_method_details: { type: 'bizum' } } }) }
};
const lib = await import('../netlify/functions/_lib/inscripcion.mjs');
lib._setStripe(fake);
const ins = (await import('../netlify/functions/inscripcion.mjs')).default;
const hook = (await import('../netlify/functions/stripe-webhook.mjs')).default;
const almacen = await import('../netlify/functions/_lib/store.mjs');

const dni = (i) => String(i).padStart(8, '0') + 'TRWAGMYFPDXBNJZSQVHLCKE'[i % 23];
const datos = (i, o = {}) => ({ idioma: 'es', t: 9000, modalidad: 'individual', equipo: '', codigo: '', nombre: 'Maialen', apellidos: 'Goikoetxea', documento: dni(50000000 + i), nacimiento: '1988-05-04', sexo: 'mujer', email: `s${i}@example.com`, telefono: '+34 611 222 333', pais: 'España', emergenciaNombre: 'Koldo', emergenciaTelefono: '699888777', club: '', seguro: 'licencia', seguroEntidad: 'FVM', seguroNumero: 'POL-98765', observaciones: 'alergia al polen', talla: 'M', corte: 'mujer', conocio: 'instagram', conocioDetalle: '', permisoImagen: 'si', aceptaReglamento: 'si', aceptaSeguro: 'si', aceptaNoReembolso: 'si', consentimiento: 'si', 'bot-field': '', ...o });
const post = (d, ip) => ins(new Request('http://x/api/inscripcion', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) }), { ip });
const estado = async (sid) => { const r = await ins(new Request(`http://x/api/inscripcion?session_id=${sid}`), {}); return { status: r.status, ...(await r.json()) }; };
const abiertas = async () => (await ins(new Request('http://x/api/inscripcion'), {})).json();
const send = (type, object) => {
  const payload = JSON.stringify({ id: `evt_${Math.random().toString(36).slice(2)}`, object: 'event', type, data: { object } });
  return hook(new Request('http://x/api/stripe-webhook', { method: 'POST', headers: { 'stripe-signature': real.webhooks.generateTestHeaderString({ payload, secret: 'whsec_prueba' }) }, body: payload }));
};
const pagar = (s) => { s.status = 'complete'; s.payment_status = 'paid'; return send('checkout.session.completed', s); };
const ultima = () => [...sessions.values()].at(-1);
const reset = () => almacen._vaciarMemoria();

// ───────────── 1 · cifrado ─────────────
test('ningún dato personal queda legible en el almacén, ni antes ni después de pagar', async () => {
  reset();
  assert.equal((await post(datos(1, { modalidad: 'relevos', equipo: 'Basajaun Taldea' }), '1.1.1.1')).status, 200);
  const revisa = () => {
    const todo = almacen._volcadoMemoria();
    assert.ok(todo.includes('inscripciones-prueba/'), 'hay ficha guardada');
    for (const x of ['Maialen', 'Goikoetxea', dni(50000001), '1988-05-04', 's1@example.com', '611 222 333', 'Koldo', '699888777', 'POL-98765', 'polen', 'Basajaun']) assert.ok(!todo.includes(x), `se lee «${x}»`);
  };
  revisa();
  assert.equal((await pagar(ultima())).status, 200);
  revisa();
  const r = await lib.get('inscripciones', lib.keyOf('s1@example.com'));
  assert.equal(r.estado, 'pagada'); assert.equal(r.documento, dni(50000001)); assert.equal(r.emergenciaNombre, 'Koldo');
});

test('las claves del almacén no permiten adivinar DNI ni correos sin la clave secreta', async () => {
  reset();
  await post(datos(2), '1.1.1.2');
  const todo = almacen._volcadoMemoria();
  assert.ok(!todo.includes(almacen.sha('doc:' + dni(50000002))), 'un DNI se adivina probando 100 millones de huellas');
  assert.ok(!todo.includes(almacen.sha('s2@example.com')));
});

test('una ficha alterada o copiada en el sitio de otra no se acepta', async () => {
  reset();
  await post(datos(3), '1.1.1.3'); await post(datos(4), '1.1.1.4');
  const a = lib.keyOf('s3@example.com'), b = lib.keyOf('s4@example.com');
  const ficha = await almacen.get('inscripciones-prueba', a);
  await almacen.set('inscripciones-prueba', b, ficha);
  await assert.rejects(lib.getStrict('inscripciones', b));
  assert.equal((await post(datos(4, { talla: 'L' }), '1.1.1.4')).status, 502, 'no se pisa una ficha que no se puede leer');
});

test('sin clave (o con una mal escrita) la inscripción no se abre ni guarda nada', async () => {
  reset();
  try {
    for (const mala of ['', 'corta', Buffer.alloc(16, 1).toString('base64')]) {
      process.env.DATOS_CLAVE = mala;
      const g = await abiertas(); assert.equal(g.open, false); assert.equal(g.ready, false);
      assert.equal((await post(datos(5), '1.1.1.5')).status, 503);
    }
    assert.ok(!almacen._volcadoMemoria().includes('inscripciones-prueba/'));
  } finally { process.env.DATOS_CLAVE = CLAVE; }
});

test('con otra clave las plazas ocupadas se siguen contando y el pago no se pierde (Stripe reintenta)', async () => {
  reset();
  await post(datos(6), '1.1.1.6'); const s = ultima();
  try {
    process.env.DATOS_CLAVE = Buffer.alloc(32, 9).toString('base64');
    assert.equal((await abiertas()).remaining, 299);
    assert.equal((await pagar(s)).status, 500);
  } finally { process.env.DATOS_CLAVE = CLAVE; }
  assert.equal((await pagar(s)).status, 200);
  assert.equal((await lib.get('inscripciones', lib.keyOf('s6@example.com'))).estado, 'pagada');
});

// ───────────── 2 · plazas sin pagar ─────────────
test('una conexión no puede tener más de 8 plazas sin pagar', async () => {
  reset();
  for (let i = 0; i < 8; i++) assert.equal((await post(datos(100 + i), '2.2.2.2')).status, 200);
  const r = await post(datos(108), '2.2.2.2');
  assert.equal(r.status, 429); assert.equal((await r.json()).error, 'holds');
  assert.equal((await post(datos(109), '2.2.2.3')).status, 200, 'otra conexión sí puede');
});

test('el tope aguanta 30 envíos en el mismo instante', async () => {
  reset();
  const rs = await Promise.all(Array.from({ length: 30 }, (_, i) => post(datos(200 + i), '3.3.3.3')));
  assert.equal(rs.filter((r) => r.status === 200).length, 8);
  assert.equal((await abiertas()).remaining, 292);
});

test('un club de 12 se inscribe desde la misma conexión pagando sobre la marcha', async () => {
  reset();
  for (let i = 0; i < 12; i++) { assert.equal((await post(datos(300 + i), '4.4.4.4')).status, 200); await pagar(ultima()); }
  assert.equal((await post(datos(313), '4.4.4.4')).status, 200);
});

test('el hueco vuelve al caducar la página de pago, por aviso de Stripe o por tiempo', async (t) => {
  reset();
  for (let i = 0; i < 8; i++) await post(datos(400 + i), '5.5.5.5');
  await send('checkout.session.expired', ultima());
  assert.equal((await post(datos(410), '5.5.5.5')).status, 200);
  assert.equal((await post(datos(411), '5.5.5.5')).status, 429);
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() + 32 * 60 * 1000 });
  assert.equal((await post(datos(411), '5.5.5.5')).status, 200);
});

test('corregir los datos o fallar Stripe no gasta huecos', async () => {
  reset();
  for (const talla of ['S', 'M', 'L', 'XL', 'XXL', 'XS', 'S', 'M', 'L', 'XL']) assert.equal((await post(datos(500, { talla }), '6.6.6.6')).status, 200);
  stripeCae = true;
  for (let i = 0; i < 10; i++) assert.equal((await post(datos(501 + i), '6.6.6.6')).status, 502);
  stripeCae = false;
  for (let i = 0; i < 7; i++) assert.equal((await post(datos(520 + i), '6.6.6.6')).status, 200);
  assert.equal((await post(datos(527), '6.6.6.6')).status, 429);
});

test('IPv6: cambiar de dirección dentro de la misma red no da más plazas', async () => {
  reset();
  for (let i = 0; i < 8; i++) assert.equal((await post(datos(600 + i), `2001:db8:1:1::${i + 1}`)).status, 200);
  assert.equal((await post(datos(608), '2001:db8:1:1:ffff::1')).status, 429);
  // Quien controla un bloque /48 entero tiene 65.536 redes: tope conjunto de 24.
  let ok = 0; for (let i = 0; i < 40; i++) ok += (await post(datos(620 + i), `2001:db8:1:${(i + 2).toString(16)}::1`)).status === 200 ? 1 : 0;
  assert.equal(ok, 16);
});

test('el tope se puede cambiar desde Netlify', async () => {
  reset(); process.env.INSCRIPCION_MAX_SIN_PAGAR = '2';
  try {
    for (let i = 0; i < 2; i++) assert.equal((await post(datos(700 + i), '7.7.7.7')).status, 200);
    assert.equal((await post(datos(702), '7.7.7.7')).status, 429);
  } finally { delete process.env.INSCRIPCION_MAX_SIN_PAGAR; }
});

// ───────────── 3 · la inscripción de otra persona ─────────────
test('quien escribe el correo de otra persona no obtiene su número de inscripción', async () => {
  reset();
  await post(datos(800), '8.8.8.1'); const victima = ultima();
  const ref = (await lib.get('inscripciones', lib.keyOf('s800@example.com'))).ref;
  // Pendiente de pago: otro formulario con el mismo correo y otro documento.
  let r = await post(datos(801, { email: 's800@example.com' }), '8.8.8.2');
  let j = await r.json(); assert.equal(r.status, 200);
  assert.ok(!JSON.stringify(j).includes(ref)); assert.ok(!JSON.stringify(await estado(ultima().id)).includes(ref));
  // Pagada.
  await post(datos(800), '8.8.8.1'); const buena = ultima(); assert.notEqual(buena.id, victima.id);
  const intruso = [...sessions.values()].at(-2);
  await pagar(buena);
  const pagada = (await lib.get('inscripciones', lib.keyOf('s800@example.com'))).ref;
  r = await post(datos(802, { email: 's800@example.com' }), '8.8.8.2'); j = await r.json();
  assert.equal(r.status, 409); assert.equal(j.error, 'already'); assert.equal(j.ref, undefined); assert.ok(!JSON.stringify(j).includes(pagada));
  // Con la dirección de una página de pago propia que nunca pagó.
  const e = await estado(intruso.id);
  assert.ok(!JSON.stringify(e).includes(pagada)); assert.equal(e.nombre, undefined);
});

test('pago en curso: tampoco se devuelve el número', async () => {
  reset();
  await post(datos(810), '8.8.9.1');
  await send('checkout.session.completed', { ...ultima(), status: 'complete', payment_status: 'unpaid' });
  const r = await post(datos(811, { email: 's810@example.com' }), '8.8.9.2'); const j = await r.json();
  assert.equal(j.error, 'processing'); assert.equal(j.ref, undefined);
});

test('quien paga sí ve su número en la página de confirmación', async () => {
  reset();
  await post(datos(820), '8.8.7.1'); const s = ultima();
  const antes = await estado(s.id); assert.equal(antes.estado, 'pendiente'); assert.equal(antes.ref, undefined);
  await pagar(s);
  const e = await estado(s.id);
  assert.equal(e.estado, 'pagada'); assert.match(e.ref, /^UTL-/); assert.equal(e.nombre, 'Maialen');
});

test('los textos del formulario no enseñan el número y explican el tope', async () => {
  const F = (await import('../tools/i18n/inscripcion-form.mjs')).default;
  for (const l of ['es', 'en']) { assert.ok(!F[l].errTop.already.includes('{ref}')); assert.ok(F[l].errTop.holds.includes('30')); }
});

test('Klarna no se ofrece: ni en la página de pago de Stripe ni en el formulario', async () => {
  reset();
  assert.equal((await post(datos(900), '9.1.1.1')).status, 200);
  assert.ok(ultimosArgs.excluded_payment_method_types.includes('klarna'));
  const { readFile } = await import('node:fs/promises');
  for (const p of ['inscripcion', 'en/registration', 'politica-privacidad', 'en/privacy-policy', 'eu/pribatutasun-politika']) assert.ok(!/klarna/i.test(await readFile(new URL(`../public/${p}/index.html`, import.meta.url), 'utf8')), p);
});

test('PayPal: el formulario y la página de pago dicen lo mismo (interruptor PAYPAL_ACTIVO)', async () => {
  const { PAYPAL_ACTIVO } = await import('../netlify/functions/_lib/pagos.mjs');
  reset();
  assert.equal((await post(datos(901), '9.1.1.2')).status, 200);
  assert.equal(ultimosArgs.excluded_payment_method_types.includes('paypal'), !PAYPAL_ACTIVO);
  const { readFile } = await import('node:fs/promises');
  for (const p of ['inscripcion', 'en/registration']) assert.equal(/paypal/i.test(await readFile(new URL(`../public/${p}/index.html`, import.meta.url), 'utf8')), PAYPAL_ACTIVO, p);
});
