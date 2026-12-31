// Alerta en tiempo real del plan de TicketBAI WS (petición de Ignacio, 31/12/2026).
// Con cada pago y cada devolución se cuenta lo facturado en el mes por las inscripciones y se compara con el plan.
// Un correo por nivel y mes (50, 75, 90 y 100 %). Peor caso: importes con IVA y cada devolución cuenta como otra factura.
// No ve las facturas hechas a mano en TicketBAI WS (management y otras): también gastan plan.
import { claim, del } from './store.mjs';
import { cfg } from './config.mjs';
import { sendMail } from './mail.mjs';
import { cobrosDelMes, isTestKey } from './inscripcion.mjs';

// Límites al mes, según ticketbaiws.eus/es/tarifas/ (31/12/2026). 0 = sin límite. Al cambiar de plan: TBAI_PLAN en Netlify.
export const PLANES = {
  basico: { nombre: 'básico', facturas: 30, euros: 6000, siguiente: 'profesional (sin límite de facturas, hasta 30.000 € al mes)' },
  profesional: { nombre: 'profesional', facturas: 0, euros: 30000, siguiente: 'avanzado (sin límite)' },
  avanzado: { nombre: 'avanzado', facturas: 0, euros: 0 }
};
export const NIVELES = [100, 90, 75, 50];
const eur = (cents) => (cents / 100).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' }) + ' €';

export function uso(cobros, plan) {
  const facturas = cobros.pagos + cobros.devoluciones;
  const pct = Math.floor(Math.max(plan.facturas ? facturas / plan.facturas : 0, plan.euros ? cobros.importe / (plan.euros * 100) : 0) * 100);
  return { facturas, importe: cobros.importe, pct, nivel: NIVELES.find((n) => pct >= n) || 0 };
}

// Pagos simultáneos: mientras se hace un recuento, los que llegan comparten el siguiente. Así 300 pagos a la vez no son 300 recuentos.
let enCurso = null, siguiente = null;
/** Nunca lanza: un fallo aquí no puede afectar a un pago. Devuelve el nivel avisado, o 0. */
export function avisoPlan(now = Date.now()) {
  if (!enCurso) { enCurso = comprobar(now).finally(() => { enCurso = null; }); return enCurso; }
  if (!siguiente) siguiente = enCurso.then(() => { siguiente = null; return avisoPlan(now); });
  return siguiente;
}
async function comprobar(now) {
  try {
    const clave = String(process.env.TBAI_PLAN || 'basico').trim().toLowerCase();
    const plan = PLANES[clave] || PLANES.basico; // si está mal escrita, el límite más bajo
    if (!plan.facturas && !plan.euros) return 0;
    const cobros = await cobrosDelMes(now);
    const u = uso(cobros, plan);
    if (!u.nivel) return 0;
    const almacen = `tbai-avisos${isTestKey() ? '-prueba' : ''}`;
    const id = `${cobros.mes}-${clave}-${u.nivel}`;
    if (!(await claim(almacen, id, { at: new Date(now).toISOString(), ...u }))) return 0;
    const limite = [plan.facturas ? `${plan.facturas} facturas` : '', plan.euros ? eur(plan.euros * 100) : ''].filter(Boolean).join(' y ');
    const lleno = u.nivel === 100;
    const lineas = [
      `Este mes: ${u.facturas} facturas y ${eur(u.importe)} en inscripciones.`,
      `Tu plan ${plan.nombre}: ${limite} al mes.`,
      lleno ? `Has alcanzado el límite: las próximas facturas podrían no emitirse. Cambia ya al plan ${plan.siguiente}.` : `Cambia al plan ${plan.siguiente} antes de llegar al límite.`,
      'Dónde: ticketbaiws.eus → Tarifas. Teléfono: 945 13 84 93 (de lunes a viernes, de 8:00 a 15:00).',
      'No se cuentan aquí las facturas que haces a mano en TicketBAI WS, que también gastan plan.'
    ];
    const r = await sendMail({ to: cfg().notifyTo, subject: `${isTestKey() ? '[ENSAYO] ' : ''}${u.nivel >= 90 ? 'URGENTE · ' : ''}TicketBAI WS: ${u.pct} % del plan usado este mes`, text: lineas.join('\n\n'), html: lineas.map((l) => `<p>${l}</p>`).join(''), tags: [{ name: 'tipo', value: 'aviso-plan-tbai' }] });
    if (!r.ok) { await del(almacen, id); return 0; } // no salió: se intenta con el siguiente pago
    return u.nivel;
  } catch (e) { console.log('[plan-tbai] no se pudo comprobar el plan', e && e.message); return 0; }
}
