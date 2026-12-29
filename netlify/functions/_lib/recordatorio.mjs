// Recordatorio previo a la apertura: fecha y hora, precio, qué incluye, formas de pago y roadbook.
// Modos (variable RECORDATORIO_CORREO en Netlify; al cambiarla hay que volver a desplegar):
//  · sin definir → solo la muestra: los tres idiomas, una única vez, a la organización (NOTIFY_TO). Nada a corredores.
//  · si          → envío a cada preinscrito, en su idioma, UNA sola vez, desde RECORDATORIO_DESDE hasta la apertura.
//  · no          → nada.
// Mismas protecciones que apertura.mjs: registro de enviados, clave de Resend contra duplicados y reintento en la siguiente vuelta.
import { all, get, set, claim, sha } from './store.mjs';
import { insCfg, stripe, isTestKey } from './inscripcion.mjs';
import { hayClave } from './cifrado.mjs';
import { cfg, LANGS } from './config.mjs';
import { sendMail, sendBatch } from './mail.mjs';
import { tarifas } from './apertura.mjs';
import { recordatorioEmail } from './emails-recordatorio.mjs';

const ENVIADOS = 'recordatorio-enviados';
const MUESTRA_V = '3'; // subir para que la muestra vuelva a salir tras cambiar el correo
const LOTE = 100; const POR_VUELTA = 300;
export const DESDE = '2026-12-29T11:00:00+01:00'; // Ignacio quiere enviarlo el mismo día 29: al autorizarlo sale en la siguiente vuelta

const aviso = (subject, text) => sendMail({ to: cfg().notifyTo, subject, text, html: `<p>${text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>')}</p>`, tags: [{ name: 'tipo', value: 'recordatorio-aviso' }] });

async function muestra(fees) {
  let enviadas = 0;
  for (const lang of LANGS) {
    const id = `muestra-${MUESTRA_V}-${lang}`;
    const hecho = await get(ENVIADOS, id);
    if (hecho && hecho.estado === 'enviado') continue;
    const m = recordatorioEmail(lang, { code: 'LARRE-XXXX-XXXX' }, fees);
    const r = await sendMail({ to: cfg().notifyTo, ...m, subject: `[PRUEBA ${lang.toUpperCase()}] ${m.subject}`, tags: [{ name: 'tipo', value: 'recordatorio-prueba' }] });
    if (r.ok) { enviadas++; await set(ENVIADOS, id, { estado: 'enviado', when: new Date().toISOString() }); }
  }
  return { estado: 'muestra', enviadas };
}

/** Una vuelta. Devuelve un resumen (también va al registro de la función). */
export async function enviarRecordatorio(now = Date.now()) {
  const modo = String(process.env.RECORDATORIO_CORREO || '').trim().toLowerCase();
  const c = insCfg();
  if (modo === 'no') return { estado: 'desactivado' };
  if (now >= Date.parse(c.opens)) return { estado: 'ya abierta' };
  const fees = tarifas(c);
  if (modo !== 'si') return muestra(fees);
  const desde = Date.parse(process.env.RECORDATORIO_DESDE || DESDE);
  if (!(now >= desde)) return { estado: 'antes de la hora' }; // una fecha mal escrita tampoco envía

  // No se anuncia una apertura que no podría cobrar.
  if (!stripe() || !hayClave() || isTestKey()) {
    if (await claim(ENVIADOS, 'aviso-no-listo', { when: new Date(now).toISOString() })) await aviso('URGENTE · El recordatorio NO ha salido', 'Los pagos reales no están listos en Netlify (clave real de Stripe o DATOS_CLAVE). No se ha escrito a nadie. En cuanto estén y se publique, saldrá en la siguiente vuelta (cada 10 minutos, hasta el 31 de diciembre).');
    return { estado: 'pagos sin preparar' };
  }

  const pendientes = []; let yaEnviados = 0;
  for (const { key, value: p } of await all('preinscripciones')) {
    if (!p || !p.code || !p.email) continue;
    if (await get(ENVIADOS, key)) { yaEnviados++; continue; }
    pendientes.push({ key, p });
  }
  pendientes.sort((a, b) => String(a.p.when).localeCompare(String(b.p.when)));
  const tanda = pendientes.slice(0, POR_VUELTA);

  let enviados = 0; let rechazados = 0; let aplazados = 0;
  const marca = (key, estado, extra = {}) => set(ENVIADOS, key, { estado, when: new Date(now).toISOString(), ...extra });
  for (let i = 0; i < tanda.length; i += LOTE) {
    const lote = tanda.slice(i, i + LOTE);
    const mails = lote.map(({ p }) => ({ to: p.email, ...recordatorioEmail(LANGS.includes(p.lang) ? p.lang : 'es', p, fees), tags: [{ name: 'tipo', value: 'recordatorio' }] }));
    const r = await sendBatch(mails, `recordatorio-${sha(lote.map((x) => x.key).join(','))}`);
    if (r.ok) { await Promise.all(lote.map(({ key }, j) => marca(key, 'enviado', { id: r.ids[j] || '' }))); enviados += lote.length; continue; }
    if (r.status === 422 || r.status === 400) {
      // Alguna dirección no vale: envíos sueltos para que el resto no se quede sin correo.
      for (let j = 0; j < lote.length; j += 5) {
        await Promise.all(lote.slice(j, j + 5).map(async ({ key }, k) => {
          const s = await sendMail(mails[j + k]);
          if (s.ok) { enviados++; await marca(key, 'enviado', { id: s.id }); } else if (s.status >= 400 && s.status < 500 && s.status !== 429) { rechazados++; await marca(key, 'rechazado', { error: s.error }); } else aplazados++;
        }));
      }
      continue;
    }
    aplazados += lote.length;
  }
  const quedan = pendientes.length - enviados - rechazados;
  if (enviados || rechazados) await aviso(`Recordatorio · ${enviados} enviados${quedan ? ` · quedan ${quedan}` : ' · terminado'}`, `Enviados ahora: ${enviados}\nYa enviados antes: ${yaEnviados}\nDirecciones rechazadas: ${rechazados}\nPendientes para la siguiente vuelta (10 min): ${quedan}`);
  return { estado: 'enviando', enviados, rechazados, aplazados, quedan, yaEnviados };
}
