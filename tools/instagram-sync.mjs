/**
 * Sincroniza la galería de la web con Instagram (@ultratraillarre), una vez por
 * semana y sin intervención. Hermano del importador manual import-instagram.mjs:
 * hace lo mismo, pero las fotos las pide a Meta en vez de a un ZIP descargado.
 *
 * Qué hace, por orden:
 *   1. Renueva la clave de acceso (Meta las caduca a los 60 días).
 *   2. Pide las últimas publicaciones a graph.instagram.com.
 *   3. Descarga las fotos nuevas y genera WebP y AVIF (900 y 400 px).
 *   4. Escribe el texto alternativo en es/eu/en y las publica (visibles) en
 *      tools/data/galeria.json, sin que nadie tenga que intervenir.
 *
 * Texto alternativo (dic 2026, Ignacio pidió publicación automática):
 *   - Con el secret ANTHROPIC_API_KEY, Claude mira la foto y describe lo que se
 *     ve en castellano, euskera e inglés. Si en la imagen aparece el nombre
 *     antiguo («LARRE LONG DISTANCE»), la foto entra OCULTA para revisarla.
 *   - Sin esa clave (o si la llamada falla), el alt se arma con la fecha y el
 *     pie de la publicación. Es correcto y accesible, aunque menos descriptivo.
 *   - Si la publicación no tiene pie ni hay clave, la foto entra OCULTA:
 *     tools/build.mjs se niega a publicar una foto visible sin alt.
 *
 * Variables:
 *   IG_TOKEN        clave de acceso de Instagram (obligatoria)
 *   IG_API_BASE     dirección de la API (para pruebas en seco)
 *   IG_API_VERSION  versión de la API (por defecto v23.0)
 *   IG_LIMIT        cuántas publicaciones pedir (por defecto 24)
 *   IG_ACCOUNT      nombre de la cuenta, solo para los mensajes
 */
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GAL = path.join(ROOT, 'tools/data/galeria.json');
const OUT = path.join(ROOT, 'public/fotos');

