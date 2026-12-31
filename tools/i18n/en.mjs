/* English content. Official facts only (tools/data/hechos.json). Written for the ultra community, not translated word for word. */
import PRIVACIDAD from './privacidad.mjs';
const PRIV = PRIVACIDAD.en;

export default {
  lang: 'en',
  locale: 'en_GB',
  label: 'English',
  paths: { home: '/en/', aviso: '/en/legal-notice/', priv: '/en/privacy-policy/', reg: '/en/rules/' },
  meta: {
    title: 'Ultra Trail Larre® 2027 · Official site · Basque Country ultra',
    description: 'Ultra Trail Larre®: a 227 km self-supported ultra-trail in the Basque Country (Euskadi), Spain. 29 October–1 November 2027, solo or as a relay team.',
    ogLine: 'Solo or relay · Álava · 29 Oct–1 Nov 2027',
    ogAlt: 'Ultra Trail Larre®: a self-supported ultra across the mountains of Álava, solo or relay, 29 October–1 November 2027'
  },
  ui: {
    skip: 'Skip to content',
    home: 'Ultra Trail Larre®, home',
    menu: 'Menu',
    menuOpen: 'Open menu',
    themeLight: 'Switch to light mode', themeDark: 'Switch to dark mode',
    menuClose: 'Close menu',
    langNav: 'Language',
    index: 'Section index',
    close: 'Close',
    prev: 'Previous photo',
    next: 'Next photo',
    viewPost: 'View on Instagram',
    followIg: 'Follow on Instagram',
    copy: 'Copy code',
    copied: 'Code copied',
    new: 'opens in a new tab',
    download: 'Download',
    footerOrg: 'Organised by',
    legal: 'Legal notice',
    privacy: 'Privacy policy',
    rules: 'Race rules',
    rights: 'All rights reserved.',
    back: 'Back to the site',
    backMenu: 'Back to menu',
    ctaPre: 'Pre-registration',
    ctaWa: "Let's talk"
  },
  nav: [
    ['preinscripcion', 'Pre-registration'],
    ['la-carrera', 'The race'],
    ['codigo-cero', 'Zero Waste Code'],
    ['descargas', 'Downloads'],
    ['colabora', 'Partner with us'],
    ['instagram', 'Photos'],
    ['faq', 'FAQ'],
    ['contacto', 'Contact'],
    ['medios', 'In the media'],
    ['canal', 'WhatsApp channel']
  ],
  hero: {
    eyebrow: 'First edition · 29 October–1 November 2027',
    modes: 'Solo or relay, in teams of 3 or 4.',
    claim: 'Just you, a tracker and your brevet.',
    sub: 'A self-supported ultra across the mountains of Álava. A 227 km loop that starts and finishes in Vitoria-Gasteiz.',
    cta: 'Pre-register',
    cta2: 'See the route',
    facts: [
      ['227', 'km loop'],
      ['+5,290', 'm of climbing'],
      ['300', 'places'],
      ['3–4', 'people per relay team'],
      ['La Florida', 'start and finish, Vitoria-Gasteiz']
    ]
  },
  race: {
    h2: 'The race',
    lead: 'One start, one finish and the mountains of Álava in between. What happens between the two is up to you.',
    blocks: [
      ['Self-supported', 'Ultra Trail Larre® is a self-supported ultra: no organiser aid stations, and outside assistance only at the permitted points. You decide what to carry, when to eat, when to sleep and how to manage your water. You prepare for it like an expedition, not like a circuit.'],
      ['Solo or relay, in teams of 3 or 4', 'You can run all 227 km on your own or share them in a relay team of 3 or 4 people. Each team organises itself as it likes: there is a single tracker that passes from one runner to the next, and the only rule is to go through every control. It is one of the defining features of Ultra Trail Larre®: a 227 km self-supported ultra that you can also live as a team.'],
      ['Just you, a tracker and your brevet', 'A tracker follows you for the whole race, and your brevet records your passage through the controls. Navigation is part of the challenge.'],
      ['Philosophy', 'It is not a mass-participation race and does not want to be. There are 300 places, and that number is an identity, not a market parameter. For many people, the challenge will simply be to finish.'],
      ['The mountains', 'We cross ranges, villages and vineyards of Álava where people live all year round. We pass through with respect and leave no trace: that is the condition for coming back.'],
      ['A self-supported ultra-trail from the Basque Country, Spain', 'Ultra Trail Larre® is born and run in Álava, in the heart of the Basque Country (Euskadi), Spain. It is the territory’s reference ultra-trail for runners looking for real self-sufficiency: no organiser aid stations, outside assistance only at the permitted points, and the option to run it as a relay too.']
    ],
    forYouH: 'Is it for you?',
    forYou: 'Ultra Trail Larre® is not a beginner’s race. It asks for previous long-distance experience, a cool head in the small hours and acceptance of the Zero Waste Code. If that sounds more like a privilege than a sacrifice, this is your race.'
  },
  zero: {
    h2: 'Zero Waste Code',
    lead: 'What goes into the mountains with you comes out of the mountains with you. The only trace we leave is our footprints.',
    blocks: [
      ['Your bag', 'Your own rubbish bag in a fixed pocket, always the same one.'],
      ['Every wrapper', 'Gel and bar tabs tied or pocketed the moment you open them, never “later”.'],
      ['Before the start', 'Decant what you can into reusable bags so you carry less packaging from the beginning.']
    ],
    note: 'The conditions of the Zero Waste Code are in the <a href="{reglamento}">rules</a>.'
  },
  routePage: {
    path: '/en/route/',
    metaTitle: 'Ultra Trail Larre® route: 227 km, 5,290 m of climbing',
    metaDesc: 'Route, profile and elevation of Ultra Trail Larre®: 227 km loop, 5,290 m of climbing, from Vitoria-Gasteiz through Álava. 6 controls, GPX track.',
    eyebrow: 'The route',
    h1: 'Route and elevation: 227 km across the mountains of Álava',
    lead: 'Ultra Trail Larre® is a 227 km loop with 5,290 m of positive elevation that starts and finishes at the kiosk in Parque de La Florida, in Vitoria-Gasteiz. It is run self-supported, with a tracker and a brevet, solo or as a relay team of 3 or 4. The first edition takes place from 29 October to 1 November 2027.',
    figsTitle: 'The route in numbers',
    extraFigs: [['Lowest point', '{min} m'], ['Highest point', '{max} m'], ['Categories', 'Solo or relay (teams of 3 or 4)'], ['Date', '29 October–1 November 2027'], ['Places', '300']],
    terrainTitle: 'What the terrain is like',
    terrain: 'According to the route plan on Komoot, roughly {np}% of the 227 km runs on unpaved tracks and trails and {pv}% on asphalt or paved tracks. These figures are indicative: the real condition of the terrain may vary with the season and the weather.',
    nextTitle: 'Before the start',
    next: ['The first edition takes place from 29 October to 1 November 2027.', 'Pre-registration closes on 1 January 2027 at 23:59 (CET); registration with payment opens on 2 January 2027 at 00:00.', 'The 300 places go to whoever completes payment first; pre-registration does not guarantee or hold a place.'],
    ctaPre: 'Pre-registration',
    ctaRules: 'Race rules (PDF)',
    more: 'Full route page'
  },
  route: {
    h2: 'The route',
    lead: 'A 227 km loop with 5,290 m of climbing, starting and finishing at the bandstand in La Florida Park, Vitoria-Gasteiz.',
    figs: [
      ['Distance', '227 km'],
      ['Elevation gain', '+5,290 m'],
      ['Start and finish', 'La Florida Park'],
      ['Controls', '6 (4 confirmed)']
    ],
    mapTitle: 'Route map',
    mapAlt: 'Schematic map of the 227 km loop, starting and finishing at La Florida Park in Vitoria-Gasteiz, with the four confirmed controls: Peñacerrada, Laguardia, Santa Cruz de Campezo and Agurain.',
    startLabel: 'Start and finish',
    profileTitle: 'Elevation profile',
    profileSub: 'One column per kilometre, from the track. From the lowest point, {min} m, to the highest, {max} m.',
    profileAlt: 'Elevation profile of the route, one column per kilometre, between {min} and {max} metres.',
    kmAxis: 'km',
    ctrlTitle: 'Confirmed controls',
    ctrlHead: ['Control', 'Approx. km on the track'],
    ctrlNote: 'There are six controls in total: these four are confirmed and the other two are still to be defined. Kilometres are approximate and follow the direction of the published track.',
    towns: { penacerrada: 'Peñacerrada', laguardia: 'Laguardia', campezo: 'Santa Cruz de Campezo', agurain: 'Agurain' },
    rKm: 'Km',
    rEle: 'Elevation',
    rSlope: 'Gradient',
    sliderLabel: 'Position along the route',
    interactHint: 'Hover, swipe or use the keyboard arrow keys on the profile or the map to see the kilometre, elevation and gradient.',
    surfTitle: 'Surface types',
    surfSub: 'Split of the 227 km according to the route plan in Komoot, which classifies surfaces using OpenStreetMap data. It is indicative: the real condition of the terrain may vary with weather and roadworks.',
    wayTitle: 'Way types',
    surfaces: { pistaNoPav: 'Unpaved track', caminoNatural: 'Natural path', pistaPav: 'Paved track', grava: 'Gravel path', asfalto: 'Asphalt', pistaAlpina: 'Alpine track', desconocido: 'Unknown' },
    ways: { senda: 'Path', sendero: 'Trail', carretera: 'Road', vereda: 'Footpath', camino: 'Track', calle: 'Street', senderoMontana: 'Mountain trail', fueraVias: 'Off the known routes', carreteraNacional: 'National road' },
    gpx: 'Download the track (GPX)',
    mapsStart: 'How to get to the start',
    anim: { skip: 'Skip the animation', replay: 'Replay the route', legend: 'Altitude', climb: 'climbing', north: 'N', scale: '10 km', legendAlt: 'Route colour key by altitude:' }
  },
  ig: {
    h2: 'Photos',
    lead: 'From the mountains. The latest from @ultratraillarre.',
    gallery: 'Instagram photo gallery',
    open: 'Enlarge photo {n} of {total}',
    dialog: 'Photo viewer',
    counter: 'Photo {n} of {total}'
  },
  popup: {
    eyebrow: 'Ultra Trail Larre® · First edition',
    title: 'Pre-registration opens today',
    titleOpen: 'Pre-registration closes on 1 January',
    body: 'Until 1 January at 23:59 (CET). Paid registration opens on 2 January at 00:00: 300 places, in order of payment.',
    countdownLabel: 'Opens in',
    cta: 'Go to pre-registration',
    close: 'Close'
  },  /* Aviso de apertura de la inscripción con pago (2 ene 2027). Mismo diseño que el de preinscripción. */
  popupInscripcion: {
    eyebrow: 'Ultra Trail Larre® · First edition',
    title: 'Registration opens today',
    titleOpen: 'Registration is now open!',
    body: '300 spots, allocated in order of payment. Go solo or as a relay team, and secure your place.',
    countdownLabel: 'Opens in',
    cta: 'Go to registration',
    href: '/en/registration/',
    close: 'Close'
  },

  pre: {
    h2: 'Pre-registration',
    lead: '300 places, allocated in order of payment.',
    points: [
      '<strong>Pre-registration closes on 1 January 2027 at 23:59 (CET).</strong> Paid registration opens on <strong>2 January at 00:00</strong>, and no further pre-registrations are accepted from then.',
      'Entry fee: <strong>€185</strong> for individual runners; <strong>€135</strong> per participant in relays (teams of 3 or 4). Total with the handling fee and accident insurance, both mandatory: <strong>€217.14</strong> and <strong>€164.64</strong>.',
      'You can add a short personal description: it is optional and does not affect your place.',
      'There is no bib reservation and no motivation letter.',
      '<strong>Pre-registering does not guarantee a place.</strong> You will receive a reference code. Registration opens on <strong>2 January 2027</strong>, with payment from that day: your place is confirmed once you pay.',
      'We do not ask for your ID number at this stage; we will ask when you confirm your place.'
    ],
    endedTitle: 'Pre-registration is closed',
    endedText: 'It closed on 1 January 2027 at 23:59 (CET). Paid registration has been open since 2 January at 00:00: 300 places, in order of payment. If you pre-registered, keep your reference code to hand.',
    endedCta: 'Go to registration',
    closedTitle: 'Pre-registration is unavailable right now',
    closedText: 'Pre-registration has been open since 1 December 2026. If you see this notice, the form is unavailable right now: write to us at ignacio@musubigara.org.',
    countdownLabel: 'Opens in',
    noscript: 'You need JavaScript turned on to pre-register. If you cannot turn it on, write to us at {email}.',
    unavailable: 'We could not check whether pre-registration is open. Reload the page or write to us at {email}.',
    form: {
      legend: 'Your details',
      nombre: 'First name',
      apellidos: 'Surname',
      edad: 'Age',
      sexo: 'Sex',
      sexoOpts: [['mujer', 'Female'], ['hombre', 'Male'], ['otro', 'Other / prefer not to say']],
      sexoPh: 'Choose an option',
      email: 'Email address',
      referencias: 'Previous races and references',
      referenciasHint: 'Optional. Long races, ultras, crossings or challenges you have completed.',
      modalidad: 'Category',
      modalidadOpts: [['individual', 'Solo'], ['relevos', 'Relay (team of 3 or 4)']],
      equipo: 'Team name',
      equipoHint: 'Each team member pre-registers separately using this same name. Teams are made up of 3 or 4 people.',
      federado: 'Are you a member of a mountaineering federation?',
      si: 'Yes',
      no: 'No',
      federacion: 'Which federation?',
      descripcion: 'Personal description',
      descripcionHint: 'Optional. Tell us who you are and why you want to run it. It does not affect your place. Do not write health data.',
      observaciones: 'Comments',
      observacionesHint: 'Optional. Questions or comments. Do not write health data.',
      whatsapp: 'I would like to receive Ultra Trail Larre® updates on WhatsApp and an invitation to its community (optional).',
      merch: 'I want a 10% discount on official merchandise (optional). You will receive by email a personal, single-use code, redeemable at bib collection and valid until bib collection ends.',
      telefono: 'Phone number',
      telefonoHint: 'With the international prefix if it is not Spanish (for example, +33 …). We will use it to organise the race and tell you about changes or emergencies.',
      consent: 'I have read the data protection information and the <a href="{priv}">privacy policy</a>.',
      submit: 'Send pre-registration',
      sending: 'Sending…',
      required: 'required',
      count: '{n} / {max}'
    },
    errors: {
      title: 'Please check these fields:',
      required: 'This field is required.',
      email: 'Enter a valid email address.',
      age: 'Enter an age between 18 and 65.',
      phone: 'Enter a valid phone number.',
      min: 'Tell us a little more (at least {min} characters).',
      consent: 'Please tick this box to continue.',
      network: 'We could not send the form. Check your connection and try again, or write to us at {email}.',
      server: 'Something went wrong on our side. Nothing has been lost: try again in a few minutes or write to us at {email}.',
      closed: 'The form is unavailable right now. Write to us at ignacio@musubigara.org.',
      ended: 'Pre-registration closed on 1 January 2027 at 23:59 (CET). Register with payment at ultratraillarre.org/en/registration/.',
      rate: 'You have sent several forms in a row. Wait a few minutes and try again.',
      spam: 'We could not validate the submission. Reload the page and try again.'
    },
    ok: {
      title: 'Pre-registration received',
      lead: 'Thank you, {nombre}. This is your reference code:',
      already: 'You were already pre-registered with this email. For security we do not show your code here: we have sent it to your inbox again (check your spam folder too).',
      next: 'We have sent a confirmation email to <strong>{email}</strong>. If you cannot see it within a few minutes, check your spam folder.',
      steps: ['Keep your code: you will need it for any enquiry.', 'Pre-registering does not guarantee a place.', 'Registration, with payment, opens on 2 January 2027.'],
      mailFailed: 'Your pre-registration has been saved, but we could not send you the confirmation email. Keep this code and write to us at {email} if you need it.'
    }
  },
  dl: {
    h2: 'Downloads',
    lead: 'To read at your own pace and take with you.',
    items: {
      gpx: ['Route track', 'The whole route as a GPX file, with the start and finish marked, ready to load onto your watch or phone.'],
      roadbook: ['Roadbook', 'The route kilometre by kilometre: water, food open as you pass, turns, shelters, the Cabredo cut-off and drop bag, and timings for your crew.', 'Interactive page, in Spanish']
    },
    version: 'version',
    pdf: 'PDF'
  },
  faq: {
    h2: 'FAQ',
    lead: 'The essentials, plainly. If something is missing, write to us.',
    items: [
      ['When is the race?', 'The first edition takes place <strong>from 29 October to 1 November 2027</strong>, starting and finishing at La Florida Park in Vitoria-Gasteiz.'],
      ['Can it be run as a relay?', 'Yes. Besides the solo option, you can run it as a relay in a <strong>team of 3 or 4 people</strong>. Each team organises itself as it likes: you carry a single tracker that is handed to the next runner, and the only rule is to go through every control. The relay fee is <strong>€135</strong> per participant; <strong>€164.64</strong> in total with the handling fee and accident insurance, both mandatory.'],
      ['How many people are in a relay team?', '<strong>3 or 4 people.</strong> You split the 227 km however you like, always with a single tracker per team.'],
      ['Where are the start and the finish?', 'At the bandstand in La Florida Park, Vitoria-Gasteiz (Basque Country, Spain). The route is a loop: you start and finish in the same place.'],
      ['How long is it and how much climbing?', '<strong>227 km</strong> and <strong>+5,290 m</strong> of elevation gain, self-supported.'],
      ['What does self-supported mean at Ultra Trail Larre®?', 'There are no organiser aid stations, and outside assistance is only allowed at the permitted points. You decide what to carry, when to eat, when to sleep and how to manage your water. A tracker follows you throughout and your brevet records your passage through the controls; navigation is part of the challenge.'],
      ['When does pre-registration open?', 'In two stages: <strong>pre-registration</strong> (no payment) opened on <strong>1 December 2026</strong> and <strong>closes on 1 January 2027 at 23:59 (CET)</strong>; <strong>registration</strong>, with payment in euros, opens on <strong>2 January 2027 at 00:00</strong>. There is no pre-registration after that.'],
      ['How are the 300 places allocated?', 'In order of payment: places go to whoever completes paid registration first, from 2 January 2027. The personal description is optional and does not affect your place. There is no bib reservation and no motivation letter.'],
      ['Does pre-registering guarantee a place?', 'No. When you pre-register you receive a reference code by email. Registration opens on <strong>2 January 2027</strong>, with payment from that day, and your place is confirmed once you pay.'],
      ['What data do you ask for?', 'Category (solo or relay) and, for relays, the team name; first name, surname, age, sex, email, phone number, previous races, whether you are a member of a mountaineering federation and, if you wish, a short personal description and comments. The privacy policy explains what we use each item for. We will ask for your ID number when you confirm your place.'],
      ['How do the controls work?', 'There are six controls. Four are confirmed (Agurain, Santa Cruz de Campezo, Laguardia and Peñacerrada) and the other two are still to be defined. A tracker follows you throughout the race and your brevet records your passage.'],
      ['What is the time limit?', '<strong>60 hours</strong> from the start on Friday 29 October at 14:00: the finish closes on <strong>Monday 1 November at 1:00 a.m.</strong> The cut-off is based on a reference average of 4 km/h; the 60-hour limit leaves a margin over that average. There is a <strong>cut-off control at Cabredo</strong> (km 106.6), which you must pass before 16:40 on Saturday 30; your <strong>drop bag</strong> is there too, up to 40 litres, handed in at the start and returned at the finish.'],
      ['What happens if I drop out?', 'The organiser only picks up runners who withdraw in a town or village on or near the course, never on the mountain. If you drop out, make your own way to the nearest village and let us know. In case of injury or a risk to your safety, call 112 (SOS Deiak).'],
      ['What is the Zero Waste Code?', 'What goes into the mountains with you comes out with you. Leaving any waste means disqualification, under the <a href="{reglamento}">race rules</a>.'],
      ['Where can I read the rules?', 'In the <a href="{reglamento}">race rules</a>, with every condition of the 1st edition. You can also download them as a <a href="{reglamentoPdf}">PDF</a>.']
    ]
  },
  partners: {
    h2: 'Partner with us',
    lead: 'Ultra Trail Larre® is a small race, made with care. If you want to get involved, we start with a conversation. If you would rather read first, here is our sponsorship deck.',
    dossier: ['Sponsorship deck (PDF)', 'Dossier en castellano (PDF)'],
    types: [
      ['Brands', 'Durable, well-made kit and products that make sense in the mountains. Tell us what you would do and why it fits.'],
      ['Institutions', 'Territory, support and open doors: bodies that want their region to be discovered with respect.'],
      ['Media', 'A point of view, a story and a loudspeaker for a race that prefers silence, aimed at the ultra community.'],
      ['Event operators', 'Tracking, safety, logistics and production: the expertise that keeps the infrastructure invisible.']
    ],
    formTitle: 'Tell us your idea',
    form: {
      empresa: 'Company or organisation',
      persona: 'Contact person',
      cargo: 'Job title',
      email: 'Email address',
      tipo: 'Type of partnership',
      tipoPh: 'Choose an option',
      tipoOpts: [['marca', 'Brand'], ['institucion', 'Institution'], ['medio', 'Media outlet'], ['operador', 'Event operator'], ['otro', 'Other']],
      mensaje: 'Message',
      mensajeHint: 'What you would like to do and what you expect from the conversation.',
      consent: 'I have read the data protection information and the <a href="{priv}">privacy policy</a>.',
      submit: 'Send message',
      sending: 'Sending…'
    },
    errors: {
      title: 'Please check these fields:',
      required: 'This field is required.',
      email: 'Enter a valid email address.',
      min: 'Tell us a little more (at least {min} characters).',
      consent: 'Please tick this box to continue.',
      network: 'We could not send the message. Check your connection and try again, or write to us at {email}.',
      server: 'Something went wrong on our side. Try again in a few minutes or write to us at {email}.',
      rate: 'You have sent several messages in a row. Wait a few minutes and try again.',
      spam: 'We could not validate the submission. Reload the page and try again.'
    },
    ok: {
      title: 'Message received',
      lead: 'Thank you, {nombre}. We have sent a confirmation email to <strong>{email}</strong> and we will reply personally.',
      mailFailed: 'Your message has been saved, but we could not send you the confirmation. We will reply all the same.'
    }
  },
  media: {
    h2: 'In the media',
    podcast: '{medio} podcast, episode #{n}',
    inLang: { es: 'in Spanish', eu: 'in Basque', fr: 'in French' },
    tipo: { NewsArticle: 'Press', RadioReport: 'Radio', PodcastEpisode: 'Podcast' },
    leer: { NewsArticle: 'Read on {m}', RadioReport: 'Read on {m}' }
  },
  canal: {
    h2: 'WhatsApp channel',
    lead: 'Follow us on WhatsApp and get the race news that matters without having to look for it.',
    points: ['<strong>News.</strong> Each step of the first edition, as it is confirmed.', '<strong>Key announcements.</strong> Dates, deadlines and changes.', '<strong>Race information.</strong> Route, gear and rules.'],
    cta: 'Follow the channel',
    pill: 'Channel',
    qr: 'Or scan the code with your phone',
    qrAlt: 'QR code for the Ultra Trail Larre® WhatsApp channel',
    note: 'It is free and you can unfollow at any time. Other followers cannot see your name or number. The channel is for information only: official communications are still by email and phone.',
    okText: 'Follow the WhatsApp channel too: that is where we post race news.',
    mock: { alt: 'Animation: the Ultra Trail Larre® channel receives three updates, about registration opening, the route and the gear.', sub: 'Channel', msgs: [['News', 'Registration opens on 2 January 2027.'], ['Route', '227 km and +5,290 m. The GPX track is already on the website.'], ['Gear', 'The mandatory gear list is in article 5 of the rules.']] }
  },
  contact: {
    h2: 'Contact',
    lead: 'Questions, ideas, or just want to tell us why you want to run it? Write to us.',
    labels: { email: 'Email', ig: 'Instagram', wa: 'WhatsApp', map: 'Start and finish' },
    mapText: 'La Florida Park, Vitoria-Gasteiz',
    waText: 'Message us on WhatsApp',
    waMsg: 'Hello, I would like to talk about Ultra Trail Larre®',
    org: 'Ultra Trail Larre® is organised by Ignacio Sanz Arana (<a href="https://musubigara.org/en/" rel="noopener">Musubigara®</a>).'
  },
  aria: { social: 'Social media and contact', ig: 'Ultra Trail Larre® on Instagram', wa: 'WhatsApp', map: 'How to get to the start, La Florida Park' },
  notFound: { title: 'Page not found', text: 'This address does not exist or has moved. Go back to the home page or write to us if you were looking for something specific.', home: 'Go to the home page' },
  legal: {
    updated: 'Last updated',
    aviso: {
      title: 'Legal notice',
      metaDesc: 'Legal notice of ultratraillarre.org, the website of Ultra Trail Larre®.',
      date: '29 December 2026',
      sections: [
        ['1. Identification details', ['In compliance with Article 10 of Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), this website is owned by:', '<strong>Owner:</strong> Ignacio Martín Sanz Arana, holder of the Ultra Trail Larre® brand (organised by Musubigara®).<br><strong>Tax ID (NIF):</strong> 72752567W<br><strong>Address:</strong> Ricardo Sacristán 38, 01008, Vitoria-Gasteiz (Álava), Spain.<br><strong>Email:</strong> <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a><br><strong>Telephone:</strong> +34 620 463 558']],
        ['2. Purpose and terms of use', ['This website presents the Ultra Trail Larre® race and lets you pre-register, register with payment and contact the organisers. Accessing and using the site makes you a user and implies acceptance of this legal notice. Users agree to use the content appropriately, in accordance with the law, good faith and public order.']],
        ['3. Information about the race', ['The conditions of participation are those in the race rules and in the registration process. Holding the race is subject to the necessary administrative authorisations, and changes are governed by the race rules. Pre-registering does not guarantee a place and is not an entry to the race.']],
        ['4. Intellectual and industrial property', ['The texts, designs, images, logos, structure and other content of this website, and the Ultra Trail Larre® brand, belong to their owner or are used with due authorisation. Reproduction, distribution, public communication or transformation without express written authorisation is prohibited.']],
        ['5. Liability', ['Every effort is made to keep the information accurate and up to date, but the absence of errors and the continuous availability of the site are not guaranteed. The website may contain links to third-party sites (social media, WhatsApp, maps) over whose content we have no control and for which we accept no responsibility.']],
        ['6. Data protection', ['Personal data is processed in accordance with the <a href="{priv}">privacy policy</a>.']],
        ['7. Governing law and jurisdiction', ['This legal notice is governed by Spanish law. If the user is a consumer, the competent courts are those set by law, including those of their place of residence. In all other cases, the courts of Vitoria-Gasteiz.']]
      ]
    },
    priv: PRIV.priv,
    reg: {
      title: 'Race rules',
      metaDesc: 'Official race rules of Ultra Trail Larre® 2027: self-sufficiency, mandatory gear, controls, time limit, relay teams, insurance and the Zero Waste Code.',
      date: '31 December 2026',
      sections: [
        ['1. Purpose and scope', ['These rules govern participation in Ultra Trail Larre®, 1st Edition (29 October to 1 November 2027), and bind the organiser and everyone who registers. Express acceptance happens when you complete registration, with payment, which opens on 2 January 2027 at 00:00 (Spanish peninsular time). Pre-registering does not imply acceptance of these rules.', 'If the website, emails or social media say something different, these rules apply, unless what was announced before registration is more favourable to the participant.']],
        ['2. Organiser', ['Ultra Trail Larre® is organised by Ignacio Martín Sanz Arana (Tax ID 72752567W), with an address at Ricardo Sacristán 38, 01008, Vitoria-Gasteiz (Álava), Spain, under the Musubigara® brand (“the organiser”). Official contact: <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> and telephone +34 620 463 558.']],
        ['3. Edition, date, venue and categories', ['The 1st Edition takes place from 29 October to 1 November 2027, starting and finishing at the kiosk in Parque de La Florida, Vitoria-Gasteiz (Álava). The race starts on Friday 29 October 2027 at 14:00 and the finish closes on Monday 1 November 2027 at 1:00 a.m. (local time), as set out in Article 9.', 'Ultra Trail Larre® is a <strong>non-official competition</strong>: it is not part of any sports federation’s calendar, awards no official titles and requires no federation licence. Holding it is subject to the necessary administrative authorisations; if they are refused or impose changes, Article 16 applies.', 'You can take part <strong>solo</strong>, running the full route on your own, or as a <strong>relay</strong>, in teams of 3 or 4 who split the route however they decide, with a single bib and a single tracker per team passed from one runner to the next. In both categories, going through every control on the route, in the official order and direction, is compulsory.']],
        ['4. The route, the controls and the surroundings', ['<strong>4.1. Route.</strong> It is a loop of approximately 227 km with 5,290 m of positive elevation, following the official track (GPX) published on the website. Figures may vary with the device and the measuring method. The latest official track announced prevails. Changes are governed by Article 16.', '<strong>4.2. Controls.</strong> There are six controls, checked through each runner’s or team’s tracker and brevet. Peñacerrada, Laguardia, Santa Cruz de Campezo and Agurain are confirmed; the other two are announced to registered participants by email as early as possible and always before the race. Not going through a control means disqualification, under Article 9.', '<strong>4.3. Roads open to traffic.</strong> The route includes paths, tracks, streets and roads. Except on the stretches and at the times the authorities decide otherwise, <strong>roads are open to traffic</strong>. Participants comply with traffic rules, cross at safe places, use a light at night and obey officers and race staff.', '<strong>4.4. Surroundings.</strong> There may be livestock, dogs, wildlife, forestry work, hunters and other users on the route. Participants close any gate they open, do not leave the track without good reason, and respect private property and protected areas.', '<strong>4.5. Unmarked.</strong> The route is not marked and navigation is part of the race. Any safety signs placed at crossings or dangerous points are not for navigation and do not replace the track.', '<strong>4.6. Roadbook.</strong> The roadbook and the information on water sources, shops and accommodation are for guidance only. The organiser does not guarantee that water is flowing or drinkable, or the opening hours of third parties.']],
        ['5. Self-sufficiency and mandatory gear', ['Ultra Trail Larre® is a self-supported race: the organiser provides no aid stations or outside assistance on the course, beyond the controls, tracker-based monitoring, the drop bag in section 5.7 and the safety arrangements in section 12.2. The course is not marked: navigation is part of the race and is done with the official track (GPX). Each runner decides and carries what they need to finish the race — food, water, warm clothing, lighting, and navigation and safety gear — and is solely responsible for that decision.', '<strong>5.1. General obligation.</strong> Every runner must carry the mandatory gear listed in section 5.2, from start to finish and over the whole course, in good working order and in their own size. In the relay category the obligation is individual: each team member carries the full mandatory gear for the whole leg they run. Mandatory gear is a safety minimum; meeting it does not relieve runners of adapting their kit to the weather forecast and their own pace. Figures marked as «recommended» are guidance and are not enforceable.', '<strong>5.2. Mandatory gear list.</strong>', '<strong>a) Running pack or vest</strong> large enough to carry all the mandatory gear throughout the race. It is the same for the whole course and cannot be swapped during the race; in relays, each team member uses their own during their leg.', '<strong>b) Mobile phone (smartphone)</strong> with an active line and voice and data coverage in Spain — runners on a foreign line must have roaming switched on — with the tracking app specified by the organiser installed, the organiser\'s safety numbers saved in the contacts; the phone must stay switched on throughout the race. Flight mode is forbidden. Recommended: a power bank with its cable.', '<strong>c) Personal cup</strong> holding at least 15 cl (150 ml). Bottles and soft flasks with a cap or valve are not accepted as a cup.', '<strong>d) Water reserve:</strong> containers able to carry at least 1.5 litres of water. The organiser may raise the required minimum to 2 litres, announcing it before the start depending on the weather forecast.', '<strong>e) Two headlamps</strong> in good working order, each with a set of spare batteries. Recommended: a main headlamp of at least 200 lumens.', '<strong>f) Survival blanket</strong> of at least 1.40 × 2.00 m.', '<strong>g) Whistle.</strong>', '<strong>h) Self-adhesive elastic bandage</strong> of at least 100 × 6 cm, suitable for a bandage or strapping.', '<strong>i) Food reserve.</strong> Recommended: 800 kcal (for example, 2 gels and 2 energy bars of 65 g).', '<strong>j) Waterproof and breathable jacket</strong> with an integrated hood, made with a waterproof and breathable membrane and with taped seams. Windproof garments or garments with only a water-repellent finish do not meet this requirement. Recommended: water column of 10,000 to 20,000 mm (Schmerber method, ISO 811) and evaporative resistance RET below 13 m²·Pa/W (ISO 11092).', '<strong>k) Full-length running trousers or tights</strong> covering the whole leg, or a combination of tights and leg sleeves or socks that cover it completely.', '<strong>l) Cap, bandana or neck tube (buff)</strong> to cover the head.', '<strong>m) Long-sleeved second thermal layer</strong>, cotton-free, of at least 180 g in size M; or, instead, a long-sleeved thermal top of at least 110 g in size M combined with a windproof jacket with a durable water-repellent (DWR) finish.', '<strong>n) Warm hat</strong> or, instead, a multifunctional neck tube in addition to the one in item l).', '<strong>o) Warm and waterproof gloves.</strong>', '<strong>p) Full-length waterproof and breathable overtrousers</strong> with taped seams.', '<strong>q) Identity document</strong>, original and valid (Spanish DNI or NIE, passport, or national identity card of the runner\'s country).', '<strong>r) Official race track (GPX)</strong> loaded on the mobile phone or on a GPS device and usable offline, so that navigation works without coverage. Recommended: a GPS device independent of the phone (watch or handheld unit) with the track loaded and enough battery life or charging for the whole race.', '<strong>s) Cash:</strong> at least €100.', '<strong>t) Mountain knife</strong> (folding pocket knife).', '<strong>5.3. Gear checks.</strong> The organiser will check the mandatory gear at bib collection, as a condition for starting, and may check it, in full or by sampling, at any control or point on the course. Runners must show any gear they are asked for. Anyone who does not present the full mandatory gear at the pre-race check may not start until they complete it.', '<strong>5.4. Breaches.</strong> Missing any item of mandatory gear during the race is penalised with a time penalty, except in the following cases. The following lead to disqualification under Article 9: missing the mobile phone, the headlamps, the survival blanket, the waterproof jacket or the water reserve; repeated breaches; and refusing a gear check.', '<strong>5.5. Weather adjustments.</strong> Depending on the weather forecast, the organiser may add items to the mandatory gear or raise its minimums, notifying registered participants in writing before the start. The list in this article is the minimum in force in all cases.', '<strong>5.6. Points where outside assistance is allowed.</strong> Outside assistance, meaning help given to a runner by anyone who is not part of the organisation, is only allowed at the points designated by the organiser: the controls at Peñacerrada, Laguardia, Santa Cruz de Campezo and Agurain. Outside these points no one may give or receive outside assistance; receiving it is grounds for disqualification under Article 9. Helping a person in an emergency, or whose health or safety is at risk, is not considered outside assistance anywhere on the course. Nor, in the relay category, is handing the tracker, bib and brevet from one team member to the next, which may be done anywhere; away from the permitted points, that handover does not allow runners to be given food, drink, gear or any other support. At Cabredo and at the two controls still to be set, outside assistance is not allowed unless and until the organiser announces otherwise. Companions are responsible for their own acts and vehicles. The organiser may change these points for justified reasons — safety, weather, roadworks, administrative authorisation or force majeure — and will notify registered participants as early as possible. The current points are published at <a href="https://ultratraillarre.org/en/outside-assistance/">ultratraillarre.org/en/outside-assistance/</a>.', '<strong>5.7. Drop bag.</strong> Drop bag at Cabredo, km 106.6. Each participant may hand in at the start one bag of no more than 40 litres, labelled with their bib number, which the organiser will take to that point. Participants may leave in it any gear they no longer need, but never mandatory gear, which must always be carried; the organiser will return it at the finish. The bag is available at Cabredo from the arrival of the first participant until the cut-off time at that control (Article 9). Each relay team hands in a single bag. Using the drop bag is not outside assistance. The bag must not contain money, jewellery, valuable electronic devices, documents, essential medication or dangerous substances: the organiser is responsible for looking after the bag but not for those items, except in cases of wilful misconduct or negligence by the organiser itself.']],
        ['6. Eligibility to take part', ['To take part you must: (a) be aged between 18 and 65, both inclusive, on 29 October 2027, which is the age limit of the race accident insurance; (b) have the fitness and the experience in long-distance mountain races that the race demands — Ultra Trail Larre® is not a beginners’ race; (c) expressly accept these rules and the Zero Waste Code (Article 13); (d) declare, with a separate tick box when registering, that no healthcare professional has advised you against taking part and that you know the risks in Article 12; and (e) accept inclusion in the race accident insurance (Article 11).', 'If their state of health changes before the race, participants must not start while they are unfit to do so. No medical certificate is required.', 'The organiser may cancel the registration of anyone who does not meet these requirements, falsifies essential information or impersonates another person, after hearing them. Where the failure is attributable to the participant, cancellation does not give rise to a refund.']],
        ['7. Pre-registration and registration', ['The process has two phases. <strong>Pre-registration</strong>, with no payment, opened on 1 December 2026 at 14:00 (CET) and <strong>closes on 1 January 2027 at 23:59 (CET)</strong>, when registration opens; no pre-registrations are accepted after that. It accepts a short, optional personal description, which does not affect the place; there is no bib reservation and no motivation letter. Pre-registration does not guarantee or hold a place: the 300 places are allocated in order of payment, when registration is completed. <strong>Registration</strong>, with payment, opens on 2 January 2027 at 00:00 and <strong>closes on 30 September 2027 at 23:59</strong>, or earlier if places run out; your place is confirmed once you pay.', 'The entry fee is €185 for solo runners and €135 per participant for relay teams (of 3 or 4 people), VAT included. The organiser’s civil liability insurance is included in the entry fee. Two mandatory items are added to the entry fee: the handling fee, of €20.14 for solo runners and €17.64 per participant for relay teams, VAT included, and the accident insurance (Article 11), of €12.00 per participant. The total price is <strong>€217.14</strong> for solo runners and <strong>€164.64</strong> per participant for relay teams. The form shows the breakdown and the total before payment. An ID document is requested when completing registration, and is needed to identify each insured person. As this is a leisure service on a specific date, there is no right of withdrawal (Article 103.l of Spanish Royal Legislative Decree 1/2007).', 'Bibs must be collected in person: the original ID document and the complete mandatory gear are required. The place and times are emailed to registered participants before the race.']],
        ['8. Relay teams', ['Each member of a relay team registers and pays individually and must meet the requirements of Article 6. The team is free to split the route, with a single bib and a single tracker handed from one runner to the next; what is compulsory is that the team, between them, goes through every control.', 'Whoever manages the team’s registration acts as the point of contact with the organiser. Each member is responsible for their own acts, except as provided in section 10.8 for the tracker. Sporting sanctions for a breach by one member apply to the whole team.']],
        ['9. Time limit, cut-off control and disqualification', ['<strong>9.1. Time limit.</strong> The maximum time to complete the race is <strong>60 hours</strong> from the start (Friday 29 October 2027, 14:00, Parque de La Florida, Vitoria-Gasteiz): the finish closes on <strong>Monday 1 November 2027 at 1:00 a.m.</strong> (local time). The cut-off is calculated on a reference average speed of 4 km/h; the 60-hour time limit leaves a margin over that average. Clocks go back to winter time during the early hours of Sunday 31 October; all times are counted in hours elapsed since the start, and the organiser will publish the official clock time of the cut-off.', 'Anyone who finishes after the time limit is unranked. When the finish closes, the race arrangements end, except for locating and assisting anyone still on the course. Anyone who is out of the race and carries on does so as a private individual.', '<strong>9.2. Cut-off control.</strong> Cut-off control at Cabredo, km 106.6. Cut-off time: <strong>Saturday 30 October 2027, 16:40</strong> (26 h 40 min after the start), equivalent to an average of 4 km/h from the start. A participant who reaches the control after that time is out of the race, hands back the tracking device and is transported by the organiser from that point. For relay teams, the cut-off applies to the team.', '<strong>9.3. Disqualification.</strong> The grounds for disqualification are: not going through a control; receiving outside assistance not allowed under the self-sufficiency rules; not following the official course in its direction and order; any of the disqualification cases in Article 5.4; <strong>breaching the Zero Waste Code</strong>; using a vehicle or other means of transport to advance along the course, which in relays does not affect anyone who is not running their leg; using prohibited substances or methods (Article 14); tampering with the tracker; not helping a person in danger when able to do so without personal risk; assaulting, harassing or discriminating against another person, or causing intentional damage; disobeying a safety instruction; passing on the bib or tracker other than as permitted; and falsifying registration data or control records. The sanction is communicated with its reason and may be challenged under Article 18.', '<strong>9.4. Race direction.</strong> For safety reasons, the organiser may neutralise, divert, shorten, stop or suspend the race, and withdraw anyone showing clear signs of being unable to continue without danger. Its instructions must be followed immediately. Orders from the authorities and the emergency services always prevail.']],
        ['10. Withdrawal, emergencies and tracker', ['<strong>10.1. Withdrawal.</strong> Anyone who withdraws informs the organiser immediately, to avoid an unnecessary search, and, if they can do so safely, makes their way to the nearest town or village, along the track or by the safest route. The organiser only transports withdrawn participants from towns and villages on or near the course, never from the mountains.', '<strong>10.2. Emergencies.</strong> Anyone who is injured, lost or in danger, or cannot reach a town or village on their own, <strong>calls 112 (SOS Deiak)</strong> and informs the organiser. In these cases they do not have to reach a town or village before asking for help. Evacuation is the responsibility of the emergency services; the organiser does not provide rescue services. Every participant must help anyone in danger if they can do so without risk to themselves; the organiser compensates that time in their race time.', '<strong>10.3. Cost.</strong> Any evacuation cost not covered by the accident insurance in Article 11, or exceeding its limits, is payable by the participant, unless emergency regulations say otherwise or the cost is attributable to the organiser.', '<strong>10.4. Tracker.</strong> The device is the property of the organiser or its supplier and is lent to the participant for the race only. Participants sign for it when they collect it, keep it switched on, do not tamper with it, and are responsible for it from the moment they receive it until the organiser or the supplier receives it back, including while it is being shipped. Tracking may fail or be delayed: it is an aid, not a rescue or continuous monitoring service.', '<strong>10.5. Returning the tracker.</strong> Participants hand it to the organiser in person as soon as they finish, withdraw or are out of the race, and always before the finish closes (Monday 1 November 2027, 1:00). Anyone who withdraws, or is still on the course after that closing time, and cannot hand it over in person tells the organiser as soon as possible and sends it, at their own expense and with a tracking number, to the address the organiser gives them, so that it <strong>arrives no later than Wednesday 3 November 2027</strong>. If a medical emergency prevents them from doing so, another person may do it on their behalf. Leaving it at a control, at accommodation or with another person without the organiser’s authorisation does not count as returning it.', '<strong>10.6. Late return.</strong> Anyone who does not return the tracker in accordance with section 10.5 pays: (a) a penalty of <strong>€0.50 plus VAT (€0.605) per device and calendar day</strong>, from 4 November 2027 until the day it is received and, at most, until 1 December 2027; and (b) the documented costs of locating it, collecting it and sending it to the supplier.', '<strong>10.7. Loss, theft, breakage or failure to return.</strong> If the tracker is lost, stolen or broken while the participant is responsible for it, or has not been returned by <strong>1 December 2027</strong>, the participant pays its replacement cost of <strong>€95.00 plus VAT (€114.95) per device</strong>, in addition to any amounts accrued under section 10.6. They are not liable for normal wear, for faults of the device itself or for damage attributable to the organiser or the supplier. If the tracker turns up later and the supplier refunds its cost to the organiser, the organiser refunds the participant.', '<strong>10.8. Payment and relay teams.</strong> The amounts in sections 10.6 and 10.7 pass on to the participant, with no surcharge, what the supplier invoices to the organiser or what the organiser pays for that reason. They are not part of the entry price and are only paid if the case arises. The organiser notifies them by email with supporting documents, and the participant pays them, or submits objections, within the following 10 calendar days. If the race date changes, the deadlines in these sections move by the same number of days. In relay teams, all team members are jointly and severally liable: the organiser may claim the full amount from any of them.']],
        ['11. Health and insurance', ['<strong>11.1. Race insurance.</strong> The organiser, as policyholder, takes out two insurance policies for the race: one for civil liability and one for accidents. They are arranged through Belsue Mediación de Seguros, S.L., a company based in Zaragoza. Belsue is the insurance intermediary; the insurer of each policy provides the cover. As soon as the policies are issued, and always before the race, the organiser publishes the insurer and number of each one in this article and emails them to registered participants.', '<strong>11.2. Civil liability insurance, included with your bib.</strong> It covers, within the limits and terms of its policy, damage to third parties for which the organiser is civilly liable as a result of holding the race. There is no extra cost. It does not cover damage that participants cause to others through their own fault: participants are liable for that themselves. Participants do not have to take out or prove their own civil liability insurance, although they may hold one if they wish.', '<strong>11.3. Accident insurance, mandatory.</strong> Every participant must be included in the race accident insurance, <strong>even if they hold a mountain federation licence or a private policy</strong>. Neither a licence nor any other insurance replaces it. It costs €12.00 per participant, added to the entry fee. When registering, the participant ticks the acceptance box, which is never pre-ticked. By doing so, they accept in writing to be an insured person, including in the event of death, and acknowledge that their data is passed on to the intermediary and the insurer in order to insure them. <strong>Anyone who does not tick the box cannot complete registration or take part.</strong>', '<strong>11.4. What the accident insurance covers.</strong> It covers accidents suffered while taking part in the race, with the benefits, limits and exclusions of its policy. The organiser takes as a reference the minimum benefits in the annex to Spanish Royal Decree 849/1993, of 4 June, on compulsory sports insurance. Accident insurance does not cover illness or every health problem, unless the policy says so.', '<strong>11.5. When cover applies.</strong> A confirmed registration includes the participant in the race insurance, but cover only applies during the race, for the period set by each policy. It does not cover training or travel to the race, unless the policy says so.', '<strong>11.6. Policy terms.</strong> The organiser emails registered participants the cover, limits and exclusions of each policy as soon as it is issued, and always before the race. A copy is available to anyone who requests it at <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>.', '<strong>11.7. In the event of an accident.</strong> The participant calls 112 in an emergency, tells the organiser as soon as they can and follows the assistance protocol they receive by email before the race.', '<strong>11.8. Residents outside Spain and relay teams.</strong> These rules apply equally to participants living outside Spain and to each member of a relay team. The European Health Insurance Card does not replace the accident insurance.', '<strong>11.9. Cancellation insurance.</strong> On the date registration opens, 2 January 2027, registration does not include cancellation insurance. The organiser will offer it as soon as possible, in accordance with section 17.4.', '<strong>11.10. Medical advice.</strong> A medical check-up appropriate to the demands of the race is recommended.']],
        ['12. Assumption of risk and the organiser’s liability', ['<strong>12.1. Inherent risks.</strong> Ultra Trail Larre® is a demanding race with serious risks that the organiser cannot remove: falls, rockfall, disorientation, exhaustion, lack of sleep, dehydration, hypothermia, heatstroke, storms, wind, fog, cold, traffic, animals, areas without coverage and delays in rescue services. <strong>They can cause serious injury or death.</strong> Participants declare that they know them and accept them freely, knowingly and voluntarily.', '<strong>12.2. What the organiser provides.</strong> The safety and medical arrangements required by the authorisations, tracker-based monitoring, the controls, the insurance in Article 11 and the information needed to take part. It does not provide a guide, an escort, continuous monitoring or rescue.', '<strong>12.3. What the organiser is not liable for.</strong> The organiser is not liable for damage resulting from the inherent risks of the race, the participant’s own conduct or decisions, third parties unconnected with the organiser, force majeure or unforeseeable circumstances, provided there is no act or omission attributable to the organiser.', '<strong>12.4. Contributory fault.</strong> If a participant contributes to the damage — for example, by breaching these rules, ignoring an instruction or continuing despite not being fit to do so — compensation is reduced in the corresponding proportion.', '<strong>12.5. Damage to third parties.</strong> Participants are liable for damage they cause through their own fault to other people, property, livestock or the environment. If the organiser has to pay for it, it may claim from them the part attributable to them.', '<strong>12.6. Scope.</strong> The insurance in Article 11 covers only what its policies establish. Nothing in these rules excludes or limits the organiser’s liability for death, injury or other damage it causes by act or omission, or the rights that the law grants consumers.']],
        ['13. Zero Waste Code', ['Whatever comes into the mountains with the runner leaves with the runner. Leaving any waste on the route is prohibited. A breach confirmed by the organiser or at a control <strong>is sanctioned with disqualification</strong>. In relays, the team is disqualified.']],
        ['14. Sporting conduct and doping', ['Fair play is required at all times, along with respect for other participants, for the people and livestock found on the route, and for the natural surroundings the race crosses. Receiving outside assistance not allowed under the self-sufficiency rules is prohibited, as is the use of substances or methods banned under the anti-doping rules applicable to the sport. The organiser may exclude or disqualify any participant currently serving a doping sanction imposed by a competent body.']],
        ['15. Image rights', ['<strong>15.1.</strong> The race takes place in open spaces, and the organiser, its partners and the media take photographs and video. The organiser may publish general images in which participants appear incidentally.', '<strong>15.2.</strong> To use images in which a participant is the main subject or is identified, the organiser needs their authorisation. It is given free of charge by ticking a separate, optional box when registering, and covers the website, social media and promotional materials of Ultra Trail Larre® and Musubigara®, for this edition and future ones. Giving those images to a sponsor for its own advertising requires another authorisation.', '<strong>15.3.</strong> Not giving or withdrawing the authorisation does not affect the registration, the bib or the results.', '<strong>15.4.</strong> The authorisation may be withdrawn at any time by writing to <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>. From then on, the organiser will not use those images in new posts and will remove them from its channels. It is not responsible for the use that media, spectators or other participants make on their own account, nor can it guarantee that the person will not appear in group shots.']],
        ['16. Changes, suspension, postponement and cancellation of the race', ['<strong>16.1. Changes.</strong> The organiser may change the route, controls, timings or format for reasons of safety, adverse weather, an official orange or red warning, ground conditions, works, a requirement of an authority or a landowner, or force majeure. It informs registered participants as soon as possible. These changes do not give rise to a refund if they do not substantially alter the race contracted.', '<strong>16.2. Substantial changes before the start.</strong> Substantial changes include, among others, a change of date, moving the start outside Vitoria-Gasteiz, removing the category contracted and a significant reduction in distance. Participants may accept the change or withdraw, with the options in section 16.3 according to the date of the notice. The notice gives sufficient time to decide. Until they notify their withdrawal, the registration remains in force under the new conditions.', '<strong>16.3. Cancellation by the organiser.</strong> If the organiser cancels the race before 1 May 2027, each registered participant is refunded the full amount paid, including the handling fee and the accident insurance. If it is cancelled on or after that date, including for lack of authorisation or force majeure, <strong>each participant chooses</strong> between a refund of that same full amount or a voucher of the same value for the next edition.', 'Participants communicate their choice by email within 30 days of the cancellation notice. If they do not reply within that period, they receive the voucher; the cancellation notice states this prominently. Refunds are made to the same payment method, within a maximum of 30 days of the participant choosing them. If the next edition is not held, the voucher is refunded in full.', '<strong>16.4. Suspension during the race.</strong> If, after the start, the race is shortened, neutralised or suspended for a reason in section 16.1 beyond the organiser’s control, the part of the entry fee corresponding to services already provided or expenses already committed for the race is not refunded. The organiser decides whether there are results and how they are calculated.', '<strong>16.5. Other expenses.</strong> If the cause is not attributable to the organiser, it does not pay for participants’ travel, accommodation or other expenses. This article is without prejudice to the rights that consumer law grants participants.']],
        ['17. Withdrawals, refunds and bib transfers', ['<strong>17.1. General rule.</strong> The entry fee is not refunded if a participant withdraws, except for the medical reasons in section 17.2, in the cases in Article 16 and section 20.2 and in those established by law. The place is held and the organiser takes on expenses based on the number of registered participants.', '<strong>17.2. Medical reasons.</strong> Only the following reasons give the right to a refund, provided they arose or worsened after registration and prevent the person from taking part on the race date: (a) a bone fracture, or a muscle, tendon or ligament tear; (b) surgery or hospitalisation; (c) a serious illness diagnosed after registration; and (d) pregnancy. The list is closed: other ailments, lack of preparation and work or personal reasons do not give the right to a refund.', 'In cases (a), (b) and (c), <strong>50% of the entry fee</strong> is refunded if requested by <strong>15 October 2027</strong> inclusive. In case (d), <strong>100% of the entry fee</strong> is refunded if requested before the start. The handling fee is not refunded in any of the cases in this section. The accident insurance is only refunded if the insurer reimburses it to the organiser, and for the same amount it reimburses.', 'Requests are sent to <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> with a certificate signed by a registered healthcare professional, stating their registration number, the date, the letter of this section that applies and that the person cannot take part. No reports or further clinical details are needed. The certificate is used only to decide on the request, with the express consent of the person who sends it, and is deleted 30 days after the decision. If anyone sends reports or diagnoses, the organiser deletes them and asks for a certificate without that detail.', '<strong>17.3. Bib transfers.</strong> Until 30 September 2027, inclusive, participants may request the transfer of their registration to another person, in the same category. The organiser does not refund the fee to the person transferring it. The new participant pays €20 in total for the change, VAT included, with no added handling fee or insurance.', 'Transfers are requested by writing to <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> and are only valid once the organiser confirms them in writing. The new participant must meet the requirements of Article 6, accept these rules and accept inclusion in the accident insurance (Article 11). Transferring or selling a registration outside this procedure is prohibited and means the bib is cancelled without refund. The organiser takes no part in payments between individuals.', '<strong>17.4. Participant cancellation insurance.</strong> On the date registration opens, <strong>registration does not include cancellation insurance, and it cannot be taken out through the form</strong>. The organiser will offer it as soon as possible and will email all registered participants the price, the reasons covered, the exclusions, the deadline and how to take it out. It will always be optional. The price, the cover and the acceptance of each application are decided by the insurer. The fact that it is not yet available gives no right to cancel a registration or recover the entry fee. In the meantime, only the refunds in Article 16, in sections 17.2 and 20.2 and those established by law apply.']],
        ['18. Results, complaints and consumer rights', ['<strong>18.1. Sporting complaints.</strong> Results are published provisionally. Complaints about results, times or sanctions are submitted in writing, through the official contact, within 15 days of the provisional results being published. The organiser issues a reasoned decision after hearing the participant.', '<strong>18.2. Other complaints.</strong> Complaints about the contract, payment, damage or personal data are not subject to that period but to the one set by law. They are sent to <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>. The organiser provides a receipt with an identification code and replies within a maximum of 15 days.', '<strong>18.3. Official complaint forms.</strong> They are available on request at that same email address, in Basque and Spanish. Consumers may also go to Kontsumobide, the Basque Consumer Institute, to the consumer body where they live and to the courts, without first having to exhaust the procedure in this article.']],
        ['19. Data protection and intellectual property', ['The data controller is Ignacio Martín Sanz Arana, whose details are in Article 2. Registration data is used to manage the registration, payment, insurance, checkpoints, rankings and necessary communications about the race. The <a href="{priv}">privacy policy</a> sets out the legal basis, recipients and retention periods for each use. During the race, the organiser tracks the position of each bib by GPS to support safety and check the controls; tracking may fail and is not a rescue service. The public map shows the bib number, and the name only with the participant’s authorisation. The results show first name, surname, bib number, team, category, class, time and position. Participants may object to appearing on the public map or in the published results. The organiser may keep and use the data needed to prove what was accepted and to make or defend claims.', 'Permission to use participants’ images is governed by Article 15. Using the optional box on the form, participants may also consent (Article 6.1.a GDPR) to receiving news about future editions of Ultra Trail Larre® by email, under Article 21 of Spanish Law 34/2002 (LSSI). The organiser will only send these emails to those who ticked the box. Every email will include a simple way to unsubscribe, and participants can also unsubscribe at any time by writing to <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>. The name and email address used for news are kept until the participant unsubscribes. Withdrawing this consent does not affect the registration.', 'Participants may exercise their rights of access, rectification, erasure, objection, restriction and portability by writing to <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>. If they are not satisfied, they may complain to the Spanish Data Protection Agency (www.aepd.es). For everything else —recipients, international transfers and retention periods— the <a href="{priv}">privacy policy</a> applies.', 'The text, route, logos and other content of these rules and of the website, and the Ultra Trail Larre® brand, are governed by the <a href="{aviso}">legal notice</a>.']],
        ['20. Acceptance, changes to these rules and governing law', ['<strong>20.1. Acceptance.</strong> By completing registration, participants accept the version of these rules in force at that time, which they receive with their confirmation email. The organiser keeps proof of the version, the date and the boxes ticked.', '<strong>20.2. Later changes.</strong> After registration, the organiser may only change these rules where required by law, by an authority or by an insurer, for safety, for the reasons in section 16.1, to correct obvious errors or to set the details this text leaves open. It publishes the change at ultratraillarre.org and informs registered participants by email with reasonable notice, except in a safety emergency, stating what changes and why. If the change is significantly detrimental to a participant, they may withdraw, within the period stated in the notice, with the options in section 16.3 according to its date. No change increases the price already paid.', '<strong>20.3. Languages.</strong> These rules are published in Spanish, Basque and English. If there are differences, the Spanish version applies, unless the version in the language in which the participant registered is more favourable to them.', '<strong>20.4. Partial invalidity.</strong> If a clause is declared void, the rest of these rules remain in force.', '<strong>20.5. Law and courts.</strong> These rules are governed by Spanish law, without depriving consumers living in another country of the mandatory protection of their own law. If the participant is a consumer, the competent courts are those set by law, including those of their place of residence. In all other cases, the courts of Vitoria-Gasteiz.']]
      ]
    }
  }
};
