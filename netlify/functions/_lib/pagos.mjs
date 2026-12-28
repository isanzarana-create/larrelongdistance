// Interruptor de PayPal en la inscripción. Lo usan la página de pago de Stripe y la lista de métodos del formulario.
// En false desde el 28 dic 2026 (decisión de Ignacio): PayPal aún no ha aprobado la cuenta. No hay que tocar nada en Stripe.
// Para volver a ofrecerlo, cuando Stripe lo marque «Habilitado»: ponlo en true y ejecuta `node tools/build.mjs`.
export const PAYPAL_ACTIVO = false;
/** Métodos que nunca se ofrecen, aunque estén activos en el panel. Klarna: decisión de Ignacio (17 dic 2026). */
export const EXCLUIDOS = ['klarna', ...(PAYPAL_ACTIVO ? [] : ['paypal'])];
