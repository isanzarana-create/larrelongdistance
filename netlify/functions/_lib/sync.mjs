// Sincroniza la hoja de Google con todas las preinscripciones guardadas en Netlify Blobs.
// Nunca borra filas: solo añade las que falten (el Apps Script compara por código).
import { all, set } from './store.mjs';
import { hayClave } from './cifrado.mjs';
import { rowsOfRecords, syncRows } from './sheets.mjs';
import { cfg } from './config.mjs';
import { abrir, sellar, pendiente, CAMPOS_PREINSCRIPCION, CAMPOS_VOLUNTARIO } from './campos.mjs';

// Solo las preinscripciones reales: se omiten las pruebas hechas antes de abrir el plazo.
export const realRecords = (records, opens) => records.filter((r) => r.value && Date.parse(r.value.when) >= Date.parse(opens));

/** Cifra los datos sensibles de las fichas guardadas antes del 20/12/2026. Solo con DATOS_CLAVE: sin ella no toca nada
 * (nunca borra datos). Se ejecuta en cada sincronización (cada día y tras cada despliegue); lo ya cifrado no se repite. */
export async function cifrarAntiguos() {
  if (!hayClave()) return { ok: false, sinClave: true, cifradas: 0 };
  let cifradas = 0;
  for (const [almacen, campos] of [['preinscripciones', CAMPOS_PREINSCRIPCION], ['voluntarios', CAMPOS_VOLUNTARIO]]) {
    for (const r of await all(almacen)) {
      if (!pendiente(r.value, campos)) continue;
      await set(almacen, r.key, sellar(r.value, campos, `${almacen}/${r.key}`)); cifradas++;
    }
  }
  return { ok: true, cifradas };
}

export async function syncSheet() {
  try { const c = await cifrarAntiguos(); console.log('[cifrado]', c.sinClave ? 'ATENCIÓN: falta DATOS_CLAVE en Netlify; los datos sensibles nuevos no se guardan en el almacén' : `fichas antiguas cifradas: ${c.cifradas}`); } catch (e) { console.log('[cifrado] no se pudo revisar las fichas antiguas', e && e.message); }
  const abiertos = (await all('preinscripciones')).map((r) => ({ key: r.key, value: abrir(r.value, CAMPOS_PREINSCRIPCION, `preinscripciones/${r.key}`) }));
  const rows = rowsOfRecords(realRecords(abiertos, cfg().opens));
  const r = await syncRows(rows);
  console.log('[sync-hoja]', { enviadas: rows.length, ok: r.ok, añadidas: r.added, totalHoja: r.total, err: r.error || r.status || '' });
  return { enviadas: rows.length, ...r };
}
