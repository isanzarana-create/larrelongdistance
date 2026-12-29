/**
 * Genera el PDF del reglamento (es/eu/en) en public/descargas/, a partir del
 * MISMO contenido que la página web (tools/i18n/*.mjs → legal.reg), para que
 * la web y el PDF nunca puedan desincronizarse.
 * Uso: node tools/make-pdfs.mjs   (necesita Playwright con Chromium; en un
 * entorno sin Chromium descargable, exporta CHROME_PATH=/ruta/a/chrome)
 *
 * Maquetación: hojas A4 a sangre, sin márgenes de impresión (@page margin:0), para que el fondo llegue al borde.
 * Por eso el reparto en páginas se hace aquí (paginar), con cabecera, pie y numeración propios.
 * Cuerpo de 10,5 pt en Inter: la mayúscula mide 2,69 mm (mínimo de 2,5 mm del art. 80.1.b TRLGDCU).
 */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { REG_VERSION } from '../netlify/functions/_lib/legal.mjs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import es from './i18n/es.mjs'; import eu from './i18n/eu.mjs'; import en from './i18n/en.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PUB = resolve(ROOT, 'public');
const H = JSON.parse(readFileSync(resolve(ROOT, 'tools/data/hechos.json'), 'utf8'));
const RUTA = JSON.parse(readFileSync(resolve(ROOT, 'tools/data/ruta.json'), 'utf8'));
const LANGS = { es, eu, en };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const fill = (s, map) => String(s).replace(/\{(\w+)\}/g, (_, k) => (k in map ? map[k] : `{${k}}`));
const LBL = {
  es: { ed: 'I Edición', dates: '29 oct – 1 nov 2027', place: 'Vitoria-Gasteiz · Álava', ver: 'Versión', index: 'Índice', art: 'Artículo', facts: ['km en lazo', 'm de desnivel +', 'tiempo límite', 'plazas'] },
  eu: { ed: 'I. Edizioa', dates: '2027ko urr. 29 – aza. 1', place: 'Vitoria-Gasteiz · Araba', ver: 'Bertsioa', index: 'Aurkibidea', art: 'Artikulua', facts: ['km begiztan', 'm desnibel +', 'denbora-muga', 'plaza'] },
  en: { ed: '1st Edition', dates: '29 Oct – 1 Nov 2027', place: 'Vitoria-Gasteiz · Álava', ver: 'Version', index: 'Contents', art: 'Article', facts: ['km loop', 'm elevation gain', 'time limit', 'places'] }
};
const font = (fam, file, w) => `@font-face{font-family:${fam};src:url(file://${PUB}/fonts/${file}.woff2);font-weight:${w}}`;
const CSS = `
${font('F', 'inter-latin-400-normal', 400)}${font('F', 'inter-latin-600-normal', 600)}${font('F', 'inter-latin-800-normal', 800)}
${font('M', 'ibm-plex-mono-latin-400-normal', 400)}${font('M', 'ibm-plex-mono-latin-500-normal', 500)}${font('M', 'ibm-plex-mono-latin-600-normal', 600)}
@page{size:210mm 297mm;margin:0}
:root{--bg:#0B0908;--ink:#F3EBDA;--ink2:#C2B7A1;--line:#3B3229;--red:#E5565F}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:var(--bg);-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:400 10.5pt/var(--lh,1.58) F,sans-serif;color:var(--ink)}
a{color:var(--ink);text-decoration:underline;text-decoration-color:var(--red);text-decoration-thickness:.6pt;text-underline-offset:2.2pt}
.page{position:relative;width:210mm;height:297mm;overflow:hidden;background:var(--bg);break-after:page}
.page:last-child{break-after:auto}
.mono{font:500 7.6pt/1.3 M,monospace;letter-spacing:.09em;text-transform:uppercase}
.head,.pie{position:absolute;left:20mm;right:20mm;display:flex;justify-content:space-between;color:var(--ink2)}
.head{top:13mm;padding-bottom:3.4mm;border-bottom:.5pt solid var(--line)}
.head b{font-weight:600;color:var(--ink)}.head span:last-child{color:var(--red)}
.pie{bottom:12mm}.pie b{font-weight:600;color:var(--ink)}
.caja{position:absolute;left:20mm;right:20mm;top:27mm;height:246mm}
/* artículo */
.art{display:grid;grid-template-columns:20mm 1fr;align-items:baseline;padding-top:9mm;margin-bottom:4mm}
.caja>.art:first-child{padding-top:0}
.art .n{font:800 21pt/1 F;letter-spacing:-.04em;color:var(--red)}
.art h2{font:800 15.5pt/1.18 F;letter-spacing:-.022em;text-wrap:balance}
/* apartados: número al margen, texto en su columna */
.ap{display:grid;grid-template-columns:20mm 1fr;margin-bottom:3.1mm}
.ap .k{font:600 8.6pt/1 M;color:var(--red);padding-top:1.55mm}
.ap h3{font:600 10.5pt/var(--lh,1.58) F;color:var(--ink)}
.ap p{color:#E4DAC6;text-wrap:pretty;overflow-wrap:break-word}
.ap strong{font-weight:600;color:var(--ink)}
.ap.it{margin-bottom:1.7mm}
.ap.it .t{display:grid;grid-template-columns:7mm 1fr}.ap.it .l{font:600 8.6pt/1 M;color:var(--ink2);padding-top:1.55mm}
.ap.sig{margin-bottom:3.1mm}
/* portada */
.por{padding:20mm}
.por .top{display:flex;justify-content:space-between;color:var(--ink2)}.por .top span:last-child{color:var(--red)}
.por .ruta{position:absolute;right:20mm;top:30mm;width:auto;height:126mm;overflow:visible}
.por .ruta path{fill:none;stroke:var(--red);stroke-width:1.1;stroke-linejoin:round}
.por .ruta circle{fill:var(--ink)}
.por .tit{position:absolute;left:20mm;right:20mm;bottom:86mm}
.por .tit p{color:var(--red);margin-bottom:5mm}
.por h1{font:800 57pt/.95 F;letter-spacing:-.052em;margin-left:-.6mm}
.por h1 sup{font-size:.34em;letter-spacing:0;vertical-align:top;position:relative;top:.42em}
.por .doc{font:400 23pt/1.1 F;letter-spacing:-.025em;color:var(--ink2);margin-top:5mm}
.por .datos{position:absolute;left:20mm;right:20mm;bottom:39mm;display:grid;grid-template-columns:repeat(4,1fr);border-top:.5pt solid var(--line);padding-top:5mm}
.por .datos b{display:block;font:800 19pt/1.1 F;letter-spacing:-.035em}.por .datos span{color:var(--ink2);display:block;margin-top:1.4mm;letter-spacing:.05em}
.por .fin{position:absolute;left:20mm;right:20mm;bottom:20mm;display:flex;justify-content:space-between;color:var(--ink2)}
/* índice */
.ind h2{font:800 34pt/1 F;letter-spacing:-.045em;margin-bottom:11mm}
.ind a{display:grid;grid-template-columns:14mm 1fr 10mm;align-items:baseline;padding:2.35mm 0;border-top:.5pt solid var(--line);text-decoration:none;font:400 10.8pt/1.35 F}
.ind a:last-child{border-bottom:.5pt solid var(--line)}
.ind .n{font:600 8.6pt/1 M;color:var(--red)}.ind .p{font:500 8.6pt/1 M;color:var(--ink2);text-align:right}
.cierre{margin-top:10mm;padding-top:5mm;border-top:.5pt solid var(--line);color:var(--ink2);display:flex;justify-content:space-between;text-transform:none;letter-spacing:.02em}
`;

