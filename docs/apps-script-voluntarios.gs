// Apps Script de la hoja NUEVA y SEPARADA «Voluntarios Ultra Trail Larre®» (Drive de ignacio@musubigara.org).
// No es la hoja de preinscritos: tiene su propio script, su propia URL y su propia clave TOKEN.
// Recibe filas desde Netlify (netlify/functions/voluntarios.mjs). Nunca duplica un Id ni borra filas.
//  · { token, row } → una solicitud nueva (en directo).
// Contiene DNI y datos de salud: compártela solo con quien coordine el voluntariado.
// La clave TOKEN se guarda en Propiedades del script (no en el código): Configuración del proyecto → Propiedades.
const HEADERS = ['Fecha', 'Id', 'Nombre', 'Apellidos', 'DNI/NIE', 'Fecha de nacimiento', 'Móvil', 'Correo', 'Población', 'Talla', 'Corte', 'Experiencia', 'Carreras o voluntariados previos', 'Primeros auxilios o rescate', 'Vehículo propio', 'Carné', 'Disponibilidad', 'Puesto preferido', 'Zona', 'Idiomas', 'Salud', 'Emergencia: nombre', 'Emergencia: teléfono', 'Permiso de imagen', 'Idioma'];
const SHEET = 'Voluntarios';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    const d = JSON.parse(e.postData.contents);
    const token = PropertiesService.getScriptProperties().getProperty('TOKEN');
    if (!token || d.token !== token) return out({ ok: false });
    const sh = sheet_();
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
// Evita que un texto del formulario se interprete como fórmula.
function safe_(v) {
  if (v === null || v === undefined) return '';
  return typeof v === 'string' && /^[=+@\-]/.test(v) && !/^-?\d/.test(v) ? "'" + v : v;
}
const out = (o) => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
