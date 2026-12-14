// Lanza a mano la sincronización de la hoja (la usa deploy-succeeded tras cada despliegue).
// Protegida con SHEETS_WEBHOOK_TOKEN en la cabecera x-sync-token; sin la variable, no existe (404).
import { timingSafeEqual, createHash } from 'node:crypto';
import { json, rateLimited, clientIp } from './_lib/handler.mjs';
import { syncSheet } from './_lib/sync.mjs';

const same = (a, b) => timingSafeEqual(createHash('sha256').update(String(a)).digest(), createHash('sha256').update(String(b)).digest());
export const config = { path: '/api/preinscripciones-sync' };

export default async (req, ctx) => {
  const token = process.env.SHEETS_WEBHOOK_TOKEN;
  if (!token) return json(404, { ok: false });
  if (req.method !== 'POST') return json(405, { ok: false }, { Allow: 'POST' });
  if (await rateLimited('sync', clientIp(req, ctx), 10, 15 * 60 * 1000)) return json(429, { ok: false, error: 'rate' });
  if (!same(req.headers.get('x-sync-token') || '', token)) return json(403, { ok: false, error: 'forbidden' });
  const r = await syncSheet();
  return json(r.ok ? 200 : 502, { ok: r.ok, enviadas: r.enviadas, añadidas: r.added ?? null, totalHoja: r.total ?? null });
};
