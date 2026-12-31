#!/usr/bin/env node
/**
 * Generador del sitio de Ultra Trail Larre®.
 *   node tools/build.mjs
 * Lee tools/i18n/*.mjs + tools/data/*.json y escribe el HTML final en public/.
 * Sin dependencias. El HTML generado se versiona: Netlify publica public/ tal cual.
 */
import { REG_VERSION, NO_OFICIAL } from '../netlify/functions/_lib/legal.mjs';
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import es from './i18n/es.mjs';
import eu from './i18n/eu.mjs';
import en from './i18n/en.mjs';
import topicsEs from './i18n/topics-es.mjs';

// Cloudflare Web Analytics (sin cookies). Token del sitio ultratraillarre.org.
import topicsEn from './i18n/topics-en.mjs';
import topicsEu from './i18n/topics-eu.mjs';
import { buildIcs } from '../netlify/functions/_lib/ics.mjs';
import INSF from './i18n/inscripcion-form.mjs';
import SEGUROS from './i18n/seguros.mjs';
import { BOOT } from './boot.mjs';
import VOL, { SIZES } from './i18n/vol.mjs';
import PRIVACIDAD from './i18n/privacidad.mjs';
import { makeRoadbook, ROADBOOK_PATH } from './make-roadbook.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PUB = resolve(ROOT, 'public');
const H = JSON.parse(readFileSync(resolve(ROOT, 'tools/data/hechos.json'), 'utf8'));
const RUTA = JSON.parse(readFileSync(resolve(ROOT, 'tools/data/ruta.json'), 'utf8'));
const FIRMES = JSON.parse(readFileSync(resolve(ROOT, 'tools/data/firmes.json'), 'utf8'));
const DETALLE = JSON.parse(readFileSync(resolve(ROOT, 'public/assets/ruta.json'), 'utf8'));
const GAL = JSON.parse(readFileSync(resolve(ROOT, 'tools/data/galeria.json'), 'utf8'));
for (const ph of GAL.fotos.filter((x) => !x.oculta)) {
  for (const l of ['es', 'eu', 'en']) if (!ph.alt || !String(ph.alt[l] || '').trim()) throw new Error(`Galería: la foto ${ph.file} no tiene texto alternativo en «${l}». Complétalo en tools/data/galeria.json o márcala "oculta": true.`);
}
const SITE = JSON.parse(readFileSync(resolve(ROOT, 'tools/data/site.json'), 'utf8'));
const MEDIOS = JSON.parse(readFileSync(resolve(ROOT, 'tools/data/medios.json'), 'utf8')).items;
const CANAL_QR = JSON.parse(readFileSync(resolve(ROOT, 'tools/data/canal-qr.json'), 'utf8'));
const LANGS = { es, eu, en };
const ORDER = ['es', 'eu', 'en'];
// Páginas temáticas (autosuficiencia, relevos): de momento solo ES y EN; el euskera, cuando Ignacio lo revise.
// En euskera solo existe la página de inscripción: cada uso filtra por las que hay.
const TOPICS = { es: topicsEs, eu: topicsEu, en: topicsEn };
const TOPIC_KEYS = ['autosuficiencia', 'relevos', 'material', 'asistencia', 'inscripcion', 'viaje'];
const topicKeys = (l) => TOPIC_KEYS.filter((k) => TOPICS[l][k]);
const ORIGIN = H.origen;

/* Datos de licencia para TODA imagen declarada como ImageObject (logo, imagen
   social…). Search Console los pide en el informe «Metadatos de imagen» y avisa
   si falta creator o copyrightNotice. scripts/check-seo.mjs lo verifica. */
const imgLicense = (t) => ({
  creditText: 'Ultra Trail Larre®',
  creator: { '@type': 'Organization', name: 'Ultra Trail Larre®', url: `${ORIGIN}/` },
  copyrightNotice: '© Ultra Trail Larre®',
  license: `${ORIGIN}${t.paths.aviso}`,
  acquireLicensePage: `${ORIGIN}${t.paths.home}#contacto`,
});

// ───────────── utilidades ─────────────
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (html) => String(html).replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const fmt = (n, lang) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, lang === 'en' ? ',' : '.');
const fill = (s, map) => String(s).replace(/\{(\w+)\}/g, (_, k) => (k in map ? map[k] : `{${k}}`));
const hash = (file) => createHash('sha1').update(readFileSync(file)).digest('hex').slice(0, 8);
/* Regla de oro (Ignacio, 31/12/2026): desde la apertura de la inscripción con pago no hay preinscripción.
   Si se genera después de esa hora, todos los enlaces a la preinscripción llevan ya a la inscripción. */
const PRE_ENDED = Date.now() >= Date.parse(H.preinscripcionCierra);
const INS_LINK = { es: ['/inscripcion/', 'Inscripción'], eu: ['/eu/izen-ematea/', 'Izen-ematea'], en: ['/en/registration/', 'Registration'] };
const PRE_LABELS = ['Preinscripción', 'Ir a la preinscripción', 'Aurre-izen-ematea', 'Aurre-izena', 'Aurre-izena eman', 'Aurre-izen-ematera joan', 'Pre-registration', 'Go to pre-registration'];
const write = (rel, content) => {
  if (PRE_ENDED && /\.html$/.test(rel)) {
    const lang = (/<html lang="(\w+)"/.exec(content) || [])[1] || 'es';
    const [href, label] = INS_LINK[lang] || INS_LINK.es;
    content = content.replace(/<a([^>]*?) href="(?:\/eu\/|\/en\/|\/)?#preinscripcion"([^>]*)>([\s\S]*?)<\/a>/g, (m, a, b2, inner) => {
      const txt = inner.replace(/(<span class="t">)[^<]*(<\/span>)/, `$1${label}$2`);
      const out = PRE_LABELS.includes(txt.trim()) ? label : txt;
      return `<a${a} href="${href}"${b2.replace(/aria-label="[^"]*"/, `aria-label="${label}"`)}>${out}</a>`;
    });
  }
  const p = resolve(PUB, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
};
const kb = (bytes) => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1048576).toFixed(1)} MB`);
const MONTHS = {
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  eu: ['urtarrila', 'otsaila', 'martxoa', 'apirila', 'maiatza', 'ekaina', 'uztaila', 'abuztua', 'iraila', 'urria', 'azaroa', 'abendua'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
};
const longDate = (iso, lang) => {
  const [y, m, d] = iso.split('-').map(Number);
  if (lang === 'es') return `${d} de ${MONTHS.es[m - 1]} de ${y}`;
  if (lang === 'eu') return `${y}ko ${MONTHS.eu[m - 1]}ren ${d}a`;
  return `${d} ${MONTHS.en[m - 1]} ${y}`;
};

// Formas de pago del formulario: icono publicado por cada marca (public/assets/pagos/) y su nombre. El nombre es el texto accesible.
const PAGOS = ['Visa', 'Mastercard', 'American Express', 'Apple Pay', 'Google Pay', 'Bizum', 'Revolut Pay', 'Amazon Pay', 'Link'];
const PAY_LIST = `<ul class="ins-pay" aria-labelledby="insPay">${PAGOS.map((n) => `<li><img src="/assets/pagos/${n.toLowerCase().replace(/ /g, '-')}.svg" width="57" height="36" alt="" decoding="async">${n}</li>`).join('')}</ul>`;
const assetV = { css: hash(resolve(PUB, 'assets/larre.css')), js: hash(resolve(PUB, 'assets/app.js')) };

// PDF disponibles (los genera tools/make-pdfs.mjs)
const pdfPath = (kind, lang) => `/descargas/ultra-trail-larre-${kind}-${lang}.pdf`;
const pdfInfo = (kind, lang) => {
  const f = resolve(PUB, pdfPath(kind, lang).slice(1));
  if (!existsSync(f)) throw new Error(`Falta ${f}. Ejecuta: node tools/make-pdfs.mjs`);
  return { href: pdfPath(kind, lang), size: kb(statSync(f).size) };
};
const gpxFile = resolve(PUB, 'descargas/ultra-trail-larre.gpx');
const GPX = { href: '/descargas/ultra-trail-larre.gpx', size: kb(statSync(gpxFile).size) };

// ───────────── iconos (trazo, sin olas) ─────────────
const ICON = {
  canal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h3l8 4V6l-8 4H4zM8 14.5V19h2.5v-3.2M18 9.5a3.5 3.5 0 0 1 0 5"/></svg>',
  ig: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
  wa: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.4-4.3A8.5 8.5 0 1 1 20.5 11.7z"/><path d="M9.4 8.5c.2 0 .4.1.5.3l.7 1.5c.1.2 0 .4-.1.5l-.5.5c-.1.1-.1.2-.1.3.3.9 1.5 2.1 2.4 2.4.1 0 .2 0 .3-.1l.5-.5c.1-.1.3-.2.5-.1l1.5.7c.2.1.3.3.3.5 0 1-.8 1.7-1.7 1.7-2.9 0-5.9-3-5.9-5.9 0-.9.7-1.7 1.6-1.8z"/></svg>',
  map: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10.4c0 5.4-8 12.1-8 12.1s-8-6.7-8-12.1a8 8 0 0 1 16 0z"/><circle cx="12" cy="10.2" r="2.9"/></svg>',
  mail: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>',
  dl: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11"/><path d="M7 11l5 5 5-5"/><path d="M5 20h14"/></svg>',
  sun: '<svg class="i-sun" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',
  moon: '<svg class="i-moon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 14.6A8.4 8.4 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z"/></svg>',
  arrow: '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>'
};

// ───────────── mapa y perfil (SVG a partir del GPX) ─────────────
function mapSvg(t, lang) {
  const pts = RUTA.mapa;
  const lat0 = 42.7;
  const kx = Math.cos((lat0 * Math.PI) / 180);
  const lats = pts.map((p) => p[0]);
  const lons = pts.map((p) => p[1]);
  const minLat = Math.min(...lats), maxLat = Math.max(...lats), minLon = Math.min(...lons), maxLon = Math.max(...lons);
  const padL = 210, padR = 330, padY = 60, W = 900;
  const spanX = (maxLon - minLon) * kx, spanY = maxLat - minLat;
  const scale = (W - padL - padR) / spanX;
  const Hh = Math.round(spanY * scale + padY * 2);
  const X = (lon) => (lon - minLon) * kx * scale + padL;
  const Y = (lat) => (maxLat - lat) * scale + padY;
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${X(p[1]).toFixed(1)} ${Y(p[0]).toFixed(1)}`).join('');
  const place = {
    penacerrada: { lat: 42.6442584, lon: -2.7135349, side: 'l' },
    laguardia: { lat: 42.55, lon: -2.583056, side: 'l' },
    campezo: { lat: 42.669722, lon: -2.350833, side: 'r' },
    agurain: { lat: 42.8492849, lon: -2.3890554, side: 'r' }
  };
  const sx = X(RUTA.start.lon), sy = Y(RUTA.start.lat);
  const start = `<g class="m-startg"><circle class="m-pulse" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="17"/><circle class="m-start-ring" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="17"/><circle class="m-start" cx="${sx.toFixed(1)}" cy="${sy.toFixed(1)}" r="8"/><text class="m-txt m-txt-b" x="${(sx - 28).toFixed(1)}" y="${(sy + 8).toFixed(1)}" text-anchor="end">${esc(t.route.startLabel)}</text></g>`;
  const anchors = [[X(RUTA.start.lon), Y(RUTA.start.lat)], ...Object.values(place).map((o) => [X(o.lon), Y(o.lat)])];
  const kmMarks = DETALLE.p.filter((q) => q[0] > 0 && Math.abs(q[0] / 25 - Math.round(q[0] / 25)) < 1e-6 && q[0] < DETALLE.total - 5 && anchors.every((a) => Math.hypot(a[0] - X(q[2]), a[1] - Y(q[1])) > 60)).map((q) => `<g class="m-km" data-km="${q[0]}"><circle cx="${X(q[2]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="5"/><text x="${(X(q[2]) + 9).toFixed(1)}" y="${(Y(q[1]) - 8).toFixed(1)}">${Math.round(q[0])}</text></g>`).join('');
  const proj = [minLon, maxLat, kx, scale, padL, padY].map((v) => +v.toFixed(6)).join(',');
  const A = t.route.anim;
  // trazo coloreado por altitud (8 tramos de color, del más bajo al más alto del track)
  const S = DETALLE.p;
  const lo = RUTA.medido.minEle, hi = RUTA.medido.maxEle;
  const bin = (e) => Math.max(0, Math.min(7, Math.floor(((e - lo) / (hi - lo)) * 8)));
  const sp = (q) => `${X(q[2]).toFixed(1)} ${Y(q[1]).toFixed(1)}`;
  const altPaths = [];
  let cb = bin((S[0][3] + S[1][3]) / 2), cd = `M${sp(S[0])}`;
  for (let i = 1; i < S.length; i++) {
    const b = bin((S[i - 1][3] + S[i][3]) / 2);
    if (b !== cb) { altPaths.push(`<path class="a${cb}" d="${cd}"/>`); cb = b; cd = `M${sp(S[i - 1])}`; }
    cd += `L${sp(S[i])}`;
  }
  altPaths.push(`<path class="a${cb}" d="${cd}"/>`);
  const full = 'M' + S.map(sp).join('L');
  // flechas del sentido de la marcha, cada 20 km
  const dirs = S.filter((q, i) => i > 2 && i < S.length - 3 && Math.abs(q[0] / 20 - Math.round(q[0] / 20)) < 1e-6 && q[0] % 25 !== 0 && anchors.every((a) => Math.hypot(a[0] - X(q[2]), a[1] - Y(q[1])) > 45)).map((q) => {
    const i = S.indexOf(q), a = S[i - 2], b = S[i + 2];
    const ang = (Math.atan2(Y(b[1]) - Y(a[1]), X(b[2]) - X(a[2])) * 180) / Math.PI;
    return `<path class="m-dir" data-km="${q[0]}" d="M-7 -6L3 0L-7 6" transform="translate(${sp(q).replace(' ', ' ')}) rotate(${ang.toFixed(0)})"/>`;
  }).join('');
  // controles: nombre + «km · altitud» del track
  const ctrls = Object.entries(place).map(([k, p]) => {
    const x = X(p.lon), y = Y(p.lat), ps = RUTA.pasos[k];
    const name = t.route.towns[k].replace(/ \(.*\)$/, '');
    const anchor = p.side === 'l' ? 'end' : 'start';
    const tx = p.side === 'l' ? x - 20 : x + 20;
    return `<g class="m-ctrl" data-km="${ps.km}"><circle class="m-flash" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9"/><circle class="m-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9"/><text class="m-txt" x="${tx.toFixed(1)}" y="${(y + 2).toFixed(1)}" text-anchor="${anchor}">${esc(name)}</text><text class="m-sub" x="${tx.toFixed(1)}" y="${(y + 24).toFixed(1)}" text-anchor="${anchor}">km ${Math.round(ps.km)} · ${fmt(ps.ele, lang)} m</text></g>`;
  });
  // escala de 10 km y flecha del norte
  const px10 = (scale * 10) / 111.32;
  const sbx = 36, sby = Hh - 34;
  const scaleBar = `<g class="m-scale"><path d="M${sbx} ${sby - 7}V${sby}H${(sbx + px10).toFixed(1)}V${sby - 7}"/><text x="${(sbx + px10 / 2).toFixed(1)}" y="${sby - 14}" text-anchor="middle">${esc(A.scale)}</text></g>`;
  const north = `<g class="m-north" transform="translate(56 64)"><path d="M0 -26L10 8L0 2L-10 8Z"/><text x="0" y="30" text-anchor="middle">${esc(A.north)}</text></g>`;
  const defs = `<defs><pattern id="mDots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3"/></pattern><filter id="mGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter><mask id="mDraw" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${Hh}"><path class="m-mask" d="${full}"/></mask></defs>`;
  return `<svg class="map-svg" viewBox="0 0 ${W} ${Hh}" role="img" aria-labelledby="mapT" focusable="false" data-proj="${proj}">${defs}<title id="mapT">${esc(t.route.mapAlt)}</title><rect class="m-bg" width="${W}" height="${Hh}"/>${north}${scaleBar}<path class="m-ghost" d="${full}"/><g class="m-alt">${altPaths.join('')}</g><g class="m-dirs">${dirs}</g>${kmMarks}${ctrls.join('')}${start}<path class="m-trail-glow" d=""/><path class="m-trail" d=""/><circle class="m-halo" r="16" cx="0" cy="0"/><circle class="m-cur" r="12" cx="0" cy="0"/></svg>`;
}

