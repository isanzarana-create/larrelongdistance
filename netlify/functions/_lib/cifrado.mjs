// Cifrado de las fichas de inscripción antes de guardarlas en Netlify Blobs (AES-256-GCM).
// La clave vive solo en la variable DATOS_CLAVE de Netlify (32 bytes en base64 o 64 hex). Si se pierde, las fichas no se pueden leer.
import { createCipheriv, createDecipheriv, createHmac, hkdfSync, randomBytes } from 'node:crypto';

let cache = { raw: null, keys: null };
function claves() {
  const raw = String(process.env.DATOS_CLAVE || '').trim();
  if (cache.raw !== raw) {
    const b = /^[0-9a-f]{64}$/i.test(raw) ? Buffer.from(raw, 'hex') : /^[A-Za-z0-9+/_-]{43}=?$/.test(raw) ? Buffer.from(raw, 'base64') : null;
    const sub = (uso) => Buffer.from(hkdfSync('sha256', b, 'ultratraillarre.org', uso, 32));
    cache = { raw, keys: b && b.length === 32 ? { datos: sub('fichas'), indice: sub('indices') } : null };
  }
  return cache.keys;
}
const exige = () => { const k = claves(); if (!k) throw new Error('DATOS_CLAVE no configurada o mal escrita'); return k; };
export const hayClave = () => Boolean(claves());

/** Huella con clave: sin ella no se puede adivinar un DNI, un correo o una IP probando todos los posibles. */
export const huellaSecreta = (s) => createHmac('sha256', exige().indice).update(String(s)).digest('hex').slice(0, 40);

/** `sitio` (almacén y clave) va autenticado: una ficha copiada en el lugar de otra no se abre. */
export function cifrar(value, sitio) {
  const iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', exige().datos, iv); c.setAAD(Buffer.from(sitio));
  const body = Buffer.concat([c.update(JSON.stringify(value), 'utf8'), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), body]).toString('base64');
}
export function descifrar(texto, sitio) {
  const b = Buffer.from(texto, 'base64');
  const d = createDecipheriv('aes-256-gcm', exige().datos, b.subarray(0, 12), { authTagLength: 16 }); d.setAAD(Buffer.from(sitio)); d.setAuthTag(b.subarray(12, 28));
  return JSON.parse(Buffer.concat([d.update(b.subarray(28)), d.final()]).toString('utf8'));
}
