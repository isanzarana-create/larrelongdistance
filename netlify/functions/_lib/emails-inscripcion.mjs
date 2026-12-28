// Correos de la inscripción con pago.
// El del corredor es una pieza visual con la estética de la web (negro, crema, granate; Inter 800 + IBM Plex Mono):
// cabecera animada con la ruta real, dorsal con nº de inscripción, cuenta atrás, perfil y imagen para stories.
// Tablas y estilos en línea para Gmail, Apple Mail, Outlook y móvil; versión de texto plano y el .ics de la carrera.
// Las imágenes se sirven desde public/correo/ (tools/make-mail-assets.py); Outlook de escritorio ve el 1.er fotograma del GIF, que es la composición completa.
// EU: primera pasada técnica, pendiente de revisión de Ignacio.
import { shell, rowsHtml, esc, MAIL_T } from './emails.mjs';
import { buildIcs, gcalUrl } from './ics.mjs';

const fmtEur = (cents) => (cents / 100).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
const IVA = 21;
const desglose = (cents) => { const base = Math.round(cents / (1 + IVA / 100)); return { base, iva: cents - base }; };

// Paleta y tipografías del tema oscuro de ultratraillarre.org, el que se ve por defecto (public/assets/larre.css).
const C = { sand: '#0B0908', paper: '#17120F', card: '#0B0908', ink: '#F3EBDA', ink2: '#C2B7A1', line: '#3B3229', granate: '#E5565F', btn: '#A3202F', on: '#FBF6EA', bib: '#F3EBDA', bibInk: '#1F1915', bibInk2: '#4B4036' };
const SANS = "'IBM Plex Mono','SFMono-Regular',Menlo,Consolas,'Courier New',monospace"; // la web usa IBM Plex Mono en titulares y texto
const MONO = "'IBM Plex Mono','SFMono-Regular',Menlo,Consolas,'Courier New',monospace";
const DISPLAY = "Inter,'Helvetica Neue',Helvetica,Arial,sans-serif"; // el rótulo gigante de la portada (Inter 800)
const SITE = 'https://ultratraillarre.org';
// Recursos gráficos del correo (public/correo/, generados con tools/make-mail-assets.py). Subir ASSETS_V al regenerarlos.
const ASSETS = `${SITE}/correo`; const ASSETS_V = '3';
// En el ensayo (claves de prueba) la dirección es otra: así Gmail no guarda en caché, con la dirección definitiva, una imagen anterior a la publicación.
const asset = (f) => `${ASSETS}/${f}?v=${ASSETS_V}${/^[sr]k_test_/.test(process.env.STRIPE_SECRET_KEY || '') ? '-ensayo' : ''}`;
const RACE = { start: '2027-10-29', end: '2027-11-01', km: 227, d: 5590, plazas: 300, place: 'Quiosco del Parque de La Florida, Vitoria-Gasteiz', mail: 'ignacio@musubigara.org', ig: 'https://www.instagram.com/ultratraillarre/' };

