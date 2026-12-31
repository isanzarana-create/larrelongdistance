import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';

const sent = [];
let failMail = false; let failTo = '';
const srv = http.createServer((req, res) => {
  let b = ''; req.on('data', (d) => (b += d)); req.on('end', () => {
    const parsed = JSON.parse(b);
    if (failMail || (failTo && parsed.to.includes(failTo))) { res.writeHead(422, { 'content-type': 'application/json' }); return res.end(JSON.stringify({ message: 'domain not verified' })); }
    sent.push({ auth: req.headers.authorization, ...JSON.parse(b) });
    res.writeHead(200, { 'content-type': 'application/json' }); res.end(JSON.stringify({ id: 'mock-' + sent.length }));
  });
});
await new Promise((r) => srv.listen(0, r));
process.env.RESEND_API_URL = `http://127.0.0.1:${srv.address().port}/emails`;
process.env.RESEND_API_KEY = 're_test_key';
process.env.LARRE_STORE = 'memory';
process.env.PREINSCRIPCION_ABRE = '2020-01-01T00:00:00+01:00';
process.env.PREINSCRIPCION_CIERRA = '2099-01-01T00:00:00+01:00';
delete process.env.URL;

const { PRIV_VERSION } = await import('../netlify/functions/_lib/legal.mjs');
const pre = (await import('../netlify/functions/preinscripcion.mjs')).default;
const col = (await import('../netlify/functions/colabora.mjs')).default;
const post = (fn, data, ip = '10.0.0.1') => fn(new Request('http://x/api', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(data) }), { ip });
const base = (o = {}) => ({ idioma: 'es', t: 9000, modalidad: 'individual', nombre: 'Ane', apellidos: 'Etxeberria Ruiz', edad: 37, sexo: 'mujer', email: 'ane@example.com', telefono: '+34 600 000 000', referencias: 'UTMB 100K', federado: 'si', federacion: 'FEDME', descripcion: 'Corro por montaña desde hace diez años y me gustan las distancias largas.', observaciones: '', consentimiento: 'si', 'bot-field': '', ...o });