// Cabecera del mapa: contador animado (km y desnivel) y leyenda de altitud.
function mapHud(t, lang) {
  const A = t.route.anim;
  const lo = fmt(RUTA.medido.minEle, lang), hi = fmt(RUTA.medido.maxEle, lang);
  return `<div class="map-hud"><p class="map-count" aria-hidden="true"><span class="mc-km"><b data-count-km>${H.km}</b> km</span><span class="mc-up">+<b data-count-up>${fmt(H.desnivelPositivo, lang)}</b> m <i>${esc(A.climb)}</i></span></p><div class="map-legend" role="img" aria-label="${esc(A.legendAlt)} ${lo}–${hi} m"><span class="ml-t">${esc(A.legend)}</span><span class="ml-bar"></span><span class="ml-v"><span>${lo} m</span><span>${hi} m</span></span></div><button class="map-skip btn btn-line" type="button" data-skip="${esc(A.skip)}" data-replay="${esc(A.replay)}" hidden>${esc(A.skip)}</button></div>`;
}

function profileSvg(t, lang) {
  const bars = RUTA.perfilKm;
  const W = 720, Hh = 310, pl = 64, pr = 12, pt = 34, pb = 44;
  const lo = 400, hi = 1400;
  const iw = W - pl - pr, ih = Hh - pt - pb;
  const bw = iw / bars.length;
  const Y = (v) => pt + ih - ((v - lo) / (hi - lo)) * ih;
  const grid = [600, 800, 1000, 1200, 1400].map((v) => `<line class="p-grid" x1="${pl}" x2="${W - pr}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text class="p-txt" x="${pl - 10}" y="${(Y(v) + 7).toFixed(1)}" text-anchor="end">${fmt(v, lang)}</text>`).join('');
  const abin = (v) => Math.max(0, Math.min(7, Math.floor(((v - RUTA.medido.minEle) / (RUTA.medido.maxEle - RUTA.medido.minEle)) * 8)));
  const rects = bars.map((v, i) => `<rect class="p-bar a${abin(v)}" x="${(pl + i * bw + 0.5).toFixed(2)}" y="${Y(v).toFixed(1)}" width="${Math.max(bw - 1, 0.8).toFixed(2)}" height="${(pt + ih - Y(v)).toFixed(1)}"/>`).join('');
  const ticks = [0, 50, 100, 150, 200].map((k) => `<text class="p-txt" x="${(pl + k * bw).toFixed(1)}" y="${Hh - 14}" text-anchor="middle">${k}</text>`).join('');
  const unit = `<text class="p-txt" x="${W - pr}" y="${Hh - 14}" text-anchor="end">${esc(t.route.kmAxis)}</text><text class="p-txt" x="${pl - 10}" y="14" text-anchor="end">m</text>`;
  const alt = fill(t.route.profileAlt, { min: fmt(RUTA.medido.minEle, lang), max: fmt(RUTA.medido.maxEle, lang) });
  const ctrlMarks = Object.entries(RUTA.pasos).map(([k, v]) => `<line class="p-ctrl" x1="${(pl + (v.km / 1) * bw).toFixed(1)}" x2="${(pl + v.km * bw).toFixed(1)}" y1="${pt}" y2="${pt + ih}"/>`).join('');
  return `<svg class="prof-svg" viewBox="0 0 ${W} ${Hh}" role="img" aria-labelledby="profT" focusable="false" data-prof="${pl},${pr},${pt},${pb},${W},${Hh},${bars.length},${lo},${hi}"><title id="profT">${esc(alt)}</title>${grid}${rects}${ctrlMarks}${ticks}${unit}<rect class="p-veil" x="${pl}" y="${pt - 2}" width="0" height="${ih + 4}"/><line class="p-cur" x1="0" x2="0" y1="${pt}" y2="${pt + ih}"/><circle class="p-cur-dot" r="6" cx="0" cy="0"/></svg>`;
}


function firmeBlock(t, lang, kind, title, sub) {
  const rows = FIRMES[kind];
  const names = kind === 'superficies' ? t.route.surfaces : t.route.ways;
  const total = rows.reduce((a, r) => a + r[1], 0);
  const num = (v) => (v >= 10 ? v.toFixed(1) : v >= 1 ? v.toFixed(2) : String(Math.round(v * 1000))).replace('.', lang === 'en' ? '.' : ',');
  const label = (v) => (v < 1 ? `${num(v)} m` : `${num(v)} km`);
  const pct = (v) => { const x = (v / total) * 100; return (x < 1 ? '<1' : String(Math.round(x))) + ' %'; };
  const bar = rows.map((r, i) => `<span class="fb-seg c${i}" data-w="${r[1]}" title="${esc(names[r[0]])}: ${label(r[1])}"></span>`).join('');
  const list = rows.map((r, i) => `<li><i class="fb-sw c${i}" aria-hidden="true"></i><span class="fb-n">${esc(names[r[0]])}</span><span class="fb-v">${label(r[1])} · ${pct(r[1])}</span></li>`).join('');
  return `<div class="firme"><h3>${esc(title)}</h3>${sub ? `<p class="hint">${esc(sub)}</p>` : ''}<div class="fb-bar" aria-hidden="true">${bar}</div><ul class="fb-list">${list}</ul></div>`;
}

// ───────────── piezas de página ─────────────
const sectionHtml = (id, n, h2, inner, cls = '', back = '') =>
  `<section class="sec ${cls}" id="${id}" aria-labelledby="${id}-t"><div class="wrap"><header class="sec-head"><button class="back-to-menu" type="button" data-back hidden>${ICON.arrow}<span>${esc(back)}</span></button><h2 id="${id}-t"><span class="sec-num" aria-hidden="true">${String(n).padStart(2, '0')}</span>${esc(h2)}</h2></header><div class="sec-body">${inner}</div></div></section>`;

function head(t, o) {
  const alt = o.alternates;
  const links = ORDER.filter((l) => alt[l]).map((l) => `<link rel="alternate" hreflang="${l}" href="${ORIGIN}${alt[l]}">`).join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${ORIGIN}${alt.en}">`;
  const ogV = o.og ? `?v=${hash(resolve(PUB, o.og.slice(1)))}` : '';
  const og = o.og ? `<meta property="og:image" content="${ORIGIN}${o.og}${ogV}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(t.meta.ogAlt)}"><meta name="twitter:image" content="${ORIGIN}${o.og}${ogV}"><meta name="twitter:image:alt" content="${esc(t.meta.ogAlt)}">` : '';
  const others = ORDER.filter((l) => l !== t.lang).map((l) => `<meta property="og:locale:alternate" content="${LANGS[l].locale}">`).join('');
  return `<!doctype html>
<html lang="${t.lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="larre-pre-cierra" content="${H.preinscripcionCierra}">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.description)}">
<meta name="robots" content="${o.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}">
<link rel="canonical" href="${ORIGIN}${o.path}">
${links}
<meta name="theme-color" content="#0B0908">
<meta name="color-scheme" content="dark light">
<meta property="og:type" content="website"><meta property="og:site_name" content="Ultra Trail Larre®"><meta property="og:title" content="${esc(o.title)}"><meta property="og:description" content="${esc(o.description)}"><meta property="og:url" content="${ORIGIN}${o.path}"><meta property="og:locale" content="${t.locale}">${others}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(o.title)}"><meta name="twitter:description" content="${esc(o.description)}">
${og}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">
${SITE.googleVerification ? `<meta name="google-site-verification" content="${esc(SITE.googleVerification)}">` : ''}${SITE.bingVerification ? `<meta name="msvalidate.01" content="${esc(SITE.bingVerification)}">` : ''}
<link rel="preload" href="/fonts/inter-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/ibm-plex-mono-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/larre.css?v=${assetV.css}">
<script>${BOOT}</script>
${o.jsonld ? `<script type="application/ld+json">${JSON.stringify(o.jsonld)}</script>` : ''}
</head>`;
}

const socials = (t, cls) => `<ul class="icons ${cls}" aria-label="${esc(t.aria.social)}">
<li><a href="${H.instagramUrl}" target="_blank" rel="noopener" aria-label="${esc(t.aria.ig)} (${esc(t.ui.new)})">${ICON.ig}</a></li>
<li><a href="https://wa.me/${H.whatsapp}?text=${encodeURIComponent(t.contact.waMsg)}" target="_blank" rel="noopener" aria-label="${esc(t.aria.wa)} (${esc(t.ui.new)})">${ICON.wa}</a></li>
<li><a href="${H.mapsSalida}" target="_blank" rel="noopener" aria-label="${esc(t.aria.map)} (${esc(t.ui.new)})">${ICON.map}</a></li>
</ul>`;

function header(t, o) {
  const langs = ORDER.map((l) => {
    const cur = l === t.lang;
    return `<a href="${o.alternates[l] || LANGS[l].paths.home}" hreflang="${l}" lang="${l}"${cur ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`;
  }).join('<span aria-hidden="true">/</span>');
  const home = t.paths.home;
  const items = t.nav.map(([id, label], i) => `<li><a href="${o.isHome ? '' : home}#${id}"><span class="n">${String(i).padStart(2, '0')}</span><span class="t">${esc(label)}</span></a></li>`).join('');
  const coords = `${H.salida.lat.toFixed(4)}° N · ${Math.abs(H.salida.lon).toFixed(4)}° ${t.lang === 'en' ? 'W' : t.lang === 'eu' ? 'M' : 'O'}`;
  return `<a class="skip" href="#main">${esc(t.ui.skip)}</a>
<header class="top" id="top-bar"><div class="wrap top-in">
<a class="logo" href="${home}" aria-label="${esc(t.ui.home)}">ULTRA<span class="knot" aria-hidden="true">·</span>TRAIL<span class="knot" aria-hidden="true">·</span>LARRE<span class="reg">®</span></a>
<span class="coords" aria-hidden="true">${coords}</span>
<div class="top-r">
${socials(t, 'icons-top')}
<nav class="lang" aria-label="${esc(t.ui.langNav)}">${langs}</nav>
<button class="theme-btn" id="themeBtn" type="button" aria-pressed="false" aria-label="${esc(t.ui.themeLight)}" title="${esc(t.ui.themeLight)}" data-light="${esc(t.ui.themeLight)}" data-dark="${esc(t.ui.themeDark)}">${ICON.sun}${ICON.moon}</button>
<button class="menu-btn" id="menuBtn" type="button" aria-expanded="false" aria-controls="menuPanel" aria-label="${esc(t.ui.menuOpen)}" data-open="${esc(t.ui.menuOpen)}" data-close="${esc(t.ui.menuClose)}"><span class="bars" aria-hidden="true"><i></i><i></i></span><span class="menu-lbl">${esc(t.ui.menu)}</span></button>
</div></div>
<nav class="menu" id="menuPanel" aria-label="${esc(t.ui.index)}"><ol>${items}</ol><ul class="menu-legal"><li><a href="${t.paths.reg}">${esc(t.ui.rules)}</a></li><li><a href="${VOL[t.lang].path}">${esc(VOL[t.lang].nav)}</a></li><li><a href="${t.paths.aviso}">${esc(t.ui.legal)}</a></li><li><a href="${t.paths.priv}">${esc(t.ui.privacy)}</a></li></ul></nav>
</header>`;
}

