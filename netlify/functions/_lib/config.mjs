// Configuración común. Todo lo secreto viene de variables de entorno de Netlify (nunca del repo).
export const cfg = () => ({
  resendKey: process.env.RESEND_API_KEY || '',
  from: process.env.MAIL_FROM || 'Ultra Trail Larre <hola@ultratraillarre.org>',
  replyTo: process.env.MAIL_REPLY_TO || 'ignacio@musubigara.org',
  notifyTo: process.env.NOTIFY_TO || 'ignacio@musubigara.org',
  opens: process.env.PREINSCRIPCION_ABRE || '2026-12-01T14:00:00+01:00',
  /* Regla de oro (Ignacio, 31/12/2026): la preinscripción se cierra cuando se abre la inscripción con pago. */
  preCloses: process.env.PREINSCRIPCION_CIERRA || '2027-01-02T00:00:00+01:00',
  origin: process.env.SITE_ORIGIN || 'https://ultratraillarre.org',
  siteUrl: process.env.URL || '',
  sheetsUrl: process.env.SHEETS_WEBHOOK_URL || '',
  sheetsToken: process.env.SHEETS_WEBHOOK_TOKEN || '',
  // Hoja aparte de voluntarios (Drive de ignacio@musubigara.org), con su propio Apps Script y su propia clave.
  volSheetsUrl: process.env.VOLUNTARIOS_SHEETS_URL || '',
  volSheetsToken: process.env.VOLUNTARIOS_SHEETS_TOKEN || ''
});
export const LANGS = ['es', 'eu', 'en'];
export const json = (status, body, extra = {}) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });
