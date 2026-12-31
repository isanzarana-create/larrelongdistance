// Preinscripción de Ultra Trail Larre®. GET → estado (abierta/cerrada). POST → registra y envía los correos.
import { cfg, json, rateLimited, get, set, sha, readBody, clientIp, pickLang } from './_lib/handler.mjs';
import { validatePre } from './_lib/validate.mjs';
import { newCode } from './_lib/code.mjs';
import { merchCodeFor } from './_lib/merch.mjs';
import { sendMail } from './_lib/mail.mjs';
import { runnerEmail, internalPre } from './_lib/emails.mjs';
import { appendRow, rowOf } from './_lib/sheets.mjs';
import { sellar, abrir, CAMPOS_PREINSCRIPCION } from './_lib/campos.mjs';
import { hayClave } from './_lib/cifrado.mjs';
import { prueba } from './_lib/legal.mjs';

export const config = { path: '/api/preinscripcion' };
const isEnded = () => Date.now() >= new Date(cfg().preCloses).getTime();
const isOpen = () => Date.now() >= new Date(cfg().opens).getTime() && !isEnded();
const log = (...a) => console.log('[preinscripcion]', ...a);

export default async (req, ctx) => {
  const c = cfg();
  // «cifrado» solo dice si DATOS_CLAVE está bien puesta (sí/no); lo vigila la Action «Seguridad webs» de musubigara.
  if (req.method === 'GET') return json(200, { open: isOpen(), ended: isEnded(), opens: c.opens, closes: c.preCloses, cifrado: hayClave() });
  if (req.method !== 'POST') return json(405, { ok: false, error: 'server' }, { Allow: 'GET, POST' });

  let body;
  try { body = (await readBody(req)).data; } catch { return json(400, { ok: false, error: 'server' }); }
  const lang = pickLang(body.idioma);

  // Antispam: honeypot (respuesta falsa para no dar pistas) y tiempo mínimo de rellenado.
  if (body['bot-field']) { log('honeypot'); return json(200, { ok: true, code: newCode(), mailSent: true }); }
  const t = Number(body.t);
  if (!Number.isFinite(t) || t < 3000) { log('time-trap', body.t); return json(400, { ok: false, error: 'spam' }); }
  if (!isOpen()) return json(403, { ok: false, error: isEnded() ? 'ended' : 'closed' });
  if (await rateLimited('pre', clientIp(req, ctx))) return json(429, { ok: false, error: 'rate' });

  const { f, bad } = validatePre(body);
  if (Object.keys(bad).length) return json(422, { ok: false, error: 'validation', fields: bad });

  // Un correo, una preinscripción: si ya existe devolvemos su código sin reenviar nada.
  const key = sha(f.email);
  const prev = await get('preinscripciones', key);
  // Seguridad: el código nunca se devuelve a quien solo conoce el correo (sería suplantable el 2 de enero).
  // Se reenvía al buzón del titular, como mucho una vez cada 30 minutos.
  if (prev && prev.code) {
    const now = Date.now();
    let resent = false;
    if (!prev.lastResend || now - prev.lastResend > 30 * 60 * 1000) {
      const pf = abrir(prev, CAMPOS_PREINSCRIPCION, `preinscripciones/${key}`);
      const r = await sendMail({ to: prev.email, ...runnerEmail(prev.lang || lang, pf, prev.code), tags: [{ name: 'tipo', value: 'preinscripcion-reenvio' }] });
      resent = r.ok;
      await set('preinscripciones', key, sellar({ ...prev, lastResend: now }, CAMPOS_PREINSCRIPCION, `preinscripciones/${key}`));
    }
    log('duplicado', prev.code, { resent });
    return json(200, { ok: true, already: true, mailSent: true });
  }

  const code = newCode();
  const when = new Date().toISOString();
  // Código de merchandising (10 %): personal, de un solo uso; se marca como canjeado en la recogida de dorsales.
  if (f.merch === 'si') f.merchCodigo = await merchCodeFor(f.email, code, 'preinscripcion');
  const record = { code, when, lang, ...f, privacidad: prueba(when, { privacidad: true, whatsapp: f.whatsapp === 'si', merch: f.merch === 'si' }) };
  // El teléfono se guarda cifrado (sin DATOS_CLAVE, no se guarda en el almacén).
  const persisted = await set('preinscripciones', key, sellar(record, CAMPOS_PREINSCRIPCION, `preinscripciones/${key}`));
  await set('preinscripciones-codigo', code, { key, when });

  // Copia de seguridad en Netlify Forms (mejor esfuerzo).
  let formsOk = false;
  if (c.siteUrl) {
    try {
      const params = new URLSearchParams({ 'form-name': 'larre-preinscripcion', idioma: lang, codigo: code, modalidad: f.modalidad, equipo: f.equipo, nombre: f.nombre, apellidos: f.apellidos, edad: String(f.edad), sexo: f.sexo, email: f.email, referencias: f.referencias, federado: f.federado, federacion: f.federacion, descripcion: f.descripcion, observaciones: f.observaciones, whatsapp: f.whatsapp || 'no', telefono: f.telefono || '', merch: f.merch || 'no', merchCodigo: f.merchCodigo || '', consentimiento: 'si', enviado: when });
      const r = await fetch(c.siteUrl + '/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: params, signal: AbortSignal.timeout(8000) });
      formsOk = r.ok || r.status === 303 || r.status === 302;
    } catch (e) { log('forms backup falló', String(e)); }
  }

  const [toRunner, toOrg, sheet] = await Promise.all([
    sendMail({ to: f.email, ...runnerEmail(lang, f, code), tags: [{ name: 'tipo', value: 'preinscripcion-corredor' }] }),
    sendMail({ to: c.notifyTo, replyTo: f.email, ...internalPre(f, code, lang, { when }), tags: [{ name: 'tipo', value: 'preinscripcion-aviso' }] }),
    appendRow(rowOf(code, when, lang, f))
  ]);
  log(code, { persisted, formsOk, runnerMail: toRunner.ok, orgMail: toOrg.ok, hoja: sheet.skipped ? 'no configurada' : sheet.ok, err: toRunner.error || toOrg.error || '' });

  // Éxito si el registro quedó guardado en algún sitio.
  if (!persisted && !formsOk && !toOrg.ok) return json(500, { ok: false, error: 'server' });
  return json(200, { ok: true, code, mailSent: toRunner.ok });
};
