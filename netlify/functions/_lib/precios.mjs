// Precios públicos de la inscripción, en euros. ÚNICA fuente: de aquí salen el cobro en Stripe, el formulario, la web y los correos.
// Son los importes del artículo 7 del reglamento (ES/EU/EN). Si cambias uno, cambia también el reglamento: tests/precios.test.mjs lo comprueba.
// Cuota y gestión llevan el IVA incluido. El seguro de accidentes va en línea aparte, sin IVA.
export const CUOTA = { individual: 185, relevos: 135 };
export const GESTION = { individual: 20.14, relevos: 17.64 };
export const ACCIDENTES = 12;
export const totalDe = (m) => Math.round((CUOTA[m] + GESTION[m] + ACCIDENTES) * 100) / 100;