test('GET estado: abierta', async () => {
  const r = await pre(new Request('http://x/api/preinscripcion'), {});
  assert.deepEqual(await r.json(), { open: true, ended: false, opens: '2020-01-01T00:00:00+01:00', closes: '2099-01-01T00:00:00+01:00', cifrado: false });
});
test('preinscripción cerrada al abrirse la inscripción con pago: GET ended y POST rechazado', async () => {
  const prev = process.env.PREINSCRIPCION_CIERRA;
  process.env.PREINSCRIPCION_CIERRA = '2021-01-01T00:00:00+01:00';
  try {
    const g = await (await pre(new Request('http://x/api/preinscripcion'), {})).json();
    assert.equal(g.open, false); assert.equal(g.ended, true);
    const r = await post(pre, base({ email: 'tarde@example.com' }), '10.9.9.9');
    assert.equal(r.status, 403); assert.equal((await r.json()).error, 'ended');
  } finally { process.env.PREINSCRIPCION_CIERRA = prev; }
});
test('preinscripción válida: código, 2 correos, idioma y datos', async () => {
  sent.length = 0;
  const r = await post(pre, base({ idioma: 'eu', email: 'Aitor@Example.com', nombre: 'Aitor' }));
  const j = await r.json();
  assert.equal(r.status, 200); assert.equal(j.ok, true); assert.equal(j.mailSent, true);
  assert.match(j.code, /^LARRE-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}$/);
  assert.equal(sent.length, 2);
  const runner = sent.find((m) => m.to[0] === 'aitor@example.com'); const org = sent.find((m) => m.to[0] === 'ignacio@musubigara.org');
  assert.ok(runner && org);
  assert.equal(runner.auth, 'Bearer re_test_key');
  assert.match(runner.subject, /Aurre-izen-ematea jasota/); assert.ok(runner.html.includes(j.code)); assert.ok(runner.text.includes(j.code));
  assert.ok(runner.text.includes('urtarrilaren 2an'));
  assert.equal(org.reply_to, 'aitor@example.com'); assert.ok(org.html.includes('UTMB 100K')); assert.ok(org.text.includes('FEDME'));
});
test('duplicado: mismo correo devuelve el mismo código sin reenviar', async () => {
  sent.length = 0;
  const a = await (await post(pre, base({ email: 'dup@example.com' }), '10.0.0.2')).json();
  const n = sent.length;
  const b = await (await post(pre, base({ email: 'DUP@example.com' }), '10.0.0.2')).json();
  assert.ok(a.code); assert.equal(b.code, undefined); assert.equal(b.already, true);
  // Se reenvía al titular una sola vez por media hora, nunca al solicitante.
  assert.equal(sent.length, n + 1); assert.equal(sent[n].to[0], 'dup@example.com'); assert.ok(sent[n].text.includes(a.code));
  await post(pre, base({ email: 'dup@example.com' }), '10.0.0.2');
  assert.equal(sent.length, n + 1);
});
test('validación servidor: campos y códigos de error', async () => {
  const r = await post(pre, base({ email: 'mal', edad: 12, descripcion: 'corta', federado: 'si', federacion: '', consentimiento: '' }), '10.0.0.3');
  const j = await r.json();
  assert.equal(r.status, 422); assert.equal(j.error, 'validation');
  assert.deepEqual(j.fields, { edad: 'age', email: 'email', federacion: 'required', consentimiento: 'consent' });
});
test('antispam: honeypot y time-trap', async () => {
  sent.length = 0;
  const h = await post(pre, base({ 'bot-field': 'x', email: 'bot@example.com' }), '10.0.0.4');
  assert.equal(h.status, 200); assert.equal(sent.length, 0);
  const t = await post(pre, base({ t: 300, email: 'fast@example.com' }), '10.0.0.4');
  assert.equal(t.status, 400); assert.equal((await t.json()).error, 'spam');
});
test('límite de envíos por IP', async () => {
  let last;
  for (let i = 0; i < 7; i++) last = await post(pre, base({ email: `rl${i}@example.com` }), '10.9.9.9');
  assert.equal(last.status, 429); assert.equal((await last.json()).error, 'rate');
});
test('cerrada antes del 1 de diciembre', async () => {
  process.env.PREINSCRIPCION_ABRE = '2999-01-01T00:00:00+01:00';
  const r = await post(pre, base({ email: 'early@example.com' }), '10.0.0.5');
  assert.equal(r.status, 403); assert.equal((await r.json()).error, 'closed');
  const g = await pre(new Request('http://x/api/preinscripcion'), {});
  assert.equal((await g.json()).open, false);
  process.env.PREINSCRIPCION_ABRE = '2020-01-01T00:00:00+01:00';
});
test('Resend caído y sin almacén duradero: error 500 (nada se pierde en silencio)', async () => {
  failMail = true;
  const r = await post(pre, base({ email: 'nomail@example.com' }), '10.0.0.6'); const j = await r.json();
  failMail = false;
  assert.equal(r.status, 500); assert.equal(j.error, 'server');
});
test('Falla solo el correo al corredor: ok con mailSent=false', async () => {
  failTo = 'soft@example.com';
  const r = await post(pre, base({ email: 'soft@example.com' }), '10.0.0.7'); const j = await r.json();
  failTo = '';
  assert.equal(r.status, 200); assert.equal(j.mailSent, false); assert.ok(j.code);
});
test('colaboración: 2 correos en inglés', async () => {
  sent.length = 0;
  const r = await post(col, { idioma: 'en', t: 9000, empresa: 'Acme Outdoor', persona: 'Jo Smith', cargo: 'Brand manager', email: 'jo@acme.test', tipo: 'marca', mensaje: 'We would like to talk about supporting the race with durable gear.', consentimiento: 'si', 'bot-field': '' }, '10.0.1.1');
  assert.equal(r.status, 200); assert.equal((await r.json()).mailSent, true); assert.equal(sent.length, 2);
  assert.match(sent.find((m) => m.to[0] === 'jo@acme.test').subject, /We have received your message/);
  assert.equal(sent.find((m) => m.to[0] === 'ignacio@musubigara.org').reply_to, 'jo@acme.test');
});
test('escape HTML en correos', async () => {
  sent.length = 0;
  await post(pre, base({ email: 'xss@example.com', nombre: '<script>alert(1)</script>' }), '10.0.2.1');
  assert.ok(sent.every((m) => !m.html.includes('<script>alert')));
});
test('relevos: exige nombre de equipo y sin modalidad falla', async () => {
  const a = await (await post(pre, base({ modalidad: 'relevos', equipo: '' }), '10.0.0.7')).json();
  assert.deepEqual(a.fields, { equipo: 'required' });
  const b = await (await post(pre, base({ modalidad: '' }), '10.0.0.8')).json();
  assert.deepEqual(b.fields, { modalidad: 'required' });
  const c = await post(pre, base({ modalidad: 'relevos', equipo: 'Los de Izki', email: 'r@example.com' }), '10.0.0.9');
  assert.equal(c.status, 200);
});
test('hoja de cálculo: fila con 15 columnas y salta si no está configurada', async () => {
  const { appendRow, rowOf, HEADERS } = await import('../netlify/functions/_lib/sheets.mjs');
  const f = { nombre: 'Ana', apellidos: 'Pérez', edad: 38, sexo: 'F', email: 'a@b.c', referencias: 'x', federado: 'si', federacion: 'FVDM', descripcion: 'd', observaciones: '', modalidad: 'relevos', equipo: 'Txirrindu' };
  const row = rowOf('LARRE-AAAA-BBBB', '2026-12-01T00:00:00Z', 'es', f);
  assert.equal(row.length, HEADERS.length); assert.equal(row[8], 'Sí');
  delete process.env.SHEETS_WEBHOOK_URL; delete process.env.SHEETS_WEBHOOK_TOKEN;
  assert.equal((await appendRow(row)).skipped, true);
  process.env.SHEETS_WEBHOOK_URL = 'https://script.example/exec'; process.env.SHEETS_WEBHOOK_TOKEN = 'tok';
  const real = globalThis.fetch; let seen;
  globalThis.fetch = async (u, o) => { seen = { u, o }; return new Response('{"ok":true}', { status: 200 }); };
  try { assert.equal((await appendRow(row)).ok, true); } finally { globalThis.fetch = real; delete process.env.SHEETS_WEBHOOK_URL; delete process.env.SHEETS_WEBHOOK_TOKEN; }
  assert.equal(seen.u, 'https://script.example/exec'); assert.equal(JSON.parse(seen.o.body).token, 'tok');
});
test('correo del corredor: adjunto .ics de la apertura de inscripción (2 ene 2027)', async () => {
  sent.length = 0;
  await post(pre, base({ email: 'cal@example.com' }), '10.0.0.10');
  const runner = sent.find((m) => m.to[0] === 'cal@example.com');
  assert.equal(runner.attachments.length, 1);
  assert.equal(runner.attachments[0].filename, 'inscripcion-ultra-trail-larre.ics');
  const ics = Buffer.from(runner.attachments[0].content, 'base64').toString('utf8');
  assert.match(ics, /BEGIN:VCALENDAR/); assert.match(ics, /DTSTART;VALUE=DATE:20270102/); assert.match(ics, /DTEND;VALUE=DATE:20270103/);
  assert.match(runner.html, /calendar\.google\.com\/calendar\/render/);
});
test('ics.mjs: pliega líneas largas a 75 octetos (RFC 5545)', async () => {
  const { buildIcs } = await import('../netlify/functions/_lib/ics.mjs');
  const ics = buildIcs({ uid: 'x@y', dateISO: '2027-01-02', summary: 'S'.repeat(120), description: 'd', url: 'https://x.test' });
  assert.ok(ics.split('\r\n').every((l) => !l.startsWith(' ') ? l.length <= 75 : true));
});
test('resumen de preinscripciones: 404 sin ADMIN_TOKEN, 403 con token erróneo, cifras correctas con el token bueno', async () => {
  delete process.env.ADMIN_TOKEN;
  const resumen = (await import('../netlify/functions/preinscripciones-resumen.mjs')).default;
  const get = (headers = {}, ip = '10.0.0.20') => resumen(new Request('http://x/api/preinscripciones-resumen', { headers }), { ip });
  assert.equal((await get()).status, 404);
  process.env.ADMIN_TOKEN = 'secreto-test';
  assert.equal((await get()).status, 403);
  await post(pre, base({ email: 'relevo1@example.com', modalidad: 'relevos', equipo: 'Los Rápidos' }), '10.0.0.21');
  const r = await get({ 'x-admin-token': 'secreto-test' });
  const j = await r.json();
  assert.equal(r.status, 200); assert.equal(j.ok, true);
  assert.ok(j.total >= 1); assert.ok(j.relevos >= 1);
  delete process.env.ADMIN_TOKEN;
});
test.after(() => srv.close());

