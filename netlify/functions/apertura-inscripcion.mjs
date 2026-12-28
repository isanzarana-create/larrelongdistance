// Correo del día de la apertura a los preinscritos (ver _lib/apertura.mjs). Netlify la lanza cada 10 minutos
// del 1 al 3 de enero (hora UTC; la apertura es el 2 de enero a las 00:00 de Madrid = 1 de enero, 23:00 UTC).
// Solo corre en la web publicada (las previsualizaciones no ejecutan funciones programadas).
import { enviarApertura } from './_lib/apertura.mjs';

export const config = { schedule: '*/10 * 1-3 1 *' };

export default async () => {
  try { console.log('[apertura]', JSON.stringify(await enviarApertura())); } catch (e) { console.log('[apertura] error', String(e && e.stack || e)); }
  return new Response('ok');
};
