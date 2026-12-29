// Recordatorio a los preinscritos antes de la apertura (ver _lib/recordatorio.mjs). Netlify la lanza cada 10 minutos
// del 29 al 31 de diciembre. Sin RECORDATORIO_CORREO=si no escribe a ningún corredor.
// Solo corre en la web publicada (las previsualizaciones no ejecutan funciones programadas).
import { enviarRecordatorio } from './_lib/recordatorio.mjs';

export const config = { schedule: '*/10 * 29-31 12 *' };

export default async () => {
  try { console.log('[recordatorio]', JSON.stringify(await enviarRecordatorio())); } catch (e) { console.log('[recordatorio] error', String(e && e.stack || e)); }
  return new Response('ok');
};
