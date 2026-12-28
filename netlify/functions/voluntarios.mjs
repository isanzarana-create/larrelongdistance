// Solicitudes de voluntariado de Ultra Trail Larre®. POST → registra, copia en la hoja de voluntarios y envía los correos.
import { cfg, json, rateLimited, get, set, sha, readBody, clientIp, pickLang, classicReply } from './_lib/handler.mjs';
import { validateVol } from './_lib/validate.mjs';
import { newCode } from './_lib/code.mjs';
import { sendMail } from './_lib/mail.mjs';
import { volunteerEmail, internalVol } from './_lib/emails.mjs';
import { appendVolRow, volRowOf } from './_lib/sheets.mjs';
import { sellar, CAMPOS_VOLUNTARIO } from './_lib/campos.mjs';
import { prueba } from './_lib/legal.mjs';

export const config = { path: '/api/voluntarios' };
const log = (...a) => console.log('[voluntarios]', ...a);

export default async (req, ctx) => {
  if (req.method !== 'POST') return json(405, { ok: false, error: 'server' }, { Allow: 'POST' });
  const c = cfg();
  let body, classic;
  try { ({ data: body, classic } = await readBody(req)); } catch { return json(400, { ok: false, error: 'server' }); }
  const lang = pickLang(body.idioma);
  const reply = (status, payload) => (classic ? classicReply(lang, payload.ok) : json(status, payload));

  if (body['bot-field']) { log('honeypot'); return reply(200, { ok: true, mailSent: true }); }
  const t = Number(body.t);
  if (!classic && (!Number.isFinite(t) || t < 3000)) { log('time-trap', body.t); return reply(400, { ok: false, error: 'spam' }); }
  if (await rateLimited('vol', clientIp(req, ctx))) return reply(429, { ok: false, error: 'rate' });

  const { f, bad } = validateVol(body);
  if (Object.keys(bad).length) return reply(422, { ok: false, error: 'validation', fields: bad });

  // Una solicitud por correo: si ya existe no se duplica (los cambios, por correo a la organización).
  const key = sha(f.email);
  const prev = await get('voluntarios', key);
  if (prev && prev.id) { log('duplicado', prev.id); return reply(200, { ok: true, already: true, mailSent: true }); }

  const id = newCode('VOL');
  const when = new Date().toISOString();
  // DNI, nacimiento, teléfonos, salud y emergencia se guardan cifrados (sin DATOS_CLAVE, no se guardan en el almacén).
  const persisted = await set('voluntarios', key, sellar({ id, when, lang, ...f, privacidad: prueba(when, { privacidad: true, mayor18: true, imagen: f.imagen === 'si' }) }, CAMPOS_VOLUNTARIO, `voluntarios/${key}`));
  const [toVol, toOrg, sheet] = await Promise.all([
    sendMail({ to: f.email, ...volunteerEmail(lang, f), tags: [{ name: 'tipo', value: 'voluntario-confirmacion' }] }),
    sendMail({ to: c.notifyTo, replyTo: f.email, ...internalVol(f, id, lang, { when }), tags: [{ name: 'tipo', value: 'voluntario-aviso' }] }),
    appendVolRow(volRowOf(id, when, lang, f))
  ]);
  log(id, { persisted, volMail: toVol.ok, orgMail: toOrg.ok, hoja: sheet.skipped ? 'no configurada' : sheet.ok, err: toVol.error || toOrg.error || '' });
  if (!persisted && !toOrg.ok && !sheet.ok) return reply(500, { ok: false, error: 'server' });
  return reply(200, { ok: true, mailSent: toVol.ok });
};