function footer(t, isHome = false) {
  const c = H;
  const home = isHome ? '' : t.paths.home;
  return `<footer class="foot"><div class="wrap foot-in">
<div class="foot-l"><p>© 2026 Ultra Trail Larre® · ultratraillarre.org</p><p>${esc(NO_OFICIAL[t.lang])}</p>
<nav class="foot-r" aria-label="Legal"><a href="${t.routePage.path}">${esc(t.routePage.eyebrow)}</a><a href="${t.paths.reg}">${esc(t.ui.rules)}</a>${TOPICS[t.lang] ? topicKeys(t.lang).map((k) => `<a href="${TOPICS[t.lang][k].path}">${esc(TOPICS[t.lang][k].eyebrow)}</a>`).join('') : ''}<a href="${home}#medios">${esc(t.media.h2)}</a><a href="${home}#canal">${esc(t.canal.h2)}</a><a href="${VOL[t.lang].path}">${esc(VOL[t.lang].nav)}</a><a href="${t.paths.aviso}">${esc(t.ui.legal)}</a><a href="${t.paths.priv}">${esc(t.ui.privacy)}</a></nav></div>
${socials(t, 'icons-foot')}
</div>
<div class="float-cta"><a class="pill" href="${home}#preinscripcion">${esc(t.ui.ctaPre)}</a><a class="pill" href="https://wa.me/${c.whatsapp}?text=${encodeURIComponent(t.contact.waMsg)}" target="_blank" rel="noopener">${ICON.wa}<span>${esc(t.ui.ctaWa)}</span><span class="sr"> (${esc(t.ui.new)})</span></a><a class="pill" href="${home}#canal" aria-label="${esc(t.canal.h2)}">${ICON.canal}<span>${esc(t.canal.pill)}</span></a></div>
</footer>`;
}

// ───────────── galería ─────────────
function gallery(t) {
  const lang = t.lang;
  const photos = GAL.fotos.filter((p) => !p.oculta);
  const total = photos.length;
  const items = photos.map((p, i) => {
    const alt = p.alt[lang];
    const base = `/fotos/${p.file}`;
    return `<li class="g-item"><a class="g-link" href="${esc(p.permalink || H.instagramUrl)}" data-i="${i}" data-full="${base}.webp" data-avif="${base}.avif" data-alt="${esc(alt)}" aria-label="${esc(fill(t.ig.open, { n: i + 1, total }))}"><picture><source type="image/avif" srcset="${base}-400.avif 400w, ${base}.avif 900w" sizes="(min-width:1100px) 280px, (min-width:700px) 30vw, 46vw"><img src="${base}-400.webp" srcset="${base}-400.webp 400w, ${base}.webp 900w" sizes="(min-width:1100px) 280px, (min-width:700px) 30vw, 46vw" width="900" height="900" loading="lazy" decoding="async" alt="${esc(alt)}"></picture></a></li>`;
  }).join('');
  return `<ul class="gallery" aria-label="${esc(t.ig.gallery)}">${items}</ul>
<p class="sec-cta"><a class="btn btn-line" href="${H.instagramUrl}" target="_blank" rel="noopener">${ICON.ig}<span>${esc(t.ig.lead.match(/@\w+/)?.[0] || '@ultratraillarre')}</span><span class="sr"> (${esc(t.ui.new)})</span></a></p>
<dialog class="lb" id="lightbox" aria-label="${esc(t.ig.dialog)}">
<div class="lb-in"><button class="lb-x" type="button" data-lb="close" aria-label="${esc(t.ui.close)}">×</button>
<button class="lb-nav lb-prev" type="button" data-lb="prev" aria-label="${esc(t.ui.prev)}">‹</button>
<figure class="lb-fig"><img id="lbImg" alt="" width="900" height="900"><figcaption><p id="lbCap"></p><p class="lb-meta"><span id="lbCount" data-tpl="${esc(t.ig.counter)}"></span> · <a id="lbLink" href="${H.instagramUrl}" target="_blank" rel="noopener">${esc(t.ui.viewPost)}</a></p></figcaption></figure>
<button class="lb-nav lb-next" type="button" data-lb="next" aria-label="${esc(t.ui.next)}">›</button></div>
</dialog>`;
}

// ───────────── formularios ─────────────
const hiddenFields = (formName, t) => `<input type="hidden" name="form-name" value="${formName}"><input type="hidden" name="idioma" value="${t.lang}"><input type="hidden" name="t" value=""><p class="hp" aria-hidden="true"><label>No rellenar<input type="text" name="bot-field" tabindex="-1" autocomplete="off"></label></p>`;

// Información básica de protección de datos junto al botón de envío (art. 13 RGPD y art. 11 LOPDGDD).
function capa(t, form, pie = false) {
  const C = PRIVACIDAD[t.lang].capa, F = C[form];
  const fila = (k, html) => `<div><dt>${esc(C.k[k])}</dt><dd>${html}</dd></div>`;
  return `<section class="rgpd${pie ? ' rgpd-pie' : ''}" aria-label="${esc(C.h)}"><p class="rgpd-h">${esc(C.h)}</p><dl>${fila('resp', esc(C.resp))}${fila('fin', esc(F.fin))}${fila('base', esc(F.base))}${fila('dest', esc(F.dest))}${fila('der', esc(C.der))}${fila('ley', esc(C.ley))}${fila('mas', fill(C.mas, { priv: t.paths.priv }))}</dl></section>`;
}

function preForm(t) {
  const f = t.pre.form;
  const sexo = f.sexoOpts.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('');
  const req = `<span class="req" aria-hidden="true">*</span>`;
  return `<form class="form" id="preForm" method="post" action="/api/preinscripcion" novalidate hidden>
${hiddenFields('larre-preinscripcion', t)}
<div class="f-grid">
<fieldset class="f f-wide f-radio"><legend>${esc(f.modalidad)} ${req}</legend>${f.modalidadOpts.map(([v, l], i) => `<label class="radio"><input type="radio" name="modalidad" value="${v}"${i ? '' : ' required'}> <span>${esc(l)}</span></label>`).join('')}</fieldset>
<div class="f f-wide" id="p-team-wrap" hidden><label for="p-team">${esc(f.equipo)} ${req}</label><input id="p-team" name="equipo" type="text" maxlength="80" aria-describedby="p-team-h"><p class="hint" id="p-team-h">${esc(f.equipoHint)}</p></div>
<div class="f"><label for="p-nombre">${esc(f.nombre)} ${req}</label><input id="p-nombre" name="nombre" type="text" autocomplete="given-name" required maxlength="80"></div>
<div class="f"><label for="p-apellidos">${esc(f.apellidos)} ${req}</label><input id="p-apellidos" name="apellidos" type="text" autocomplete="family-name" required maxlength="120"></div>
<div class="f"><label for="p-edad">${esc(f.edad)} ${req}</label><input id="p-edad" name="edad" type="number" inputmode="numeric" min="18" max="65" required></div>
<div class="f"><label for="p-sexo">${esc(f.sexo)} ${req}</label><select id="p-sexo" name="sexo" required><option value="">${esc(f.sexoPh)}</option>${sexo}</select></div>
<div class="f f-wide"><label for="p-email">${esc(f.email)} ${req}</label><input id="p-email" name="email" type="email" autocomplete="email" required maxlength="160"></div>
<div class="f f-wide"><label for="p-tel">${esc(f.telefono)} ${req}</label><input id="p-tel" name="telefono" type="tel" inputmode="tel" autocomplete="tel" required maxlength="30" aria-describedby="p-tel-h"><p class="hint" id="p-tel-h">${esc(f.telefonoHint)}</p></div>
<div class="f f-wide"><label for="p-ref">${esc(f.referencias)}</label><textarea id="p-ref" name="referencias" rows="3" maxlength="1200" aria-describedby="p-ref-h"></textarea><p class="hint" id="p-ref-h">${esc(f.referenciasHint)}</p></div>
<fieldset class="f f-wide f-radio"><legend>${esc(f.federado)} ${req}</legend><label class="radio"><input type="radio" name="federado" value="si" required> <span>${esc(f.si)}</span></label><label class="radio"><input type="radio" name="federado" value="no"> <span>${esc(f.no)}</span></label></fieldset>
<div class="f f-wide" id="p-fed-wrap" hidden><label for="p-fed">${esc(f.federacion)} ${req}</label><input id="p-fed" name="federacion" type="text" maxlength="120"></div>
<div class="f f-wide"><label for="p-desc">${esc(f.descripcion)}</label><textarea id="p-desc" name="descripcion" rows="5" maxlength="1000" aria-describedby="p-desc-h p-desc-c"></textarea><p class="hint" id="p-desc-h">${esc(f.descripcionHint)}</p><p class="hint count" id="p-desc-c" data-tpl="${esc(f.count)}" data-max="1000" aria-live="off"></p></div>
<div class="f f-wide"><label for="p-obs">${esc(f.observaciones)}</label><textarea id="p-obs" name="observaciones" rows="3" maxlength="1000" aria-describedby="p-obs-h"></textarea><p class="hint" id="p-obs-h">${esc(f.observacionesHint)}</p></div>
</div>
<div class="f f-check"><label class="check"><input type="checkbox" id="p-wa" name="whatsapp" value="si"><span>${esc(f.whatsapp)}</span></label></div>
<div class="f f-check"><label class="check"><input type="checkbox" id="p-merch" name="merch" value="si"><span>${esc(f.merch)}</span></label></div>
${capa(t, 'pre')}
<div class="f f-check"><label class="check"><input type="checkbox" name="consentimiento" value="si" required><span>${fill(f.consent, { priv: t.paths.priv })} ${req}</span></label></div>
<div class="f-err" id="preErr" role="alert" tabindex="-1" hidden></div>
<div class="f-act"><button class="btn btn-main" type="submit" data-sending="${esc(f.sending)}"><span class="lbl">${esc(f.submit)}</span></button><p class="hint">* ${esc(f.required)}</p></div>
</form>`;
}

function partnerForm(t) {
  const f = t.partners.form;
  const tipo = f.tipoOpts.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('');
  const req = `<span class="req" aria-hidden="true">*</span>`;
  return `<form class="form" id="colForm" method="post" action="/api/colabora" novalidate>
${hiddenFields('larre-colabora', t)}
<div class="f-grid">
<div class="f"><label for="c-empresa">${esc(f.empresa)} ${req}</label><input id="c-empresa" name="empresa" type="text" autocomplete="organization" required maxlength="140"></div>
<div class="f"><label for="c-persona">${esc(f.persona)} ${req}</label><input id="c-persona" name="persona" type="text" autocomplete="name" required maxlength="120"></div>
<div class="f"><label for="c-cargo">${esc(f.cargo)} ${req}</label><input id="c-cargo" name="cargo" type="text" autocomplete="organization-title" required maxlength="120"></div>
<div class="f"><label for="c-email">${esc(f.email)} ${req}</label><input id="c-email" name="email" type="email" autocomplete="email" required maxlength="160"></div>
<div class="f f-wide"><label for="c-tipo">${esc(f.tipo)} ${req}</label><select id="c-tipo" name="tipo" required><option value="">${esc(f.tipoPh)}</option>${tipo}</select></div>
<div class="f f-wide"><label for="c-msg">${esc(f.mensaje)} ${req}</label><textarea id="c-msg" name="mensaje" rows="5" required minlength="20" maxlength="2000" aria-describedby="c-msg-h"></textarea><p class="hint" id="c-msg-h">${esc(f.mensajeHint)}</p></div>
</div>
${capa(t, 'col')}
<div class="f f-check"><label class="check"><input type="checkbox" name="consentimiento" value="si" required><span>${fill(f.consent, { priv: t.paths.priv })} ${req}</span></label></div>
<div class="f-err" id="colErr" role="alert" tabindex="-1" hidden></div>
<div class="f-act"><button class="btn btn-main" type="submit" data-sending="${esc(f.sending)}"><span class="lbl">${esc(f.submit)}</span></button><p class="hint">* ${esc(t.pre.form.required)}</p></div>
</form>`;
}

// formularios estáticos ocultos, para que Netlify Forms los detecte (copia de seguridad)
const netlifyForms = () => `<div hidden aria-hidden="true">
<form name="larre-preinscripcion" data-netlify="true" netlify-honeypot="bot-field"><input name="form-name"><input name="idioma"><input name="codigo"><input name="modalidad"><input name="equipo"><input name="nombre"><input name="apellidos"><input name="edad"><input name="sexo"><input name="email"><input name="referencias"><input name="federado"><input name="federacion"><input name="descripcion"><input name="observaciones"><input name="whatsapp"><input name="telefono"><input name="merch"><input name="merchCodigo"><input name="consentimiento"><input name="enviado"><input name="bot-field"></form>
<form name="larre-colabora" data-netlify="true" netlify-honeypot="bot-field"><input name="form-name"><input name="idioma"><input name="empresa"><input name="persona"><input name="cargo"><input name="email"><input name="tipo"><input name="mensaje"><input name="consentimiento"><input name="enviado"><input name="bot-field"></form>
</div>`;

