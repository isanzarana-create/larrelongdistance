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
      ['+5,590', 'm of climbing'],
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
    metaTitle: 'Ultra Trail Larre® route: 227 km, 5,590 m of climbing',
    metaDesc: 'Route, profile and elevation of Ultra Trail Larre®: 227 km loop, 5,590 m of climbing, from Vitoria-Gasteiz through Álava. 6 controls, GPX track.',
    eyebrow: 'The route',
    h1: 'Route and elevation: 227 km across the mountains of Álava',
    lead: 'Ultra Trail Larre® is a 227 km loop with 5,590 m of positive elevation that starts and finishes at the kiosk in Parque de La Florida, in Vitoria-Gasteiz. It is run self-supported, with a tracker and a brevet, solo or as a relay team of 3 or 4. The first edition takes place from 29 October to 1 November 2027.',
    figsTitle: 'The route in numbers',
    extraFigs: [['Lowest point', '{min} m'], ['Highest point', '{max} m'], ['Categories', 'Solo or relay (teams of 3 or 4)'], ['Date', '29 October–1 November 2027'], ['Places', '300']],
    terrainTitle: 'What the terrain is like',
    terrain: 'According to the route plan on Komoot, roughly {np}% of the 227 km runs on unpaved tracks and trails and {pv}% on asphalt or paved tracks. These figures are indicative: the real condition of the terrain may vary with the season and the weather.',
    nextTitle: 'Before the start',
    next: ['The first edition takes place from 29 October to 1 November 2027.', 'Pre-registration has been open since 1 December 2026; registration with payment opens on 2 January 2027.', 'The 300 places go to whoever completes payment first; pre-registration does not guarantee or hold a place.'],
    ctaPre: 'Pre-registration',
    ctaRules: 'Race rules (PDF)',
    more: 'Full route page'
  },
  route: {
    h2: 'The route',
    lead: 'A 227 km loop with 5,590 m of climbing, starting and finishing at the bandstand in La Florida Park, Vitoria-Gasteiz.',
    figs: [
      ['Distance', '227 km'],
      ['Elevation gain', '+5,590 m'],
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
    titleOpen: 'Pre-registration is now open!',
    body: '300 spots. Two lines on who you are, and on 2 January we email you your payment link.',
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
      'Pre-registration has been open since <strong>1 December 2026</strong>.',
      'Entry fee: <strong>€185</strong> for individual runners; <strong>€135</strong> per participant in relays (teams of 3 or 4). Total with the handling fee and accident insurance, both mandatory: <strong>€214.14</strong> and <strong>€161.64</strong>.',
      'You can add a short personal description: it is optional and does not affect your place.',
      'There is no bib reservation and no motivation letter.',
      '<strong>Pre-registering does not guarantee a place.</strong> You will receive a reference code. Registration opens on <strong>2 January 2027</strong>, with payment from that day: your place is confirmed once you pay.',
      'We do not ask for your ID number at this stage; we will ask when you confirm your place.'
    ],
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
      age: 'Enter an age between 18 and 99.',
      phone: 'Enter a valid phone number.',
      min: 'Tell us a little more (at least {min} characters).',
      consent: 'Please tick this box to continue.',
      network: 'We could not send the form. Check your connection and try again, or write to us at {email}.',
      server: 'Something went wrong on our side. Nothing has been lost: try again in a few minutes or write to us at {email}.',
      closed: 'The form is unavailable right now. Write to us at ignacio@musubigara.org.',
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
      ['Can it be run as a relay?', 'Yes. Besides the solo option, you can run it as a relay in a <strong>team of 3 or 4 people</strong>. Each team organises itself as it likes: you carry a single tracker that is handed to the next runner, and the only rule is to go through every control. The relay fee is <strong>€135</strong> per participant; <strong>€161.64</strong> in total with the handling fee and accident insurance, both mandatory.'],
      ['How many people are in a relay team?', '<strong>3 or 4 people.</strong> You split the 227 km however you like, always with a single tracker per team.'],
      ['Where are the start and the finish?', 'At the bandstand in La Florida Park, Vitoria-Gasteiz (Basque Country, Spain). The route is a loop: you start and finish in the same place.'],
      ['How long is it and how much climbing?', '<strong>227 km</strong> and <strong>+5,590 m</strong> of elevation gain, self-supported.'],
      ['What does self-supported mean at Ultra Trail Larre®?', 'There are no organiser aid stations, and outside assistance is only allowed at the permitted points. You decide what to carry, when to eat, when to sleep and how to manage your water. A tracker follows you throughout and your brevet records your passage through the controls; navigation is part of the challenge.'],
      ['When does pre-registration open?', 'In two stages: <strong>pre-registration</strong> (no payment) has been open since <strong>1 December 2026</strong>, and <strong>registration</strong>, with payment in euros, opens on <strong>2 January 2027</strong>.'],
      ['How are the 300 places allocated?', 'In order of payment: places go to whoever completes paid registration first, from 2 January 2027. The personal description is optional and does not affect your place. There is no bib reservation and no motivation letter.'],
      ['Does pre-registering guarantee a place?', 'No. When you pre-register you receive a reference code by email. Registration opens on <strong>2 January 2027</strong>, with payment from that day, and your place is confirmed once you pay.'],
      ['What data do you ask for?', 'Category (solo or relay) and, for relays, the team name; first name, surname, age, sex, email, phone number, previous races, whether you are a member of a mountaineering federation and, if you wish, a short personal description and comments. The privacy policy explains what we use each item for. We will ask for your ID number when you confirm your place.'],
      ['How do the controls work?', 'There are six controls. Four are confirmed (Agurain, Santa Cruz de Campezo, Laguardia and Peñacerrada) and the other two are still to be defined. A tracker follows you throughout the race and your brevet records your passage.'],
      ['What is the time limit?', '<strong>60 hours</strong> from the start on Friday 29 October at 14:00: the finish closes on <strong>Monday 1 November at 1:00 a.m.</strong> The cut-off is based on a reference average of 4 km/h; the 60-hour limit leaves a margin over that average. There is a <strong>cut-off control at Cabredo</strong> (km 106.6), which you must pass before 16:40 on Saturday 30; your <strong>drop bag</strong> is there too, up to 40 litres, handed in at the start and returned at the finish.'],
      ['What happens if I drop out?', 'The organiser only picks up runners who withdraw in a town or village on or near the course, never on the mountain. If you drop out, make your own way to the nearest village and let us know. In case of injury or a risk to your safety, call 112 (SOS Deiak).'],
      ['What is the Zero Waste Code?', 'What goes into the mountains with you comes out with you. It is set out in the <a href="{reglamento}">race rules</a>.'],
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
    mock: { alt: 'Animation: the Ultra Trail Larre® channel receives three updates, about registration opening, the route and the gear.', sub: 'Channel', msgs: [['News', 'Registration opens on 2 January 2027.'], ['Route', '227 km and +5,590 m. The GPX track is already on the website.'], ['Gear', 'The mandatory gear list is in article 5 of the rules.']] }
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
      date: '23 December 2026',
      sections: [
        ['1. Identification details', ['In compliance with Article 10 of Spanish Law 34/2002 on Information Society Services and Electronic Commerce (LSSI-CE), this website is owned by:', '<strong>Owner:</strong> Ignacio Martín Sanz Arana, holder of the Ultra Trail Larre® brand (organised by Musubigara®).<br><strong>Tax ID (NIF):</strong> 72752567W<br><strong>Address:</strong> Ricardo Sacristán 38, 01008, Vitoria-Gasteiz (Álava), Spain.<br><strong>Email:</strong> <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>']],
        ['2. Purpose and terms of use', ['This website presents the Ultra Trail Larre® race and lets you pre-register, register with payment and contact the organisers. Accessing and using the site makes you a user and implies acceptance of this legal notice. Users agree to use the content appropriately, in accordance with the law, good faith and public order.']],
        ['3. Informational nature', ['The information published (dates, route, places, controls and conditions) is for information only and is subject to change and, where applicable, to the administrative authorisations required to hold the race. Pre-registering does not guarantee a place and is not an entry to the race. The final conditions will be set out in the race rules and in the registration process.']],
        ['4. Intellectual and industrial property', ['The texts, designs, images, logos, structure and other content of this website, and the Ultra Trail Larre® brand, belong to their owner or are used with due authorisation. Reproduction, distribution, public communication or transformation without express written authorisation is prohibited.']],
        ['5. Liability', ['Every effort is made to keep the information accurate and up to date, but the absence of errors and the continuous availability of the site are not guaranteed. The website may contain links to third-party sites (social media, WhatsApp, maps) over whose content we have no control and for which we accept no responsibility.']],
        ['6. Data protection', ['Personal data is processed in accordance with the <a href="{priv}">privacy policy</a>.']],
        ['7. Governing law and jurisdiction', ['This legal notice is governed by Spanish law. For any dispute, the parties submit to the courts of Vitoria-Gasteiz, unless consumer protection legislation establishes a different mandatory jurisdiction.']]
      ]
    },
    priv: PRIV.priv,
    reg: {
      title: 'Race rules',
      metaDesc: 'Official race rules of Ultra Trail Larre® 2027: self-sufficiency, mandatory gear, controls, time limit, relay teams, insurance and the Zero Waste Code.',
      date: '28 December 2026',
      sections: [
        ['1. Purpose and scope', ['These rules govern participation in Ultra Trail Larre®, 1st Edition (29 October to 1 November 2027), and bind the organiser and everyone who registers. Pre-registering does not imply acceptance of these rules: express acceptance happens when you complete registration, with payment, in the phase that opens on 2 January 2027. These rules prevail over any earlier information published on the website, on social media or in informal communications from the organiser.']],
        ['2. Organiser', ['Ultra Trail Larre® is organised by Ignacio Sanz Arana (Tax ID 72752567W), with an address at Ricardo Sacristán 38, 01008, Vitoria-Gasteiz (Álava), Spain, under the Musubigara® brand. Every reference to “the organiser” in these rules means Ignacio Sanz Arana. The official contact for the organiser is <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>.']],
        ['3. Edition, date, venue and categories', ['The 1st Edition takes place from 29 October to 1 November 2027, starting and finishing at the kiosk in Parque de La Florida, Vitoria-Gasteiz (Álava). The race starts on Friday 29 October 2027 at 14:00 and the finish closes on Monday 1 November 2027 at 1:00 a.m. (local time), as set out in Article 9.', 'You can take part <strong>solo</strong>, running the full route on your own, or as a <strong>relay</strong>, in teams of 3 or 4 who split the route however they decide, with a single bib and a single tracker per team passed from one runner to the next. In both categories, going through every control on the route, in the official order and direction, is compulsory.']],
        ['4. The route and the controls', ['The route is a 227 km loop with 5,590 m of positive elevation, following the official track published by the organiser (GPX available on the website). Any change to the route for reasons beyond the organiser’s control (roadworks, weather, administrative authorisation, safety) will be announced and will not give rise to a claim or refund where it does not substantially change the nature of the race.', 'There are six controls, checked through each runner’s or team’s tracker and brevet. Runners are responsible for going through every control; failing to do so may result in disqualification, under Article 9.']],
        ['5. Self-sufficiency and mandatory gear', ['Ultra Trail Larre® is a self-supported race: the organiser provides no aid stations or outside assistance on the course, beyond the controls, tracker-based monitoring and the drop bag in section 5.7. The course is not marked: navigation is part of the race and is done with the official track (GPX). Each runner decides and carries what they need to finish the race — food, water, warm clothing, lighting, and navigation and safety gear — and is solely responsible for that decision.', '<strong>5.1. General obligation.</strong> Every runner must carry the mandatory gear listed in section 5.2, from start to finish and over the whole course, in good working order and in their own size. In the relay category the obligation is individual: each team member carries the full mandatory gear for the whole leg they run. Mandatory gear is a safety minimum; meeting it does not relieve runners of adapting their kit to the weather forecast and their own pace. Figures marked as «recommended» are guidance and are not enforceable.', '<strong>5.2. Mandatory gear list.</strong>', '<strong>a) Running pack or vest</strong> large enough to carry all the mandatory gear throughout the race. It is the same for the whole course and cannot be swapped during the race; in relays, each team member uses their own during their leg.', '<strong>b) Mobile phone (smartphone)</strong> with an active line and voice and data coverage in Spain — runners on a foreign line must have roaming switched on — with the tracking app specified by the organiser installed, the organiser\'s safety numbers saved in the contacts; the phone must stay switched on throughout the race. Flight mode is forbidden. Recommended: a power bank with its cable.', '<strong>c) Personal cup</strong> holding at least 15 cl (150 ml). Bottles and soft flasks with a cap or valve are not accepted as a cup.', '<strong>d) Water reserve:</strong> containers able to carry at least 1.5 litres of water. The organiser may raise the required minimum to 2 litres, announcing it before the start depending on the weather forecast.', '<strong>e) Two headlamps</strong> in good working order, each with a set of spare batteries. Recommended: a main headlamp of at least 200 lumens.', '<strong>f) Survival blanket</strong> of at least 1.40 × 2.00 m.', '<strong>g) Whistle.</strong>', '<strong>h) Self-adhesive elastic bandage</strong> of at least 100 × 6 cm, suitable for a bandage or strapping.', '<strong>i) Food reserve.</strong> Recommended: 800 kcal (for example, 2 gels and 2 energy bars of 65 g).', '<strong>j) Waterproof and breathable jacket</strong> with an integrated hood, made with a waterproof and breathable membrane and with taped seams. Windproof garments or garments with only a water-repellent finish do not meet this requirement. Recommended: water column of 10,000 to 20,000 mm (Schmerber method, ISO 811) and evaporative resistance RET below 13 m²·Pa/W (ISO 11092).', '<strong>k) Full-length running trousers or tights</strong> covering the whole leg, or a combination of tights and leg sleeves or socks that cover it completely.', '<strong>l) Cap, bandana or neck tube (buff)</strong> to cover the head.', '<strong>m) Long-sleeved second thermal layer</strong>, cotton-free, of at least 180 g in size M; or, instead, a long-sleeved thermal top of at least 110 g in size M combined with a windproof jacket with a durable water-repellent (DWR) finish.', '<strong>n) Warm hat</strong> or, instead, a multifunctional neck tube in addition to the one in item l).', '<strong>o) Warm and waterproof gloves.</strong>', '<strong>p) Full-length waterproof and breathable overtrousers</strong> with taped seams.', '<strong>q) Identity document</strong>, original and valid (Spanish DNI or NIE, passport, or national identity card of the runner\'s country).', '<strong>r) Official race track (GPX)</strong> loaded on the mobile phone or on a GPS device and usable offline, so that navigation works without coverage. Recommended: a GPS device independent of the phone (watch or handheld unit) with the track loaded and enough battery life or charging for the whole race.', '<strong>s) Cash:</strong> at least €100.', '<strong>t) Mountain knife</strong> (folding pocket knife).', '<strong>5.3. Gear checks.</strong> The organiser will check the mandatory gear at bib collection, as a condition for starting, and may check it, in full or by sampling, at any control or point on the course. Runners must show any gear they are asked for. Anyone who does not present the full mandatory gear at the pre-race check may not start until they complete it.', '<strong>5.4. Breaches.</strong> Missing any item of mandatory gear during the race is penalised with a time penalty. The following lead to disqualification under Article 9: missing the mobile phone, the headlamps, the survival blanket, the waterproof jacket or the water reserve; repeated breaches; and refusing a gear check.', '<strong>5.5. Weather adjustments.</strong> Depending on the weather forecast, the organiser may add items to the mandatory gear or raise its minimums, notifying registered participants in writing before the start. The list in this article is the minimum in force in all cases.', '<strong>5.6. Points where outside assistance is allowed.</strong> Outside assistance, meaning help given to a runner by anyone who is not part of the organisation, is only allowed at the points designated by the organiser: the controls at Peñacerrada, Laguardia, Santa Cruz de Campezo and Agurain. Outside these points no one may give or receive outside assistance; receiving it is grounds for disqualification under Article 9. Helping a person in an emergency, or whose health or safety is at risk, is not considered outside assistance anywhere on the course. Nor, in the relay category, is handing the tracker from one team member to the next, which may be done anywhere; away from the permitted points, that handover does not allow runners to be given food, drink, gear or any other support. When the two controls still to be set are announced, the organiser will state whether assistance is allowed there. The organiser may change these points for justified reasons — safety, weather, roadworks, administrative authorisation or force majeure — and will notify registered participants as early as possible. The current points are published at <a href="https://ultratraillarre.org/en/outside-assistance/">ultratraillarre.org/en/outside-assistance/</a>.', '<strong>5.7. Drop bag.</strong> Drop bag at Cabredo, km 106.6. Each participant may hand in at the start one bag of no more than 40 litres, labelled with their bib number, which the organiser will take to that point. Participants may leave in it any gear they no longer need; the organiser will return it at the finish. The bag is available at Cabredo from the arrival of the first participant until the cut-off time at that control (Article 9). Each relay team hands in a single bag. Using the drop bag is not outside assistance.']],
        ['6. Eligibility to take part', ['To take part you must: (a) be 18 years old on the date of the race; (b) have sufficient fitness and prior experience in long-distance mountain races — Ultra Trail Larre® is not a beginners’ race; (c) expressly accept these rules and the Zero Waste Code (Article 13) when completing registration; and (d) declare, on your own responsibility, that you have no medical condition that prevents or advises against taking part, and accept inclusion in the race accident insurance (Article 11).', 'The organiser may refuse or cancel a registration where it finds these requirements are not met. Where the failure is attributable to the participant — for example, giving false information — cancellation does not give rise to a refund.']],
        ['7. Pre-registration and registration', ['The process has two phases. <strong>Pre-registration</strong>, with no payment, has been open since 1 December 2026 at 14:00 (CET) and accepts a short, optional personal description, which does not affect the place; there is no bib reservation and no motivation letter. Pre-registration does not guarantee or hold a place: the 300 places are allocated in order of payment, when registration is completed. <strong>Registration</strong>, with payment, opens on 2 January 2027; your place is confirmed once you pay.', 'The entry fee is €185 for solo runners and €135 per participant for relay teams (of 3 or 4 people), VAT included. The organiser’s civil liability insurance is included in the entry fee. Two mandatory items are added to the entry fee: the handling fee, of €20.14 for solo runners and €17.64 per participant for relay teams, VAT included, and the accident insurance (Article 11), of €9.00 per participant. The total price is <strong>€214.14</strong> for solo runners and <strong>€161.64</strong> per participant for relay teams. The form shows the breakdown and the total before payment. An ID document is requested when completing registration, and is needed to identify each insured person.']],
        ['8. Relay teams', ['Each member of a relay team registers individually and must individually meet the requirements of Article 6. The team is free to organise how it splits the route, with a single bib and a single tracker handed from one runner to the next; the only requirement is that the team, between them, goes through every control.', 'Whoever manages the team’s registration acts as the point of contact with the organiser. Each member is individually responsible for complying with these rules; a serious breach by one member may affect the whole team’s result or disqualification, under Article 9.']],
        ['9. Time limit, cut-off control and disqualification', ['<strong>9.1. Time limit.</strong> The maximum time to complete the race is <strong>60 hours</strong> from the start (Friday 29 October 2027, 14:00, Parque de La Florida, Vitoria-Gasteiz): the finish closes on <strong>Monday 1 November 2027 at 1:00 a.m.</strong> (local time). The cut-off is calculated on a reference average speed of 4 km/h; the 60-hour time limit leaves a margin over that average. Clocks go back to winter time during the early hours of Sunday 31 October; all times are counted in hours elapsed since the start, and the organiser will publish the official clock time of each cut-off.', 'Anyone who finishes after the time limit is unranked.', '<strong>9.2. Cut-off control.</strong> Cut-off control at Cabredo, km 106.6. Cut-off time: <strong>Saturday 30 October 2027, 16:40</strong> (26 h 40 min after the start), equivalent to an average of 4 km/h from the start. A participant who reaches the control after that time is out of the race, hands back the tracking device and is transported by the organiser from that point. For relay teams, the cut-off applies to the team.', 'Grounds for disqualification include: not going through a control; receiving outside assistance not allowed under the self-sufficiency rules; not carrying mandatory gear in the disqualification cases of Article 5.4; a serious breach of the Zero Waste Code or of the conduct rules in these regulations; and falsifying registration data or control records. The decision rests with the organiser, following the procedure in Article 18.']],
        ['10. Withdrawing during the race', ['The organiser will only transport withdrawn participants from towns and villages on or near the course (controls, assistance points and places the track goes through). Under no circumstances will anyone be picked up on mountain terrain or at intermediate points outside a built-up area. A participant who decides to withdraw must make their own way, along the track or by the safest route, to the nearest town or village and report their withdrawal to the organiser, to avoid triggering an unnecessary search.', 'This does not affect emergencies: in the event of injury or a risk to physical safety, the participant must call 112 (SOS Deiak) and inform the organiser; medical evacuation is the responsibility of the emergency services. The organiser does not provide rescue services. Any evacuation cost not covered by the accident insurance in Article 11, or exceeding its limits, is payable by the participant, unless emergency regulations say otherwise or the cost is attributable to the organiser.']],
        ['11. Health and insurance', ['<strong>11.1. Race insurance.</strong> The organiser, as policyholder, takes out two insurance policies for the race: one for civil liability and one for accidents. They are arranged through Belsue Mediación de Seguros, S.L., a company based in Zaragoza. Belsue is the insurance intermediary; the insurer of each policy provides the cover. As soon as the policies are issued, and always before the race, the organiser publishes the insurer and number of each one in this article and emails them to registered participants.', '<strong>11.2. Civil liability insurance, included with your bib.</strong> It covers, within the limits and terms of its policy, damage to third parties for which the organiser is civilly liable as a result of holding the race. There is no extra cost. It does not cover damage that participants cause to others through their own fault: participants are liable for that themselves. Participants do not have to take out or prove their own civil liability insurance, although they may hold one if they wish.', '<strong>11.3. Accident insurance, mandatory.</strong> Every participant must be included in the race accident insurance, <strong>even if they hold a mountain federation licence or a private policy</strong>. Neither a licence nor any other insurance replaces it. It costs €9.00 per participant, added to the entry fee. When registering, the participant ticks the acceptance box, which is never pre-ticked. By doing so, they accept in writing to be an insured person, including in the event of death, and acknowledge that their data is passed on to the intermediary and the insurer in order to insure them. <strong>Anyone who does not tick the box cannot complete registration or take part.</strong>', '<strong>11.4. What the accident insurance covers.</strong> It covers accidents suffered while taking part in the race, with the benefits, limits and exclusions of its policy. The organiser takes as a reference the minimum benefits in the annex to Spanish Royal Decree 849/1993, of 4 June, on compulsory sports insurance. Accident insurance does not cover illness or every health problem, unless the policy says so.', '<strong>11.5. When cover applies.</strong> A confirmed registration includes the participant in the race insurance, but cover only applies during the race, for the period set by each policy. It does not cover training or travel to the race, unless the policy says so.', '<strong>11.6. Policy terms.</strong> The organiser emails registered participants the cover, limits and exclusions of each policy as soon as it is issued, and always before the race. A copy is available to anyone who requests it at <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>.', '<strong>11.7. In the event of an accident.</strong> The participant calls 112 in an emergency, tells the organiser as soon as they can and follows the assistance protocol they receive by email before the race.', '<strong>11.8. Residents outside Spain and relay teams.</strong> These rules apply equally to participants living outside Spain and to each member of a relay team. The European Health Insurance Card does not replace the accident insurance.', '<strong>11.9. Cancellation insurance.</strong> On the date registration opens, 2 January 2027, the organiser has not obtained a quote for cancellation insurance. It will offer it as soon as possible, once it has a quote, in accordance with section 17.4.', '<strong>11.10. Medical advice.</strong> A medical check-up appropriate to the demands of the race is recommended.']],
        ['12. Assumption of risk and the organiser’s liability', ['Taking part in Ultra Trail Larre® means accepting the risks inherent in a self-supported, long-distance mountain race: among others, terrain, elevation, weather, wildlife, fatigue, dehydration, hypothermia or heatstroke, navigation, and the absence of assistance between controls. Participants accept these risks freely, knowingly and voluntarily on registering, and acknowledge that the organiser cannot remove them.', 'Participation is voluntary. Participants declare that they know the nature of the race (self-supported, unmarked, on mountain terrain, by day and by night) and the risks involved. The insurance in Article 11 covers only what its policies establish. The organiser is not liable for damage arising solely from the inherent risks of the race or from the participant’s conduct, and is liable for damage attributable to it under the law.', 'The organiser is not liable for damage arising from: the inherent sporting risks accepted under this article; force majeure or unforeseeable circumstances; a participant’s breach of these rules, the organiser’s instructions or safety rules; a participant’s own decisions during the race — continuing despite fatigue or injury, choices of gear or pace, navigation; or the acts of third parties unconnected with the organiser.', 'Nothing in these rules excludes or limits the organiser’s liability for death or injury it causes by act or omission, or the rights that the law grants consumers.']],
        ['13. Zero Waste Code', ['Whatever comes into the mountains with the runner leaves with the runner. Leaving any waste on the route is prohibited. A breach confirmed by the organiser or at a control is sanctioned with a time penalty, or, where the breach is serious or repeated, with disqualification.']],
        ['14. Sporting conduct and doping', ['Fair play is required at all times, along with respect for other participants, for the people and livestock found on the route, and for the natural surroundings the race crosses. Receiving outside assistance not allowed under the self-sufficiency rules is prohibited, as is the use of substances or methods banned under the anti-doping rules applicable to the sport. The organiser may exclude or disqualify any participant currently serving a doping sanction imposed by a competent body.']],
        ['15. Image rights', ['<strong>15.1.</strong> The race takes place in open spaces, and the organiser, its partners and the media take photographs and video. The organiser may publish general images in which participants appear incidentally.', '<strong>15.2.</strong> To use images in which a participant is the main subject or is identified, the organiser needs their authorisation. It is given free of charge by ticking a separate, optional box when registering, and covers the website, social media and promotional materials of Ultra Trail Larre® and Musubigara®, for this edition and future ones. Giving those images to a sponsor for its own advertising requires another authorisation.', '<strong>15.3.</strong> Not giving or withdrawing the authorisation does not affect the registration, the bib or the results.', '<strong>15.4.</strong> The authorisation may be withdrawn at any time by writing to <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>. From then on, the organiser will not use those images in new posts and will remove them from its channels. It is not responsible for the use that media, spectators or other participants make on their own account, nor can it guarantee that the person will not appear in group shots.']],
        ['16. Changes, postponement and cancellation of the race', ['<strong>16.1. Changes.</strong> The organiser may change the route, format or dates for reasons of safety, weather, administrative authorisation or force majeure, notifying registered participants.', '<strong>16.2. Cancellation by the organiser.</strong> If the organiser cancels the race before 1 May 2027, each registered participant is refunded the full amount paid, including the handling fee and the accident insurance. If it is cancelled on or after that date, <strong>each participant chooses</strong> between a refund of that same full amount or a voucher of the same value for the next edition.', 'Participants communicate their choice by email within 30 days of the cancellation notice. If they do not reply within that period, they receive the voucher; the cancellation notice states this prominently. Refunds are made to the same payment method, within a maximum of 30 days of the participant choosing them. If the next edition is not held, the voucher is refunded in full.', '<strong>16.3. Postponement.</strong> If the race is postponed, registration remains valid for the new date. Section 16.2 applies to anyone unable to take part on that date, according to when the postponement is announced.', 'This article is without prejudice to the rights that consumer law grants participants.']],
        ['17. Withdrawals, refunds and bib transfers', ['<strong>17.1. General rule.</strong> The entry fee is not refunded if a participant withdraws, except for the medical reasons in section 17.2. Cancellation by the organiser is governed by Article 16.', '<strong>17.2. Medical reasons.</strong> Only the following reasons give the right to a refund, provided they arose or worsened after registration and prevent the person from taking part on the race date: (a) a bone fracture, or a muscle, tendon or ligament tear; (b) surgery or hospitalisation; (c) a serious illness diagnosed after registration; and (d) pregnancy. The list is closed: other ailments, lack of preparation and work or personal reasons do not give the right to a refund.', 'In cases (a), (b) and (c), <strong>50% of the entry fee</strong> is refunded if requested by <strong>15 October 2027</strong> inclusive. In case (d), <strong>100% of the entry fee</strong> is refunded if requested before the start. The handling fee is not refunded in any of the cases in this section. The accident insurance is only refunded if the insurer reimburses it to the organiser, and for the same amount it reimburses.', 'Requests are sent to <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> with a certificate signed by a registered healthcare professional, stating their registration number, the date, the letter of this section that applies and that the person cannot take part. No reports or further clinical details are needed. The certificate is used only to decide on the request, with the express consent of the person who sends it, and is deleted 30 days after the decision. If anyone sends reports or diagnoses, the organiser deletes them and asks for a certificate without that detail.', '<strong>17.3. Bib transfers.</strong> Until 30 September 2027, participants may transfer their registration to another person, in the same category. The organiser does not refund the fee to the person transferring it. The new participant pays €20 in total for the change, VAT included, with no added handling fee or insurance.', 'Transfers are requested by writing to <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> and are only valid once the organiser confirms them in writing. The new participant must meet the requirements of Article 6, accept these rules and accept inclusion in the accident insurance (Article 11). Transferring or selling a registration outside this procedure is prohibited and means the bib is cancelled without refund.', '<strong>17.4. Participant cancellation insurance.</strong> On the date registration opens, the organiser has not obtained any quote for cancellation insurance, so <strong>registration does not include it and it cannot be taken out through the form</strong>. The organiser will offer it as soon as possible, once it has a quote, and will email all registered participants the price, the reasons covered, the exclusions, the deadline and how to take it out. It will always be optional. Until there is a quote, the organiser cannot guarantee that it will be offered, and its absence gives no right to cancel a registration or recover the entry fee. In the meantime, only the refunds in Article 16 and section 17.2 apply.']],
        ['18. Complaints and disciplinary procedure', ['Results are published provisionally. Any complaint about the results or about how these rules have been applied must be submitted in writing to the organiser, through the official contact, within 15 days of the provisional results being published or of the event complained about. The organiser will issue a reasoned decision, which exhausts the internal sporting process, without prejudice to the participant’s right to go to court under Article 20.']],
        ['19. Data protection and intellectual property', ['The data controller is Ignacio Sanz Arana, whose details are in Article 2. Registration data is used to manage the registration, payment, insurance, checkpoints, rankings and necessary communications about the race. The <a href="{priv}">privacy policy</a> sets out the legal basis, recipients and retention periods for each use. During the race, the organiser tracks the position of each bib by GPS to support safety and check the controls; tracking may fail and is not a rescue service. The public map shows the bib number, and the name only with the participant’s authorisation. The results show first name, surname, bib number, team, category, class, time and position. Participants may object to appearing on the public map or in the published results. The organiser may keep and use the data needed to prove what was accepted and to make or defend claims.', 'Permission to use participants’ images is governed by Article 15. Using the optional box on the form, participants may also consent (Article 6.1.a GDPR) to receiving news about future editions of Ultra Trail Larre® by email, under Article 21 of Spanish Law 34/2002 (LSSI). The organiser will only send these emails to those who ticked the box. Every email will include a simple way to unsubscribe, and participants can also unsubscribe at any time by writing to <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>. The name and email address used for news are kept until the participant unsubscribes. Withdrawing this consent does not affect the registration.', 'Participants may exercise their rights of access, rectification, erasure, objection, restriction and portability by writing to <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>. If they are not satisfied, they may complain to the Spanish Data Protection Agency (www.aepd.es). For everything else —recipients, international transfers and retention periods— the <a href="{priv}">privacy policy</a> applies.', 'The text, route, logos and other content of these rules and of the website, and the Ultra Trail Larre® brand, are governed by the <a href="{aviso}">legal notice</a>.']],
        ['20. Acceptance, changes to these rules and governing law', ['By completing registration, participants accept these rules in full. The organiser may publish updated versions of these rules before the race; the version in force is always the one published on this page, with the “Last updated” date shown at the top. These rules are governed by Spanish law. For any dispute, the parties submit to the courts of Vitoria-Gasteiz, unless consumer protection legislation establishes a different mandatory jurisdiction.']],
        ['Final provision', ['These rules may be amended for supervening reasons beyond the organiser’s control or to improve the service offered to participants. Amendments will be published at ultratraillarre.org and notified to registered participants; the version published on the website is the one in force at any time.']]
      ]
    }
  }
};