test('hoja: rowsOfRecords ordena por fecha y omite registros sin código', async () => {
  const { rowsOfRecords } = await import('../netlify/functions/_lib/sheets.mjs');
  const base = { nombre: 'A', apellidos: 'B', edad: 30, sexo: 'mujer', email: 'a@b.c', referencias: 'x', federado: 'si', descripcion: 'd', modalidad: 'relevos', equipo: 'E' };
  const rows = rowsOfRecords([
    { key: '1', value: { ...base, code: 'LARRE-2', when: '2026-12-02T00:00:00Z', lang: 'eu' } },
    { key: '2', value: { ...base, code: 'LARRE-1', when: '2026-12-01T00:00:00Z' } },
    { key: '3', value: { ...base, when: '2026-12-03T00:00:00Z' } }
  ]);
  assert.deepEqual(rows.map((r) => r[1]), ['LARRE-1', 'LARRE-2']);
  assert.equal(rows[0][12], 'es'); assert.equal(rows[1][13], 'Relevos'); assert.equal(rows[0].length, 20); // 17 + merchandising (marcado, código, canjeado)
});

test('hoja: syncRows envía action sync y lee added/total', async () => {
  process.env.SHEETS_WEBHOOK_URL = 'https://example.test/exec'; process.env.SHEETS_WEBHOOK_TOKEN = 't';
  const real = globalThis.fetch; let sent;
  globalThis.fetch = async (u, o) => { sent = JSON.parse(o.body); return new Response('{"ok":true,"added":2,"total":5}'); };
  try {
    const { syncRows } = await import('../netlify/functions/_lib/sheets.mjs');
    const r = await syncRows([[1], [2]]);
    assert.equal(sent.action, 'sync'); assert.equal(sent.rows.length, 2); assert.equal(r.added, 2); assert.equal(r.total, 5);
  } finally { globalThis.fetch = real; delete process.env.SHEETS_WEBHOOK_URL; delete process.env.SHEETS_WEBHOOK_TOKEN; }
});

