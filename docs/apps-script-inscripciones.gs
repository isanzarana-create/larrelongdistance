// Apps Script de la hoja NUEVA y SEPARADA «Inscripciones Ultra Trail Larre®» (Drive de ignacio@musubigara.org).
// Recibe filas desde Netlify (_lib/sheets.mjs, INS_HEADERS). Nunca duplica un número de inscripción ni borra filas.
//  · { token, row } → una inscripción pagada (en directo) · { token, action: 'sync', rows } → repaso diario.
//  · { token, action: 'estado', ref, estado } → cambia solo la columna «Estado» (devoluciones).
// Contiene DNI, nacimiento y contacto de emergencia: no la compartas por enlace; activa el doble factor en la cuenta.
// TOKEN (Propiedades del script) = el mismo valor que SHEETS_WEBHOOK_TOKEN en Netlify. URL /exec → SHEETS_INSCRIPCIONES_URL.
const HEADERS = ['Pagada', 'Nº inscripción', 'Estado', 'Importe (€)', 'Método', 'Modalidad', 'Equipo', 'Nombre', 'Apellidos', 'Documento', 'Nacimiento', 'Edad en carrera', 'Sexo', 'Correo', 'Teléfono', 'País', 'Emergencia', 'Tel. emergencia', 'Club', 'Seguro RC', 'Entidad seguro RC', 'Nº seguro RC', 'Código preinscripción', 'Idioma', 'Observaciones', 'Pago Stripe', 'Talla', 'Corte', 'Cómo nos conoció', 'Detalle', 'Permiso imagen', 'Novedades', 'Seguro accidentes cobrado (€)', 'Seguro accidentes pendiente', 'Gastos de gestión (€)', 'Coste seguro accidentes (€)', 'Seguro cancelación cobrado (€)', 'Coste seguro cancelación (€)', 'Nombre en el mapa', 'Versión privacidad', 'Merchandising 10 %', 'Código merchandising', 'Canjeado'];
const SHEET = 'Inscripciones';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const d = JSON.parse(e.postData.contents);
    const token = PropertiesService.getScriptProperties().getProperty('TOKEN');
    if (!token || d.token !== token) return out({ ok: false });
    const sh = sheet_();
    if (d.action === 'estado') return out({ ok: true, updated: estado_(sh, d.ref, d.estado) });
    const have = codes_(sh);
    const incoming = d.action === 'sync' ? (d.rows || []) : [d.row];
    const rows = [];
    incoming.forEach((r) => {
      if (!Array.isArray(r) || !r[1] || have.has(String(r[1]))) return;
      have.add(String(r[1]));
      rows.push(HEADERS.map((_, i) => safe_(r[i])));
    });
    if (rows.length) sh.getRange(sh.getLastRow() + 1, 1, rows.length, HEADERS.length).setValues(rows);
    if (d.action === 'sync' && sh.getLastRow() > 2) sh.getRange(2, 1, sh.getLastRow() - 1, HEADERS.length).sort(1);
    return out({ ok: true, added: rows.length, total: sh.getLastRow() - 1 });
  } finally { lock.releaseLock(); }
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  } else if (sh.getRange(1, HEADERS.length).getValue() !== HEADERS[HEADERS.length - 1]) {
    sh.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold'); // columnas nuevas
  }
  return sh;
}
function codes_(sh) {
  const n = sh.getLastRow();
  return new Set(n < 2 ? [] : sh.getRange(2, 2, n - 1, 1).getValues().map((x) => String(x[0])));
}
// Cambia el estado de una inscripción que ya está en la hoja. Devuelve cuántas filas ha cambiado (0 o 1).
function estado_(sh, ref, estado) {
  const n = sh.getLastRow();
  if (n < 2 || !ref || !estado) return 0;
  const i = sh.getRange(2, 2, n - 1, 1).getValues().findIndex((x) => String(x[0]) === String(ref));
  if (i < 0) return 0;
  sh.getRange(i + 2, 3).setValue(safe_(String(estado)));
  return 1;
}
// Evita que un texto del formulario se interprete como fórmula.
function safe_(v) {
  if (v === null || v === undefined) return '';
  return typeof v === 'string' && /^[=+@\-]/.test(v) && !/^-?\d/.test(v) ? "'" + v : v;
}
const out = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
