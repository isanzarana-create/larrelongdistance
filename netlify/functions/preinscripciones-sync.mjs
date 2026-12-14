// Cada día a las 05:10 UTC (06:10 en invierno en Vitoria-Gasteiz): repasa todas las preinscripciones
// guardadas y añade a la hoja de Google las que falten (por si algún envío en directo falló).
import { syncSheet } from './_lib/sync.mjs';

export const config = { schedule: '10 5 * * *' };

export default async () => { await syncSheet(); };