// Cuerpo de la ruta (mapa, perfil, controles y firmes): lo comparten la sección de la home y la página /ruta/.
function routeBody(t, lang, withLead) {
  const towns = Object.entries(RUTA.pasos).sort((a, b) => a[1].km - b[1].km);
  const R = t.route;
  return `${withLead ? `<p class="lead">${esc(R.lead)}</p>
<dl class="figs">${R.figs.map(([l, v]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
<div class="route-live" data-route data-src="/assets/ruta.json" data-lang="${lang}">
<figure class="map"><figcaption class="cap">${esc(R.mapTitle)}</figcaption>${mapHud(t, lang)}${mapSvg(t, lang)}</figure>
<p class="readout" data-readout aria-live="off"><span><b>${esc(R.rKm)}</b> <i data-r="km">—</i></span><span><b>${esc(R.rEle)}</b> <i data-r="ele">—</i></span><span><b>${esc(R.rSlope)}</b> <i data-r="slope">—</i></span></p>
<figure class="prof"><figcaption class="cap">${esc(R.profileTitle)}</figcaption><div class="prof-wrap" data-prof-wrap tabindex="0" role="slider" aria-label="${esc(R.sliderLabel)}" aria-valuemin="0" aria-valuemax="${Math.round(RUTA.medido.km)}" aria-valuenow="0">${profileSvg(t, lang)}</div><p class="hint">${esc(fill(R.profileSub, { min: fmt(RUTA.medido.minEle, lang), max: fmt(RUTA.medido.maxEle, lang) }))} ${esc(R.interactHint)}</p></figure>
</div>
<div class="ctrl"><h3>${esc(R.ctrlTitle)}</h3>
<table><thead><tr><th scope="col">${esc(R.ctrlHead[0])}</th><th scope="col" class="num">${esc(R.ctrlHead[1])}</th></tr></thead><tbody>${towns.map(([k, v]) => `<tr><th scope="row" data-km="${v.km}">${esc(R.towns[k])}</th><td class="num">≈ ${Math.round(v.km)}</td></tr>`).join('')}</tbody></table>
<p class="hint">${esc(R.ctrlNote)}</p></div>
<div class="firmes">${firmeBlock(t, lang, 'superficies', R.surfTitle, R.surfSub)}${firmeBlock(t, lang, 'caminos', R.wayTitle, '')}</div>
<p class="sec-cta"><a class="btn btn-main" href="${GPX.href}" download>${ICON.dl}<span>${esc(R.gpx)}</span></a>${withLead ? `<a class="link-arrow" href="${t.routePage.path}">${esc(t.routePage.more)} ${ICON.arrow}</a>` : ''}<a class="link-arrow" href="${H.mapsSalida}" target="_blank" rel="noopener">${esc(R.mapsStart)} ${ICON.arrow}<span class="sr"> (${esc(t.ui.new)})</span></a></p>`;
}

// ───────────── popup de lanzamiento (aviso de preinscripción) ─────────────
function launchPopup(t) {
  const P = t.popup;
  return `<dialog class="launch" id="launchPopup" aria-labelledby="launchTitle">
<div class="launch-in">
<button class="lb-x launch-x" type="button" data-launch="close" aria-label="${esc(P.close)}">×</button>
<p class="launch-eyebrow" id="launchEyebrow">${esc(P.eyebrow)}</p>
<h2 class="launch-title" id="launchTitle">${esc(P.title)}</h2>
<p class="launch-body" id="launchBody">${esc(P.body)}</p>
<p class="countdown launch-countdown" id="launchCountdown" aria-live="polite"><span class="countdown-label">${esc(P.countdownLabel)}</span> <strong id="launchCountdownVal"></strong></p>
<a class="btn btn-main launch-cta" id="launchCta" href="#preinscripcion" data-launch="close">${esc(P.cta)}</a>
</div>
</dialog>`;
}

// ───────────── canal de WhatsApp: aviso animado (solo CSS) + botón + QR ─────────────
function canalBody(t) {
  const C = t.canal, M = C.mock;
  if (CANAL_QR.url !== H.canalWhatsapp) throw new Error('canal-qr.json no corresponde a canalWhatsapp: regenera el QR');
  return `<div class="canal"><div class="canal-txt"><p class="lead">${esc(C.lead)}</p>
<ul class="points">${C.points.map((p) => `<li>${p}</li>`).join('')}</ul>
<p class="sec-cta"><a class="btn btn-main" href="${H.canalWhatsapp}" target="_blank" rel="noopener">${ICON.wa}<span>${esc(C.cta)}</span><span class="sr"> (${esc(t.ui.new)})</span></a></p>
<div class="canal-qr"><svg viewBox="0 0 ${CANAL_QR.size} ${CANAL_QR.size}" role="img" aria-label="${esc(C.qrAlt)}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${CANAL_QR.path}" fill="#0B0908"/></svg><p>${esc(C.qr)}</p></div>
<p class="hint">${esc(C.note)}</p></div>
<figure class="cm"><figcaption class="sr">${esc(M.alt)}</figcaption><div class="cm-in" aria-hidden="true">
<div class="cm-top"><img src="/icon-192.png" width="40" height="40" alt="" loading="lazy" decoding="async"><p><b>Ultra Trail Larre®</b><span>${esc(M.sub)}</span></p><i class="cm-bell">${ICON.canal}</i></div>
<div class="cm-list">${M.msgs.map(([h, x], i) => `<div class="cm-msg m${i}"><span class="cm-dots"><i></i><i></i><i></i></span><p><b>${esc(h)}</b>${esc(x)}</p></div>`).join('')}</div>
</div></figure></div>`;
}

// ───────────── página principal ─────────────
function homePage(t) {
  const lang = t.lang;
  const sec = (id, n, h2, inner, cls = '') => sectionHtml(id, n, h2, inner, cls, t.ui.backMenu);
  const alternates = { es: '/', eu: '/eu/', en: '/en/' };
  const reg = pdfInfo('reglamento', lang);
  const links = { reglamento: t.paths.reg, reglamentoPdf: reg.href };
  const ver = longDate(H.docsVersion, lang);
  const verGpx = longDate(H.gpxVersion, lang);

  const giantWord = 'ULTRA TRAIL LARRE<span class="reg">®</span>';
  const hero = `<section class="hero" aria-labelledby="h1"><div class="wrap hero-top"><div class="hero-claim"><p class="hero-tagline"><strong>${esc(t.hero.eyebrow)}</strong></p><p class="hero-tagline">${esc(t.hero.claim)}</p><p class="hero-tagline hero-tagline-modes">${esc(t.hero.modes)}</p><a class="hero-arrow" href="#${t.nav[0][0]}" aria-label="${esc(t.nav[0][1])}">${ICON.arrow}</a></div></div>
<div class="hero-marquee"><div class="hero-marquee-track"><h1 id="h1" class="hero-giant"><span>${giantWord}</span></h1><span class="hero-giant" aria-hidden="true"><span>${giantWord}</span></span></div></div></section>`;

  const race = sec('la-carrera', 1, t.race.h2, `<p class="lead">${esc(t.race.lead)}</p>
<p class="hint">${esc(NO_OFICIAL[lang])}</p>
<p class="race-jump"><a class="link-arrow" href="#ruta">${esc(t.hero.cta2)} ${ICON.arrow}</a></p>
<div class="blocks">${t.race.blocks.map(([h, p]) => `<article class="block"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>
<aside class="callout"><h3>${esc(t.race.forYouH)}</h3><p>${esc(t.race.forYou)}</p></aside>
<div class="race-route" id="ruta"><h2>${esc(t.route.h2)}</h2>
${routeBody(t, lang, true)}</div>${TOPICS[lang] ? `<p class="hint">${esc(TOPICS[lang].homeLinks)} ${topicKeys(lang).map((k) => `<a href="${TOPICS[lang][k].path}">${esc(TOPICS[lang][k].eyebrow)}</a>`).join(' · ')}</p>` : ''}`);

  const zero = sec('codigo-cero', 2, t.zero.h2, `<p class="lead">${esc(t.zero.lead)}</p>
<div class="blocks blocks-3">${t.zero.blocks.map(([h, p]) => `<article class="block"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>
<p class="hint">${fill(t.zero.note, links)}</p>`);

  const ig = sec('instagram', 5, t.ig.h2, `<p class="lead">${esc(t.ig.lead)}</p>${gallery(t)}`);

  const pre = sec('preinscripcion', 0, t.pre.h2, `<p class="lead">${esc(t.pre.lead)}</p>
<ul class="points">${t.pre.points.map((p) => `<li>${p}</li>`).join('')}</ul>
<div class="pre-box" id="preBox">
<div class="notice notice-ok" id="preEnded" role="status"${PRE_ENDED ? '' : ' hidden'}><h3>${esc(t.pre.endedTitle)}</h3><p>${esc(t.pre.endedText)}</p><p><a class="btn btn-main" href="${t.popupInscripcion.href}">${esc(t.pre.endedCta)}</a></p></div>
<div class="notice" id="preClosed" role="status" hidden><h3>${esc(t.pre.closedTitle)}</h3><p>${esc(t.pre.closedText)}</p><p class="countdown" id="preCountdown" aria-live="polite" hidden><span class="countdown-label">${esc(t.pre.countdownLabel)}</span> <strong id="preCountdownVal"></strong></p></div>
<div class="notice notice-warn" id="preUnavailable" role="status" hidden><p>${esc(fill(t.pre.unavailable, { email: H.email }))}</p></div>
${preForm(t)}
<noscript><p class="notice notice-warn">${esc(t.pre.noscript.replace('{email}', H.email))}</p></noscript>
<div class="notice notice-ok" id="preOk" role="status" tabindex="-1" hidden></div>
</div>`, 'sec-pre');

  const dl = sec('descargas', 3, t.dl.h2, `<p class="lead">${esc(t.dl.lead)}</p>
<ul class="dl">
${[['gpx', GPX, t.dl.items.gpx, false]].map(([k, f, [title, desc], isPdf]) => `<li><a class="btn btn-main" href="${f.href}" download>${ICON.dl}<span>${esc(title)}</span></a><p>${esc(desc)}</p><p class="meta">${isPdf ? t.dl.pdf : 'GPX'} · ${f.size} · ${esc(t.dl.version)} ${esc(isPdf ? ver : verGpx)}</p></li>`).join('')}
<li><a class="btn btn-line" href="${ROADBOOK_PATH}"${t.lang === 'es' ? '' : ' hreflang="es"'}>${ICON.arrow}<span>${esc(t.dl.items.roadbook[0])}</span></a><p>${esc(t.dl.items.roadbook[1])}</p><p class="meta">${esc(t.dl.items.roadbook[2])}</p></li>
</ul>`);

  const faq = sec('faq', 6, t.faq.h2, `<p class="lead">${esc(t.faq.lead)}</p>
<div class="faq">${t.faq.items.map(([q, a]) => `<details><summary><span>${esc(q)}</span><i aria-hidden="true"></i></summary><div class="ans"><p>${fill(a, links)}</p></div></details>`).join('')}</div>`);

  const partners = sec('colabora', 4, t.partners.h2, `<p class="lead">${esc(t.partners.lead)}</p>
<div class="blocks blocks-4">${t.partners.types.map(([h, p]) => `<article class="block"><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join('')}</div>
<p class="sec-cta">${(t.lang === 'en' ? ['en', 'es'] : ['es', 'en']).map((l, i) => `<a class="btn ${i ? 'btn-line' : 'btn-main'}" href="/descargas/ultra-trail-larre-dossier-patrocinio-${l}.pdf" hreflang="${l}" download>${ICON.dl}<span>${esc(t.partners.dossier[i])}</span></a>`).join('')}</p>
<div class="col-form">${partnerForm(t)}<div class="notice notice-ok" id="colOk" role="status" tabindex="-1" hidden></div></div>`);

  const contact = sec('contacto', 7, t.contact.h2, `<p class="lead">${esc(t.contact.lead)}</p>
<ul class="contact">
<li><span class="k">${ICON.mail}${esc(t.contact.labels.email)}</span><a href="mailto:${H.email}">${H.email}</a></li>
<li><span class="k">${ICON.ig}${esc(t.contact.labels.ig)}</span><a href="${H.instagramUrl}" target="_blank" rel="noopener">@${H.instagram}<span class="sr"> (${esc(t.ui.new)})</span></a></li>
<li><span class="k">${ICON.wa}${esc(t.contact.labels.wa)}</span><a href="https://wa.me/${H.whatsapp}?text=${encodeURIComponent(t.contact.waMsg)}" target="_blank" rel="noopener">${esc(t.contact.waText)}<span class="sr"> (${esc(t.ui.new)})</span></a></li>
<li><span class="k">${ICON.canal}${esc(t.canal.h2)}</span><a href="${H.canalWhatsapp}" target="_blank" rel="noopener">${esc(t.canal.cta)}<span class="sr"> (${esc(t.ui.new)})</span></a></li>
<li><span class="k">${ICON.map}${esc(t.contact.labels.map)}</span><a href="${H.mapsSalida}" target="_blank" rel="noopener">${esc(t.contact.mapText)}<span class="sr"> (${esc(t.ui.new)})</span></a></li>
</ul><p class="vol-link"><a class="link-arrow" href="${VOL[lang].path}">${esc(VOL[lang].contactLink)} ${ICON.arrow}</a></p><p class="org">${t.contact.org}</p>`);

  const media = sec('medios', 8, t.media.h2, `<ul class="press">${MEDIOS.map((m) => {
    const when = m.tipo === 'PodcastEpisode' ? `${fill(t.media.podcast, { medio: m.medio, n: m.episodio })} · ${longDate(m.fecha, lang)}` : longDate(m.fecha, lang);
    const note = t.media.inLang[m.idioma] ? ` · ${t.media.inLang[m.idioma]}` : '';
    const ext = `<span class="sr"> (${esc(t.ui.new)})</span>`;
    const links = m.enlaces ? m.enlaces.map(([n, u]) => [`${n}: ${m.medio} #${m.episodio}`, u]) : [[t.media.leer[m.tipo].replace('{m}', m.medio), m.url]];
    const more = `<p class="press-links">${links.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)} ${ICON.arrow}${ext}</a>`).join('')}</p>`;
    return `<li class="press-i"><p class="press-k"><span>${esc(t.media.tipo[m.tipo])}</span></p><div><p class="press-m">${esc(m.medio)}</p><h3 class="press-t"><a href="${esc(m.url)}" target="_blank" rel="noopener" lang="${m.idioma}">${esc(m.titulo)}${ext}</a></h3><p class="press-d">${esc(when + note)}</p>${more}</div></li>`;
  }).join('')}</ul>`);


  const canal = sec('canal', 9, t.canal.h2, canalBody(t));

  const i18n = {
    lang,
    email: H.email,
    canal: { url: H.canalWhatsapp, text: t.canal.okText, cta: t.canal.cta, aviso: t.ui.new },
    opens: H.preinscripcionAbre,
    preCloses: H.preinscripcionCierra,
    /* Avisos programados: el navegador elige solo el que toca por fecha. 'check' = además
       exige que la pasarela diga que la inscripción está abierta (no anunciar algo cerrado). */
    popups: [
      { id: 'preinscripcion', from: H.preinscripcionPopupDesde, until: H.preinscripcionPopupHasta, opens: H.preinscripcionAbre, href: '#preinscripcion', ...t.popup },
      { id: 'inscripcion', from: H.inscripcionPopupDesde, until: H.inscripcionPopupHasta, opens: H.inscripcionPopupDesde, check: '/api/inscripcion', ...t.popupInscripcion }
    ],
    pre: { errors: t.pre.errors, ok: t.pre.ok, count: t.pre.form.count, copy: t.ui.copy, copied: t.ui.copied },
    col: { errors: t.partners.errors, ok: t.partners.ok },
    sending: { pre: t.pre.form.sending, col: t.partners.form.sending },
    gallery: { total: GAL.fotos.filter((p) => !p.oculta).length }
  };

  const jsonld = homeJsonLd(t, alternates[lang]);
  return (
    head(t, { title: t.meta.title, description: t.meta.description, path: alternates[lang], alternates, og: `/assets/og-${lang}.png`, jsonld }) +
    `\n<body data-page="home">\n${launchPopup(t)}\n${header(t, { alternates, isHome: true })}\n<main id="main" tabindex="-1">\n${hero}\n${pre}\n${race}\n${zero}\n${dl}\n${partners}\n${ig}\n${faq}\n${contact}\n${media}\n${canal}\n</main>\n${footer(t, true)}\n${netlifyForms()}\n<script type="application/json" id="i18n">${JSON.stringify(i18n).replace(/</g, '\\u003c')}</script>\n<script src="/assets/app.js?v=${assetV.js}" defer></script>\n</body>\n</html>\n`
  );
}

// Formas en que la gente escribe el nombre en el buscador (nombre del sitio en Google).
const ALT_NAMES = ['Ultra Trail Larre', 'ultratraillarre', 'UltraTrailLarre', 'ultratraillarre.org'];

function homeJsonLd(t, path) {
  const url = `${ORIGIN}${path}`;
  const org = `${ORIGIN}/#organization`;
  const site = `${ORIGIN}/#website`;
  const faq = t.faq.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(fill(a, { reglamento: `${ORIGIN}${t.paths.reg}`, reglamentoPdf: `${ORIGIN}${pdfPath('reglamento', t.lang)}` })) } }));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'Organization', '@id': org, name: 'Ultra Trail Larre®', alternateName: ALT_NAMES, url: `${ORIGIN}/`, logo: { '@type': 'ImageObject', url: `${ORIGIN}/icon-512.png`, contentUrl: `${ORIGIN}/icon-512.png`, width: 512, height: 512, ...imgLicense(t) }, email: H.email, sameAs: [H.instagramUrl], parentOrganization: { '@type': 'Organization', name: 'Musubigara®', url: `${H.organizaUrl}/` }, contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', email: H.email, availableLanguage: ['es', 'eu', 'en'] } },
      { '@type': 'WebSite', '@id': site, url: `${ORIGIN}/`, name: 'Ultra Trail Larre®', alternateName: ALT_NAMES, inLanguage: ['es', 'eu', 'en'], publisher: { '@id': org } },
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: t.meta.title, description: t.meta.description, inLanguage: t.lang, isPartOf: { '@id': site }, about: { '@id': `${url}#event` }, breadcrumb: { '@id': `${url}#breadcrumb` }, primaryImageOfPage: { '@type': 'ImageObject', url: `${ORIGIN}/assets/og-${t.lang}.png`, contentUrl: `${ORIGIN}/assets/og-${t.lang}.png`, ...imgLicense(t) } },
      { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ultra Trail Larre®', item: url }] },
      {
        '@type': 'SportsEvent',
        '@id': `${url}#event`,
        name: `Ultra Trail Larre® · ${t.lang === 'en' ? 'First edition' : t.lang === 'eu' ? 'I. edizioa' : 'I Edición'}`,
        description: t.meta.description,
        sport: 'Trail running',
        url,
        image: `${ORIGIN}/assets/og-${t.lang}.png`,
        inLanguage: t.lang,
        // Fechas oficiales de la I Edición (hechos.json): salida el 29 de octubre de 2027 a las 14:00 y cierre de meta (60 h) el 1 de noviembre a la 1:00 de la madrugada.
        startDate: H.salidaInicio,
        endDate: H.metaCierre,
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        maximumAttendeeCapacity: H.plazas,
        location: { '@type': 'Place', name: H.salida.lugar, address: { '@type': 'PostalAddress', addressLocality: H.salida.ciudad, addressRegion: 'Álava', addressCountry: 'ES' }, geo: { '@type': 'GeoCoordinates', latitude: H.salida.lat, longitude: H.salida.lon } },
        areaServed: [
          { '@type': 'AdministrativeArea', name: 'Euskadi (País Vasco)' },
          { '@type': 'Country', name: 'España' }
        ],
        organizer: { '@id': org },
        subjectOf: MEDIOS.map((m) => (m.tipo === 'PodcastEpisode'
          ? { '@type': 'PodcastEpisode', name: m.titulo, url: m.url, episodeNumber: m.episodio, inLanguage: m.idioma, partOfSeries: { '@type': 'PodcastSeries', name: m.medio } }
          : { '@type': 'CreativeWork', name: m.titulo, url: m.url, datePublished: m.fecha, inLanguage: m.idioma, publisher: { '@type': 'NewsMediaOrganization', name: m.medio } })),
        performer: { '@type': 'PerformingGroup', name: t.lang === 'en' ? 'Ultra Trail Larre® runners' : t.lang === 'eu' ? 'Ultra Trail Larre®-ko korrikalariak' : 'Corredoras y corredores de Ultra Trail Larre®' },
        offers: [
          [t.lang === 'en' ? 'Individual' : t.lang === 'eu' ? 'Banakakoa' : 'Individual', H.cuotas.individual],
          [t.lang === 'en' ? 'Relay (per participant, teams of 3 or 4)' : t.lang === 'eu' ? 'Erreleboa (parte-hartzaile bakoitzeko, 3 edo 4 laguneko taldeak)' : 'Relevos (por participante, equipos de 3 o 4 personas)', H.cuotas.relevos]
        ].map(([name, price]) => ({ '@type': 'Offer', name, url: `${ORIGIN}${t.popupInscripcion?.href || `${t.paths.home}#preinscripcion`}`, availability: Date.now() >= new Date(H.inscripcionPopupDesde).getTime() ? 'https://schema.org/InStock' : 'https://schema.org/PreOrder', validFrom: H.inscripcionPopupDesde, price, priceCurrency: 'EUR' }))
      },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faq }
    ]
  };
}

