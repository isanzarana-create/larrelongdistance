// Recordatorio a los preinscritos antes del 2 de enero de 2027: cuándo se abre, cuánto cuesta, qué incluye, cómo se paga
// y qué trae el roadbook. Misma estética que emails-apertura.mjs. Los importes llegan calculados: nunca se escriben aquí.
// Decisión de Ignacio (29 dic 2026): no se menciona la camiseta ni se saluda por el nombre. El roadbook está cartografiado, no comprobado sobre el
// terreno, y el correo lo dice. EU: primera pasada técnica, pendiente de revisión de Ignacio.
import { NO_OFICIAL } from './legal.mjs';
import { esc, MAIL_T } from './emails.mjs';
import { C, SITE, TBL, asset, fullImg, pin, fmtEur } from './emails-inscripcion.mjs';

// Una sola tipografía, en peso normal: la jerarquía la dan el tamaño y el tono (decisión de Ignacio, 29 dic 2026).
const F = "Inter,'Helvetica Neue',Helvetica,Arial,sans-serif";
const CANAL = 'https://whatsapp.com/channel/0029Vb9MTl9LNSa6d7TeoM0m';
const PAGOS = 'Visa, Mastercard, American Express, Apple Pay, Google Pay, Bizum';

const R = {
  es: {
    subject: 'La inscripción abre el 2 de enero a las 00:00 · Ultra Trail Larre®',
    pre: 'Noche del viernes 1 al sábado 2. Precio final, formas de pago y roadbook, aquí.',
    heroAlt: '2 de enero, 00:00 h. Se abre la inscripción de Ultra Trail Larre®: 227 km y +5.290 m, del 29 de octubre al 1 de noviembre de 2027.',
    lead: 'Tu plaza se decide a medianoche.',
    intro: 'Te preinscribiste en la I Edición de Ultra Trail Larre®. Ahora toca el paso que confirma tu plaza: la inscripción con pago.',
    day: 'Sábado 2 de enero de 2027', hour: '00:00 h', tz: ['Hora peninsular española.', 'Es la noche del viernes 1 al sábado 2.'],
    cta: 'Ir a la inscripción', cal: 'Guardar la hora en Google Calendar', calT: 'Abre la inscripción de Ultra Trail Larre®',
    codeLbl: 'Tu código de preinscripción',
    placesT: (n) => `${n} plazas, por orden de pago`,
    places: [['La preinscripción no reserva plaza.', 'La confirma el pago.'], ['Guarda tu código.', 'Lo escribes en el formulario al inscribirte.'], ['Esa noche te escribimos', 'con tu enlace personal y el código ya puesto. Si no te ha llegado, entra por la web y escríbelo tú.'], ['Al pasar al pago,', 'tu plaza queda reservada 30 minutos.']],
    feesT: 'Lo que vas a pagar', solo: 'Individual', relay: 'Relevos, por persona', fee: 'Cuota', mgmt: 'Gestión', seg: 'Seguro de accidentes',
    feesNote: 'Precio final. Cuota y gestión con IVA incluido. Relevos en equipos de 3 o 4: cada persona se inscribe y paga por separado.',
    incT: 'Qué incluye tu inscripción',
    inc: [['Dorsal, tracker y brevet.', 'En relevos, un dorsal y un tracker por equipo.'], ['Seguimiento GPS', 'en un mapa público, para que los tuyos vean por dónde vas.'], ['Seis controles de paso', 'a lo largo del recorrido.'], ['Track oficial y roadbook', 'interactivo, kilómetro a kilómetro.'], ['Bolsa de vida en Cabredo, km 106,6.', 'Hasta 40 litros: la entregas en la salida, la llevamos allí y la recuperas en meta. En relevos, una por equipo.'], ['Cuatro puntos de asistencia', 'donde los tuyos pueden ayudarte.'], ['Traslado si abandonas', 'o no pasas el corte, siempre desde un núcleo de población.'], ['Seguro de responsabilidad civil', 'de la organización.'], ['Clasificación oficial', 'de la I Edición.'], ['10 % de descuento en merchandising oficial.', 'Pide tu código en el formulario.']],
    segT: (p) => `El seguro de accidentes va aparte: ${p}`, segB: 'No está dentro de la cuota. Se suma en el mismo pago y ya está contado en los totales de arriba. Es obligatorio para todos, también con licencia federativa.',
    noT: 'No incluye:', noB: 'avituallamientos (la prueba es en autosuficiencia), alojamiento ni seguro de cancelación.',
    payT: 'Paga como prefieras', payAlt: `${PAGOS} y Revolut Pay`, payB: `${PAGOS} y Revolut Pay, en la página segura de Stripe. Verás los que admita tu dispositivo y tu país.`,
    rbT: 'El roadbook: los 227 km, kilómetro a kilómetro', rbAlt: 'Perfil de desnivel del recorrido, con los controles de Peñacerrada, Laguardia, Campezo y Agurain',
    stats: [['+70', 'puntos de agua'], ['68', 'servicios y comercios'], ['117', 'giros localizados']],
    rb: [['Fuentes', 'y distancia hasta la siguiente.'], ['Bares, tiendas, farmacias y alojamientos,', 'con horarios según tu hora de paso.'], ['Corte y bolsa de vida', 'en Cabredo.'], ['Asistencia:', 'los cuatro puntos habilitados, con horarios para quien te acompaña.']],
    rbNote: 'Las fuentes, los refugios y los giros están cartografiados, no comprobados sobre el terreno. Lleva siempre tu reserva de agua.', rbCta: 'Abrir el roadbook',
    prepT: 'Prepáralo antes de medianoche',
    prep: [['Documento:', 'DNI, NIE o pasaporte.'], ['Contacto de emergencia:', 'nombre y teléfono.'], ['Nombre del equipo,', 'idéntico para todos, si vais por relevos.'], ['El reglamento, leído.', 'La cuota solo se devuelve en los casos de los artículos 16 y 17.']], rules: 'Leer el reglamento', rulesUrl: '/reglamento/',
    claim: 'Solo tú, un tracker y tu brevet.', help: '¿Dudas? Responde a este correo citando tu código.', canal: 'Canal de WhatsApp',
    legal: 'Recibes este correo porque te preinscribiste en Ultra Trail Larre® con esta dirección. Responsable: Ignacio Martín Sanz Arana. Si no quieres más avisos, responde «baja». Política de privacidad:', pay: '/inscripcion/'
  },
  eu: {
    subject: 'Izen-ematea urtarrilaren 2an irekiko da, 00:00etan · Ultra Trail Larre®',
    pre: 'Ostiraletik larunbaterako gauean, urtarrilaren 1etik 2ra. Azken prezioa, ordainbideak eta roadbooka, hemen.',
    heroAlt: 'Urtarrilak 2, 00:00. Ultra Trail Larre®-ren izen-ematea irekiko da: 227 km eta +5.290 m, 2027ko urriaren 29tik azaroaren 1era.',
    lead: 'Zure plaza gauerdian erabakiko da.',
    intro: 'Ultra Trail Larre®-ren I. Edizioan aurre-izena eman zenuen. Orain, zure plaza berresten duen urratsa falta da: ordainketadun izen-ematea.',
    day: '2027ko urtarrilaren 2a, larunbata', hour: '00:00', tz: ['Espainiako penintsulako ordua.', 'Ostiraletik (1) larunbaterako (2) gaua da.'],
    cta: 'Izen-ematera joan', cal: 'Gorde ordua Google Calendar-en', calT: 'Ultra Trail Larre®-ren izen-ematea irekiko da',
    codeLbl: 'Zure aurre-izen-emateko kodea',
    placesT: (n) => `${n} plaza, ordainketa-hurrenkeran`,
    places: [['Aurre-izen-emateak ez du plazarik gordetzen.', 'Ordainketak berresten du.'], ['Gorde zure kodea.', 'Izena ematean, inprimakian idatziko duzu.'], ['Gau horretan idatziko dizugu,', 'zure esteka pertsonalarekin eta kodea jarrita. Iritsi ez bazaizu, sartu webgunetik eta idatzi zuk.'], ['Ordainketara pasatzean,', 'zure plaza 30 minutuz gordeta geratuko da.']],
    feesT: 'Zenbat ordainduko duzun', solo: 'Bakarka', relay: 'Erreleboka, pertsonako', fee: 'Kuota', mgmt: 'Kudeaketa', seg: 'Istripu-asegurua',
    feesNote: 'Azken prezioa. Kuotak eta kudeaketak BEZa barne dute. Erreleboak 3 edo 4 laguneko taldeetan: pertsona bakoitzak bere aldetik ematen du izena eta ordaintzen du.',
    incT: 'Zer sartzen den izen-ematean',
    inc: [['Dortsala, trackerra eta brevet-a.', 'Erreleboetan, dortsal bat eta tracker bat taldeko.'], ['GPS bidezko jarraipena', 'mapa publiko batean, zuretarrek nondik zoazen ikus dezaten.'], ['Sei kontrol-gune', 'ibilbidean zehar.'], ['Track ofiziala eta roadbook interaktiboa,', 'kilometroz kilometro.'], ['Bizi-poltsa Kabredon, 106,6. km-an.', 'Gehienez 40 litrokoa: irteeran ematen duzu, guk eramaten dugu hara, eta helmugan berreskuratzen duzu. Erreleboetan, bat taldeko.'], ['Lau laguntza-puntu,', 'zuretarrek zuri laguntzeko.'], ['Garraioa, proba uzten baduzu', 'edo mozketa gainditzen ez baduzu, beti herrigune batetik.'], ['Erantzukizun zibileko asegurua,', 'antolakuntzarena.'], ['Sailkapen ofiziala,', 'I. Ediziokoa.'], ['%10eko deskontua merchandising ofizialean.', 'Eskatu zure kodea inprimakian.']],
    segT: (p) => `Istripu-asegurua aparte doa: ${p}`, segB: 'Ez dago kuotaren barruan. Ordainketa berean gehitzen da, eta goiko guztizkoetan sartuta dago jada. Derrigorrezkoa da guztientzat, baita federazio-lizentzia dutenentzat ere.',
    noT: 'Ez du barne hartzen:', noB: 'hornidura-posturik (proba autohornikuntzakoa da), ostaturik, ezta ezeztapen-asegururik ere.',
    payT: 'Ordaindu nahi duzun moduan', payAlt: `${PAGOS} eta Revolut Pay`, payB: `${PAGOS} eta Revolut Pay, Stripe-ren orri seguruan. Zure gailuak eta herrialdeak onartzen dituztenak ikusiko dituzu.`,
    rbT: 'Roadbooka: 227 km-ak, kilometroz kilometro', rbAlt: 'Ibilbidearen desnibel-profila, Urizaharra, Biasteri, Kanpezu eta Agurain kontrol-guneekin',
    stats: [['+70', 'ur-puntu'], ['68', 'zerbitzu eta denda'], ['117', 'bihurgune kokatuta']],
    rb: [['Iturriak', 'eta hurrengorainoko distantzia.'], ['Tabernak, dendak, farmaziak eta ostatuak,', 'zure igarotze-orduaren araberako ordutegiekin.'], ['Mozketa eta bizi-poltsa', 'Kabredon.'], ['Laguntza:', 'gaitutako lau puntuak, laguntzaileentzako ordutegiekin.']],
    rbNote: 'Iturriak, aterpeak eta bihurguneak kartografiatuta daude, ez lurrean bertan egiaztatuta. Eraman beti zure ur-erreserba. Roadbooka gaztelaniaz dago.', rbCta: 'Ireki roadbooka',
    prepT: 'Prestatu gauerdia baino lehen',
    prep: [['Agiria:', 'NAN, AIZ edo pasaportea.'], ['Larrialdietarako kontaktua:', 'izena eta telefonoa.'], ['Taldearen izena,', 'berdina guztientzat, erreleboka bazatozte.'], ['Araudia, irakurrita.', 'Kuota 16. eta 17. artikuluetako kasuetan bakarrik itzultzen da.']], rules: 'Araudia irakurri', rulesUrl: '/eu/araudia/',
    formNote: 'Izen-emateko inprimakia gaztelaniaz eta ingelesez dago.',
    claim: 'Zu bakarrik, tracker bat eta zure brevet-a.', help: 'Zalantzarik? Erantzun mezu honi zure kodea aipatuz.', canal: 'WhatsApp kanala',
    legal: 'Mezu hau jasotzen duzu helbide honekin Ultra Trail Larre®-n aurre-izena eman zenuelako. Arduraduna: Ignacio Martín Sanz Arana. Abisu gehiago nahi ez baduzu, erantzun «baja». Pribatutasun-politika:', pay: '/inscripcion/'
  },
  en: {
    subject: 'Registration opens on 2 January at 00:00 · Ultra Trail Larre®',
    pre: 'The night of Friday 1 to Saturday 2. Final price, ways to pay and the roadbook, inside.',
    heroAlt: '2 January, 00:00. Registration opens for Ultra Trail Larre®: 227 km and +5,290 m, from 29 October to 1 November 2027.',
    lead: 'Your place is decided at midnight.',
    intro: 'You pre-registered for the 1st Edition of Ultra Trail Larre®. Now comes the step that confirms your place: registering and paying.',
    day: 'Saturday 2 January 2027', hour: '00:00', tz: ['Madrid time (CET, UTC+1).', 'That is midnight between Friday 1 and Saturday 2.'],
    cta: 'Go to registration', cal: 'Save the time in Google Calendar', calT: 'Ultra Trail Larre® registration opens',
    codeLbl: 'Your pre-registration code',
    placesT: (n) => `${n} places, in order of payment`,
    places: [['Pre-registration does not hold a place.', 'Payment confirms it.'], ['Keep your code.', 'You enter it in the form when you register.'], ['We will email you that night', 'with your personal link and the code already filled in. If it has not arrived, go to the website and type it in.'], ['When you go to payment,', 'your place is held for 30 minutes.']],
    feesT: 'What you will pay', solo: 'Solo', relay: 'Relay, per runner', fee: 'Entry fee', mgmt: 'Handling', seg: 'Accident insurance',
    feesNote: 'Final price. Entry fee and handling include VAT. Relay teams have 3 or 4 runners, and each one registers and pays separately.',
    incT: 'What your registration includes',
    inc: [['Bib, tracker and brevet.', 'Relay teams share one bib and one tracker.'], ['GPS tracking', 'on a public map, so your people can see where you are.'], ['Six checkpoints', 'along the route.'], ['Official track and interactive roadbook,', 'kilometre by kilometre.'], ['Drop bag at Cabredo, km 106.6.', 'Up to 40 litres: hand it in at the start, we take it there and you collect it at the finish. One per relay team.'], ['Four assistance points', 'where your crew can help you.'], ['Transport if you drop out', 'or miss the cut-off, always from a town or village.'], ['Civil liability insurance', 'of the organiser.'], ['Official results', 'of the 1st Edition.'], ['10% off official merchandise.', 'Ask for your code in the form.']],
    segT: (p) => `Accident insurance is separate: ${p}`, segB: 'It is not part of the entry fee. It is added to the same payment and already counted in the totals above. It is mandatory for everyone, even with a federation licence.',
    noT: 'Not included:', noB: 'aid stations (the race is self-supported), accommodation or cancellation insurance.',
    payT: 'Pay the way you prefer', payAlt: `${PAGOS} and Revolut Pay`, payB: `${PAGOS} and Revolut Pay, on Stripe’s secure page. You will see the ones your device and country support.`,
    rbT: 'The roadbook: all 227 km, kilometre by kilometre', rbAlt: 'Elevation profile of the route, with the Peñacerrada, Laguardia, Campezo and Agurain checkpoints',
    stats: [['70+', 'water points'], ['68', 'services and shops'], ['117', 'turns located']],
    rb: [['Fountains', 'and the distance to the next one.'], ['Bars, shops, pharmacies and places to stay,', 'with opening hours for when you pass.'], ['Cut-off and drop bag', 'at Cabredo.'], ['Assistance:', 'the four authorised points, with a timetable for your crew.']],
    rbNote: 'Fountains, shelters and turns are mapped, not checked on the ground. Always carry your water reserve. The roadbook is in Spanish.', rbCta: 'Open the roadbook',
    prepT: 'Get this ready before midnight',
    prep: [['ID document:', 'DNI, NIE or passport.'], ['Emergency contact:', 'name and phone number.'], ['Team name,', 'exactly the same for everyone, if you run as a relay.'], ['The race rules, read.', 'The entry fee is only refunded in the cases set out in articles 16 and 17.']], rules: 'Read the rules', rulesUrl: '/en/rules/',
    claim: 'Just you, a tracker and your brevet.', help: 'Questions? Reply to this email quoting your code.', canal: 'WhatsApp channel',
    legal: 'You are receiving this email because you pre-registered for Ultra Trail Larre® with this address. Controller: Ignacio Martín Sanz Arana. If you do not want further notices, reply “unsubscribe”. Privacy policy:', pay: '/en/registration/'
  }
};

