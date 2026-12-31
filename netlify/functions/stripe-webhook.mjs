// Webhook de Stripe: ÚNICA vía por la que una inscripción pasa a «pagada».
// Verifica la firma con STRIPE_WEBHOOK_SECRET y procesa cada evento una sola vez.
import Stripe from 'stripe';
import { cfg, json } from './_lib/handler.mjs';
import { insCfg, stripe, occupancy, liberarHuecos, get, set, getStrict, setStrict, nextNumber } from './_lib/inscripcion.mjs';
import { hayClave } from './_lib/cifrado.mjs';
import { sendMail } from './_lib/mail.mjs';
import { insRunnerEmail, insInternal } from './_lib/emails-inscripcion.mjs';
import { reglamentoAdjunto } from './_lib/reglamento.mjs';
import { appendInsRow, setInsEstado } from './_lib/sheets.mjs';
import { merchCodeFor } from './_lib/merch.mjs';
import { avisoPlan } from './_lib/plan-tbai.mjs';

export const config = { path: '/api/stripe-webhook' };
const log = (...a) => console.log('[stripe-webhook]', ...a);
const crypto = Stripe.createSubtleCryptoProvider();

export default async (req) => {
  if (req.method !== 'POST') return json(405, { ok: false }, { Allow: 'POST' });
  const c = insCfg();
  const s = stripe();
  if (!s || !c.webhookSecret) { log('Faltan STRIPE_SECRET_KEY o STRIPE_WEBHOOK_SECRET'); return json(500, { ok: false }); }

  if (!hayClave()) { log('Falta DATOS_CLAVE'); return json(500, { ok: false }); } // Stripe reintentará: no se pierde el pago

  const raw = await req.text();
  let event;
  try {
    event = await s.webhooks.constructEventAsync(raw, req.headers.get('stripe-signature') || '', c.webhookSecret, undefined, crypto);
  } catch (e) {
    log('firma no válida', e && e.message);
    return json(400, { ok: false });
  }

  // Idempotencia: Stripe puede repetir eventos.
  if (await get('stripe-eventos', event.id)) return json(200, { received: true, duplicate: true });

  try {
    const o = event.data.object;
    switch (event.type) {
      case 'checkout.session.completed':
        if (o.payment_status === 'paid' || o.payment_status === 'no_payment_required') await confirm(o, s);
        else await mark(o, 'procesando'); // métodos con confirmación diferida
        break;
      case 'checkout.session.async_payment_succeeded': await confirm(o, s); break;
      case 'checkout.session.async_payment_failed': await mark(o, 'fallida', true); break;
      case 'checkout.session.expired':
        if (o.metadata && o.metadata.comprobacion) await set('config', 'comprobacion-aviso', { sesion: o.id, at: new Date().toISOString() }); // ver _lib/comprobacion.mjs
        else await mark(o, 'caducada');
        break;
      case 'charge.refunded': await chargeNotice(o, 'Pago devuelto (reembolso)', o.amount_refunded === o.amount ? 'anulada' : null, o.amount_refunded); break;
      case 'charge.dispute.created': await chargeNotice(o.charge ? { payment_intent: o.payment_intent, id: o.charge } : o, `Disputa abierta por el corredor (${o.reason || 'sin motivo'}) · plazo para responder en Stripe`, null); break;
      default: break;
    }
  } catch (e) {
    log('error procesando', event.type, e && e.stack || e);
    return json(500, { ok: false }); // Stripe reintentará
  } finally {
    // Alerta del plan de TicketBAI WS: después de la confirmación al corredor y también si esa falló. Nunca lanza.
    if (/^(checkout\.session\.(completed|async_payment_succeeded)|charge\.refunded)$/.test(event.type)) await avisoPlan();
  }
  await set('stripe-eventos', event.id, { type: event.type, at: new Date().toISOString() });
  return json(200, { received: true });
};

async function recordOf(session) {
  const key = session.metadata && session.metadata.key || (await getStrict('inscripciones-sesion', session.id) || {}).key;
  if (!key) return {};
  return { key, r: await getStrict('inscripciones', key) };
}