const I = {
  es: {
    subject: (r) => `Estás dentro · ${r} · Ultra Trail Larre®`, pre: 'Plaza confirmada en la I Edición de Ultra Trail Larre®. Guarda este correo.', title: 'Inscripción confirmada',
    edition: 'I Edición · 2027', eyebrow: 'Plaza confirmada', hero: (n) => `Estás dentro, ${n}.`,
    intro: 'Hemos recibido tu pago y tu plaza en la I Edición de Ultra Trail Larre® está confirmada. 227 kilómetros en autosuficiencia por las sierras de Álava te esperan.',
    bib: 'Nº de inscripción', mode: 'Modalidad', solo: 'Individual', relay: 'Relevos', team: 'Equipo', shirt: 'Camiseta', fit: { hombre: 'hombre', mujer: 'mujer' }, start: 'Salida', startV: '29 OCT 2027',
    countdown: (n) => (n > 1 ? `Faltan ${n} días para la salida` : n === 1 ? 'Falta 1 día para la salida' : 'La salida es hoy'),
    facts: [['227 km', 'en autosuficiencia'], ['+5.590 m', 'de desnivel positivo'], ['29 OCT–1 NOV', 'La Florida · Vitoria-Gasteiz']],
    nextTitle: 'Tus próximos pasos',
    next: [['Acredita tu responsabilidad civil', 'Hasta el 15 de octubre de 2027, responde a este correo con tu licencia federativa 2027 o el certificado de tu póliza. Sin seguros no hay dorsal (art. 11).'], ['Lee el reglamento', 'Al inscribirte has aceptado el reglamento y el Código Cero. Repásalo con calma: la navegación forma parte de la prueba.'], ['Guarda la fecha', 'Del 29 de octubre al 1 de noviembre de 2027, salida y meta en el quiosco del Parque de La Florida (Vitoria-Gasteiz).'], ['Síguenos', 'Contamos todas las novedades de la carrera en Instagram, @ultratraillarre.']],
    btnCal: 'Añadir al calendario', btnIns: 'Acreditar mi seguro', btnRules: 'Leer el reglamento', insSubject: (r) => `Seguro · ${r}`,
    payTitle: 'Resumen del pago', fee: { individual: 'Inscripción individual', relevos: 'Inscripción en relevos' }, mgmt: 'Gastos de gestión', base: 'Base imponible', vat: `IVA (${IVA} %)`, ins: 'Seguro individual de accidentes (Belsue)', insCan: 'Seguro de cancelación (Belsue)', insPend: 'Falta el seguro individual de accidentes (Belsue), obligatorio: aún no tiene precio. Te lo comunicaremos por correo y se paga aparte. Sin ese seguro no hay dorsal (art. 11).', total: 'Total pagado', method: 'Método de pago',
    given: 'Tus datos', name: 'Nombre y apellidos', doc: 'Documento', insDecl: 'Responsabilidad civil declarada', insT: { licencia: 'Licencia federativa', poliza: 'Póliza privada' }, img: 'Uso de imagen', news: 'Novedades por correo', yes: 'Sí', no: 'No',
    help: '¿Algo no está bien o necesitas cambiar un dato? Responde a este correo citando tu número de inscripción.',
    nonRefund: 'La cuota no se devuelve, salvo por las causas médicas del art. 17. Puedes ceder tu dorsal hasta el 30 de septiembre de 2027 por el procedimiento oficial (art. 17).',
    calTitle: 'Ultra Trail Larre® · I Edición', calDesc: (r) => `Tu número de inscripción es ${r}. Salida y meta: quiosco del Parque de La Florida (Vitoria-Gasteiz).`,
    legal: 'Recibes este correo porque te has inscrito en Ultra Trail Larre® con esta dirección. Tratamos tus datos según nuestra política de privacidad:', rulesUrl: '/reglamento/'
  },
  eu: {
    subject: (r) => `Barruan zaude · ${r} · Ultra Trail Larre®`, pre: 'Plaza berretsita Ultra Trail Larre®-ren I. Edizioan. Gorde mezu hau.', title: 'Izen-ematea berretsita',
    edition: 'I. Edizioa · 2027', eyebrow: 'Plaza berretsita', hero: (n) => `Barruan zaude, ${n}.`,
    intro: 'Zure ordainketa jaso dugu eta Ultra Trail Larre®-ren I. Edizioko zure plaza berretsita dago. Arabako mendilerroetan zehar 227 kilometro autonomian zain dituzu.',
    bib: 'Izen-emate zenbakia', mode: 'Modalitatea', solo: 'Bakarka', relay: 'Erreleboka', team: 'Taldea', shirt: 'Kamiseta', fit: { hombre: 'gizonezkoa', mujer: 'emakumezkoa' }, start: 'Irteera', startV: '2027 URR 29',
    countdown: (n) => (n > 1 ? `${n} egun falta dira irteerarako` : n === 1 ? 'Egun 1 falta da irteerarako' : 'Gaur da irteera'),
    facts: [['227 km', 'autonomian'], ['+5.590 m', 'desnibel positibo'], ['URR 29–AZA 1', 'La Florida · Vitoria-Gasteiz']],
    nextTitle: 'Zure hurrengo urratsak',
    next: [['Egiaztatu zure erantzukizun zibila', '2027ko urriaren 15era arte (egun hori barne), erantzun mezu honi zure 2027ko federazio-lizentzia edo polizaren ziurtagiria erantsiz. Asegururik gabe ez dago dortsalik (11. art.).'], ['Irakurri araudia', 'Izena ematean araudia eta Zero Kodea onartu dituzu. Berrikusi lasai: nabigazioa probaren parte da.'], ['Gorde data', '2027ko urriaren 29tik azaroaren 1era; irteera eta helmuga La Florida parkeko kioskoan (Vitoria-Gasteiz).'], ['Jarraitu gaitzazu', 'Lasterketaren berri guztiak Instagramen ematen ditugu, @ultratraillarre.']],
    btnCal: 'Egutegira gehitu', btnIns: 'Nire asegurua egiaztatu', btnRules: 'Araudia irakurri', insSubject: (r) => `Asegurua · ${r}`,
    payTitle: 'Ordainketaren laburpena', fee: { individual: 'Izen-ematea bakarka', relevos: 'Izen-ematea erreleboka' }, mgmt: 'Kudeaketa-gastuak', base: 'Zerga-oinarria', vat: `BEZa (% ${IVA})`, ins: 'Banakako istripu-asegurua (Belsue)', insCan: 'Ezeztapen-asegurua (Belsue)', insPend: 'Banakako istripu-asegurua (Belsue) falta da, nahitaezkoa: oraindik ez du preziorik. Posta elektronikoz jakinaraziko dizugu eta aparte ordaintzen da. Aseguru hori gabe ez dago dortsalik (11. art.).', total: 'Ordaindutakoa guztira', method: 'Ordainketa-modua',
    given: 'Zure datuak', name: 'Izen-abizenak', doc: 'Agiria', insDecl: 'Adierazitako erantzukizun zibila', insT: { licencia: 'Federazio-lizentzia', poliza: 'Poliza pribatua' }, img: 'Irudiaren erabilera', news: 'Berriak posta bidez', yes: 'Bai', no: 'Ez',
    help: 'Zerbait ez dago ondo edo daturen bat aldatu behar duzu? Erantzun mezu honi zure izen-emate zenbakia aipatuz.',
    nonRefund: 'Kuota ez da itzultzen, 17. artikuluko arrazoi medikoengatik izan ezik. Dortsala beste bati laga diezaiokezu 2027ko irailaren 30era arte, prozedura ofizialaren bidez (17. art.).',
    calTitle: 'Ultra Trail Larre® · I. Edizioa', calDesc: (r) => `Zure izen-emate zenbakia ${r} da. Irteera eta helmuga: La Florida parkeko kioskoa (Vitoria-Gasteiz).`,
    legal: 'Mezu hau jasotzen duzu helbide honekin Ultra Trail Larre®-n izena eman duzulako. Zure datuak gure pribatutasun-politikaren arabera tratatzen ditugu:', rulesUrl: '/eu/araudia/'
  },
  en: {
    subject: (r) => `You're in · ${r} · Ultra Trail Larre®`, pre: 'Your place in the 1st Edition of Ultra Trail Larre® is confirmed. Keep this email.', title: 'Registration confirmed',
    edition: '1st Edition · 2027', eyebrow: 'Place confirmed', hero: (n) => `You're in, ${n}.`,
    intro: 'We have received your payment and your place in the 1st Edition of Ultra Trail Larre® is confirmed. 227 self-supported kilometres across the mountains of Álava are waiting for you.',
    bib: 'Registration no.', mode: 'Category', solo: 'Solo', relay: 'Relay', team: 'Team', shirt: 'T-shirt', fit: { hombre: 'men', mujer: 'women' }, start: 'Start', startV: '29 OCT 2027',
    countdown: (n) => (n > 1 ? `${n} days to the start` : n === 1 ? '1 day to the start' : 'Race day is today'),
    facts: [['227 km', 'self-supported'], ['+5,590 m', 'elevation gain'], ['29 OCT–1 NOV', 'La Florida · Vitoria-Gasteiz']],
    nextTitle: 'Your next steps',
    next: [['Prove your liability insurance', 'By 15 October 2027, reply to this email with your 2027 federation licence or your policy certificate. No insurance, no bib (art. 11).'], ['Read the rules', 'You accepted the rules and the Zero Code when registering. Read them calmly: navigation is part of the race.'], ['Save the date', '29 October–1 November 2027, start and finish at the kiosk in La Florida Park (Vitoria-Gasteiz).'], ['Follow us', 'We share all race news on Instagram, @ultratraillarre.']],
    btnCal: 'Add to calendar', btnIns: 'Prove my insurance', btnRules: 'Read the rules', insSubject: (r) => `Insurance · ${r}`,
    payTitle: 'Payment summary', fee: { individual: 'Solo registration', relevos: 'Relay registration' }, mgmt: 'Handling fee', base: 'Taxable base', vat: `VAT (${IVA}%)`, ins: 'Individual accident insurance (Belsue)', insCan: 'Cancellation insurance (Belsue)', insPend: 'Still to pay: the mandatory individual accident insurance (Belsue), which has no price yet. We will email you the price and it is paid separately. Without it there is no bib (art. 11).', total: 'Total paid', method: 'Payment method',
    given: 'Your details', name: 'Full name', doc: 'ID document', insDecl: 'Liability insurance declared', insT: { licencia: 'Federation licence', poliza: 'Private policy' }, img: 'Image use', news: 'News by email', yes: 'Yes', no: 'No',
    help: 'Something not right, or need to change a detail? Reply to this email quoting your registration number.',
    nonRefund: 'The fee is not refundable, except for the medical reasons in art. 17. You can transfer your bib until 30 September 2027 through the official procedure (art. 17).',
    calTitle: 'Ultra Trail Larre® · 1st Edition', calDesc: (r) => `Your registration number is ${r}. Start and finish: kiosk in La Florida Park (Vitoria-Gasteiz).`,
    legal: 'You are receiving this email because you registered for Ultra Trail Larre® with this address. We process your data according to our privacy policy:', rulesUrl: '/en/rules/'
  }
};

