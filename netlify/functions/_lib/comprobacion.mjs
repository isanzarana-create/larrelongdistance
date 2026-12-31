// Comprobación de los cobros reales sin cobrar nada (petición de Ignacio, 31/12/2026).
// 1. Abre con la clave real una página de pago igual que la del corredor y la cierra al momento: prueba STRIPE_SECRET_KEY.
// 2. Al cerrarla, Stripe avisa a /api/stripe-webhook: si el aviso firmado llega, STRIPE_WEBHOOK_SECRET es el correcto.
// Escribe a Ignacio la primera vez que todo va bien, cada vez que falla (como mucho uno cada 3 h) y cuando se recupera.
import { get, set } from './store.mjs';
import { cfg } from './config.mjs';
import { sendMail } from './mail.mjs';
import { insCfg, stripe, isTestKey, ivaRateId } from './inscripcion.mjs';
import { hayClave } from './cifrado.mjs';
import { EXCLUIDOS } from './pagos.mjs';
import { lineasDePago } from './lineas-pago.mjs';

const ESTADO = 'comprobacion-estado', AVISO = 'comprobacion-aviso', PAUSA = 3 * 3600e3;
const espera = (ms) => new Promise((r) => setTimeout(r, ms));
const oculta = (s) => String(s || 'sin detalle').replace(/\b(sk|rk|whsec)_\S+/g, '$1_[oculta]').slice(0, 300);

async function probar({ intentos, pausa }) {
  const c = insCfg(); const s = stripe();
  if (!s) return 'Falta STRIPE_SECRET_KEY en Netlify.';
  if (isTestKey()) return 'La web pública tiene la clave de PRUEBA de Stripe: nadie podría pagar.';
  if (!c.webhookSecret) return 'Falta STRIPE_WEBHOOK_SECRET en Netlify: los pagos no se confirmarían.';
  if (!hayClave()) return 'Falta DATOS_CLAVE en Netlify o está mal escrita.';
  let ses;
  try {
    const iva = await ivaRateId(s);
    if (!iva) return 'Stripe no deja preparar el IVA del 21 %: revisa el permiso «Tax Rates» de la clave.';
    const origin = cfg().origin;
    ses = await s.checkout.sessions.create({
      mode: 'payment', excluded_payment_method_types: EXCLUIDOS, locale: 'es',
      line_items: lineasDePago({ lang: 'es', modalidad: 'individual', iva }).line_items,
      metadata: { comprobacion: 'si' },
      expires_at: Math.floor(Date.now() / 1000) + c.holdMinutes * 60 + 30,
      success_url: `${origin}/inscripcion/confirmacion/?session_id={CHECKOUT_SESSION_ID}`, cancel_url: `${origin}/inscripcion/`
    });
    if (!ses.url) return 'Stripe no ha devuelto la página de pago.';
  } catch (e) { return `Stripe rechaza la clave real o la página de pago: ${oculta(e && e.message)}`; }
  try { await s.checkout.sessions.expire(ses.id); } catch (e) { return `La página de pago se abre, pero no se puede cerrar: ${oculta(e && e.message)}`; }
  for (let i = 0; i < intentos; i++) {
    const a = await get('config', AVISO);
    if (a && a.sesion === ses.id) return '';
    await espera(pausa);
  }
  return 'La página de pago funciona, pero el aviso de Stripe no llega a la web: los pagos se cobrarían sin confirmar la inscripción. Revisa STRIPE_WEBHOOK_SECRET en Netlify y el webhook real en Stripe.';
}

export async function comprobarPagos({ now = Date.now(), intentos = 9, pausa = 2000 } = {}) {
  let fallo;
  try { fallo = await probar({ intentos, pausa }); } catch (e) { fallo = `Error inesperado: ${oculta(e && e.message)}`; }
  const antes = (await get('config', ESTADO)) || {};
  const ok = !fallo;
  const avisar = ok ? antes.ok !== true : antes.ok !== false || now - (antes.avisado || 0) >= PAUSA;
  let avisado = antes.avisado || 0;
  if (avisar) {
    const lineas = ok
      ? ['Todo correcto: la web ha abierto una página de pago real de 217,14 €, la ha cerrado sin cobrar nada y ha recibido el aviso firmado de Stripe.', 'Solo te escribiré si algo falla.']
      : [fallo, 'No se ha cobrado nada. Mientras no se arregle, la inscripción no es segura.'];
    const r = await sendMail({ to: cfg().notifyTo, subject: ok ? 'Pagos reales comprobados · Ultra Trail Larre®' : 'URGENTE · Los pagos reales fallan · Ultra Trail Larre®', text: lineas.join('\n\n'), html: lineas.map((l) => `<p>${l.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</p>`).join(''), tags: [{ name: 'tipo', value: 'comprobacion-pagos' }] });
    if (!r.ok) { console.log('[comprobacion]', ok ? 'correcta' : fallo, 'sin correo'); return { ok, fallo, correo: false }; } // no se anota: se avisa en la siguiente
    avisado = now;
  }
  await set('config', ESTADO, { ok, fallo, at: new Date(now).toISOString(), avisado });
  return { ok, fallo, correo: avisar };
}
