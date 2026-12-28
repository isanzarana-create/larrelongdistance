// Plazos de conservación que promete la política de privacidad (apartado 8) y que se pueden cumplir solos:
//  · código derivado de la IP: 24 horas · inscripción sin pagar: 7 días.
// Nunca toca inscripciones pagadas, en proceso de pago o anuladas (contabilidad y reclamaciones). El resto de plazos, en docs/PRIVACIDAD.md.
import { all, del, getStrict } from './store.mjs';

const DIA = 864e5;
const SIN_PAGAR = ['pendiente', 'caducada', 'fallida'];

export async function purgar(now = Date.now()) {
  const n = { ip: 0, huecos: 0, inscripciones: 0, enlaces: 0 };
  for (const { key, value } of await all('ratelimit')) {
    if (Array.isArray(value) && now - Math.max(0, ...value) > DIA && await del('ratelimit', key)) n.ip++;
  }
  for (const suf of ['', '-prueba']) {
    for (const { key, value } of await all(`inscripciones-huecos${suf}`)) {
      if (Number(value.hasta) > 0 && now - value.hasta > DIA && await del(`inscripciones-huecos${suf}`, key)) n.huecos++;
    }
    const fuera = new Set();
    for (const { key, value } of await all(`inscripciones${suf}`)) {
      const vieja = SIN_PAGAR.includes(value.estado) && value.caduca && now - Date.parse(value.caduca) > 7 * DIA;
      if (!vieja) continue;
      // Se relee justo antes de borrar: puede haberse pagado o reabierto mientras tanto.
      const hoy = await getStrict(`inscripciones${suf}`, key);
      if (!hoy || !SIN_PAGAR.includes(hoy.estado) || hoy.caduca !== value.caduca) continue;
      if (await del(`inscripciones${suf}`, key)) { fuera.add(key); n.inscripciones++; }
    }
    if (!fuera.size) continue;
    for (const a of [`inscripciones-documento${suf}`, `inscripciones-sesion${suf}`]) {
      for (const { key, value } of await all(a)) if (fuera.has(value.key) && await del(a, key)) n.enlaces++;
    }
  }
  console.log('[purga]', n);
  return n;
}
