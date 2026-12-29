#!/usr/bin/env node
/*
  Control de calidad SEO antes de publicar.

  Comprueba, en todas las páginas HTML de la web:
    1. Que cada bloque JSON-LD es JSON válido.
    2. Que TODA imagen declarada como ImageObject lleva los cinco campos que
       pide el informe «Metadatos de imagen» de Google Search Console:
       creator, creditText, copyrightNotice, license y acquireLicensePage.
       (Origen: avisos de GSC del 10 nov 2026 por falta de creator y
       copyrightNotice.)
    4. Que las horas y cifras de la carrera que aparecen en los textos coinciden
       con tools/data/hechos.json (hora de salida, cierre de meta, corte y
       tiempo límite) y que el evento de schema.org usa esas mismas fechas.
       (Origen: el cambio de 66 h a 60 h del 18 dic 2026 hubo que hacerlo a
       mano; un dato antiguo debe hacer fallar el control.)
    3. Que cada URL del sitemap.xml tiene un <lastmod> igual o posterior a la
       fecha del último cambio real de su página. Si el sitemap dice que una
       página no ha cambiado, Google no tiene motivo para reprocesarla y
       sigue mostrando avisos ya corregidos.

  Uso:
    node tools/check-seo.mjs --root public                 → solo comprueba (sale con error si algo falla)
    node tools/check-seo.mjs --root public --fix-sitemap   → además pone al día los <lastmod>

  Opciones:
    --root <carpeta>   carpeta publicada (por defecto, la raíz del repositorio)
*/
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const FIX = args.includes('--fix-sitemap');
const rootIdx = args.indexOf('--root');
const ROOT = path.resolve(rootIdx !== -1 ? args[rootIdx + 1] : '.');
const REQUIRED = ['creator', 'creditText', 'copyrightNotice', 'license', 'acquireLicensePage'];

const errors = [];
const fail = (msg) => errors.push(msg);

const today = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());

function git(argv) {
  try {
    return execFileSync('git', argv, { cwd: ROOT, encoding: 'utf8', env: { ...process.env, TZ: 'Europe/Madrid' } }).trim();
  } catch { return ''; }
}

/* Fecha (Europe/Madrid) del último cambio de un fichero: hoy si tiene cambios
   sin confirmar; si no, la del último commit que lo tocó. */
function lastChange(file) {
  const rel = path.relative(ROOT, file);
  if (git(['status', '--porcelain', '--', rel])) return today();
  return git(['log', '-1', '--format=%cd', '--date=format-local:%Y-%m-%d', '--', rel]) || null;
}

async function htmlFiles(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...await htmlFiles(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

function walkImages(node, where, file) {
  if (Array.isArray(node)) { node.forEach((n, i) => walkImages(n, `${where}[${i}]`, file)); return; }
  if (!node || typeof node !== 'object') return;
  const types = [].concat(node['@type'] || []);
  if (types.includes('ImageObject')) {
    const missing = REQUIRED.filter((k) => node[k] === undefined || node[k] === '');
    if (node.creator && typeof node.creator === 'object' && !node.creator.name) missing.push('creator.name');
    if (missing.length) {
      fail(`${file}: imagen ${node.contentUrl || node.url || '(sin URL)'} en ${where || 'raíz'} sin: ${missing.join(', ')}`);
    }
  }
  for (const [k, v] of Object.entries(node)) walkImages(v, where ? `${where}.${k}` : k, file);
}

/* 1 y 2: JSON-LD válido y licencias completas en todas las imágenes */
const files = await htmlFiles(ROOT);
let images = 0;
for (const f of files) {
  const rel = path.relative(ROOT, f);
  const html = await fs.readFile(f, 'utf8');
  const blocks = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [, body] of blocks) {
    let data;
    try { data = JSON.parse(body); } catch (e) { fail(`${rel}: JSON-LD no válido (${e.message})`); continue; }
    walkImages(data, '', rel);
    images += (body.match(/"ImageObject"/g) || []).length;
  }
}

/* 3: <lastmod> del sitemap al día */
const sitemapPath = path.join(ROOT, 'sitemap.xml');
let sitemap = '';
try { sitemap = await fs.readFile(sitemapPath, 'utf8'); } catch { fail('No se encuentra sitemap.xml'); }
let fixed = 0;
if (sitemap) {
  /* 3a: estructura. Cada <url> lleva exactamente un <loc>: si se pierde un cierre, el bloque se traga
     la URL siguiente y Google no la descubre (pasó en musubigara.org en diciembre de 2026). */
  const abre = (sitemap.match(/<url>/g) || []).length;
  const cierra = (sitemap.match(/<\/url>/g) || []).length;
  const locs = (sitemap.match(/<loc>/g) || []).length;
  if (abre !== cierra) fail(`sitemap: ${abre} <url> y ${cierra} </url> (falta algún cierre)`);
  if (locs !== abre) fail(`sitemap: ${locs} <loc> para ${abre} <url> (algún bloque tiene más de una URL o ninguna)`);

  sitemap = sitemap.replace(/<url>([\s\S]*?)<\/url>/g, (block, inner) => {
    const loc = (inner.match(/<loc>([^<]+)<\/loc>/) || [])[1];
    if (!loc) return block;
    const urlPath = new URL(loc).pathname;
    const file = path.join(ROOT, decodeURIComponent(urlPath), urlPath.endsWith('/') ? 'index.html' : '');
    const changed = lastChange(file);
    if (!changed) { fail(`sitemap: ${loc} no corresponde a ningún fichero (${path.relative(ROOT, file)})`); return block; }
    const lm = (inner.match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1];
    if (lm && lm.slice(0, 10) >= changed) return block;
    if (FIX) {
      fixed++;
      return lm ? block.replace(/<lastmod>[^<]+<\/lastmod>/, `<lastmod>${changed}</lastmod>`)
                : block.replace(/(<loc>[^<]+<\/loc>)/, `$1\n    <lastmod>${changed}</lastmod>`);
    }
    fail(`sitemap: ${loc} tiene lastmod ${lm || '(ninguno)'} pero la página cambió el ${changed}`);
    return block;
  });
  if (FIX && fixed) await fs.writeFile(sitemapPath, sitemap, 'utf8');
}

// Dominio ajeno con datos antiguos: no puede aparecer en ningún fichero publicado (decisión de Ignacio, 15 dic 2026).
{
  const walk = async (d) => (await Promise.all((await fs.readdir(d, { withFileTypes: true })).map((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])))).flat();
  for (const f of await walk(ROOT)) {
    if (!/\.(html|js|css|txt|xml|json|webmanifest|svg|gpx)$/.test(f)) continue;
    if (/larrelongdistance\.com/i.test(await fs.readFile(f, 'utf8'))) fail(`${path.relative(ROOT, f)}: contiene el dominio larrelongdistance.com`);
  }
}

