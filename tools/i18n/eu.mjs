/* Euskarazko edukia. Datu ofizialak soilik (tools/data/hechos.json).
 * LEHEN IRAKURKETA TEKNIKOA: Ignaciok berrikusi beharra dauka argitaratu aurretik. */
import PRIVACIDAD from './privacidad.mjs';
const PRIV = PRIVACIDAD.eu;

export default {
  lang: 'eu',
  locale: 'eu_ES',
  label: 'Euskara',
  paths: { home: '/eu/', aviso: '/eu/lege-oharra/', priv: '/eu/pribatutasun-politika/', reg: '/eu/araudia/' },
  meta: {
    title: 'Ultra Trail Larre® 2027 · Webgune ofiziala · Euskadi, 227 km',
    description: 'Ultra Trail Larre®: Euskadiko (EAE) autohornikuntza %100eko ultra-trail bakarra. 227 km eta +5.290 m Araban, 2027ko urriaren 29tik azaroaren 1era, bakarka edo erreleboka.',
    ogLine: 'Bakarka edo erreleboka · Araba · 2027/10/29 – 11/01',
    ogAlt: 'Ultra Trail Larre®: autohornikuntzako ultra-trail-a Arabako mendilerroetan, bakarka edo erreleboka, 2027ko urriaren 29tik azaroaren 1era'
  },
  ui: {
    skip: 'Eduki nagusira saltatu',
    home: 'Ultra Trail Larre®, hasiera',
    menu: 'Menua',
    menuOpen: 'Menua ireki',
    themeLight: 'Modu argia aktibatu', themeDark: 'Modu iluna aktibatu',
    menuClose: 'Menua itxi',
    langNav: 'Hizkuntza',
    index: 'Ataleen aurkibidea',
    close: 'Itxi',
    prev: 'Aurreko argazkia',
    next: 'Hurrengo argazkia',
    viewPost: 'Instagramen ikusi',
    followIg: 'Instagramen jarraitu',
    copy: 'Kodea kopiatu',
    copied: 'Kodea kopiatu da',
    new: 'fitxa berri batean irekitzen da',
    download: 'Deskargatu',
    footerOrg: 'Antolatzailea:',
    legal: 'Lege-oharra',
    privacy: 'Pribatutasun-politika',
    rules: 'Araudia',
    rights: 'Eskubide guztiak erreserbatuta.',
    back: 'Webgunera itzuli',
    backMenu: 'Menura itzuli',
    ctaPre: 'Aurre-izena',
    ctaWa: 'Hitz egin dezagun'
  },
  nav: [
    ['preinscripcion', 'Aurre-izen-ematea'],
    ['la-carrera', 'Lasterketa'],
    ['codigo-cero', 'Zero Kodea'],
    ['descargas', 'Deskargak'],
    ['colabora', 'Lagun gaitzazu'],
    ['instagram', 'Argazkiak'],
    ['faq', 'Maiz egindako galderak'],
    ['contacto', 'Harremana'],
    ['medios', 'Hedabideetan'],
    ['canal', 'WhatsApp kanala']
  ],
  hero: {
    eyebrow: 'I. edizioa · 2027ko urriaren 29tik azaroaren 1era',
    modes: 'Bakarka edo 3-4 laguneko erreleboetan.',
    claim: 'Zu bakarrik, tracker bat eta zure brevet-a.',
    sub: 'Autohornikuntzako ultra-trail-a Arabako mendilerroetan. Gasteizen hasi eta bukatzen den 227 km-ko begizta.',
    cta: 'Aurre-izena eman',
    cta2: 'Ikusi ibilbidea',
    facts: [
      ['227', 'km begizta batean'],
      ['+5.290', 'm-ko desnibel positiboa'],
      ['300', 'plaza'],
      ['3–4', 'lagun errelebo-talde bakoitzeko'],
      ['La Florida', 'irteera eta helmuga, Gasteiz']
    ]
  },
  race: {
    h2: 'Lasterketa',
    lead: 'Irteera bat, helmuga bat eta Arabako mendilerroak tartean. Bien artean gertatzen dena zuk ebazten duzu.',
    blocks: [
      ['Autohornikuntza', 'Ultra Trail Larre® autohornikuntzako ultra-trail-a da: antolakuntzaren hornidura-postuak gabe, eta kanpoko laguntza gaitutako puntuetan soilik. Zuk erabakitzen duzu zer eramango duzun, noiz jango duzun, noiz egingo duzun lo eta urarekin nola moldatuko zaren. Espedizio bat bezala prestatzen da, ez zirkuitu bat bezala.'],
      ['Bakarka edo erreleboka, 3 edo 4 laguneko taldeetan', '227 km-ak zuk bakarrik korri ditzakezu, edo 3 edo 4 laguneko errelebo-talde batean banatu. Talde bakoitza nahi duen moduan antolatzen da: tracker bakarra dago, korrikalari batetik hurrengora pasatzen dena, eta derrigorrezko gauza bakarra kontrol guztietatik pasatzea da. Ultra Trail Larre®-ren ezaugarri nagusietako bat da: autohornikuntzako 227 km-ko ultra bat, taldean ere bizi daitekeena.'],
      ['Zu bakarrik, tracker bat eta zure brevet-a', 'Tracker batek jarraituko zaitu lasterketa osoan zehar, eta brevet-ak kontrol-guneetatik egindako igarobidea jasoko du. Nabigazioa probaren parte da.'],
      ['Filosofia', 'Ez da jendetza handiko lasterketa bat, eta ez du izan nahi. 300 plaza dira, eta zifra hori nortasuna da, ez merkatu-parametro bat. Askorentzat erronka, besterik gabe, helmugara iristea izango da.'],
      ['Mendia', 'Urte osoan bizirik dauden Arabako mendilerro, herri eta mahastiak zeharkatuko ditugu. Errespetuz eta aztarnarik utzi gabe igaroko gara: hori da itzultzeko baldintza.'],
      ['Euskadiko ultra-trail bat', 'Ultra Trail Larre® Araban sortu eta korritzen da, Euskadi (EAE) erdi-erdian. Lurraldeko erreferentziazko ultra-trail-a da benetako autohornikuntza bilatzen duenarentzat: antolakuntzaren hornidura-postuak gabe, kanpoko laguntza gaitutako puntuetan soilik eta erreleboka korritzeko aukerarekin.']
    ],
    forYouH: 'Zuretzat al da?',
    forYou: 'Ultra Trail Larre® ez da hasiberrientzako lasterketa bat. Distantzia luzeko aurretiko esperientzia eskatzen du, goizaldean burua hotz mantentzea eta Zero Kodea onartzea. Horrek uko egitea baino pribilegio bat dela iruditzen bazaizu, hau da zure lasterketa.'
  },
  zero: {
    h2: 'Zero Kodea',
    lead: 'Zurekin mendira sartzen dena, zurekin aterako da mendi-gainetik. Uzten dugun aztarna bakarra urratsarena da.',
    blocks: [
      ['Zure poltsa', 'Zakar-poltsa propioa poltsiko finko batean, beti berean.'],
      ['Bilgarri bakoitza', 'Gel eta barren hegatsak irekitzen diren unean lotuta edo gordeta, inoiz ez «gero».'],
      ['Irten aurretik', 'Ahal duzuna berrerabilgarriak diren poltsetara pasa, hasieratik bilgarri gutxiago eramateko.']
    ],
    note: 'Zero Kodearen baldintzak <a href="{reglamento}">araudian</a> daude.'
  },
  routePage: {
    path: '/eu/ibilbidea/',
    metaTitle: 'Ultra Trail Larre®-ren ibilbidea: 227 km, +5.290 m Araban',
    metaDesc: 'Ultra Trail Larre®-ren ibilbidea, profila eta desnibela: 227 km eta +5.290 m-ko begizta Gasteizetik Arabako mendilerroetan zehar. 6 kontrolgune, GPX tracka.',
    eyebrow: 'Ibilbidea',
    h1: 'Ibilbidea eta desnibela: 227 km Arabako mendilerroetan',
    lead: 'Ultra Trail Larre® 227 km eta +5.290 m-ko desnibel positiboa duen begizta bat da, Gasteizko Florida Parkeko kioskoan hasi eta bukatzen dena. Autohornikuntzan korritzen da, tracker batekin eta brevet batekin, bakarka edo erreleboka, 3 edo 4 laguneko taldeetan. I. edizioa 2027ko urriaren 29tik azaroaren 1era egingo da.',
    figsTitle: 'Ibilbidea zifretan',
    extraFigs: [['Altitude minimoa', '{min} m'], ['Altitude maximoa', '{max} m'], ['Modalitateak', 'Bakarka edo erreleboka (3 edo 4 laguneko taldeak)'], ['Data', '2027ko urriaren 29 – azaroaren 1'], ['Plazak', '300']],
    terrainTitle: 'Zer nolako lurra da',
    terrain: 'Komooten ibilbidearen plangintzaren arabera, 227 km-ren %{np} inguru zolatu gabeko pistetatik eta bideetatik doa, eta %{pv} asfaltotik edo zolatutako pistetatik. Datuak orientagarriak dira: lurraren benetako egoera urtaroaren eta baldintzen arabera alda daiteke.',
    nextTitle: 'Irteera baino lehen',
    next: ['I. edizioa 2027ko urriaren 29tik azaroaren 1era egingo da.', 'Aurre-izen-ematea 2027ko urtarrilaren 1ean, 23:59an, itxiko da; izen-ematea, ordainketarekin, 2027ko urtarrilaren 2an, 00:00etan, irekiko da.', '300 plazak ordainketa lehenik osatzen dutenentzat dira; aurre-izen-emateak ez du plazarik bermatzen ez gordetzen.'],
    ctaPre: 'Aurre-izen-ematea',
    ctaRules: 'Araudia (PDF)',
    more: 'Ibilbidearen fitxa osoa'
  },
  route: {
    h2: 'Ibilbidea',
    lead: '227 km eta +5.290 m-ko begizta, Gasteizko La Florida parkeko kioskotik hasi eta bertan bukatzen dena.',
    figs: [
      ['Distantzia', '227 km'],
      ['Desnibel positiboa', '+5.290 m'],
      ['Irteera eta helmuga', 'La Florida parkea'],
      ['Kontrol-guneak', '6 (4 baieztatuta)']
    ],
    mapTitle: 'Ibilbidearen mapa',
    mapAlt: '227 km-ko begiztaren mapa eskematikoa: irteera eta helmuga Gasteizko La Florida parkean, eta baieztatutako lau kontrol-guneak: Urizaharra, Biasteri, Santikurutze Kanpezu eta Agurain.',
    startLabel: 'Irteera eta helmuga',
    profileTitle: 'Altitude-profila',
    profileSub: 'Kilometro bakoitzeko zutabe bat, trackaren arabera. Punturik baxuenetik, {min} m, altuenera, {max} m.',
    profileAlt: 'Ibilbidearen altitude-profila, kilometro bakoitzeko zutabe bat, {min} eta {max} metro artean.',
    kmAxis: 'km',
    ctrlTitle: 'Baieztatutako kontrol-guneak',
    ctrlHead: ['Kontrol-gunea', 'Km gutxi gorabehera trackean'],
    ctrlNote: 'Guztira sei kontrol-gune daude: lau hauek baieztatuta daude, eta beste biak oraindik zehazteke. Kilometroak gutxi gorabeherakoak dira eta argitaratutako trackaren norabidea jarraitzen dute.',
    towns: { penacerrada: 'Urizaharra (Peñacerrada)', laguardia: 'Biasteri (Laguardia)', campezo: 'Santikurutze Kanpezu', agurain: 'Agurain' },
    rKm: 'Km',
    rEle: 'Altitudea',
    rSlope: 'Malda',
    sliderLabel: 'Posizioa ibilbidean',
    interactHint: 'Pasatu kurtsorea, irristatu hatza edo erabili teklatuko geziak profilaren edo mapa gainean kilometroa, altitudea eta malda ikusteko.',
    surfTitle: 'Zoru motak',
    surfSub: '227 km-ren banaketa, Komooten ibilbidearen plangintzaren arabera; Komootek zorua OpenStreetMapeko datuekin sailkatzen du. Orientagarria da: lurzoruaren benetako egoera aldatu daiteke eguraldiaren edo obren arabera.',
    wayTitle: 'Bide motak',
    surfaces: { pistaNoPav: 'Zolatu gabeko pista', caminoNatural: 'Bide naturala', pistaPav: 'Zolatutako pista', grava: 'Legarrezko bidea', asfalto: 'Asfaltoa', pistaAlpina: 'Pista alpinoa', desconocido: 'Ezezaguna' },
    ways: { senda: 'Bidexka', sendero: 'Bide-zidorra', carretera: 'Errepidea', vereda: 'Zidorra', camino: 'Bidea', calle: 'Kalea', senderoMontana: 'Mendi-bidea', fueraVias: 'Ezagutzen diren bideetatik kanpo', carreteraNacional: 'Errepide nazionala' },
    gpx: 'Trackaren deskarga (GPX)',
    mapsStart: 'Irteerara nola iritsi',
    anim: { skip: 'Saltatu animazioa', replay: 'Errepikatu ibilbidea', legend: 'Altitudea', climb: 'desnibela', north: 'I', scale: '10 km', legendAlt: 'Ibilbidearen altitudearen araberako kolore-legenda:' }
  },
  ig: {
    h2: 'Argazkiak',
    lead: 'Mendi gainetik. @ultratraillarre-ren azken argitalpenak.',
    gallery: 'Instagrameko argazki-galeria',
    open: 'Handitu {n}. argazkia, {total} artean',
    dialog: 'Argazki-ikuskatzailea',
    counter: '{n}. argazkia, {total} artean'
  },
  popup: {
    eyebrow: 'Ultra Trail Larre® · I. edizioa',
    title: 'Gaur irekitzen da aurre-izen-ematea',
    titleOpen: 'Aurre-izen-ematea urtarrilaren 1ean itxiko da',
    body: 'Urtarrilaren 1eko 23:59ra arte. Urtarrilaren 2an, 00:00etan, ordainketadun izen-ematea irekiko da: 300 plaza, ordainketa-hurrenkeran.',
    countdownLabel: 'Irekitzeko:',
    cta: 'Aurre-izen-ematera joan',
    close: 'Itxi'
  },  /* Aviso de apertura de la inscripción con pago (2 ene 2027). Mismo diseño que el de preinscripción. */
  popupInscripcion: {
    eyebrow: 'Ultra Trail Larre® · I. edizioa',
    title: 'Gaur irekitzen da izen-ematea',
    titleOpen: 'Izen-ematea irekita dago jada!',
    body: '300 plaza, ordainketa-hurrenkeraren arabera. Aukeratu modalitatea, bakarka edo erreleboka, eta ziurtatu zure plaza.',
    countdownLabel: 'Irekitzeko:',
    cta: 'Izen-ematera joan',
    href: '/eu/izen-ematea/',
    close: 'Itxi'
  },

  pre: {
    h2: 'Aurre-izen-ematea',
    lead: '300 plaza, ordainketa-hurrenkeran esleituak.',
    points: [
      '<strong>Aurre-izen-ematea 2027ko urtarrilaren 1ean, 23:59an, itxiko da.</strong> <strong>Urtarrilaren 2an, 00:00etan</strong>, ordainketadun izen-ematea irekiko da, eta ordutik aurrera ez da aurre-izen-ematerik onartuko.',
      'Izen-emate kuota: <strong>185 €</strong> banakako modalitatean; <strong>135 €</strong> parte-hartzaile bakoitzeko erreleboetan (3 edo 4 laguneko taldeak). Guztira, kudeaketa-gastuekin eta istripu-aseguruarekin, derrigorrezkoak: <strong>217,14 €</strong> eta <strong>164,64 €</strong>.',
      'Azalpen pertsonal labur bat gehi dezakezu: aukerakoa da, eta ez du eraginik zure plazan.',
      'Ez dago dortsalik erreserbatzerik, ezta motibazio-gutunik ere.',
      '<strong>Aurre-izen-emateak ez du plazarik bermatzen.</strong> Erreferentzia-kode bat jasoko duzu. Izen-ematea <strong>2027ko urtarrilaren 2an</strong> irekiko da, eta egun horretatik aurrera ordaindu ahal izango da: plaza ordaintzean berresten da.',
      'Une honetan ez dugu NANik eskatzen; plaza berretsi behar duzunean eskatuko dugu.'
    ],
    endedTitle: 'Aurre-izen-ematea itxita dago',
    endedText: '2027ko urtarrilaren 1ean, 23:59an, itxi zen. Ordainketadun izen-ematea urtarrilaren 2tik, 00:00etatik, dago irekita: 300 plaza, ordainketa-hurrenkeran. Aurre-izena eman bazenuen, izan eskura zure erreferentzia-kodea.',
    endedCta: 'Izen-ematera joan',
    closedTitle: 'Aurre-izen-ematea ez dago erabilgarri une honetan',
    closedText: 'Aurre-izen-ematea 2026ko abenduaren 1etik dago irekita. Ohar hau ikusten baduzu, inprimakia ez dago erabilgarri une honetan: idatzi iezaguzu ignacio@musubigara.org helbidera.',
    countdownLabel: 'Irekitzeko:',
    noscript: 'Aurre-izena emateko JavaScript aktibatuta izan behar duzu. Ezin baduzu aktibatu, idatzi iezaguzu {email} helbidera.',
    unavailable: 'Ezin izan dugu egiaztatu aurre-izen-ematea irekita dagoen. Kargatu berriro orria edo idatzi iezaguzu {email} helbidera.',
    form: {
      legend: 'Zure datuak',
      nombre: 'Izena',
      apellidos: 'Abizenak',
      edad: 'Adina',
      sexo: 'Sexua',
      sexoOpts: [['mujer', 'Emakumea'], ['hombre', 'Gizona'], ['otro', 'Beste bat / nahiago dut ez adierazi']],
      sexoPh: 'Aukeratu aukera bat',
      email: 'Posta elektronikoa',
      referencias: 'Beste proba batzuetako erreferentziak',
      referenciasHint: 'Aukerakoa. Amaitu dituzun proba luzeak, ultrak, zeharkaldiak edo erronkak.',
      modalidad: 'Modalitatea',
      modalidadOpts: [['individual', 'Bakarka'], ['relevos', 'Erreleboka (3 edo 4 laguneko taldea)']],
      equipo: 'Taldearen izena',
      equipoHint: 'Kide bakoitzak bere aldetik eman behar du aurre-izena, izen bera erabiliz. Taldeak 3 edo 4 lagunekoak dira.',
      federado: 'Mendi-federatua zara?',
      si: 'Bai',
      no: 'Ez',
      federacion: 'Zein federaziotan?',
      descripcion: 'Azalpen pertsonala',
      descripcionHint: 'Aukerakoa. Kontatu nor zaren eta zergatik egin nahi duzun. Ez du eraginik zure plazan. Ez idatzi osasun-daturik.',
      observaciones: 'Oharrak',
      observacionesHint: 'Aukerakoa. Zalantzak edo iruzkinak. Ez idatzi osasun-daturik.',
      whatsapp: 'Ultra Trail Larre®-ren abisuak WhatsAppez jaso nahi ditut, baita bere komunitaterako gonbidapena ere (aukerakoa).',
      merch: '%10eko deskontua nahi dut merchandising ofizialean (aukerakoa). Erabilera bakarreko kode pertsonal bat jasoko duzu posta elektronikoz; dortsalak jasotzean trukatzen da eta dortsalen banaketa amaitzean iraungitzen da.',
      telefono: 'Telefonoa',
      telefonoHint: 'Nazioarteko aurrizkiarekin, espainiarra ez bada (adibidez, +33 …). Proba antolatzeko eta aldaketen edo larrialdien berri emateko erabiliko dugu.',
      consent: 'Datuen babesari buruzko informazioa eta <a href="{priv}">pribatutasun-politika</a> irakurri ditut.',
      submit: 'Aurre-izen-ematea bidali',
      sending: 'Bidaltzen…',
      required: 'derrigorrezkoa',
      count: '{n} / {max}'
    },
    errors: {
      title: 'Berrikusi eremu hauek:',
      required: 'Eremu hau derrigorrezkoa da.',
      email: 'Idatzi baliozko posta elektroniko bat.',
      age: 'Adierazi 18 eta 65 urte arteko adin bat.',
      phone: 'Idatzi baliozko telefono-zenbaki bat.',
      min: 'Kontatu iezaguzu pixka bat gehiago (gutxienez {min} karaktere).',
      consent: 'Markatu lauki hau aurrera egiteko.',
      network: 'Ezin izan dugu inprimakia bidali. Egiaztatu konexioa eta saiatu berriro, edo idatzi iezaguzu {email} helbidera.',
      server: 'Gure aldean zerbait huts egin du. Ez da ezer galdu: saiatu berriro minutu batzuk barru edo idatzi iezaguzu {email} helbidera.',
      closed: 'Inprimakia ez dago erabilgarri une honetan. Idatzi iezaguzu ignacio@musubigara.org helbidera.',
      ended: 'Aurre-izen-ematea 2027ko urtarrilaren 1ean, 23:59an, itxi zen. Eman izena, ordainketarekin, ultratraillarre.org/eu/izen-ematea/ helbidean.',
      rate: 'Inprimaki bat baino gehiago bidali dituzu segidan. Itxaron minutu batzuk eta saiatu berriro.',
      spam: 'Ezin izan dugu bidalketa balioztatu. Kargatu berriro orria eta saiatu berriro.'
    },
    ok: {
      title: 'Aurre-izen-ematea jaso dugu',
      lead: 'Eskerrik asko, {nombre}. Hau da zure erreferentzia-kodea:',
      already: 'Posta elektroniko honekin aurre-izena emana zenuen jada. Segurtasunagatik ez dugu zure kodea hemen erakusten: berriro bidali dizugu zure postontzira (begiratu spam karpeta ere).',
      next: 'Berrespen-mezu bat bidali dugu <strong>{email}</strong> helbidera. Minutu batzuetan ikusten ez baduzu, begiratu spam karpetan.',
      steps: ['Gorde zure kodea: edozein kontsultatarako beharko duzu.', 'Aurre-izen-emateak ez du plazarik bermatzen.', 'Izen-ematea eta ordainketa 2027ko urtarrilaren 2an irekiko dira.'],
      mailFailed: 'Zure aurre-izen-ematea gorde da, baina ezin izan dugu berrespen-mezua bidali. Gorde kode hau eta idatzi iezaguzu {email} helbidera behar baduzu.'
    }
  },
  dl: {
    h2: 'Deskargak',
    lead: 'Patxadaz irakurtzeko eta zurekin eramateko.',
    items: {
      gpx: ['Ibilbidearen tracka', 'Ibilbide osoa GPX formatuan, irteera eta helmuga markatuta, zure erlojuan edo telefonoan kargatzeko prest.'],
      roadbook: ['Roadbook-a', 'Ibilbidea kilometroz kilometro: ura, igarotzean irekita dagoen janaria, bihurguneak, aterpeak, Kabredoko mozketa eta bizi-poltsa, eta laguntzaileentzako ordutegiak.', 'Web interaktiboa, gaztelaniaz']
    },
    version: 'bertsioa',
    pdf: 'PDF'
  },
  faq: {
    h2: 'Maiz egindako galderak',
    lead: 'Funtsezkoena, biribilkeriarik gabe. Zerbait falta bada, idatzi iezaguzu.',
    items: [
      ['Noiz da lasterketa?', 'I. edizioa <strong>2027ko urriaren 29tik azaroaren 1era</strong> egingo da, irteera eta helmuga Gasteizko Florida parkean dituela.'],
      ['Erreleboka korritu daiteke?', 'Bai. Banakako modalitateaz gain, <strong>3 edo 4 laguneko talde batean</strong> erreleboka korri dezakezu. Talde bakoitza nahi duen moduan antolatzen da: tracker bakarra eramaten duzue, hurrengo korrikalariari pasatzen zaiona, eta derrigorrezko gauza bakarra kontrol guztietatik pasatzea da. Erreleboen kuota <strong>135 €</strong> da parte-hartzaile bakoitzeko; guztira, <strong>164,64 €</strong>, kudeaketa-gastuekin eta istripu-aseguruarekin, derrigorrezkoak.'],
      ['Zenbat lagunek osatzen dute errelebo-talde bat?', '<strong>3 edo 4 lagunek.</strong> 227 km-ak nahi duzuen moduan banatzen dituzue, beti tracker bakar batekin talde bakoitzeko.'],
      ['Non dira irteera eta helmuga?', 'Gasteizko La Florida parkeko kioskoan. Ibilbidea begizta bat da: toki berean hasi eta bukatzen duzu.'],
      ['Zenbat distantzia eta desnibel ditu?', '<strong>227 km</strong> eta <strong>+5.290 m</strong>-ko desnibel positiboa, autohornikuntzan.'],
      ['Noiz irekitzen da aurre-izen-ematea?', 'Bi fasetan: <strong>aurre-izen-ematea</strong> (ordaindu gabe) <strong>2026ko abenduaren 1ean</strong> ireki zen eta <strong>2027ko urtarrilaren 1ean, 23:59an, itxiko da</strong>; <strong>izen-ematea</strong>, ordainketarekin, <strong>2027ko urtarrilaren 2an, 00:00etan</strong> irekiko da. Ordutik aurrera ez dago aurre-izen-ematerik.'],
      ['Nola esleitzen dira 300 plazak?', 'Ordainketa-hurrenkeran: plaza, izen-ematea ordainketarekin lehenik osatzen duenarentzat da, 2027ko urtarrilaren 2tik aurrera. Azalpen pertsonala aukerakoa da, eta ez du eraginik plazan. Ez dago dortsalik erreserbatzerik, ezta motibazio-gutunik ere.'],
      ['Aurre-izen-emateak plaza bermatzen al du?', 'Ez. Aurre-izena ematean erreferentzia-kode bat jasoko duzu posta elektronikoz. Izen-ematea <strong>2027ko urtarrilaren 2an</strong> irekiko da, egun horretatik aurrera ordaintzeko aukerarekin, eta plaza ordaintzean berresten da.'],
      ['Zer datu eskatzen dituzue?', 'Modalitatea (bakarka edo erreleboka) eta, erreleboetan, taldearen izena; izena, abizenak, adina, sexua, posta elektronikoa, telefonoa, beste proba batzuetako erreferentziak, mendi-federatua zaren eta, nahi baduzu, azalpen pertsonal labur bat eta oharrak. Pribatutasun-politikan zehazten dugu datu bakoitza zertarako erabiltzen dugun. NANa plaza berresten duzunean eskatuko dugu.'],
      ['Nola funtzionatzen dute kontrol-guneek?', 'Sei kontrol-gune daude. Lau baieztatuta daude (Agurain, Santikurutze Kanpezu, Biasteri eta Urizaharra), eta beste biak zehazteke daude. Tracker batek jarraituko zaitu lasterketa osoan zehar, eta brevet-ak zure igarobidea jasoko du.'],
      ['Zein da denbora-muga?', '<strong>60 ordu</strong> irteeratik, urriaren 29an, ostiralarekin, 14:00etan: helmuga <strong>azaroaren 1ean, astelehenarekin, goizeko 1:00etan</strong> ixten da. Mozketa-kontrola 4 km/h-ko erreferentziazko batez bestekoaren arabera kalkulatzen da; 60 orduko denbora-mugak tartea uzten du batez besteko horren gainetik. <strong>Mozketa-kontrol bat dago Kabredon</strong> (106,6. km), larunbata, 30, 16:40 baino lehen pasatu behar dena; han dago zure <strong>bizi-poltsa</strong> ere, gehienez 40 litrokoa, irteeran ematen duzuna eta helmugan berreskuratzen duzuna.'],
      ['Zer gertatzen da proba uzten badut?', 'Antolakuntzak ibilbideko edo inguruko herrigune batean erretiratzen dena baino ez du jasotzen, inoiz ez mendian. Proba uzten baduzu, joan zure kabuz hurbileneko herrira eta jakinarazi. Lesio bat edo zure osotasunerako arriskua izanez gero, deitu 112ra (SOS Deiak).'],
      ['Zer da Zero Kodea?', 'Zurekin mendira sartzen dena, zurekin aterako da. Edozein hondakin uzteak diskalifikazioa dakar, <a href="{reglamento}">araudiaren</a> arabera.'],
      ['Non dago araudia?', '<a href="{reglamento}">Araudian</a>, I. edizioaren baldintza guztiekin. <a href="{reglamentoPdf}">PDFn</a> ere deskargatu dezakezu.']
    ]
  },
  partners: {
    h2: 'Lagun gaitzazu',
    lead: 'Ultra Trail Larre® lasterketa txikia da, kontuz eginekoa. Bat egin nahi baduzu, elkarrizketa batekin hasiko gara. Lehenago irakurri nahi baduzu, hemen duzu dosierra.',
    dossier: ['Babesletza-dosierra, gaztelaniaz (PDF)', 'Sponsorship deck, in English (PDF)'],
    types: [
      ['Markak', 'Material eta produktu iraunkorrak, irizpidez eginak, mendian zentzua dutenak. Kontatu zer egingo zenukeen eta zergatik datorren ondo.'],
      ['Erakundeak', 'Lurraldea, laguntza eta ateak irekita: bere eskualdea errespetuz ezagutarazi nahi duten erakundeak.'],
      ['Hedabideak', 'Begirada bat, kontakizun bat eta bozgorailu bat isiltasuna maite duen proba batentzat, ultra-komunitateari zuzendua.'],
      ['Ekitaldi-eragileak', 'Jarraipena, segurtasuna, logistika eta ekoizpena: azpiegitura nabaritu ez dadin behar den trebetasuna.']
    ],
    formTitle: 'Kontatu zure ideia',
    form: {
      empresa: 'Enpresa edo erakundea',
      persona: 'Harremanetarako pertsona',
      cargo: 'Kargua',
      email: 'Posta elektronikoa',
      tipo: 'Lankidetza mota',
      tipoPh: 'Aukeratu aukera bat',
      tipoOpts: [['marca', 'Marka'], ['institucion', 'Erakundea'], ['medio', 'Hedabidea'], ['operador', 'Ekitaldi-eragilea'], ['otro', 'Beste bat']],
      mensaje: 'Mezua',
      mensajeHint: 'Zer egin nahi zenukeen eta zer espero duzun elkarrizketatik.',
      consent: 'Datuen babesari buruzko informazioa eta <a href="{priv}">pribatutasun-politika</a> irakurri ditut.',
      submit: 'Mezua bidali',
      sending: 'Bidaltzen…'
    },
    errors: {
      title: 'Berrikusi eremu hauek:',
      required: 'Eremu hau derrigorrezkoa da.',
      email: 'Idatzi baliozko posta elektroniko bat.',
      min: 'Kontatu iezaguzu pixka bat gehiago (gutxienez {min} karaktere).',
      consent: 'Markatu lauki hau aurrera egiteko.',
      network: 'Ezin izan dugu mezua bidali. Egiaztatu konexioa eta saiatu berriro, edo idatzi iezaguzu {email} helbidera.',
      server: 'Gure aldean zerbait huts egin du. Saiatu berriro minutu batzuk barru edo idatzi iezaguzu {email} helbidera.',
      rate: 'Mezu bat baino gehiago bidali dituzu segidan. Itxaron minutu batzuk eta saiatu berriro.',
      spam: 'Ezin izan dugu bidalketa balioztatu. Kargatu berriro orria eta saiatu berriro.'
    },
    ok: {
      title: 'Mezua jaso dugu',
      lead: 'Eskerrik asko, {nombre}. Berrespen-mezu bat bidali dugu <strong>{email}</strong> helbidera, eta pertsonalki erantzungo dizugu.',
      mailFailed: 'Zure mezua gorde da, baina ezin izan dugu berrespena bidali. Hala ere erantzungo dizugu.'
    }
  },
  media: {
    h2: 'Hedabideetan',
    podcast: '{medio} podcasta, {n}. atala',
    inLang: { es: 'gaztelaniaz', fr: 'frantsesez' },
    tipo: { NewsArticle: 'Prentsa', RadioReport: 'Irratia', PodcastEpisode: 'Podcasta' },
    leer: { NewsArticle: 'Irakurri: {m}', RadioReport: 'Irakurri: {m}' }
  },
  canal: {
    h2: 'WhatsApp kanala',
    lead: 'Jarraitu gaitzazu WhatsAppen eta jaso lasterketaren berri garrantzitsuak, bila ibili gabe.',
    points: ['<strong>Berriak.</strong> I. edizioaren urratsak, berretsi ahala.', '<strong>Jakinarazpen garrantzitsuak.</strong> Datak, epeak eta aldaketak.', '<strong>Lasterketari buruzko informazioa.</strong> Ibilbidea, materiala eta araudia.'],
    cta: 'Jarraitu kanala',
    pill: 'Kanala',
    qr: 'Edo eskaneatu kodea mugikorrarekin',
    qrAlt: 'Ultra Trail Larre®-ren WhatsApp kanalaren QR kodea',
    note: 'Doakoa da, eta nahi duzunean utz diezaiokezu jarraitzeari. Gainerako jarraitzaileek ez dute zure izena ez zenbakia ikusten. Kanala informatiboa da: jakinarazpen ofizialak posta elektronikoz eta telefonoz egiten dira.',
    okText: 'Jarraitu WhatsApp kanala ere: han argitaratzen ditugu lasterketaren berriak.',
    mock: { alt: 'Animazioa: Ultra Trail Larre®-ren kanalak hiru abisu jasotzen ditu: izen-ematearen irekiera, ibilbidea eta materiala.', sub: 'Kanala', msgs: [['Berriak', 'Izen-ematea 2027ko urtarrilaren 2an irekiko da.'], ['Ibilbidea', '227 km eta +5.290 m. GPX tracka webgunean dago.'], ['Materiala', 'Nahitaezko materialaren zerrenda, araudiaren 5. artikuluan.']] }
  },
  contact: {
    h2: 'Harremana',
    lead: 'Zalantzak, ideiak, edo zergatik egin nahi duzun kontatzeko gogoa? Idatzi iezaguzu.',
    labels: { email: 'Posta elektronikoa', ig: 'Instagram', wa: 'WhatsApp', map: 'Irteera eta helmuga' },
    mapText: 'La Florida parkea, Gasteiz',
    waText: 'Idatzi iezaguzu WhatsAppez',
    waMsg: 'Kaixo, Ultra Trail Larre®-ri buruz hitz egin nahi nuke',
    org: 'Ultra Trail Larre®-ren antolatzailea Ignacio Sanz Arana (<a href="https://musubigara.org/eu/" rel="noopener">Musubigara®</a>) da.'
  },
  aria: { social: 'Sare sozialak eta harremana', ig: 'Ultra Trail Larre® Instagramen', wa: 'WhatsApp', map: 'Irteerara nola iritsi, La Florida parkea' },
  notFound: { title: 'Ez da orria aurkitu', text: 'Helbide hau ez dago edo aldatu egin da. Itzuli hasierara, edo idatzi iezaguzu zerbait zehatza bilatzen bazenuen.', home: 'Hasierara joan' },
  legal: {
    updated: 'Azken eguneratzea',
    aviso: {
      title: 'Lege-oharra',
      metaDesc: 'ultratraillarre.org webgunearen lege-oharra, Ultra Trail Larre®-ren webgunea.',
      date: '2026ko abenduaren 29a',
      sections: [
        ['1. Identifikazio-datuak', ['Informazioaren Gizarteko Zerbitzuei eta Merkataritza Elektronikoari buruzko 34/2002 Legearen (LSSI-CE) 10. artikulua betez, jakinarazten da webgune hau honako honen titulartasunekoa dela:', '<strong>Titularra:</strong> Ignacio Martín Sanz Arana, Ultra Trail Larre® markaren titularra (Musubigara®-k antolatua).<br><strong>IFZ:</strong> 72752567W<br><strong>Helbidea:</strong> Ricardo Sacristán 38, 01008, Gasteiz (Araba), Espainia.<br><strong>Posta elektronikoa:</strong> <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a><br><strong>Telefonoa:</strong> +34 620 463 558']],
        ['2. Xedea eta erabilera-baldintzak', ['Webgune honek Ultra Trail Larre® lasterketa aurkezten du, eta aurre-izena emateko, ordainketarekin izena emateko eta antolakuntzarekin harremanetan jartzeko aukera ematen du. Webgunera sartzeak eta erabiltzeak erabiltzaile izaera ematen du, eta lege-ohar hau onartzea dakar. Erabiltzaileak edukiak behar bezala erabiltzeko konpromisoa hartzen du, legearen, fede onaren eta ordena publikoaren arabera.']],
        ['3. Probari buruzko informazioa', ['Parte hartzeko baldintzak araudian eta izen-emate prozesuan jasotakoak dira. Proba egitea behar diren administrazio-baimenen mende dago, eta aldaketak araudiak arautzen ditu. Aurre-izen-emateak ez du plazarik bermatzen, eta ez da probarako izen-ematea.']],
        ['4. Jabetza intelektuala eta industriala', ['Webgune honetako testuak, diseinuak, irudiak, logotipoak, egitura eta gainerako edukiak, eta Ultra Trail Larre® marka, titularrarenak dira edo behar bezalako baimenarekin erabiltzen dira. Debekatuta dago horiek erreproduzitzea, banatzea, jendaurrean komunikatzea edo eraldatzea berariazko idatzizko baimenik gabe.']],
        ['5. Erantzukizuna', ['Informazioa zehatza eta eguneratua izan dadin ahalegina egiten da, baina ez da bermatzen akatsik ez egotea ezta gunea etengabe erabilgarri egotea ere. Webguneak hirugarrenen guneetarako estekak izan ditzake (sare sozialak, WhatsApp, mapak); haien edukiaren gaineko kontrolik ez dago eta ez da erantzukizunik hartzen.']],
        ['6. Datuen babesa', ['Datu pertsonalen tratamendua <a href="{priv}">pribatutasun-politikak</a> arautzen du.']],
        ['7. Aplikatu beharreko legeria eta jurisdikzioa', ['Lege-ohar hau Espainiako legeriak arautzen du. Erabiltzailea kontsumitzailea bada, legeak ezartzen dituen auzitegiak dira eskudunak, haren bizilekukoak barne. Gainerako kasuetan, Gasteizkoak.']]
      ]
    },
    priv: PRIV.priv,
    reg: {
      title: 'Araudia',
      metaDesc: 'Ultra Trail Larre®-ren araudi ofiziala, I. Edizioa: parte-hartzea, autohornikuntza, derrigorrezko materiala, kontrolak, denbora-muga, asegurua, erantzukizuna eta Zero Kodea.',
      date: '2026ko abenduaren 31',
      sections: [
        ['1. Xedea eta aplikazio-eremua', ['Araudi honek Ultra Trail Larre®-n, I. Edizioan (2027ko urriaren 29tik azaroaren 1era), parte hartzea arautzen du, eta antolakuntza eta izena ematen duen pertsona oro lotzen ditu. Berariazko onarpena izen-ematea osatzean gertatzen da, ordainketarekin; izen-ematea 2027ko urtarrilaren 2an irekiko da, 00:00etan (penintsulako ordua). Aurre-izen-emateak ez dakar araudi hau onartzea.', 'Webguneak, mezuek edo sare sozialek besterik badiote, araudi hau aplikatzen da, salbu eta izena eman aurretik iragarritakoa parte-hartzailearentzat onuragarriagoa bada.']],
        ['2. Antolakuntza', ['Ultra Trail Larre® Ignacio Martín Sanz Aranak antolatzen du (IFZ 72752567W), Ricardo Sacristán 38, 01008, Gasteiz (Araba), Espainia helbidean, Musubigara® markaren pean («antolakuntza»). Harremanetarako bide ofiziala: <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> eta +34 620 463 558 telefonoa.']],
        ['3. Edizioa, data, lekua eta modalitateak', ['I. Edizioa 2027ko urriaren 29tik azaroaren 1era ospatuko da, irteera eta helmuga Gasteizko Florida Parkeko kioskoan izanik. Irteera 2027ko urriaren 29an, ostiralarekin, 14:00etan emango da, eta helmuga 2027ko azaroaren 1ean, astelehenarekin, goizeko 1:00etan itxiko da (tokiko ordua), 9. artikuluaren arabera.', 'Ultra Trail Larre® <strong>lehiaketa ez-ofiziala</strong> da: ez dago kirol-federazio bakar baten egutegian ere, ez du titulu ofizialik ematen, eta ez da federazio-lizentziarik eskatzen. Proba egiteko, behar diren administrazio-baimenak izan behar dira; ukatzen badira edo aldaketak ezartzen badituzte, 16. artikulua aplikatzen da.', 'Bi modalitatetan parte hartu daiteke: <strong>bakarka</strong>, ibilbide osoa bakarrik korrituz, edo <strong>erreleboka</strong>, 3 edo 4 laguneko taldeetan, ibilbidea nahi duten moduan banatuz, dortsal bakar batekin eta talde bakoitzeko tracker bakar batekin, korrikalari batetik hurrengora pasatzen dena. Bi modalitateetan derrigorrezkoa da ibilbide ofizialaren kontrol guztietatik pasatzea, haren norabidean eta hurrenkeran.']],
        ['4. Ibilbidea, kontrolguneak eta ingurunea', ['<strong>4.1. Ibilbidea.</strong> Gutxi gorabehera 227 km-ko eta +5.290 m-ko desnibel positiboko begizta bat da, webgunean argitaratutako track ofizialaren (GPX) arabera. Zifrak alda daitezke gailuaren eta neurtzeko metodoaren arabera. Jakinarazitako azken track ofizialak du lehentasuna. Aldaketak 16. artikuluak arautzen ditu.', '<strong>4.2. Kontrolguneak.</strong> Sei kontrolgune daude, korrikalari edo talde bakoitzaren tracker eta brevet bidez egiaztatuak. Urizaharra, Biasteri, Santikurutze Kanpezu eta Agurain berretsita daude; beste biak posta elektronikoz jakinarazten zaizkie izena emandakoei, ahalik eta lasterren eta beti proba baino lehen. Kontrolgune batetik ez pasatzeak diskalifikazioa dakar, 9. artikuluaren arabera.', '<strong>4.3. Trafikoari irekitako bideak.</strong> Ibilbideak bideak, pistak, kaleak eta errepideak ditu. Agintaritzak besterik xedatzen duen tarte eta uneetan izan ezik, <strong>bideak trafikoari irekita daude</strong>. Parte-hartzaileak zirkulazio-arauak betetzen ditu, leku seguruetatik gurutzatzen du, gauez argia erabiltzen du eta agenteen eta antolakuntzako langileen esanak betetzen ditu.', '<strong>4.4. Ingurunea.</strong> Ibilbidean abereak, txakurrak, fauna, baso-lanak, ehiztariak eta beste erabiltzaile batzuk egon daitezke. Parte-hartzaileak irekitzen dituen atakak ixten ditu, ez da arrazoi justifikaturik gabe track-etik aldentzen, eta jabetza pribatua eta babestutako guneak errespetatzen ditu.', '<strong>4.5. Seinaleztapenik gabe.</strong> Ibilbidea ez dago seinaleztatuta, eta nabigazioa probaren parte da. Bidegurutzeetan edo leku arriskutsuetan jartzen diren segurtasun-seinaleak ez dira orientatzeko, eta ez dute track-a ordezten.', '<strong>4.6. Roadbooka.</strong> Roadbooka eta iturriei, dendei eta ostatuei buruzko informazioa orientagarriak dira. Antolakuntzak ez ditu bermatzen uraren emaria eta edangarritasuna, ezta hirugarrenen ordutegiak ere.']],
        ['5. Autohornikuntza eta derrigorrezko materiala', ['Ultra Trail Larre® autohornikuntzako proba da: antolakuntzak ez du hornitegirik ez kanpoko laguntzarik eskaintzen ibilbidean, kontrolguneak, tracker bidezko jarraipena, 5.7 ataleko bizi-poltsa eta 12.2 ataleko segurtasun-dispositiboa izan ezik. Ibilbidea ez dago seinaleztatuta: nabigazioa probaren parte da, eta track ofizialarekin (GPX) egiten da. Korrikalari bakoitzak erabakitzen du eta berekin darama proba egiteko behar duena —elikagaiak, ura, arropa, argiztapena eta nabigazio- eta segurtasun-materiala—, eta erabaki horren arduradun bakarra da.', '<strong>5.1. Betebehar orokorra.</strong> Korrikalari bakoitzak 5.2 atalean zerrendatutako derrigorrezko materiala eraman behar du berekin, irteeratik helmugaraino eta ibilbide osoan, egoera onean eta bere neurrira egokitua. Errelebo-modalitatean betebeharra banakakoa da: taldekide bakoitzak derrigorrezko material osoa darama korrika egiten duen tarte osoan. Derrigorrezko materiala segurtasun-gutxienekoa da; hori betetzeak ez dio korrikalariari salbuesten bere ekipamendua iragarpen meteorologikora eta bere erritmora egokitzea. «Gomendioa» gisa ageri diren zifrek orientatu egiten dute, baina ez dira eskatzekoak.', '<strong>5.2. Derrigorrezko materialaren zerrenda.</strong>', '<strong>a) Lasterketa-motxila edo -txalekoa</strong>, derrigorrezko material guztia proba osoan garraiatzeko adinako edukierarekin. Ibilbide osoan bera izan behar du, eta ezin da lasterketan ordeztu; erreleboetan, taldekide bakoitzak berea erabiltzen du bere tartean.', '<strong>b) Telefono mugikorra (smartphonea)</strong>, linea aktiboarekin eta Espainian ahots- eta datu-estaldurarekin —atzerriko linea erabiltzen duenak ibiltaritza aktibatuta eraman behar du—, antolakuntzak adierazten duen jarraipen-aplikazioa instalatuta, antolakuntzaren segurtasun-zenbakiak agendan gordeta eta proba osoan piztuta. Debekatuta dago hegaldi-modua. Gomendioa: kanpoko bateria, bere kablearekin.', '<strong>c) Edalontzi pertsonala</strong>, gutxienez 15 cl-ko (150 ml) edukierakoa. Tapoia edo balbula duten bidoiak eta soft flask-ak ez dira edalontzitzat onartzen.', '<strong>d) Ur-erreserba:</strong> gutxienez 1,5 litro ur eramateko edukiera duten ontziak. Antolakuntzak eskatutako gutxienekoa 2 litrora igo dezake, irteera baino lehen jakinaraziz, iragarpen meteorologikoaren arabera.', '<strong>e) Bi kopeta-lanterna</strong> ondo dabiltzanak, bakoitza bere ordezko pila edo baterien jokoarekin. Gomendioa: lanterna nagusiak gutxienez 200 lumen izatea.', '<strong>f) Biziraupen-manta</strong>, gutxienez 1,40 × 2,00 m-koa.', '<strong>g) Txistua.</strong>', '<strong>h) Benda elastiko autoitsaskorra</strong>, gutxienez 100 × 6 cm-koa, bendaje edo strapping bat egiteko modukoa.', '<strong>i) Elikagai-erreserba.</strong> Gomendioa: 800 kcal (adibidez, 2 gel eta 65 g-ko 2 barra energetiko).', '<strong>j) Txamarra iragazgaitz eta transpiragarria</strong>, kaputxa integratuarekin, mintz iragazgaitz eta transpiragarriz egina eta josturak termozigilatuta dituena. Haize-babesek edo tratamendu hidrofugo hutsa duten jantziek ez dute baldintza hau betetzen. Gomendioa: 10.000 eta 20.000 mm arteko ur-zutabea (Schmerber metodoa, ISO 811 araua) eta 13 m²·Pa/W-tik beherako RET lurrunketa-erresistentzia (ISO 11092 araua).', '<strong>k) Hanka luzeko lasterketa-galtza edo -malla</strong>, hanka osoa estaltzen duena, edo hanka erabat estaltzen duten mallen eta hankazalen edo galtzerdien konbinazioa.', '<strong>l) Txapela, bandana edo tubularra (buff-a)</strong>, burua estaltzeko.', '<strong>m) Mahuka luzeko bigarren geruza termikoa</strong>, kotoirik gabea, M neurrian gutxienez 180 g-koa; edo, horren ordez, M neurrian gutxienez 110 g-ko mahuka luzeko kamiseta termikoa eta tratamendu hidrofugo iraunkorra (DWR) duen haize-babeseko txamarra.', '<strong>n) Txanoa</strong> edo, horren ordez, l) ataleko tubularraz gain beste tubular funtzioaniztun bat.', '<strong>o) Eskularru bero eta iragazgaitzak.</strong>', '<strong>p) Hanka luzeko gaingaltza iragazgaitz eta transpiragarria</strong>, josturak termozigilatuta dituena.', '<strong>q) Nortasun-agiria</strong>, jatorrizkoa eta indarrean dagoena (NAN, AIZ, pasaportea edo korrikalariaren herrialdeko nortasun-agiri nazionala).', '<strong>r) Probaren track ofiziala (GPX)</strong>, telefono mugikorrean edo GPS gailu batean kargatuta eta datu-konexiorik gabe erabiltzeko moduan, estaldurarik gabe nabigazioak funtziona dezan. Gomendioa: telefonoaz bestelako GPS gailua (erlojua edo eskuko nabigatzailea), track-a kargatuta eta proba osorako autonomia edo karga nahikoarekin.', '<strong>s) Eskudirua:</strong> gutxienez 100 €.', '<strong>t) Mendiko labana.</strong>', '<strong>5.3. Materialaren berrikuspena.</strong> Antolakuntzak derrigorrezko materiala egiaztatuko du dortsala jasotzean, irteera hartzeko aurretiazko baldintza gisa, eta berrikusi ahal izango du, osorik edo laginketaz, edozein kontrolgunetan edo ibilbideko edozein puntutan. Korrikalariak eskatzen zaion materiala erakutsi behar du. Aurretiazko berrikuspenean derrigorrezko material osoa aurkezten ez duenak ezin izango du irteera hartu, osatu arte.', '<strong>5.4. Ez-betetzea.</strong> Proban zehar derrigorrezko materialeko edozein elementu falta izatea denbora-zigorrarekin zehatzen da, honako kasu hauetan izan ezik. 9. artikuluaren arabera diskalifikazioarekin zehatzen dira: telefono mugikorra, kopeta-lanternak, biziraupen-manta, txamarra iragazgaitza edo ur-erreserba falta izatea; behin eta berriz ez betetzea; eta materialaren berrikuspenari uko egitea.', '<strong>5.5. Eguraldira egokitzea.</strong> Antolakuntzak, iragarpen meteorologikoaren arabera, derrigorrezko materiala zabaldu edo haren gutxienekoak igo ditzake, izena emandako parte-hartzaileei idatziz jakinaraziz irteera baino lehen. Artikulu honetako zerrenda da, edonola ere, indarrean dagoen gutxienekoa.', '<strong>5.6. Kanpoko laguntza jasotzeko gaitutako puntuak.</strong> Kanpoko laguntza —antolakuntzakoa ez den edozein pertsonak korrikalariari ematen diona— antolakuntzak gaitutako puntuetan soilik onartzen da: Urizaharra, Biasteri, Santikurutze Kanpezu eta Aguraingo kontrolguneetan. Puntu horietatik kanpo ezin da kanpoko laguntzarik eman ez jaso; jasotzea diskalifikazio-arrazoia da, 9. artikuluaren arabera. Ez da kanpoko laguntzatzat hartzen larrialdi-egoeran dagoen edo osasuna edo segurtasuna arriskuan duen pertsona bati laguntzea, ibilbideko edozein puntutan. Errelebo-modalitatean, taldekide batek hurrengoari trackerra, dortsala eta breveta ematea ere ez da kanpoko laguntza, eta edozein puntutan egin daiteke; gaitutako puntuetatik kanpo, emate horrek ez du baimentzen korrikalariari janaririk, edaririk, materialik edo bestelako laguntzarik ematea. Kabredon eta zehazteko dauden bi kontrolguneetan ez da kanpoko laguntzarik onartzen, antolakuntzak kontrakoa jakinarazten ez duen bitartean. Laguntzaileek beren egintzen eta ibilgailuen erantzukizuna dute. Antolakuntzak puntu horiek aldatzeko aukera gordetzen du, arrazoi justifikatuengatik —segurtasuna, klima, obrak, administrazio-baimena edo ezinbestekoa—, eta izena eman dutenei ahalik eta lasterren jakinaraziko die. Indarrean dauden puntuak hemen argitaratzen dira: <a href="https://ultratraillarre.org/asistencia-externa/">ultratraillarre.org/asistencia-externa/</a> (gaztelaniaz).', '<strong>5.7. Bizi-poltsa.</strong> Bizi-poltsa Kabredon, 106,6. km-an. Parte-hartzaile bakoitzak gehienez 40 litroko poltsa bat eman ahal izango du irteeran, bere dortsalarekin identifikatuta, eta antolakuntzak puntu horretara eramango du. Parte-hartzaileak behar ez duen materiala utz dezake bertan, baina inoiz ez derrigorrezkoa, hori beti berekin eraman behar baitu; antolakuntzak helmugan itzuliko dio. Poltsa Kabredon egongo da lehen parte-hartzailea iristen denetik mozketa-kontrolaren ordu-mugara arte (9. artikulua). Erreleboetan, talde bakoitzak poltsa bakarra ematen du. Bizi-poltsa erabiltzea ez da kanpoko laguntzatzat hartzen. Poltsak ezin du izan dirurik, bitxirik, balio handiko gailu elektronikorik, agiririk, ezinbesteko sendagairik ezta substantzia arriskutsurik ere: antolakuntzak poltsaren zaintzaz erantzuten du, baina ez gauza horiez, antolakuntzaren beraren dolorik edo zabarkeriarik izan ezean.']],
        ['6. Onarpen-baldintzak eta parte hartzeko gaitasuna', ['Parte hartzeko beharrezkoa da: (a) 2027ko urriaren 29an 18 eta 65 urte artean izatea, biak barne, hori baita probaren istripu-aseguruaren adin-muga; (b) probak eskatzen duen prestaketa fisikoa eta mendi-lasterketa luzeetako esperientzia izatea —Ultra Trail Larre® ez da hastapenerako proba—; (c) araudi hau eta Zero Kodea (13. artikulua) berariaz onartzea; (d) izena ematean, lauki propio baten bidez, adieraztea osasun-arloko inolako profesionalek ez diola parte hartzearen kontra aholkatu eta 12. artikuluko arriskuak ezagutzen dituela; eta (e) probaren istripu-aseguruaren barruan egotea onartzea (11. artikulua).', 'Osasun-egoera proba baino lehen aldatzen bazaio, parte-hartzaileak ez du irteera hartu behar gai ez den bitartean. Ez da mediku-ziurtagiririk eskatzen.', 'Antolakuntzak baliogabetu egin dezake baldintza horiek betetzen ez dituenaren, funtsezko datuak faltsutzen dituenaren edo beste pertsona baten nortasuna hartzen duenaren izen-ematea, hari entzun ondoren. Ez-betetzea parte-hartzaileari egotz badakioke, baliogabetzeak ez du itzulketa-eskubiderik ematen.']],
        ['7. Aurre-izen-ematea eta izen-ematea', ['Prozesua bi fasetan dago. <strong>Aurre-izen-ematea</strong>, ordainketarik gabe, 2026ko abenduaren 1ean (14:00etan) ireki zen eta <strong>2027ko urtarrilaren 1ean, 23:59an, ixten da</strong>, izen-ematea irekitzean; ordutik aurrera ez da aurre-izen-ematerik onartzen. Azalpen pertsonal labur bat onartzen du, aukerakoa, plazan eraginik ez duena. Ez dago dortsal-erreserbarik ez motibazio-gutunik. Aurre-izen-emateak ez du plazarik bermatzen ez gordetzen: 300 plazak ordainketa-hurrenkeraren arabera esleitzen dira, izen-ematea osatzean. <strong>Izen-ematea</strong>, ordainketarekin, 2027ko urtarrilaren 2an irekiko da, 00:00etan, eta <strong>2027ko irailaren 30ean itxiko da, 23:59an</strong>, edo lehenago, plazak agortzen badira; plaza ordaintzean berresten da.', 'Izen-emate kuota 185 € da banakako modalitatean eta 135 € parte-hartzaile bakoitzeko erreleboetan (3 edo 4 laguneko taldeak), BEZa barne. Antolakuntzaren erantzukizun zibileko asegurua kuotaren barruan dago. Kuotari derrigorrezko bi kontzeptu gehitzen zaizkio: kudeaketa-gastuak, 20,14 € banakako modalitatean eta 17,64 € parte-hartzaile bakoitzeko erreleboetan, BEZa barne, eta istripu-asegurua (11. artikulua), 12,00 € parte-hartzaile bakoitzeko. Guztizko prezioa <strong>217,14 €</strong> da banakako modalitatean eta <strong>164,64 €</strong> parte-hartzaile bakoitzeko erreleboetan. Formularioak xehetasuna eta guztizkoa erakusten ditu ordaindu aurretik. NANa edo identifikazio-agiri bat izen-ematea osatzean eskatzen da, eta beharrezkoa da aseguratutako pertsona bakoitza identifikatzeko. Data jakineko aisia-zerbitzua denez, ez dago atzera egiteko eskubiderik (1/2007 Legegintzako Errege Dekretuaren 103.l artikulua).', 'Dortsala norberak jaso behar du: jatorrizko nortasun-agiria eta derrigorrezko material osoa eskatzen dira. Lekua eta ordutegia posta elektronikoz jakinarazten zaizkie izena emandakoei proba baino lehen.']],
        ['8. Erreleboko taldeak', ['Erreleboko talde bateko kide bakoitzak banan-banan ematen du izena eta ordaintzen du, eta 6. artikuluko baldintzak bete behar ditu. Taldeak askatasunez banatzen du ibilbidea, dortsal bakar batekin eta korrikalari batetik hurrengora ematen den tracker bakar batekin; derrigorrezkoa da taldea, denen artean, kontrol guztietatik pasatzea.', 'Taldearen izen-ematea kudeatzen duen pertsonak antolakuntzarekiko solaskide gisa jarduten du. Kide bakoitzak bere egintzen erantzukizuna du, 10.8 atalak trackerrerako ezartzen duena izan ezik. Kide baten ez-betetzeagatiko kirol-zehapenak talde osoari aplikatzen zaizkio.']],
        ['9. Denbora-muga, mozketa-kontrola eta diskalifikazioa', ['<strong>9.1. Denbora-muga.</strong> Proba osatzeko gehieneko denbora <strong>60 ordu</strong>koa da, irteeratik kontatuta (2027ko urriaren 29a, ostirala, 14:00, Florida Parkea, Gasteiz): helmuga <strong>2027ko azaroaren 1ean, astelehenarekin, goizeko 1:00etan</strong> ixten da (tokiko ordua). Mozketa-kontrola 4 km/h-ko erreferentziazko batez besteko abiaduraren arabera kalkulatzen da; 60 orduko denbora-mugak tartea uzten du batez besteko horren gainetik. Igandeko, urriaren 31ko, goizaldean neguko ordutegira aldatzen da ordua; denbora guztiak irteeratik igarotako orduetan zenbatzen dira, eta antolakuntzak mozketaren ordu ofiziala argitaratuko du.', 'Denbora-muga gaindituta helmugara iristen dena sailkapenetik kanpo geratzen da. Helmuga ixten denean amaitzen da probaren dispositiboa, ibilbidean jarraitzen dutenak aurkitzea eta artatzea izan ezik. Lasterketatik kanpo geratu eta jarraitzen duenak erabiltzaile partikular gisa egiten du.', '<strong>9.2. Mozketa-kontrola.</strong> Mozketa-kontrola Kabredon, 106,6. km-an. Igarotzeko ordu-muga: <strong>2027ko urriaren 30a, larunbata, 16:40</strong> (irteeratik 26 h 40 min), irteeratik 4 km/h-ko batez bestekoaren baliokidea. Ordutegi horretatik kanpo kontrolera iristen den parte-hartzailea lasterketatik kanpo geratzen da, jarraipen-gailua itzultzen du eta antolakuntzak puntu horretatik eramango du. Erreleboetan, mozketa taldeari aplikatzen zaio.', '<strong>9.3. Diskalifikazioa.</strong> Diskalifikazio-arrazoiak dira: kontrolgune batetik ez pasatzea; autohornikuntza-araubideak baimentzen ez duen kanpoko laguntza jasotzea; ibilbide ofizialari bere noranzkoan eta ordenan ez jarraitzea; 5.4 ataleko diskalifikazio-kasuetako batean egotea; <strong>Zero Kodea ez betetzea</strong>; ibilbidean aurrera egiteko ibilgailu bat edo beste garraiobide bat erabiltzea, erreleboetan bere tartea korritzen ari ez denari eragin gabe; debekatutako substantziak edo metodoak erabiltzea (14. artikulua); trackerra manipulatzea; arriskuan dagoen pertsona bati ez laguntzea, norbera arriskuan jarri gabe egin daitekeenean; beste pertsona bat erasotzea, jazartzea edo diskriminatzea, edo nahita kalteak eragitea; segurtasun-jarraibide bat ez betetzea; dortsala edo trackerra baimendutakotik kanpo lagatzea; eta izen-emateko edo kontroletatik pasatzeko datuak faltsutzea. Zehapena arrazoiarekin batera jakinarazten da, eta erreklamatu egin daiteke, 18. artikuluaren arabera.', '<strong>9.4. Lasterketaren zuzendaritza.</strong> Segurtasun-arrazoiengatik, antolakuntzak proba neutralizatu, desbideratu, laburtu, gelditu edo eten dezake, eta arriskurik gabe jarraitu ezin duela argi erakusten duena erretiratu. Haren jarraibideak berehala bete behar dira. Agintaritzaren eta larrialdi-zerbitzuen aginduek dute beti lehentasuna.']],
        ['10. Proba uztea, larrialdiak eta trackerra', ['<strong>10.1. Proba uztea.</strong> Proba uzten duenak berehala jakinarazten dio antolakuntzari, alferrikako bilaketarik ez abiarazteko, eta, segurtasunez egin badezake, hurbilen dagoen herrira joaten da, track-etik edo bide seguruenetik. Antolakuntzak ibilbidean edo haren inguruan dauden herriguneetatik soilik eramaten ditu erretiratutako parte-hartzaileak, inoiz ez menditik.', '<strong>10.2. Larrialdiak.</strong> Zauritua, galduta edo arriskuan dagoenak, edo bere kabuz herri batera iritsi ezin denak, <strong>112ra (SOS Deiak) deitzen du</strong> eta antolakuntzari jakinarazten dio. Kasu horietan ez du aurretik herri batera iritsi beharrik laguntza eskatzeko. Ebakuazioa larrialdi-zerbitzuei dagokie; antolakuntzak ez du erreskate-zerbitzurik ematen. Parte-hartzaile orok lagundu behar dio arriskuan dagoenari, bere burua arriskuan jarri gabe egin badezake; antolakuntzak denbora hori lasterketa-denboran konpentsatzen dio.', '<strong>10.3. Kostua.</strong> 11. artikuluko istripu-aseguruak estaltzen ez duen edo haren mugak gainditzen dituen ebakuazio-kostua parte-hartzaileari dagokio, salbu larrialdi-araudiak bestelakorik ezartzen badu edo kostua antolakuntzari egotz badakioke.', '<strong>10.4. Trackerra.</strong> Gailua antolakuntzaren edo haren hornitzailearen jabetzakoa da, eta probarako soilik uzten zaio parte-hartzaileari. Parte-hartzaileak jaso izana sinatzen du gailua hartzean, piztuta darama, ez du manipulatzen, eta haren erantzule da jasotzen duenetik antolakuntzak edo hornitzaileak itzulita jasotzen duen arte, baita bidalketak dirauen bitartean ere. Jarraipenak huts egin dezake edo atzeratu egin daiteke: laguntza bat da, ez erreskate-zerbitzua ezta etengabeko zaintza ere.', '<strong>10.5. Trackerra itzultzea.</strong> Parte-hartzaileak eskura ematen dio antolakuntzari, proba amaitu, erretiratu edo lasterketatik kanpo geratu bezain laster, eta beti helmuga itxi baino lehen (2027ko azaroaren 1a, astelehena, 1:00). Erretiratzen bada, edo itxiera horren ondoren ibilbidean jarraitzen badu, eta eskura eman ezin badu, ahalik eta lasterren jakinarazten dio antolakuntzari, eta hark adierazitako helbidera bidaltzen du, bere kontura eta jarraipen-zenbakiarekin, <strong>gehienez ere 2027ko azaroaren 3an, asteazkenean, iristeko moduan</strong>. Larrialdi mediko batek eragozten badio, beste pertsona batek egin dezake haren izenean. Kontrolgune batean, ostatu batean edo beste pertsona bati antolakuntzaren baimenik gabe uztea ez da itzultzea.', '<strong>10.6. Itzultzeko atzerapena.</strong> Trackerra 10.5 atalaren arabera itzultzen ez duenak honako hau ordaintzen du: (a) <strong>0,50 € gehi BEZa (0,605 €) gailu eta egun natural bakoitzeko</strong> zigorra, 2027ko azaroaren 4tik gailua jasotzen den egunera arte eta, gehienez ere, 2027ko abenduaren 1era arte; eta (b) gailua aurkitzeko, jasotzeko eta hornitzaileari bidaltzeko gastu justifikatuak.', '<strong>10.7. Galtzea, lapurtzea, haustea edo ez itzultzea.</strong> Parte-hartzailea trackerraren erantzule den bitartean gailua galtzen, lapurtzen edo hausten bada, edo <strong>2027ko abenduaren 1ean</strong> itzuli gabe badago, parte-hartzaileak ordezte-kostua ordaintzen du, <strong>95,00 € gehi BEZa (114,95 €) gailu bakoitzeko</strong>, sortu diren 10.6 ataleko zenbatekoez gain. Ez du erantzuten ohiko erabileraren higaduragatik, gailuaren berezko matxurengatik, ezta antolakuntzari edo hornitzaileari egotz dakizkiokeen kalteengatik ere. Trackerra geroago agertzen bada eta hornitzaileak haren kostua antolakuntzari itzultzen badio, antolakuntzak parte-hartzaileari itzultzen dio.', '<strong>10.8. Ordainketa eta erreleboko taldeak.</strong> 10.6 eta 10.7 ataletako zenbatekoek hornitzaileak antolakuntzari fakturatzen diona edo antolakuntzak arrazoi horregatik ordaintzen duena eskualdatzen diote parte-hartzaileari, gainordainik gabe. Ez dira izen-ematearen prezioaren parte, eta kasua gertatzen bada soilik ordaintzen dira. Antolakuntzak posta elektronikoz jakinarazten ditu, egiaztagiriarekin, eta parte-hartzaileak hurrengo 10 egun naturaletan ordaintzen ditu, edo alegazioak aurkezten ditu. Proba egunez aldatzen bada, atal hauetako epeak egun kopuru berean mugitzen dira. Erreleboetan, taldeko kide guztiek modu solidarioan erantzuten dute: antolakuntzak kideetako edozeini eska diezaioke zenbateko osoa.']],
        ['11. Parte-hartzaileen osasuna eta aseguruak', ['<strong>11.1. Probaren aseguruak.</strong> Antolakuntzak, hartzaile gisa, bi aseguru kontratatzen ditu probarako: bata erantzukizun zibilekoa eta bestea istripuetakoa. Belsue Mediación de Seguros, S.L. enpresaren bitartekaritzaz kontratatzen ditu; enpresa horrek Zaragozan du egoitza. Belsue bitartekaria da; estaldura bere gain hartzen duena poliza bakoitzaren aseguru-etxea da. Polizak jaulki bezain laster, eta beti proba baino lehen, antolakuntzak artikulu honetan argitaratzen ditu poliza bakoitzaren aseguru-etxea eta zenbakia, eta posta elektronikoz jakinarazten die izena emandakoei.', '<strong>11.2. Erantzukizun zibileko asegurua, dortsalarekin barne.</strong> Bere polizaren mugekin eta baldintzetan, hirugarrenei eragindako kalteak estaltzen ditu, proba egiteagatik antolakuntza horien erantzule zibila denean. Ez du kostu gehigarririk. Ez ditu estaltzen parte-hartzaileak bere erruz beste pertsona batzuei eragiten dizkien kalteak: horien erantzulea bera da. Parte-hartzaileak ez du erantzukizun zibileko aseguru propiorik kontratatu ez egiaztatu behar, baina izan dezake, nahi badu.', '<strong>11.3. Istripu-asegurua, derrigorrezkoa.</strong> Parte-hartzaile orok probaren istripu-aseguruaren barruan egon behar du, <strong>mendiko federazio-lizentzia edo poliza pribatua izan arren</strong>. Ez lizentziak ez beste aseguru batek ez dute ordezten. 12,00 € balio du parte-hartzaile bakoitzeko, eta kuotari gehitzen zaio. Izena ematean, parte-hartzaileak onarpen-laukitxoa markatzen du; laukitxo hori ez da inoiz aldez aurretik markatuta agertzen. Horrekin, idatziz onartzen du aseguratua izatea, baita heriotza-kasurako ere, eta badaki bere datuak bitartekariari eta aseguru-etxeari jakinarazten zaizkiela aseguratzeko. <strong>Laukitxoa markatzen ez duenak ezin du izen-ematea osatu ez parte hartu.</strong>', '<strong>11.4. Istripu-aseguruak zer estaltzen duen.</strong> Proban parte hartu bitartean izandako istripuak estaltzen ditu, bere polizaren prestazio, muga eta salbuespenekin. Antolakuntzak erreferentziatzat hartzen ditu nahitaezko kirol-aseguruari buruzko ekainaren 4ko 849/1993 Errege Dekretuaren eranskineko gutxieneko prestazioak. Istripu-aseguru batek ez ditu gaixotasunak ez edozein osasun-arazo estaltzen, polizak hala adierazi ezean.', '<strong>11.5. Estaldura noiz dagoen.</strong> Berretsitako izen-emateak parte-hartzailea probaren aseguruetan sartzen du, baina estaldura probak irauten duen bitartean soilik aplikatzen da, poliza bakoitzak finkatzen duen aldian. Ez ditu estaltzen entrenamenduak ez probara joateko joan-etorriak, polizak hala adierazi ezean.', '<strong>11.6. Polizen baldintzak.</strong> Antolakuntzak posta elektronikoz bidaltzen dizkie izena emandakoei poliza bakoitzaren estaldurak, mugak eta salbuespenak, jaulki bezain laster eta beti proba baino lehen. Kopia bat ematen dio <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidean eskatzen duenari.', '<strong>11.7. Istripua gertatuz gero.</strong> Parte-hartzaileak 112ra deitzen du larrialdirik badago, antolakuntzari ahal bezain laster abisatzen dio eta proba baino lehen posta bidez jasotzen duen laguntza-protokoloari jarraitzen dio.', '<strong>11.8. Espainiatik kanpoko egoiliarrak eta erreleboak.</strong> Arau hauek berdin aplikatzen zaizkie Espainiatik kanpo bizi diren parte-hartzaileei eta erreleboko talde bateko kide bakoitzari. Europako Osasun Txartelak ez du istripu-asegurua ordezten.', '<strong>11.9. Ezeztapen-asegurua.</strong> Izen-ematea irekitzen den egunean, 2027ko urtarrilaren 2an, izen-emateak ez du ezeztapen-asegururik barne hartzen. Antolakuntzak ahalik eta lasterren eskainiko du, 17.4 atalaren arabera.', '<strong>11.10. Gomendio medikoa.</strong> Probaren ahaleginera egokitutako aurretiko osasun-azterketa gomendatzen da.']],
        ['12. Arriskuen onartzea eta antolakuntzaren erantzukizuna', ['<strong>12.1. Probaren berezko arriskuak.</strong> Ultra Trail Larre® proba zorrotza da, eta antolakuntzak ezabatu ezin dituen arrisku larriak ditu: erorikoak, harri-jausiak, desorientazioa, akidura, lo falta, deshidratazioa, hipotermia, bero-kolpea, ekaitzak, haizea, lainoa, hotza, trafikoa, animaliak, estaldurarik gabeko guneak eta erreskate-zerbitzuen atzerapena. <strong>Lesio larriak edo heriotza eragin ditzakete.</strong> Parte-hartzaileak adierazten du ezagutzen dituela, eta askatasunez, informatuta eta borondatez onartzen ditu.', '<strong>12.2. Zer jartzen duen antolakuntzak.</strong> Baimenek eskatzen duten segurtasun- eta osasun-dispositiboa, tracker bidezko jarraipena, kontrolguneak, 11. artikuluko aseguruak eta parte hartzeko behar den informazioa. Ez du gidaririk, laguntzailerik, etengabeko zaintzarik ezta erreskaterik jartzen.', '<strong>12.3. Zerengatik ez duen erantzuten.</strong> Antolakuntzak ez du erantzuten probaren berezko arriskuek, parte-hartzailearen beraren jokabideak edo erabakiek, antolakuntzatik kanpoko hirugarrenek, ezinbesteko kasuek edo ustekabeko kasuek eragindako kalteengatik, betiere antolakuntzari egotz dakiokeen egite edo ez-egiterik ez badago.', '<strong>12.4. Errua partekatzea.</strong> Parte-hartzailearen jokabidea ere kaltearen eragile bada —adibidez, araudi hau ez betez, jarraibide bat aintzat hartu gabe edo egoeran ez egon arren jarraituz—, kalte-ordaina dagokion proportzioan murrizten da.', '<strong>12.5. Hirugarrenei egindako kalteak.</strong> Parte-hartzaileak erantzuten du bere erruz beste pertsona batzuei, ondasunei, abereei edo inguruneari egiten dizkien kalteengatik. Antolakuntzak horiengatik ordaindu behar badu, parte-hartzaileari egotz dakiokeen zatia erreklama diezaioke.', '<strong>12.6. Irismena.</strong> 11. artikuluko aseguruek beren polizek ezartzen dutena baino ez dute estaltzen. Araudi honetan xedatutako ezerk ez du baztertzen ez mugatzen antolakuntzak egitez edo ez-egitez eragindako heriotzagatik, lesioengatik edo bestelako kalteengatik duen erantzukizuna, ezta legeak kontsumitzaileei aitortzen dizkien eskubideak ere.']],
        ['13. Zero Kodea', ['Korrikalariarekin mendira sartzen dena, berarekin ateratzen da. Debekatuta dago ibilbidean edozein hondakin uztea. Antolakuntzak edo kontrolgune batean egiaztatutako ez-betetzea <strong>diskalifikazioarekin zehatzen da</strong>. Erreleboetan, taldea diskalifikatzen da.']],
        ['14. Kirol-jokabidea eta dopina', ['Edonoiz exigitzen da joko garbia, gainerako parte-hartzaileekiko, ibilbidean aurkitzen diren pertsona eta abelburuekiko errespetua, eta proba gertatzen den ingurune naturalarekiko errespetua. Debekatuta dago autohornikuntza-araubideak baimentzen ez duen kanpoko laguntza jasotzea eta kirolari aplikagarri zaion dopin-araudiak debekatutako substantzia edo metodoak erabiltzea. Antolakuntzak organismo eskudun batek ezarritako dopin-zehapen indarrean duen edozein parte-hartzaile baztertu edo diskalifikatu ahal izango du.']],
        ['15. Irudi-eskubideak', ['<strong>15.1.</strong> Proba leku irekietan egiten da, eta antolakuntzak, haren laguntzaileek eta komunikabideek argazkiak eta bideoak hartzen dituzte. Antolakuntzak parte-hartzaileak modu osagarrian agertzen diren irudi orokorrak zabal ditzake.', '<strong>15.2.</strong> Parte-hartzailea protagonista den edo identifikatzen duten irudiak erabiltzeko, antolakuntzak haren baimena behar du. Doan ematen da, izena ematean lauki propio eta aukerako bat markatuz, eta Ultra Trail Larre®-ren eta Musubigara®-ren webgunea, sare sozialak eta zabalkunde-materialak hartzen ditu, edizio honetan eta hurrengoetan. Irudi horiek babesle bati bere publizitaterako lagatzeko, beste baimen bat behar da.', '<strong>15.3.</strong> Baimena ez emateak edo kentzeak ez dio izen-emateari, dortsalari ez sailkapenari eragiten.', '<strong>15.4.</strong> Baimena edozein unetan ken daiteke, <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidera idatziz. Une horretatik aurrera, antolakuntzak ez ditu irudi horiek argitalpen berrietan erabiliko, eta bere kanaletatik kenduko ditu. Ez du erantzuten komunikabideek, ikusleek edo beste parte-hartzaileek beren kabuz egiten duten erabileraz, eta ezin du bermatu pertsona hori talde-irudietan agertuko ez denik.']],
        ['16. Proba aldatzea, etetea, atzeratzea eta bertan behera uztea', ['<strong>16.1. Aldaketak.</strong> Antolakuntzak ibilbidea, kontrolguneak, ordutegiak edo formatua alda ditzake honako arrazoi hauengatik: segurtasuna, eguraldi txarra, abisu ofizial laranja edo gorria, lurraren egoera, obrak, agintaritza baten edo lur-titular baten eskakizuna, edo ezinbestekoa. Ahalik eta lasterren jakinarazten die izena emandakoei. Aldaketa horiek ez dute itzulketa-eskubiderik ematen, kontratatutako proba funtsean aldatzen ez badute.', '<strong>16.2. Funtsezko aldaketak irteera baino lehen.</strong> Funtsezkoak dira, besteak beste, data aldatzea, irteera Gasteiztik kanpora eramatea, kontratatutako modalitatea kentzea eta distantzia nabarmen murriztea. Parte-hartzaileak aldaketa onar dezake edo baja har dezake, 16.3 ataleko aukerekin, abisuaren dataren arabera. Abisuak erabakitzeko epe nahikoa adierazten du. Baja jakinarazten ez duen bitartean, izen-emateari eusten zaio, baldintza berriekin.', '<strong>16.3. Antolakuntzak bertan behera uztea.</strong> Antolakuntzak proba 2027ko maiatzaren 1a baino lehen bertan behera uzten badu, izena eman duen parte-hartzaile bakoitzari ordaindutako zenbateko osoa itzultzen dio, kudeaketa-gastuak eta istripu-asegurua barne. Egun horretatik aurrera bertan behera uzten badu, baita baimenik ezagatik edo ezinbestekoagatik ere, <strong>parte-hartzaile bakoitzak aukeratzen du</strong>: zenbateko oso horren itzulketa edo balio bereko bono bat hurrengo ediziorako.', 'Parte-hartzaileak posta elektronikoz jakinarazten du bere aukera, bertan behera uztearen abisuaren ondorengo 30 egunetan. Epe horretan erantzuten ez badu, bonoa jasotzen du; abisuak modu nabarmenean adierazten du hori. Itzulketa ordainbide beraren bidez egiten da, gehienez 30 eguneko epean, parte-hartzaileak aukeratzen duenetik. Hurrengo edizioa egiten ez bada, bonoa osorik itzultzen da.', '<strong>16.4. Lasterketan zehar etetea.</strong> Irteera eman ondoren, 16.1 ataleko eta antolakuntzatik kanpoko arrazoi batengatik proba laburtu, neutralizatu edo eteten bada, ez da itzultzen jada emandako zerbitzuei edo probarako jada konprometitutako gastuei dagokien kuotaren zatia. Antolakuntzak erabakitzen du sailkapenik dagoen eta nola kalkulatzen den.', '<strong>16.5. Beste gastu batzuk.</strong> Arrazoia antolakuntzari egotzi ezin bazaio, antolakuntzak ez du ordaintzen parte-hartzailearen bidaiarik, ostaturik ez bestelako gasturik. Artikulu honek ez ditu murrizten kontsumitzaileen araudiak parte-hartzaileei aitortzen dizkien eskubideak.']],
        ['17. Bajak, itzulketak eta dortsalaren lagapena', ['<strong>17.1. Arau orokorra.</strong> Parte-hartzaileak baja hartzen badu, kuota ez da itzultzen, 17.2 ataleko arrazoi medikoengatik, 16. eta 20.2 artikuluetako kasuetan eta legeak ezartzen dituenetan izan ezik. Plaza gordeta geratzen da, eta antolakuntzak izena emandakoen kopuruaren araberako gastuak hartzen ditu bere gain.', '<strong>17.2. Arrazoi medikoak.</strong> Arrazoi hauek soilik ematen dute itzulketarako eskubidea, izena eman ondoren sortu edo larriagotu badira eta probaren egunean parte hartzea eragozten badute: (a) hezur-haustura, edo muskulu-, tendoi- edo lotailu-haustura; (b) ebakuntza kirurgikoa edo ospitaleratzea; (c) izena eman ondoren diagnostikatutako gaixotasun larria; eta (d) haurdunaldia. Zerrenda itxia da: beste gaitz batzuek, prestaketa faltak eta lan-arrazoiek edo arrazoi pertsonalek ez dute itzulketarako eskubiderik ematen.', '(a), (b) eta (c) kasuetan <strong>kuotaren % 50</strong> itzultzen da, <strong>2027ko urriaren 15era</strong> arte eskatuz gero, egun hori barne. (d) kasuan <strong>kuotaren % 100</strong> itzultzen da, irteera baino lehen eskatuz gero. Atal honetako kasu bakar batean ere ez dira kudeaketa-gastuak itzultzen. Istripu-aseguruaren zenbatekoa aseguru-etxeak antolakuntzari itzultzen badio soilik itzultzen da, eta itzultzen duen kopuru berean.', 'Eskaera <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidera bidaltzen da, osasun-arloko profesional elkargokide batek sinatutako egiaztagiri batekin. Egiaztagiriak haren elkargokide-zenbakia, data, atal honetako zein letrari dagokion eta pertsonak ezin duela parte hartu adierazi behar ditu. Ez da txostenik ez bestelako xehetasun klinikorik bidali behar. Egiaztagiria eskaera ebazteko soilik erabiltzen da, bidaltzen duenaren berariazko baimenarekin, eta ebatzi eta 30 egunera ezabatzen da. Norbaitek txostenak edo diagnostikoak bidaltzen baditu, antolakuntzak ezabatu egiten ditu, eta xehetasun hori gabeko egiaztagiria eskatzen du.', '<strong>17.3. Dortsalaren lagapena.</strong> 2027ko irailaren 30era arte, egun hori barne, parte-hartzaileak bere izen-ematea beste pertsona bati lagatzeko eska dezake, modalitate berean. Antolakuntzak ez dio kuota itzultzen lagatzen duenari. Pertsona berriak 20 € ordaintzen ditu guztira aldaketagatik, BEZa barne, kudeaketa-gasturik eta aseguru gehigarririk gabe.', 'Lagapena <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidera idatziz eskatzen da, eta antolakuntzak idatziz berresten duenean soilik balio du. Pertsona berriak 6. artikuluko baldintzak bete, araudi hau onartu eta istripu-aseguruaren barruan egotea onartu behar du (11. artikulua). Debekatuta dago izen-emate bat prozedura honetatik kanpo lagatzea edo saltzea; hala egiteak dortsala baliogabetzea dakar, itzulketarik gabe. Antolakuntzak ez du parte hartzen partikularren arteko ordainketan.', '<strong>17.4. Parte-hartzailearen ezeztapen-asegurua.</strong> Izen-ematea irekitzen den egunean, <strong>izen-emateak ez du ezeztapen-asegururik barne hartzen, eta ezin da formularioaren bidez kontratatu</strong>. Antolakuntzak ahalik eta lasterren eskainiko du, eta posta elektronikoz jakinaraziko die izena emandako guztiei prezioa, estalitako arrazoiak, salbuespenak, epea eta kontratatzeko modua. Beti borondatezkoa izango da. Prezioa, estaldurak eta eskaera bakoitzaren onarpena aseguru-etxeari dagozkio. Oraindik eskuragarri ez egoteak ez du izen-ematea bertan behera uzteko ez kuota berreskuratzeko eskubiderik ematen. Bitartean, 16. artikuluko, 17.2 eta 20.2 ataletako eta legeak ezartzen dituen itzulketak soilik aplikatzen dira.']],
        ['18. Sailkapena, erreklamazioak eta kontsumoa', ['<strong>18.1. Kirol-erreklamazioak.</strong> Sailkapena behin-behinekotasunez argitaratzen da. Sailkapenari, denborei edo zehapenei buruzko erreklamazioak idatziz aurkezten dira, harremanetarako bide ofizialaren bidez, behin-behineko sailkapena argitaratu eta hurrengo 15 egunetan. Antolakuntzak arrazoituta ebazten du, parte-hartzaileari entzun ondoren.', '<strong>18.2. Beste erreklamazio batzuk.</strong> Kontratuari, ordainketari, kalteei edo datu pertsonalei buruzkoei ez zaie aurreko epea aplikatzen, legeak ezartzen duena baizik. <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidean aurkezten dira. Antolakuntzak identifikazio-gako bat duen egiaztagiria ematen du, eta gehienez 15 egunean erantzuten du.', '<strong>18.3. Erreklamazio-orriak.</strong> Helbide elektroniko horretan eskatzen dituenaren eskura daude, euskaraz eta gaztelaniaz. Kontsumitzaileak Kontsumobide-Kontsumoko Euskal Institutura, bere bizilekuko kontsumo-erakundera eta auzitegietara ere jo dezake, aurretik artikulu honetako bidea agortu beharrik gabe.']],
        ['19. Datuen babesa eta jabetza intelektuala', ['Tratamenduaren arduraduna Ignacio Martín Sanz Arana da, 2. artikuluko datuekin. Izen-emateko datuak izen-ematea, ordainketa, aseguruak, kontrolak, sailkapena eta probari buruzko beharrezko komunikazioak kudeatzeko erabiltzen dira. <a href="{priv}">Pribatutasun-politikak</a> zehazten ditu erabilera bakoitzaren oinarri juridikoa, hartzaileak eta epeak. Proban zehar, antolakuntzak GPS bidez jarraitzen du dortsal bakoitzaren kokapena, segurtasunean laguntzeko eta kontrolak egiaztatzeko; jarraipenak huts egin dezake, eta ez da erreskate-zerbitzu bat. Mapa publikoak dortsala erakusten du, eta izena parte-hartzailearen baimenarekin bakarrik. Sailkapenak izena, abizenak, dortsala, taldea, modalitatea, kategoria, denbora eta postua argitaratzen ditu. Parte-hartzaileak mapa publikoan edo argitaratutako sailkapenean agertzearen aurka egin dezake. Antolakuntzak onartutakoa egiaztatzeko eta erreklamazioak aurkezteko edo haien aurrean defendatzeko beharrezkoak diren datuak gorde eta erabil ditzake.', 'Irudia erabiltzeko baimena 15. artikuluak arautzen du. Formularioko aukerako laukiarekin, parte-hartzaileak baimena ere eman dezake (DBEOren 6.1.a artikulua) Ultra Trail Larre®-ren hurrengo edizioei buruzko berriak posta elektronikoz jasotzeko, 34/2002 Legearen (IGZSL) 21. artikuluaren arabera. Antolakuntzak laukia markatu dutenei bakarrik bidaliko dizkie mezu horiek. Bidalketa bakoitzean harpidetza erraz uzteko modua egongo da, eta edozein unetan ere eska daiteke <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidera idatziz. Berrietarako izena eta helbide elektronikoa parte-hartzaileak harpidetza utzi arte gordetzen dira. Baimen hori kentzeak ez dio izen-emateari eragiten.', 'Parte-hartzaileak sarbide-, zuzenketa-, ezabatze-, aurkaratze-, mugatze- eta eramangarritasun-eskubideak erabil ditzake <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidera idatziz. Ados ez badago, erreklamazioa aurkez dezake Datuak Babesteko Espainiako Agentzian (www.aepd.es). Gainerako guztirako —hartzaileak, nazioarteko transferentziak eta gordetze-epeak— <a href="{priv}">pribatutasun-politika</a> aplikatzen da.', 'Araudi honetako eta webguneko testuak, ibilbidea, logotipoak eta gainerako edukiak, baita Ultra Trail Larre® marka ere, <a href="{aviso}">lege-oharrak</a> arautzen ditu.']],
        ['20. Onarpena, araudiaren aldaketak eta legeria aplikagarria', ['<strong>20.1. Onarpena.</strong> Izen-ematea osatzean, parte-hartzaileak une horretan indarrean dagoen araudiaren bertsioa onartzen du, eta berrespen-mezuarekin jasotzen du. Antolakuntzak bertsioaren, dataren eta markatutako laukien froga gordetzen du.', '<strong>20.2. Ondorengo aldaketak.</strong> Izena eman ondoren, antolakuntzak arrazoi hauengatik soilik alda dezake araudi hau: legearen, administrazioaren edo aseguru-etxe baten eskakizuna, segurtasuna, 16.1 ataleko arrazoiak, ageriko akatsak zuzentzea edo testu honek zehazteke uzten dituen datuak finkatzea. ultratraillarre.org-en argitaratzen du, eta posta elektronikoz jakinarazten die izena emandakoei, arrazoizko aurrerapenaz —segurtasun-premiagatik izan ezik—, zer aldatzen den eta zergatik adierazita. Aldaketak parte-hartzaileari nabarmen kalte egiten badio, baja har dezake, abisuak adierazten duen epean, 16.3 ataleko aukerekin, abisuaren dataren arabera. Aldaketa batek ere ez du jada ordaindutako prezioa igotzen.', '<strong>20.3. Hizkuntzak.</strong> Araudia gaztelaniaz, euskaraz eta ingelesez argitaratzen da. Desberdintasunik badago, gaztelaniazko bertsioa aplikatzen da, salbu eta parte-hartzaileak izena emateko erabilitako hizkuntzakoa onuragarriagoa bazaio.', '<strong>20.4. Deuseztasun partziala.</strong> Klausula bat deuseztzat jotzen bada, araudiaren gainerakoak indarrean jarraitzen du.', '<strong>20.5. Legea eta auzitegiak.</strong> Araudi hau Espainiako legeriak arautzen du, beste herrialde batean bizi den kontsumitzaileari bere legearen nahitaezko babesa kendu gabe. Parte-hartzailea kontsumitzailea bada, legeak ezartzen dituen auzitegiak dira eskudunak, haren bizilekukoak barne. Gainerako kasuetan, Gasteizkoak.']]
      ]
    }
  }
};
