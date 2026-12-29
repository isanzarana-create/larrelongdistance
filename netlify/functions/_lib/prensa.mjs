// Nota de prensa de apertura. Envía lo mismo que está publicado en /prensa/nota-{es,eu}.html y .txt.
//  · PRENSA_ENVIO sin definir → prueba en ES y EU a la organización (NOTIFY_TO), una vez.
//  · si → a cada medio de prensa-lista.mjs, por separado y UNA sola vez, primero la tanda 1.   · no → nada.
import { get, set, sha } from './store.mjs';
import { insCfg } from './inscripcion.mjs';
import { cfg } from './config.mjs';
import { sendMail, sendBatch } from './mail.mjs';
import { medios } from './prensa-lista.mjs';

const REG = 'prensa-enviados';
const PRUEBA_V = '1'; // subir para repetir la prueba tras un cambio
const LOTE = 40;
// Saludo propio de cada medio (decisión de Ignacio, 29/12/2026). El saludo viene hecho en la lista: «A la redacción de …:».
const CARTA = {
  es: ['Les envío la nota de prensa de Ultra Trail Larre® sobre la apertura de la inscripción, por si resulta de interés para su audiencia. Quedo a su disposición para ampliar información, concertar una entrevista o facilitarles más imágenes.', 'Ignacio Sanz Arana, organizador'],
  eu: ['Ultra Trail Larre®-ren izen-ematearen irekierari buruzko prentsa-oharra bidaltzen dizuet, zuen audientziarentzat interesgarria izan daitekeelakoan. Informazio gehiago, elkarrizketa bat edo irudi gehiago nahi badituzue, zuen esanetara nago.', 'Ignacio Sanz Arana, antolatzailea']
};
const esc = (x) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;');
export function personaliza(m, lang, saludo) {
  if (!saludo || !m.html.includes('<!--saludo-->')) throw new Error('falta el saludo o su sitio en la nota');
  const [cuerpo, firma] = CARTA[lang];
  const f = "Inter,'Helvetica Neue',Helvetica,Arial,sans-serif";
  const fila = `<tr><td class="px" style="padding:26px 32px 22px;border-bottom:1px solid #3B3229;font:400 16px/1.65 ${f};color:#F3EBDA">${esc(saludo)}<br><br>${esc(cuerpo)}<br><br>${esc(firma)}</td></tr>`;
  return { ...m, html: m.html.replace('<!--saludo-->', () => fila), text: `${saludo}\n\n${cuerpo}\n\n${firma}\n\n${m.text}` };
}

async function nota(lang) {
  const base = `${process.env.PRENSA_BASE || 'https://ultratraillarre.org'}/prensa/nota-${lang}`;
  const [h, t] = await Promise.all(['.html', '.txt'].map((x) => fetch(`${base}${x}?t=${Date.now()}`, { signal: AbortSignal.timeout(8000) })));
  if (!h.ok || !t.ok) throw new Error(`nota ${lang} no publicada (${h.status}/${t.status})`);
  const html = await h.text(); const text = await t.text();
  const subject = (html.match(/<title>([^<]+)<\/title>/) || [])[1];
  if (!subject || !html.includes('620 463 558') && !html.includes('620463558')) throw new Error(`nota ${lang} incompleta`);
  return { subject: subject.replace(/\u00a0|&nbsp;/g, ' ').replace(/&amp;/g, '&'), html, text };
}

export async function enviarPrensa(now = Date.now(), lista = medios()) {
  const modo = String(process.env.PRENSA_ENVIO || '').trim().toLowerCase();
  if (modo === 'no') return { estado: 'desactivado' };
  if (now >= Date.parse(insCfg().opens)) return { estado: 'ya abierta' }; // el texto anuncia la apertura en futuro
  const when = new Date(now).toISOString();
  if (modo !== 'si') {
    let enviadas = 0; let cuota = null;
    for (const lang of ['es', 'eu']) {
      const id = `prueba-${PRUEBA_V}-${lang}`;
      if (await get(REG, id)) continue;
      const m = await nota(lang);
      const r = await sendMail({ to: cfg().notifyTo, ...m, subject: `[PRUEBA] ${m.subject}`, tags: [{ name: 'tipo', value: 'prensa-prueba' }] });
      cuota = r.cuota || cuota;
      if (r.ok) { enviadas++; await set(REG, id, { when }); } else return { estado: 'prueba fallida', error: r.error, cuota };
    }
    return { estado: 'prueba', enviadas, cuota, medios: lista.length };
  }

  const notas = { es: await nota('es'), eu: await nota('eu') };
  const pendientes = []; let yaEnviados = 0;
  const vistos = await Promise.all(lista.map((m) => get(REG, sha(m[0]))));
  lista.forEach((m, i) => { if (vistos[i]) yaEnviados++; else pendientes.push(m); });
  let enviados = 0; let rechazados = 0; let parada = '';
  const correo = ([to, lang, , saludo]) => ({ to, ...personaliza(notas[lang], lang, saludo), tags: [{ name: 'tipo', value: 'prensa' }] });
  const marca = ([to, , tanda], estado, extra = {}) => set(REG, sha(to), { to, tanda, estado, when, ...extra });
  for (let i = 0; i < pendientes.length && !parada; i += LOTE) {
    const lote = pendientes.slice(i, i + LOTE);
    const r = await sendBatch(lote.map(correo), `prensa-${sha(lote.map((x) => x[0]).join(','))}`);
    if (r.ok) { await Promise.all(lote.map((m, j) => marca(m, 'enviado', { id: r.ids[j] || '' }))); enviados += lote.length; continue; }
    if (r.status !== 422 && r.status !== 400) { parada = `${r.status} ${r.error}`; break; } // cuota o caída: se reintenta en la siguiente vuelta
    for (const m of lote) {
      const s = await sendMail(correo(m));
      if (s.ok) { enviados++; await marca(m, 'enviado', { id: s.id }); } else if (s.status === 422 || s.status === 400) { rechazados++; await marca(m, 'rechazado', { error: s.error }); } else { parada = `${s.status} ${s.error}`; break; }
    }
  }
  return { estado: 'enviando', enviados, rechazados, yaEnviados, quedan: pendientes.length - enviados - rechazados, parada };
}