test('hoja: la sincronización omite las pruebas anteriores a la apertura', async () => {
  const { realRecords } = await import('../netlify/functions/_lib/sync.mjs');
  const r = realRecords([{ value: { when: '2026-11-03T20:56:33Z' } }, { value: { when: '2026-12-01T13:01:39Z' } }], '2026-12-01T14:00:00+01:00');
  assert.equal(r.length, 1);
});

test('preinscripción: teléfono obligatorio y normalizado, con o sin avisos por WhatsApp', async () => {
  const { validatePre } = await import('../netlify/functions/_lib/validate.mjs');
  const base = { modalidad: 'individual', nombre: 'A', apellidos: 'B', edad: '30', sexo: 'mujer', email: 'a@b.co', federado: 'no', descripcion: 'x'.repeat(25), consentimiento: 'si' };
  let r = validatePre({ ...base, telefono: '600 11 22 33' });
  assert.equal(r.f.whatsapp, 'no'); assert.equal(r.f.telefono, '+34600112233'); assert.deepEqual(r.bad, {});
  assert.equal(validatePre(base).bad.telefono, 'required');
  r = validatePre({ ...base, whatsapp: 'si', telefono: '600 11 22 33' });
  assert.equal(r.f.telefono, '+34600112233'); assert.deepEqual(r.bad, {});
  r = validatePre({ ...base, whatsapp: 'si', telefono: '0033 6 12 34 56 78' });
  assert.equal(r.f.telefono, '+33612345678');
  assert.equal(validatePre({ ...base, whatsapp: 'si', telefono: '' }).bad.telefono, 'required');
  assert.equal(validatePre({ ...base, whatsapp: 'si', telefono: '12ab' }).bad.telefono, 'phone');
});
test('merchandising 10 %: con casilla hay código MERCH único en correo, aviso y fila; sin casilla no', async () => {
  sent.length = 0;
  const { rowOf } = await import('../netlify/functions/_lib/sheets.mjs');
  const r = await (await post(pre, base({ email: 'merch1@example.com', merch: 'si' }), '10.0.0.40')).json();
  const runner = sent.find((m) => m.to[0] === 'merch1@example.com'); const org = sent.find((m) => m.to[0] === 'ignacio@musubigara.org');
  const mc = (runner.text.match(/MERCH-[0-9A-HJKMNP-TV-Z]{4}-[0-9A-HJKMNP-TV-Z]{4}/) || [])[0];
  assert.ok(r.ok && mc); assert.ok(runner.html.includes(mc)); assert.ok(org.text.includes(mc));
  assert.match(runner.text, /un solo uso/); assert.match(runner.text, /recogida de dorsales/);
  const row = rowOf(r.code, 'x', 'es', { ...base(), merch: 'si', merchCodigo: mc });
  assert.deepEqual(row.slice(-3), ['Sí', mc, '']);
  sent.length = 0;
  await post(pre, base({ email: 'merch2@example.com' }), '10.0.0.41');
  assert.ok(!sent.some((m) => /MERCH-/.test(m.text)));
});

