// Correo de apertura del 2 de enero a los preinscritos (sin red: Resend simulado).
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

const calls = []; let failBatch = 0; let rejectTo = '';
const srv = http.createServer((req, res) => {
  let b = ''; req.on('data', (d) => (b += d)); req.on('end', () => {
    const body = JSON.parse(b); calls.push({ path: req.url, key: req.headers['idempotency-key'] || '', body });
    if (req.url.endsWith('/batch')) {
      if (failBatch) { failBatch--; res.writeHead(422, { 'content-type': 'application/json' }); return res.end('{"message":"invalid to"}'); }
      res.writeHead(200, { 'content-type': 'application/json' }); return res.end(JSON.stringify({ data: body.map((_, i) => ({ id: `b${i}` })) }));
    }
    if (rejectTo && body.to.includes(rejectTo)) { res.writeHead(422, { 'content-type': 'application/json' }); return res.end('{"message":"invalid to"}'); }
    res.writeHead(200, { 'content-type': 'application/json' }); res.end('{"id":"m"}');
  });
});
await new Promise((r) => srv.listen(0, r));
Object.assign(process.env, { APERTURA_CORREO: 'si',
  RESEND_API_URL: `http://127.0.0.1:${srv.address().port}/emails`, RESEND_API_KEY: 're_test_key', LARRE_STORE: 'memory', MAIL_RETRY_MS: '1',
  INSCRIPCION_ABRE: '2027-01-02T00:00:00+01:00', INSCRIPCION_PLAZAS: '300', DATOS_CLAVE: Buffer.alloc(32, 7).toString('base64')
});
delete process.env.URL;

const { set, _vaciarMemoria } = await import('../netlify/functions/_lib/store.mjs');
const { enviarApertura } = await import('../netlify/functions/_lib/apertura.mjs');
const { aperturaEmail, payUrl } = await import('../netlify/functions/_lib/emails-apertura.mjs');
const fn = await import('../netlify/functions/apertura-inscripcion.mjs');

const OPEN = Date.parse('2027-01-02T00:05:00+01:00');
const pre = (n, extra = {}) => ({ code: `LARRE-AAAA-${String(n).padStart(4, '0').replace(/0/g, 'B')}`, when: `2026-12-0${n}T10:00:00Z`, lang: 'es', nombre: `Corredora${n}`, apellidos: 'Prueba', email: `c${n}@example.com`, modalidad: 'individual', ...extra });
async function seed(list) {
  _vaciarMemoria();
  for (const [i, p] of list.entries()) { await set('preinscripciones', `k${i}`, p); await set('preinscripciones-codigo', p.code, { key: `k${i}`, when: p.when, ...(p.usado ? { usado: 'x' } : {}) }); }
}
const batches = () => calls.filter((c) => c.path.endsWith('/batch'));
const singles = () => calls.filter((c) => !c.path.endsWith('/batch'));
const reset = () => { calls.length = 0; failBatch = 0; rejectTo = ''; };

test('se programa cada 10 minutos del 1 al 3 de enero', () => {
  assert.equal(fn.config.schedule, '*/10 * 1-3 1 *');
});

test('antes de la apertura no escribe a nadie', async () => {
  reset(); process.env.STRIPE_SECRET_KEY = 'sk_live_simulada'; await seed([pre(1)]);
  const r = await enviarApertura(Date.parse('2027-01-01T23:59:00+01:00'));
  assert.equal(r.estado, 'antes de la apertura'); assert.equal(calls.length, 0);
});

test('con la clave de prueba de Stripe no escribe a los corredores y avisa a Ignacio una sola vez', async () => {
  reset(); process.env.STRIPE_SECRET_KEY = 'sk_test_simulada'; await seed([pre(1), pre(2)]);
  const r = await enviarApertura(OPEN);
  assert.equal(r.estado, 'pagos sin preparar'); assert.equal(batches().length, 0);
  assert.equal(singles().length, 1); assert.match(singles()[0].body.subject, /URGENTE/); assert.deepEqual(singles()[0].body.to, ['ignacio@musubigara.org']);
  await enviarApertura(OPEN + 600000);
  assert.equal(singles().length, 1, 'el aviso no se repite cada 10 minutos');
});

