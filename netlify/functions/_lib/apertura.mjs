// Correo de apertura (2 de enero de 2027): escribe a cada preinscrito con su enlace de pago.
// Lo lanza la función programada apertura-inscripcion.mjs cada 10 minutos del 1 al 3 de enero; no hace nada
// antes de INSCRIPCION_ABRE. Cada preinscrito recibe el correo UNA sola vez: el envío queda anotado en el almacén
// «apertura-enviados» y, además, cada lote lleva una clave de Resend contra duplicados.
// Peor caso cubierto:
//  · Pagos sin preparar (falta la clave de Stripe, DATOS_CLAVE o la clave es de prueba): no se envía nada y se avisa
//    a Ignacio una sola vez (mandar el enlace a una página que no deja pagar sería peor que esperar).
//  · Plazas agotadas: no se envía (el enlace no serviría) y se avisa a Ignacio.
//  · Resend saturado o caído: el lote se queda pendiente y sale en la siguiente vuelta, 10 minutos después.
//  · Una dirección rechazada en un lote: ese lote se reparte en envíos sueltos para no bloquear a los demás.
//  · Quien ya usó su código (ya inscrito) no recibe el correo.
//  · APAGADO por decisión de Ignacio (30/12/2026): ya escribió él a los preinscritos el 29/12 y el cupo de Resend
//    (plan gratuito, 100 al día) queda para las confirmaciones. Solo sale con APERTURA_CORREO=si en Netlify.
import { all, get, set, claim, sha } from './store.mjs';
import { insCfg, stripe, isTestKey, cents, gestionDe, occupancy } from './inscripcion.mjs';
import { hayClave } from './cifrado.mjs';
import { cfg, LANGS } from './config.mjs';
import { sendMail, sendBatch } from './mail.mjs';
import { aperturaEmail } from './emails-apertura.mjs';

const ENVIADOS = 'apertura-enviados';
const LOTE = 100; // máximo de Resend por petición
const POR_VUELTA = 300; // cabe en una vuelta (3 peticiones); el resto, en la siguiente
const log = (...a) => console.log('[apertura]', ...a);

export const tarifas = (c = insCfg()) => {
  const solo = cents(c.feeSolo); const relay = cents(c.feeRelay);
  return { solo, relay, gestSolo: gestionDe('individual'), gestRelay: gestionDe('relevos'), accidentes: c.accidentes.precio || 0, plazas: c.capacity };
};

const avisoUnaVez = async (id, subject, text) => {
  if (!(await claim(ENVIADOS, `aviso-${id}`, { when: new Date().toISOString() }))) return;
  await sendMail({ to: cfg().notifyTo, subject, text, html: `<p>${text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\n/g, '<br>')}</p>`, tags: [{ name: 'tipo', value: 'apertura-aviso' }] });
};

/** Una vuelta de envío. Devuelve un resumen (también va al registro de la función). */
export async function enviarApertura(now = Date.now()) {
  const c = insCfg();
  if (process.env.APERTURA_CORREO !== 'si') return { estado: 'desactivado' };
  if (now < Date.parse(c.opens)) return { estado: 'antes de la apertura' };

  if (!stripe() || !hayClave() || isTestKey()) {
    const falta = [!stripe() && 'la clave de Stripe', !hayClave() && 'DATOS_CLAVE', isTestKey() && 'una clave REAL de Stripe (la puesta es de prueba)'].filter(Boolean).join(', ');
    await avisoUnaVez('no-listo', 'URGENTE · El correo de apertura NO ha salido', `La inscripción ya debería estar abierta, pero los pagos no están listos: falta ${falta}.\nNo se ha escrito a los preinscritos para no mandarles a una página que no deja pagar.\nEn cuanto lo pongas en Netlify y se publique, el correo saldrá solo en la siguiente vuelta (cada 10 minutos, hasta el 3 de enero).`);
    log('no listo', falta); return { estado: 'pagos sin preparar', falta };
  }
  const { taken } = await occupancy(now);
  if (taken >= c.capacity) {
    await avisoUnaVez('completo', 'Correo de apertura detenido: plazas agotadas', `Las ${c.capacity} plazas están ocupadas o reservadas. No se escribe a más preinscritos.`);
    return { estado: 'completo' };
  }

  const fees = tarifas(c);
  const pendientes = []; let yaInscritos = 0; let yaEnviados = 0;
  for (const { key, value: p } of await all('preinscripciones')) {
    if (!p || !p.code || !p.email) continue;
    const hecho = await get(ENVIADOS, key);
    if (hecho && hecho.estado !== 'pendiente') { yaEnviados++; continue; }
    const cod = await get('preinscripciones-codigo', p.code);
    if (cod && cod.usado) { yaInscritos++; continue; }
    pendientes.push({ key, p });
  }
  // Por orden de preinscripción: los primeros en preinscribirse, primeros en recibirlo.
  pendientes.sort((a, b) => String(a.p.when).localeCompare(String(b.p.when)));
  const tanda = pendientes.slice(0, POR_VUELTA);

  let enviados = 0; let rechazados = 0; let aplazados = 0;
  const marca = (key, estado, extra = {}) => set(ENVIADOS, key, { estado, when: new Date(now).toISOString(), ...extra });
  for (let i = 0; i < tanda.length; i += LOTE) {
    const lote = tanda.slice(i, i + LOTE);
    const mails = lote.map(({ p }) => ({ to: p.email, ...aperturaEmail(LANGS.includes(p.lang) ? p.lang : 'es', p, fees), tags: [{ name: 'tipo', value: 'apertura' }] }));
    const r = await sendBatch(mails, `apertura-${sha(lote.map((x) => x.key).join(','))}`);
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
    aplazados += lote.length; log('lote aplazado', r.status, r.error);
  }
  const quedan = pendientes.length - enviados - rechazados;
  const res = { estado: 'enviando', enviados, rechazados, aplazados, quedan, yaEnviados, yaInscritos };
  log(res);
  if (enviados || rechazados) {
    await sendMail({ to: cfg().notifyTo, subject: `Correo de apertura · ${enviados} enviados${quedan ? ` · quedan ${quedan}` : ' · terminado'}`, text: `Vuelta de las ${new Date(now).toISOString()}:\n· Enviados ahora: ${enviados}\n· Ya enviados antes: ${yaEnviados}\n· Direcciones rechazadas: ${rechazados}\n· Ya inscritos (no se les escribe): ${yaInscritos}\n· Pendientes para la siguiente vuelta (10 min): ${quedan}`, html: `<p>Correo de apertura · vuelta de las ${new Date(now).toISOString()}</p><ul><li>Enviados ahora: ${enviados}</li><li>Ya enviados antes: ${yaEnviados}</li><li>Direcciones rechazadas: ${rechazados}</li><li>Ya inscritos: ${yaInscritos}</li><li>Pendientes: ${quedan}</li></ul>`, tags: [{ name: 'tipo', value: 'apertura-resumen' }] });
  }
  return res;
}