/** Días que faltan hasta la salida (hora de Madrid, al enviar el correo). */

// Textos de la pieza visual (cabecera, dorsal, cuenta atrás, ruta, stories).
const X = {
  es: {
    heroAlt: 'Estás dentro. Ultra Trail Larre®, I Edición: 227 km y +5.590 m de desnivel, del 29 de octubre al 1 de noviembre de 2027.',
    lead: (n) => `${n}, ya es oficial.`,
    intro: 'Hemos recibido tu pago y tu plaza en la I Edición de Ultra Trail Larre® está confirmada. Solo tú, un tracker y tu brevet: 227 kilómetros en autosuficiencia por las sierras de Álava.',
    bibBand: 'Ultra Trail Larre® · I Edición', bibNo: 'Inscripción nº', of: (n) => `de ${n} plazas`, ref: 'Referencia',
    bibNote: 'Esto aún no es tu dorsal: lo será cuando tengas los seguros en regla (art. 11).',
    days: 'días para la salida', day1: 'día para la salida', day0: 'Hoy es la salida', when: '29.10.2027 · La Florida · Vitoria-Gasteiz',
    routeTitle: 'La ruta', routeAlt: 'Perfil de desnivel de Ultra Trail Larre® con los controles de Peñacerrada, Laguardia, Campezo y Agurain.',
    routeText: 'Controles de paso confirmados hasta hoy: Peñacerrada, Laguardia, Campezo y Agurain. Sin señalización: la navegación forma parte de la prueba.', routeBtn: 'Ver la ruta completa →', routeUrl: '/ruta/',
    shareTitle: 'Cuéntalo.', shareText: 'Descarga tu imagen, súbela a tus stories y etiqueta a @ultratraillarre. Así empieza a correrse la voz.', shareBtn: 'Descargar para stories', shareAlt: 'Imagen para stories: Estoy dentro · Ultra Trail Larre®',
    help: (ref) => `¿Algo no está bien o necesitas cambiar un dato? Responde a este correo citando tu referencia, ${ref}.`,
    seeYou: 'Nos vemos en la salida.'
  },
  eu: {
    heroAlt: 'Barruan zaude. Ultra Trail Larre®, I. Edizioa: 227 km eta +5.590 m desnibel, 2027ko urriaren 29tik azaroaren 1era.',
    lead: (n) => `${n}, ofiziala da jada.`,
    intro: 'Zure ordainketa jaso dugu eta Ultra Trail Larre®-ren I. Edizioko zure plaza berretsita dago. Zu, tracker bat eta zure brevet-a besterik ez: 227 kilometro autonomian Arabako mendilerroetan zehar.',
    bibBand: 'Ultra Trail Larre® · I. Edizioa', bibNo: 'Izen-emate zk.', of: (n) => `${n} plazatik`, ref: 'Erreferentzia',
    bibNote: 'Hau oraindik ez da zure dortsala: zure aseguruak araudiaren arabera dituzunean izango da (11. art.).',
    days: 'egun irteerarako', day1: 'egun irteerarako', day0: 'Gaur da irteera', when: '2027.10.29 · La Florida · Vitoria-Gasteiz',
    routeTitle: 'Ibilbidea', routeAlt: 'Ultra Trail Larre®-ren desnibel-profila, Peñacerrada, Laguardia, Campezo eta Agurain kontrolekin.',
    routeText: 'Gaur arte berretsitako kontrol-guneak: Peñacerrada, Laguardia, Campezo eta Agurain. Seinalerik gabe: nabigazioa probaren parte da.', routeBtn: 'Ibilbide osoa ikusi →', routeUrl: '/eu/ibilbidea/',
    shareTitle: 'Kontatu.', shareText: 'Deskargatu zure irudia, igo zure stories-era eta etiketatu @ultratraillarre. Horrela zabaltzen da hitza.', shareBtn: 'Stories-erako deskargatu', shareAlt: 'Stories-erako irudia: Barruan nago · Ultra Trail Larre®',
    help: (ref) => `Zerbait ez dago ondo edo daturen bat aldatu behar duzu? Erantzun mezu honi zure erreferentzia aipatuz: ${ref}.`,
    seeYou: 'Irteeran ikusiko dugu elkar.'
  },
  en: {
    heroAlt: "You're in. Ultra Trail Larre®, 1st Edition: 227 km and +5,590 m of elevation gain, 29 October–1 November 2027.",
    lead: (n) => `${n}, it's official.`,
    intro: 'We have received your payment and your place in the 1st Edition of Ultra Trail Larre® is confirmed. Just you, a tracker and your brevet: 227 self-supported kilometres across the mountains of Álava.',
    bibBand: 'Ultra Trail Larre® · 1st Edition', bibNo: 'Registration no.', of: (n) => `of ${n} places`, ref: 'Reference',
    bibNote: "This isn't your bib yet: it will be once your insurance is in order (art. 11).",
    days: 'days to the start', day1: 'day to the start', day0: 'Race day is today', when: '29.10.2027 · La Florida · Vitoria-Gasteiz',
    routeTitle: 'The route', routeAlt: 'Ultra Trail Larre® elevation profile with the Peñacerrada, Laguardia, Campezo and Agurain checkpoints.',
    routeText: 'Checkpoints confirmed so far: Peñacerrada, Laguardia, Campezo and Agurain. Unmarked: navigation is part of the race.', routeBtn: 'See the full route →', routeUrl: '/en/route/',
    shareTitle: 'Tell the world.', shareText: 'Download your image, post it to your stories and tag @ultratraillarre. That is how the word gets out.', shareBtn: 'Download for stories', shareAlt: "Stories image: I'm in · Ultra Trail Larre®",
    help: (ref) => `Something not right, or need to change a detail? Reply to this email quoting your reference, ${ref}.`,
    seeYou: 'See you at the start line.'
  }
};

