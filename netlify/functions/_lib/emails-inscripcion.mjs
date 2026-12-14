// Correos de la inscripción con pago.
// El del corredor es una pieza visual con la estética de la web (arena, papel, granate, Inter + IBM Plex Mono):
// tablas y estilos en línea para Gmail, Outlook y móvil, más versión de texto plano y el .ics de la carrera.
// EU: primera pasada técnica, pendiente de revisión de Ignacio.
import { shell, rowsHtml, esc, MAIL_T } from './emails.mjs';
import { buildIcs, gcalUrl } from './ics.mjs';

const fmtEur = (cents) => (cents / 100).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const IVA = 21;
const desglose = (cents) => { const base = Math.round(cents / (1 + IVA / 100)); return { base, iva: cents - base }; };

// Paleta y tipografías del tema oscuro de ultratraillarre.org, el que se ve por defecto (public/assets/larre.css).
const C = { sand: '#0B0908', paper: '#17120F', card: '#0B0908', ink: '#F3EBDA', ink2: '#C2B7A1', line: '#3B3229', granate: '#E5565F', btn: '#A3202F', on: '#FBF6EA' };
const SANS = "'IBM Plex Mono','SFMono-Regular',Menlo,Consolas,'Courier New',monospace"; // la web usa IBM Plex Mono en titulares y texto
const MONO = "'IBM Plex Mono','SFMono-Regular',Menlo,Consolas,'Courier New',monospace";
const SITE = 'https://ultratraillarre.org';
const RACE = { start: '2027-10-29', end: '2027-10-31', km: 227, d: 5590, place: 'Quiosco del Parque de La Florida, Vitoria-Gasteiz', mail: 'ignacio@musubigara.org', ig: 'https://www.instagram.com/ultratraillarre/' };

