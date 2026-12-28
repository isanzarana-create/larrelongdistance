// Correo del 2 de enero de 2027 a los preinscritos: «la inscripción está abierta, aquí tienes tu enlace».
// Cumple la promesa del correo de preinscripción («te escribiremos ese día con el enlace de pago»).
// Misma estética que el correo de confirmación (emails-inscripcion.mjs): cabecera animada con la ruta real
// (public/correo/apertura-{es,eu,en}.gif, tools/make-mail-assets.py; Outlook de escritorio ve el 1.er fotograma, que es la
// composición completa), código en un resguardo, tarjetas de precio, pasos y botón con pulso suave (solo en los
// programas que admiten animación CSS y sin «reducir movimiento»; en el resto, botón fijo). Versión de texto plano.
// Las cifras de las cuotas llegan calculadas desde la configuración de la inscripción: nunca se escriben aquí.
// EU: primera pasada técnica, pendiente de revisión de Ignacio.
import { esc, MAIL_T } from './emails.mjs';
import { C, MONO, DISPLAY, SITE, TBL, asset, btn, label, fullImg, pin, fmtEur } from './emails-inscripcion.mjs';

const A = {
  es: {
    subject: (c) => `Ya puedes inscribirte · ${c} · Ultra Trail Larre®`,
    pre: 'La inscripción de la I Edición está abierta. Tu código de preinscripción ya va en el enlace.',
    title: 'Inscripción abierta', heroAlt: 'Es tu momento. La inscripción de Ultra Trail Larre®, I Edición, está abierta: 227 km y +5.590 m de desnivel, del 29 de octubre al 1 de noviembre de 2027.',
    lead: (n) => `${n}, ha llegado el día.`,
    intro: 'Desde hoy, 2 de enero de 2027, está abierta la inscripción de la I Edición de Ultra Trail Larre®. Te preinscribiste y, como te prometimos, aquí tienes tu enlace. Tu plaza se confirma cuando completas el pago.',
    band: 'Preinscripción', codeLbl: 'Tu código', codeNote: 'Ya va puesto en el enlace. Si entras a la web por otro camino, escríbelo en el formulario.',
    cta: 'Inscribirme y pagar', ctaNote: 'Página de pago segura de Stripe · IVA incluido',
    relay: (e) => `Te preinscribiste en relevos con el equipo «${e}». Cada participante se inscribe y paga por separado, con el mismo nombre de equipo (hasta 4 por equipo).`,
    feesTitle: 'Cuotas · IVA incluido', solo: 'Individual', relayFee: 'Relevos · por participante', fee: 'cuota', mgmt: 'gestión',
    insPend: 'El seguro individual de accidentes (Belsue) es obligatorio para todos y todavía no tiene precio: se pagará aparte y te avisaremos por correo. Sin ese seguro no hay dorsal (art. 11).',
    insPlus: (p) => `A la cuota se suma el seguro individual de accidentes (Belsue), obligatorio para todos: ${p}.`,
    stepsTitle: 'Cómo inscribirte en 3 pasos',
    steps: [
      ['Abre tu enlace', 'Tu código de preinscripción ya está puesto. El formulario tiene tres pasos y tu navegador guarda lo que vas escribiendo.'],
      ['Ten a mano tus datos', 'Documento (DNI, NIE o pasaporte), fecha de nacimiento, teléfono, un contacto de emergencia, tu talla de camiseta y tu responsabilidad civil: licencia federativa o póliza.'],
      ['Paga', 'En la página segura de Stripe, con tarjeta, Apple Pay, Google Pay o Bizum, entre otros. Al pasar al pago, tu plaza queda reservada 30 minutos.']
    ],
    after: 'En cuanto se complete el pago te llegará el correo de confirmación con tu número de inscripción.',
    facts: (n) => [['227 km', 'en autosuficiencia'], ['+5.590 m', 'de desnivel positivo'], [String(n), 'plazas en total']],
    closes: (n) => `La inscripción está abierta hasta el 15 de octubre de 2027 o hasta cubrir las ${n} plazas. La preinscripción no reserva plaza: la confirma el pago.`,
    help: '¿Dudas o algún problema con el pago? Responde a este correo citando tu código.',
    legal: 'Recibes este correo porque te preinscribiste en Ultra Trail Larre® con esta dirección y te dijimos que te escribiríamos el día de la apertura. Tratamos tus datos según nuestra política de privacidad:',
    pay: '/inscripcion/'
  },
  eu: {
    subject: (c) => `Orain eman dezakezu izena · ${c} · Ultra Trail Larre®`,
    pre: 'I. Edizioko izen-ematea zabalik dago. Zure aurre-izen-emateko kodea estekan doa jada.',
    title: 'Izen-ematea zabalik', heroAlt: 'Iritsi da. Ultra Trail Larre®-ren I. Edizioko izen-ematea zabalik dago: 227 km eta +5.590 m desnibel, 2027ko urriaren 29tik azaroaren 1era.',
    lead: (n) => `${n}, iritsi da eguna.`,
    intro: 'Gaurtik, 2027ko urtarrilaren 2tik, zabalik dago Ultra Trail Larre®-ren I. Edizioko izen-ematea. Aurre-izena eman zenuen eta, agindu bezala, hemen duzu zure esteka. Zure plaza ordainketa amaitzean berresten da.',
    band: 'Aurre-izen-ematea', codeLbl: 'Zure kodea', codeNote: 'Estekan jarrita doa jada. Webgunera beste bide batetik sartzen bazara, idatzi inprimakian.',
    cta: 'Izena eman eta ordaindu', ctaNote: 'Stripe-ren ordainketa-orri segurua · BEZa barne',
    relay: (e) => `Erreleboetan eman zenuen aurre-izena, «${e}» taldearekin. Parte-hartzaile bakoitzak bere aldetik ematen du izena eta ordaintzen du, talde-izen berarekin (gehienez 4 taldeko).`,
    feesTitle: 'Kuotak · BEZa barne', solo: 'Bakarka', relayFee: 'Erreleboka · parte-hartzaileko', fee: 'kuota', mgmt: 'kudeaketa',
    insPend: 'Banakako istripu-asegurua (Belsue) nahitaezkoa da guztientzat eta oraindik ez du preziorik: aparte ordainduko da eta posta bidez jakinaraziko dizugu. Aseguru hori gabe ez dago dortsalik (11. art.).',
    insPlus: (p) => `Kuotari banakako istripu-asegurua (Belsue) gehitzen zaio, nahitaezkoa guztientzat: ${p}.`,
    stepsTitle: 'Nola eman izena 3 urratsetan',
    steps: [
      ['Ireki zure esteka', 'Zure aurre-izen-emateko kodea jarrita dago. Inprimakiak hiru urrats ditu eta nabigatzaileak gordetzen du idazten duzuna.'],
      ['Izan eskura zure datuak', 'Agiria (NAN, AIZ edo pasaportea), jaiotze-data, telefonoa, larrialdietarako kontaktu bat, kamisetaren neurria eta zure erantzukizun zibila: federazio-lizentzia edo poliza.'],
      ['Ordaindu', 'Stripe-ren orri seguruan, txartelarekin, Apple Payrekin, Google Payrekin edo Bizumekin, besteak beste. Ordainketara pasatzean, zure plaza 30 minutuz gordeta geratzen da.']
    ],
    after: 'Ordainketa amaitu bezain laster, berrespen-mezua jasoko duzu zure izen-emate zenbakiarekin.',
    facts: (n) => [['227 km', 'autonomian'], ['+5.590 m', 'desnibel positibo'], [String(n), 'plaza guztira']],
    closes: (n) => `Izen-ematea 2027ko urriaren 15era arte dago zabalik, edo ${n} plazak bete arte. Aurre-izen-emateak ez du plazarik gordetzen: ordainketak berresten du.`,
    help: 'Zalantzarik edo arazorik ordainketarekin? Erantzun mezu honi zure kodea aipatuz.',
    legal: 'Mezu hau jasotzen duzu helbide honekin Ultra Trail Larre®-n aurre-izena eman zenuelako eta irekiera-egunean idatziko genizula esan genizulako. Zure datuak gure pribatutasun-politikaren arabera tratatzen ditugu:',
    pay: '/inscripcion/'
  },
  en: {
    subject: (c) => `Registration is open · ${c} · Ultra Trail Larre®`,
    pre: 'Registration for the 1st Edition is open. Your pre-registration code is already in the link.',
    title: 'Registration open', heroAlt: "It's time. Registration for Ultra Trail Larre®, 1st Edition, is open: 227 km and +5,590 m of elevation gain, from 29 October to 1 November 2027.",
    lead: (n) => `${n}, the day has come.`,
    intro: 'As of today, 2 January 2027, registration for the 1st Edition of Ultra Trail Larre® is open. You pre-registered and, as promised, here is your link. Your place is confirmed once you complete the payment.',
    band: 'Pre-registration', codeLbl: 'Your code', codeNote: 'It is already in the link. If you reach the website another way, type it into the form.',
    cta: 'Register and pay', ctaNote: 'Secure Stripe payment page · VAT included',
    relay: (e) => `You pre-registered as a relay runner with the team “${e}”. Each runner registers and pays separately, using the same team name (up to 4 per team).`,
    feesTitle: 'Fees · VAT included', solo: 'Solo', relayFee: 'Relay · per runner', fee: 'fee', mgmt: 'handling',
    insPend: 'Individual accident insurance (Belsue) is mandatory for everyone and does not have a price yet: it will be paid separately and we will let you know by email. No insurance, no bib (art. 11).',
    insPlus: (p) => `Individual accident insurance (Belsue), mandatory for everyone, is added to the fee: ${p}.`,
    stepsTitle: 'How to register in 3 steps',
    steps: [
      ['Open your link', 'Your pre-registration code is already filled in. The form has three steps and your browser keeps what you type.'],
      ['Have your details ready', 'ID document (DNI, NIE or passport), date of birth, phone, an emergency contact, your T-shirt size and your third-party liability cover: federation licence or insurance policy.'],
      ['Pay', 'On the secure Stripe page, by card, Apple Pay, Google Pay or Bizum, among others. When you go to payment, your place is held for 30 minutes.']
    ],
    after: 'As soon as the payment is complete you will receive the confirmation email with your registration number.',
    facts: (n) => [['227 km', 'self-supported'], ['+5,590 m', 'elevation gain'], [String(n), 'places in total']],
    closes: (n) => `Registration is open until 15 October 2027 or until all ${n} places are taken. Pre-registration does not hold a place: payment confirms it.`,
    help: 'Questions or a problem with the payment? Reply to this email quoting your code.',
    legal: 'You are receiving this email because you pre-registered for Ultra Trail Larre® with this address and we told you we would write on opening day. We process your data according to our privacy policy:',
    pay: '/en/registration/'
  }
};