// Se limpian espacios, saltos de línea y comillas que se cuelan al pegar la clave.
const TOKEN = (process.env.IG_TOKEN || '').trim().replace(/^["']|["']$/g, '').trim() || undefined;
/* Dos tipos de clave (6 dic 2026, igual que en musubigara.org):
   · «IG…»  → inicio de sesión con Instagram: graph.instagram.com/me/media y se renueva sola.
   · «EAA…» → inicio de sesión unificado (Facebook): graph.facebook.com/<id de la cuenta de
     Instagram>/media. Es la que da hoy el panel de Meta para apps nuevas. */
const FB_TOKEN = !!TOKEN && /^EAA/.test(TOKEN);
const API_BASE = (process.env.IG_API_BASE || (FB_TOKEN ? 'https://graph.facebook.com' : 'https://graph.instagram.com')).replace(/\/$/, '');
const VERSION = process.env.IG_API_VERSION || 'v23.0';
const LIMIT = Number(process.env.IG_LIMIT || 24);
const CUENTA = process.env.IG_ACCOUNT || 'ultratraillarre';
// El texto alternativo sale siempre del pie de Instagram: Claude no lo escribe (6 dic 2026).
const CLAUDE_KEY = '';
const CLAUDE_MODEL = process.env.ALT_MODEL || 'claude-sonnet-5-5';

const avisos = [];
const log = (m) => console.log('·', m);
const warn = (m) => { avisos.push(m); console.log('⚠', m); };

/* ── 1. Clave ──────────────────────────────────────────────── */
async function renovarClave() {
  if (FB_TOKEN) return comprobarClaveFb();
  const url = `${API_BASE}/refresh_access_token`
            + `?grant_type=ig_refresh_token&access_token=${encodeURIComponent(TOKEN)}`;
  let r;
  try { r = await fetch(url); }
  catch (e) { warn(`No se pudo contactar con Meta para renovar la clave: ${e.message}`); return; }
  const body = await r.json().catch(() => ({}));
  if (!r.ok || !body.access_token) {
    warn(`Meta no renovó la clave (${r.status}): ${body?.error?.message || 'sin detalle'}. `
       + 'La clave actual sigue valiendo, pero conviene revisarlo.');
    return;
  }
  log(`Clave renovada por Meta · vigencia ${Math.round((body.expires_in || 0) / 86400)} días`);
  // La clave nueva nunca entra en el repositorio: la recoge el workflow.
  if (process.env.RUNNER_TEMP) {
    await fs.writeFile(path.join(process.env.RUNNER_TEMP, 'ig_token_new.txt'), body.access_token, 'utf8');
  }
}

/* ── 2. Publicaciones ──────────────────────────────────────── */
const CAMPOS_TODO = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{media_type,media_url}';
const CAMPOS_MIN  = 'id,caption,media_type,media_url,permalink,timestamp';

async function comprobarClaveFb() {
  try {
    const r = await fetch(`${API_BASE}/${VERSION}/debug_token?input_token=${encodeURIComponent(TOKEN)}&access_token=${encodeURIComponent(TOKEN)}`);
    const d = (await r.json().catch(() => ({})))?.data || {};
    if (d.expires_at === 0) { log('Clave de Facebook sin caducidad'); return; }
    if (d.expires_at) {
      const dias = Math.round((d.expires_at * 1000 - Date.now()) / 86400000);
      log(`Clave de Facebook · caduca en ${dias} días`);
      if (dias < 15) warn(`La clave de Instagram (Facebook) caduca en ${dias} días: hay que generar una nueva en Meta y guardarla en IG_TOKEN.`);
    }
  } catch (e) { warn(`No se pudo comprobar la caducidad de la clave: ${e.message}`); }
}

async function idCuentaInstagram() {
  if (process.env.IG_USER_ID) return process.env.IG_USER_ID;
  const r = await fetch(`${API_BASE}/${VERSION}/me/accounts?fields=instagram_business_account,name&access_token=${encodeURIComponent(TOKEN)}`);
  const body = await r.json().catch(() => ({}));
  const hit = (body.data || []).find((p) => p.instagram_business_account);
  if (!hit) throw new Error('No encuentro la cuenta de Instagram ligada a esta clave. Define IG_USER_ID en el workflow.');
  return hit.instagram_business_account.id;
}

async function pedirPublicaciones() {
  const nodo = FB_TOKEN ? await idCuentaInstagram() : 'me';
  for (const campos of [CAMPOS_TODO, CAMPOS_MIN]) {
    const url = `${API_BASE}/${VERSION}/${nodo}/media`
              + `?fields=${encodeURIComponent(campos)}&limit=${LIMIT}`
              + `&access_token=${encodeURIComponent(TOKEN)}`;
    let r;
    try { r = await fetch(url); } catch (e) { warn(`Meta no responde: ${e.message}`); continue; }
    const body = await r.json().catch(() => ({}));
    if (r.ok && Array.isArray(body.data)) { log(`Instagram devolvió ${body.data.length} publicaciones`); return body.data; }
    warn(`Instagram rechazó la petición (${r.status}): ${body?.error?.message || 'sin detalle'}`
       + (campos === CAMPOS_TODO ? ' · reintento con campos mínimos' : ''));
  }
  throw new Error('Instagram no devolvió ninguna publicación. Revisa la clave y el permiso instagram_business_basic.');
}

/* De un vídeo o un reel se guarda su portada; de un carrusel, la primera foto. */
function urlDeImagen(item) {
  if (item.media_type === 'IMAGE') return item.media_url || null;
  if (item.media_type === 'CAROUSEL_ALBUM') {
    const hijos = item.children?.data || [];
    return hijos.find((k) => k.media_type === 'IMAGE' && k.media_url)?.media_url || item.media_url || null;
  }
  return item.thumbnail_url || null;
}

/* El nombre sale del código de la publicación, no de un contador: así no cambia
   nunca y el alt escrito a mano sigue apuntando a su foto. */
function nombreDe(item, fecha) {
  const code = (item.permalink || '').match(/\/(?:p|reel|tv)\/([^/?#]+)/)?.[1] || String(item.id || '');
  return `ig-${fecha}-${code.slice(-6)}`;
}

/* Huella visual (16×16 en grises): dos fotos con huellas casi iguales son la misma
   imagen aunque tengan nombres distintos. Evita duplicados como los del 6 dic 2026
   (copias antiguas importadas a mano + la misma publicación traída por este robot). */
async function huella(src) {
  const px = await sharp(src).grayscale().resize(16, 16, { fit: 'fill' }).raw().toBuffer();
  const media = px.reduce((a, b) => a + b, 0) / px.length;
  return Array.from(px, (v) => (v > media ? 1 : 0));
}
const distancia = (a, b) => a.reduce((n, v, i) => n + (v !== b[i] ? 1 : 0), 0);

/* ── 3. Descarga y conversión ──────────────────────────────── */
async function guardarFoto(file, url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`descarga ${r.status}`);
  const buf = Buffer.from(await r.arrayBuffer());
  const img = sharp(buf).rotate().resize({ width: 900, height: 900, fit: 'cover' });
  await img.clone().webp({ quality: 78 }).toFile(path.join(OUT, `${file}.webp`));
  await img.clone().avif({ quality: 52, effort: 6 }).toFile(path.join(OUT, `${file}.avif`));
  const sm = img.clone().resize(400, 400);
  await sm.clone().webp({ quality: 74 }).toFile(path.join(OUT, `${file}-400.webp`));
  await sm.clone().avif({ quality: 50, effort: 6 }).toFile(path.join(OUT, `${file}-400.avif`));
  return sm.clone().jpeg({ quality: 80 }).toBuffer();   // copia pequeña para describirla
}

/* ── 3b. Texto alternativo ─────────────────────────────────── */
const PROMPT_ALT = `Eres quien escribe el texto alternativo de la galería de la web de Ultra Trail Larre®, un ultra-trail en autosuficiencia por las sierras de Álava.
Describe esta foto de Instagram para una persona que no la ve: qué aparece, en una o dos frases sobrias (máx. 220 caracteres por idioma). Si hay texto escrito en la imagen, transcríbelo entre comillas. No inventes lugares ni nombres que no se lean o no se vean con claridad. No empieces por «Imagen de» ni «Foto de».
Escribe la descripción en castellano (es), en euskera batua correcto (eu) y en inglés (en).
Marca "nombre_antiguo": true solo si en la imagen se lee «LONG DISTANCE» (nombre anterior de la carrera).
Pie de la publicación, como contexto: «PIE»
Responde SOLO con JSON: {"es":"...","eu":"...","en":"...","nombre_antiguo":false}`;

async function altConClaude(jpeg, pie) {
  if (!CLAUDE_KEY) return null;
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': CLAUDE_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({
        model: CLAUDE_MODEL,
        max_tokens: 800,
        messages: [{ role: 'user', content: [
          { type: 'image', source: { type: 'base64', media_type: 'image/jpeg', data: jpeg.toString('base64') } },
          { type: 'text', text: PROMPT_ALT.replace('PIE', (pie || '(sin pie)').slice(0, 600)) },
        ] }],
      }),
    });
    const body = await r.json().catch(() => ({}));
    if (!r.ok) { warn(`Claude no describió la foto (${r.status}): ${body?.error?.message || 'sin detalle'}`); return null; }
    const txt = (body.content || []).map((c) => c.text || '').join('');
    const j = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));
    const alt = { es: String(j.es || '').trim(), eu: String(j.eu || '').trim(), en: String(j.en || '').trim() };
    if (!alt.es || !alt.eu || !alt.en) { warn('Claude devolvió un alt incompleto'); return null; }
    return { alt, nombreAntiguo: j.nombre_antiguo === true };
  } catch (e) { warn(`No se pudo generar el alt con Claude: ${e.message}`); return null; }
}