const I = {
  es: {
    subject: (r) => `Estás dentro · ${r} · Ultra Trail Larre®`, pre: 'Plaza confirmada en la I Edición de Ultra Trail Larre®. Guarda este correo.', title: 'Inscripción confirmada',
    edition: 'I Edición · 2027', eyebrow: 'Plaza confirmada', hero: (n) => `Estás dentro, ${n}.`,
    intro: 'Hemos recibido tu pago y tu plaza en la I Edición de Ultra Trail Larre® está confirmada. 227 kilómetros en autosuficiencia por las sierras de Álava te esperan.',
    bib: 'Nº de inscripción', mode: 'Modalidad', solo: 'Individual', relay: 'Relevos', team: 'Equipo', shirt: 'Camiseta', fit: { hombre: 'hombre', mujer: 'mujer' }, start: 'Salida', startV: '29 OCT 2027',
    countdown: (n) => (n > 1 ? `Faltan ${n} días para la salida` : n === 1 ? 'Falta 1 día para la salida' : 'La salida es hoy'),
    facts: [['227 km', 'en autosuficiencia'], ['+5.590 m', 'de desnivel positivo'], ['29–31 OCT', 'La Florida · Vitoria-Gasteiz']],
    nextTitle: 'Tus próximos pasos',
    next: [['Acredita tu seguro', 'Hasta el 15 de octubre de 2027, responde a este correo con tu licencia federativa 2027 o el certificado de tu póliza. Sin seguro acreditado no hay dorsal (art. 11).'], ['Lee el reglamento', 'Al inscribirte has aceptado el reglamento y el Código Cero. Repásalo con calma: la navegación forma parte de la prueba.'], ['Guarda la fecha', 'Del 29 al 31 de octubre de 2027, salida y meta en el quiosco del Parque de La Florida (Vitoria-Gasteiz).'], ['Síguenos', 'Contamos todas las novedades de la carrera en Instagram, @ultratraillarre.']],
    btnCal: 'Añadir al calendario', btnIns: 'Acreditar mi seguro', btnRules: 'Leer el reglamento', insSubject: (r) => `Seguro · ${r}`,
    payTitle: 'Resumen del pago', fee: { individual: 'Inscripción individual', relevos: 'Inscripción en relevos' }, base: 'Base imponible', vat: `IVA (${IVA} %)`, ins: 'Seguro de día de la organización', insPend: 'Seguro de día · pendiente de precio (te lo cobraremos aparte)', total: 'Total pagado', method: 'Método de pago',
    given: 'Tus datos', name: 'Nombre y apellidos', doc: 'Documento', insDecl: 'Seguro declarado', insT: { licencia: 'Licencia federativa', poliza: 'Póliza privada', dia: 'Seguro de día de la organización' }, img: 'Uso de imagen', news: 'Novedades por correo', yes: 'Sí', no: 'No',
    help: '¿Algo no está bien o necesitas cambiar un dato? Responde a este correo citando tu número de inscripción.',
    nonRefund: 'La cuota no es reembolsable por baja voluntaria y no se admite la cesión del dorsal (art. 17).',
    calTitle: 'Ultra Trail Larre® · I Edición', calDesc: (r) => `Tu número de inscripción es ${r}. Salida y meta: quiosco del Parque de La Florida (Vitoria-Gasteiz).`,
    legal: 'Recibes este correo porque te has inscrito en Ultra Trail Larre® con esta dirección. Tratamos tus datos según nuestra política de privacidad:', rulesUrl: '/reglamento/'
  },
  eu: {
    subject: (r) => `Barruan zaude · ${r} · Ultra Trail Larre®`, pre: 'Plaza berretsita Ultra Trail Larre®-ren I. Edizioan. Gorde mezu hau.', title: 'Izen-ematea berretsita',
    edition: 'I. Edizioa · 2027', eyebrow: 'Plaza berretsita', hero: (n) => `Barruan zaude, ${n}.`,
    intro: 'Zure ordainketa jaso dugu eta Ultra Trail Larre®-ren I. Edizioko zure plaza berretsita dago. Arabako mendilerroetan zehar 227 kilometro autonomian zain dituzu.',
    bib: 'Izen-emate zenbakia', mode: 'Modalitatea', solo: 'Bakarka', relay: 'Erreleboka', team: 'Taldea', shirt: 'Kamiseta', fit: { hombre: 'gizonezkoa', mujer: 'emakumezkoa' }, start: 'Irteera', startV: '2027 URR 29',
    countdown: (n) => (n > 1 ? `${n} egun falta dira irteerarako` : n === 1 ? 'Egun 1 falta da irteerarako' : 'Gaur da irteera'),
    facts: [['227 km', 'autonomian'], ['+5.590 m', 'desnibel positibo'], ['URR 29–31', 'La Florida · Vitoria-Gasteiz']],
    nextTitle: 'Zure hurrengo urratsak',
    next: [['Egiaztatu zure asegurua', '2027ko urriaren 15a baino lehen, erantzun mezu honi zure 2027ko federazio-lizentzia edo polizaren ziurtagiria erantsiz. Aseguru egiaztaturik gabe ez dago dortsalik (11. art.).'], ['Irakurri araudia', 'Izena ematean araudia eta Zero Kodea onartu dituzu. Berrikusi lasai: nabigazioa probaren parte da.'], ['Gorde data', '2027ko urriaren 29tik 31ra; irteera eta helmuga La Florida parkeko kioskoan (Vitoria-Gasteiz).'], ['Jarraitu gaitzazu', 'Lasterketaren berri guztiak Instagramen ematen ditugu, @ultratraillarre.']],
    btnCal: 'Egutegira gehitu', btnIns: 'Nire asegurua egiaztatu', btnRules: 'Araudia irakurri', insSubject: (r) => `Asegurua · ${r}`,
    payTitle: 'Ordainketaren laburpena', fee: { individual: 'Izen-ematea bakarka', relevos: 'Izen-ematea erreleboka' }, base: 'Zerga-oinarria', vat: `BEZa (% ${IVA})`, ins: 'Antolakuntzaren eguneko asegurua', insPend: 'Eguneko asegurua · prezioa zehazteko (aparte kobratuko dizugu)', total: 'Ordaindutakoa guztira', method: 'Ordainketa-modua',
    given: 'Zure datuak', name: 'Izen-abizenak', doc: 'Agiria', insDecl: 'Adierazitako asegurua', insT: { licencia: 'Federazio-lizentzia', poliza: 'Poliza pribatua', dia: 'Antolakuntzaren eguneko asegurua' }, img: 'Irudiaren erabilera', news: 'Berriak posta bidez', yes: 'Bai', no: 'Ez',
    help: 'Zerbait ez dago ondo edo daturen bat aldatu behar duzu? Erantzun mezu honi zure izen-emate zenbakia aipatuz.',
    nonRefund: 'Kuota ez da itzultzen norberak uko eginez gero, eta ezin da dortsala beste bati laga (17. art.).',
    calTitle: 'Ultra Trail Larre® · I. Edizioa', calDesc: (r) => `Zure izen-emate zenbakia ${r} da. Irteera eta helmuga: La Florida parkeko kioskoa (Vitoria-Gasteiz).`,
    legal: 'Mezu hau jasotzen duzu helbide honekin Ultra Trail Larre®-n izena eman duzulako. Zure datuak gure pribatutasun-politikaren arabera tratatzen ditugu:', rulesUrl: '/eu/araudia/'
  },
  en: {
    subject: (r) => `You're in · ${r} · Ultra Trail Larre®`, pre: 'Your place in the 1st Edition of Ultra Trail Larre® is confirmed. Keep this email.', title: 'Registration confirmed',
    edition: '1st Edition · 2027', eyebrow: 'Place confirmed', hero: (n) => `You're in, ${n}.`,
    intro: 'We have received your payment and your place in the 1st Edition of Ultra Trail Larre® is confirmed. 227 self-supported kilometres across the mountains of Álava are waiting for you.',
    bib: 'Registration no.', mode: 'Category', solo: 'Solo', relay: 'Relay', team: 'Team', shirt: 'T-shirt', fit: { hombre: 'men', mujer: 'women' }, start: 'Start', startV: '29 OCT 2027',
    countdown: (n) => (n > 1 ? `${n} days to the start` : n === 1 ? '1 day to the start' : 'Race day is today'),
    facts: [['227 km', 'self-supported'], ['+5,590 m', 'elevation gain'], ['29–31 OCT', 'La Florida · Vitoria-Gasteiz']],
    nextTitle: 'Your next steps',
    next: [['Prove your insurance', 'By 15 October 2027, reply to this email with your 2027 federation licence or your policy certificate. No proven insurance, no bib (art. 11).'], ['Read the rules', 'You accepted the rules and the Zero Code when registering. Read them calmly: navigation is part of the race.'], ['Save the date', '29–31 October 2027, start and finish at the kiosk in La Florida Park (Vitoria-Gasteiz).'], ['Follow us', 'We share all race news on Instagram, @ultratraillarre.']],
    btnCal: 'Add to calendar', btnIns: 'Prove my insurance', btnRules: 'Read the rules', insSubject: (r) => `Insurance · ${r}`,
    payTitle: 'Payment summary', fee: { individual: 'Solo registration', relevos: 'Relay registration' }, base: 'Taxable base', vat: `VAT (${IVA}%)`, ins: 'Organisation day insurance', insPend: 'Day insurance · price to be confirmed (charged separately)', total: 'Total paid', method: 'Payment method',
    given: 'Your details', name: 'Full name', doc: 'ID document', insDecl: 'Insurance declared', insT: { licencia: 'Federation licence', poliza: 'Private policy', dia: 'Organisation day insurance' }, img: 'Image use', news: 'News by email', yes: 'Yes', no: 'No',
    help: 'Something not right, or need to change a detail? Reply to this email quoting your registration number.',
    nonRefund: 'The fee is not refundable if you withdraw, and bibs cannot be transferred (art. 17).',
    calTitle: 'Ultra Trail Larre® · 1st Edition', calDesc: (r) => `Your registration number is ${r}. Start and finish: kiosk in La Florida Park (Vitoria-Gasteiz).`,
    legal: 'You are receiving this email because you registered for Ultra Trail Larre® with this address. We process your data according to our privacy policy:', rulesUrl: '/en/rules/'
  }
};

