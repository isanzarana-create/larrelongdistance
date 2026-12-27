// Copia de cada preinscripción en una hoja de cálculo de Google (mejor esfuerzo, nunca bloquea al corredor).
// Se activa solo si existen SHEETS_WEBHOOK_URL (URL de la app web de Apps Script) y SHEETS_WEBHOOK_TOKEN.
import { cfg } from './config.mjs';

export const HEADERS = ['Fecha', 'Código', 'Nombre', 'Apellidos', 'Edad', 'Sexo', 'Correo', 'Referencias', 'Federado', 'Federación', 'Descripción', 'Observaciones', 'Idioma', 'Modalidad', 'Equipo', 'WhatsApp', 'Teléfono', 'Merchandising 10 %', 'Código merchandising', 'Canjeado'];

export const rowOf = (code, when, lang, f) => [when, code, f.nombre, f.apellidos, f.edad, f.sexo, f.email, f.referencias, f.federado === 'si' ? 'Sí' : 'No', f.federacion || '', f.descripcion, f.observaciones || '', lang, f.modalidad === 'relevos' ? 'Relevos' : 'Individual', f.equipo || '', f.whatsapp === 'si' ? 'Sí' : 'No', f.telefono || '', f.merch === 'si' ? 'Sí' : 'No', f.merchCodigo || '', ''];

async function post(payload, timeout, target = 'pre') {
  const c = cfg();
  const [url, token] = target === 'vol' ? [c.volSheetsUrl, c.volSheetsToken] : [c.sheetsUrl, c.sheetsToken];
  if (!url || !token) return { ok: false, skipped: true };
  try {
    const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ token, ...payload }), signal: AbortSignal.timeout(timeout) });
    const t = await r.text();
    let j = {}; try { j = JSON.parse(t); } catch { /* respuesta no JSON */ }
    return { ok: r.ok && j.ok === true, status: r.status, added: j.added, total: j.total };
  } catch (e) { return { ok: false, error: String(e) }; }
}

// Inscripciones pagadas: hoja aparte, solo si existe SHEETS_INSCRIPCIONES_URL (app web de Apps Script propia).
export const INS_HEADERS = ['Pagada', 'Nº inscripción', 'Estado', 'Importe (€)', 'Método', 'Modalidad', 'Equipo', 'Nombre', 'Apellidos', 'Documento', 'Nacimiento', 'Edad en carrera', 'Sexo', 'Correo', 'Teléfono', 'País', 'Emergencia', 'Tel. emergencia', 'Club', 'Seguro RC', 'Entidad seguro RC', 'Nº seguro RC', 'Código preinscripción', 'Idioma', 'Observaciones', 'Pago Stripe', 'Talla', 'Corte', 'Cómo nos conoció', 'Detalle', 'Permiso imagen', 'Novedades', 'Seguro accidentes cobrado (€)', 'Seguro accidentes pendiente', 'Gastos de gestión (€)', 'Coste seguro accidentes (€)', 'Seguro cancelación cobrado (€)', 'Coste seguro cancelación (€)', 'Nombre en el mapa', 'Versión privacidad', 'Merchandising 10 %', 'Código merchandising', 'Canjeado'];
export const insRowOf = (r) => [r.pagada, r.ref, r.estado, (r.importe || 0) / 100, r.metodo || '', r.modalidad === 'relevos' ? 'Relevos' : 'Individual', r.equipo || '', r.nombre, r.apellidos, r.documento, r.nacimiento, r.edad, r.sexo, r.email, r.telefono, r.pais, r.emergenciaNombre, r.emergenciaTelefono, r.club || '', r.seguro, r.seguroEntidad || '', r.seguroNumero || '', r.codigo || '', r.lang, r.observaciones || '', r.paymentIntent || '', r.talla || '', r.corte || '', r.conocio || '', r.conocioDetalle || '', r.permisoImagen ? 'Sí' : 'No', r.novedades ? 'Sí' : 'No', (r.importeSeguro || 0) / 100, r.seguroPendiente ? 'Sí' : 'No', (r.importeGestion || 0) / 100, (r.costeSeguro || 0) / 100, (r.importeCancelacion || 0) / 100, (r.costeCancelacion || 0) / 100, r.nombreMapa ? 'Sí' : 'No', (r.privacidad && r.privacidad.version) || '', r.merch ? 'Sí' : 'No', r.merchCodigo || '', ''];
async function postIns(payload, timeout) {
  const url = process.env.SHEETS_INSCRIPCIONES_URL || '';
  const c = cfg();
  if (!url || !c.sheetsToken) return { ok: false, skipped: true };
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ token: c.sheetsToken, ...payload }), signal: AbortSignal.timeout(timeout) });
    const t = await res.text();
    let j = {}; try { j = JSON.parse(t); } catch { /* respuesta no JSON */ }
    return { ok: res.ok && j.ok === true, status: res.status, updated: j.updated };
  } catch (e) { return { ok: false, error: String(e) }; }
}
export const appendInsRow = (r) => postIns({ row: insRowOf(r) }, 8000);
/** Cambia la columna «Estado» de una inscripción (devoluciones). La hoja solo está al día si `updated` es 1. */
export const setInsEstado = (ref, estado) => postIns({ action: 'estado', ref, estado }, 8000);
/** Repaso diario: el Apps Script añade solo los números de inscripción que falten. */
export const syncInsRows = (list) => postIns({ action: 'sync', rows: list.map(insRowOf) }, 60000);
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

// ── Voluntarios: hoja nueva y separada (docs/apps-script-voluntarios.gs). Columna 2 = Id, que no se repite. ──
export const VOL_HEADERS = ['Fecha', 'Id', 'Nombre', 'Apellidos', 'DNI/NIE', 'Fecha de nacimiento', 'Móvil', 'Correo', 'Población', 'Talla', 'Corte', 'Experiencia', 'Carreras o voluntariados previos', 'Primeros auxilios o rescate', 'Vehículo propio', 'Carné', 'Disponibilidad', 'Puesto preferido', 'Zona', 'Idiomas', 'Salud', 'Emergencia: nombre', 'Emergencia: teléfono', 'Permiso de imagen', 'Idioma'];
const yn = (v) => (v === 'si' ? 'Sí' : 'No');
const FRANJA = { 'vie-tarde': 'Vie. tarde', 'vie-noche': 'Vie. noche', 'sab-manana': 'Sáb. mañana', 'sab-tarde': 'Sáb. tarde', 'sab-noche': 'Sáb. noche', 'dom-manana': 'Dom. mañana', 'dom-tarde': 'Dom. tarde', 'dom-noche': 'Dom. noche', 'lun-manana': 'Lun. mañana' };
export const volRowOf = (id, when, lang, f) => [when, id, f.nombre, f.apellidos, f.dni || '', f.nacimiento || '', f.telefono, f.email, f.poblacion, f.talla, f.corte === 'mujer' ? 'Mujer' : 'Hombre', f.nivel, f.previas || '', f.formacion || '', yn(f.vehiculo), yn(f.carne), (f.disponibilidad || []).map((k) => FRANJA[k] || k).join(', '), f.puesto || '', f.zona || '', f.idiomas || '', f.salud || '', f.emergNombre || '', f.emergTel || '', yn(f.imagen), lang];
export const appendVolRow = (row) => post({ row }, 8000, 'vol');
