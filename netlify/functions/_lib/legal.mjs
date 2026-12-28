// Versión de la política de privacidad que acepta quien envía un formulario. Se guarda con cada registro como prueba
// (arts. 5.2 y 7.1 RGPD). Si cambia el texto de tools/i18n/privacidad.mjs, sube la versión aquí en el mismo commit.
export const PRIV_VERSION = '2.0';
/** Prueba de lo aceptado: versión, momento y casillas marcadas (también las que se dejaron sin marcar). */
export const prueba = (when, casillas) => ({ version: PRIV_VERSION, fecha: when, casillas });