/* Alt de reserva a partir del pie: primera frase, sin hashtags ni menciones. */
function altDelPie(pie, fecha) {
  const limpio = (pie || '').replace(/[#@][\p{L}\p{N}_.]+/gu, '').replace(/\s+/g, ' ').trim();
  if (!limpio) return null;
  let frase = limpio.split(/(?<=[.!?])\s/)[0];
  if (frase.length > 180) frase = frase.slice(0, 177).replace(/\s\S*$/, '') + '…';
  const [y, m, d] = fecha.split('-');
  return {
    es: `Publicación de Instagram de Ultra Trail Larre® del ${d}/${m}/${y}: «${frase}»`,
    eu: `Ultra Trail Larre®-ren Instagrameko argitalpena (${y}/${m}/${d}): «${frase}»`,
    en: `Ultra Trail Larre® Instagram post from ${d}/${m}/${y}: “${frase}”`,
  };
}

/* ── Principal ─────────────────────────────────────────────── */
async function main() {
  if (!TOKEN) throw new Error('Falta la clave: define el secret IG_TOKEN en el repositorio.');
  await fs.mkdir(OUT, { recursive: true });
  await renovarClave();

  const data = JSON.parse(await fs.readFile(GAL, 'utf8'));
  const conocidas = new Set(data.fotos.map((f) => f.file));
  const enlaces = new Set(data.fotos.map((f) => f.permalink).filter(Boolean));
  const huellas = [];
  for (const f of data.fotos) {
    try { huellas.push({ file: f.file, h: await huella(path.join(OUT, `${f.file}-400.webp`)) }); } catch { /* sin fichero */ }
  }
  const items = await pedirPublicaciones();

  let nuevas = 0;
  let ocultas = 0;
  for (const item of items) {
    const url = urlDeImagen(item);
    if (!url) { log(`Sin imagen utilizable: ${item.id}`); continue; }
    const fecha = (item.timestamp || new Date().toISOString()).slice(0, 10);
    const file = nombreDe(item, fecha);
    if (conocidas.has(file)) continue;          // ya estaba, con o sin alt
    if (item.permalink && enlaces.has(item.permalink)) continue;   // misma publicación con otro nombre

    let jpeg;
    try { jpeg = await guardarFoto(file, url); }
    catch (e) { warn(`No se pudo procesar ${file}: ${e.message}`); continue; }

    const h = await huella(path.join(OUT, `${file}-400.webp`));
    const gemela = huellas.find((x) => distancia(x.h, h) <= 12);
    if (gemela) {
      for (const suf of ['.webp', '.avif', '-400.webp', '-400.avif']) await fs.rm(path.join(OUT, file + suf), { force: true });
      log(`Duplicada, no se añade: ${file} es la misma imagen que ${gemela.file}`);
      continue;
    }
    huellas.push({ file, h });
    if (item.permalink) enlaces.add(item.permalink);

    const pie = (item.caption || '').trim();
    const ia = await altConClaude(jpeg, pie);
    const alt = ia?.alt || altDelPie(pie, fecha);
    let motivo = '';
    if (!alt) motivo = 'Sin pie ni descripción automática: pendiente de texto alternativo en es/eu/en';
    else if (ia?.nombreAntiguo) motivo = 'La lámina lleva el nombre anterior (LARRE LONG DISTANCE®). Ocultada hasta que decidas si se publica.';

    data.fotos.push({
      file,
      date: fecha,
      permalink: item.permalink || '',
      oculta: Boolean(motivo),
      ...(motivo ? { motivo } : {}),
      alt_origen: ia ? 'claude' : (alt ? 'pie' : 'ninguno'),
      pie_original: pie,
      alt: alt || { es: '', eu: '', en: '' },
    });
    conocidas.add(file);
    nuevas++;
    if (motivo) ocultas++;
    log(`Foto nueva ${motivo ? 'OCULTA (' + motivo + ')' : 'publicada'}: ${file} · alt: ${ia ? 'Claude' : (alt ? 'pie' : 'ninguno')}`);
  }

  if (!nuevas) {
    console.log(`\n✓ Sin novedades en @${CUENTA} · la galería ya estaba al día · ${avisos.length} avisos`);
    return;
  }

  data.fotos.sort((a, b) => b.date.localeCompare(a.date));
  await fs.writeFile(GAL, JSON.stringify(data, null, 2) + '\n', 'utf8');

  console.log(`\n✓ ${nuevas} foto(s) nueva(s) de @${CUENTA}: ${nuevas - ocultas} publicada(s), ${ocultas} oculta(s) para revisar.`);
  if (avisos.length) { console.log('\nAvisos:'); avisos.forEach((a) => console.log(' -', a)); }
}

main().catch((e) => { console.error('\n✗', e.message); process.exit(1); });