/** Días que faltan hasta la salida (hora de Madrid, al enviar el correo). */
export const daysToStart = (now = new Date()) => {
  const today = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Madrid' }));
  const t0 = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.max(0, Math.round((Date.parse(RACE.start + 'T00:00:00Z') - t0) / 864e5));
};
const docMask = (d) => (d ? `${'•'.repeat(Math.max(0, d.length - 3))}${d.slice(-3)}` : '');

const btn = (href, label, primary) => `<td class="btnc" style="padding:0 8px 10px 0"><a href="${esc(href)}" style="display:inline-block;padding:13px 20px;border-radius:999px;font:700 14px/1 ${SANS};text-decoration:none;${primary ? `background:${C.btn};color:${C.on};border:1.5px solid ${C.btn}` : `background:${C.paper};color:${C.ink};border:1.5px solid ${C.ink}`}">${esc(label)}</a></td>`;
const kv = (rows) => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows.map(([k, v, strong]) => `<tr><td style="padding:9px 0;border-top:1px solid ${C.line};font:400 13px/1.5 ${MONO};color:${C.ink2};text-transform:uppercase;letter-spacing:.5px">${esc(k)}</td><td align="right" style="padding:9px 0;border-top:1px solid ${C.line};font:${strong ? 800 : 500} ${strong ? 17 : 14}px/1.5 ${strong ? SANS : MONO};color:${C.ink}">${esc(v)}</td></tr>`).join('')}</table>`;

export function insRunnerEmail(lang, r, now = new Date()) {
  const L = lang in I ? lang : 'es';
  const t = I[L]; const base = MAIL_T[L] || MAIL_T.es;
  const cuota = r.importeCuota ?? (r.importe - (r.importeSeguro || 0));
  const { base: b, iva } = desglose(cuota);
  const pay = [[t.fee[r.modalidad] || t.fee.individual, fmtEur(cuota)], [`· ${t.base}`, fmtEur(b)], [`· ${t.vat}`, fmtEur(iva)]];
  if (r.importeSeguro) pay.push([t.ins, fmtEur(r.importeSeguro)]);
  pay.push([t.total, fmtEur(r.importe), true]);
  if (r.metodo) pay.push([t.method, r.metodo]);
  const data = [[t.name, `${r.nombre} ${r.apellidos}`], [t.doc, docMask(r.documento)], [t.mode, r.modalidad === 'relevos' ? `${t.relay} · ${t.team} «${r.equipo}»` : t.solo], [t.shirt, r.talla ? `${r.talla} · ${t.fit[r.corte] || ''}` : '—'], [t.insDecl, t.insT[r.seguro] + (r.seguroEntidad ? ` · ${r.seguroEntidad} · ${r.seguroNumero}` : '')], [t.img, r.permisoImagen ? t.yes : t.no], [t.news, r.novedades ? t.yes : t.no]];
  const days = daysToStart(now);
  const calArgs = { dateISO: RACE.start, endISO: RACE.end, summary: t.calTitle, description: t.calDesc(r.ref), url: SITE + (base.home || '/'), location: RACE.place };
  const gcal = gcalUrl(calArgs);
  const ics = buildIcs({ uid: `larre-carrera-${r.ref}@ultratraillarre.org`, ...calArgs });
  const mailIns = `mailto:${RACE.mail}?subject=${encodeURIComponent(t.insSubject(r.ref))}`;
  const team = r.modalidad === 'relevos' ? `${t.relay} · ${r.equipo}` : t.solo;
  const cell = (k, v) => `<td valign="top" width="33%" style="padding:12px 10px 14px;border-left:1px solid ${C.line}"><div style="font:500 10px/1.3 ${MONO};letter-spacing:1px;text-transform:uppercase;color:${C.ink2}">${esc(k)}</div><div style="padding-top:4px;font:700 14px/1.3 ${SANS};color:${C.ink}">${esc(v)}</div></td>`;

  const html = `<!doctype html><html lang="${L}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>${esc(t.title)}</title>