// Contorno real de la ruta, el mismo de la web.
const RUTA_SVG = (() => {
  const pts = RUTA.mapa, k = Math.cos((42.7 * Math.PI) / 180);
  const xs = pts.map((p) => p[1] * k), ys = pts.map((p) => -p[0]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), sc = 400 / (Math.max(...xs) - x0);
  const P = xs.map((x, i) => [((x - x0) * sc).toFixed(1), ((ys[i] - y0) * sc).toFixed(1)]);
  return `<svg class="ruta" viewBox="0 0 400 ${Math.ceil((Math.max(...ys) - y0) * sc)}" aria-hidden="true"><path d="M${P.map((p) => p.join(' ')).join('L')}Z"/><circle cx="${P[0][0]}" cy="${P[0][1]}" r="3.4"/></svg>`;
})();

/** Un párrafo del reglamento → bloque con su número al margen («5.4. Título.»), su letra («a) …») o texto corrido. */
function bloque(html) {
  let m = html.match(/^<strong>(\d+\.\d+)\.(?: ([^<]+?))?<\/strong>\s*([\s\S]*)$/);
  if (m) return `<div class="ap"><span class="k">${m[1]}</span><div class="t">${m[2] ? `<h3>${m[2].replace(/\.$/, '')}</h3>` : ''}${m[3] ? `<p>${m[3]}</p>` : ''}</div></div>`;
  m = html.match(/^<strong>([a-z])\) ([\s\S]*)$/);
  if (m) return `<div class="ap it"><span class="k"></span><div class="t"><span class="l">${m[1]})</span><p><strong>${m[2]}</p></div></div>`;
  return `<div class="ap"><span class="k"></span><div class="t"><p>${html}</p></div></div>`;
}

