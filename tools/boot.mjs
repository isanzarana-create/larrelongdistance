// Script en línea del <head> (único permitido por la CSP, por su huella SHA-256 en tools/make-netlify.mjs).
// Marca que hay JavaScript y aplica el modo claro antes de pintar si el visitante lo eligió (sin parpadeo).
// Por defecto la web es oscura; la elección se guarda en localStorage («larre-tema»: «claro» u «oscuro»).
export const BOOT = "document.documentElement.className='js';try{if(localStorage.getItem('larre-tema')==='claro')document.documentElement.dataset.theme='light'}catch(e){}";
