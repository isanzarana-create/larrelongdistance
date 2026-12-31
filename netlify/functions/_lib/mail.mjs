import { cfg } from './config.mjs';
import { get, set } from './store.mjs';

/* Aviso de cuota (decisión de Ignacio, 30/12/2026: se queda con el plan gratuito de Resend, 100 correos al día).
 * Cuenta los correos enviados cada día (UTC, como Resend) y, la primera vez que se llega a CORREO_AVISO_DIA
 * (90 por defecto), escribe a Ignacio para que pase Resend a un plan de pago. Si Resend informa de su propio
 * contador (cabecera x-resend-daily-quota), se usa el mayor de los dos. Nunca impide ni retrasa un envío. */
const CUOTA = 'correo-cuota';
const umbral = () => Number(process.env.CORREO_AVISO_DIA || 90);
const hoy = () => new Date().toISOString().slice(0, 10);
async function cuenta(n, dicho) {
  if (!(n > 0)) return;
  try {
    const dia = hoy(); const prev = (await get(CUOTA, dia)) || { n: 0 };
    const usado = Math.max(prev.n + n, Number(dicho) || 0);
    const avisar = usado >= umbral() && !prev.avisado;
    await set(CUOTA, dia, { n: usado, avisado: prev.avisado || avisar });
    if (avisar) {
      const c = cfg(); const texto = `Hoy (${dia}) se han enviado ya ${usado} correos desde la web. El plan gratuito de Resend permite 100 al día: a partir de ahí, los correos de confirmación de inscripción no salen hasta mañana. Pasa Resend a un plan de pago ahora en resend.com → Settings → Billing.`;
      await sendOnce({ to: c.notifyTo, subject: `URGENTE · ${usado} correos hoy: pasa Resend a un plan de pago`, text: texto, html: `<p><strong>${texto}</strong></p>`, tags: [{ name: 'tipo', value: 'aviso-cuota' }] });
    }
  } catch { /* el contador nunca rompe un envío */ }
}
export const _cuotaDe = (dia = hoy()) => get(CUOTA, dia);
// Envío con la API HTTP de Resend (sin dependencias). Devuelve {ok, id?, status, error?}.
// Si Resend está saturado (429) o falla (5xx), reintenta dos veces con una espera corta y repartida.
export async function sendMail(m) {
  let r;
  for (let i = 0; i < 3; i++) {
    r = await sendOnce(m);
    if (r.ok) { await cuenta(1, r.cuota && r.cuota.dia); return r; }
    if (!(r.status === 429 || r.status >= 500)) return r;
    if (i < 2) await new Promise((ok) => setTimeout(ok, Number(process.env.MAIL_RETRY_MS || 1000) * (i + 1) * (0.5 + Math.random())));
  }
  return r;
}
/**
 * Envío en lote (hasta 100 correos en una sola petición a Resend; sin adjuntos). `key` evita duplicados si se repite
 * la misma petición en 24 h (Idempotency-Key). Si un correo del lote no es válido, Resend rechaza el lote entero (422).
 * Devuelve {ok, status, ids?, error?}; reintenta como sendMail si Resend está saturado o falla.
 */
export async function sendBatch(list, key) {
  const c = cfg();
  if (!c.resendKey) return { ok: false, status: 0, error: 'RESEND_API_KEY no configurada' };
  const url = (process.env.RESEND_API_URL || 'https://api.resend.com/emails').replace(/\/emails$/, '/emails/batch');
  const body = JSON.stringify(list.map(({ to, subject, html, text, replyTo, tags }) => ({ from: c.from, to: Array.isArray(to) ? to : [to], subject, html, text, reply_to: replyTo || c.replyTo, tags })));
  let r;
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { method: 'POST', headers: { Authorization: `Bearer ${c.resendKey}`, 'Content-Type': 'application/json', ...(key ? { 'Idempotency-Key': key } : {}) }, body, signal: AbortSignal.timeout(20000) });
      const b = await res.json().catch(() => ({}));
      r = res.ok ? { ok: true, status: res.status, ids: (b.data || []).map((d) => d.id) } : { ok: false, status: res.status, error: b.message || b.name || 'error de Resend' };
      if (r.ok) await cuenta(list.length, res.headers.get('x-resend-daily-quota'));
    } catch (e) { r = { ok: false, status: 0, error: String(e && e.message || e) }; }
    if (r.ok || !(r.status === 429 || r.status >= 500 || r.status === 0)) return r;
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
    // Consumo que informa Resend (el diario solo aparece en el plan gratuito)
    const cuota = { dia: res.headers.get('x-resend-daily-quota'), mes: res.headers.get('x-resend-monthly-quota') };
    if (!res.ok) return { ok: false, status: res.status, error: body.message || body.name || 'error de Resend', cuota };
    return { ok: true, status: res.status, id: body.id, cuota };
  } catch (e) {
    return { ok: false, status: 0, error: String(e && e.message || e) };
  }
}
