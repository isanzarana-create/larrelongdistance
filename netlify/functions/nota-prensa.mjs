// Envío de la nota de prensa de apertura (ver _lib/prensa.mjs). Cada 5 minutos, solo el 29 y el 30 de diciembre.
// Sin PRENSA_ENVIO=si no escribe a ningún medio: solo manda la prueba a la organización, una vez.
import { enviarPrensa } from './_lib/prensa.mjs';

export const config = { schedule: '*/5 * 29-30 12 *' };

export default async () => {
  try { console.log('[prensa]', JSON.stringify(await enviarPrensa())); } catch (e) { console.log('[prensa] error', String(e && e.stack || e)); }
  return new Response('ok');
};
