import { createHash } from 'node:crypto';
// Almacén en Netlify Blobs; si no está disponible (p. ej. en local o pruebas) usa memoria.
const mem = new Map();
let blobs = null;
async function store(name) {
  if (process.env.LARRE_STORE === 'memory') return null;
  try { if (!blobs) blobs = await import('@netlify/blobs'); return blobs.getStore({ name, consistency: 'strong' }); } catch { return null; }
}
export const sha = (s) => createHash('sha256').update(String(s)).digest('hex').slice(0, 40);

export async function get(name, key) {
  const s = await store(name);
  if (s) { try { return await s.get(key, { type: 'json' }); } catch { /* cae a memoria */ } }
  return mem.get(`${name}/${key}`) ?? null;
}
/** Devuelve true si se guardó en el almacén persistente. */
export async function set(name, key, value) {
  const s = await store(name);
  if (s) { try { await s.setJSON(key, value); return true; } catch { /* cae a memoria */ } }
  mem.set(`${name}/${key}`, value); return false;
}

/** Como `get`, pero si el almacén falla lanza un error en vez de devolver «no existe» (pagos: mejor reintentar que perder una ficha). */
export async function getStrict(name, key) {
  const s = await store(name);
  return s ? s.get(key, { type: 'json' }) : mem.get(`${name}/${key}`) ?? null;
}
/** Como `set`, pero si no se puede guardar de forma persistente lanza un error. */
export async function setStrict(name, key, value) {
  const s = await store(name);
  if (s) await s.setJSON(key, value); else mem.set(`${name}/${key}`, value);
}
/** Crea el registro solo si no existía (atómico). true = creado ahora; false = ya estaba. */
export async function claim(name, key, value) {
  const s = await store(name);
  if (s) return (await s.setJSON(key, value, { onlyIfNew: true })).modified;
  if (mem.has(`${name}/${key}`)) return false;
  mem.set(`${name}/${key}`, value); return true;
}

/** Registro con su etiqueta de versión, para sustituirlo solo si nadie lo ha cambiado (ver `replace`). */
export async function getWithTag(name, key) {
  const s = await store(name);
  if (s) { const r = await s.getWithMetadata(key, { type: 'json' }); return r ? { value: r.data, tag: r.etag } : null; }
  const v = mem.get(`${name}/${key}`); return v ? { value: v, tag: v } : null;
}
/** Sustituye el registro solo si sigue en la versión `tag` (atómico). true = sustituido; false = otro se adelantó. */
export async function replace(name, key, value, tag) {
  const s = await store(name);
  if (s) return (await s.setJSON(key, value, { onlyIfMatch: tag })).modified;
  if (mem.get(`${name}/${key}`) !== tag) return false;
  mem.set(`${name}/${key}`, value); return true;
}

/** Borra un registro. Devuelve true si se pudo borrar. */
export async function del(name, key) {
  const s = await store(name);
  if (s) { try { await s.delete(key); return true; } catch { return false; } }
  return mem.delete(`${name}/${key}`);
}

/** Todos los registros guardados bajo `name`, como [{key, value}] (mejor esfuerzo; omite los ilegibles). */
export async function all(name) {
  const s = await store(name);
  if (s) {
    try {
      const { blobs: items } = await s.list();
      const out = [];
      // Lecturas en paralelo, de 40 en 40: con 300 fichas, una a una tardaría varios segundos.
      for (let i = 0; i < items.length; i += 40) {
        const part = await Promise.all(items.slice(i, i + 40).map(async (it) => {
          try { const v = await s.get(it.key, { type: 'json' }); return v ? { key: it.key, value: v } : null; } catch { return null; /* registro ilegible: se omite */ }
        }));
        out.push(...part.filter(Boolean));
      }
      return out;
    } catch { /* cae a memoria */ }
  }
  const prefix = `${name}/`;
  const out = [];
  for (const [k, v] of mem) if (k.startsWith(prefix)) out.push({ key: k.slice(prefix.length), value: v });
  return out;
}

/** Límite de envíos por IP: máx. `max` en `windowMs`. */
export async function rateLimited(kind, ip, max = 5, windowMs = 15 * 60 * 1000) {
  const key = `${kind}-${sha(ip || 'unknown')}`;
  const now = Date.now();
  const list = ((await get('ratelimit', key)) || []).filter((t) => now - t < windowMs);
  if (list.length >= max) return true;
  list.push(now); await set('ratelimit', key, list); return false;
}

/** Solo para pruebas automáticas. */
export const _vaciarMemoria = () => mem.clear();
export const _volcadoMemoria = () => [...mem].map(([k, v]) => `${k} ${JSON.stringify(v)}`).join('\n');
