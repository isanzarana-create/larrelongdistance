// Roadbook de Ultra Trail Larre® (/roadbook/): página propia, oscura, con su mapa en relieve y su kilómetro a kilómetro.
// Fuente: tools/roadbook/roadbook.html (el artefacto «Roadbook Larre», versión 3). Este script la adapta a la web:
// separa estilos y script en ficheros (la CSP no admite <style>, <script> ni style="" en línea), usa las fuentes
// locales en vez de Google Fonts y añade cabecera, metadatos y enlace a la web. Lo llama tools/build.mjs.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const ORIGIN = 'https://ultratraillarre.org';
export const ROADBOOK_PATH = '/roadbook/';
export const ROADBOOK = {
  title: 'Roadbook de Ultra Trail Larre® 2027: kilómetro a kilómetro',
  description: 'Roadbook interactivo de Ultra Trail Larre®: 227 km en relieve, agua, comida, refugios, giros, corte y bolsa de vida en Cabredo, y horarios de paso.'
};

export function makeRoadbook(PUB) {
  let s = readFileSync(resolve(HERE, 'roadbook/roadbook.html'), 'utf8');
  // estilos en línea → clases (la CSP de la web es style-src 'self')
  const cls = new Map();
  const klass = (decl) => { if (!cls.has(decl)) cls.set(decl, `rb${cls.size + 1}`); return cls.get(decl); };
  const SC = { A: 'var(--sA)', B: 'var(--sB)', T: 'var(--sT)', S: 'var(--sS)' };
  for (const [k, v] of Object.entries(SC)) klass(`background:${v}`);
  s = s.replace('style="background:${SC[c]}"', 'class="rbsc-${c}"');
  s = s.replace(/(<[a-z]+[^>]*?)\sclass="([^"]*)"([^>]*?)\sstyle="([^"$]*)"/g, (m, a, c, b, st) => `${a} class="${c} ${klass(st)}"${b}`);
  s = s.replace(/(<[a-z]+[^>]*?)\sstyle="([^"$]*)"([^>]*?)\sclass="([^"]*)"/g, (m, a, st, b, c) => `${a}${b} class="${c} ${klass(st)}"`);
  s = s.replace(/\sstyle="([^"$]*)"/g, (m, st) => ` class="${klass(st)}"`);
  if (/style="/.test(s)) throw new Error('roadbook: queda algún style="" en línea');
  const styles = [...s.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
  const scripts = [...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('\n;\n');
  const body = s.slice(s.indexOf('<body>') + 6, s.lastIndexOf('</body>')).replace(/<style>[\s\S]*?<\/style>/g, '').replace(/<script>[\s\S]*?<\/script>/g, '');
  const fonts = [['Inter', 400], ['Inter', 600], ['Inter', 800], ['IBM Plex Mono', 400], ['IBM Plex Mono', 500], ['IBM Plex Mono', 600]]
    .map(([f, w]) => `@font-face{font-family:"${f}";font-style:normal;font-weight:${w};font-display:swap;src:url(/fonts/${f.toLowerCase().replace(/ /g, '-')}-latin-${w}-normal.woff2) format("woff2")}`).join('\n');
  const css = `${fonts}\n${styles}\n${[...cls].map(([d, c]) => `.${c}{${d}}`).join('')}\n${Object.entries(SC).map(([k, v]) => `.rbsc-${k}{background:${v}}`).join('')}\n` +
    '.rb-bar{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:10px max(16px,4vw);border-bottom:1px solid var(--ln);font:500 14px/1.4 "IBM Plex Mono",monospace}.rb-bar a{text-decoration:none}.rb-bar a:hover{color:var(--red)}\n';
  const v = (x) => createHash('sha256').update(x).digest('hex').slice(0, 10);
  const dir = resolve(PUB, 'roadbook');
  mkdirSync(dir, { recursive: true });
  writeFileSync(resolve(dir, 'roadbook.css'), css);
  writeFileSync(resolve(dir, 'roadbook.js'), scripts);
  const url = ORIGIN + ROADBOOK_PATH;
  const ld = { '@context': 'https://schema.org', '@type': 'WebPage', name: ROADBOOK.title, description: ROADBOOK.description, url, inLanguage: 'es', about: { '@id': `${ORIGIN}/#event` }, isPartOf: { '@id': `${ORIGIN}/#website` } };
  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${ROADBOOK.title}</title><meta name="description" content="${ROADBOOK.description}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}"><link rel="alternate" hreflang="es" href="${url}"><link rel="alternate" hreflang="x-default" href="${url}"><meta name="theme-color" content="#0b0a09"><meta name="color-scheme" content="dark">
<meta property="og:type" content="website"><meta property="og:site_name" content="Ultra Trail Larre®"><meta property="og:title" content="${ROADBOOK.title}"><meta property="og:description" content="${ROADBOOK.description}"><meta property="og:url" content="${url}"><meta property="og:locale" content="es_ES"><meta property="og:image" content="${ORIGIN}/assets/og-es.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/inter-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/ibm-plex-mono-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/roadbook/roadbook.css?v=${v(css)}">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head><body>
<nav class="rb-bar" aria-label="Ultra Trail Larre®"><a href="/">← ultratraillarre.org</a><a href="/reglamento/">Reglamento</a></nav>
${body.trim()}
<script src="/roadbook/roadbook.js?v=${v(scripts)}" defer></script>
</body></html>
`;
  writeFileSync(resolve(dir, 'index.html'), html);
  return ROADBOOK_PATH;
}
