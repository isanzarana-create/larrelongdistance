// Aviso de cuota de Resend (plan gratuito, 100 al día): a los 90 correos del día, un aviso a Ignacio, una sola vez.
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

const calls = []; let dailyHeader = '';
const srv = http.createServer((req, res) => {
  let b = ''; req.on('data', (d) => (b += d)); req.on('end', () => {
    const body = JSON.parse(b); calls.push({ path: req.url, body });
    const h = { 'content-type': 'application/json', ...(dailyHeader ? { 'x-resend-daily-quota': dailyHeader } : {}) };
    res.writeHead(200, h);
    res.end(req.url.endsWith('/batch') ? JSON.stringify({ data: body.map((_, i) => ({ id: `b${i}` })) }) : '{"id":"m"}');
  });
});
await new Promise((r) => srv.listen(0, r));
Object.assign(process.env, { RESEND_API_URL: `http://127.0.0.1:${srv.address().port}/emails`, RESEND_API_KEY: 're_test_key', LARRE_STORE: 'memory', MAIL_RETRY_MS: '1', NOTIFY_TO: 'org@example.com' });
delete process.env.CORREO_AVISO_DIA;
const { sendMail, sendBatch, _cuotaDe } = await import('../netlify/functions/_lib/mail.mjs');
const { _vaciarMemoria } = await import('../netlify/functions/_lib/store.mjs');
const avisos = () => calls.filter((c) => !c.path.endsWith('/batch') && c.body.to.includes('org@example.com') && /URGENTE/.test(c.body.subject));
const reset = () => { calls.length = 0; dailyHeader = ''; _vaciarMemoria(); };
const m = (i) => ({ to: `c${i}@example.com`, subject: 's', html: '<p>h</p>', text: 't' });

test('cuenta correos sueltos y en lote; avisa una sola vez al llegar a 90', async () => {
  reset();
  await sendBatch(Array.from({ length: 85 }, (_, i) => m(i)), 'k1');
  assert.equal((await _cuotaDe()).n, 85); assert.equal(avisos().length, 0);
  for (let i = 0; i < 4; i++) await sendMail(m(100 + i));
  assert.equal((await _cuotaDe()).n, 89); assert.equal(avisos().length, 0);
  await sendMail(m(200));
  assert.equal((await _cuotaDe()).n, 90); assert.equal(avisos().length, 1);
  assert.match(avisos()[0].body.subject, /90 correos/);
  for (let i = 0; i < 5; i++) await sendMail(m(300 + i));
  assert.equal(avisos().length, 1, 'no se repite el mismo día');
});

test('usa el contador de Resend si es mayor (otros envíos de la misma cuenta)', async () => {
  reset(); dailyHeader = '92';
  await sendMail(m(1));
  assert.equal((await _cuotaDe()).n, 92); assert.equal(avisos().length, 1);
});

test('el umbral se puede cambiar con CORREO_AVISO_DIA', async () => {
  reset(); process.env.CORREO_AVISO_DIA = '3';
  for (let i = 0; i < 3; i++) await sendMail(m(i));
  assert.equal(avisos().length, 1);
  delete process.env.CORREO_AVISO_DIA;
});

test.after(() => srv.close());
