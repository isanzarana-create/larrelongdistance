// Tope de plazas reservadas SIN PAGAR por conexión: evita que unas pocas conexiones bloqueen todas las plazas.
// Cada reserva ocupa un «hueco» numerado con escritura condicional, así el tope aguanta envíos simultáneos.
import { getWithTag, claim, replace } from './store.mjs';
import { huellaSecreta } from './cifrado.mjs';

/** Los 4 primeros grupos de una IPv6, completos; null si no es IPv6. */
function grupos6(ip) {
  if (!ip.includes(':')) return null;
  const [a, b] = ip.split('::'); const ini = a ? a.split(':') : []; const fin = b ? b.split(':') : [];
  const todo = b === undefined ? ini : [...ini, ...Array(Math.max(0, 8 - ini.length - fin.length)).fill('0'), ...fin];
  return todo.slice(0, 4).map((g) => (parseInt(g, 16) || 0).toString(16));
}
/** Redes a las que se aplica el tope. En IPv6 una casa tiene una red /64 entera; un /48 es un bloque de 65.536 redes. */
export function redesDe(ip, max) {
  const limpia = String(ip || '').trim().toLowerCase().replace(/^::ffff:(?=\d+\.)/, '').split('%')[0];
  if (!limpia) return [];
  const g = grupos6(limpia);
  return g ? [{ red: `${g.join(':')}/64`, max }, { red: `${g.slice(0, 3).join(':')}/48`, max: max * 3 }] : [{ red: limpia, max }];
}

async function ocupar(store, red, max, key, hasta, now) {
  const base = huellaSecreta('red:' + red);
  const ids = Array.from({ length: max }, (_, i) => `${base}-${i}`);
  const act = await Promise.all(ids.map((id) => getWithTag(store, id)));
  const valor = { key, hasta };
  const mio = act.findIndex((x) => x && x.value.key === key && x.value.hasta > now);
  // Se relee tras escribir: si otro envío simultáneo lo ha pisado, el hueco no es nuestro.
  const esMio = async (id) => { const x = await getWithTag(store, id); return Boolean(x) && x.value.key === key; };
  if (mio >= 0 && await replace(store, ids[mio], valor, act[mio].tag)) return ids[mio];
  for (let i = 0; i < max; i++) {
    if (act[i] && act[i].value.hasta > now) continue;
    if ((act[i] ? await replace(store, ids[i], valor, act[i].tag) : await claim(store, ids[i], valor)) && await esMio(ids[i])) return ids[i];
  }
  return null;
}

/** Reserva un hueco en cada red de la IP. Devuelve los huecos ocupados, o null si se ha llegado al tope. */
export async function ocuparHuecos(store, ip, max, key, hasta, now) {
  const huecos = [];
  for (const r of redesDe(ip, max)) {
    const id = await ocupar(store, r.red, r.max, key, hasta, now);
    if (!id) { await soltarHuecos(store, huecos, key); return null; }
    huecos.push(id);
  }
  return huecos;
}
/** Libera los huecos si siguen siendo de esta inscripción. Si falla no pasa nada: caducan solos en 30 minutos. */
export async function soltarHuecos(store, huecos, key) {
  await Promise.all((huecos || []).map(async (id) => {
    try { const x = await getWithTag(store, id); if (x && x.value.key === key) await replace(store, id, { key: '', hasta: 0 }, x.tag); } catch { /* caduca solo */ }
  }));
}
