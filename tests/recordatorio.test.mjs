// Recordatorio previo a la apertura (sin red: Resend simulado).
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';

const calls = []; let failBatch = 0; let rejectTo = '';
const srv = http.createServer((req, res) => {
  let b = ''; req.on('data', (d) => (b += d)); req.on('end', () => {
    const body = JSON.parse(b); const batch = req.url.endsWith('/batch'); calls.push({ batch, key: req.headers['idempotency-key'] || '', body });
    const mal = batch ? failBatch-- > 0 : rejectTo && body.to.includes(rejectTo);
    res.writeHead(mal ? 422 : 200, { 'content-type': 'application/json' });
    res.end(JSON.stringify(mal ? { message: 'invalid to' } : batch ? { data: body.map((_, i) => ({ id: `b${i}` })) } : { id: 'm' }));
  });
});
await new Promise((r) => srv.listen(0, r));
const URL_OK = `http://127.0.0.1:${srv.address().port}/emails`;
Object.assign(process.env, { RESEND_API_URL: URL_OK, RESEND_API_KEY: 're_test_key', LARRE_STORE: 'memory', MAIL_RETRY_MS: '1', INSCRIPCION_ABRE: '2027-01-02T00:00:00+01:00', RECORDATORIO_DESDE: '2026-12-30T19:00:00+01:00', DATOS_CLAVE: Buffer.alloc(32, 7).toString('base64'), STRIPE_SECRET_KEY: 'sk_live_simulada' });

const { set, _vaciarMemoria } = await import('../netlify/functions/_lib/store.mjs');
const { enviarRecordatorio } = await import('../netlify/functions/_lib/recordatorio.mjs');
const { recordatorioEmail } = await import('../netlify/functions/_lib/emails-recordatorio.mjs');
const { tarifas } = await import('../netlify/functions/_lib/apertura.mjs');

const HORA = Date.parse('2026-12-30T19:05:00+01:00');
const pre = (n, lang = 'es') => ({ code: `LARRE-AAAA-BBB${n}`, when: `2026-12-0${n}T10:00:00Z`, lang, nombre: `Corredora${n}`, email: `c${n}@example.com` });
const seed = async (...l) => { _vaciarMemoria(); calls.length = 0; failBatch = 0; rejectTo = ''; process.env.STRIPE_SECRET_KEY = 'sk_live_simulada'; for (const [i, p] of l.entries()) await set('preinscripciones', `k${i}`, p); };
const lotes = () => calls.filter((c) => c.batch);

test('sin autorización solo sale la muestra, una vez y solo a la organización', async () => {
  await seed(pre(1), pre(2)); delete process.env.RECORDATORIO_CORREO;
  assert.equal((await enviarRecordatorio(HORA)).enviadas, 3);
  assert.equal((await enviarRecordatorio(HORA + 6e5)).enviadas, 0);
  assert.equal(calls.length, 3); assert.equal(lotes().length, 0);
  for (const c of calls) { assert.deepEqual(c.body.to, ['ignacio@musubigara.org']); assert.match(c.body.subject, /^\[PRUEBA (ES|EU|EN)\]/); }
});

test('autorizado: ni antes de la hora ni después de la apertura, ni con «no» o una fecha mal escrita', async () => {
  await seed(pre(1)); process.env.RECORDATORIO_CORREO = 'si';
  assert.equal((await enviarRecordatorio(HORA - 36e5)).estado, 'antes de la hora');
  assert.equal((await enviarRecordatorio(Date.parse('2027-01-02T00:00:00+01:00'))).estado, 'ya abierta');
  process.env.RECORDATORIO_DESDE = 'mañana'; assert.equal((await enviarRecordatorio(HORA)).estado, 'antes de la hora'); process.env.RECORDATORIO_DESDE = '2026-12-30T19:00:00+01:00';
  process.env.RECORDATORIO_CORREO = 'no'; assert.equal((await enviarRecordatorio(HORA)).estado, 'desactivado');
  assert.equal(calls.length, 0);
});

test('autorizado: uno por persona, en su idioma, con su código, y no repite', async () => {
  await seed(pre(1), pre(2, 'eu'), pre(3, 'en')); process.env.RECORDATORIO_CORREO = 'si';
  assert.equal((await enviarRecordatorio(HORA)).enviados, 3);
  const m = lotes()[0].body; assert.ok(lotes()[0].key.startsWith('recordatorio-'));
  assert.deepEqual(m.map((x) => x.to), [['c1@example.com'], ['c2@example.com'], ['c3@example.com']]);
  assert.match(m[0].subject, /La inscripción abre/); assert.match(m[1].subject, /Izen-ematea/); assert.match(m[2].subject, /Registration opens/);
  m.forEach((x, i) => assert.ok(x.html.includes(`LARRE-AAAA-BBB${i + 1}`)));
  calls.length = 0; assert.equal((await enviarRecordatorio(HORA + 6e5)).yaEnviados, 3); assert.equal(calls.length, 0);
});

test('con Stripe en pruebas no escribe a nadie y avisa una vez', async () => {
  await seed(pre(1)); process.env.RECORDATORIO_CORREO = 'si'; process.env.STRIPE_SECRET_KEY = 'sk_test_simulada';
  await enviarRecordatorio(HORA); await enviarRecordatorio(HORA + 6e5);
  assert.equal(calls.length, 1); assert.match(calls[0].body.subject, /URGENTE/);
});

test('dirección rechazada: el resto sale; Resend caído: queda para la siguiente vuelta', async () => {
  process.env.RECORDATORIO_CORREO = 'si';
  await seed(pre(1), pre(2), pre(3)); failBatch = 1; rejectTo = 'c2@example.com';
  const r = await enviarRecordatorio(HORA); assert.deepEqual([r.enviados, r.rechazados, r.quedan], [2, 1, 0]);
  await seed(pre(1)); process.env.RESEND_API_URL = 'http://127.0.0.1:1/emails';
  assert.equal((await enviarRecordatorio(HORA)).quedan, 1);
  process.env.RESEND_API_URL = URL_OK; assert.equal((await enviarRecordatorio(HORA + 6e5)).enviados, 1);
});

test('el correo: importes de la web, sin camiseta ni PayPal, con imágenes que existen', () => {
  const fees = tarifas();
  for (const lang of ['es', 'eu', 'en']) {
    const m = recordatorioEmail(lang, { nombre: '<b>Ane</b>', code: 'LARRE-AB12-CD34' }, fees); const todo = m.html + m.text;
    assert.ok(todo.includes(lang === 'en' ? '€217.14' : '217,14 €') && todo.includes(lang === 'en' ? '€164.64' : '164,64 €'), lang);
    assert.ok(!/undefined|NaN|null/.test(todo) && !/paypal|klarna|[ck]amiseta|shirt/i.test(todo), lang); assert.ok(!todo.includes('Ane'), 'sin nombre propio');
    for (const [, f] of m.html.matchAll(/\/correo\/([\w.-]+)\?/g)) assert.ok(fs.existsSync(new URL(`../public/correo/${f}`, import.meta.url)), f);
    assert.ok(m.html.length < 100000, 'Gmail recorta a partir de 102 KB');
  }
});

test.after(() => srv.close());
