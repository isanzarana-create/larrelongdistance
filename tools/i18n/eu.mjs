/* Euskarazko edukia. Datu ofizialak soilik (tools/data/hechos.json).
 * LEHEN IRAKURKETA TEKNIKOA: Ignaciok berrikusi beharra dauka argitaratu aurretik. */
export default {
  lang: 'eu',
  locale: 'eu_ES',
  label: 'Euskara',
  paths: { home: '/eu/', aviso: '/eu/lege-oharra/', priv: '/eu/pribatutasun-politika/', reg: '/eu/araudia/' },
  meta: {
    title: 'Ultra Trail Larre® 2027 · Webgune ofiziala · Euskadi, 227 km',
    description: 'Ultra Trail Larre®: Euskadiko (EAE) autohornikuntza %100eko ultra-trail bakarra. 227 km eta +5.590 m Araban, 2027ko urriaren 29tik azaroaren 1era, bakarka edo erreleboka.',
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
      ['+5.590', 'm-ko desnibel positiboa'],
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
    metaTitle: 'Ultra Trail Larre®-ren ibilbidea: 227 km, +5.590 m Araban',
    metaDesc: 'Ultra Trail Larre®-ren ibilbidea, profila eta desnibela: 227 km eta +5.590 m-ko begizta Gasteizetik Arabako mendilerroetan zehar. 6 kontrolgune, GPX tracka.',
    eyebrow: 'Ibilbidea',
    h1: 'Ibilbidea eta desnibela: 227 km Arabako mendilerroetan',
    lead: 'Ultra Trail Larre® 227 km eta +5.590 m-ko desnibel positiboa duen begizta bat da, Gasteizko Florida Parkeko kioskoan hasi eta bukatzen dena. Autohornikuntzan korritzen da, tracker batekin eta brevet batekin, bakarka edo erreleboka, 3 edo 4 laguneko taldeetan. I. edizioa 2027ko urriaren 29tik azaroaren 1era egingo da.',
    figsTitle: 'Ibilbidea zifretan',
    extraFigs: [['Altitude minimoa', '{min} m'], ['Altitude maximoa', '{max} m'], ['Modalitateak', 'Bakarka edo erreleboka (3 edo 4 laguneko taldeak)'], ['Data', '2027ko urriaren 29 – azaroaren 1'], ['Plazak', '300']],
    terrainTitle: 'Zer nolako lurra da',
    terrain: 'Komooten ibilbidearen plangintzaren arabera, 227 km-ren %{np} inguru zolatu gabeko pistetatik eta bideetatik doa, eta %{pv} asfaltotik edo zolatutako pistetatik. Datuak orientagarriak dira: lurraren benetako egoera urtaroaren eta baldintzen arabera alda daiteke.',
    nextTitle: 'Irteera baino lehen',
    next: ['I. edizioa 2027ko urriaren 29tik azaroaren 1era egingo da.', 'Aurre-izen-ematea 2026ko abenduaren 1etik dago irekita; izen-ematea, ordainketarekin, 2027ko urtarrilaren 2an irekiko da.', '300 plazak aurre-izen-emateen iritsiera-ordenaren arabera esleitzen dira; aurre-izen-emateak ez du plaza bermatzen.'],
    ctaPre: 'Aurre-izen-ematea',
    ctaRules: 'Araudia (PDF)',
    more: 'Ibilbidearen fitxa osoa'
  },
  route: {
    h2: 'Ibilbidea',
    lead: '227 km eta +5.590 m-ko begizta, Gasteizko La Florida parkeko kioskotik hasi eta bertan bukatzen dena.',
    figs: [
      ['Distantzia', '227 km'],
      ['Desnibel positiboa', '+5.590 m'],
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
    titleOpen: 'Aurre-izen-ematea irekita dago jada!',
    body: '300 plaza, iritsiera-hurrenkeraren arabera. Bi lerrotan konta iezaguzu nor zaren eta gorde zure tokia zerrendan.',
    countdownLabel: 'Irekitzeko:',
    cta: 'Aurre-izen-ematera joan',
    close: 'Itxi'
  },  /* Aviso de apertura de la inscripción con pago (2 ene 2027). Mismo diseño que el de preinscripción. */
  popupInscripcion: {
    eyebrow: 'Ultra Trail Larre® · I. edizioa',
    title: 'Gaur irekitzen da izen-ematea',
    titleOpen: 'Izen-ematea irekita dago jada!',
    body: '300 plaza, iritsiera-hurrenkeraren arabera. Aukeratu modalitatea, bakarka edo erreleboka, eta ziurtatu zure plaza.',
    countdownLabel: 'Irekitzeko:',
    cta: 'Izen-ematera joan',
    href: '/inscripcion/',
    close: 'Itxi'
  },

  pre: {
    h2: 'Aurre-izen-ematea',
    lead: '300 plaza, aurre-izen-emateak iritsi diren hurrenkeran esleituak.',
    points: [
      'Aurre-izen-ematea <strong>2026ko abenduaren 1etik</strong> dago irekita.',
      'Izen-emate kuota: <strong>185 €</strong> banakako modalitatean; <strong>135 €</strong> parte-hartzaile bakoitzeko erreleboetan (3 edo 4 laguneko taldeak), gehi kudeaketa-gastuak eta banakako istripu-asegurua, derrigorrezkoa.',
      'Azalpen pertsonal labur bat sartu behar da, derrigorrez: aurre-izen-ematea balioztatzeko balio du, ez iragazteko.',
      'Ez dago dortsalik erreserbatzerik, ezta motibazio-gutunik ere.',
      '<strong>Aurre-izen-emateak ez du plazarik bermatzen.</strong> Erreferentzia-kode bat jasoko duzu. Izen-ematea <strong>2027ko urtarrilaren 2an</strong> irekiko da, eta egun horretatik aurrera ordaindu ahal izango da: plaza ordaintzean berresten da.',
      'Une honetan ez dugu NANik eskatzen; plaza berretsi behar duzunean eskatuko dugu.'
    ],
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
      descripcionHint: 'Laburra eta derrigorrezkoa. Kontatu zeinen zaren eta zergatik egin nahi duzun. Aurre-izen-ematea balioztatzeko balio du; ez du iragazten.',
      observaciones: 'Oharrak',
      observacionesHint: 'Aukerakoa. Alergiak, zalantzak, jakinarazi nahi diguzun edozer.',
      whatsapp: 'Ultra Trail Larre®-ren abisuak WhatsAppez jaso nahi ditut, baita bere komunitaterako gonbidapena ere (aukerakoa).',
      merch: '%10eko deskontua nahi dut merchandising ofizialean (aukerakoa). Erabilera bakarreko kode pertsonal bat jasoko duzu posta elektronikoz; dortsalak jasotzean trukatzen da eta dortsalen banaketa amaitzean iraungitzen da.',
      telefono: 'Telefonoa',
      telefonoHint: 'Nazioarteko aurrizkiarekin, espainiarra ez bada (adibidez, +33 …). Proba antolatzeko soilik erabiliko dugu, inoiz ez merkataritza-helburuetarako.',
      consent: '<a href="{priv}">Pribatutasun-politika</a> irakurri dut, eta baimena ematen diot antolakuntzari nire datuak, telefonoa barne, proba antolatzeko soilik erabiltzeko, eta inoiz ez merkataritza-helburuetarako.',
      submit: 'Aurre-izen-ematea bidali',
      sending: 'Bidaltzen…',
      required: 'derrigorrezkoa',
      count: '{n} / {max}'
    },
    errors: {
      title: 'Berrikusi eremu hauek:',
      required: 'Eremu hau derrigorrezkoa da.',
      email: 'Idatzi baliozko posta elektroniko bat.',
      age: 'Adierazi 18 eta 99 urte arteko adin bat.',
      phone: 'Idatzi baliozko telefono-zenbaki bat.',
      min: 'Kontatu iezaguzu pixka bat gehiago (gutxienez {min} karaktere).',
      consent: 'Zure baimena behar dugu aurrera egiteko.',
      network: 'Ezin izan dugu inprimakia bidali. Egiaztatu konexioa eta saiatu berriro, edo idatzi iezaguzu {email} helbidera.',
      server: 'Gure aldean zerbait huts egin du. Ez da ezer galdu: saiatu berriro minutu batzuk barru edo idatzi iezaguzu {email} helbidera.',
      closed: 'Inprimakia ez dago erabilgarri une honetan. Idatzi iezaguzu ignacio@musubigara.org helbidera.',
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
      ['Erreleboka korritu daiteke?', 'Bai. Banakako modalitateaz gain, <strong>3 edo 4 laguneko talde batean</strong> erreleboka korri dezakezu. Talde bakoitza nahi duen moduan antolatzen da: tracker bakarra eramaten duzue, hurrengo korrikalariari pasatzen zaiona, eta derrigorrezko gauza bakarra kontrol guztietatik pasatzea da. Erreleboen kuota <strong>135 €</strong> da parte-hartzaile bakoitzeko, gehi kudeaketa-gastuak eta banakako istripu-asegurua, derrigorrezkoa.'],
      ['Zenbat lagunek osatzen dute errelebo-talde bat?', '<strong>3 edo 4 lagunek.</strong> 227 km-ak nahi duzuen moduan banatzen dituzue, beti tracker bakar batekin talde bakoitzeko.'],
      ['Non dira irteera eta helmuga?', 'Gasteizko La Florida parkeko kioskoan. Ibilbidea begizta bat da: toki berean hasi eta bukatzen duzu.'],
      ['Zenbat distantzia eta desnibel ditu?', '<strong>227 km</strong> eta <strong>+5.590 m</strong>-ko desnibel positiboa, autohornikuntzan.'],
      ['Noiz irekitzen da aurre-izen-ematea?', 'Bi fasetan: <strong>aurre-izen-ematea</strong> (ordaindu gabe) <strong>2026ko abenduaren 1etik</strong> dago irekita, eta <strong>izen-ematea</strong>, ordainketarekin, <strong>2027ko urtarrilaren 2an</strong> irekiko da.'],
      ['Nola esleitzen dira 300 plazak?', 'Aurre-izen-emateak iritsi diren hurrenkeran. Azalpen pertsonal laburra derrigorrezkoa da: aurre-izen-ematea balioztatzeko balio du, ez iragazteko. Ez dago dortsalik erreserbatzerik, ezta motibazio-gutunik ere.'],
      ['Aurre-izen-emateak plaza bermatzen al du?', 'Ez. Aurre-izena ematean erreferentzia-kode bat jasoko duzu posta elektronikoz. Izen-ematea <strong>2027ko urtarrilaren 2an</strong> irekiko da, egun horretatik aurrera ordaintzeko aukerarekin, eta plaza ordaintzean berresten da.'],
      ['Zer datu eskatzen dituzue?', 'Modalitatea (bakarka edo erreleboka) eta, erreleboetan, taldearen izena; izena, abizenak, adina, sexua, posta elektronikoa, telefonoa, beste proba batzuetako erreferentziak, mendi-federatua zaren, azalpen pertsonal labur bat eta, nahi baduzu, oharrak. Zure datuak proba antolatzeko soilik erabiltzen ditugu, inoiz ez merkataritza-helburuetarako. NANa plaza berresten duzunean eskatuko dugu.'],
      ['Nola funtzionatzen dute kontrol-guneek?', 'Sei kontrol-gune daude. Lau baieztatuta daude (Agurain, Santikurutze Kanpezu, Biasteri eta Urizaharra), eta beste biak zehazteke daude. Tracker batek jarraituko zaitu lasterketa osoan zehar, eta brevet-ak zure igarobidea jasoko du.'],
      ['Zein da denbora-muga?', '<strong>60 ordu</strong> irteeratik, urriaren 29an, ostiralarekin, 14:00etan: helmuga <strong>azaroaren 1ean, astelehenarekin, goizeko 1:00etan</strong> ixten da. Mozketa-kontrola 4 km/h-ko erreferentziazko batez bestekoaren arabera kalkulatzen da; 60 orduko denbora-mugak tartea uzten du batez besteko horren gainetik. <strong>Mozketa-kontrol bat dago Kabredon</strong> (106,6. km), larunbata, 30, 16:40 baino lehen pasatu behar dena; han dago zure <strong>bizi-poltsa</strong> ere, gehienez 40 litrokoa, irteeran ematen duzuna eta helmugan berreskuratzen duzuna.'],
      ['Zer gertatzen da proba uzten badut?', 'Antolakuntzak ibilbideko edo inguruko herrigune batean erretiratzen dena baino ez du jasotzen, inoiz ez mendian. Proba uzten baduzu, joan zure kabuz hurbileneko herrira eta jakinarazi. Lesio bat edo zure osotasunerako arriskua izanez gero, deitu 112ra (SOS Deiak).'],
      ['Zer da Zero Kodea?', 'Zurekin mendira sartzen dena, zurekin aterako da. <a href="{reglamento}">Araudiak</a> jasotzen du.'],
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
      consent: '<a href="{priv}">Pribatutasun-politika</a> irakurri dut, eta nire datuak proposamena kudeatzeko tratatzeko baimena ematen dut.',
      submit: 'Mezua bidali',
      sending: 'Bidaltzen…'
    },
    errors: {
      title: 'Berrikusi eremu hauek:',
      required: 'Eremu hau derrigorrezkoa da.',
      email: 'Idatzi baliozko posta elektroniko bat.',
      min: 'Kontatu iezaguzu pixka bat gehiago (gutxienez {min} karaktere).',
      consent: 'Zure baimena behar dugu aurrera egiteko.',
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
    mock: { alt: 'Animazioa: Ultra Trail Larre®-ren kanalak hiru abisu jasotzen ditu: izen-ematearen irekiera, ibilbidea eta materiala.', sub: 'Kanala', msgs: [['Berriak', 'Izen-ematea 2027ko urtarrilaren 2an irekiko da.'], ['Ibilbidea', '227 km eta +5.590 m. GPX tracka webgunean dago.'], ['Materiala', 'Nahitaezko materialaren zerrenda, araudiaren 5. artikuluan.']] }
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
      date: '2026ko azaroaren 3a',
      sections: [
        ['1. Identifikazio-datuak', ['Informazioaren Gizarteko Zerbitzuei eta Merkataritza Elektronikoari buruzko 34/2002 Legearen (LSSI-CE) 10. artikulua betez, jakinarazten da webgune hau honako honen titulartasunekoa dela:', '<strong>Titularra:</strong> Ignacio Sanz Arana, Ultra Trail Larre® markaren titularra (Musubigara®-k antolatua).<br><strong>IFZ:</strong> 72752567W<br><strong>Helbidea:</strong> Pintor Pablo Uranga 12, 01008, Gasteiz (Araba), Espainia.<br><strong>Posta elektronikoa:</strong> <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>']],
        ['2. Xedea eta erabilera-baldintzak', ['Webgune honek Ultra Trail Larre® lasterketa aurkezten du, eta aurre-izena emateko, ordainketarekin izena emateko eta antolakuntzarekin harremanetan jartzeko aukera ematen du. Webgunera sartzeak eta erabiltzeak erabiltzaile izaera ematen du, eta lege-ohar hau onartzea dakar. Erabiltzaileak eduki egokiak erabiltzeko konpromisoa hartzen du, legearen, mesfidantza ezaren eta ordena publikoaren arabera.']],
        ['3. Informazio-izaera', ['Argitaratutako informazioa (datak, ibilbidea, plazak, kontrol-guneak eta baldintzak) informatiboa da, eta aldaketen mende dago; hala badagokio, proba egiteko behar diren administrazio-baimenen mende ere. Aurre-izen-emateak ez du plazarik bermatzen, eta ez da probarako izen-ematea. Behin betiko baldintzak araudian eta izen-emate prozesuan jasoko dira.']],
        ['4. Jabetza intelektuala eta industriala', ['Webgune honetako testuak, diseinuak, irudiak, logotipoak, egitura eta gainerako edukiak, eta Ultra Trail Larre® marka, titularrarenak dira edo behar bezalako baimenarekin erabiltzen dira. Debekatuta dago horiek erreproduzitzea, banatzea, jendaurrean jakinaraztea edo eraldatzea berariazko idatzizko baimenik gabe.']],
        ['5. Erantzukizuna', ['Informazioa zehatza eta eguneratua izan dadin ahalegina egiten da, baina ez da bermatzen akatsik ez egotea ezta gunea etengabe erabilgarri egotea ere. Webguneak hirugarrenen guneetarako estekak izan ditzake (sare sozialak, WhatsApp, mapak); haien edukiaren gaineko kontrolik ez dago eta ez da erantzukizunik hartzen.']],
        ['6. Datuen babesa', ['Datu pertsonalen tratamendua <a href="{priv}">pribatutasun-politikak</a> arautzen du.']],
        ['7. Aplikatu beharreko legeria eta jurisdikzioa', ['Lege-ohar hau Espainiako legeriak arautzen du. Edozein eztabaidarako, aldeek Gasteizko epaitegi eta auzitegien mende jartzen dira, kontsumitzaileen eta erabiltzaileen araudiak beste foru nahitaezko bat ezartzen ez badu.']]
      ]
    },
    priv: {
      title: 'Pribatutasun-politika',
      metaDesc: 'ultratraillarre.org webgunearen pribatutasun-politika: zer datu tratatzen ditugun aurre-izena ematen edo gurekin harremanetan jartzen zarenean, zertarako eta noiz arte.',
      date: '2026ko abenduaren 22a',
      sections: [
        ['1. Tratamenduaren arduraduna', ['<strong>Titularra:</strong> Ignacio Sanz Arana, Ultra Trail Larre® markaren titularra (Musubigara®-k antolatua).<br><strong>IFZ:</strong> 72752567W<br><strong>Helbidea:</strong> Pintor Pablo Uranga 12, 01008, Gasteiz (Araba), Espainia.<br><strong>Posta elektronikoa:</strong> <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>']],
        ['2. Zer datu tratatzen ditugun eta zertarako', ['Zuk emandako datuak soilik tratatzen ditugu, bost bidetatik.', '<strong>2.1. Aurre-izen-emateko inprimakia.</strong> Modalitatea (bakarka edo erreleboka) eta, erreleboetan, taldearen izena; izena eta abizenak, adina, sexua, posta elektronikoa, telefonoa, beste proba batzuetako erreferentziak (aukerakoa), mendi-federatua zaren eta zein federaziotan, azalpen pertsonala, oharrak (aukerakoak), orriaren hizkuntza eta bidalketaren data eta ordua. Erreferentzia-kode bakarra ere sortzen dugu. Xedea zure aurre-izen-ematea kudeatzea da: balioztatzea, plazak iritsiera-hurrenkeran esleitzea, berrespena bidaltzea eta ordainketa-data posta elektronikoz jakinaraztea. Une honetan ez dugu NANik eskatzen; plaza berresten baduzu, orduan eskatuko dugu eta une horretan adieraziko dizugu. Telefonoa nahitaezkoa da, proba antolatzeko behar dugulako: zure aurre-izen-emateari buruz zurekin harremanetan jartzeko eta aldaketak edo premiazko abisuak jakinarazteko. Zure datuak antolaketa-helburu horietarako soilik erabiltzen ditugu, inoiz ez merkataritza-helburuetarako. WhatsAppeko aukerako laukia markatzen baduzu bakarrik erabiliko dugu zure telefonoa, horrez gain, probaren abisuak WhatsAppez bidaltzeko eta aplikazio horretako Ultra Trail Larre®-ren komunitatera gonbidatzeko. Lauki hori borondatezkoa da, ez du zure plazan eraginik, eta nahi duzunean ken dezakezu, komunitatetik irtenez edo guri idatziz. Merchandisingeko aukerako laukia markatzen baduzu, erabilera bakarreko deskontu-kode pertsonal bat sortzen dugu, eta zure aurre-izen-ematearekin batera gordetzen dugu, dortsalak jasotzean egiaztatu eta trukatutzat markatzeko.', '<strong>2.2. «Lagun gaitzazu» inprimakia.</strong> Enpresa edo erakundea, izena, kargua, posta elektronikoa, lankidetza mota eta mezua. Xedea zure proposamena kudeatzea eta erantzutea da.', '<strong>2.3. Posta elektronikoz edo WhatsAppez egindako harremana.</strong> Izena, posta-helbidea edo telefonoa eta zure mezuaren edukia, zure kontsulta kudeatzeko. <strong>WhatsApp kanala.</strong> Gure kanala jarraitzea erabakitzen baduzu, zure aplikaziotik egiten duzu: webgune honek ez du horregatik daturik jasotzen, eta WhatsAppen pribatutasun-politika aplikatzen da.', '<strong>2.4. Ordainketadun izen-emate inprimakia.</strong> Modalitatea eta, errelebotan, taldearen izena; aurre-izen-emate kodea (baduzu); izen-abizenak, NAN, AIZ edo pasaportea, jaiotze-data, sexua, bizilekuko herrialdea, posta elektronikoa, telefonoa, larrialdietarako harremanaren izena eta telefonoa, kluba (aukerakoa), adierazten duzun erantzukizun zibileko asegurua (mota, erakundea eta lizentzia- edo poliza-zenbakia), ezeztapen-asegurua gehitzen duzun, kamisetaren neurria eta ebakia, nola ezagutu gaituzun, irudirako baimena, posta bidezko berriak jasotzeko aukerako baimena, eta oharrak (aukerakoak); gainera, zenbatekoa, ordainketaren egoera, erabilitako ordainketa-bidea eta ordainketaren erreferentzia. Helburua zure izen-ematea eta proban parte hartzea kudeatzea da: kuota kobratzea, plaza berrestea, zure erantzukizun zibileko asegurua egiaztatzea, antolakuntzaren istripu-asegurua kontratatzea, Belsuerekin zure banakako istripu-asegurua eta, aukeratuz gero, ezeztapen-asegurua izapidetzea, dortsalak eta lasterketaren jarraipena prestatzea, behar izanez gero larrialdietarako harremanari abisatzea eta zerga- eta kontabilitate-betebeharrak betetzea. Zure datuak, telefonoa barne, antolaketa-helburu horietarako soilik erabiltzen ditugu, inoiz ez merkataritza-helburuetarako; hurrengo edizioetako berriak aukerako laukia markatzen baduzu bakarrik bidaliko dizkizugu, eta posta elektronikoz soilik. Ordainketa Stripek prozesatzen du bere orrian: webgune honek ez ditu zure txartelaren edo kontuaren datuak ikusten ezta gordetzen ere.', '<strong>2.5. Boluntariotza-inprimakia.</strong> Izena eta abizenak, NAN edo AIZ (edo pasaportea), jaiotze-data, mugikorra, posta elektronikoa, herria, kamisetaren neurria eta ebakera, mendiko esperientzia, aurreko lasterketak edo boluntariotzak, lehen sorospenetako edo erreskateko prestakuntza, ibilgailu propioa eta gidabaimena, erabilgarritasuna, gune edo postu hobetsia, hizkuntzak, larrialdietarako kontaktua eta, ematen badituzu, alergiak edo informazio mediko garrantzitsua, baita orriaren hizkuntza eta bidalketaren data ere. Xedea boluntariotza antolatzea da: postuak eta txandak esleitzea, zurekin harremanetan jartzea, boluntarioen asegurua kudeatzea eta proban zure segurtasuna zaintzea. Jaiotze-data 18 urteko gutxieneko adina egiaztatzeko erabiltzen da. Osasun-datuak borondatezkoak dira, eta zure berariazko baimenarekin soilik tratatzen ditugu (DBEO, 9.2.a art.), zure segurtasunerako. Datu horiek antolaketa-helburuetarako soilik erabiltzen ditugu, inoiz ez merkataritza-helburuetarako. Netlifyn eta boluntariotzarako soilik den Googleko kalkulu-orri batean gordetzen dira, aurre-izen-emateenetik bereizita, eta antolakuntzak bakarrik du sarbidea; NANa, jaiotze-data eta osasun-datuak ez dira posta elektronikoz bidaltzen.', 'Aurre-izena emateak ez du dortsalik erreserbatzen, ez zaitu probarako izena ematen eta ez zaitu inolako buletinetara harpidetzen. Ez dugu profilik egiten eta ez dugu erabaki automatizaturik hartzen.']],
        ['3. Oinarri juridikoa', ['Zure berariazko baimena (DBEOren 6.1.a artikulua), inprimaki bakoitza bidali aurretik laukitxoa markatuz edo guri idatziz ematen duzuna. Edonoiz atzera egin dezakezu, aurreko tratamenduaren zilegitasunari eragin gabe. Zure mezuak lankidetza bilatzen duenean, zure eskariz kontratu-aurreko neurriak ere aplikatzen ditugu (DBEOren 6.1.b artikulua). Ordainketadun izen-ematea gurekin egiten duzun izen-emate kontratua betetzean (DBEOren 6.1.b artikulua) eta lege-betebeharrak betetzean oinarritzen da, hala nola zerga- eta kontabilitate-arauak (DBEOren 6.1.c artikulua); larrialdietarako harremanaren datuak istripu baten kasuan zu babesteko baino ez dira erabiltzen (DBEOren 6.1.d artikulua).']],
        ['4. Hartzaileak eta nazioarteko transferentziak', ['Ez dizkiegu zure datuak hirugarrenei lagatzen, lege-betebeharrik ez bada eta aseguruei buruz behean adierazitakoa salbu. Gure izenean tratamenduaren arduradun gisa jarduten duten hornitzaileen laguntza dugu:', '<strong>Netlify, Inc.</strong> (Estatu Batuak): webgunearen ostatua, inprimakiak prozesatzen dituzten funtzioak eta bidalketen biltegiratzea.<br><strong>Stripe Payments Europe, Ltd.</strong> (Irlanda): izen-ematearen ordainketak prozesatzea. PayPal edo Bizum aukeratzen badituzu, PayPal (Europe) S.à r.l. et Cie, S.C.A. edo zure bankua ere tartean daude, beren politiken arabera.<br><strong>Resend, Inc.</strong> (Estatu Batuak): berrespen- eta jakinarazpen-mezuen bidalketa.<br><strong>Google Ireland Limited</strong>: zure mezuei erantzuteko erabiltzen dugun posta elektronikoko zerbitzua eta aurre-izen-emateen kopia gordetzeko erabiltzen dugun kalkulu-orria.<br><strong>Cloudflare, Inc.</strong> (Estatu Batuak): cookierik gabeko bisiten estatistikak.<br><strong>Meta Platforms Ireland Ltd.</strong>, zuk WhatsAppez idaztea, gure WhatsApp komunitatean sartzea edo Instagramera sartzea erabakitzen baduzu soilik, haien politikaren arabera.', 'Antolakuntzaren istripu-asegurua, zure banakako istripu-asegurua eta, aukeratuz gero, ezeztapen-asegurua kontratatzeko, izena emandako parte-hartzaile bakoitzaren ezinbesteko datuak jakinaraziko dizkiegu Belsueri eta aseguru-etxeari (izen-abizenak, nortasun-agiria eta jaiotze-data).', 'Ostatuak, posta-bidalketak eta bisiten estatistikek datuen nazioarteko transferentziak dakartza Estatu Batuetara, Europako Batzordearen kontratu-klausula tipoek edo EB-AEB Datuen Pribatutasun Esparruak babestuta, hornitzailearen arabera. Letra-tipoak, irudiak eta gainerako baliabideak gure domeinutik bertatik zerbitzatzen dira; hirugarren bati egiten zaion eskaera bakarra Cloudflareren estatistika-scriptarena da.']],
        ['5. Kontserbazio-epea', ['<strong>Aurre-izen-ematea:</strong> proba egin arte, 2027ko udazkenerako aurreikusia, eta ondoren blokeatuta, erantzukizun posibleen preskripzio-epeetan. Lehenago ezabatuko dira baimena kentzen baduzu edo ezabatzea eskatzen baduzu.', '<strong>Ordainketadun izen-ematea:</strong> proba egin eta haren gorabeherak kudeatu arte; ondoren blokeatuta, erantzukizun posibleen preskripzio-epeetan. Fakturazio- eta ordainketa-datuak zerga- eta merkataritza-arauek eskatzen dituzten epeetan gordetzen dira (sei urte arte).', '<strong>Boluntariotza:</strong> proba egin eta boluntarioen asegurua likidatu arte; osasun-datuak proba amaitzean ezabatzen dira. Ondoren blokeatuta, legezko preskripzio-epeetan.', '<strong>Lagundu eta harremana:</strong> zure proposamena edo kontsulta kudeatzen den bitartean, eta ondoren blokeatuta, legezko preskripzio-epeetan.']],
        ['6. Zure eskubideak', ['Sartzeko, zuzentzeko, ezabatzeko, aurka egiteko, tratamendua mugatzeko eta eramangarritasunerako eskubideak baliatu ditzakezu, eta baimena edonoiz kendu, <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidera idatziz, baliatu nahi duzun eskubidea eta, baduzu, zure erreferentzia-kodea adieraziz. Zure eskubideak bete ez direla uste baduzu, erreklamazioa aurkez dezakezu Datuak Babesteko Espainiako Agentzian (<a href="https://www.aepd.es/" rel="noopener">www.aepd.es</a>).']],
        ['7. Cookieak eta analitika', ['Webgune honek ez du cookie propiorik ez hirugarrenenik jartzen, eta ez du publizitate-tresnarik erabiltzen. Hizkuntza-lehentasuna orriaren helbidean bakarrik islatzen da (/, /eu/ eta /en/). Webgunera zenbat jende sartzen den eta nondik datorren jakiteko Cloudflare Web Analytics erabiltzen dugu: ez du cookierik erabiltzen, ez du ezer gordetzen zure gailuan eta ez du inor identifikatzen. Oinarri juridikoa: webguneak ondo funtzionatzen duen jakiteko dugun interes legitimoa. Etorkizunean salbuetsita ez dauden cookieak gehituz gero, politika hau eguneratuko da eta zure aurretiko baimena eskatuko da.']],
        ['8. Adin txikikoak', ['Aurre-izen-ematea eta probako parte-hartzea adinez nagusientzat dira. Ez ditugu jakinaren gainean adin txikikoen datuak tratatzen, haien legezko ordezkarien baimenik gabe.']],
        ['9. Segurtasuna eta aldaketak', ['Zure datuak babesteko neurri tekniko eta antolatzaile arrazoizkoak aplikatzen ditugu: konexio zifratua, gakoak iturburu-kodetik kanpo eta bidalketetarako sarbide murriztua. Politika hau eguneratu dezakegu lege- edo webgune-aldaketetara egokitzeko; indarrean dagoena hemen argitaratua dagoena da beti.']]
      ]
    },
    reg: {
      title: 'Araudia',
      metaDesc: 'Ultra Trail Larre®-ren araudi ofiziala, I. Edizioa: parte-hartzea, autohornikuntza, derrigorrezko materiala, kontrolak, denbora-muga, asegurua, erantzukizuna eta Zero Kodea.',
      date: '2026ko abenduaren 22a',
      sections: [
        ['1. Xedea eta aplikazio-eremua', ['Araudi honek Ultra Trail Larre®-n, I. Edizioan (2027ko urriaren 29tik azaroaren 1era), parte hartzea arautzen du, eta antolakuntza eta izena eman duen pertsona oro lotzen ditu. Aurre-izen-ematea ez dakar araudi hau onartzea: onarpen berariazkoa izen-ematea osatzean gertatzen da, ordainketarekin, 2027ko urtarrilaren 2an irekiko den fasean. Araudi honek lehentasuna du webgunean, sare sozialetan edo antolakuntzaren jakinarazpen informaletan argitaratutako aurreko edozein informazioren aurretik.']],
        ['2. Antolakuntza', ['Ultra Trail Larre® Ignacio Sanz Aranak antolatzen du (IFZ 72752567W), Pintor Pablo Uranga 12, 01008, Gasteiz (Araba), Espainia helbidean, Musubigara® markaren pean. Araudi honetan «antolakuntzari» egiten zaion erreferentzia oro Ignacio Sanz Aranari egina dela ulertu behar da. Antolakuntzaren harremanetarako helbidea <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> da.']],
        ['3. Edizioa, data, lekua eta modalitateak', ['I. Edizioa 2027ko urriaren 29tik azaroaren 1era ospatuko da, irteera eta helmuga Gasteizko Florida Parkeko kioskoan izanik. Irteera 2027ko urriaren 29an, ostiralarekin, 14:00etan emango da, eta helmuga 2027ko azaroaren 1ean, astelehenarekin, goizeko 1:00etan itxiko da (tokiko ordua), 9. artikuluaren arabera.', 'Bi modalitatetan parte hartu daiteke: <strong>bakarka</strong>, ibilbide osoa bakarrik korrituz, edo <strong>erreleboka</strong>, 3 edo 4 laguneko taldeetan, ibilbidea nahi duten moduan banatuz, dortsal bakar batekin eta talde bakoitzeko tracker bakar batekin, korrikalari batetik hurrengora pasatzen dena. Bi modalitateetan derrigorrezkoa da ibilbide ofizialaren kontrol guztietatik pasatzea, haren norabidean eta hurrenkeran.']],
        ['4. Ibilbidea eta kontrolguneak', ['Ibilbidea 227 km-ko eta +5.590 m-ko desnibel positiboko begizta bat da, antolakuntzak argitaratutako track ofizialaren arabera (GPX webgunean eskuragarri). Gertatutako arrazoiengatik ibilbidean gerta daitekeen aldaketa oro (obrak, klima, administrazio-baimena, segurtasuna) antolakuntzak jakinaraziko du, eta ez du erreklamaziorako ez itzulketarako eskubiderik emango probaren izaera funtsean aldatzen ez badu.', 'Sei kontrolgune daude, korrikalari edo talde bakoitzaren tracker eta brevet bidez egiaztatuak. Korrikalaria kontrol guztietatik pasatzearen arduradun da; ez egiteak diskalifikazioa ekar dezake, 9. artikuluaren arabera.']],
        ['5. Autohornikuntza eta derrigorrezko materiala', ['Ultra Trail Larre® autohornikuntzako proba da: antolakuntzak ez du hornitegirik ez kanpoko laguntzarik eskaintzen ibilbidean, kontrolguneak, tracker bidezko jarraipena eta 5.7 ataleko bizi-poltsa izan ezik. Ibilbidea ez dago seinaleztatuta: nabigazioa probaren parte da, eta track ofizialarekin (GPX) egiten da. Korrikalari bakoitzak erabakitzen du eta berekin darama proba egiteko behar duena —elikagaiak, ura, arropa, argiztapena eta nabigazio- eta segurtasun-materiala—, eta erabaki horren arduradun bakarra da.', '<strong>5.1. Betebehar orokorra.</strong> Korrikalari bakoitzak 5.2 atalean zerrendatutako derrigorrezko materiala eraman behar du berekin, irteeratik helmugaraino eta ibilbide osoan, egoera onean eta bere neurrira egokitua. Errelebo-modalitatean betebeharra banakakoa da: taldekide bakoitzak derrigorrezko material osoa darama korrika egiten duen tarte osoan. Derrigorrezko materiala segurtasun-gutxienekoa da; hori betetzeak ez dio korrikalariari salbuesten bere ekipamendua iragarpen meteorologikora eta bere erritmora egokitzea. «Gomendioa» gisa ageri diren zifrek orientatu egiten dute, baina ez dira eskatzekoak.', '<strong>5.2. Derrigorrezko materialaren zerrenda.</strong>', '<strong>a) Lasterketa-motxila edo -txalekoa</strong>, derrigorrezko material guztia proba osoan garraiatzeko adinako edukierarekin. Ibilbide osoan bera izan behar du, eta ezin da lasterketan ordeztu; erreleboetan, taldekide bakoitzak berea erabiltzen du bere tartean.', '<strong>b) Telefono mugikorra (smartphonea)</strong>, linea aktiboarekin eta Espainian ahots- eta datu-estaldurarekin —atzerriko linea erabiltzen duenak ibiltaritza aktibatuta eraman behar du—, antolakuntzak adierazten duen jarraipen-aplikazioa instalatuta, antolakuntzaren segurtasun-zenbakiak agendan gordeta eta proba osoan piztuta. Debekatuta dago hegaldi-modua. Gomendioa: kanpoko bateria, bere kablearekin.', '<strong>c) Edalontzi pertsonala</strong>, gutxienez 15 cl-ko (150 ml) edukierakoa. Tapoia edo balbula duten bidoiak eta soft flask-ak ez dira edalontzitzat onartzen.', '<strong>d) Ur-erreserba:</strong> gutxienez 1,5 litro ur eramateko edukiera duten ontziak. Antolakuntzak eskatutako gutxienekoa 2 litrora igo dezake, irteera baino lehen jakinaraziz, iragarpen meteorologikoaren arabera.', '<strong>e) Bi kopeta-lanterna</strong> ondo dabiltzanak, bakoitza bere ordezko pila edo baterien jokoarekin. Gomendioa: lanterna nagusiak gutxienez 200 lumen izatea.', '<strong>f) Biziraupen-manta</strong>, gutxienez 1,40 × 2,00 m-koa.', '<strong>g) Txistua.</strong>', '<strong>h) Benda elastiko autoitsaskorra</strong>, gutxienez 100 × 6 cm-koa, bendaje edo strapping bat egiteko modukoa.', '<strong>i) Elikagai-erreserba.</strong> Gomendioa: 800 kcal (adibidez, 2 gel eta 65 g-ko 2 barra energetiko).', '<strong>j) Txamarra iragazgaitz eta transpiragarria</strong>, kaputxa integratuarekin, mintz iragazgaitz eta transpiragarriz egina eta josturak termozigilatuta dituena. Haize-babesek edo tratamendu hidrofugo hutsa duten jantziek ez dute baldintza hau betetzen. Gomendioa: 10.000 eta 20.000 mm arteko ur-zutabea (Schmerber metodoa, ISO 811 araua) eta 13 m²·Pa/W-tik beherako RET lurrunketa-erresistentzia (ISO 11092 araua).', '<strong>k) Hanka luzeko lasterketa-galtza edo -malla</strong>, hanka osoa estaltzen duena, edo hanka erabat estaltzen duten mallen eta hankazalen edo galtzerdien konbinazioa.', '<strong>l) Txapela, bandana edo tubularra (buff-a)</strong>, burua estaltzeko.', '<strong>m) Mahuka luzeko bigarren geruza termikoa</strong>, kotoirik gabea, M neurrian gutxienez 180 g-koa; edo, horren ordez, M neurrian gutxienez 110 g-ko mahuka luzeko kamiseta termikoa eta tratamendu hidrofugo iraunkorra (DWR) duen haize-babeseko txamarra.', '<strong>n) Txanoa</strong> edo, horren ordez, l) ataleko tubularraz gain beste tubular funtzioaniztun bat.', '<strong>o) Eskularru bero eta iragazgaitzak.</strong>', '<strong>p) Hanka luzeko gaingaltza iragazgaitz eta transpiragarria</strong>, josturak termozigilatuta dituena.', '<strong>q) Nortasun-agiria</strong>, jatorrizkoa eta indarrean dagoena (NAN, AIZ, pasaportea edo korrikalariaren herrialdeko nortasun-agiri nazionala).', '<strong>r) Probaren track ofiziala (GPX)</strong>, telefono mugikorrean edo GPS gailu batean kargatuta eta datu-konexiorik gabe erabiltzeko moduan, estaldurarik gabe nabigazioak funtziona dezan. Gomendioa: telefonoaz bestelako GPS gailua (erlojua edo eskuko nabigatzailea), track-a kargatuta eta proba osorako autonomia edo karga nahikoarekin.', '<strong>s) Eskudirua:</strong> gutxienez 100 €.', '<strong>t) Mendiko labana.</strong>', '<strong>5.3. Materialaren berrikuspena.</strong> Antolakuntzak derrigorrezko materiala egiaztatuko du dortsala jasotzean, irteera hartzeko aurretiazko baldintza gisa, eta berrikusi ahal izango du, osorik edo laginketaz, edozein kontrolgunetan edo ibilbideko edozein puntutan. Korrikalariak eskatzen zaion materiala erakutsi behar du. Aurretiazko berrikuspenean derrigorrezko material osoa aurkezten ez duenak ezin izango du irteera hartu, osatu arte.', '<strong>5.4. Ez-betetzea.</strong> Proban zehar derrigorrezko materialeko edozein elementu falta izatea denbora-zigorrarekin zehatzen da. 9. artikuluaren arabera diskalifikazioarekin zehatzen dira: telefono mugikorra, kopeta-lanternak, biziraupen-manta, txamarra iragazgaitza edo ur-erreserba falta izatea; behin eta berriz ez betetzea; eta materialaren berrikuspenari uko egitea.', '<strong>5.5. Eguraldira egokitzea.</strong> Antolakuntzak, iragarpen meteorologikoaren arabera, derrigorrezko materiala zabaldu edo haren gutxienekoak igo ditzake, izena emandako parte-hartzaileei idatziz jakinaraziz irteera baino lehen. Artikulu honetako zerrenda da, edonola ere, indarrean dagoen gutxienekoa.', '<strong>5.6. Kanpoko laguntza jasotzeko gaitutako puntuak.</strong> Kanpoko laguntza —antolakuntzakoa ez den edozein pertsonak korrikalariari ematen diona— antolakuntzak gaitutako puntuetan soilik onartzen da: Urizaharra, Biasteri, Santikurutze Kanpezu eta Aguraingo kontrolguneetan. Puntu horietatik kanpo ezin da kanpoko laguntzarik eman ez jaso; jasotzea diskalifikazio-arrazoia da, 9. artikuluaren arabera. Ez da kanpoko laguntzatzat hartzen larrialdi-egoeran dagoen edo osasuna edo segurtasuna arriskuan duen pertsona bati laguntzea, ibilbideko edozein puntutan. Errelebo-modalitatean, taldekide batek hurrengoari trackerra ematea ere ez da kanpoko laguntza, eta edozein puntutan egin daiteke; gaitutako puntuetatik kanpo, emate horrek ez du baimentzen korrikalariari janaririk, edaririk, materialik edo bestelako laguntzarik ematea. Zehazteko dauden bi kontrolguneak jakinaraztean, laguntza onartzen den adieraziko da. Antolakuntzak puntu horiek aldatzeko aukera gordetzen du, arrazoi justifikatuengatik —segurtasuna, klima, obrak, administrazio-baimena edo ezinbestekoa—, eta izena eman dutenei ahalik eta lasterren jakinaraziko die. Indarrean dauden puntuak hemen argitaratzen dira: <a href="https://ultratraillarre.org/asistencia-externa/">ultratraillarre.org/asistencia-externa/</a> (gaztelaniaz).', '<strong>5.7. Bizi-poltsa.</strong> Bizi-poltsa Kabredon, 106,6. km-an. Parte-hartzaile bakoitzak gehienez 40 litroko poltsa bat eman ahal izango du irteeran, bere dortsalarekin identifikatuta, eta antolakuntzak puntu horretara eramango du. Parte-hartzaileak behar ez duen materiala utz dezake bertan; antolakuntzak helmugan itzuliko dio. Poltsa Kabredon egongo da lehen parte-hartzailea iristen denetik mozketa-kontrolaren ordu-mugara arte (9. artikulua). Erreleboetan, talde bakoitzak poltsa bakarra ematen du. Bizi-poltsa erabiltzea ez da kanpoko laguntzatzat hartzen.']],
        ['6. Onarpen-baldintzak eta parte hartzeko gaitasuna', ['Parte hartzeko beharrezkoa da: (a) proba egunean 18 urte beteta izatea; (b) mendi-lasterketa luzeetan gaitasun fisiko eta aurretiko esperientzia nahikoa izatea —Ultra Trail Larre® ez da hastapenerako proba—; (c) araudi hau eta Zero Kodea (13. artikulua) berariaz onartzea izen-ematea osatzean; eta (d) parte-hartzea eragotzi edo ez gomendatzen duen inolako gaixotasunik ez izatearen adierazpena egitea, norberaren erantzukizunpean, eta 11. artikuluko aseguru-betebeharrak betetzea.', 'Antolakuntzak izen-emate bat ukatu edo baliogabetu ahal izango du baldintza horiek betetzen ez direla egiaztatzen badu. Ez-betetzea parte-hartzaileari egotzi badakioke —adibidez, datu faltsuak eman izana—, baliogabetzeak ez du itzulketa-eskubiderik ematen.']],
        ['7. Aurre-izen-ematea eta izen-ematea', ['Prozesua bi fasetan dago. <strong>Aurre-izen-ematea</strong>, ordainketarik gabe, 2026ko abenduaren 1etik (14:00etatik) dago irekita, eta azalpen pertsonal labur bat dakar, derrigorrezkoa; balioztatu egiten da, baina ez du iragazten. Ez dago dortsal-erreserbarik ez motibazio-gutunik. Aurre-izen-emateak ez du plazarik bermatzen: 300 plazak aurre-izen-emateen iritsiera-hurrenkeraren arabera esleitzen dira. <strong>Izen-ematea</strong>, ordainketarekin, 2027ko urtarrilaren 2an irekiko da; plaza ordaintzean berresten da.', 'Izen-emate kuota 185 € da banakako modalitatean eta 135 € parte-hartzaile bakoitzeko erreleboetan (3 edo 4 laguneko taldeak), BEZa barne. Kuotari kudeaketa-gastuak gehitzen zaizkio: guztizko prezioa, BEZa barne, <strong>188,70 €</strong> da banakako modalitatean eta <strong>137,70 €</strong> parte-hartzaile bakoitzeko erreleboetan, aseguruak kontuan hartu gabe. Prezio horri banakako istripu-asegurua gehitzen zaio, parte-hartzaile guztientzat derrigorrezkoa (11. artikulua), eta, parte-hartzaileak hala aukeratuz gero, ezeztapen-asegurua (17.4 atala). Izen-emate formularioak aseguru bakoitzaren prezioa erakusten du ordaindu aurretik; banakako istripu-aseguruak oraindik preziorik ez badu, formularioak horren berri ematen du eta aseguru hori aparte ordaintzen da. Aseguruei dagokienez, <strong>kuotak antolakuntzak kontratatzen duen istripu-asegurua baino ez du barne hartzen</strong>. NANa edo identifikazio-agiri bat plaza berrestean eskatuko da.']],
        ['8. Erreleboko taldeak', ['Erreleboko talde bakoitzeko kide bakoitzak banan-banan eman behar du izena, eta 6. artikuluko baldintzak ere banan-banan bete behar ditu. Taldeak askatasunez antolatzen du ibilbidearen banaketa, dortsal bakar batekin eta korrikalari batetik hurrengora ematen den tracker bakar batekin; derrigorrezko bakarra da, taldean, kontrol guztietatik pasatzea.', 'Taldearen izen-ematea kudeatzen duen pertsonak antolakuntzarekiko solaskide gisa jarduten du. Kide bakoitza banan-banan erantzule da araudi hau betetzeaz; kide baten ez-betetze larriak taldearen sailkapenari edo diskalifikazioari eragin diezaioke, 9. artikuluaren arabera.']],
        ['9. Denbora-muga, mozketa-kontrola eta diskalifikazioa', ['<strong>9.1. Denbora-muga.</strong> Proba osatzeko gehieneko denbora <strong>60 ordu</strong>koa da, irteeratik kontatuta (2027ko urriaren 29a, ostirala, 14:00, Florida Parkea, Gasteiz): helmuga <strong>2027ko azaroaren 1ean, astelehenarekin, goizeko 1:00etan</strong> ixten da (tokiko ordua). Mozketa-kontrola 4 km/h-ko erreferentziazko batez besteko abiaduraren arabera kalkulatzen da; 60 orduko denbora-mugak tartea uzten du batez besteko horren gainetik. Igandeko, urriaren 31ko, goizaldean neguko ordutegira aldatzen da ordua; denbora guztiak irteeratik igarotako orduetan zenbatzen dira, eta antolakuntzak mozketa bakoitzaren ordu ofiziala argitaratuko du.', 'Denbora-muga gaindituta helmugara iristen dena sailkapenetik kanpo geratzen da.', '<strong>9.2. Mozketa-kontrola.</strong> Mozketa-kontrola Kabredon, 106,6. km-an. Igarotzeko ordu-muga: <strong>2027ko urriaren 30a, larunbata, 16:40</strong> (irteeratik 26 h 40 min), irteeratik 4 km/h-ko batez bestekoaren baliokidea. Ordutegi horretatik kanpo kontrolera iristen den parte-hartzailea lasterketatik kanpo geratzen da, jarraipen-gailua itzultzen du eta antolakuntzak puntu horretatik eramango du. Erreleboetan, mozketa taldeari aplikatzen zaio.', 'Diskalifikazio-arrazoiak dira, besteak beste: kontrolgune batetik ez pasatzea; autohornikuntza-araubideak baimentzen ez duen kanpoko laguntza jasotzea; derrigorrezko materiala ez eramatea 5.4 artikuluko diskalifikazio-kasuetan; Zero Kodea edo araudi honetako jokabide-arauak larriki ez betetzea; eta izen-emateko edo kontroletatik pasatzeko datuak faltsutzea. Erabakia antolakuntzari dagokio, 18. artikuluko prozeduraren arabera.']],
        ['10. Erretiratzea eta proba uztea', ['Antolakuntzak ibilbidean edo haren inguruan dauden herriguneetatik soilik eramango ditu erretiratutako parte-hartzaileak (kontrolguneak, laguntza-guneak eta track-ak zeharkatzen dituen herriak). Inola ere ez da inor jasoko mendiko lurretan, ezta herrigunetik kanpoko tarteko puntuetan ere. Proba uztea erabakitzen duen parte-hartzaileak bere kabuz joan beharko du, track-etik edo bide seguruenetik, hurbilen dagoen herrira, eta antolakuntzari erretiroaren berri eman, bilaketa alferrikakorik ez abiarazteko.', 'Horrek ez die larrialdiei eragiten: lesio bat edo osotasun fisikorako arriskua izanez gero, parte-hartzaileak 112ra (SOS Deiak) deitu eta antolakuntzari jakinarazi beharko dio; ebakuazio sanitarioa larrialdi-zerbitzuei dagokie. Antolakuntzak ez du erreskate-zerbitzurik eskaintzen. Larrialdi-araudiak bestelakorik ezartzen ez badu, ebakuazio baten kostua parte-hartzaileari berari dagokio.']],
        ['11. Parte-hartzaileen osasuna eta aseguruak', ['<strong>Banakako istripu-asegurua, derrigorrezkoa.</strong> Parte-hartzaile orok Belsueren banakako istripu-asegurua kontratatu behar du izena ematean, <strong>federazio-lizentzia edo poliza pribatua izan arren</strong>. Ez dago kuotaren barruan, eta Belsueren baldintzek arautzen dute. Izena ematean oraindik preziorik ez badu, antolakuntzak posta elektronikoz jakinaraziko du, eta parte-hartzaileak aparte ordainduko du, <strong>2027ko urriaren 15era</strong> arte, egun hori barne.', '<strong>Erantzukizun zibileko asegurua, derrigorrezkoa.</strong> Horrez gain, parte-hartzaile bakoitzak erantzukizun zibileko asegurua izan behar du indarrean proba osoan, 2027ko urriaren 29tik azaroaren 1era, eta aseguru horrek berariaz estali behar du distantzia luzeko mendi-lasterketen lehiaketetan parte hartzea, baita gauez eta autohornikuntzan ere. Bi aukera hauetako edozein onartzen da: (a) 2027ko mendi-federazioko lizentzia, lehiaketak estaltzen dituen modalitatean —oinarrizko lizentzia askok aisialdiko jarduera baino ez dute estaltzen—; edo (b) estaldura baliokidea duen poliza pribatua.', '<strong>Erantzukizun zibila egiaztatzea, hiru urratsetan.</strong> (1) Izena ematean, parte-hartzaileak zein aseguru duen adierazten du: federazioa eta lizentzia-zenbakia, edo aseguru-etxea eta poliza-zenbakia. (2) <strong>2027ko urriaren 15era</strong> arte, egun hori barne, federazioko txartela edo aseguru-etxearen ziurtagiria bidaltzen du, antolakuntzak posta elektronikoz adierazten dion bidetik. (3) Dortsala jasotzean, antolakuntzak nortasun-agiriarekin egiaztatzen du.', '<strong>Bi aseguruak gabe ez dago dortsalik.</strong> Banakako istripu-asegurua ordaindu ez duenak, edo erantzukizun zibileko asegurua epean eta behar bezala egiaztatzen ez duenak, ez du dortsalik jasoko eta ezingo du irteera hartu. Parte-hartzaileari egotzi dakiokeen ez-betetzea denez, ez du itzulketarako eskubiderik ematen (6. artikulua).', 'Espainiatik kanpo bizi diren parte-hartzaileek beren herrialdeko lizentzia batekin edo Espainia eta trail-lehiaketak berariaz estaltzen dituen poliza batekin egiaztatu behar dute erantzukizun zibila; Europako Osasun Txartelak ez ditu aseguru horiek ordezten. Erreleboetan, taldekide bakoitzak bere aseguruak kontratatu eta egiaztatzen ditu (8. artikulua).', 'Aseguruei dagokienez, <strong>kuotak antolakuntzak kontratatzen duen istripu-asegurua baino ez du barne hartzen</strong>, parte-hartzaileentzat eta probak irauten duen bitartean. Osagarria da, eta ez ditu ordezten aurreko bi aseguru derrigorrezkoak. Antolakuntzak ez du bere gain hartzen parte-hartzailearen aseguruen faltaren, nahikotasunik ezaren edo iraungitzearen ondoriozko erantzukizunik. Gainera, probaren ahaleginera egokitutako aurretiko osasun-azterketa gomendatzen da.']],
        ['12. Arriskuen onartzea eta antolakuntzaren erantzukizuna', ['Ultra Trail Larre®-n parte hartzeak mendi-lasterketa luze eta autohornikuntzako proba bati berezkoak zaizkion arriskuak onartzea dakar: besteak beste, lurra, desnibela, klima, fauna, nekea, deshidratazioa, hipotermia edo bero-kolpea, nabigazioa eta kontrolen arteko kanpo-laguntzarik eza. Parte-hartzaileak arrisku horiek askatasunez, informatuta eta borondatez onartzen ditu izena ematean, eta onartzen du antolakuntzak ezin dituela ezabatu.', 'Parte-hartzea borondatezkoa da eta korrikalari bakoitzaren erantzukizun hutsean egiten da; korrikalariak adierazten du badakiela probaren izaera zein den (autohornikuntza, seinaleztapenik gabe, mendi-lurretan, egunez eta gauez) eta zer arrisku dakartzan. 11. artikuluko istripu- eta erantzukizun zibileko derrigorrezko aseguruekin, eta, hala badagokio, antolakuntzak kontratatutako estaldura osagarriarekin, parte-hartzaileak onartzen du bere parte-hartzetik eratorritako norberaren eta hirugarrenen kalteak poliza horiek estaltzen dituztela, eta antolakuntza, Musubigara®, haren laguntzaileak, babesleak eta boluntarioak erantzukizun orotik salbuesten ditu, indarreko legeriak ahalbidetzen duen neurrian.', 'Salbuespen horrek ez ditu hartzen antolakuntzari egotz dakiokeen ez-betetze batetik zuzenean eratorritako kalteak —antolakuntzaren mende soilik dagoen kontrol-sistemaren hutsa, berari dagozkion segurtasun-neurriak ez betetzea—, horiengatik antolakuntzak legeria aplikagarriaren arabera erantzuten baitu, eta ez du bazter uzten bere doluzko edo erru larriko erantzukizuna, Kode Zibilaren 1.102 artikuluaren arabera.', 'Antolakuntzak ez du erantzukizunik hartzen honako hauen ondoriozko kalteengatik: artikulu honen arabera onartutako kiroleko berezko arriskuak; ezinbesteko edo zorizko kausak; parte-hartzaileak araudi hau, antolakuntzaren jarraibideak edo segurtasun-arauak ez betetzea; parte-hartzaileak berak probaren garaian hartutako erabakiak —nekearen edo lesioaren aurrean jarraitzea, materiala edo erritmoa aukeratzea, nabigazioa—; edo antolakuntzatik kanpoko hirugarrenen jarduera. Inolaz ere ez du erantzukizunik hartzen zeharkako kalte, irabazi-galera edo kalte moralengatik.', 'Hala ere, antolakuntzaren erantzukizunen bat aitortuko balitz parte-hartzaile baten aurrean probarekin lotutako gertakariengatik, erantzukizun hori mugatuta geratzen da, kontsumitzaileen araudi aplikagarriak baimentzen duen neurrian, eragindako parte-hartzaileak ordaindutako izen-emate kuotaren zenbatekora.']],
        ['13. Zero Kodea', ['Korrikalariarekin mendira sartzen dena, berarekin ateratzen da. Debekatuta dago ibilbidean edozein hondakin uztea. Antolakuntzak edo kontrolgune batek egiaztatutako ez-betetzea denbora-zehapen batekin zehatzen da, edo, ez-betetze larri edo errepikatua izanez gero, diskalifikazioarekin.']],
        ['14. Kirol-jokabidea eta dopina', ['Edonoiz exigitzen da joko garbia, gainerako parte-hartzaileekiko, ibilbidean aurkitzen diren pertsona eta abelburuekiko errespetua, eta proba gertatzen den ingurune naturalarekiko errespetua. Debekatuta dago autohornikuntza-araubideak baimentzen ez duen kanpoko laguntza jasotzea eta kirolari aplikagarri zaion dopin-araudiak debekatutako substantzia edo metodoak erabiltzea. Antolakuntzak organismo eskudun batek ezarritako dopin-zehapen indarrean duen edozein parte-hartzaile baztertu edo diskalifikatu ahal izango du.']],
        ['15. Irudi-eskubideak', ['Proba leku irekietan egiten da, eta antolakuntzak, haren laguntzaileek eta komunikabideek argazkiak eta bideoak hartzen dituzte irteeran, helmugan, kontrolguneetan eta ibilbidean.', 'Izena ematean, parte-hartzaileak berariaz eta doan baimena ematen dio antolakuntzari proban zehar bere irudia eta ahotsa jasotzeko eta Ultra Trail Larre®-ren eta Musubigara®-ren informazio-, promozio- eta komunikazio-helburuetarako erabiltzeko, webgunean, sare sozialetan eta zabalkunde-materialetan, edizio honetan eta hurrengoetan. Baimen hori izena emateko baldintza da, eta lauki propio bat markatuz ematen da.', '1/1982 Lege Organikoak aukera ematen du baimena edozein unetan kentzeko, <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidera idatziz. Une horretatik aurrera, antolakuntzak ez du pertsona horren banakako irudirik erabiliko argitalpen berrietan, eta arrazoizko epean kenduko ditu bere kanaletatik. Ezin ditu kendu hirugarrenek dagoeneko zabaldu dituztenak, ezta bermatu ere talde-irudietan agertuko ez denik.']],
        ['16. Proba aldatzea, atzeratzea eta bertan behera uztea', ['<strong>16.1. Aldaketak.</strong> Antolakuntzak ibilbidea, formatua edo datak alda ditzake segurtasun-, klima-, administrazio-baimen- edo ezinbesteko arrazoiengatik, izena eman duten parte-hartzaileei jakinaraziz.', '<strong>16.2. Antolakuntzak bertan behera uztea.</strong> Antolakuntzak proba 2027ko maiatzaren 1a baino lehen bertan behera uzten badu, izena eman duen parte-hartzaile bakoitzari ordaindutako zenbateko osoa itzuliko dio, kudeaketa-gastuak barne. Egun horretatik aurrera bertan behera uzten badu, izena eman duen parte-hartzaile bakoitzak zenbateko bereko bono bat jasoko du hurrengo ediziorako.', '<strong>16.3. Atzeratzea.</strong> Proba atzeratzen bada, izen-emateak balio izango du data berrirako. Data horretan parte hartu ezin duenari 16.2 atala aplikatuko zaio, atzerapena jakinarazten den dataren arabera.', 'Artikulu honek ez ditu murrizten kontsumitzaileen araudiak parte-hartzaileei aitortzen dizkien eskubideak.']],
        ['17. Bajak, itzulketak eta dortsalaren lagapena', ['<strong>17.1. Arau orokorra.</strong> Parte-hartzaileak baja hartzen badu, kuota ez da itzultzen, 17.2 ataleko arrazoi medikoengatik izan ezik. Antolakuntzak proba bertan behera uztea 16. artikuluak arautzen du.', '<strong>17.2. Arrazoi medikoak.</strong> Arrazoi hauek soilik ematen dute itzulketarako eskubidea, izena eman ondoren sortu edo larriagotu badira eta probaren egunean parte hartzea eragozten badute: (a) hezur-haustura, edo muskulu-, tendoi- edo lotailu-haustura; (b) ebakuntza kirurgikoa edo ospitaleratzea; (c) izena eman ondoren diagnostikatutako gaixotasun larria; eta (d) haurdunaldia. Zerrenda itxia da: beste gaitz batzuek, prestaketa faltak eta lan-arrazoiek edo arrazoi pertsonalek ez dute itzulketarako eskubiderik ematen.', '(a), (b) eta (c) kasuetan <strong>kuotaren % 50</strong> itzultzen da, <strong>2027ko urriaren 15era</strong> arte eskatuz gero, egun hori barne. (d) kasuan <strong>kuotaren % 100</strong> itzultzen da, irteera baino lehen eskatuz gero. Atal honetako kasu bakar batean ere ez dira kudeaketa-gastuak itzultzen.', 'Eskaera <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidera bidaltzen da, osasun-arloko profesional elkargokide batek sinatutako egiaztagiri batekin. Egiaztagiriak haren elkargokide-zenbakia, data, atal honetako zein letrari dagokion eta pertsonak ezin duela parte hartu adierazi behar ditu. Ez da txostenik ez bestelako xehetasun klinikorik bidali behar. Egiaztagiria eskaera ebazteko soilik erabiltzen da, bidaltzen duenaren berariazko baimenarekin.', '<strong>17.3. Dortsalaren lagapena.</strong> 2027ko irailaren 30era arte, parte-hartzaileak bere izen-ematea beste pertsona bati laga diezaioke, modalitate berean. Antolakuntzak ez dio kuota itzultzen lagatzen duenari. Pertsona berriak 20 € ordaintzen ditu aldaketagatik, gehi kudeaketa-gastuak eta banakako istripu-asegurua, derrigorrezkoa.', 'Lagapena <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidera idatziz eskatzen da, eta antolakuntzak idatziz berresten duenean soilik balio du. Pertsona berriak 6. artikuluko baldintzak bete, araudi hau onartu eta 11. artikuluko aseguru-betebeharrak bete behar ditu. Debekatuta dago izen-emate bat prozedura honetatik kanpo lagatzea edo saltzea; hala egiteak dortsala baliogabetzea dakar, itzulketarik gabe.', '<strong>17.4. Ezeztapen-asegurua.</strong> Formularioak eskaintzen duenean, parte-hartzaileak Belsueren ezeztapen-asegurua gehi diezaioke bere izen-emateari. Aukerakoa da eta ez dago kuotaren barruan. Kontratatzen duenari Belsueren baldintzak aplikatzen zaizkio aseguru horri dagokion guztian, estalitako arrazoiak, mugak, epeak eta erreklamatzeko modua barne. Aseguru honek ez ditu aldatzen antolakuntzak 17.2 atalean aitortzen dituen itzulketak.']],
        ['18. Erreklamazioak eta diziplina-araubidea', ['Sailkapena behin-behinekotasunez argitaratzen da. Sailkapenari edo araudi honen aplikazioari buruzko edozein erreklamazio idatziz aurkeztu behar da antolakuntzari, haren harremanetarako bide ofizialaren bidez, sailkapen behin-behinekoa argitaratu edo erreklamatutako gertakaria izan eta hurrengo 15 egunetan. Antolakuntzak arrazoituta ebazten du, eta erabaki horrek barne-bide kirol administratiboa amaitzen du, parte-hartzaileak bide judizialera jotzeko duen eskubidea albo batera utzi gabe, 20. artikuluaren arabera.']],
        ['19. Datuen babesa eta jabetza intelektuala', ['Tratamenduaren arduraduna Ignacio Sanz Arana da, 2. artikuluko datuekin. Izen-emateko datuak izen-ematea, ordainketa, aseguruak, kontrolak, sailkapena eta probari buruzko beharrezko komunikazioak kudeatzeko erabiltzen dira. Oinarria izena ematean sortzen den kontratua da (Datuak Babesteko Erregelamendu Orokorraren —DBEO— 6.1.b artikulua). Kamisetaren neurria eta ebakera arropa prestatzeko baino ez dira erabiltzen. «Nola ezagutu gaituzu?» galderaren erantzuna zein zabalkunde-bidek funtzionatzen duten jakiteko erabiltzen da.', 'Irudia erabiltzeko baimena 15. artikuluak arautzen du. Formularioko aukerako laukiarekin, parte-hartzaileak baimena ere eman dezake (DBEOren 6.1.a artikulua) Ultra Trail Larre®-ren hurrengo edizioei buruzko berriak posta elektronikoz jasotzeko, 34/2002 Legearen (IGZSL) 21. artikuluaren arabera. Antolakuntzak laukia markatu dutenei bakarrik bidaliko dizkie mezu horiek. Bidalketa bakoitzean harpidetza erraz uzteko modua egongo da, eta edozein unetan ere eska daiteke <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidera idatziz. Berrietarako izena eta helbide elektronikoa parte-hartzaileak harpidetza utzi arte gordetzen dira. Baimen hori kentzeak ez dio izen-emateari eragiten.', 'Parte-hartzaileak sarbide-, zuzenketa-, ezabatze-, aurkaratze-, mugatze- eta eramangarritasun-eskubideak erabil ditzake <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> helbidera idatziz. Ados ez badago, erreklamazioa aurkez dezake Datuak Babesteko Espainiako Agentzian (www.aepd.es). Gainerako guztirako —hartzaileak, nazioarteko transferentziak eta gordetze-epeak— <a href="{priv}">pribatutasun-politika</a> aplikatzen da.', 'Araudi honetako eta webguneko testuak, ibilbidea, logotipoak eta gainerako edukiak, baita Ultra Trail Larre® marka ere, <a href="{aviso}">lege-oharrak</a> arautzen ditu.']],
        ['20. Onarpena, araudiaren aldaketak eta legeria aplikagarria', ['Izen-ematea osatzean, parte-hartzaileak araudi hau osorik onartzen du. Antolakuntzak araudi honen bertsio eguneratuak argitara ditzake probaren aurretik; indarrean dagoen bertsioa beti da orrialde honetan argitaratua dagoena, hasieran ageri den «Azken eguneratzea» datarekin. Araudi hau Espainiako legeriak arautzen du. Edozein eztabaidarako, aldeek Gasteizko epaitegi eta auzitegien mende jartzen dira, kontsumitzaileen eta erabiltzaileen araudiak beste foru nahitaezko bat ezartzen ez badu.']],
        ['Azken xedapena', ['Araudi hau aldatu ahal izango da antolakuntzaren borondatetik kanpoko ustekabeko arrazoiengatik edo parte-hartzaileei eskainitako zerbitzua hobetzeko. Aldaketak ultratraillarre.org-en argitaratuko dira eta izena emandakoei jakinaraziko zaizkie; webgunean argitaratutako bertsioa da une bakoitzean indarrean dagoena.']]
      ]
    }
  }
};