const vol = (await import('../netlify/functions/voluntarios.mjs')).default;
const vbase = (o = {}) => ({ idioma: 'es', t: 9000, nombre: 'Miren', apellidos: 'Ortiz', telefono: '600 111 222', email: 'miren@example.com', poblacion: 'Agurain', talla: 'M', corte: 'mujer', nivel: 'alta', vehiculo: 'si', carne: 'si', 'disp-sab-noche': 'si', 'disp-lun-manana': 'si', puesto: 'cabredo', mayor18: 'si', consentimiento: 'si', 'bot-field': '', ...o });
test('voluntarios: solicitud válida, correos sin DNI ni salud y duplicado', async () => {
  sent.length = 0;
  const r = await post(vol, vbase({ dni: '12345678Z', nacimiento: '1990-05-04', salud: 'Alergia a la penicilina', saludConsent: 'si' }), '10.0.1.1');
  const j = await r.json();
  assert.equal(r.status, 200); assert.equal(j.ok, true); assert.equal(sent.length, 2);
  const v = sent.find((m) => m.to[0] === 'miren@example.com'); const org = sent.find((m) => m.to[0] === 'ignacio@musubigara.org');
  assert.match(v.subject, /voluntariado/); assert.match(org.subject, /^Nuevo voluntario · VOL-/);
  for (const m of [v, org]) { assert.ok(!m.text.includes('12345678Z')); assert.ok(!m.text.includes('penicilina')); assert.ok(!m.text.includes('1990-05-04')); }
  assert.ok(v.text.includes('sáb. noche, lun. mañana'));
  const d = await (await post(vol, vbase({ email: 'MIREN@example.com' }), '10.0.1.1')).json();
  assert.equal(d.already, true);
});
test('voluntarios: mayoría de edad declarada y campos obligatorios', async () => {
  const r = await post(vol, vbase({ email: 'joven@example.com', mayor18: '', talla: 'XXXL', consentimiento: '' }), '10.0.1.2');
  const j = await r.json();
  assert.equal(r.status, 422);
  assert.deepEqual(j.fields, { mayor18: 'consent', talla: 'required', consentimiento: 'consent' });
});
test('voluntarios: fila de la hoja con las columnas de la cabecera', async () => {
  const { volRowOf, VOL_HEADERS } = await import('../netlify/functions/_lib/sheets.mjs');
  const { validateVol } = await import('../netlify/functions/_lib/validate.mjs');
  const { f } = validateVol(vbase());
  const row = volRowOf('VOL-1', 'w', 'es', f);
  assert.equal(row.length, VOL_HEADERS.length); assert.equal(row[4], ''); assert.equal(row[16], 'Sáb. noche, Lun. mañana'); assert.equal(row[6], '+34600111222');
});