test('envía una vez a cada preinscrito, en su idioma, salta a los ya inscritos y no repite', async () => {
  reset(); process.env.STRIPE_SECRET_KEY = 'sk_live_simulada';
  await seed([pre(1), pre(2, { lang: 'en', modalidad: 'relevos', equipo: 'Los del Gorbea' }), pre(3, { lang: 'eu' }), pre(4, { usado: true })]);
  const r = await enviarApertura(OPEN);
  assert.equal(r.enviados, 3); assert.equal(r.yaInscritos, 1); assert.equal(r.quedan, 0);
  assert.equal(batches().length, 1); const lote = batches()[0].body;
  assert.ok(batches()[0].key.startsWith('apertura-'), 'clave contra duplicados');
  assert.deepEqual(lote.map((m) => m.to[0]), ['c1@example.com', 'c2@example.com', 'c3@example.com'], 'por orden de preinscripción');
  assert.match(lote[0].subject, /Ya puedes inscribirte/); assert.match(lote[1].subject, /Registration is open/); assert.match(lote[2].subject, /Orain eman dezakezu izena/);
  assert.ok(lote[1].html.includes('/en/registration/?codigo=') && lote[1].html.includes('Los del Gorbea'));
  assert.ok(singles().some((c) => /Correo de apertura · 3 enviados · terminado/.test(c.body.subject)), 'resumen a Ignacio');
  reset();
  const r2 = await enviarApertura(OPEN + 600000);
  assert.equal(r2.enviados, 0); assert.equal(r2.yaEnviados, 3); assert.equal(calls.length, 0, 'la segunda vuelta no escribe a nadie');
});

test('si Resend rechaza el lote por una dirección, el resto sale en envíos sueltos', async () => {
  reset(); process.env.STRIPE_SECRET_KEY = 'sk_live_simulada'; await seed([pre(1), pre(2), pre(3)]);
  failBatch = 1; rejectTo = 'c2@example.com';
  const r = await enviarApertura(OPEN);
  assert.equal(r.enviados, 2); assert.equal(r.rechazados, 1); assert.equal(r.quedan, 0);
});

test('si Resend está caído, el lote queda pendiente para la siguiente vuelta', async () => {
  reset(); process.env.STRIPE_SECRET_KEY = 'sk_live_simulada'; await seed([pre(1)]);
  const port = srv.address().port; process.env.RESEND_API_URL = 'http://127.0.0.1:1/emails';
  const r = await enviarApertura(OPEN);
  assert.equal(r.enviados, 0); assert.equal(r.aplazados, 1); assert.equal(r.quedan, 1);
  process.env.RESEND_API_URL = `http://127.0.0.1:${port}/emails`;
  const r2 = await enviarApertura(OPEN + 600000);
  assert.equal(r2.enviados, 1);
});

test('apagado por defecto (decisión de Ignacio, 30/12/2026): sin APERTURA_CORREO=si no sale nada', async () => {
  reset(); process.env.STRIPE_SECRET_KEY = 'sk_live_simulada'; await seed([pre(1)]); delete process.env.APERTURA_CORREO;
  const r = await enviarApertura(OPEN); process.env.APERTURA_CORREO = 'si';
  assert.equal(r.estado, 'desactivado'); assert.equal(calls.length, 0);
});

test('el correo: enlace con el código, cabecera animada, cuotas reales con gestión y nada sin rellenar', () => {
  const fees = { solo: 18500, relay: 13500, gestSolo: 2014, gestRelay: 1764, accidentes: 1200, plazas: 300 };
  for (const lang of ['es', 'eu', 'en']) {
    const m = aperturaEmail(lang, { nombre: 'Ane', code: 'LARRE-AB12-CD34' }, fees);
    assert.ok(m.html.includes(payUrl(lang, 'LARRE-AB12-CD34').replace(/&/g, '&amp;')), lang);
    assert.ok(m.html.includes(`/correo/apertura-${lang}.gif`), lang);
    assert.ok(m.text.includes('LARRE-AB12-CD34') && m.text.includes('?codigo=LARRE-AB12-CD34'), lang);
    assert.ok(!/undefined|NaN|null/.test(m.html + m.text), lang);
    assert.ok(/Belsue/.test(m.text), 'seguro de accidentes');
  }
  const es = aperturaEmail('es', { nombre: 'Ane', code: 'LARRE-AB12-CD34' }, fees);
  assert.ok(es.html.includes('217,14 €') && es.html.includes('164,64 €'), 'totales del art. 7');
  assert.ok(aperturaEmail('en', { nombre: 'Ane', code: 'X' }, fees).html.includes('€217.14'));
  assert.ok(!es.html.includes('Klarna'));
});

test.after(() => srv.close());
