// PDF del reglamento que ha aceptado el corredor, para adjuntarlo al correo de confirmación (soporte duradero, art. 98.7 TRLGDCU).
// Se lee del paquete de la función (included_files en tools/make-netlify.mjs) y, si no está, de la web pública.
// Si nada funciona, el correo sale igual: lleva siempre el enlace a esa versión.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { REG_VERSION } from './legal.mjs';

const LANG = (l) => (['es', 'eu', 'en'].includes(l) ? l : 'es');
export const reglamentoFichero = (lang, version = REG_VERSION) => `ultra-trail-larre-reglamento-v${version}-${LANG(lang)}.pdf`;
export const reglamentoUrl = (lang, version) => `https://ultratraillarre.org/descargas/${reglamentoFichero(lang, version)}`;

export async function reglamentoAdjunto(lang, version = REG_VERSION) {
  const filename = reglamentoFichero(lang, version);
  const pdf = (b) => (b && b.subarray(0, 5).toString('latin1') === '%PDF-' ? [{ filename, content: b.toString('base64') }] : null);
  try { const a = pdf(await readFile(resolve(process.cwd(), 'public/descargas', filename))); if (a) return a; } catch { /* no va en el paquete */ }
  try {
    const r = await fetch(reglamentoUrl(lang, version), { signal: AbortSignal.timeout(4000) });
    const a = r.ok ? pdf(Buffer.from(await r.arrayBuffer())) : null;
    if (a) return a;
  } catch { /* se envía sin adjunto */ }
  console.log('[reglamento] no se pudo adjuntar', filename);
  return [];
}
