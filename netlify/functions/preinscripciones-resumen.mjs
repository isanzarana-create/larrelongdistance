// Resumen de preinscripciones para Ignacio: solo cifras (total, individual, relevos),
// nunca nombres ni correos. Protegido por ADMIN_TOKEN: si esa variable de entorno no
// está configurada en Netlify, el endpoint no existe (404) — no hace falta desactivarlo
// a mano, basta con no poner la variable.
import { timingSafeEqual, createHash } from 'node:crypto';
import { json, all, rateLimited, clientIp } from './_lib/handler.mjs';
// Comparación en tiempo constante (se comparan huellas de igual longitud).
const same = (a, b) => timingSafeEqual(createHash('sha256').update(String(a)).digest(), createHash('sha256').update(String(b)).digest());

export const config = { path: '/api/preinscripciones-resumen' };

export default async (req, ctx) => {
  const token = process.env.ADMIN_TOKEN;
  if (!token) return json(404, { ok: false });
  if (await rateLimited('admin', clientIp(req, ctx), 20, 15 * 60 * 1000)) return json(429, { ok: false, error: 'rate' });
  if (!same(req.headers.get('x-admin-token') || '', token)) return json(403, { ok: false, error: 'forbidden' });

  try {
    const registros = await all('preinscripciones');
    const relevos = registros.filter((r) => r.value && r.value.modalidad === 'relevos').length;
    return json(200, { ok: true, total: registros.length, individual: registros.length - relevos, relevos, actualizado: new Date().toISOString() });
  } catch (e) {
    return json(500, { ok: false, error: 'server' });
  }
};
