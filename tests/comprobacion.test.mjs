// Comprobación de los cobros reales: abre y cierra una página de pago, espera el aviso firmado y escribe solo cuando toca.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import Stripe from 'stripe';
const sent = []; let status = 200;
const srv = http.createServer((q, r) => { let b = ''; q.on('data', (d) => (b += d)); q.on('end', () => { if (status === 200) sent.push(JSON.parse(b)); r.writeHead(status, { 'content-type': 'application/json' }); r.end('{"id":"m"}'); }); });
await new Promise((r) => srv.listen(0, r));
const base = { RESEND_API_URL: `http://127.0.0.1:${srv.address().port}/emails`, RESEND_API_KEY: 're_t', LARRE_STORE: 'memory', MAIL_RETRY_MS: '1', NOTIFY_TO: 'org@example.com', STRIPE_SECRET_KEY: 'rk_live_simulada', STRIPE_WEBHOOK_SECRET: 'whsec_buena', DATOS_CLAVE: Buffer.alloc(32, 7).toString('base64'), CORREO_AVISO_DIA: '100000' };
Object.assign(process.env, base);
const lib = await import('../netlify/functions/_lib/inscripcion.mjs');
const { comprobarPagos } = await import('../netlify/functions/_lib/comprobacion.mjs');
const { _vaciarMemoria, all } = await import('../netlify/functions/_lib/store.mjs');
const hook = (await import('../netlify/functions/stripe-webhook.mjs')).default;
const fn = await import('../netlify/functions/comprobacion-pagos.mjs');
const real = new Stripe('sk_live_simulada');
let creadas, cerradas, firma, error;
const fake = { webhooks: real.webhooks, taxRates: { create: async () => ({ id: 'txr_1' }) }, checkout: { sessions: {
  create: async (a) => { if (error) throw new Error(error); creadas.push(a); return { id: `cs_live_${creadas.length}`, url: 'https://checkout.stripe.com/x' }; },
  expire: async (id) => {
    cerradas.push(id);
    const payload = JSON.stringify({ id: `evt_${id}_${Math.random()}`, object: 'event', type: 'checkout.session.expired', data: { object: { id, metadata: creadas.at(-1).metadata } } });
    await hook(new Request('http://x/api/stripe-webhook', { method: 'POST', headers: { 'stripe-signature': real.webhooks.generateTestHeaderString({ payload, secret: firma }) }, body: payload }));
  } } } };
const reset = () => { Object.assign(process.env, base); lib._setStripe(fake); sent.length = 0; creadas = []; cerradas = []; firma = 'whsec_buena'; error = ''; status = 200; _vaciarMemoria(); };
const T = Date.parse('2027-01-01T10:00:00Z'); const run = (min = 0) => comprobarPagos({ now: T + min * 6e4, intentos: 2, pausa: 1 });

test('todo bien: misma página que el corredor (217,14 €), cerrada, un solo correo y ninguna plaza ocupada', async () => {
  reset();
  assert.deepEqual(await run(), { ok: true, fallo: '', correo: true }); assert.equal((await run(10)).correo, false);
  assert.equal(sent.length, 1); assert.match(sent[0].subject, /comprobados/);
  assert.equal(creadas[0].line_items.reduce((t, l) => t + l.price_data.unit_amount, 0), 21714); assert.ok(creadas[0].line_items.every((l) => l.tax_rates));
  assert.equal(cerradas.length, 2); assert.equal((await all('inscripciones')).length, 0); assert.equal((await lib.occupancy()).taken, 0);
});
test('secreto del webhook equivocado: urgente, uno cada 3 h, y avisa al recuperarse', async () => {
  reset(); firma = 'whsec_otra';
  assert.match((await run()).fallo, /STRIPE_WEBHOOK_SECRET/); await run(10); assert.equal(sent.length, 1); assert.match(sent[0].subject, /^URGENTE/);
  await run(180); assert.equal(sent.length, 2);
  firma = 'whsec_buena'; await run(190); assert.equal(sent.length, 3); assert.match(sent[2].subject, /comprobados/);
});
test('clave rechazada: lo dice sin enseñar la clave', async () => {
  reset(); error = 'Invalid API Key provided: rk_live_ABCDEF123';
  const r = await run(); assert.match(r.fallo, /rechaza/); assert.ok(!sent[0].text.includes('ABCDEF'));
});
test('clave de prueba en la web pública: fallo sin llamar a Stripe', async () => {
  reset(); process.env.STRIPE_SECRET_KEY = 'sk_test_x'; assert.match((await run()).fallo, /PRUEBA/); assert.equal(creadas.length, 0);
});
test('si el correo no sale, se repite en la siguiente', async () => {
  reset(); status = 422; assert.equal((await run()).correo, false); status = 200; assert.equal((await run(10)).correo, true);
});
test('solo del 31 de diciembre al 2 de enero', () => {
  assert.equal(fn.config.schedule, '*/10 * 1,2,31 1,12 *');
  assert.equal(fn.toca(Date.parse('2026-12-31T16:00:00+01:00')), true); assert.equal(fn.toca(Date.parse('2027-01-02T00:00:00+01:00')), true); assert.equal(fn.toca(Date.parse('2027-01-31T12:00:00+01:00')), false);
});
test.after(() => srv.close());