/** Días que faltan hasta la salida (hora de Madrid, al enviar el correo). */
export const daysToStart = (now = new Date()) => {
  const today = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Madrid' }));
  const t0 = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.max(0, Math.round((Date.parse(RACE.start + 'T00:00:00Z') - t0) / 864e5));
};
const docMask = (d) => (d ? `${'•'.repeat(Math.max(0, d.length - 3))}${d.slice(-3)}` : '');
const pad3 = (n) => String(n).padStart(3, '0');
// «apple_pay (visa)» → «Apple Pay · Visa»; «tarjeta visa ·4242» → «Tarjeta Visa ·4242».
const METODO = { apple_pay: 'Apple Pay', google_pay: 'Google Pay', bizum: 'Bizum', paypal: 'PayPal', klarna: 'Klarna', ideal: 'iDEAL', revolut_pay: 'Revolut Pay', link: 'Link', samsung_pay: 'Samsung Pay' };
const MARCA = { visa: 'Visa', mastercard: 'Mastercard', amex: 'American Express', discover: 'Discover', jcb: 'JCB', unionpay: 'UnionPay', diners: 'Diners', cartes_bancaires: 'Cartes Bancaires' };
const CARD = { es: 'Tarjeta', eu: 'Txartela', en: 'Card' };
export const prettyMethod = (m, lang = 'es') => {
  if (!m) return '';
  const w = /^(\w+) \((\w+)\)$/.exec(m); if (w) return `${METODO[w[1]] || w[1]} · ${MARCA[w[2]] || w[2]}`;
  const c = /^tarjeta (\w+) ·(\d{4})$/.exec(m); if (c) return `${CARD[lang] || CARD.es} ${MARCA[c[1]] || c[1]} ·${c[2]}`;
  return METODO[m] || m;
};

