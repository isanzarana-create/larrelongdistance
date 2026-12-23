// Cada día a las 04:40 UTC: borra lo que ha cumplido su plazo de conservación (ver _lib/purga.mjs).
import { purgar } from './_lib/purga.mjs';
import { all } from './_lib/store.mjs';
import { get } from './_lib/inscripcion.mjs';
import { syncInsRows } from './_lib/sheets.mjs';

export const config = { schedule: '40 4 * * *' };

/** El aviso por correo ya no lleva los datos del corredor: si una fila no llegó a la hoja, se repone aquí. */
export async function reponerHoja() {
  const pagadas = [];
  for (const { key, value } of await all('inscripciones')) if (value.estado === 'pagada') { const r = await get('inscripciones', key); if (r && r.ref) pagadas.push(r); }
  if (!pagadas.length) return { ok: true, filas: 0 };
  const r = await syncInsRows(pagadas);
  console.log('[hoja-inscripciones]', { filas: pagadas.length, ok: r.ok, estado: r.skipped ? 'SIN CONFIGURAR' : r.status || r.error || '' });
  return { ...r, filas: pagadas.length };
}

export default async () => { await purgar(); await reponerHoja(); };
