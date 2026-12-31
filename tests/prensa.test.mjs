// Nota de prensa (sin red: Resend y la web simulados).
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
const calls = []; let modo = 'ok';
const srv = http.createServer((q, r) => {
  if (q.method === 'GET') { r.end(fs.readFileSync('public' + q.url.split('?')[0])); return; }
  let b = ''; q.on('data', (d) => (b += d)); q.on('end', () => {
    const body = JSON.parse(b); const batch = q.url.endsWith('/batch');
    const st = modo === 'cuota' ? 429 : modo === 'mal' && (batch || body.to[0] === 'mal@x.es') ? 422 : 200;
    if (st === 200) calls.push(...(batch ? body : [body]));
    r.writeHead(st, { 'content-type': 'application/json' }); r.end(JSON.stringify(st !== 200 ? { message: 'no' } : batch ? { data: body.map((_, i) => ({ id: `${i}` })) } : { id: 'm' }));
  });
});
await new Promise((r) => srv.listen(0, r));
const B = `http://127.0.0.1:${srv.address().port}`;
Object.assign(process.env, { PRENSA_BASE: B, RESEND_API_URL: B + '/emails', RESEND_API_KEY: 're_t', LARRE_STORE: 'memory', MAIL_RETRY_MS: '1', INSCRIPCION_ABRE: '2027-01-02T00:00:00+01:00', CORREO_AVISO_DIA: '100000' }); // el aviso de cuota se prueba en cuota.test.mjs
const { _vaciarMemoria } = await import('../netlify/functions/_lib/store.mjs');
const { enviarPrensa } = await import('../netlify/functions/_lib/prensa.mjs');
const MEDIOS = Array.from({ length: 95 }, (_, i) => [`m${i}@example.com`, i % 9 ? 'es' : 'eu', i < 50 ? 1 : 2, `A la redacción de M${i}:`]);
const T = Date.parse('2026-12-29T13:00:00+01:00');
const reset = (m, env) => { _vaciarMemoria(); calls.length = 0; modo = m; if (env) process.env.PRENSA_ENVIO = env; else delete process.env.PRENSA_ENVIO; };

test('sin autorización: solo la prueba, una vez y a la organización', async () => {
  reset('ok'); assert.equal((await enviarPrensa(T, MEDIOS)).enviadas, 2); assert.equal((await enviarPrensa(T, MEDIOS)).enviadas, 0);
  assert.equal(calls.length, 2); for (const c of calls) assert.deepEqual(c.to, ['ignacio@musubigara.org']);
});
test('autorizado: uno por medio, en su idioma, sin destinatarios a la vista y sin repetir', async () => {
  reset('ok', 'si'); assert.equal((await enviarPrensa(T, MEDIOS)).enviados, MEDIOS.length); assert.equal((await enviarPrensa(T, MEDIOS)).enviados, 0);
  assert.equal(calls.length, MEDIOS.length); assert.equal(new Set(calls.map((c) => c.to[0])).size, MEDIOS.length);
  for (const c of calls) { assert.equal(c.to.length, 1); assert.ok(!c.cc && !c.bcc); const g = MEDIOS.find((m) => m[0] === c.to[0])[3]; assert.ok(c.html.includes(g) && c.text.startsWith(g)); for (const m of MEDIOS) assert.ok(!c.html.includes(m[0]) && !c.text.includes(m[0])); assert.ok(!c.subject.includes('PRUEBA')); assert.match(c.subject, MEDIOS.find((m) => m[0] === c.to[0])[1] === 'eu' ? /^Prentsa-oharra/ : /^Nota de prensa/); }
});
test('cuota agotada: para y lo reintenta; dirección mala: no frena al resto', async () => {
  reset('cuota', 'si'); const a = await enviarPrensa(T, MEDIOS); assert.equal(a.enviados, 0); assert.match(a.parada, /429/); modo = 'ok'; assert.equal((await enviarPrensa(T, MEDIOS)).enviados, MEDIOS.length);
  reset('mal', 'si'); const r = await enviarPrensa(T, [['a@x.es', 'es', 1, 'Hola:'], ['mal@x.es', 'es', 1, 'Hola:'], ['b@x.es', 'eu', 1, 'Hola:']]); assert.deepEqual([r.enviados, r.rechazados, r.quedan], [2, 1, 0]);
});
test('después de la apertura no sale', async () => { reset('ok', 'si'); assert.equal((await enviarPrensa(Date.parse('2027-01-02T00:00:00+01:00'), MEDIOS)).estado, 'ya abierta'); srv.close(); });
