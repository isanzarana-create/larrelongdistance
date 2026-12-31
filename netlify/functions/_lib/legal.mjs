// Versión de la política de privacidad que acepta quien envía un formulario. Se guarda con cada registro como prueba
// (arts. 5.2 y 7.1 RGPD). Si cambia el texto de tools/i18n/privacidad.mjs, sube la versión aquí en el mismo commit.
export const PRIV_VERSION = '2.4';
/** Prueba de lo aceptado: versión, momento y casillas marcadas (también las que se dejaron sin marcar). */
export const prueba = (when, casillas) => ({ version: PRIV_VERSION, fecha: when, casillas });

// Versión del reglamento que acepta quien se inscribe. Se guarda en su ficha y se le envía el PDF de esa versión (arts. 98.7 TRLGDCU y 20.1 del reglamento).
// Si cambia el reglamento (ES/EU/EN), sube la versión aquí y regenera los PDF (tools/make-pdfs.mjs). Los PDF de versiones anteriores NO se borran ni se sobrescriben.
export const REG_VERSION = '2.4';

// Edad máxima (años cumplidos el día de la salida): la del seguro de accidentes, confirmada por Belsue el 30/12/2026 y por Ignacio el 31/12/2026.
// Si la póliza la amplía, cambia también public/assets/app.js, tools/build.mjs, los textos y el artículo 6 del reglamento.
export const EDAD_MAX = 65;

// Aviso obligatorio en la publicidad y las comunicaciones de una prueba no oficial (art. 61.4 de la Ley 2/2023, de la Actividad Física y del Deporte del País Vasco).
export const NO_OFICIAL = {
  es: 'Competición no oficial: no forma parte del calendario de ninguna federación deportiva.',
  eu: 'Lehiaketa ez-ofiziala: ez dago kirol-federazio bakar baten egutegian ere.',
  en: 'Non-official competition: it is not part of any sports federation’s calendar.'
};