// ── Cifrado de los datos sensibles en el almacén (20/12/2026) ──
const CLAVE_PRUEBA = Buffer.alloc(32, 7).toString('base64');
test('voluntarios: el móvil queda cifrado; DNI, nacimiento, salud y emergencia se descartan aunque los envíe una página antigua', async () => {
  process.env.DATOS_CLAVE = CLAVE_PRUEBA;
  const { get, sha } = await import('../netlify/functions/_lib/store.mjs');
  const { abrir, CAMPOS_VOLUNTARIO } = await import('../netlify/functions/_lib/campos.mjs');
  const viejo = { dni: '12345678Z', nacimiento: '1990-05-04', salud: 'Diabetes tipo 1', saludConsent: 'si', emergNombre: 'Jon', emergTel: '611222333' };
  const r = await post(vol, vbase({ email: 'cifra@example.com', ...viejo }), '10.0.1.10');
  assert.equal(r.status, 200);
  const key = sha('cifra@example.com');
  const raw = await get('voluntarios', key);
  assert.ok(!JSON.stringify(raw).includes('600111222'));
  const a = abrir(raw, CAMPOS_VOLUNTARIO, `voluntarios/${key}`);
  assert.equal(a.telefono, '+34600111222');
  for (const k of ['dni', 'nacimiento', 'salud', 'saludConsent', 'emergNombre', 'emergTel']) assert.equal(a[k], undefined, k);
  assert.equal(raw.privacidad.version, PRIV_VERSION); assert.equal(raw.privacidad.casillas.imagen, false);
  assert.equal(abrir(raw, CAMPOS_VOLUNTARIO, 'voluntarios/otro').telefono, '');
  delete process.env.DATOS_CLAVE;
});
test('voluntarios: sin DATOS_CLAVE el formulario funciona, pero los datos sensibles no se guardan en el almacén', async () => {
  delete process.env.DATOS_CLAVE;
  const { get, sha } = await import('../netlify/functions/_lib/store.mjs');
  sent.length = 0;
  const r = await post(vol, vbase({ email: 'sinclave@example.com', salud: 'asma', saludConsent: 'si' }), '10.0.1.11');
  assert.equal(r.status, 200); assert.equal(sent.length, 2);
  const raw = await get('voluntarios', sha('sinclave@example.com'));
  for (const k of ['dni', 'nacimiento', 'telefono', 'salud', 'emergNombre', 'emergTel']) assert.equal(raw[k], undefined, k);
  assert.ok(raw.id);
});
test('preinscripción: el teléfono se guarda cifrado y la hoja lo recibe legible', async () => {
  process.env.DATOS_CLAVE = CLAVE_PRUEBA;
  const { get, sha } = await import('../netlify/functions/_lib/store.mjs');
  const { abrir, CAMPOS_PREINSCRIPCION } = await import('../netlify/functions/_lib/campos.mjs');
  const { rowOf } = await import('../netlify/functions/_lib/sheets.mjs');
  const r = await post(pre, base({ email: 'tel-cifrado@example.com', whatsapp: 'si', telefono: '+34 699 123 456' }), '10.0.0.60');
  assert.equal(r.status, 200);
  const key = sha('tel-cifrado@example.com');
  const raw = await get('preinscripciones', key);
  assert.ok(!JSON.stringify(raw).includes('699123456') && !JSON.stringify(raw).includes('699 123 456'));
  const fila = rowOf(raw.code, raw.when, 'es', abrir(raw, CAMPOS_PREINSCRIPCION, `preinscripciones/${key}`));
  assert.match(String(fila[16]), /699/);
  delete process.env.DATOS_CLAVE;
});
test('fichas antiguas: se cifran solas al sincronizar, y sin clave no se tocan', async () => {
  const { get, set, sha } = await import('../netlify/functions/_lib/store.mjs');
  const { cifrarAntiguos } = await import('../netlify/functions/_lib/sync.mjs');
  const key = sha('antiguo@example.com');
  await set('voluntarios', key, { id: 'VOL-OLD', when: '2026-12-18T10:00:00Z', email: 'antiguo@example.com', dni: '87654321X', salud: 'epilepsia', telefono: '+34600999888' });
  delete process.env.DATOS_CLAVE;
  assert.equal((await cifrarAntiguos()).sinClave, true);
  assert.equal((await get('voluntarios', key)).dni, '87654321X');
  process.env.DATOS_CLAVE = CLAVE_PRUEBA;
  const c = await cifrarAntiguos();
  assert.ok(c.cifradas >= 1);
  const raw = await get('voluntarios', key);
  assert.ok(!JSON.stringify(raw).includes('87654321X') && !JSON.stringify(raw).includes('epilepsia'));
  assert.equal((await cifrarAntiguos()).cifradas, 0, 'lo ya cifrado no se repite');
  delete process.env.DATOS_CLAVE;
});

