// Comprueba los cobros reales sin cobrar nada (ver _lib/comprobacion.mjs). Cada 10 minutos el 31 de diciembre y el 1 y 2 de enero.
// (El cron también señala el 1 y 2 de diciembre y el 31 de enero; esos días no hace nada.) Solo corre en la web publicada.
import { comprobarPagos } from './_lib/comprobacion.mjs';

export const config = { schedule: '*/10 * 1,2,31 1,12 *' };
export const toca = (now = Date.now()) => now >= Date.parse('2026-12-31T00:00:00+01:00') && now < Date.parse('2027-01-03T00:00:00+01:00');

export default async () => {
  if (toca()) console.log('[comprobacion]', JSON.stringify(await comprobarPagos()));
  return new Response('ok');
};