const TBL = 'role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"';
const btn = (href, label, primary) => `<td class="btnc" style="padding:0 8px 10px 0"><a href="${esc(href)}" style="display:inline-block;padding:14px 22px;border-radius:999px;text-align:center;font:700 13px/1 ${MONO};letter-spacing:1px;text-transform:uppercase;text-decoration:none;${primary ? `background:${C.btn};color:${C.on};border:1.5px solid ${C.btn}` : `background:${C.paper};color:${C.ink};border:1.5px solid ${C.ink}`}">${esc(label)}</a></td>`;
const kv = (rows) => `<table ${TBL}>${rows.map(([k, v, strong]) => `<tr><td style="padding:9px 0;border-top:1px solid ${C.line};font:400 12px/1.5 ${MONO};color:${C.ink2};text-transform:uppercase;letter-spacing:.5px">${esc(k)}</td><td align="right" style="padding:9px 0 9px 12px;border-top:1px solid ${C.line};font:${strong ? 700 : 500} ${strong ? 17 : 14}px/1.5 ${MONO};color:${C.ink}">${esc(v)}</td></tr>`).join('')}</table>`;
const label = (s, col = C.ink) => `<div style="font:700 12px/1 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${col}">${esc(s)}</div>`;
const fullImg = (src, alt, w, h, href) => { const img = `<img src="${esc(src)}" width="600" alt="${esc(alt)}" style="display:block;width:100%;max-width:600px;height:auto;border:0;outline:none;text-decoration:none;background:${C.sand};color:${C.ink};font:400 14px/1.5 ${MONO}" ${h ? `height="${Math.round(600 * h / w)}"` : ''}>`; return href ? `<a href="${esc(href)}" style="text-decoration:none">${img}</a>` : img; };
// Agujeros de imperdible del dorsal.
const pin = `<span style="display:inline-block;width:12px;height:12px;border-radius:6px;background:${C.paper};border:1.5px solid ${C.bibInk2}"></span>`;

// Código de merchandising (10 %), solo si el corredor marcó la casilla.
const M = {
  es: { title: 'Tu código de merchandising', intro: 'Has pedido el 10 % de descuento en el merchandising oficial. Este es tu código:', rules: 'Es personal y de un solo uso. Se canjea en la recogida de dorsales, donde lo comprobaremos en nuestra lista, y caduca al terminar la recogida de dorsales.' },
  eu: { title: 'Zure merchandising-kodea', intro: 'Merchandising ofizialean %10eko deskontua eskatu duzu. Hau da zure kodea:', rules: 'Pertsonala eta erabilera bakarrekoa da. Dortsalak jasotzean trukatzen da, gure zerrendan egiaztatuko dugu, eta dortsalen banaketa amaitzean iraungitzen da.' },
  en: { title: 'Your merchandise code', intro: 'You asked for the 10% discount on official merchandise. This is your code:', rules: 'It is personal and single-use. Redeem it at bib collection, where we will check it against our list; it expires when bib collection ends.' }
};

