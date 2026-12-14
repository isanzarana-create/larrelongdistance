// Sincroniza la hoja de Google con todas las preinscripciones guardadas en Netlify Blobs.
// Nunca borra filas: solo añade las que falten (el Apps Script compara por código).
import { all } from './store.mjs';
import { rowsOfRecords, syncRows } from './sheets.mjs';
import { cfg } from './config.mjs';

// Solo las preinscripciones reales: se omiten las pruebas hechas antes de abrir el plazo.
export const realRecords = (records, opens) => records.filter((r) => r.value && Date.parse(r.value.when) >= Date.parse(opens));

export async function syncSheet() {
  const rows = rowsOfRecords(realRecords(await all('preinscripciones'), cfg().opens));
  const r = await syncRows(rows);
  console.log('[sync-hoja]', { enviadas: rows.length, ok: r.ok, añadidas: r.added, totalHoja: r.total, err: r.error || r.status || '' });
  return { enviadas: rows.length, ...r };
}