function render(lang, L) {
  const l = LBL[lang];
  const linkMap = { priv: `${H.origen}${LANGS[lang].paths.priv}`, aviso: `${H.origen}${LANGS[lang].paths.aviso}` };
  const num = (n) => n.toLocaleString(lang === 'en' ? 'en-GB' : 'de-DE');
  const arts = L.sections.map(([h, ps]) => { const [, n, t] = h.match(/^(\d+)\.\s*(.*)$/); return { n: n.padStart(2, '0'), t, ps }; });
  const flujo = arts.map((a) => `<div class="art" id="art-${+a.n}" data-n="${+a.n}"><span class="n">${a.n}</span><h2>${esc(a.t)}</h2></div>${a.ps.map((p) => bloque(fill(p, linkMap))).join('')}`).join('');
  const facts = [[num(H.km)], [`+${num(H.desnivelPositivo)}`], [`${H.tiempoLimiteHoras} h`], [num(H.plazas)]];
  const web = H.origen.replace('https://', '');
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>Ultra Trail Larre® · ${esc(L.title)}</title><style>${CSS}</style><body>
<section class="page por"><div class="top mono"><span>${esc(l.ed)}</span><span>${esc(l.dates)}</span></div>${RUTA_SVG}
<div class="tit"><p class="mono">${esc(l.place)}</p><h1>Ultra Trail Larre<sup>®</sup></h1><div class="doc">${esc(L.title)}</div></div>
<div class="datos">${facts.map(([v], i) => `<div><b>${v}</b><span class="mono">${esc(l.facts[i])}</span></div>`).join('')}</div>
<div class="fin mono"><span>${esc(l.ver)} ${REG_VERSION} · ${esc(L.date)}</span><span>${web}</span></div></section>
<section class="page"><div class="caja ind"><h2>${esc(l.index)}</h2>${arts.map((a) => `<a href="#art-${+a.n}"><span class="n">${a.n}</span><span>${esc(a.t)}</span><span class="p" data-ref="${+a.n}"></span></a>`).join('')}</div></section>
<div id="flujo">${flujo}<div class="cierre mono"><span>${web}</span><a href="mailto:${H.email}">${H.email}</a><span>@${H.instagram}</span></div></div>
<template id="cab"><div class="head mono"><span><b>Ultra Trail Larre®</b> · ${esc(L.title)}</span><span class="cual"></span></div></template>
<template id="pie"><div class="pie mono"><span>${esc(l.ver)} ${REG_VERSION} · ${esc(L.date)}</span><span class="num"></span></div></template>
</body></html>`;
}

/** Reparte el flujo en hojas. Corre en el navegador. Parte los párrafos largos por líneas, con dos como mínimo a cada lado. */
function paginar(artLbl) {
  const flujo = document.getElementById('flujo'); const bloques = [...flujo.children]; const hojas = []; let caja;
  const nueva = () => { const s = document.createElement('section'); s.className = 'page'; caja = document.createElement('div'); caja.className = 'caja'; s.append(caja); document.body.insertBefore(s, flujo); hojas.push(s); };
  const fondo = () => caja.getBoundingClientRect().bottom;
  const cabe = (el) => el.getBoundingClientRect().bottom <= fondo() + 0.5;
  /** Corta el último <p> del bloque donde acaba la última línea que cabe; devuelve el bloque con el resto, o null si no se puede. */
  const partir = (b) => {
    const p = b.querySelector('p'); if (!p) return null;
    p.style.textWrap = 'wrap'; // con «pretty», las líneas se recolocarían después del corte
    const lh = parseFloat(getComputedStyle(p).lineHeight), r0 = p.getBoundingClientRect(), total = Math.round(r0.height / lh);
    let n = Math.floor((fondo() - r0.top + 0.5) / lh); n = Math.min(n, total - 2);
    if (n < 2) return null;
    const y = r0.top + n * lh, w = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); let corte = null, nodo;
    const rg = document.createRange();
    buscar: while ((nodo = w.nextNode())) {
      const re = /\S+/g; let m;
      while ((m = re.exec(nodo.data))) { const f = m.index + m[0].length; rg.setStart(nodo, f - 1); rg.setEnd(nodo, f); /* última letra: una palabra con guion puede ocupar dos líneas */ const c = rg.getBoundingClientRect(); if ((c.top + c.bottom) / 2 > y) { corte = [nodo, m.index]; break buscar; } }
    }
    if (!corte) return null;
    rg.setStart(corte[0], corte[1]); rg.setEnd(p, p.childNodes.length);
    const resto = rg.extractContents(); const c = document.createElement('div'); c.className = b.className; c.innerHTML = '<span class="k"></span><div class="t"></div>';
    if (b.classList.contains('it')) c.querySelector('.t').innerHTML = '<span class="l"></span>';
    const q = document.createElement('p'); q.append(resto); c.querySelector('.t').append(q);
    return c;
  };
  nueva();
  for (let i = 0; i < bloques.length; i++) {
    let b = bloques[i]; caja.append(b);
    if (b.classList.contains('art')) { // el título nunca se queda solo: necesita debajo al menos ~4 líneas
      if (b.getBoundingClientRect().bottom + 92 > fondo()) { b.remove(); nueva(); caja.append(b); }
      continue;
    }
    while (b && !cabe(b)) {
      const resto = partir(b);
      if (resto) { nueva(); caja.append(resto); b = resto; continue; }
      const prev = b.previousElementSibling; b.remove();
      const t = prev && prev.classList.contains('art') ? prev : null; if (t) t.remove();
      nueva(); if (t) caja.append(t); caja.append(b);
      if (cabe(b)) break;
    }
  }
  flujo.remove();
  const paginas = [...document.querySelectorAll('.page')]; let actual = 1;
  const cab = document.getElementById('cab').content, pie = document.getElementById('pie').content;
  paginas.slice(1).forEach((s, i) => {
    s.append(cab.cloneNode(true), pie.cloneNode(true));
    const arts = [...s.querySelectorAll('.art')].map((a) => +a.dataset.n);
    const primero = s.querySelector('.caja').firstElementChild;
    const desde = arts.length && primero.classList.contains('art') ? arts[0] : actual; const hasta = arts.length ? arts[arts.length - 1] : actual;
    s.querySelector('.cual').textContent = i ? `${artLbl} ${desde === hasta ? desde : `${desde}–${hasta}`}` : '';
    if (arts.length) actual = hasta;
    s.querySelector('.num').innerHTML = `<b>${String(i + 2).padStart(2, '0')}</b> / ${paginas.length}`;
    for (const a of arts) document.querySelector(`[data-ref="${a}"]`).textContent = String(i + 2).padStart(2, '0');
  });
  document.querySelectorAll('template').forEach((t) => t.remove());
  const quien = [...document.querySelectorAll('.caja')].flatMap((c) => { const f = c.getBoundingClientRect(); return [...c.querySelectorAll('*')].filter((e) => e.getBoundingClientRect().right > f.right + 1 || e.getBoundingClientRect().bottom > f.bottom + 1).map((e) => `${e.tagName}.${e.className}: ${e.textContent.slice(0, 70)}`); }).slice(0, 5);
  const mal = [...document.querySelectorAll('.caja')].filter((c) => { const f = c.getBoundingClientRect(); return c.lastElementChild.getBoundingClientRect().bottom > f.bottom + 1 || c.scrollWidth > c.clientWidth + 1; }).length;
  const u = paginas[paginas.length - 1].querySelector('.caja');
  return { paginas: paginas.length, mal, quien, llena: (u.lastElementChild.getBoundingClientRect().bottom - u.getBoundingClientRect().top) / u.clientHeight };
}

const { chromium } = createRequire(import.meta.url)('playwright');
mkdirSync(resolve(PUB, 'descargas'), { recursive: true });
const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
const p = await b.newPage({ viewport: { width: 794, height: 1123 } });
await p.emulateMedia({ media: 'print' });
for (const lang of ['es', 'eu', 'en']) {
  const L = LANGS[lang].legal.reg;
  const tmp = `/tmp/doc-reglamento-${lang}.html`;
  writeFileSync(tmp, render(lang, L));
  // Prueba interlineados casi iguales hasta que la última hoja no quede casi vacía.
  let antes, r;
  for (const lh of [1.58, 1.56, 1.54, 1.52, 1.6, 1.62, 1.5]) {
    await p.goto('file://' + tmp);
    await p.evaluate((v) => { document.documentElement.style.setProperty('--lh', v); return document.fonts.ready; }, lh);
    antes = await p.evaluate(() => document.getElementById('flujo').textContent.replace(/\s+/g, ''));
    r = await p.evaluate(paginar, LBL[lang].art);
    if (r.llena > 0.4) break;
  }
  const despues = await p.evaluate(() => [...document.querySelectorAll('.page')].slice(2).map((s) => s.querySelector('.caja').textContent).join('').replace(/\s+/g, ''));
  // Es un contrato: si el reparto en páginas perdiera una sola letra o algo se saliera de la hoja, no se genera.
  if (antes !== despues || r.mal) throw new Error(`reglamento ${lang}: el PDF no reproduce el texto completo (${antes.length}/${despues.length}, hojas desbordadas: ${r.mal}) ${r.quien.join(' | ')}`);
  const out = resolve(PUB, `descargas/ultra-trail-larre-reglamento-${lang}.pdf`);
  await p.pdf({ path: out, printBackground: true, preferCSSPageSize: true, tagged: true, outline: true });
  console.log(out.replace(ROOT + '/', ''), `${r.paginas} páginas · última al ${Math.round(r.llena * 100)} %`);
  // Copia fija de cada versión: es la que acepta cada corredor. Se rehace mientras la versión no se haya publicado; nunca se tocan las anteriores.
  copyFileSync(out, resolve(PUB, `descargas/ultra-trail-larre-reglamento-v${REG_VERSION}-${lang}.pdf`));
}
await b.close();
