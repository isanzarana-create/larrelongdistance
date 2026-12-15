import { cfg } from './config.mjs';
// Envío con la API HTTP de Resend (sin dependencias). Devuelve {ok, id?, status, error?}.
// Si Resend está saturado (429) o falla (5xx), reintenta dos veces con una espera corta y repartida.
export async function sendMail(m) {
  let r;
  for (let i = 0; i < 3; i++) {
    r = await sendOnce(m);
    if (r.ok || !(r.status === 429 || r.status >= 500)) return r;
    if (i < 2) await new Promise((ok) => setTimeout(ok, Number(process.env.MAIL_RETRY_MS || 1000) * (i + 1) * (0.5 + Math.random())));
  }
  return r;
}
async function sendOnce({ to, subject, html, text, replyTo, tags, attachments }) {
  const c = cfg();
  if (!c.resendKey) return { ok: false, status: 0, error: 'RESEND_API_KEY no configurada' };
  try {
    const res = await fetch(process.env.RESEND_API_URL || 'https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${c.resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: c.from, to: Array.isArray(to) ? to : [to], subject, html, text, reply_to: replyTo || c.replyTo, tags, attachments }),
      signal: AbortSignal.timeout(12000)
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) return { ok: false, status: res.status, error: body.message || body.name || 'error de Resend' };
    return { ok: true, status: res.status, id: body.id };
  } catch (e) {
    return { ok: false, status: 0, error: String(e && e.message || e) };
  }
}