test('preinscripción: la descripción es opcional y se guarda la prueba de lo aceptado', async () => {
  const { get, sha } = await import('../netlify/functions/_lib/store.mjs');
  const r = await post(pre, base({ email: 'sindesc@example.com', descripcion: '' }), '10.0.0.90');
  assert.equal(r.status, 200);
  const raw = await get('preinscripciones', sha('sindesc@example.com'));
  assert.equal(raw.privacidad.version, PRIV_VERSION); assert.equal(raw.privacidad.casillas.privacidad, true); assert.equal(raw.privacidad.casillas.whatsapp, false);
});
test('páginas: sin analítica de terceros, información básica en los cuatro formularios y casillas opcionales sin marcar', async () => {
  const { readFileSync } = await import('node:fs');
  const lee = (p) => readFileSync(new URL(`../public/${p}`, import.meta.url), 'utf8');
  for (const p of ['index.html', 'eu/index.html', 'en/index.html', 'inscripcion/index.html', 'en/registration/index.html', 'voluntarios/index.html', 'politica-privacidad/index.html']) assert.ok(!/cloudflareinsights/.test(lee(p)), p);
  assert.ok(!/cloudflare/i.test(readFileSync(new URL('../netlify.toml', import.meta.url), 'utf8')));
  for (const [p, n] of [['index.html', 2], ['eu/index.html', 2], ['en/index.html', 2], ['inscripcion/index.html', 1], ['en/registration/index.html', 1], ['eu/izen-ematea/index.html', 1], ['voluntarios/index.html', 1], ['eu/boluntarioak/index.html', 1], ['en/volunteers/index.html', 1]]) assert.equal((lee(p).match(/class="rgpd[" ]/g) || []).length, n, p);
  const ins = lee('inscripcion/index.html');
  for (const k of ['permisoImagen', 'nombreMapa', 'novedades']) assert.match(ins, new RegExp(`name="${k}" value="si"><span>`), k);
  for (const p of ['index.html', 'inscripcion/index.html', 'voluntarios/index.html', 'politica-privacidad/index.html', 'reglamento/index.html']) assert.ok(!/nunca (con fines )?comerciales/.test(lee(p)), p);
});
