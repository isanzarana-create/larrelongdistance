// Alerta del plan de TicketBAI WS: por facturas o por importe, un aviso por nivel y mes, y nunca rompe un pago.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import Stripe from 'stripe';
const sent = []; let status = 200;
const srv = http.createServer((q, r) => { let b = ''; q.on('data', (d) => (b += d)); q.on('end', () => { if (status === 200) sent.push(JSON.parse(b)); r.writeHead(status, { 'content-type': 'application/json' }); r.end('{"id":"m"}'); }); });
await new Promise((r) => srv.listen(0, r));
Object.assign(process.env, { RESEND_API_URL: `http://127.0.0.1:${srv.address().port}/emails`, RESEND_API_KEY: 're_t', LARRE_STORE: 'memory', MAIL_RETRY_MS: '1', NOTIFY_TO: 'org@example.com', STRIPE_SECRET_KEY: 'sk_live_simulada', STRIPE_WEBHOOK_SECRET: 'whsec_prueba', DATOS_CLAVE: Buffer.alloc(32, 7).toString('base64'), CORREO_AVISO_DIA: '100000' });
delete process.env.TBAI_PLAN;
const lib = await import('../netlify/functions/_lib/inscripcion.mjs');
const { avisoPlan, uso, PLANES } = await import('../netlify/functions/_lib/plan-tbai.mjs');
const { _vaciarMemoria } = await import('../netlify/functions/_lib/store.mjs');
const hook = (await import('../netlify/functions/stripe-webhook.mjs')).default;
const ENERO = Date.parse('2027-01-15T12:00:00Z');
const pon = (i, o = {}) => lib.setStrict('inscripciones', `k${i}`, { ref: `UTL-${i}`, estado: 'pagada', pagada: '2027-01-10T10:00:00.000Z', importe: 21714, modalidad: 'individual', nombre: 'A', apellidos: 'B', email: `c${i}@example.com`, lang: 'es', ...o });
const reset = () => { sent.length = 0; status = 200; _vaciarMemoria(); };

test('plan básico: avisa al 50, 75, 90 y 100 %, una vez por nivel', async () => {
  reset(); const en = [];
  for (let i = 1; i <= 32; i++) { await pon(i); const n = await avisoPlan(ENERO); if (n) en.push([i, n]); }
  assert.deepEqual(en, [[14, 50], [21, 75], [25, 90], [28, 100]]);
  assert.equal(sent.length, 4);
  assert.match(sent[0].subject, /^TicketBAI WS: 50 %/); assert.match(sent[3].subject, /^URGENTE/);
  assert.match(sent[3].text, /28 facturas y 6\.079,92 €/);
});
test('el límite de facturas también cuenta, y cada devolución es otra factura', () => {
  assert.equal(uso({ pagos: 10, devoluciones: 5, importe: 100 }, PLANES.basico).nivel, 50);
});
test('solo el mes en curso, en hora de Madrid, y solo lo cobrado', async () => {
  reset();
  await pon(1, { pagada: '2026-12-31T22:59:00.000Z' }); // 23:59 del 31 de diciembre
  await pon(2, { pagada: '2026-12-31T23:00:00.000Z' }); // 00:00 del 1 de enero
  await pon(3, { estado: 'pendiente', pagada: undefined }); await pon(4, { estado: 'anulada' });
  assert.deepEqual(await lib.cobrosDelMes(ENERO), { mes: '2027-01', pagos: 2, devoluciones: 1, importe: 43428 });
});
test('otros planes: profesional por importe; avanzado, sin avisos; mal escrito, el más bajo', async () => {
  reset(); for (let i = 1; i <= 30; i++) await pon(i);
  process.env.TBAI_PLAN = 'avanzado'; assert.equal(await avisoPlan(ENERO), 0);
  process.env.TBAI_PLAN = 'profesional'; assert.equal(await avisoPlan(ENERO), 0);
  process.env.TBAI_PLAN = 'otro'; assert.equal(await avisoPlan(ENERO), 100);
  delete process.env.TBAI_PLAN;
});
test('si el correo falla, se repite con el siguiente pago', async () => {
  reset(); for (let i = 1; i <= 14; i++) await pon(i);
  status = 422; assert.equal(await avisoPlan(ENERO), 0);
  status = 200; assert.equal(await avisoPlan(ENERO), 50);
});
test('pagos a la vez: un solo aviso, y cuenta también el último', async () => {
  reset(); for (let i = 1; i <= 13; i++) await pon(i);
  const a = [avisoPlan(ENERO), avisoPlan(ENERO)]; await pon(14); a.push(...Array.from({ length: 50 }, () => avisoPlan(ENERO)));
  await Promise.all(a);
  assert.equal(sent.length, 1);
});
test('se dispara con el aviso firmado de Stripe', async () => {
  reset(); const hoy = new Date().toISOString();
  for (let i = 1; i <= 13; i++) await pon(i, { pagada: hoy });
  await pon(14, { estado: 'pendiente', pagada: undefined, sesion: 'cs_live_x', reglamento: { version: '2.3' } });
  const real = new Stripe('sk_live_simulada');
  lib._setStripe({ webhooks: real.webhooks, paymentIntents: { retrieve: async () => ({ latest_charge: null }) } });
  const payload = JSON.stringify({ id: 'evt_1', object: 'event', type: 'checkout.session.completed', data: { object: { id: 'cs_live_x', payment_status: 'paid', amount_total: 21714, payment_intent: 'pi_1', metadata: { key: 'k14' } } } });
  const r = await hook(new Request('http://x/api/stripe-webhook', { method: 'POST', headers: { 'stripe-signature': real.webhooks.generateTestHeaderString({ payload, secret: 'whsec_prueba' }) }, body: payload }));
  assert.equal(r.status, 200);
  assert.equal(sent.filter((m) => /TicketBAI WS: 50 %/.test(m.subject)).length, 1);
  assert.equal(sent.filter((m) => [].concat(m.to).includes('c14@example.com')).length, 1, 'el corredor recibe su confirmación');
});
test.after(() => srv.close());
