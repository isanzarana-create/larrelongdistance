// Copia de cada preinscripción en una hoja de cálculo de Google (mejor esfuerzo, nunca bloquea al corredor).
// Se activa solo si existen SHEETS_WEBHOOK_URL (URL de la app web de Apps Script) y SHEETS_WEBHOOK_TOKEN.
import { cfg } from './config.mjs';

export const HEADERS = ['Fecha', 'Código', 'Nombre', 'Apellidos', 'Edad', 'Sexo', 'Correo', 'Referencias', 'Federado', 'Federación', 'Descripción', 'Observaciones', 'Idioma', 'Modalidad', 'Equipo', 'WhatsApp', 'Teléfono'];

export const rowOf = (code, when, lang, f) => [when, code, f.nombre, f.apellidos, f.edad, f.sexo, f.email, f.referencias, f.federado === 'si' ? 'Sí' : 'No', f.federacion || '', f.descripcion, f.observaciones || '', lang, f.modalidad === 'relevos' ? 'Relevos' : 'Individual', f.equipo || '', f.whatsapp === 'si' ? 'Sí' : 'No', f.telefono || ''];

async function post(payload, timeout) {
  const c = cfg();
  if (!c.sheetsUrl || !c.sheetsToken) return { ok: false, skipped: true };
  try {
    const r = await fetch(c.sheetsUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ token: c.sheetsToken, ...payload }), signal: AbortSignal.timeout(timeout) });
    const t = await r.text();
    let j = {}; try { j = JSON.parse(t); } catch { /* respuesta no JSON */ }
    return { ok: r.ok && j.ok === true, status: r.status, added: j.added, total: j.total };
  } catch (e) { return { ok: false, error: String(e) }; }
}

// Inscripciones pagadas: hoja aparte, solo si existe SHEETS_INSCRIPCIONES_URL (app web de Apps Script propia).
export const INS_HEADERS = ['Pagada', 'Nº inscripción', 'Estado', 'Importe (€)', 'Método', 'Modalidad', 'Equipo', 'Nombre', 'Apellidos', 'Documento', 'Nacimiento', 'Edad en carrera', 'Sexo', 'Correo', 'Teléfono', 'País', 'Emergencia', 'Tel. emergencia', 'Club', 'Seguro', 'Entidad seguro', 'Nº seguro', 'Código preinscripción', 'Idioma', 'Observaciones', 'Pago Stripe', 'Talla', 'Corte', 'Cómo nos conoció', 'Detalle', 'Permiso imagen', 'Novedades', 'Seguro de día cobrado (€)', 'Seguro de día pendiente', 'Gastos de gestión (€)', 'Coste del seguro (€)', 'Merchandising 10 %', 'Código merchandising', 'Canjeado'];
export const insRowOf = (r) => [r.pagada, r.ref, r.estado, (r.importe || 0) / 100, r.metodo || '', r.modalidad === 'relevos' ? 'Relevos' : 'Individual', r.equipo || '', r.nombre, r.apellidos, r.documento, r.nacimiento, r.edad, r.sexo, r.email, r.telefono, r.pais, r.emergenciaNombre, r.emergenciaTelefono, r.club || '', r.seguro, r.seguroEntidad || '', r.seguroNumero || '', r.codigo || '', r.lang, r.observaciones || '', r.paymentIntent || '', r.talla || '', r.corte || '', r.conocio || '', r.conocioDetalle || '', r.permisoImagen ? 'Sí' : 'No', r.novedades ? 'Sí' : 'No', (r.importeSeguro || 0) / 100, r.seguroPendiente ? 'Sí' : 'No', (r.importeGestion || 0) / 100, (r.costeSeguro || 0) / 100, r.merch ? 'Sí' : 'No', r.merchCodigo || '', ''];
export async function appendInsRow(r) {
  const url = process.env.SHEETS_INSCRIPCIONES_URL || '';
  const c = cfg();
  if (!url || !c.sheetsToken) return { ok: false, skipped: true };
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ token: c.sheetsToken, row: insRowOf(r) }), signal: AbortSignal.timeout(8000) });
    const t = await res.text();
    return { ok: res.ok && /"ok":\s*true/.test(t), status: res.status };
  } catch (e) { return { ok: false, error: String(e) }; }
}
/** Añade una fila (el Apps Script ignora el código si ya está en la hoja). */
export const appendRow = (row) => post({ row }, 8000);

/** Envía todas las filas: el Apps Script añade solo las que falten (por código) y ordena por fecha. */
export const syncRows = (rows) => post({ action: 'sync', rows }, 60000);

/** Filas de todos los registros guardados (Netlify Blobs), ordenadas por fecha. */
export const rowsOfRecords = (records) => records
  .map((r) => r.value)
  .filter((v) => v && v.code && v.when)
  .sort((a, b) => String(a.when).localeCompare(String(b.when)))
  .map((v) => rowOf(v.code, v.when, v.lang || 'es', v));