/* 4: horas y cifras de la carrera iguales a hechos.json */
{
  const H = JSON.parse(await fs.readFile(path.join(path.dirname(fileURLToPath(import.meta.url)), 'data', 'hechos.json'), 'utf8'));
  const hm = (iso) => new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: 'numeric', minute: '2-digit', hour12: false }).format(new Date(iso)).replace(/^0(?=\d)/, '');
  const okTimes = new Set([hm(H.salidaInicio), hm(H.metaCierre), hm(H.corte.limite)]);
  const openTime = hm(H.inscripcionPopupDesde).replace(/^24/, '0');
  const openDate = /\b2 (de )?(enero|January)|urtarrilaren 2/i;
  const LIMIT = H.tiempoLimiteHoras;
  const raceDate = /\b(29|30) (de )?(octubre|October)|October (29|30)|\b1 (de )?noviembre|\b1 November|urriaren (29|30)|azaroaren 1|\b(viernes|sábado|lunes|Friday|Saturday|Monday|ostiral|larunbat|astelehen)/i;
  const limitWord = /l[ií]mite|limit|muga|m[aá]xim|gehieneko|tiempo|time|denbora/i;
  const textOf = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\u00a0/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');
  const sources = [...files.map((f) => [f, 'html']), [path.join(ROOT, 'llms.txt'), 'txt']];
  for (const [f, kind] of sources) {
    let raw; try { raw = await fs.readFile(f, 'utf8'); } catch { continue; }
    const rel = path.relative(ROOT, f);
    const text = kind === 'html' ? textOf(raw) : raw;
    for (const sent of text.split(/(?<=[.;!?])\s+|\n+/)) {
      if (raceDate.test(sent)) {
        for (const [, h, m] of sent.matchAll(/\b(\d{1,2}):(\d{2})\b/g)) {
          const t = `${+h}:${m}`;
          if (t === openTime && openDate.test(sent)) continue; // hora de apertura de la inscripción, no de la carrera
          if (!okTimes.has(t)) fail(`${rel}: hora «${t}» junto a una fecha de la carrera no coincide con hechos.json (${[...okTimes].join(', ')}): «${sent.trim().slice(0, 120)}»`);
        }
      }
      if (limitWord.test(sent)) {
        for (const [, n] of sent.matchAll(/\b(\d{2})(?:[ -]?(?:h\b|horas\b|hours?\b|ordu))/g)) {
          if (+n >= 30 && +n !== LIMIT) fail(`${rel}: tiempo límite «${n} h» no coincide con hechos.json (${LIMIT} h): «${sent.trim().slice(0, 120)}»`);
        }
      }
    }
    if (kind === 'html') {
      for (const [, body] of raw.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
        let d; try { d = JSON.parse(body); } catch { continue; }
        for (const n of [].concat(d['@graph'] || d)) {
          if (!/Event/.test([].concat(n['@type'] || []).join(' '))) continue;
          if (n.startDate !== H.salidaInicio || n.endDate !== H.metaCierre) fail(`${rel}: el evento de schema.org tiene ${n.startDate} → ${n.endDate} y hechos.json dice ${H.salidaInicio} → ${H.metaCierre}`);
        }
      }
    }
  }
}

console.log(`Revisadas ${files.length} páginas y ${images} imágenes en datos estructurados.`);
if (FIX) console.log(`lastmod actualizados en el sitemap: ${fixed}`);
if (errors.length) {
  console.error(`\n✗ ${errors.length} problema(s):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log('✓ Todo correcto.');