async function confirm(session, s) {
  const { key, r } = await recordOf(session);
  if (!r) { log('sesión sin ficha', session.id); await alertOrphan(session); return; }
  if (r.estado === 'pagada') {
    if (r.sesion !== session.id) { log(r.ref, 'PAGO DUPLICADO', session.id); await sendMail({ to: cfg().notifyTo, ...insInternal(r, { title: `Pago duplicado · ${r.ref}`, note: `Este corredor ya tenía la inscripción pagada y ha pagado otra vez (sesión ${session.id}). Devuelve el segundo pago desde el panel de Stripe; la inscripción buena sigue en pie.` }) }); }
    // Reintento de Stripe del mismo pago: se envía solo lo que no llegó a salir.
    else if (r.correoPendiente || r.avisoPendiente) await notify(key, r);
    return;
  }
  let metodo = '';
  try {
    const pi = typeof session.payment_intent === 'string' ? await s.paymentIntents.retrieve(session.payment_intent, { expand: ['latest_charge'] }) : session.payment_intent;
    const ch = pi && pi.latest_charge;
    const d = ch && ch.payment_method_details;
    metodo = d ? (d.type === 'card' && d.card && d.card.wallet ? `${d.card.wallet.type} (${d.card.brand})` : d.type === 'card' ? `tarjeta ${d.card.brand} ·${d.card.last4}` : d.type) : '';
  } catch { /* el método es informativo */ }

  const cap = insCfg().capacity;
  const numero = await nextNumber((await occupancy()).paid + 1, key);
  // Merchandising 10 %: un solo código por persona (el de la preinscripción, si ya lo tenía).
  const merchCodigo = r.merch ? (r.merchCodigo || await merchCodeFor(r.email, r.ref)) : undefined;
  const rec = { ...r, merchCodigo, estado: 'pagada', pagada: new Date().toISOString(), importe: session.amount_total ?? r.importe, paymentIntent: typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id, sesion: session.id, metodo, numero, huecos: undefined, exceso: false, correoPendiente: true, avisoPendiente: true, url: undefined, caduca: undefined };
  await setStrict('inscripciones', key, rec);
  // Se recuenta después de guardar: si dos pagos llegan a la vez por la última plaza, se detecta siempre.
  const { paid } = await occupancy();
  if (paid > cap) { rec.exceso = true; await setStrict('inscripciones', key, rec); }
  await liberarHuecos(r.huecos, key); // pagada: deja de contar en el tope de su conexión
  if (r.codigo) { const pre = await get('preinscripciones-codigo', r.codigo); if (pre) await set('preinscripciones-codigo', r.codigo, { ...pre, usado: key, ref: r.ref }); }

  await notify(key, rec, paid);
  log(rec.ref, 'PAGADA', { metodo, plazas: paid, exceso: rec.exceso });
}

/** Correo de confirmación, con el calendario y el PDF de la versión del reglamento que aceptó. */
async function correoCorredor(rec) {
  const mail = insRunnerEmail(rec.lang, rec);
  const pdf = await reglamentoAdjunto(rec.lang, rec.reglamento?.version);
  return sendMail({ to: rec.email, ...mail, attachments: [...mail.attachments, ...pdf], tags: [{ name: 'tipo', value: 'inscripcion-corredor' }] });
}

/**
 * Correo al corredor, aviso a la organización y fila en la hoja. Lo pendiente queda anotado en la ficha ANTES de enviar:
 * si la función se corta o Resend falla, se responde error a Stripe, que reintenta durante días, y aquí se envía solo lo que falte.
 */
