// Recordatorio a los preinscritos antes del 2 de enero de 2027: cuándo se abre, cuánto cuesta, qué incluye, cómo se paga
// y qué trae el roadbook. Versión mínima, con la paleta de la web y una sola tipografía (29 dic 2026). Los importes llegan calculados: nunca se escriben aquí.
// Decisión de Ignacio (29 dic 2026): no se menciona la camiseta ni se saluda por el nombre. El roadbook está cartografiado, no comprobado sobre el
// terreno, y el correo lo dice. EU: primera pasada técnica, pendiente de revisión de Ignacio.
import { esc, MAIL_T } from './emails.mjs';
import { C, SITE, TBL, asset, fullImg, fmtEur } from './emails-inscripcion.mjs';

const CANAL = 'https://whatsapp.com/channel/0029Vb9MTl9LNSa6d7TeoM0m';
const PAGOS = 'Visa, Mastercard, American Express, Apple Pay, Google Pay, Bizum';

const R = {
  es: {
    subject: 'La inscripción abre el 2 de enero a las 00:00 · Ultra Trail Larre®',
    pre: 'Noche del viernes 1 al sábado 2. Precio final, formas de pago y roadbook, aquí.',
    heroAlt: '2 de enero, 00:00 h. Se abre la inscripción de Ultra Trail Larre®: 227 km y +5.590 m, del 29 de octubre al 1 de noviembre de 2027.',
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
    rbT: 'El roadbook: los 227 km, kilómetro a kilómetro',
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
    heroAlt: 'Urtarrilak 2, 00:00. Ultra Trail Larre®-ren izen-ematea irekiko da: 227 km eta +5.590 m, 2027ko urriaren 29tik azaroaren 1era.',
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
    rbT: 'Roadbooka: 227 km-ak, kilometroz kilometro',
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
    heroAlt: '2 January, 00:00. Registration opens for Ultra Trail Larre®: 227 km and +5,590 m, from 29 October to 1 November 2027.',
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
    rbT: 'The roadbook: all 227 km, kilometre by kilometre',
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

  // Una sola familia, dos tamaños de texto, dos tonos y un único acento: el botón. Sin cajas, líneas ni negritas.
  const F = "Inter,'Helvetica Neue',Helvetica,Arial,sans-serif";
  const P = `font:400 15px/1.65 ${F};color:${C.ink2}`;
  const ink = (x) => `<span style="color:${C.ink}">${esc(x)}</span>`;
  const a = (href, x) => `<a href="${esc(href)}" style="color:${C.ink};text-decoration:underline;text-underline-offset:3px">${esc(x)}</a>`;
  const row = (h, top = 52) => `<tr><td class="px" style="padding:${top}px 32px 0;${P}">${h}</td></tr>`;
  const h2 = (x) => `<h2 style="margin:0 0 14px;font:400 20px/1.35 ${F};letter-spacing:-.2px;color:${C.ink}">${esc(x)}</h2>`;
  const list = (xs, extra = '') => xs.map(([b, x], i) => `<div style="padding:0 0 9px">${ink(b)} ${esc(x)}${i === xs.length - 1 ? extra : ''}</div>`).join('');
  const small = (x, top = 10) => `<div style="padding-top:${top}px;font:400 13px/1.6 ${F};color:${C.ink2}">${x}</div>`;
  const price = ([name, cuota, gest], i) => `<tr><td valign="top" style="padding:${i ? 18 : 0}px 12px 0 0;${P}">${ink(name)}<div style="font:400 13px/1.6 ${F};color:${C.ink2}">${esc(`${t.fee} ${eur(cuota, L)} + ${t.mgmt.toLowerCase()} ${eur(gest, L)} + ${t.seg.toLowerCase()} ${eur(fees.accidentes, L)}`)}</div></td><td valign="top" align="right" style="padding:${i ? 18 : 0}px 0 0;font:400 20px/1.25 ${F};color:${C.ink};white-space:nowrap">${esc(eur(cuota + gest + fees.accidentes, L))}</td></tr>`;

  const html = `<!doctype html><html lang="${L}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><meta name="x-apple-disable-message-reformatting"><title>${esc(t.subject)}</title>
<style>:root{color-scheme:dark}@media (max-width:520px){.px{padding-left:20px!important;padding-right:20px!important}}</style></head>
<body style="margin:0;padding:0;background:${C.sand};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.sand}">${esc(t.pre)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table ${TBL} bgcolor="${C.sand}" style="background:${C.sand}"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.sand}">
<tr><td style="padding:0;line-height:0;font-size:0">${fullImg(asset(`recordatorio-min-${L}.gif`), t.heroAlt, 1200, 900, url)}</td></tr>
${row(`<h1 style="margin:0 0 14px;font:400 28px/1.25 ${F};letter-spacing:-.5px;color:${C.ink}">${esc(t.lead)}</h1>${esc(t.intro)}`, 28)}
${row(`${ink(`${t.day}, ${t.hour}`)}<br>${t.tz.map(esc).join('<br>')}<div style="padding-top:18px">${esc(t.codeLbl)}<br><span style="font:400 20px/1.5 ${F};letter-spacing:.5px;color:${C.ink};white-space:nowrap">${esc(p.code)}</span></div>`, 32)}
${row(`<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${C.btn}" style="border-radius:999px"><a href="${esc(url)}" style="display:block;padding:14px 26px;border-radius:999px;font:400 15px/1.2 ${F};color:${C.on};text-decoration:none">${esc(t.cta)}</a></td></tr></table><div style="padding-top:16px">${a(cal, t.cal)}</div>${t.formNote ? small(esc(t.formNote)) : ''}`, 28)}
${row(h2(t.placesT(fees.plazas)) + list(t.places))}
${row(`${h2(t.feesT)}<table ${TBL}>${cards.map(price).join('')}</table>${small(esc(t.feesNote), 16)}`)}
${row(`${h2(t.incT)}${list(t.inc)}`)}
${row(`${h2(t.segT(eur(fees.accidentes, L).replace(" ", "\u00a0")))}${esc(t.segB)}<div style="padding-top:14px">${ink(t.noT)} ${esc(t.noB)}</div>`)}
${row(`${h2(t.payT)}<img src="${esc(asset('pagos-mini.png'))}" width="303" alt="${esc(t.payAlt)}" style="display:block;width:100%;max-width:303px;height:auto;border:0;color:${C.ink};font:400 14px/1.5 ${F}">${small(esc(t.payB), 14)}`)}
${row(`${h2(t.rbT)}${list(t.rb)}${small(esc(t.rbNote), 4)}<div style="padding-top:14px">${a(rb, t.rbCta)}</div>`)}
${row(h2(t.prepT) + list(t.prep, ` ${a(SITE + t.rulesUrl, t.rules)}`))}
${row(`${ink(t.claim)}<div style="padding-top:22px">${esc(t.help)}</div><div style="padding-top:22px">${ink(base.team)}<br>${a(home, 'ultratraillarre.org')}<br>${a('https://www.instagram.com/ultratraillarre/', 'Instagram')}<br>${a(CANAL, t.canal)}</div>`)}
<tr><td class="px" style="padding:44px 32px 48px;font:400 12px/1.6 ${F};color:${C.ink2}">${esc(t.legal)} ${a(SITE + base.priv, `ultratraillarre.org${base.priv}`)}</td></tr>
</table></td></tr></table></body></html>`;

  const li = (xs) => xs.map(([b, s]) => `- ${b} ${s}`);
  const text = [
    t.lead, '', t.intro, '', `${t.day}, ${t.hour}`, ...t.tz, '', `${t.codeLbl}: ${p.code}`, `${t.cta}: ${url}`, ...(t.formNote ? [t.formNote] : []), '',
    t.placesT(fees.plazas), ...li(t.places), '',
    t.feesT, ...cards.map(([n, c, g]) => `- ${n}: ${eur(c + g + fees.accidentes, L)} (${t.fee} ${eur(c, L)} + ${t.mgmt} ${eur(g, L)} + ${t.seg} ${eur(fees.accidentes, L)})`), t.feesNote, '',
    t.incT, ...li(t.inc), '', t.segT(eur(fees.accidentes, L)), t.segB, '', `${t.noT} ${t.noB}`, '',
    t.payT, t.payB, '', t.rbT, ...li(t.rb), t.rbNote, `${t.rbCta}: ${rb}`, '',
    t.prepT, ...li(t.prep), `${t.rules}: ${SITE}${t.rulesUrl}`, '', t.help, '', base.sign, base.team, home, '', `${t.legal} ${SITE}${base.priv}`
  ].join('\n');

  return { subject: t.subject, html, text };
}