<style>@media (max-width:520px){.px{padding-left:20px!important;padding-right:20px!important}.hero{font-size:30px!important}.bibn{font-size:24px!important;letter-spacing:2px!important}.fact{display:block!important;width:auto!important;border-left:0!important;border-top:1px solid ${C.line}!important}.fact1{border-top:0!important}.btnc{display:block!important;padding:0 0 10px!important}.btnc a{display:block!important;text-align:center!important}.btnt{width:100%!important}}</style></head>
<body style="margin:0;padding:0;background:${C.sand};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.sand}">${esc(t.pre)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.sand}"><tr><td align="center" style="padding:24px 10px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.paper};border:1px solid ${C.line};border-radius:14px;overflow:hidden">
<tr><td style="background:${C.btn};padding:14px 32px" class="px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="font:700 13px/1 ${MONO};letter-spacing:2px;color:${C.on};text-transform:uppercase">Ultra Trail Larre®</td><td align="right" style="font:500 11px/1 ${MONO};letter-spacing:1px;color:${C.on};text-transform:uppercase">${esc(t.edition)}</td></tr></table></td></tr>
<tr><td class="px" style="padding:34px 32px 6px"><div style="font:600 12px/1 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${C.granate}">[ ${esc(t.eyebrow)} ]</div>
<h1 class="hero" style="margin:14px 0 12px;font:800 38px/1.05 ${SANS};letter-spacing:-.5px;color:${C.ink}">${esc(t.hero(r.nombre))}</h1>
<p style="margin:0;font:400 16px/1.6 ${SANS};color:${C.ink2}">${esc(t.intro)}</p></td></tr>
<tr><td class="px" style="padding:24px 32px 4px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:2px solid ${C.ink};border-radius:12px;background:${C.card}">
<tr><td colspan="3" style="background:${C.ink};padding:9px 16px;border-radius:9px 9px 0 0;font:600 11px/1 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${C.sand}">${esc(t.bib)}</td></tr>
<tr><td colspan="3" align="center" style="padding:22px 12px 18px"><div class="bibn" style="font:700 32px/1 ${MONO};letter-spacing:4px;color:${C.ink}">${esc(r.ref)}</div></td></tr>
<tr><td colspan="3" style="border-top:1.5px dashed ${C.line};font-size:0;line-height:0">&nbsp;</td></tr>
<tr>${cell(t.mode, team).replace(`border-left:1px solid ${C.line}`, 'border-left:0')}${cell(t.shirt, r.talla ? `${r.talla} · ${t.fit[r.corte] || ''}` : '—')}${cell(t.start, t.startV)}</tr>
</table></td></tr>
<tr><td class="px" align="center" style="padding:22px 32px 6px"><div style="font:800 44px/1 ${SANS};color:${C.granate};letter-spacing:-1px">${days}</div><div style="padding-top:6px;font:600 12px/1.3 ${MONO};letter-spacing:1.5px;text-transform:uppercase;color:${C.ink2}">${esc(t.countdown(days))}</div></td></tr>
<tr><td class="px" style="padding:22px 32px 4px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1.5px solid ${C.ink};border-bottom:1.5px solid ${C.ink}"><tr>${t.facts.map(([v, k], i) => `<td class="fact${i ? '' : ' fact1'}" valign="top" width="33%" style="padding:14px 10px;${i ? `border-left:1px solid ${C.line};` : ''}"><div style="font:800 20px/1.1 ${SANS};color:${C.ink}">${esc(v)}</div><div style="padding-top:4px;font:400 11px/1.4 ${MONO};color:${C.ink2};text-transform:uppercase;letter-spacing:.5px">${esc(k)}</div></td>`).join('')}</tr></table></td></tr>
<tr><td class="px" style="padding:28px 32px 4px"><div style="font:700 13px/1 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${C.ink}">${esc(t.nextTitle)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:12px">${t.next.map(([h, p], i) => `<tr><td valign="top" width="52" style="padding:12px 0;border-top:1px solid ${C.line};font:700 14px/1.4 ${MONO};color:${C.granate}">[${String(i + 1).padStart(2, '0')}]</td><td valign="top" style="padding:12px 0;border-top:1px solid ${C.line}"><div style="font:700 15px/1.4 ${SANS};color:${C.ink}">${esc(h)}</div><div style="padding-top:3px;font:400 14px/1.6 ${SANS};color:${C.ink2}">${esc(p)}</div></td></tr>`).join('')}</table></td></tr>
<tr><td class="px" style="padding:18px 32px 4px"><table role="presentation" class="btnt" cellpadding="0" cellspacing="0" border="0"><tr>${btn(gcal, t.btnCal, true)}${btn(mailIns, t.btnIns)}${btn(SITE + t.rulesUrl, t.btnRules)}</tr></table></td></tr>
<tr><td class="px" style="padding:24px 32px 4px"><div style="padding:18px 20px;background:${C.card};border:1px solid ${C.line};border-radius:12px"><div style="font:700 13px/1 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${C.ink};padding-bottom:8px">${esc(t.payTitle)}</div>${kv(pay)}${r.seguroPendiente ? `<p style="margin:10px 0 0;font:400 13px/1.5 ${SANS};color:${C.ink2}">${esc(t.insPend)}</p>` : ''}<p style="margin:10px 0 0;font:400 12px/1.5 ${SANS};color:${C.ink2}">${esc(t.nonRefund)}</p></div></td></tr>
<tr><td class="px" style="padding:24px 32px 4px"><div style="font:700 13px/1 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${C.ink};padding-bottom:8px">${esc(t.given)}</div>${kv(data)}</td></tr>
<tr><td class="px" style="padding:22px 32px 30px;font:400 14px/1.7 ${SANS};color:${C.ink2}">${esc(t.help)}<br><br><span style="color:${C.ink}">${esc(base.sign)}<br><strong>Ultra Trail Larre®</strong></span><br><a href="${SITE}${base.home || '/'}" style="color:${C.granate}">ultratraillarre.org</a> · <a href="${RACE.ig}" style="color:${C.granate}">@ultratraillarre</a></td></tr>
</table>
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px"><tr><td class="px" style="padding:16px 32px;font:400 12px/1.5 ${SANS};color:${C.ink2}">${esc(t.legal)} <a href="${SITE}${base.priv}" style="color:${C.granate}">ultratraillarre.org${esc(base.priv)}</a></td></tr></table>
</td></tr></table></body></html>`;

  const text = [t.hero(r.nombre), '', t.intro, '', `${t.bib}: ${r.ref}`, `${t.mode}: ${team}`, `${t.shirt}: ${r.talla ? `${r.talla} · ${t.fit[r.corte] || ''}` : '—'}`, '', `${days} · ${t.countdown(days)}`, '', t.nextTitle, ...t.next.map(([h, p], i) => `${i + 1}. ${h}: ${p}`), '', `${t.btnCal}: ${gcal}`, `${t.btnRules}: ${SITE}${t.rulesUrl}`, '', t.payTitle, ...pay.map(([k, v]) => `${k}: ${v}`), ...(r.seguroPendiente ? [t.insPend] : []), t.nonRefund, '', t.given, ...data.map(([k, v]) => `${k}: ${v}`), '', t.help, '', base.sign, 'Ultra Trail Larre®', SITE + (base.home || '/'), '', `${t.legal} ${SITE}${base.priv}`].join('\n');
  const attachments = [{ filename: 'ultra-trail-larre-2027.ics', content: Buffer.from(ics, 'utf8').toString('base64') }];
  return { subject: t.subject(r.ref), html, text, attachments };
}

// Aviso interno (para Ignacio), siempre en castellano y con todos los datos.
const CONOCIO = { instagram: 'Instagram', 'otras-redes': 'Otras redes sociales', buscador: 'Google u otro buscador', amigos: 'Amigos o compañeros', club: 'Su club', prensa: 'Prensa, radio o pódcast', carrera: 'Otra carrera o feria', otro: 'Otro' };
export function insInternal(r, extra = {}) {
  const seg = { licencia: 'Licencia federativa', poliza: 'Póliza privada', dia: r.seguroPendiente ? 'Seguro de día · ⚠ PENDIENTE DE COBRO (sin precio al inscribirse)' : 'Seguro de día (cobrado en la inscripción)' }[r.seguro];
  const cuota = r.importeCuota ?? ((r.importe || 0) - (r.importeSeguro || 0));
  const { base, iva } = desglose(cuota);
  const rows = [['Nº inscripción', r.ref], ['Estado', r.estado + (r.exceso ? ' · ⚠ SUPERA EL CUPO DE PLAZAS' : '')], ['Importe total', fmtEur(r.importe || 0)], ['Cuota (IVA incl.)', `${fmtEur(cuota)} · base ${fmtEur(base)} + IVA ${fmtEur(iva)}`], ['Seguro de día cobrado', r.importeSeguro ? fmtEur(r.importeSeguro) : '—'], ['Método de pago', r.metodo || '—'], ['Pago Stripe', r.paymentIntent || '—'], ['Código preinscripción', r.codigo || '— (sin preinscripción)'], ['Idioma', (r.lang || 'es').toUpperCase()], ['Modalidad', r.modalidad === 'relevos' ? `Relevos · equipo «${r.equipo}»` : 'Individual'], ['Camiseta', r.talla ? `${r.talla} · ${r.corte}` : '—'], ['Nombre', r.nombre], ['Apellidos', r.apellidos], ['Documento', r.documento], ['Nacimiento', `${r.nacimiento} (${r.edad} años el día de la prueba)`], ['Sexo', r.sexo], ['Correo', r.email], ['Teléfono', r.telefono], ['País', r.pais], ['Contacto de emergencia', `${r.emergenciaNombre} · ${r.emergenciaTelefono}`], ['Club', r.club || '—'], ['Seguro', seg + (r.seguroEntidad ? ` · ${r.seguroEntidad} · ${r.seguroNumero}` : '')], ['Cómo nos conoció', (CONOCIO[r.conocio] || '—') + (r.conocioDetalle ? ` · ${r.conocioDetalle}` : '')], ['Permiso de imagen', r.permisoImagen ? 'Sí' : 'No'], ['Novedades por correo', r.novedades ? 'Sí' : 'No'], ['Observaciones', r.observaciones || '—'], ['Plazas pagadas', String(extra.paid ?? '—')], ['Pagada', r.pagada || '—']];
  const title = extra.title || `Nueva inscripción pagada · ${r.ref}`;
  const html = shell('es', { title, pre: `${r.nombre} ${r.apellidos}`, body: `${extra.note ? `<p style="margin:0 0 10px"><strong>${esc(extra.note)}</strong></p>` : ''}<p style="margin:0 0 10px">Responde a este correo para escribir directamente a ${esc(r.nombre)}.</p>${rowsHtml(rows)}`, legal: 'Aviso interno de ultratraillarre.org.' });
  return { subject: `${title} · ${r.nombre} ${r.apellidos}`, html, text: [extra.note || '', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n') };
}
export { fmtEur, CONOCIO };