async function notify(key, rec, paid) {
  const n = paid ?? (await occupancy()).paid;
  const note = rec.exceso ? 'ATENCIÓN: esta inscripción se ha pagado cuando ya estaban cubiertas las plazas (pagos simultáneos). Decide si amplías cupo o devuelves el importe desde Stripe.' : '';
  const skip = { ok: true };
  // Aviso a la organización por inscripción: apagado por decisión de Ignacio (30/12/2026). Con el plan gratuito de
  // Resend (100 correos al día) el cupo queda para las confirmaciones; cada inscripción se ve en la hoja «Inscripciones».
  // Sale siempre si la plaza supera el cupo (pagos simultáneos), o con INSCRIPCION_AVISO=si en Netlify.
  const avisar = process.env.INSCRIPCION_AVISO === 'si' || rec.exceso;
  const [toRunner, toOrg, sheet] = await Promise.all([
    rec.correoPendiente ? correoCorredor(rec) : skip,
    rec.avisoPendiente && avisar ? sendMail({ to: cfg().notifyTo, replyTo: rec.email, ...insInternal(rec, { paid: n, note }), tags: [{ name: 'tipo', value: 'inscripcion-aviso' }] }) : skip,
    rec.avisoPendiente ? appendInsRow(rec) : { skipped: true }
  ]);
  const out = { ...rec, correoPendiente: !toRunner.ok, avisoPendiente: !toOrg.ok };
  await setStrict('inscripciones', key, out);
  log(rec.ref, 'avisos', { corredor: toRunner.ok, organizacion: toOrg.ok, hoja: sheet.skipped ? 'no configurada o ya enviada' : sheet.ok });
  // Dirección rechazada por Resend (4xx): reintentar no sirve; queda marcada en la ficha y en el registro.
  const retry = (x) => !x.ok && !(x.status >= 400 && x.status < 500 && x.status !== 429);
  if (retry(toRunner) || retry(toOrg)) throw new Error(`avisos pendientes de ${rec.ref}; Stripe reintentará`);
}

async function mark(session, estado, notify = false) {
  const { key, r } = await recordOf(session);
  if (!r || r.estado === 'pagada') return;
  if (r.sesion && r.sesion !== session.id) return; // sesión antigua sustituida por otra
  const rec = { ...r, estado, actualizada: new Date().toISOString(), ...(estado === 'procesando' ? { caduca: new Date(Date.now() + 7 * 864e5).toISOString() } : {}) };
  await set('inscripciones', key, rec);
  if (estado !== 'procesando') await liberarHuecos(r.huecos, key);
  log(r.ref, estado);
  if (notify) await sendMail({ to: cfg().notifyTo, ...insInternal(rec, { title: `Pago fallido · ${r.ref}`, note: 'El banco ha rechazado un pago diferido. La plaza queda libre; el corredor puede volver a intentarlo.' }) });
}

async function chargeNotice(charge, what, newState, devuelto = 0) {
  const pi = charge.payment_intent;
  let found = null;
  if (pi) {
    const s = stripe();
    try { const p = await s.paymentIntents.retrieve(pi); if (p.metadata && p.metadata.key) found = { key: p.metadata.key, r: await get('inscripciones', p.metadata.key) }; } catch { /* sin ficha */ }
  }
  // Solo se anula la ficha si lo devuelto es SU pago (no un pago duplicado).
  const suyo = Boolean(found && found.r && (!found.r.paymentIntent || found.r.paymentIntent === pi));
  if (!suyo) newState = null;
  if (found && found.r && newState) await setStrict('inscripciones', found.key, { ...found.r, estado: newState, actualizada: new Date().toISOString() });
  const r = found && found.r ? { ...found.r, estado: newState || found.r.estado } : { ref: '—', estado: '—', nombre: '—', apellidos: '', importe: charge.amount || 0 };
  // La hoja debe decir lo mismo que la ficha. Si no se puede actualizar, el aviso lo dice para cambiarla a mano.
  let hoja = '';
  if (devuelto && suyo) {
    const estado = newState || `pagada · devuelto ${(devuelto / 100).toFixed(2).replace('.', ',')} €`;
    const h = await setInsEstado(r.ref, estado);
    log(r.ref, 'estado en la hoja', { estado, hoja: h.skipped ? 'no configurada' : h.updated === 1 });
    if (!h.skipped && h.updated !== 1) hoja = ` ATENCIÓN: la hoja «Inscripciones» no se ha actualizado; pon a mano «${estado}» en la columna Estado de ${r.ref}.`;
  }
  await sendMail({ to: cfg().notifyTo, ...insInternal(r, { title: `${what} · ${r.ref}`, note: `${what}. Revisa el pago ${pi || charge.id} en el panel de Stripe.${hoja}` }) });
}

async function alertOrphan(session) {
  await sendMail({ to: cfg().notifyTo, subject: `Pago sin ficha de inscripción · ${session.id}`, text: `Stripe ha confirmado un pago (${session.id}, ${session.customer_details?.email || session.customer_email || 'sin correo'}) que no tiene ficha en la web. Revísalo en el panel de Stripe.`, html: `<p>Stripe ha confirmado un pago (${session.id}) que no tiene ficha en la web. Revísalo en el panel de Stripe.</p>` });
}
