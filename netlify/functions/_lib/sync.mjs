// Sincroniza la hoja de Google con todas las preinscripciones guardadas en Netlify Blobs.
// Nunca borra filas: solo añade las que falten (el Apps Script compara por código).
import { all } from './store.mjs';
import { rowsOfRecords, syncRows } from './sheets.mjs';

export async function syncSheet() {
  const rows = rowsOfRecords(await all('preinscripciones'));
  const r = await syncRows(rows);
  console.log('[sync-hoja]', { enviadas: rows.length, ok: r.ok, añadidas: r.added, totalHoja: r.total, err: r.error || r.status || '' });
  return { enviadas: rows.length, ...r };
}
