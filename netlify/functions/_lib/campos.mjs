// Cifrado campo a campo de los datos más sensibles que se guardan en Netlify Blobs (20/12/2026).
// Usa la misma clave que la inscripción (DATOS_CLAVE, ver cifrado.mjs). Peor caso cubierto: quien entre en la cuenta
// de Netlify o lea el almacén ve nombre y correo, pero no DNI, nacimiento, teléfonos, salud ni contacto de emergencia.
// Sin clave (o mal escrita) esos campos NO se guardan en el almacén: siguen llegando a la hoja y al correo de Ignacio como
// hasta ahora, y nunca se rompe el formulario.
import { cifrar, descifrar, hayClave } from './cifrado.mjs';

const PREFIJO = 'cif1:';
export const CAMPOS_VOLUNTARIO = ['dni', 'nacimiento', 'telefono', 'salud', 'emergNombre', 'emergTel'];
export const CAMPOS_PREINSCRIPCION = ['telefono'];

export const estaCifrado = (v) => typeof v === 'string' && v.startsWith(PREFIJO);
const sitioDe = (sitio, campo) => `${sitio}#${campo}`;

/** Copia del registro con los campos cifrados (o quitados, si no hay clave). `sitio` = «almacén/clave». */
export function sellar(rec, campos, sitio) {
  const out = { ...rec };
  const clave = hayClave();
  for (const k of campos) {
    const v = out[k];
    if (v === undefined || v === null || v === '' || estaCifrado(v)) continue;
    if (clave) out[k] = PREFIJO + cifrar(v, sitioDe(sitio, k)); else delete out[k];
  }
  return out;
}

/** Copia del registro con los campos descifrados. Un campo que no se puede abrir queda vacío (nunca lanza). */
export function abrir(rec, campos, sitio) {
  if (!rec) return rec;
  const out = { ...rec };
  for (const k of campos) {
    if (!estaCifrado(out[k])) continue;
    try { out[k] = descifrar(out[k].slice(PREFIJO.length), sitioDe(sitio, k)); } catch { out[k] = ''; }
  }
  return out;
}

/** ¿Le queda algún campo sensible sin cifrar? */
export const pendiente = (rec, campos) => Boolean(rec) && campos.some((k) => rec[k] !== undefined && rec[k] !== null && rec[k] !== '' && !estaCifrado(rec[k]));
