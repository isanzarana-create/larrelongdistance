// Merchandising oficial con 10 % de descuento (decisión de Ignacio, 18 dic 2026).
// Un código por persona (por correo): si ya lo pidió en la preinscripción, la inscripción reutiliza el mismo.
// Se canjea en la recogida de dorsales (columna «Canjeado» de la hoja) y caduca al terminar la recogida.
// No es un cobro online: no pasa por Stripe.
import { get, set, sha } from './store.mjs';
import { newCode } from './code.mjs';

// Con claves de prueba de Stripe, los códigos van a un almacén aparte para no gastar el de una persona real.
const prueba = () => /^(sk|rk)_test_/.test(process.env.STRIPE_SECRET_KEY || '');
const store = (name) => (prueba() ? `${name}-prueba` : name);

/** Devuelve el código de merchandising de esta persona; si no tiene, lo crea y lo registra. */
export async function merchCodeFor(email, ref, origen = 'inscripcion') {
  const key = sha('merch:' + String(email || '').trim().toLowerCase());
  const prev = await get(store('merch-persona'), key);
  if (prev && prev.code) return prev.code;
  const code = newCode('MERCH');
  const when = new Date().toISOString();
  await set(store('merch-persona'), key, { code, when, origen, ref });
  await set(store('merch-codigo'), code, { persona: key, origen, ref, when, canjeado: false });
  return code;
}