export function insRunnerEmail(lang, r, now = new Date()) {
  const L = lang in I ? lang : 'es';
  const t = I[L]; const x = X[L]; const base = MAIL_T[L] || MAIL_T.es;
  const home = SITE + (base.home || '/');
  const gestion = r.importeGestion || 0;
  const cuota = r.importeCuota ?? (r.importe - gestion - (r.importeSeguro || 0) - (r.importeCancelacion || 0));
  const { base: b, iva } = desglose(cuota + gestion);
  const pay = [[t.fee[r.modalidad] || t.fee.individual, fmtEur(cuota)], ...(gestion ? [[t.mgmt, fmtEur(gestion)]] : []), [`· ${t.base}`, fmtEur(b)], [`· ${t.vat}`, fmtEur(iva)]];
  if (r.importeSeguro) pay.push([t.ins, fmtEur(r.importeSeguro)]);
  if (r.importeCancelacion) pay.push([t.insCan, fmtEur(r.importeCancelacion)]);
  pay.push([t.total, fmtEur(r.importe), true]);
  if (r.metodo) pay.push([t.method, prettyMethod(r.metodo, L)]);
  const shirt = r.talla ? `${r.talla} · ${t.fit[r.corte] || ''}` : '—';
  const team = r.modalidad === 'relevos' ? `${t.relay} · ${r.equipo}` : t.solo;
  const data = [[t.name, `${r.nombre} ${r.apellidos}`], [t.doc, docMask(r.documento)], [t.mode, r.modalidad === 'relevos' ? `${t.relay} · ${t.team} «${r.equipo}»` : t.solo], [t.shirt, shirt], [t.insDecl, t.insT[r.seguro] + (r.seguroEntidad ? ` · ${r.seguroEntidad} · ${r.seguroNumero}` : '')], [t.img, r.permisoImagen ? t.yes : t.no], [t.news, r.novedades ? t.yes : t.no]];
  const days = daysToStart(now);
  const daysTxt = days > 1 ? x.days : days === 1 ? x.day1 : x.day0;
  const calArgs = { dateISO: RACE.start, endISO: RACE.end, summary: t.calTitle, description: t.calDesc(r.ref), url: home, location: RACE.place };
  const gcal = gcalUrl(calArgs);
  const ics = buildIcs({ uid: `larre-carrera-${r.ref}@ultratraillarre.org`, ...calArgs });
  const mailIns = `mailto:${RACE.mail}?subject=${encodeURIComponent(t.insSubject(r.ref))}`;
  const num = Number.isInteger(r.numero) && r.numero > 0 && r.numero <= RACE.plazas && !r.exceso ? r.numero : null; // fuera de cupo: solo la referencia
  const fullName = `${r.nombre} ${r.apellidos}`.trim();
  const stories = asset(`stories-${L}.png`);
  const bibCell = (k, v, first) => `<td class="bibc" valign="top" width="33%" style="padding:12px 14px 14px;${first ? '' : `border-left:1.5px solid ${C.bibInk}`}"><div style="font:500 10px/1.3 ${MONO};letter-spacing:1px;text-transform:uppercase;color:${C.bibInk2}">${esc(k)}</div><div style="padding-top:4px;font:700 14px/1.3 ${MONO};color:${C.bibInk}">${esc(v)}</div></td>`;

  const html = `<!doctype html><html lang="${L}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><meta name="x-apple-disable-message-reformatting"><title>${esc(t.title)}</title>
<style>:root{color-scheme:dark}a{color:${C.granate}}@media (max-width:520px){.px{padding-left:20px!important;padding-right:20px!important}.lead{font-size:30px!important}.bign{font-size:84px!important}.bibname{font-size:24px!important}.bibc{padding:10px 8px 12px!important}.cd{font-size:64px!important}.btnc{display:block!important;padding:0 0 10px!important}.btnc a{display:block!important;text-align:center!important}.btnt{width:100%!important}.st{display:block!important;width:100%!important;padding:0 0 16px!important}}</style></head>
<body style="margin:0;padding:0;background:${C.sand};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.sand}">${esc(t.pre)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table ${TBL} style="background:${C.sand}"><tr><td align="center" style="padding:20px 8px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.sand};border:1px solid ${C.line};border-radius:14px;overflow:hidden">

<tr><td style="padding:0;line-height:0;font-size:0">${fullImg(asset(`hero-${L}.gif`), x.heroAlt, 1200, 1040, home)}</td></tr>

<tr><td class="px" style="padding:30px 32px 4px">
<h1 class="lead" style="margin:0 0 12px;font:800 36px/1.05 ${DISPLAY};letter-spacing:-1px;color:${C.ink}">${esc(x.lead(r.nombre))}</h1>
<p style="margin:0;font:400 15px/1.75 ${MONO};color:${C.ink2}">${esc(x.intro)}</p></td></tr>

<tr><td class="px" style="padding:26px 32px 6px">
<table ${TBL} style="background:${C.bib};border-radius:10px">
<tr><td style="background:${C.btn};border-radius:10px 10px 0 0;padding:12px 14px"><table ${TBL}><tr><td width="20" valign="middle">${pin}</td><td align="center" valign="middle" style="font:700 11px/1 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${C.on}">${esc(x.bibBand)}</td><td width="20" align="right" valign="middle">${pin}</td></tr></table></td></tr>
<tr><td align="center" style="padding:20px 16px 0">
<div style="font:600 11px/1 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${C.bibInk2}">${esc(num ? x.bibNo : t.bib)}</div>
${num
    ? `<div class="bign" style="padding-top:6px;font:800 120px/0.95 ${DISPLAY};letter-spacing:-5px;color:${C.bibInk}">${pad3(num)}</div><div style="padding-top:6px;font:600 12px/1 ${MONO};letter-spacing:1px;text-transform:uppercase;color:${C.btn}">${esc(x.of(RACE.plazas))}</div>`
    : `<div style="padding-top:12px;font:700 30px/1 ${MONO};letter-spacing:3px;color:${C.bibInk}">${esc(r.ref)}</div>`}
<div class="bibname" style="padding:16px 0 4px;font:800 28px/1.1 ${DISPLAY};letter-spacing:-.5px;text-transform:uppercase;color:${C.bibInk}">${esc(fullName)}</div>
${num ? `<div style="padding:0 0 16px;font:500 13px/1.4 ${MONO};letter-spacing:2px;color:${C.bibInk2}">${esc(x.ref)} · ${esc(r.ref)}</div>` : '<div style="height:14px;line-height:14px;font-size:0">&nbsp;</div>'}
</td></tr>
<tr><td style="border-top:1.5px dashed ${C.bibInk2};padding:0"><table ${TBL}><tr>${bibCell(t.mode, team, true).replace('class="bibc"', 'class="bibc bibc1"')}${bibCell(t.shirt, shirt)}${bibCell(t.start, t.startV)}</tr></table></td></tr>
<tr><td style="padding:0 14px 12px"><table ${TBL}><tr><td width="20" valign="bottom">${pin}</td><td align="center" style="padding:10px 6px 0;font:400 12px/1.5 ${MONO};color:${C.bibInk2}">${esc(x.bibNote)}</td><td width="20" align="right" valign="bottom">${pin}</td></tr></table></td></tr>
</table></td></tr>

<tr><td class="px" align="center" style="padding:30px 32px 8px">
<div class="cd" style="font:800 88px/0.9 ${DISPLAY};letter-spacing:-4px;color:${C.granate}">${days}</div>
<div style="padding-top:10px;font:700 13px/1.3 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${C.ink}">${esc(daysTxt)}</div>
<div style="padding-top:6px;font:400 12px/1.3 ${MONO};letter-spacing:1px;color:${C.ink2}">${esc(x.when)}</div></td></tr>


<tr><td class="px" style="padding:30px 32px 0">${label(x.routeTitle)}</td></tr>
<tr><td style="padding:14px 0 0;line-height:0;font-size:0">${fullImg(asset('perfil.png'), x.routeAlt, 1200, 420, SITE + x.routeUrl)}</td></tr>
<tr><td class="px" style="padding:14px 32px 0;font:400 14px/1.7 ${MONO};color:${C.ink2}">${esc(x.routeText)} <a href="${SITE}${x.routeUrl}" style="color:${C.granate};font-weight:700;text-decoration:none">${esc(x.routeBtn)}</a></td></tr>

<tr><td class="px" style="padding:34px 32px 4px">${label(t.nextTitle)}
<table ${TBL} style="margin-top:12px">${t.next.slice(0, 3).map(([h, p], i) => `<tr><td valign="top" width="52" style="padding:13px 0;border-top:1px solid ${C.line};font:700 14px/1.4 ${MONO};color:${C.granate}">[${String(i + 1).padStart(2, '0')}]</td><td valign="top" style="padding:13px 0;border-top:1px solid ${C.line}"><div style="font:700 15px/1.4 ${MONO};color:${C.ink}">${esc(h)}</div><div style="padding-top:3px;font:400 14px/1.65 ${MONO};color:${C.ink2}">${esc(p)}</div></td></tr>`).join('')}</table></td></tr>
<tr><td class="px" style="padding:16px 32px 4px"><table role="presentation" class="btnt" cellpadding="0" cellspacing="0" border="0"><tr>${btn(mailIns, t.btnIns, true)}${btn(gcal, t.btnCal)}${btn(SITE + t.rulesUrl, t.btnRules)}</tr></table></td></tr>

<tr><td class="px" style="padding:26px 32px 4px"><table ${TBL} style="border-top:1.5px solid ${C.ink};border-bottom:1.5px solid ${C.ink}"><tr>
<td class="st" width="150" valign="top" style="padding:20px 20px 20px 0"><a href="${esc(stories)}" style="text-decoration:none"><img src="${esc(stories)}" width="130" height="231" alt="${esc(x.shareAlt)}" style="display:block;width:130px;height:auto;border:1px solid ${C.line};border-radius:8px"></a></td>
<td class="st" valign="middle" style="padding:20px 0">
<div style="font:800 30px/1 ${DISPLAY};letter-spacing:-1px;color:${C.ink}">${esc(x.shareTitle)}</div>
<p style="margin:10px 0 16px;font:400 14px/1.65 ${MONO};color:${C.ink2}">${esc(x.shareText)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>${btn(stories, x.shareBtn, true)}${btn(RACE.ig, '@ultratraillarre')}</tr></table></td></tr></table></td></tr>

<tr><td class="px" style="padding:28px 32px 4px"><div style="padding:18px 20px;background:${C.paper};border:1px solid ${C.line};border-radius:12px"><div style="padding-bottom:10px">${label(t.payTitle)}</div>${kv(pay)}${r.seguroPendiente ? `<p style="margin:10px 0 0;font:400 13px/1.5 ${MONO};color:${C.ink2}">${esc(t.insPend)}</p>` : ''}<p style="margin:10px 0 0;font:400 12px/1.5 ${MONO};color:${C.ink2}">${esc(t.nonRefund)}</p></div></td></tr>
${r.merchCodigo ? `<tr><td class="px" style="padding:24px 32px 4px"><div style="padding-bottom:10px">${label(M[L].title)}</div><p style="margin:0 0 10px;font:400 14px/1.7 ${MONO};color:${C.ink2}">${esc(M[L].intro)}</p><div style="display:inline-block;border:1.5px dashed ${C.granate};border-radius:8px;padding:10px 14px;font:700 18px/1 ${MONO};letter-spacing:2px;color:${C.ink}">${esc(r.merchCodigo)}</div><p style="margin:10px 0 0;font:400 13px/1.6 ${MONO};color:${C.ink2}">${esc(M[L].rules)}</p></td></tr>` : ''}
<tr><td class="px" style="padding:24px 32px 4px"><div style="padding-bottom:10px">${label(t.given)}</div>${kv(data)}</td></tr>

<tr><td class="px" style="padding:24px 32px 32px;font:400 14px/1.7 ${MONO};color:${C.ink2}">${esc(x.help(r.ref))}
<div style="padding-top:22px;font:800 26px/1.1 ${DISPLAY};letter-spacing:-.5px;color:${C.ink}">${esc(x.seeYou)}</div>
<div style="padding-top:12px;color:${C.ink}">${esc(base.sign)}<br><strong>Ultra Trail Larre®</strong></div>
<div style="padding-top:4px"><a href="${home}" style="color:${C.granate}">ultratraillarre.org</a> · <a href="${RACE.ig}" style="color:${C.granate}">@ultratraillarre</a></div></td></tr>
</table>
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px"><tr><td class="px" style="padding:16px 32px;font:400 11px/1.6 ${MONO};color:${C.ink2}">${esc(t.legal)} <a href="${SITE}${base.priv}" style="color:${C.granate}">ultratraillarre.org${esc(base.priv)}</a></td></tr></table>
</td></tr></table></body></html>`;

  const text = [x.lead(r.nombre), '', x.intro, '', ...(num ? [`${x.bibNo} ${pad3(num)} (${x.of(RACE.plazas)})`] : []), `${t.bib}: ${r.ref}`, `${t.mode}: ${team}`, `${t.shirt}: ${shirt}`, x.bibNote, '', `${days} ${daysTxt} · ${x.when}`, '', `${x.routeTitle}: ${x.routeText} ${SITE}${x.routeUrl}`, '', t.nextTitle, ...t.next.slice(0, 3).map(([h, p], i) => `${i + 1}. ${h}: ${p}`), '', `${t.btnCal}: ${gcal}`, `${t.btnRules}: ${SITE}${t.rulesUrl}`, '', `${x.shareTitle} ${x.shareText}`, `${x.shareBtn}: ${stories}`, '', t.payTitle, ...pay.map(([k, v]) => `${k}: ${v}`), ...(r.seguroPendiente ? [t.insPend] : []), t.nonRefund, '', ...(r.merchCodigo ? [M[L].title, M[L].intro, `    ${r.merchCodigo}`, M[L].rules, ''] : []), t.given, ...data.map(([k, v]) => `${k}: ${v}`), '', x.help(r.ref), '', x.seeYou, base.sign, 'Ultra Trail Larre®', home, '', `${t.legal} ${SITE}${base.priv}`].join('\n');
  const attachments = [{ filename: 'ultra-trail-larre-2027.ics', content: Buffer.from(ics, 'utf8').toString('base64') }];
  return { subject: t.subject(r.ref), html, text, attachments };
}
// Aviso interno (para Ignacio), siempre en castellano y con todos los datos.
const CONOCIO = { instagram: 'Instagram', 'otras-redes': 'Otras redes sociales', buscador: 'Google u otro buscador', amigos: 'Amigos o compañeros', club: 'Su club', prensa: 'Prensa, radio o pódcast', carrera: 'Otra carrera o feria', otro: 'Otro' };
export function insInternal(r, extra = {}) {
  // Minimización: por correo no viajan documento, nacimiento, teléfonos, emergencia ni seguro (el correo se ve también en el CRM).
  const cobrado = (total, coste) => `${fmtEur(total)} · Belsue ${fmtEur(coste || 0)} + margen ${fmtEur(total - (coste || 0))}`;
  const gestion = r.importeGestion || 0;
  const cuota = r.importeCuota ?? ((r.importe || 0) - gestion - (r.importeSeguro || 0) - (r.importeCancelacion || 0));
  const { base, iva } = desglose(cuota + gestion);
  const rows = [['Nº inscripción', r.ref], ['Estado', r.estado + (r.exceso ? ' · ⚠ SUPERA EL CUPO DE PLAZAS' : '')], ['Importe total', fmtEur(r.importe || 0)], ['Cuota (IVA incl.)', fmtEur(cuota)], ['Gastos de gestión (IVA incl.)', gestion ? fmtEur(gestion) : '—'], ['Base e IVA', `base ${fmtEur(base)} + IVA ${fmtEur(iva)}`], ['Seguro de accidentes', r.importeSeguro ? cobrado(r.importeSeguro, r.costeSeguro) : r.seguroPendiente ? '⚠ PENDIENTE DE COBRO (sin precio al inscribirse)' : '—'], ['Seguro de cancelación', r.importeCancelacion ? cobrado(r.importeCancelacion, r.costeCancelacion) : 'No contratado'], ['Método de pago', r.metodo || '—'], ['Pago Stripe', r.paymentIntent || '—'], ['Código preinscripción', r.codigo || '— (sin preinscripción)'], ['Idioma', (r.lang || 'es').toUpperCase()], ['Modalidad', r.modalidad === 'relevos' ? `Relevos · equipo «${r.equipo}»` : 'Individual'], ['Camiseta', r.talla ? `${r.talla} · ${r.corte}` : '—'], ['Nombre', r.nombre], ['Apellidos', r.apellidos], ['Correo', r.email], ['Código merchandising (10 %)', r.merchCodigo || '—'], ['Resto de datos', process.env.SHEETS_INSCRIPCIONES_URL ? 'Documento, nacimiento, teléfonos, emergencia, seguro y observaciones: solo en la hoja de inscripciones' : '⚠ La hoja de inscripciones no está configurada: documento, nacimiento, teléfonos, emergencia y seguro están solo en el almacén cifrado'], ['Plazas pagadas', String(extra.paid ?? '—')], ['Pagada', r.pagada || '—']];
  const title = extra.title || `Nueva inscripción pagada · ${r.ref}`;
  const html = shell('es', { title, pre: `${r.nombre} ${r.apellidos}`, body: `${extra.note ? `<p style="margin:0 0 10px"><strong>${esc(extra.note)}</strong></p>` : ''}<p style="margin:0 0 10px">Responde a este correo para escribir directamente a ${esc(r.nombre)}.</p>${rowsHtml(rows)}`, legal: 'Aviso interno de ultratraillarre.org.' });
  return { subject: `${title} · ${r.nombre} ${r.apellidos}`, html, text: [extra.note || '', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n') };
}
export { fmtEur, CONOCIO };
// Piezas de diseño compartidas con el correo de apertura (emails-apertura.mjs).
export { C, MONO, DISPLAY, SITE, TBL, asset, btn, kv, label, fullImg, pin };