const eur = (cents, lang) => (lang === 'en' ? '€' + (cents / 100).toFixed(2) : fmtEur(cents));

/**
 * @param {'es'|'eu'|'en'} lang
 * @param {{code:string}} p  ficha de la preinscripción
 * @param {{solo:number, relay:number, gestSolo:number, gestRelay:number, accidentes:number, plazas:number}} fees  céntimos
 */
export function recordatorioEmail(lang, p, fees) {
  const L = lang in R ? lang : 'es';
  const t = R[L]; const base = MAIL_T[L] || MAIL_T.es;
  const url = SITE + t.pay; const rb = `${SITE}/roadbook/`; const home = SITE + (base.home || '/');
  const cal = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(t.calT)}&dates=20270101T230000Z/20270101T233000Z&details=${encodeURIComponent(`${url}\n${p.code}`)}`;
  const cards = [[t.solo, fees.solo, fees.gestSolo], [t.relay, fees.relay, fees.gestRelay]];
  const a = (href, s) => `<a href="${esc(href)}" style="color:${C.granate}">${esc(s)}</a>`;

  const row = (h, pad = '36px 32px 0') => `<tr><td class="px" style="padding:${pad}">${h}</td></tr>`;
  const h2 = (s) => `<h2 style="margin:0;font:400 26px/1.15 ${F};letter-spacing:-.5px;color:${C.ink}">${esc(s)}</h2>`;
  const note = (s, pad = '12px 0 0') => `<div style="padding:${pad};font:400 14px/1.6 ${F};color:${C.ink2}">${s}</div>`;
  const dot = `<span style="display:inline-block;vertical-align:middle;width:4px;height:4px;border-radius:2px;background:${C.granate};font-size:0;line-height:0">&nbsp;</span>`;
  const list = (xs, extra = '') => `<table ${TBL} style="margin-top:12px">${xs.map(([b, s], i) => `<tr><td width="16" valign="top" style="padding:9px 0;border-top:1px solid ${C.line};font:400 15px/1.55 ${F}">${dot}</td><td valign="top" style="padding:9px 0;border-top:1px solid ${C.line};font:400 15px/1.55 ${F};color:${C.ink2}"><span style="color:${C.ink}">${esc(b)}</span> ${esc(s)}${i === xs.length - 1 ? extra : ''}</td></tr>`).join('')}</table>`;
  const button = (href, s) => `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" class="btnt"><tr><td align="center" bgcolor="${C.btn}" style="border-radius:999px"><a class="cta" href="${esc(href)}" style="display:block;padding:19px 34px;border-radius:999px;border:1.5px solid ${C.btn};color:${C.on};font:400 15px/1.2 ${F};text-align:center;text-decoration:none">${esc(s)}</a></td></tr></table>`;
  const card = ([name, cuota, gest], first) => `<td class="st" valign="top" width="50%" style="padding:0 ${first ? '8px 0 0' : '0 0 8px'}"><div style="padding:18px;background:${C.paper};border:1px solid ${C.line};border-radius:12px"><div style="font:400 14px/1.3 ${F};color:${C.ink2}">${esc(name)}</div><div style="padding:10px 0;font:400 36px/1 ${F};letter-spacing:-1.5px;color:${C.ink};white-space:nowrap">${esc(eur(cuota + gest + fees.accidentes, L))}</div><table ${TBL}>${[[t.fee, cuota], [t.mgmt, gest], [t.seg, fees.accidentes]].map(([k, v]) => `<tr><td style="padding:3px 0;font:400 13px/1.5 ${F};color:${C.ink2}">${esc(k)}</td><td align="right" style="font:400 13px/1.5 ${F};color:${C.ink};white-space:nowrap">${esc(eur(v, L))}</td></tr>`).join('')}</table></div></td>`;
  const stat = ([b, s], i) => `<td valign="top" width="33%" style="padding:14px 8px 14px ${i ? '12px' : '0'};${i ? `border-left:1px solid ${C.line}` : ''}"><div class="nu" style="font:400 30px/1 ${F};letter-spacing:-1px;color:${C.ink}">${esc(b)}</div><div style="padding-top:6px;font:400 13px/1.4 ${F};color:${C.ink2}">${esc(s)}</div></td>`;

  const html = `<!doctype html><html lang="${L}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><meta name="x-apple-disable-message-reformatting"><title>${esc(t.subject)}</title>
<style>:root{color-scheme:dark}@media (prefers-reduced-motion:no-preference){.cta{animation:larrePulse 2.4s ease-in-out infinite}@keyframes larrePulse{0%,100%{box-shadow:0 0 0 0 rgba(229,86,95,.55)}60%{box-shadow:0 0 0 14px rgba(229,86,95,0)}}}@media (max-width:520px){.px{padding-left:20px!important;padding-right:20px!important}.lead{font-size:31px!important}.code{font-size:22px!important;letter-spacing:1px!important}.nu{font-size:26px!important}.btnt{width:100%!important}.st{display:block!important;width:100%!important;padding:0 0 12px!important;box-sizing:border-box}}</style></head>
<body style="margin:0;padding:0;background:${C.sand};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.sand}">${esc(t.pre)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table ${TBL} bgcolor="${C.sand}" style="background:${C.sand}"><tr><td align="center" style="padding:20px 8px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.sand};border:1px solid ${C.line};border-radius:14px;overflow:hidden">
<tr><td style="padding:0;line-height:0;font-size:0">${fullImg(asset(`recordatorio-inter-${L}.gif`), t.heroAlt, 1200, 1040, url)}</td></tr>
${row(`<h1 class="lead" style="margin:0 0 14px;font:400 36px/1.08 ${F};letter-spacing:-1px;color:${C.ink}">${esc(t.lead)}</h1><p style="margin:0;font:400 16px/1.7 ${F};color:${C.ink2}">${esc(t.intro)}</p>`, '30px 32px 0')}
${row(`<table ${TBL} style="background:${C.bib};border-radius:12px"><tr><td align="center" style="padding:24px 16px 20px"><div style="font:400 28px/1.2 ${F};letter-spacing:-.5px;color:${C.bibInk}">${esc(t.day)}</div><div style="padding-top:6px;font:400 48px/1 ${F};letter-spacing:-1.5px;color:${C.btn}">${esc(t.hour)}</div><div style="padding-top:10px;font:400 14px/1.6 ${F};color:${C.bibInk2}">${t.tz.map(esc).join('<br>')}</div></td></tr>
<tr><td style="padding:0 14px 16px"><table ${TBL} style="border-top:1.5px dashed ${C.bibInk2}"><tr><td width="20" valign="bottom">${pin}</td><td align="center" style="padding:14px 6px 0"><div style="font:400 14px/1.4 ${F};color:${C.bibInk2}">${esc(t.codeLbl)}</div><div class="code" style="padding-top:6px;font:400 26px/1.1 ${F};letter-spacing:1px;color:${C.bibInk};white-space:nowrap">${esc(p.code)}</div></td><td width="20" align="right" valign="bottom">${pin}</td></tr></table></td></tr></table>`, '26px 32px 0')}
${row(`${button(url, t.cta)}<div style="padding-top:14px;text-align:center;font:400 14px/1.5 ${F};color:${C.ink2}">${a(cal, t.cal)}${t.formNote ? `<br>${esc(t.formNote)}` : ''}</div>`, '26px 32px 0')}
${row(h2(t.placesT(fees.plazas)) + list(t.places))}
${row(`${h2(t.feesT)}<table ${TBL} style="margin-top:14px"><tr>${cards.map((c, i) => card(c, i === 0)).join('')}</tr></table>${note(esc(t.feesNote))}`)}
${row(h2(t.incT) + list(t.inc))}
${row(`<div style="padding:18px;border:1.5px solid ${C.granate};border-radius:12px;font:400 15px/1.65 ${F};color:${C.ink2}"><div style="padding-bottom:4px;font:400 19px/1.3 ${F};color:${C.ink}">${esc(t.segT(eur(fees.accidentes, L).replace(' ', '\u00a0')))}</div>${esc(t.segB)}</div>${note(`<span style="color:${C.ink}">${esc(t.noT)}</span> ${esc(t.noB)}`, '16px 0 0')}`, '20px 32px 0')}
${row(`${h2(t.payT)}<div style="padding-top:16px"><img src="${esc(asset('pagos-mini.png'))}" width="303" alt="${esc(t.payAlt)}" style="display:block;width:100%;max-width:303px;height:auto;border:0;color:${C.ink};font:400 14px/1.5 ${F}"></div>${note(esc(t.payB))}`)}
${row(`${h2(t.rbT)}<div style="padding-top:16px;line-height:0">${fullImg(asset('perfil-inter.png'), t.rbAlt, 1200, 420, rb)}</div><table ${TBL} style="margin-top:8px"><tr>${t.stats.map(stat).join('')}</tr></table>${list(t.rb)}${note(esc(t.rbNote), '12px 0 20px')}${button(rb, t.rbCta)}`, '40px 32px 0')}
${row(h2(t.prepT) + list(t.prep, ` ${a(SITE + t.rulesUrl, t.rules)}`), '40px 32px 0')}
${row(`<div style="padding-bottom:22px;text-align:center;font:400 30px/1.15 ${F};letter-spacing:-.8px;color:${C.ink}">${esc(t.claim)}</div>${button(url, t.cta)}`, '40px 32px 0')}
${row(`<div style="font:400 14px/1.7 ${F};color:${C.ink2}">${esc(t.help)}<br><br>${esc(base.sign)}<br><span style="color:${C.ink}">${esc(base.team)}</span><br>${a(home, 'ultratraillarre.org')} · ${a('https://www.instagram.com/ultratraillarre/', 'Instagram')} · ${a(CANAL, t.canal)}</div>`, '36px 32px 32px')}
</table>
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px"><tr><td class="px" style="padding:16px 32px;font:400 12px/1.6 ${F};color:${C.ink2}">${esc(NO_OFICIAL[L])} ${esc(t.legal)} ${a(SITE + base.priv, `ultratraillarre.org${base.priv}`)}</td></tr></table>
</td></tr></table></body></html>`;

  const li = (xs) => xs.map(([b, s]) => `- ${b} ${s}`);
  const text = [
    t.lead, '', t.intro, '', `${t.day}, ${t.hour}`, ...t.tz, '', `${t.codeLbl}: ${p.code}`, `${t.cta}: ${url}`, ...(t.formNote ? [t.formNote] : []), '',
    t.placesT(fees.plazas), ...li(t.places), '',
    t.feesT, ...cards.map(([n, c, g]) => `- ${n}: ${eur(c + g + fees.accidentes, L)} (${t.fee} ${eur(c, L)} + ${t.mgmt} ${eur(g, L)} + ${t.seg} ${eur(fees.accidentes, L)})`), t.feesNote, '',
    t.incT, ...li(t.inc), '', t.segT(eur(fees.accidentes, L)), t.segB, '', `${t.noT} ${t.noB}`, '',
    t.payT, t.payB, '', t.rbT, ...li(t.rb), t.rbNote, `${t.rbCta}: ${rb}`, '',
    t.prepT, ...li(t.prep), `${t.rules}: ${SITE}${t.rulesUrl}`, '', t.help, '', base.sign, base.team, home, '', NO_OFICIAL[L], `${t.legal} ${SITE}${base.priv}`
  ].join('\n');

  return { subject: t.subject, html, text };
}