const eur = (cents, lang) => (lang === 'en' ? '€' + (cents / 100).toFixed(2) : fmtEur(cents));

/** Enlace de pago con el código ya puesto (el formulario lo lee de ?codigo=). */
export const payUrl = (lang, code) => `${SITE}${(A[lang] || A.es).pay}?codigo=${encodeURIComponent(code)}`;

/**
 * @param {'es'|'eu'|'en'} lang
 * @param {{nombre:string, code:string, modalidad?:string, equipo?:string}} p  ficha de la preinscripción
 * @param {{solo:number, relay:number, gestSolo:number, gestRelay:number, accidentes:number, plazas:number}} fees  céntimos
 */
export function aperturaEmail(lang, p, fees) {
  const L = lang in A ? lang : 'es';
  const t = A[L]; const base = MAIL_T[L] || MAIL_T.es;
  const home = SITE + (base.home || '/');
  const url = payUrl(L, p.code);
  const nombre = String(p.nombre || '').trim() || (L === 'en' ? 'Hello' : L === 'eu' ? 'Kaixo' : 'Hola');
  const relay = p.modalidad === 'relevos' && p.equipo ? t.relay(p.equipo) : '';
  const cards = [[t.solo, fees.solo, fees.gestSolo], [t.relayFee, fees.relay, fees.gestRelay]];
  const insNote = fees.accidentes > 0 ? t.insPlus(eur(fees.accidentes, L)) : t.insPend;

  const card = ([name, cuota, gest], first) => `<td class="st" valign="top" width="50%" style="padding:0 ${first ? '8px' : '0'} 0 ${first ? '0' : '8px'}"><div style="padding:18px 18px 16px;background:${C.paper};border:1px solid ${C.line};border-radius:12px">
<div style="font:700 11px/1.3 ${MONO};letter-spacing:1.5px;text-transform:uppercase;color:${C.ink2}">${esc(name)}</div>
<div style="padding-top:8px;font:800 40px/1 ${DISPLAY};letter-spacing:-1.5px;color:${C.ink}">${esc(eur(cuota + gest, L))}</div>
<div style="padding-top:8px;font:400 12px/1.5 ${MONO};color:${C.ink2}">${gest ? `${esc(eur(cuota, L))} ${esc(t.fee)} + ${esc(eur(gest, L))} ${esc(t.mgmt)}` : esc(t.fee)}</div></div></td>`;

  const fact = ([big, small], i) => `<td class="st" valign="top" width="33%" style="padding:14px 10px 14px ${i ? '14px' : '0'};${i ? `border-left:1px solid ${C.line}` : ''}"><div style="font:800 26px/1 ${DISPLAY};letter-spacing:-1px;color:${C.ink}">${esc(big)}</div><div style="padding-top:6px;font:400 12px/1.4 ${MONO};color:${C.ink2}">${esc(small)}</div></td>`;

  // Botón principal grande, con pulso suave donde se admite animación (Apple Mail, iOS, Thunderbird…).
  const cta = `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" class="btnt"><tr><td class="btnc" align="center" style="padding:0"><a class="cta" href="${esc(url)}" style="display:inline-block;padding:20px 38px;border-radius:999px;background:${C.btn};border:1.5px solid ${C.btn};color:${C.on};font:700 15px/1 ${MONO};letter-spacing:1.5px;text-transform:uppercase;text-decoration:none">${esc(t.cta)} &rarr;</a></td></tr></table>`;

  const html = `<!doctype html><html lang="${L}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><meta name="x-apple-disable-message-reformatting"><title>${esc(t.title)}</title>
<style>:root{color-scheme:dark}a{color:${C.granate}}@media (prefers-reduced-motion:no-preference){.cta{animation:larrePulse 2.4s ease-in-out infinite}@keyframes larrePulse{0%,100%{box-shadow:0 0 0 0 rgba(229,86,95,.55)}60%{box-shadow:0 0 0 14px rgba(229,86,95,0)}}.tick{animation:larreBlink 1.2s steps(2,start) infinite}@keyframes larreBlink{to{visibility:hidden}}}@media (max-width:520px){.px{padding-left:20px!important;padding-right:20px!important}.lead{font-size:30px!important}.code{font-size:24px!important;letter-spacing:2px!important}.btnc{display:block!important}.btnc a{display:block!important;text-align:center!important;padding:18px 16px!important}.btnt{width:100%!important}.st{display:block!important;width:100%!important;padding:0 0 12px!important;border-left:0!important}}</style></head>
<body style="margin:0;padding:0;background:${C.sand};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${C.sand}">${esc(t.pre)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table ${TBL} style="background:${C.sand}"><tr><td align="center" style="padding:20px 8px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:${C.sand};border:1px solid ${C.line};border-radius:14px;overflow:hidden">

<tr><td style="padding:0;line-height:0;font-size:0">${fullImg(asset(`apertura-${L}.gif`), t.heroAlt, 1200, 1040, url)}</td></tr>

<tr><td class="px" style="padding:30px 32px 4px">
<div style="padding-bottom:14px;font:700 12px/1 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${C.granate}"><span class="tick">&#9679;</span>&nbsp; ${esc(t.title)}</div>
<h1 class="lead" style="margin:0 0 12px;font:800 36px/1.05 ${DISPLAY};letter-spacing:-1px;color:${C.ink}">${esc(t.lead(nombre))}</h1>
<p style="margin:0;font:400 15px/1.75 ${MONO};color:${C.ink2}">${esc(t.intro)}</p></td></tr>

<tr><td class="px" style="padding:26px 32px 6px">
<table ${TBL} style="background:${C.bib};border-radius:10px">
<tr><td style="background:${C.btn};border-radius:10px 10px 0 0;padding:12px 14px"><table ${TBL}><tr><td width="20" valign="middle">${pin}</td><td align="center" valign="middle" style="font:700 11px/1 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${C.on}">${esc(t.band)} · Ultra Trail Larre®</td><td width="20" align="right" valign="middle">${pin}</td></tr></table></td></tr>
<tr><td align="center" style="padding:20px 16px 6px">
<div style="font:600 11px/1 ${MONO};letter-spacing:2px;text-transform:uppercase;color:${C.bibInk2}">${esc(t.codeLbl)}</div>
<div class="code" style="padding-top:12px;font:700 30px/1 ${MONO};letter-spacing:3px;color:${C.bibInk}">${esc(p.code)}</div></td></tr>
<tr><td style="padding:0 14px 12px"><table ${TBL}><tr><td width="20" valign="bottom">${pin}</td><td align="center" style="padding:10px 6px 0;border-top:1.5px dashed ${C.bibInk2};font:400 12px/1.5 ${MONO};color:${C.bibInk2}">${esc(t.codeNote)}</td><td width="20" align="right" valign="bottom">${pin}</td></tr></table></td></tr>
</table></td></tr>

<tr><td class="px" align="center" style="padding:28px 32px 6px">${cta}
<div style="padding-top:12px;font:400 12px/1.5 ${MONO};color:${C.ink2}">${esc(t.ctaNote)}</div></td></tr>
${relay ? `<tr><td class="px" style="padding:18px 32px 0"><div style="padding:14px 16px;border:1.5px dashed ${C.granate};border-radius:10px;font:400 14px/1.65 ${MONO};color:${C.ink}">${esc(relay)}</div></td></tr>` : ''}

<tr><td class="px" style="padding:30px 32px 0">${label(t.feesTitle)}</td></tr>
<tr><td class="px" style="padding:12px 32px 0"><table ${TBL}><tr>${cards.map((c, i) => card(c, i === 0)).join('')}</tr></table></td></tr>
<tr><td class="px" style="padding:12px 32px 0;font:400 13px/1.6 ${MONO};color:${C.ink2}">${esc(insNote)}</td></tr>

<tr><td class="px" style="padding:30px 32px 4px">${label(t.stepsTitle)}
<table ${TBL} style="margin-top:12px">${t.steps.map(([h, s], i) => `<tr><td valign="top" width="52" style="padding:13px 0;border-top:1px solid ${C.line};font:700 14px/1.4 ${MONO};color:${C.granate}">[${String(i + 1).padStart(2, '0')}]</td><td valign="top" style="padding:13px 0;border-top:1px solid ${C.line}"><div style="font:700 15px/1.4 ${MONO};color:${C.ink}">${esc(h)}</div><div style="padding-top:3px;font:400 14px/1.65 ${MONO};color:${C.ink2}">${esc(s)}</div></td></tr>`).join('')}</table>
<p style="margin:8px 0 0;font:400 14px/1.65 ${MONO};color:${C.ink2}">${esc(t.after)}</p></td></tr>

<tr><td class="px" style="padding:26px 32px 4px"><table ${TBL} style="border-top:1.5px solid ${C.ink};border-bottom:1.5px solid ${C.ink}"><tr>${t.facts(fees.plazas).map(fact).join('')}</tr></table></td></tr>

<tr><td class="px" align="center" style="padding:28px 32px 4px">${btn(url, t.cta, true).replace(/^<td[^>]*>/, '<div>').replace(/<\/td>$/, '</div>')}</td></tr>

<tr><td class="px" style="padding:20px 32px 4px;font:400 13px/1.65 ${MONO};color:${C.ink2}">${esc(t.closes(fees.plazas))}</td></tr>
<tr><td class="px" style="padding:16px 32px 32px;font:400 14px/1.7 ${MONO};color:${C.ink2}">${esc(t.help)}<br><br>${esc(base.sign)}<br><span style="color:${C.ink}">${esc(base.team)}</span><br><a href="${esc(home)}" style="color:${C.granate}">ultratraillarre.org</a></td></tr>
</table>
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px"><tr><td class="px" style="padding:16px 32px;font:400 11px/1.6 ${MONO};color:${C.ink2}">${esc(t.legal)} <a href="${SITE}${base.priv}" style="color:${C.granate}">ultratraillarre.org${esc(base.priv)}</a></td></tr></table>
</td></tr></table></body></html>`;

  const text = [
    t.lead(nombre), '', t.intro, '',
    `${t.codeLbl}: ${p.code}`, t.codeNote, '',
    `${t.cta}: ${url}`, '',
    ...(relay ? [relay, ''] : []),
    t.feesTitle + ':', ...cards.map(([n, cu, g]) => `  ${n}: ${eur(cu + g, L)}${g ? ` (${eur(cu, L)} ${t.fee} + ${eur(g, L)} ${t.mgmt})` : ''}`), insNote, '',
    t.stepsTitle + ':', ...t.steps.map(([h, s], i) => `${i + 1}. ${h}. ${s}`), t.after, '',
    t.closes(fees.plazas), '', t.help, '', base.sign, base.team, home, '', `${t.legal} ${SITE}${base.priv}`
  ].join('\n');

  return { subject: t.subject(p.code), html, text };
}
