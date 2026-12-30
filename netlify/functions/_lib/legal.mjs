// Versión de la política de privacidad que acepta quien envía un formulario. Se guarda con cada registro como prueba
// (arts. 5.2 y 7.1 RGPD). Si cambia el texto de tools/i18n/privacidad.mjs, sube la versión aquí en el mismo commit.
export const PRIV_VERSION = '2.3';
/** Prueba de lo aceptado: versión, momento y casillas marcadas (también las que se dejaron sin marcar). */
export const prueba = (when, casillas) => ({ version: PRIV_VERSION, fecha: when, casillas });

// Versión del reglamento que acepta quien se inscribe. Se guarda en su ficha y se le envía el PDF de esa versión (arts. 98.7 TRLGDCU y 20.1 del reglamento).
// Si cambia el reglamento (ES/EU/EN), sube la versión aquí y regenera los PDF (tools/make-pdfs.mjs). Los PDF de versiones anteriores NO se borran ni se sobrescriben.
export const REG_VERSION = '2.1';