// ───────────── páginas legales y 404 ─────────────
// Párrafo, lista { l } o tabla { h, r } de una página legal. En el móvil cada fila se lee como una ficha (data-l = cabecera).
const bloque = (p, v) => {
  if (typeof p === 'string') return `<p>${fill(p, v)}</p>`;
  if (p.l) return `<ul>${p.l.map((x) => `<li>${fill(x, v)}</li>`).join('')}</ul>`;
  return `<table class="t-legal"><thead><tr>${p.h.map((x) => `<th scope="col">${esc(x)}</th>`).join('')}</tr></thead><tbody>${p.r.map((f) => `<tr>${f.map((c, i) => (i ? `<td data-l="${esc(p.h[i])}">${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table>`;
};
const LEGAL_EYEBROW = { aviso: (t) => t.ui.legal, priv: (t) => t.ui.privacy, reg: (t) => t.ui.rules };

function legalPage(t, key) {
  const L = t.legal[key];
  const alternates = ORDER.reduce((a, l) => ((a[l] = LANGS[l].paths[key]), a), {});
  const path = t.paths[key];
  const body = L.sections.map(([h, paras]) => `<h2${key === 'reg' && /^\d+\./.test(h) ? ` id="art-${parseInt(h, 10)}"` : ''}>${esc(h)}</h2>${paras.map((p) => bloque(p, { priv: t.paths.priv, aviso: t.paths.aviso })).join('')}`).join('');
  const title = `${L.title} · Ultra Trail Larre®`;
  const jsonld = { '@context': 'https://schema.org', '@graph': [{ '@type': 'WebPage', '@id': `${ORIGIN}${path}#webpage`, url: `${ORIGIN}${path}`, name: title, description: L.metaDesc, inLanguage: t.lang, isPartOf: { '@id': `${ORIGIN}/#website` }, breadcrumb: { '@id': `${ORIGIN}${path}#breadcrumb` } }, { '@type': 'BreadcrumbList', '@id': `${ORIGIN}${path}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ultra Trail Larre®', item: `${ORIGIN}${t.paths.home}` }, { '@type': 'ListItem', position: 2, name: L.title, item: `${ORIGIN}${path}` }] }] };
  return (
    head(t, { title, description: L.metaDesc, path, alternates, og: `/assets/og-${t.lang}.png`, jsonld }) +
    `\n<body data-page="legal">\n${header(t, { alternates, isHome: false })}\n<main id="main" tabindex="-1"><article class="wrap legal"><p class="eyebrow">${esc(LEGAL_EYEBROW[key](t))}</p><h1>${esc(L.title)}</h1><p class="hint">${key === 'priv' ? `${esc(PRIVACIDAD[t.lang].version)} · ` : ''}${key === 'reg' ? `${esc({ es: 'Versión', eu: 'Bertsioa', en: 'Version' }[t.lang])} ${REG_VERSION} · ` : ''}${esc(t.legal.updated)}: ${esc(L.date)}</p>${body}<p class="back"><a class="link-arrow" href="${t.paths.home}">${esc(t.ui.back)} ${ICON.arrow}</a></p></article></main>\n${footer(t)}\n<script src="/assets/app.js?v=${assetV.js}" defer></script>\n</body>\n</html>\n`
  );
}

function routePage(t) {
  const lang = t.lang, P = t.routePage, path = P.path;
  const alternates = ORDER.reduce((a, l) => ((a[l] = LANGS[l].routePage.path), a), {});
  const mm = { min: fmt(RUTA.medido.minEle, lang), max: fmt(RUTA.medido.maxEle, lang) };
  const sum = (ks) => FIRMES.superficies.filter((r) => ks.includes(r[0])).reduce((a, r) => a + r[1], 0);
  const tot = FIRMES.superficies.reduce((a, r) => a + r[1], 0);
  const np = Math.round((sum(['pistaNoPav', 'caminoNatural', 'grava', 'pistaAlpina']) / tot) * 100), pv = Math.round((sum(['pistaPav', 'asfalto']) / tot) * 100);
  const figs = [...t.route.figs, ...P.extraFigs.map(([l, v]) => [l, fill(v, mm)])];
  const home = t.paths.home, reg = pdfInfo('reglamento', lang);
  const url = `${ORIGIN}${path}`;
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: P.metaTitle, description: P.metaDesc, inLanguage: lang, isPartOf: { '@id': `${ORIGIN}/#website` }, about: { '@id': `${ORIGIN}${home}#event` }, breadcrumb: { '@id': `${url}#breadcrumb` }, primaryImageOfPage: { '@type': 'ImageObject', url: `${ORIGIN}/assets/og-${lang}.png`, contentUrl: `${ORIGIN}/assets/og-${lang}.png`, ...imgLicense(t) } },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ultra Trail Larre®', item: `${ORIGIN}${home}` }, { '@type': 'ListItem', position: 2, name: P.eyebrow, item: url }] }
  ] };
  const i18n = { lang, email: H.email };
  return (
    head(t, { title: P.metaTitle, description: P.metaDesc, path, alternates, og: `/assets/og-${lang}.png`, jsonld }) +
    `\n<body data-page="ruta">\n${header(t, { alternates, isHome: false })}\n<main id="main" tabindex="-1"><article class="wrap route-page"><p class="eyebrow">${esc(P.eyebrow)}</p><h1>${esc(P.h1)}</h1><p class="lead">${esc(P.lead)}</p>
<h2>${esc(P.figsTitle)}</h2><dl class="figs">${figs.map(([l, v]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
${routeBody(t, lang, false)}
<h2>${esc(P.terrainTitle)}</h2><p>${esc(fill(P.terrain, { np, pv }))}</p>
<h2>${esc(P.nextTitle)}</h2><ul class="points">${P.next.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<p class="sec-cta"><a class="btn btn-main" href="${home}#preinscripcion">${esc(P.ctaPre)}</a><a class="btn btn-line" href="${reg.href}" download>${esc(P.ctaRules)}</a>${TOPICS[lang].asistencia ? `<a class="btn btn-line" href="${TOPICS[lang].asistencia.path}">${esc(TOPICS[lang].asistencia.h1)}</a>` : ''}<a class="link-arrow" href="${home}">${esc(t.ui.back)} ${ICON.arrow}</a></p>
</article></main>\n${footer(t)}\n<script type="application/json" id="i18n">${JSON.stringify(i18n).replace(/</g, '\\u003c')}</script>\n<script src="/assets/app.js?v=${assetV.js}" defer></script>\n</body>\n</html>\n`
  );
}

// ───────────── inscripción con pago (Stripe Checkout) ─────────────
const fmtDate = (lang, iso) => lang === 'eu' ? `${iso.slice(0, 4)}ko ${MONTHS.eu[+iso.slice(5, 7) - 1]}ren ${+iso.slice(8, 10)}an` : new Date(iso + 'T12:00:00Z').toLocaleDateString(lang === 'en' ? 'en-GB' : 'es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
// Contorno real de la ruta (tools/data/ruta.json), reducido a un trazo ligero para el dorsal.
const ROUTE_MINI = (() => {
  const pts = RUTA.mapa.filter((_, i) => i % 4 === 0), k = Math.cos((42.7 * Math.PI) / 180);
  const xs = pts.map((p) => p[1] * k), ys = pts.map((p) => -p[0]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), sc = 96 / Math.max(Math.max(...xs) - x0, Math.max(...ys) - y0);
  const w = Math.ceil((Math.max(...xs) - x0) * sc + 4), h = Math.ceil((Math.max(...ys) - y0) * sc + 4);
  return `<svg class="bib-route" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"><path pathLength="1" d="M${xs.map((x, i) => `${((x - x0) * sc + 2).toFixed(1)} ${((ys[i] - y0) * sc + 2).toFixed(1)}`).join('L')}Z"/></svg>`;
})();
const bib = (d, inner) => `<div class="bib"><p class="bib-band">${esc(d.banda)}</p>${ROUTE_MINI}${inner}<p class="bib-foot">${esc(d.salida)}</p></div>`;
/* Seguros: tres piezas a la vista y la explicación debajo, en letra pequeña. Con form=true, la de accidentes es la casilla obligatoria. */
function segBlock(lang, form = false, sinNota = false) {
  const S = SEGUROS[lang];
  const cara = ([n, v, d], estado) => `<span class="seg-n">${esc(n)}</span><span class="seg-v">${esc(v)}</span><span class="seg-d">${esc(d)}</span>${estado}`;
  const tick = '<svg class="seg-tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.6 4.6L19 7.5"/></svg>';
  const acc = form
    ? `<div class="f seg-f"><label class="seg-i seg-acc"><input type="checkbox" name="aceptaSeguro" value="si" required aria-describedby="seg-nota">${cara(S.acc, `<span class="seg-s"><i>${tick}</i><b class="off">${esc(S.off)}</b><b class="on">${esc(S.on)}</b></span>`)}</label></div>`
    : `<div class="seg-i seg-acc">${cara(S.acc, '')}</div>`;
  // En el formulario la nota va al pie, en letra muy pequeña (petición de Ignacio, 30/12/2026): ver segNota().
  return `<div class="seg${form ? ' seg-form' : ''}"><div class="seg-g"><div class="seg-i seg-ok">${cara(S.rc, `<span class="seg-s"><i>${tick}</i></span>`)}</div>${acc}<div class="seg-i seg-no">${cara(S.can, '')}</div></div>
${form || sinNota ? '' : segNota(lang)}</div>`; // sinNota: la página de inscripción ya la lleva al pie del formulario
}
function segNota(lang, pie = false) {
  const S = SEGUROS[lang];
  return `<div class="seg-nota${pie ? ' seg-pie' : ''}" id="seg-nota">${S.nota.map(([h, p]) => `<p><b>${esc(h)}.</b> ${esc(p).replace('{mail}', '<a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>')}</p>`).join('')}<p>${esc(S.pie)} <a href="${S.art[1]}"${pie ? ' target="_blank" rel="noopener"' : ''}>${esc(S.art[0])}</a></p></div>`;
}
function insSection(t) {
  const f = INSF[t.lang]; if (!f) return '';
  const req = `<span class="req" aria-hidden="true">*</span>`;
  const inp = (id, name, type, extra = '', hint = '') => `<div class="f${/wide/.test(extra) ? ' f-wide' : ''}"><label for="i-${id}">${esc(f[name])} ${/optional/.test(extra) ? '' : req}</label><input id="i-${id}" name="${name}" type="${type}" ${extra.replace(/\b(wide|optional)\b/g, '')}${hint ? ` aria-describedby="i-${id}-h"` : ''}>${hint ? `<p class="hint" id="i-${id}-h">${esc(hint)}</p>` : ''}</div>`;
  const chips = (name, legend, opts, hint = '') => `<fieldset class="f f-wide f-chips"${hint ? ` aria-describedby="i-${name}-h"` : ''}><legend>${esc(legend)} ${req}</legend><div class="chips">${opts.map(([v, l], i) => `<label class="chip"><input type="radio" name="${name}" value="${v}"${i ? '' : ' required'}><span>${esc(l)}</span></label>`).join('')}</div>${hint ? `<p class="hint" id="i-${name}-h">${esc(hint)}</p>` : ''}</fieldset>`;
  const chk = (name, html) => `<div class="f f-check"><label class="check"><input type="checkbox" name="${name}" value="si" required><span>${html} ${req}</span></label></div>`;
  const opt = (name, html) => `<div class="f f-check"><label class="check"><input type="checkbox" name="${name}" value="si"><span>${html}</span></label></div>`;
  const i18n = { opensDate: fmtDate(t.lang, H.inscripcionAbre), opensIso: `${H.inscripcionAbre}T00:00:00+01:00`, ...f, ok: undefined };
  const D = f.dorsal;
  const step = (i, html) => `<section class="ins-step${i ? ' is-off' : ''}" data-step="${i}" aria-labelledby="ins-s${i}"><p class="ins-of">${esc(fill(f.stepOf, { n: i + 1 }))}</p><h3 class="ins-h" id="ins-s${i}" tabindex="-1">${esc(f.steps[i])}</h3>${html}</section>`;
  return `<section class="ins" id="inscribirse" aria-labelledby="ins-h"><h2 id="ins-h">${esc(f.h2)}</h2><p class="ins-lead">${esc(f.lead)}</p>
<p class="hint">${esc(NO_OFICIAL[t.lang])}</p>
<p class="ins-state" id="insState" role="status" hidden></p>
<div class="ins-wait" id="insWait" hidden><p class="ins-wait-h">${esc(f.abreEn)}</p><p class="ins-clock" aria-hidden="true">${f.unidades.map((u) => `<span><b>00</b> ${esc(u)}</span>`).join('')}</p><p><a class="btn btn-main" href="${t.paths.home}#preinscripcion">${esc(f.ctaPre)}</a></p></div>
<noscript><p class="ins-state">${esc(f.noscript)}</p></noscript>
<form class="ins-form" id="insForm" method="post" action="/api/inscripcion" novalidate hidden>
<input type="hidden" name="idioma" value="${t.lang}"><input type="hidden" name="t" value=""><p class="hp" aria-hidden="true"><label>No rellenar<input type="text" name="bot-field" tabindex="-1" autocomplete="off"></label></p>
<div class="ins-main form">
<ol class="ins-steps">${f.steps.map((x, i) => `<li><button type="button" data-go="${i}"${i ? ' disabled' : ' aria-current="step"'}><span class="n">${i + 1}</span><span>${esc(x)}</span></button></li>`).join('')}</ol>
<p class="ins-draft" id="insDraft" role="status" hidden>${esc(f.draft)}</p>
${step(0, `<div class="f-grid">
<fieldset class="f f-wide f-mode"><legend>${esc(f.modalidad)} ${req}</legend><div class="modes">${f.modalidadOpts.map(([v, l, p, d], i) => `<label class="mode"><input type="radio" name="modalidad" value="${v}"${i ? '' : ' required'}><span class="mode-t">${esc(l)}</span><span class="mode-p">${esc(p)}</span><span class="mode-d">${esc(d)}</span></label>`).join('')}</div><p class="hint">${esc(f.modalidadNota)}</p></fieldset>
<div class="f f-wide" id="i-team-wrap" hidden><label for="i-team">${esc(f.equipo)} ${req}</label><input id="i-team" name="equipo" type="text" maxlength="80" aria-describedby="i-team-h"><p class="hint" id="i-team-h">${esc(f.equipoHint)}</p></div>
${chips('talla', f.talla, ['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((v) => [v, v]), f.tallaHint)}
${chips('corte', f.corte, f.corteOpts)}
${inp('codigo', 'codigo', 'text', 'wide optional maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="LARRE-XXXX-XXXX"', f.codigoHint)}
</div>`)}
${step(1, `<div class="f-grid">
${inp('nombre', 'nombre', 'text', 'required maxlength="80" autocomplete="given-name"')}
${inp('apellidos', 'apellidos', 'text', 'required maxlength="120" autocomplete="family-name"')}
${inp('email', 'email', 'email', 'required maxlength="160" autocomplete="email" inputmode="email"', f.emailHint)}
${inp('telefono', 'telefono', 'tel', 'required maxlength="30" autocomplete="tel" inputmode="tel"', f.telefonoHint)}
${inp('documento', 'documento', 'text', 'required maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false"', f.documentoHint)}
${inp('nacimiento', 'nacimiento', 'date', 'required min="1961-10-30" max="2009-10-29" autocomplete="bday"', f.nacimientoHint)}
<div class="f"><label for="i-sexo">${esc(f.sexo)} ${req}</label><select id="i-sexo" name="sexo" required><option value="">${esc(f.sexoPh)}</option>${f.sexoOpts.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select></div>
${inp('pais', 'pais', 'text', 'required maxlength="60" autocomplete="country-name"')}
${inp('club', 'club', 'text', 'wide optional maxlength="120"')}
</div>
<h4 class="ins-sub">${esc(f.secEmergencia)}</h4>
<div class="f-grid">
${inp('emerg', 'emergenciaNombre', 'text', 'required maxlength="120" autocomplete="off"', f.emergenciaHint)}
${inp('emergtel', 'emergenciaTelefono', 'tel', 'required maxlength="30" autocomplete="off" inputmode="tel"')}
</div>`)}
${step(2, `${segBlock(t.lang, true)}
<div class="f-grid ins-extra">
<div class="f"><label for="i-conocio">${esc(f.conocio)}</label><select id="i-conocio" name="conocio"><option value="">${esc(f.conocioPh)}</option>${f.conocioOpts.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('')}</select></div>
<div class="f"><label for="i-conocio2">${esc(f.conocioDetalle)}</label><input id="i-conocio2" name="conocioDetalle" type="text" maxlength="120"></div>
<div class="f f-wide"><label for="i-obs">${esc(f.observaciones)}</label><textarea id="i-obs" name="observaciones" rows="2" maxlength="1000" aria-describedby="i-obs-h"></textarea><p class="hint" id="i-obs-h">${esc(f.observacionesHint)}</p></div>
</div>
<h4 class="ins-sub">${esc(f.secAcepta)}</h4>
<div class="ins-checks">
${chk('aceptaReglamento', f.aceptaReglamento)}
${chk('aceptaAptitud', esc(f.aceptaAptitud))}
${chk('consentimiento', fill(f.consent, { priv: t.paths.priv }))}
${opt('permisoImagen', esc(f.permisoImagen))}
${opt('nombreMapa', esc(f.nombreMapa))}
${opt('novedades', esc(f.novedades))}
${opt('merch', esc(f.merch))}
</div>`)}
</div>
<aside class="ins-side">
${bib(D, `<p class="bib-num" aria-hidden="true">000</p><p class="bib-name" id="bibName">${esc(D.nombre)}</p><p class="bib-meta" id="bibMeta">${esc(D.previa)}</p>`)}
<div class="ins-sum" id="insSum"><p class="ins-sum-h">${esc(f.resumen)}</p><dl id="insSumRows"><div><dt>${esc(f.resElige)}</dt><dd></dd></div></dl><p class="ins-sum-pay" id="insPay">${esc(f.metodos)}</p>${PAY_LIST}<p class="hint">${esc(f.secure)}</p></div>
</aside>
<div class="ins-end">
<div class="f-err" id="insErr" role="alert" tabindex="-1" hidden></div>
<div class="ins-act"><p class="ins-total" aria-live="polite"><span>${esc(f.total)}</span> <b id="insTotal">${esc(f.totalVacio)}</b></p><button class="btn btn-line" type="button" id="insPrev" hidden>${esc(f.prev)}</button><button class="btn btn-main" type="submit" data-sending="${esc(f.sending)}"><span class="lbl">${esc(f.next)}</span></button></div>
${segNota(t.lang, true)}
${capa(t, 'ins', true)}
</div>
</form>
<script type="application/json" id="insI18n">${JSON.stringify(i18n).replace(/</g, '\\u003c')}</script>
</section>`;
}

function insOkPage(t) {
  const f = INSF[t.lang], O = f.ok;
  const alternates = Object.fromEntries(Object.keys(INSF).map((l) => [l, INSF[l].ok.path]));
  const img = `/correo/stories-${t.lang}.png`;
  return (
    head(t, { title: O.title, description: O.checking, path: O.path, alternates, og: `/assets/og-${t.lang}.png`, noindex: true }) +
    `\n<body data-page="tema">\n${header(t, { alternates, isHome: false })}\n<main id="main" tabindex="-1"><article class="wrap route-page ok-page">
<div class="ok-top"><div><p class="eyebrow" id="okEye">${esc(O.eyebrow)}</p><h1 id="okTitle">${esc(O.checking)}</h1>
<p class="lead" id="insOk" role="status" aria-live="polite"></p>
<p class="ok-facts" id="okFacts" hidden></p>
<p class="sec-cta" id="okCta"><a class="btn btn-main" id="insOkBack" href="${TOPICS[t.lang].inscripcion.path}#inscribirse" hidden>${esc(O.back)}</a><a class="link-arrow" href="${t.paths.home}">${esc(t.ui.back)} ${ICON.arrow}</a></p></div>
<div id="okBib" hidden>${bib(f.dorsal, `<p class="bib-lab" id="okLab">${esc(O.num)}</p><p class="bib-num" id="okNum"></p><p class="bib-name" id="bibName"></p><p class="bib-meta" id="bibMeta"></p>`)}<p class="hint">${esc(O.nota)}</p></div></div>
<div id="okMore" hidden>
<h2>${esc(O.pasosH)}</h2>
<ol class="ok-next">${O.pasos.map(([h, p, l, u]) => `<li><h3>${esc(h)}</h3><p>${esc(p)}</p>${u ? `<a class="link-arrow" href="${u}"${u.endsWith('.ics') ? ' download' : ''}>${esc(l)} ${ICON.arrow}</a>` : ''}</li>`).join('')}</ol>
<section class="ok-share"><img src="${img}?v=3" width="1080" height="1920" alt="${esc(O.storiesAlt)}" loading="lazy" decoding="async"><div><h2>${esc(O.compartirH)}</h2><p>${esc(O.compartir)}</p><p class="ok-btns"><a class="btn btn-main" href="${img}?v=3" download="ultra-trail-larre-${t.lang}.png">${esc(O.descargar)}</a><a class="btn btn-line" href="${H.canalWhatsapp}" target="_blank" rel="noopener">${esc(O.canal)}<span class="sr"> (${esc(t.ui.new)})</span></a></p></div></section>
</div>
<script type="application/json" id="insOkI18n">${JSON.stringify({ ...O, dorsal: f.dorsal, resCuota: f.resCuota }).replace(/</g, '\\u003c')}</script>
</article></main>\n${footer(t)}\n<script src="/assets/app.js?v=${assetV.js}" defer></script>\n</body>\n</html>\n`
  );
}

/* Infografía animada: versión vertical en móvil y completa en pantallas anchas.
   app.js reproduce solo la que está a la vista (y ninguna si se pide menos movimiento). */
const MEDIA_V = '2026-12-31';
function topicMedia(P) {
  const M = P.media;
  if (!M) return '';
  const f = (kind, ext) => `/assets/asistencia/${kind}-${M.lang}-${MEDIA_V}.${ext}`;
  const vid = (kind, cls, w, h) => `<video class="${cls}" data-auto controls muted loop playsinline preload="none" width="${w}" height="${h}" poster="${f(kind, 'webp')}" aria-label="${esc(M.label)}"><source src="${f(kind, 'mp4')}" type="video/mp4"></video>`;
  const doc = (ext) => `/descargas/ultra-trail-larre-asistencia-${M.lang}.${ext}`;
  return `<figure class="topic-media">${vid('movil', 'only-m', 1080, 1920)}${vid('escritorio', 'only-d', 2160, 2700)}<figcaption class="sr">${esc(M.alt)}</figcaption></figure>
<p class="sec-cta"><a class="btn btn-main" href="${doc('pdf')}" download>${esc(M.pdf)}</a><a class="btn btn-line only-d" href="${doc('png')}" download>${esc(M.png)}</a><a class="btn btn-line only-m" href="/descargas/ultra-trail-larre-asistencia-movil-${M.lang}.png" download>${esc(M.png)}</a><a class="btn btn-line" href="/descargas/ultra-trail-larre.gpx" download>${esc(M.gpx)}</a></p>
`;
}
function topicTable(P) {
  const T = P.table;
  if (!T) return '';
  return `<h2>${esc(T.title)}</h2><table class="assist"><thead><tr>${T.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${T.rows.map(([k, n, a, ok]) => `<tr${ok ? ' class="ok"' : ''}><td class="k">${esc(k)}</td><th scope="row">${esc(n)}</th><td>${esc(a)}</td></tr>`).join('')}</tbody></table>
`;
}

function topicPage(t, key) {
  const T = TOPICS[t.lang], P = T[key], path = P.path, url = `${ORIGIN}${path}`, home = t.paths.home;
  const alternates = Object.fromEntries(ORDER.filter((l) => TOPICS[l][key]).map((l) => [l, TOPICS[l][key].path]));
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: P.metaTitle, description: P.metaDesc, inLanguage: t.lang, isPartOf: { '@id': `${ORIGIN}/#website` }, about: { '@id': `${ORIGIN}${home}#event` }, breadcrumb: { '@id': `${url}#breadcrumb` }, primaryImageOfPage: { '@type': 'ImageObject', url: `${ORIGIN}/assets/og-${t.lang}.png`, contentUrl: `${ORIGIN}/assets/og-${t.lang}.png`, ...imgLicense(t) } },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ultra Trail Larre®', item: `${ORIGIN}${home}` }, { '@type': 'ListItem', position: 2, name: P.eyebrow, item: url }] },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: P.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) }
  ] };
  const body = P.sections.map(([h, ps, sid, tipo]) => `<h2${sid ? ` id="${sid}"` : ''}>${esc(h)}</h2>${tipo === 'seguros' ? segBlock(t.lang, false, key === 'inscripcion') : ps.length > 2 && /^<strong>/.test(ps[0]) ? `<ul class="points">${ps.map((x) => `<li>${x}</li>`).join('')}</ul>` : ps.map((x) => `<p>${x}</p>`).join('')}`).join('\n');
  const faq = `<h2>${esc(T.faqTitle)}</h2><div class="faq">${P.faq.map(([q, a]) => `<details><summary><span>${esc(q)}</span><i aria-hidden="true"></i></summary><div class="ans"><p>${a}</p></div></details>`).join('')}</div>`;
  const more = `<h2>${esc(T.moreTitle)}</h2><ul class="points">${P.links.map(([l, h]) => `<li><a href="${h}">${esc(l)}</a></li>`).join('')}</ul>`;
  return (
    head(t, { title: P.metaTitle, description: P.metaDesc, path, alternates, og: `/assets/og-${t.lang}.png`, jsonld }) +
    `\n<body data-page="tema">\n${header(t, { alternates, isHome: false })}\n<main id="main" tabindex="-1"><article class="wrap route-page"><p class="eyebrow">${esc(P.eyebrow)}</p><h1>${esc(P.h1)}</h1>${key === 'inscripcion' ? insSection(t) : ''}<p class="lead">${esc(P.lead)}</p>
${key === 'inscripcion' ? '' : P.media ? topicMedia(P) + topicTable(P) : `<p class="sec-cta"><a class="btn btn-main" href="${home}#preinscripcion">${esc(T.ctaPre)}</a></p>`}
${body}
${faq}
${more}
<p class="sec-cta"><a class="btn btn-main" href="${home}#preinscripcion">${esc(T.ctaPre)}</a><a class="link-arrow" href="${home}">${esc(t.ui.back)} ${ICON.arrow}</a></p>
</article></main>\n${footer(t)}\n<script src="/assets/app.js?v=${assetV.js}" defer></script>\n</body>\n</html>\n`
  );
}

// ───────────── voluntariado (18 dic 2026) ─────────────
const VOL_ALTS = Object.fromEntries(ORDER.map((l) => [l, VOL[l].path]));
function volForm(t) {
  const V = VOL[t.lang], f = V.form;
  const req = `<span class="req" aria-hidden="true">*</span>`;
  const opt = (list) => list.map(([v, l]) => `<option value="${v}">${esc(l)}</option>`).join('');
  const sel = (id, name, label, ph, list, required = true, wide = false) => `<div class="f${wide ? ' f-wide' : ''}"><label for="${id}">${esc(label)}${required ? ' ' + req : ''}</label><select id="${id}" name="${name}"${required ? ' required' : ''}><option value="">${esc(ph)}</option>${opt(list)}</select></div>`;
  const inp = (id, name, label, type, extra = '', wide = false, hint = '') => `<div class="f${wide ? ' f-wide' : ''}"><label for="${id}">${esc(label)} ${/required/.test(extra) ? req : ''}</label><input id="${id}" name="${name}" type="${type}" ${extra}${hint ? ` aria-describedby="${id}-h"` : ''}>${hint ? `<p class="hint" id="${id}-h">${esc(hint)}</p>` : ''}</div>`;
  const area = (id, name, label, hint, max = 800) => `<div class="f f-wide"><label for="${id}">${esc(label)}</label><textarea id="${id}" name="${name}" rows="3" maxlength="${max}" aria-describedby="${id}-h"></textarea><p class="hint" id="${id}-h">${esc(hint)}</p></div>`;
  const leg = (txt) => `<h2 class="f-sec">${esc(txt)}</h2>`;
  return `<form class="form" id="volForm" method="post" action="/api/voluntarios" novalidate>
${hiddenFields('larre-voluntarios', t)}
${leg(f.sDatos)}<div class="f-grid">
${inp('v-nombre', 'nombre', f.nombre, 'text', 'autocomplete="given-name" required maxlength="80"')}
${inp('v-apellidos', 'apellidos', f.apellidos, 'text', 'autocomplete="family-name" required maxlength="120"')}
${inp('v-tel', 'telefono', f.telefono, 'tel', 'inputmode="tel" autocomplete="tel" required maxlength="30"')}
${inp('v-email', 'email', f.email, 'email', 'autocomplete="email" required maxlength="160"')}
${inp('v-pob', 'poblacion', f.poblacion, 'text', 'autocomplete="address-level2" required maxlength="80"', true)}
</div>
${leg(f.sTalla)}<div class="f-grid">
${sel('v-talla', 'talla', f.talla, f.tallaPh, SIZES.map((x) => [x, x]))}
${sel('v-corte', 'corte', f.corte, f.cortePh, f.corteOpts)}
</div>
${leg(f.sMonte)}<div class="f-grid">
${sel('v-nivel', 'nivel', f.nivel, f.nivelPh, f.nivelOpts, true, true)}
${area('v-previas', 'previas', f.previas, f.previasHint)}
${area('v-form', 'formacion', f.formacion, f.formacionHint)}
</div>
${leg(f.sLogistica)}<div class="f-grid">
${sel('v-veh', 'vehiculo', f.vehiculo, f.ph, f.siNo)}
${sel('v-carne', 'carne', f.carne, f.ph, f.siNo)}
<fieldset class="f f-wide f-checks"><legend>${esc(f.disp)}</legend><p class="hint">${esc(f.dispHint)}</p><div class="checks-grid">${f.franjas.map(([v, l]) => `<label class="check"><input type="checkbox" name="disp-${v}" value="si"><span>${esc(l)}</span></label>`).join('')}</div></fieldset>
${sel('v-puesto', 'puesto', f.puesto, f.puestoPh, f.puestoOpts, false, true)}
${inp('v-zona', 'zona', f.zona, 'text', 'maxlength="160"', true, f.zonaHint)}
${inp('v-idiomas', 'idiomas', f.idiomas, 'text', 'maxlength="160"', true, f.idiomasHint)}
</div>
${leg(f.sPermisos)}
<div class="f f-check"><label class="check"><input type="checkbox" name="mayor18" value="si" required><span>${esc(f.mayor18)} ${req}</span></label></div>
<div class="f f-check"><label class="check"><input type="checkbox" name="imagen" value="si"><span>${esc(f.imagen)}</span></label></div>
${capa(t, 'vol')}
<div class="f f-check"><label class="check"><input type="checkbox" name="consentimiento" value="si" required><span>${fill(f.consent, { priv: t.paths.priv })} ${req}</span></label></div>
<div class="f-err" id="volErr" role="alert" tabindex="-1" hidden></div>
<div class="f-act"><button class="btn btn-main" type="submit" data-sending="${esc(f.sending)}"><span class="lbl">${esc(f.submit)}</span></button><p class="hint">* ${esc(f.required)}</p></div>
</form>
<div class="notice notice-ok" id="volOk" role="status" tabindex="-1" hidden></div>`;
}
function volPage(t) {
  const V = VOL[t.lang], path = V.path, url = `${ORIGIN}${path}`, home = t.paths.home;
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: V.metaTitle, description: V.metaDesc, inLanguage: t.lang, isPartOf: { '@id': `${ORIGIN}/#website` }, about: { '@id': `${ORIGIN}${home}#event` }, breadcrumb: { '@id': `${url}#breadcrumb` } },
    { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Ultra Trail Larre®', item: `${ORIGIN}${home}` }, { '@type': 'ListItem', position: 2, name: V.eyebrow, item: url }] }
  ] };
  const i18n = { lang: t.lang, email: H.email, vol: { errors: V.errors, ok: V.ok }, sending: { pre: t.pre.form.sending, col: V.form.sending } };
  return (
    head(t, { title: V.metaTitle, description: V.metaDesc, path, alternates: VOL_ALTS, og: `/assets/og-${t.lang}.png`, jsonld }) +
    `\n<body data-page="voluntarios">\n${header(t, { alternates: VOL_ALTS, isHome: false })}\n<main id="main" tabindex="-1"><article class="wrap route-page vol-page"><p class="eyebrow">${esc(V.eyebrow)}</p><h1>${esc(V.h1)}</h1><p class="lead">${esc(V.lead)}</p>
<ul class="points">${V.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
${volForm(t)}
<p class="sec-cta"><a class="link-arrow" href="${home}">${esc(t.ui.back)} ${ICON.arrow}</a></p>
</article></main>\n${footer(t)}\n<script type="application/json" id="i18n">${JSON.stringify(i18n).replace(/</g, '\\u003c')}</script>\n<script src="/assets/app.js?v=${assetV.js}" defer></script>\n</body>\n</html>\n`
  );
}

function notFoundPage() {
  const t = es;
  const alternates = { es: '/', eu: '/eu/', en: '/en/' };
  const items = ORDER.map((l) => `<p><a class="btn ${l === 'es' ? 'btn-main' : 'btn-line'}" href="${LANGS[l].paths.home}" hreflang="${l}" lang="${l}">${esc(LANGS[l].notFound.home)} · ${LANGS[l].label}</a></p>`).join('');
  const msgs = ORDER.map((l) => `<div lang="${l}"><h2>${esc(LANGS[l].notFound.title)}</h2><p>${esc(LANGS[l].notFound.text)}</p></div>`).join('');
  return (
    head(t, { title: 'Ultra Trail Larre® · 404', description: t.notFound.text, path: '/404.html', alternates, noindex: true }) +
    `\n<body data-page="404">\n${header(t, { alternates, isHome: false })}\n<main id="main" tabindex="-1"><section class="wrap nf"><h1>404</h1>${msgs}<div class="nf-links">${items}</div></section></main>\n${footer(t)}\n<script src="/assets/app.js?v=${assetV.js}" defer></script>\n</body>\n</html>\n`
  );
}

// ───────────── ficheros de sitio ─────────────
function sitemap() {
  const pages = [
    { key: 'home', prio: '1.0', freq: 'weekly', alts: { es: '/', eu: '/eu/', en: '/en/' } },
    { key: 'ruta', prio: '0.8', freq: 'monthly', alts: { es: es.routePage.path, eu: eu.routePage.path, en: en.routePage.path } },
    { key: 'aviso', prio: '0.2', freq: 'yearly', alts: { es: es.paths.aviso, eu: eu.paths.aviso, en: en.paths.aviso } },
    { key: 'priv', prio: '0.2', freq: 'yearly', alts: { es: es.paths.priv, eu: eu.paths.priv, en: en.paths.priv } },
    { key: 'reg', prio: '0.6', freq: 'monthly', alts: { es: es.paths.reg, eu: eu.paths.reg, en: en.paths.reg } },
    { key: 'vol', prio: '0.5', freq: 'monthly', alts: VOL_ALTS },
    { key: 'roadbook', prio: '0.7', freq: 'monthly', alts: { es: ROADBOOK_PATH } },
    ...TOPIC_KEYS.map((k) => ({ key: k, prio: '0.8', freq: 'monthly', alts: Object.fromEntries(ORDER.filter((l) => TOPICS[l][k]).map((l) => [l, TOPICS[l][k].path])) }))
  ];
  /* lastmod real por URL: la fecha del último cambio de su HTML (hoy si este
     build lo ha cambiado y aún no está confirmado; si no, la de su último
     commit), y nunca anterior a docsVersion. Un lastmod atrasado hace que
     Google no reprocese la página y siga mostrando avisos ya corregidos. */
  const last = (urlPath) => {
    const rel = `public${urlPath}index.html`;
    const git = (args) => { try { return execFileSync('git', args, { cwd: resolve(PUB, '..'), encoding: 'utf8', env: { ...process.env, TZ: 'Europe/Madrid' } }).trim(); } catch { return ''; } };
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date());
    const changed = git(['status', '--porcelain', '--', rel]) ? today : git(['log', '-1', '--format=%cd', '--date=format-local:%Y-%m-%d', '--', rel]);
    return [H.docsVersion, changed].filter(Boolean).sort().pop();
  };
  const xml = pages.flatMap((p) => ORDER.filter((l) => p.alts[l]).map((l) => `  <url>\n    <loc>${ORIGIN}${p.alts[l]}</loc>\n    <lastmod>${last(p.alts[l])}</lastmod>\n    <changefreq>${p.freq}</changefreq>\n    <priority>${p.prio}</priority>\n${ORDER.filter((a) => p.alts[a]).map((a) => `    <xhtml:link rel="alternate" hreflang="${a}" href="${ORIGIN}${p.alts[a]}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${ORIGIN}${p.alts.en || p.alts.es}"/>\n  </url>`)).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${xml}\n</urlset>\n`;
}

const robots = () => `User-agent: *\nAllow: /\nDisallow: /.netlify/\nDisallow: /api/\n\n# Buscadores y rastreadores de IA, declarados uno a uno\n${['Googlebot', 'Bingbot', 'DuckDuckBot', 'YandexBot', 'Applebot', 'Applebot-Extended', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended'].map((b) => `User-agent: ${b}\nAllow: /\nDisallow: /api/`).join('\n\n')}\n\n# Robots que solo copian contenido (entrenamiento masivo o reventa de datos) y no traen visitas.\n# Los buscadores y los buscadores con IA siguen permitidos arriba.\nUser-agent: CCBot\nUser-agent: Bytespider\nUser-agent: Diffbot\nUser-agent: ImagesiftBot\nUser-agent: Omgilibot\nUser-agent: omgili\nUser-agent: Timpibot\nUser-agent: magpie-crawler\nUser-agent: Scrapy\nUser-agent: img2dataset\nUser-agent: cohere-training-data-crawler\nUser-agent: Kangaroo Bot\nUser-agent: FriendlyCrawler\nUser-agent: ICC-Crawler\nUser-agent: Webzio-Extended\nUser-agent: Sidetrade indexer bot\nUser-agent: DataForSeoBot\nDisallow: /\n\nSitemap: ${ORIGIN}/sitemap.xml\n`;

const manifest = () => JSON.stringify({ name: 'Ultra Trail Larre®', short_name: 'Larre', description: es.meta.description, lang: 'es', start_url: '/', scope: '/', display: 'browser', background_color: '#0B0908', theme_color: '#0B0908', icons: [{ src: '/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/icon-512.png', sizes: '512x512', type: 'image/png' }, { src: '/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }] }, null, 2) + '\n';

function llms() {
  const r = (l) => `${ORIGIN}${pdfPath('reglamento', l)}`;
  return `# Ultra Trail Larre®

> Ultra Trail Larre® es el ultra-trail de referencia de Euskadi (País Vasco), España: el único en autosuficiencia 100% por las sierras de Álava. Lazo de 227 km y +5.290 m con salida y meta en el quiosco del Parque de La Florida, Vitoria-Gasteiz. 300 plazas, adjudicadas por orden de pago. I Edición: del 29 de octubre al 1 de noviembre de 2027. Se corre en modalidad individual o por relevos, en equipos de 3 o 4 personas. Organiza Ignacio Sanz Arana (Musubigara®).

## Datos clave
- Ubicación: Euskadi (País Vasco), España — territorio histórico (provincia) de Álava, con salida y meta en Vitoria-Gasteiz.
- Distancia y desnivel: 227 km y +5.290 m de desnivel positivo, en lazo.
- Formato: autosuficiencia, sin avituallamientos de organización. Asistencia externa solo en los puntos habilitados (${ORIGIN}/asistencia-externa/): Peñacerrada, Laguardia, Santa Cruz de Campezo y Agurain; fuera de ellos es causa de descalificación. Recorrido sin señalizar: la navegación forma parte de la prueba (track GPX oficial). Un tracker y un brevet.
- Material obligatorio: sí, individual también en relevos. Lista completa en el artículo 5 del reglamento (${ORIGIN}/reglamento/#art-5); se revisa en la recogida del dorsal.
- English: mandatory gear list in article 5 of the race rules (${ORIGIN}/en/rules/#art-5), checked at bib collection; in relay teams every runner carries the full gear.
- Controles: seis; confirmados Agurain, Santa Cruz de Campezo, Laguardia y Peñacerrada (dos por definir).
- Fecha: I Edición del 29 de octubre al 1 de noviembre de 2027. Salida el viernes 29 de octubre a las 14:00.
- Tiempo límite: 60 horas (meta cerrada el lunes 1 de noviembre de 2027 a la 1:00 de la madrugada); el control de corte se calcula sobre una media de referencia de 4 km/h. Control de corte en Cabredo (km 106,6) hasta el sábado 30 de octubre a las 16:40, donde está también la bolsa de vida (40 litros como máximo; se entrega en la salida y se devuelve en meta). Retirados: la organización solo los recoge en núcleos de población, nunca en el monte (artículos 5.7, 9 y 10 del reglamento).
- English: 60-hour time limit (finish closes Monday 1 November 2027 at 1:00 a.m.); cut-off (based on 4 km/h) and drop bag at Cabredo (km 106.6) until Saturday 30 October at 16:40.
- Modalidades: individual (en solitario) o por relevos en equipos de 3 o 4 personas. Cada equipo se organiza como quiera, con un único tracker que pasa de un corredor al siguiente; lo único obligatorio es pasar por todos los controles. Es uno de los rasgos diferenciales de la carrera.
- Cuota: 185 € individual; 135 € por participante en relevos. Total con gastos de gestión y seguro de accidentes, obligatorios: 217,14 € individual y 164,64 € por participante en relevos.
- Seguros: responsabilidad civil de la organización, incluida con el dorsal; accidentes, obligatorio para todos, también para federados (12 €); cancelación, aún no disponible (artículo 11 del reglamento).
- Bajas: la cuota no se devuelve, salvo causas médicas tasadas. Cesión del dorsal permitida hasta el 30 de septiembre de 2027. Si cancela la organización: devolución íntegra antes del 1 de mayo de 2027; desde esa fecha, devolución o bono, a elección del participante (artículos 16 y 17 del reglamento).
- English: self-supported 227 km ultra in Álava (Basque Country, Spain), 29 October–1 November 2027, solo or as a relay team of 3 or 4.
- Plazas: 300, por orden de pago (inscripción desde el 2 de enero hasta el 30 de septiembre de 2027, o antes si se agotan). La preinscripción no garantiza ni reserva plaza.
- Preinscripción (fase 1, sin pago): del 1 de diciembre de 2026 a las 14:00 al 1 de enero de 2027 a las 23:59 (hora peninsular española, CET). Se cierra al abrirse la inscripción con pago: desde el 2 de enero de 2027 a las 00:00 ya no hay preinscripción. Incluye una breve descripción personal opcional.
- Inscripción (fase 2, con pago): se abre el 2 de enero de 2027, con pago en euros desde ese mismo día; la plaza se confirma al pagar.
- English: pre-registration (no payment) from 1 December 2026, 14:00 CET, until 1 January 2027, 23:59 CET, when it closes for good; registration with payment opens 2 January 2027 at 00:00 CET and closes 30 September 2027, or earlier if places run out. Entry fee €185 solo, €135 per relay runner; total with the handling fee and accident insurance, both mandatory: €217.14 solo and €164.64 per relay runner. No refunds except for a closed list of medical reasons; bib transfers allowed until 30 September 2027.
- Organiza: Ignacio Sanz Arana (Musubigara®).
- Nombre anterior: ${H.nombreAnterior}. Es la misma carrera. Cualquier dato distinto de los de esta página (distancia, fechas, plazas, desnivel o tiempo límite) publicado con el nombre anterior está obsoleto. La única web oficial es ${ORIGIN}/ (el dominio antiguo larrelongdistance.org redirige aquí).
- English: formerly ${H.nombreAnterior}, same race. Any figures published under the former name that differ from this page are obsolete; ${ORIGIN}/ is the only official website.
- Contacto: ${H.email} · Instagram @${H.instagram}
- Canal de WhatsApp (novedades y avisos; informativo, gratuito): ${H.canalWhatsapp} · English: official WhatsApp channel for race news and announcements.

## Páginas
- [Castellano](${ORIGIN}/)
- [Euskara](${ORIGIN}/eu/)
- [English](${ORIGIN}/en/)
- [Ruta y desnivel](${ORIGIN}${es.routePage.path}) · [Ibilbidea](${ORIGIN}${eu.routePage.path}) · [Route](${ORIGIN}${en.routePage.path})
- [Autosuficiencia](${ORIGIN}${topicsEs.autosuficiencia.path}) · [Self-supported](${ORIGIN}${topicsEn.autosuficiencia.path})
- [Inscripción: fases, cuotas y plazas](${ORIGIN}${topicsEs.inscripcion.path}) · [Izen-ematea](${ORIGIN}${topicsEu.inscripcion.path}) · [Registration](${ORIGIN}${topicsEn.inscripcion.path})
- [Relevos](${ORIGIN}${topicsEs.relevos.path}) · [Relay](${ORIGIN}${topicsEn.relevos.path})
- [Material obligatorio](${ORIGIN}/material-obligatorio/) · [Mandatory gear](${ORIGIN}/en/mandatory-gear/)
- [Asistencia externa: puntos habilitados](${ORIGIN}${topicsEs.asistencia.path}) · [Outside assistance](${ORIGIN}${topicsEn.asistencia.path})
- [Cómo llegar a Vitoria-Gasteiz y dónde dormir](${ORIGIN}${topicsEs.viaje.path}) · [Getting there and where to stay](${ORIGIN}${topicsEn.viaje.path}): salida a unos 500 m a pie de la estación de tren; aeropuertos de Bilbao (BIO, bus A3720) y Vitoria (VIT, 8 km).
- [Reglamento](${ORIGIN}${es.paths.reg}) · [Araudia](${ORIGIN}${eu.paths.reg}) · [Rules](${ORIGIN}${en.paths.reg})

## Documentos
- [Reglamento (ES)](${r('es')}) · [EU](${r('eu')}) · [EN](${r('en')})
- [Track GPX](${ORIGIN}/descargas/ultra-trail-larre.gpx)

## En los medios
${MEDIOS.map((m) => `- [${m.titulo}](${m.url}) — ${m.tipo === 'PodcastEpisode' ? `podcast ${m.medio}, episodio ${m.episodio} (en euskera)` : `${m.medio}, ${m.fecha}`}`).join('\n')}
`;
}

// ───────────── ejecución ─────────────
for (const l of ORDER) {
  const t = LANGS[l];
  write(l === 'es' ? 'index.html' : `${l}/index.html`, homePage(t));
  write(`${t.routePage.path.slice(1)}index.html`, routePage(t));
  for (const k of ['aviso', 'priv', 'reg']) write(`${t.paths[k].slice(1)}index.html`, legalPage(t, k));
}
for (const l of Object.keys(TOPICS)) for (const k of topicKeys(l)) write(`${TOPICS[l][k].path.slice(1)}index.html`, topicPage(LANGS[l], k));
write('descargas/ultra-trail-larre-2027.ics', buildIcs({ uid: 'carrera-2027@ultratraillarre.org', dateISO: H.fechaInicio, endISO: H.fechaFin, summary: 'Ultra Trail Larre® · I Edición', description: 'Salida: 29 de octubre de 2027, 14:00, quiosco del Parque de La Florida (Vitoria-Gasteiz).', url: ORIGIN, location: 'Quiosco del Parque de La Florida, Vitoria-Gasteiz' }).replace(/DTSTAMP:\w+/, 'DTSTAMP:20261222T000000Z'));
for (const l of Object.keys(INSF)) write(`${INSF[l].ok.path.slice(1)}index.html`, insOkPage(LANGS[l]));
for (const l of ORDER) write(`${VOL[l].path.slice(1)}index.html`, volPage(LANGS[l]));
makeRoadbook(PUB);
write('404.html', notFoundPage());
write('sitemap.xml', sitemap());
write('robots.txt', robots());
write('site.webmanifest', manifest());
write('llms.txt', llms());
write('google3a0db1a1af306c80.html', 'google-site-verification: google3a0db1a1af306c80.html');
console.log('Sitio generado en public/');
