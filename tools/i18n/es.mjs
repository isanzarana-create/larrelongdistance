/* Contenido en castellano. Solo hechos oficiales (tools/data/hechos.json). */
import PRIVACIDAD from './privacidad.mjs';
const PRIV = PRIVACIDAD.es;

export default {
  lang: 'es',
  locale: 'es_ES',
  label: 'Castellano',
  paths: { home: '/', aviso: '/aviso-legal/', priv: '/politica-privacidad/', reg: '/reglamento/' },
  meta: {
    title: 'Ultra Trail Larre® 2027 · Web oficial · Ultra-trail en Euskadi',
    description: 'Ultra Trail Larre®: 227 km en autosuficiencia por Álava, Euskadi (País Vasco), España. Del 29 de octubre al 1 de noviembre de 2027, individual o por relevos.',
    ogLine: 'Individual o por relevos · Álava · 29 oct.–1 nov. 2027',
    ogAlt: 'Ultra Trail Larre®: ultra-trail en autosuficiencia por las sierras de Álava, individual o por relevos, del 29 de octubre al 1 de noviembre de 2027'
  },
  ui: {
    skip: 'Saltar al contenido',
    home: 'Ultra Trail Larre®, inicio',
    menu: 'Menú',
    menuOpen: 'Abrir menú',
    themeLight: 'Activar el modo claro', themeDark: 'Activar el modo oscuro',
    menuClose: 'Cerrar menú',
    langNav: 'Idioma',
    index: 'Índice de secciones',
    close: 'Cerrar',
    prev: 'Foto anterior',
    next: 'Foto siguiente',
    viewPost: 'Ver en Instagram',
    followIg: 'Seguir en Instagram',
    copy: 'Copiar código',
    copied: 'Código copiado',
    new: 'se abre en una pestaña nueva',
    download: 'Descargar',
    footerOrg: 'Organiza',
    legal: 'Aviso legal',
    privacy: 'Política de privacidad',
    rules: 'Reglamento',
    rights: 'Todos los derechos reservados.',
    back: 'Volver a la web',
    backMenu: 'Volver al menú',
    ctaPre: 'Preinscripción',
    ctaWa: 'Hablemos'
  },
  nav: [
    ['preinscripcion', 'Preinscripción'],
    ['la-carrera', 'La carrera'],
    ['codigo-cero', 'Código Cero'],
    ['descargas', 'Descargas'],
    ['colabora', 'Colabora'],
    ['instagram', 'Fotos'],
    ['faq', 'Preguntas frecuentes'],
    ['contacto', 'Contacto'],
    ['medios', 'En los medios'],
    ['canal', 'Canal de WhatsApp']
  ],
  hero: {
    eyebrow: 'I Edición · del 29 de octubre al 1 de noviembre de 2027',
    modes: 'Individual o relevos de 3 o 4 personas.',
    claim: 'Solo tú, un tracker y tu brevet.',
    sub: 'Ultra-trail en autosuficiencia por las sierras de Álava. Un lazo de 227 km que sale y llega a Vitoria-Gasteiz.',
    cta: 'Preinscribirme',
    cta2: 'Ver la ruta',
    facts: [
      ['227', 'km en lazo'],
      ['+5.290', 'm de desnivel positivo'],
      ['300', 'plazas'],
      ['3–4', 'personas por equipo de relevos'],
      ['La Florida', 'salida y meta, Vitoria-Gasteiz']
    ]
  },
  race: {
    h2: 'La carrera',
    lead: 'Una salida, una meta y las sierras de Álava en medio. Lo que ocurra entre una y otra lo resuelves tú.',
    blocks: [
      ['Autosuficiencia', 'Ultra Trail Larre® es un ultra-trail en autosuficiencia: sin avituallamientos de organización y con asistencia externa solo en los puntos habilitados. Decides qué llevas, cuándo comes, cuándo duermes y cómo gestionas el agua. Se prepara como una expedición, no como un circuito.'],
      ['Individual o por relevos, en equipos de 3 o 4', 'Puedes correr los 227 km tú solo o repartirlos en un equipo de relevos de 3 o 4 personas. Cada equipo se organiza como quiera: hay un único tracker que pasa de un corredor al siguiente, y lo único obligatorio es pasar por todos los controles. Es una de las señas de identidad de Ultra Trail Larre®: un ultra de 227 km en autosuficiencia que también se vive en equipo.'],
      ['Solo tú, un tracker y tu brevet', 'Un tracker te sigue durante toda la carrera y el brevet recoge tu paso por los controles. La navegación forma parte de la prueba.'],
      ['Filosofía', 'No es una carrera de masas ni pretende serlo. Son 300 plazas, y esa cifra es identidad, no un parámetro de mercado. Para muchas personas, el reto será simplemente llegar.'],
      ['El monte', 'Cruzamos sierras, pueblos y viñedos de Álava que viven ahí todo el año. Pasamos con respeto y sin dejar rastro: esa es la condición para volver.'],
      ['Un ultra-trail de Euskadi, en España', 'Ultra Trail Larre® nace y se corre en Álava, en pleno Euskadi (País Vasco), España. Es el ultra-trail de referencia del territorio para quien busca autosuficiencia real: sin avituallamientos de organización, con asistencia externa solo en los puntos habilitados y con la opción de correrlo también por relevos.']
    ],
    forYouH: '¿Es para ti?',
    forYou: 'Ultra Trail Larre® no es una carrera de iniciación. Pide experiencia previa en larga distancia, cabeza fría de madrugada y aceptar el Código Cero. Si eso te suena menos a renuncia que a privilegio, esta es tu carrera.'
  },
  zero: {
    h2: 'Código Cero',
    lead: 'Lo que entra contigo en el monte, sale contigo del monte. La única huella que dejamos es la pisada.',
    blocks: [
      ['Tu bolsa', 'Una bolsa de basura propia en un bolsillo fijo, siempre el mismo.'],
      ['Cada envoltorio', 'Geles y barritas con la lengüeta atada o guardada en el momento de abrir, nunca «luego».'],
      ['Antes de salir', 'Trasvasa lo que puedas a bolsas reutilizables para llevar menos envoltorio desde el principio.']
    ],
    note: 'Las condiciones del Código Cero están en el <a href="{reglamento}">reglamento</a>.'
  },
  routePage: {
    path: '/ruta/',
    metaTitle: 'Ruta del Ultra Trail Larre®: 227 km y +5.290 m en Álava',
    metaDesc: 'Ruta, perfil y desnivel del Ultra Trail Larre®: lazo de 227 km y +5.290 m desde Vitoria-Gasteiz por las sierras de Álava, con 6 controles y track GPX.',
    eyebrow: 'La ruta',
    h1: 'Ruta y desnivel: 227 km por las sierras de Álava',
    lead: 'Ultra Trail Larre® es un lazo de 227 km y +5.290 m de desnivel positivo que sale y llega al quiosco del Parque de La Florida, en Vitoria-Gasteiz. Se corre en autosuficiencia, con un tracker y un brevet, y se puede hacer en solitario o por relevos en equipos de 3 o 4 personas. La I Edición se celebra del 29 de octubre al 1 de noviembre de 2027.',
    figsTitle: 'El recorrido en cifras',
    extraFigs: [['Altitud mínima', '{min} m'], ['Altitud máxima', '{max} m'], ['Modalidades', 'Individual o relevos (equipos de 3 o 4)'], ['Fecha', '29 de octubre–1 de noviembre de 2027'], ['Plazas', '300']],
    terrainTitle: 'Cómo es el terreno',
    terrain: 'Según la planificación del recorrido en Komoot, aproximadamente el {np} % de los 227 km discurre por pistas y caminos sin pavimentar y el {pv} % por asfalto o pistas pavimentadas. Son datos orientativos: el estado real del terreno puede variar según la época y las condiciones.',
    nextTitle: 'Antes de la salida',
    next: ['La I Edición se celebra del 29 de octubre al 1 de noviembre de 2027.', 'La preinscripción cierra el 1 de enero de 2027 a las 23:59; la inscripción, con pago, se abre el 2 de enero de 2027 a las 00:00.', 'Las 300 plazas son para quien antes completa el pago; la preinscripción no garantiza ni reserva plaza.'],
    ctaPre: 'Preinscripción',
    ctaRules: 'Reglamento (PDF)',
    more: 'Ficha completa de la ruta'
  },
  route: {
    h2: 'La ruta',
    lead: 'Un lazo de 227 km y +5.290 m con salida y meta en el quiosco del Parque de La Florida, en Vitoria-Gasteiz.',
    figs: [
      ['Distancia', '227 km'],
      ['Desnivel positivo', '+5.290 m'],
      ['Salida y meta', 'Parque de La Florida'],
      ['Controles', '6 (4 confirmados)']
    ],
    mapTitle: 'Mapa del recorrido',
    mapAlt: 'Mapa esquemático del lazo de 227 km con la salida y meta en el Parque de La Florida (Vitoria-Gasteiz) y los cuatro controles confirmados: Peñacerrada, Laguardia, Santa Cruz de Campezo y Agurain.',
    startLabel: 'Salida y meta',
    profileTitle: 'Perfil de altitud',
    profileSub: 'Una columna por kilómetro, según el track. Del punto más bajo, {min} m, al más alto, {max} m.',
    profileAlt: 'Perfil de altitud del recorrido, una columna por kilómetro, entre {min} y {max} metros.',
    kmAxis: 'km',
    ctrlTitle: 'Controles confirmados',
    ctrlHead: ['Control', 'Km aprox. en el track'],
    ctrlNote: 'Hay seis controles en total: estos cuatro están confirmados y los otros dos están aún por definir. Los kilómetros son aproximados y siguen el sentido del track publicado.',
    towns: { penacerrada: 'Peñacerrada', laguardia: 'Laguardia', campezo: 'Santa Cruz de Campezo', agurain: 'Agurain' },
    rKm: 'Km',
    rEle: 'Altitud',
    rSlope: 'Pendiente',
    sliderLabel: 'Posición en el recorrido',
    interactHint: 'Pasa el cursor, desliza el dedo o usa las flechas del teclado sobre el perfil o el mapa para ver el kilómetro, la altitud y la pendiente.',
    surfTitle: 'Tipos de firme',
    surfSub: 'Reparto de los 227 km según la planificación del recorrido en Komoot, que clasifica el firme con datos de OpenStreetMap. Es orientativo: el estado real del terreno puede variar según el tiempo y las obras.',
    wayTitle: 'Tipos de camino',
    surfaces: { pistaNoPav: 'Pista no pavimentada', caminoNatural: 'Camino natural', pistaPav: 'Pista pavimentada', grava: 'Camino de grava', asfalto: 'Asfalto', pistaAlpina: 'Pista alpina', desconocido: 'Desconocido' },
    ways: { senda: 'Senda', sendero: 'Sendero', carretera: 'Carretera', vereda: 'Vereda', camino: 'Camino', calle: 'Calle', senderoMontana: 'Sendero de montaña', fueraVias: 'Fuera de vías conocidas', carreteraNacional: 'Carretera nacional' },
    gpx: 'Descargar el track (GPX)',
    mapsStart: 'Cómo llegar a la salida',
    anim: { skip: 'Saltar la animación', replay: 'Repetir el recorrido', legend: 'Altitud', climb: 'desnivel', north: 'N', scale: '10 km', legendAlt: 'Leyenda de color por altitud del recorrido:' }
  },
  ig: {
    h2: 'Fotos',
    lead: 'Desde el monte. Lo último de @ultratraillarre.',
    gallery: 'Galería de fotos de Instagram',
    open: 'Ampliar foto {n} de {total}',
    dialog: 'Visor de fotos',
    counter: 'Foto {n} de {total}'
  },
  popup: {
    eyebrow: 'Ultra Trail Larre® · I Edición',
    title: 'Hoy se abre la preinscripción',
    titleOpen: 'La preinscripción cierra el 1 de enero',
    body: 'Hasta el 1 de enero a las 23:59. El 2 de enero a las 00:00 se abre la inscripción con pago: 300 plazas, por orden de pago.',
    countdownLabel: 'Abre en',
    cta: 'Ir a la preinscripción',
    close: 'Cerrar'
  },  /* Aviso de apertura de la inscripción con pago (2 ene 2027). Mismo diseño que el de preinscripción. */
  popupInscripcion: {
    eyebrow: 'Ultra Trail Larre® · I Edición',
    title: 'Hoy se abre la inscripción',
    titleOpen: '¡La inscripción ya está abierta!',
    body: '300 plazas, por orden de pago. Elige modalidad, individual o por relevos, y asegura tu plaza.',
    countdownLabel: 'Abre en',
    cta: 'Ir a la inscripción',
    href: '/inscripcion/',
    close: 'Cerrar'
  },

  pre: {
    h2: 'Preinscripción',
    lead: '300 plazas, adjudicadas por orden de pago.',
    points: [
      '<strong>La preinscripción cierra el 1 de enero de 2027 a las 23:59.</strong> El <strong>2 de enero a las 00:00</strong> se abre la inscripción con pago y ya no se admiten preinscripciones.',
      'Cuota de inscripción: <strong>185 €</strong> en modalidad individual; <strong>135 €</strong> por participante en relevos (equipos de 3 o 4 personas). Total con gastos de gestión y seguro de accidentes, obligatorios: <strong>217,14 €</strong> y <strong>164,64 €</strong>.',
      'Puedes añadir una breve descripción personal: es opcional y no influye en tu plaza.',
      'No hay reserva de dorsales ni carta de motivación.',
      '<strong>La preinscripción no garantiza plaza.</strong> Recibirás un código de referencia. La inscripción se abre el <strong>2 de enero de 2027</strong>, con pago desde ese mismo día: la plaza se confirma al pagar.',
      'En esta fase no pedimos el DNI: lo haremos al confirmar plaza.'
    ],
    endedTitle: 'La preinscripción está cerrada',
    endedText: 'Se cerró el 1 de enero de 2027 a las 23:59. La inscripción con pago está abierta desde el 2 de enero a las 00:00: 300 plazas, por orden de pago. Si te preinscribiste, ten a mano tu código de referencia.',
    endedCta: 'Ir a la inscripción',
    closedTitle: 'La preinscripción no está disponible ahora',
    closedText: 'La preinscripción está abierta desde el 1 de diciembre de 2026. Si ves este aviso, el formulario no está disponible en este momento: escríbenos a ignacio@musubigara.org.',
    countdownLabel: 'Abre en',
    noscript: 'Para preinscribirte necesitas tener JavaScript activado. Si no puedes activarlo, escríbenos a {email}.',
    unavailable: 'No hemos podido comprobar si la preinscripción está abierta. Recarga la página o escríbenos a {email}.',
    form: {
      legend: 'Tus datos',
      nombre: 'Nombre',
      apellidos: 'Apellidos',
      edad: 'Edad',
      sexo: 'Sexo',
      sexoOpts: [['mujer', 'Mujer'], ['hombre', 'Hombre'], ['otro', 'Otro / prefiero no indicarlo']],
      sexoPh: 'Elige una opción',
      email: 'Correo electrónico',
      referencias: 'Referencias en otras pruebas',
      referenciasHint: 'Opcional. Pruebas largas, ultras, travesías o retos que hayas completado.',
      modalidad: 'Modalidad',
      modalidadOpts: [['individual', 'Individual'], ['relevos', 'Relevos (equipo de 3 o 4)']],
      equipo: 'Nombre del equipo',
      equipoHint: 'Cada integrante se preinscribe por separado con este mismo nombre. Los equipos son de 3 o 4 personas.',
      federado: '¿Estás federado/a en montaña?',
      si: 'Sí',
      no: 'No',
      federacion: '¿En qué federación?',
      descripcion: 'Descripción personal',
      descripcionHint: 'Opcional. Cuéntanos quién eres y por qué quieres correrla. No influye en tu plaza. No escribas datos de salud.',
      observaciones: 'Observaciones',
      observacionesHint: 'Opcional. Dudas o comentarios. No escribas datos de salud.',
      whatsapp: 'Quiero recibir avisos de Ultra Trail Larre® por WhatsApp y una invitación a su comunidad, donde otros miembros podrían ver mi número. Puedo dejarlo cuando quiera (opcional).',
      merch: 'Quiero un 10 % de descuento en el merchandising oficial (opcional). Recibirás por correo un código personal de un solo uso, que se canjea en la recogida de dorsales y caduca al terminar la recogida de dorsales.',
      telefono: 'Teléfono',
      telefonoHint: 'Con prefijo internacional si no es español (por ejemplo, +33 …). Lo usaremos para organizar la prueba y avisarte de cambios o urgencias.',
      consent: 'He leído la información sobre protección de datos y la <a href="{priv}">política de privacidad</a>.',
      submit: 'Enviar preinscripción',
      sending: 'Enviando…',
      required: 'obligatorio',
      count: '{n} / {max}'
    },
    errors: {
      title: 'Revisa estos campos:',
      required: 'Este campo es obligatorio.',
      email: 'Escribe un correo electrónico válido.',
      age: 'Indica una edad entre 18 y 65 años.',
      phone: 'Escribe un número de teléfono válido.',
      min: 'Cuéntanos un poco más (mínimo {min} caracteres).',
      consent: 'Marca esta casilla para poder continuar.',
      network: 'No hemos podido enviar el formulario. Comprueba tu conexión e inténtalo de nuevo, o escríbenos a {email}.',
      server: 'Algo ha fallado de nuestro lado. No se ha perdido nada: inténtalo de nuevo en unos minutos o escríbenos a {email}.',
      closed: 'El formulario no está disponible en este momento. Escríbenos a ignacio@musubigara.org.',
      ended: 'La preinscripción se cerró el 1 de enero de 2027 a las 23:59. Inscríbete con pago en ultratraillarre.org/inscripcion/.',
      rate: 'Has enviado varios formularios seguidos. Espera unos minutos e inténtalo de nuevo.',
      spam: 'No hemos podido validar el envío. Recarga la página e inténtalo de nuevo.'
    },
    ok: {
      title: 'Preinscripción recibida',
      lead: 'Gracias, {nombre}. Este es tu código de referencia:',
      already: 'Ya estabas preinscrito/a con este correo. Por seguridad no mostramos tu código aquí: te lo hemos vuelto a enviar a tu buzón (revisa también el spam).',
      next: 'Te hemos enviado un correo de confirmación a <strong>{email}</strong>. Si no lo ves en unos minutos, revisa la carpeta de spam.',
      steps: ['Guarda tu código: lo necesitarás para cualquier consulta.', 'La preinscripción no garantiza plaza.', 'La inscripción, con pago, se abre el 2 de enero de 2027.'],
      mailFailed: 'Tu preinscripción se ha guardado, pero no hemos podido enviarte el correo de confirmación. Guarda este código y escríbenos a {email} si lo necesitas.'
    }
  },
  dl: {
    h2: 'Descargas',
    lead: 'Para leer con calma y llevar contigo.',
    items: {
      gpx: ['Track de la ruta', 'El recorrido completo en GPX, con la salida y meta marcadas, listo para cargar en tu reloj o en tu móvil.'],
      roadbook: ['Roadbook', 'El recorrido kilómetro a kilómetro: agua, comida abierta a tu paso, giros, refugios, el corte y la bolsa de vida de Cabredo y horarios para quien te acompaña.', 'Web interactiva']
    },
    version: 'versión',
    pdf: 'PDF'
  },
  faq: {
    h2: 'Preguntas frecuentes',
    lead: 'Lo esencial, sin rodeos. Si falta algo, escríbenos.',
    items: [
      ['¿Cuándo es la carrera?', 'La I Edición se celebra <strong>del 29 de octubre al 1 de noviembre de 2027</strong>, con salida y meta en el Parque de La Florida (Vitoria-Gasteiz).'],
      ['¿Se puede correr por relevos?', 'Sí. Además de la modalidad individual, puedes correrla por relevos en un <strong>equipo de 3 o 4 personas</strong>. Cada equipo se organiza como quiera: lleváis un único tracker que se pasa al siguiente corredor, y lo único obligatorio es pasar por todos los controles. La cuota de relevos es de <strong>135 €</strong> por participante; en total, <strong>164,64 €</strong> con los gastos de gestión y el seguro de accidentes, obligatorios.'],
      ['¿Cuántas personas forman un equipo de relevos?', '<strong>3 o 4 personas.</strong> Os repartís los 227 km como queráis, siempre con un único tracker por equipo.'],
      ['¿Dónde está la salida y dónde la meta?', 'En el quiosco del Parque de La Florida, en Vitoria-Gasteiz. La ruta es un lazo: sales y llegas al mismo sitio.'],
      ['¿Qué distancia y desnivel tiene?', '<strong>227 km</strong> y <strong>+5.290 m</strong> de desnivel positivo, en autosuficiencia.'],
      ['¿Cuándo se abre la preinscripción?', 'En dos fases: la <strong>preinscripción</strong> (sin pago) abrió el <strong>1 de diciembre de 2026</strong> y <strong>cierra el 1 de enero de 2027 a las 23:59</strong>; la <strong>inscripción</strong>, con pago, se abre el <strong>2 de enero de 2027 a las 00:00</strong>. Desde ese momento ya no hay preinscripción.'],
      ['¿Cómo se asignan las 300 plazas?', 'Por orden de pago: la plaza es para quien antes completa la inscripción con pago, desde el 2 de enero de 2027. La descripción personal es opcional y no influye en la plaza. No hay reserva de dorsales ni carta de motivación.'],
      ['¿La preinscripción garantiza plaza?', 'No. Al preinscribirte recibes un código de referencia por email. La inscripción se abre el <strong>2 de enero de 2027</strong>, con pago desde ese mismo día, y la plaza se confirma al pagar.'],
      ['¿Qué datos pedís?', 'Modalidad (individual o relevos) y, en relevos, el nombre del equipo; nombre, apellidos, edad, sexo, correo, teléfono, referencias en otras pruebas, si estás federado/a en montaña y, si quieres, una breve descripción personal y observaciones. En la política de privacidad detallamos para qué usamos cada dato. El DNI lo pediremos al confirmar plaza.'],
      ['¿Cómo funcionan los controles?', 'Hay seis controles. Cuatro están confirmados (Agurain, Santa Cruz de Campezo, Laguardia y Peñacerrada) y los otros dos están por definir. Un tracker te sigue durante toda la carrera y el brevet recoge tu paso.'],
      ['¿Cuál es el tiempo límite?', '<strong>60 horas</strong> desde la salida, el viernes 29 de octubre a las 14:00: la meta cierra el <strong>lunes 1 de noviembre a la 1:00 de la madrugada</strong>. El control de corte se calcula sobre una media de referencia de 4 km/h; el tiempo límite de 60 h deja margen sobre esa media. Hay un <strong>control de corte en Cabredo</strong> (km 106,6), que hay que pasar antes del sábado 30 a las 16:40; allí te espera también tu <strong>bolsa de vida</strong>, de 40 litros como máximo, que entregas en la salida y recuperas en meta.'],
      ['¿Qué pasa si abandono?', 'La organización solo recoge a quien se retira en un núcleo de población del recorrido o cercano a él, nunca en el monte. Si abandonas, sigue por tus medios hasta la localidad más próxima y avisa. Ante una lesión o un riesgo para tu integridad, llama al 112 (SOS Deiak).'],
      ['¿Qué es el Código Cero?', 'Lo que entra contigo en el monte, sale contigo del monte. Abandonar cualquier residuo supone la descalificación, según el <a href="{reglamento}">reglamento</a>.'],
      ['¿Dónde está el reglamento?', 'En el <a href="{reglamento}">reglamento</a>, con todas las condiciones de la I Edición. También puedes descargarlo en <a href="{reglamentoPdf}">PDF</a>.']
    ]
  },
  partners: {
    h2: 'Colabora',
    lead: 'Ultra Trail Larre® es una carrera pequeña y hecha con cuidado. Si quieres sumarte, empezamos por una conversación. Si antes prefieres leer, aquí tienes el dossier.',
    dossier: ['Dossier de patrocinio (PDF)', 'Dossier in English (PDF)'],
    types: [
      ['Marcas', 'Material y producto duradero, hecho con criterio, que tenga sentido en el monte. Cuéntanos qué harías y por qué encaja.'],
      ['Instituciones', 'Territorio, apoyo y puertas abiertas: entidades que quieren que su comarca se conozca con respeto.'],
      ['Medios', 'Una mirada, un relato y un altavoz para una prueba que prefiere el silencio, dirigido a la comunidad ultra.'],
      ['Operadores de eventos', 'Seguimiento, seguridad, logística y producción: la pericia que hace que la infraestructura no se note.']
    ],
    formTitle: 'Cuéntanos tu idea',
    form: {
      empresa: 'Empresa o entidad',
      persona: 'Persona de contacto',
      cargo: 'Cargo',
      email: 'Correo electrónico',
      tipo: 'Tipo de colaboración',
      tipoPh: 'Elige una opción',
      tipoOpts: [['marca', 'Marca'], ['institucion', 'Institución'], ['medio', 'Medio de comunicación'], ['operador', 'Operador de eventos'], ['otro', 'Otro']],
      mensaje: 'Mensaje',
      mensajeHint: 'Qué te gustaría hacer y qué esperas de la conversación.',
      consent: 'He leído la información sobre protección de datos y la <a href="{priv}">política de privacidad</a>.',
      submit: 'Enviar mensaje',
      sending: 'Enviando…'
    },
    errors: {
      title: 'Revisa estos campos:',
      required: 'Este campo es obligatorio.',
      email: 'Escribe un correo electrónico válido.',
      min: 'Cuéntanos un poco más (mínimo {min} caracteres).',
      consent: 'Marca esta casilla para poder continuar.',
      network: 'No hemos podido enviar el mensaje. Comprueba tu conexión e inténtalo de nuevo, o escríbenos a {email}.',
      server: 'Algo ha fallado de nuestro lado. Inténtalo de nuevo en unos minutos o escríbenos a {email}.',
      rate: 'Has enviado varios mensajes seguidos. Espera unos minutos e inténtalo de nuevo.',
      spam: 'No hemos podido validar el envío. Recarga la página e inténtalo de nuevo.'
    },
    ok: {
      title: 'Mensaje recibido',
      lead: 'Gracias, {nombre}. Te hemos enviado un correo de confirmación a <strong>{email}</strong> y te responderemos en persona.',
      mailFailed: 'Tu mensaje se ha guardado, pero no hemos podido enviarte la confirmación. Te responderemos igualmente.'
    }
  },
  media: {
    h2: 'En los medios',
    podcast: 'Podcast {medio}, episodio #{n}',
    inLang: { eu: 'en euskera', fr: 'en francés' },
    tipo: { NewsArticle: 'Prensa', RadioReport: 'Radio', PodcastEpisode: 'Podcast' },
    leer: { NewsArticle: 'Leer en {m}', RadioReport: 'Leer en {m}' }
  },
  canal: {
    h2: 'Canal de WhatsApp',
    lead: 'Síguenos en WhatsApp y entérate de lo importante de la carrera sin tener que buscarlo.',
    points: ['<strong>Novedades.</strong> Los pasos de la I Edición, según se confirman.', '<strong>Comunicaciones relevantes.</strong> Fechas, plazos y cambios.', '<strong>Información de carrera.</strong> Recorrido, material y reglamento.'],
    cta: 'Seguir el canal',
    pill: 'Canal',
    qr: 'O escanea el código con el móvil',
    qrAlt: 'Código QR del canal de WhatsApp de Ultra Trail Larre®',
    note: 'Es gratis y puedes dejar de seguirlo cuando quieras. Los demás seguidores no ven tu nombre ni tu número. El canal es informativo: las comunicaciones oficiales siguen siendo por correo y teléfono.',
    okText: 'Sigue también el canal de WhatsApp: ahí publicamos las novedades de la carrera.',
    mock: { alt: 'Animación: el canal de Ultra Trail Larre® recibe tres avisos, uno sobre la apertura de inscripciones, otro sobre el recorrido y otro sobre el material.', sub: 'Canal', msgs: [['Novedades', 'Las inscripciones se abren el 2 de enero de 2027.'], ['Recorrido', '227 km y +5.290 m. El track GPX ya está en la web.'], ['Material', 'La lista de material obligatorio, en el artículo 5 del reglamento.']] }
  },
  contact: {
    h2: 'Contacto',
    lead: '¿Dudas, ideas o ganas de contarnos por qué quieres correrla? Escríbenos.',
    labels: { email: 'Correo', ig: 'Instagram', wa: 'WhatsApp', map: 'Salida y meta' },
    mapText: 'Parque de La Florida, Vitoria-Gasteiz',
    waText: 'Escríbenos por WhatsApp',
    waMsg: 'Hola, quiero hablar sobre Ultra Trail Larre®',
    org: 'Ultra Trail Larre® lo organiza Ignacio Sanz Arana (<a href="https://musubigara.org/" rel="noopener">Musubigara®</a>).'
  },
  aria: { social: 'Redes y contacto', ig: 'Instagram de Ultra Trail Larre®', wa: 'WhatsApp', map: 'Cómo llegar a la salida, Parque de La Florida' },
  notFound: { title: 'Página no encontrada', text: 'Esta dirección no existe o ha cambiado. Vuelve al inicio o escríbenos si buscabas algo concreto.', home: 'Ir al inicio' },
  legal: {
    updated: 'Última actualización',
    aviso: {
      title: 'Aviso legal',
      metaDesc: 'Aviso legal de ultratraillarre.org, el sitio de Ultra Trail Larre®.',
      date: '29 de diciembre de 2026',
      sections: [
        ['1. Datos identificativos', ['En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se informa de que este sitio web es titularidad de:', '<strong>Titular:</strong> Ignacio Martín Sanz Arana, titular de la marca Ultra Trail Larre® (organiza Musubigara®).<br><strong>NIF:</strong> 72752567W<br><strong>Domicilio:</strong> Ricardo Sacristán 38, 01008, Vitoria-Gasteiz (Álava), España.<br><strong>Correo electrónico:</strong> <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a><br><strong>Teléfono:</strong> +34 620 463 558']],
        ['2. Objeto y condiciones de uso', ['Este sitio presenta la carrera Ultra Trail Larre® y permite preinscribirse, inscribirse con pago y contactar con la organización. El acceso y uso de la web atribuyen la condición de usuario e implican la aceptación de este aviso legal. El usuario se compromete a hacer un uso adecuado de los contenidos, conforme a la ley, la buena fe y el orden público.']],
        ['3. Información sobre la prueba', ['Las condiciones de participación son las del reglamento y las del proceso de inscripción. La celebración de la prueba está sujeta a las autorizaciones administrativas necesarias, y los cambios se rigen por el reglamento. La preinscripción no garantiza plaza ni constituye una inscripción en la prueba.']],
        ['4. Propiedad intelectual e industrial', ['Los textos, diseños, imágenes, logotipos, estructura y demás contenidos de esta web, así como la marca Ultra Trail Larre®, son titularidad de su titular o se utilizan con la debida autorización. Queda prohibida su reproducción, distribución, comunicación pública o transformación sin autorización expresa y por escrito.']],
        ['5. Responsabilidad', ['Se hace lo posible por que la información sea exacta y esté actualizada, pero no se garantiza la ausencia de errores ni la disponibilidad continua del sitio. La web puede contener enlaces a sitios de terceros (redes sociales, WhatsApp, mapas) sobre cuyo contenido no se tiene control ni se asume responsabilidad.']],
        ['6. Protección de datos', ['El tratamiento de datos personales se rige por la <a href="{priv}">política de privacidad</a>.']],
        ['7. Legislación aplicable y jurisdicción', ['Este aviso legal se rige por la legislación española. Si el usuario es consumidor, son competentes los tribunales que fije la ley, incluidos los de su domicilio. En los demás casos, los de Vitoria-Gasteiz.']]
      ]
    },
    priv: PRIV.priv,
    reg: {
      title: 'Reglamento',
      metaDesc: 'Reglamento oficial de Ultra Trail Larre® 2027: autosuficiencia, material obligatorio, controles, tiempo límite, relevos, seguro y Código Cero.',
      date: '31 de diciembre de 2026',
      sections: [
        ['1. Objeto y ámbito de aplicación', ['Este reglamento regula la participación en Ultra Trail Larre®, I Edición (del 29 de octubre al 1 de noviembre de 2027), y vincula a la organización y a toda persona que se inscriba. La aceptación expresa se produce al completar la inscripción, con pago, que se abre el 2 de enero de 2027 a las 00:00 (hora peninsular). La preinscripción no implica aceptar este reglamento.', 'Si la web, los correos o las redes sociales dicen algo distinto, se aplica este reglamento, salvo que lo anunciado antes de la inscripción sea más favorable para el participante.']],
        ['2. Organización', ['Ultra Trail Larre® está organizada por Ignacio Martín Sanz Arana (NIF 72752567W), con domicilio en Ricardo Sacristán 38, 01008, Vitoria-Gasteiz (Álava), España, bajo la marca Musubigara® («la organización»). Contacto oficial: <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> y teléfono +34 620 463 558.']],
        ['3. Edición, fecha, lugar y modalidades', ['La I Edición se celebra del 29 de octubre al 1 de noviembre de 2027, con salida y meta en el quiosco del Parque de La Florida, Vitoria-Gasteiz (Álava). La salida se da el viernes 29 de octubre de 2027 a las 14:00 y la meta cierra el lunes 1 de noviembre de 2027 a la 1:00 de la madrugada (hora local), conforme al artículo 9.', 'Ultra Trail Larre® es una <strong>competición no oficial</strong>: no forma parte del calendario de ninguna federación deportiva ni otorga títulos oficiales, y no se exige licencia federativa. Su celebración está sujeta a las autorizaciones administrativas exigibles; si se deniegan o imponen cambios, se aplica el artículo 16.', 'Se puede participar en dos modalidades: <strong>individual</strong>, corriendo en solitario el recorrido completo, o <strong>por relevos</strong>, en equipos de 3 o 4 personas que se reparten el recorrido como decidan, con un único dorsal y un único tracker por equipo que pasa de un corredor a otro. En ambas modalidades es obligatorio pasar por todos los controles del recorrido, en el sentido y el orden del recorrido oficial.']],
        ['4. El recorrido, los controles y el entorno', ['<strong>4.1. Recorrido.</strong> Es un lazo de aproximadamente 227 km y +5.290 m de desnivel positivo, conforme al track oficial (GPX) publicado en la web. Las cifras pueden variar según el dispositivo y el método de medición. Prevalece el último track oficial comunicado. Los cambios se rigen por el artículo 16.', '<strong>4.2. Controles.</strong> Hay seis controles de paso, acreditados mediante el tracker y el brevet de cada corredor o equipo. Están confirmados Peñacerrada, Laguardia, Santa Cruz de Campezo y Agurain; los otros dos se comunican a los inscritos por correo electrónico con la mayor antelación posible y siempre antes de la prueba. No pasar por un control supone la descalificación, conforme al artículo 9.', '<strong>4.3. Vías abiertas al tráfico.</strong> El recorrido incluye caminos, pistas, calles y carreteras. Salvo en los tramos y momentos en que la autoridad disponga otra cosa, <strong>las vías están abiertas al tráfico</strong>. El participante cumple las normas de circulación, cruza por lugares seguros, usa luz de noche y obedece a los agentes y al personal de la organización.', '<strong>4.4. Entorno.</strong> En el recorrido puede haber ganado, perros, fauna, trabajos forestales, cazadores y otros usuarios. El participante cierra los portones que abra, no se separa del track sin causa justificada y respeta la propiedad privada y los espacios protegidos.', '<strong>4.5. Sin señalización.</strong> El recorrido no está señalizado y la navegación forma parte de la prueba. Las señales de seguridad que se coloquen en cruces o puntos peligrosos no sirven para orientarse ni sustituyen al track.', '<strong>4.6. Roadbook.</strong> El roadbook y la información sobre fuentes, comercios y alojamientos son orientativos. La organización no garantiza el caudal ni la potabilidad del agua, ni los horarios de terceros.']],
        ['5. Autosuficiencia y material obligatorio', ['Ultra Trail Larre® es una prueba en autosuficiencia: la organización no presta avituallamiento ni asistencia externa durante el recorrido, salvo los controles de paso, el seguimiento por tracker, la bolsa de vida del apartado 5.7 y el dispositivo de seguridad del apartado 12.2. El recorrido no está señalizado: la navegación forma parte de la prueba y se hace con el track oficial (GPX). Cada corredor decide y lleva consigo lo que necesita para completar la prueba —alimentación, agua, abrigo, iluminación y material de navegación y seguridad— y es el único responsable de esa decisión.', '<strong>5.1. Obligación general.</strong> Cada corredor debe llevar consigo, desde la salida hasta la meta y durante todo el recorrido, el material obligatorio que se enumera en el apartado 5.2, en buen estado de uso y adecuado a su talla. En la modalidad por relevos la obligación es individual: cada integrante del equipo lleva el material obligatorio completo durante todo el tramo que corra. El material obligatorio es un mínimo de seguridad; cumplirlo no exime al corredor de adaptar su equipo a la previsión meteorológica y a su propio ritmo. Las cifras que figuran como «recomendación» orientan, pero no son exigibles.', '<strong>5.2. Relación de material obligatorio.</strong>', '<strong>a) Mochila o chaleco de carrera</strong> con capacidad suficiente para transportar todo el material obligatorio durante toda la prueba. Es la misma durante todo el recorrido y no puede sustituirse en carrera; en relevos, cada integrante usa la suya durante su tramo.', '<strong>b) Teléfono móvil (smartphone)</strong> con línea activa y cobertura de voz y datos en España —quien use una línea extranjera debe llevar la itinerancia activada—, con la aplicación de seguimiento que indique la organización instalada, los números de seguridad de la organización guardados en la agenda y encendido durante toda la prueba. Queda prohibido el modo avión. Recomendación: batería externa con su cable.', '<strong>c) Vaso personal</strong> con una capacidad mínima de 15 cl (150 ml). Los bidones y los soft flasks con tapón o válvula no se admiten como vaso.', '<strong>d) Reserva de agua:</strong> recipientes con capacidad para portar un mínimo de 1,5 litros de agua. La organización podrá elevar el mínimo exigible a 2 litros, comunicándolo antes de la salida en función de la previsión meteorológica.', '<strong>e) Dos linternas frontales</strong> en buen estado de funcionamiento, cada una con su juego de pilas o baterías de repuesto. Recomendación: la frontal principal, de al menos 200 lúmenes.', '<strong>f) Manta de supervivencia</strong> de 1,40 × 2,00 m como mínimo.', '<strong>g) Silbato.</strong>', '<strong>h) Venda elástica autoadhesiva</strong> de 100 × 6 cm como mínimo, apta para hacer un vendaje o un strapping.', '<strong>i) Reserva alimentaria.</strong> Recomendación: 800 kcal (por ejemplo, 2 geles y 2 barritas energéticas de 65 g).', '<strong>j) Chaqueta impermeable y transpirable</strong> con capucha integrada, fabricada con membrana impermeable y transpirable y con costuras termoselladas. Las prendas cortavientos o con un simple tratamiento hidrófugo no cumplen este requisito. Recomendación: columna de agua de 10.000 a 20.000 mm (método Schmerber, norma ISO 811) y resistencia evaporativa RET inferior a 13 m²·Pa/W (norma ISO 11092).', '<strong>k) Pantalón o mallas de carrera de pierna larga</strong> que cubran toda la pierna, o combinación de mallas y perneras o calcetines que la cubran por completo.', '<strong>l) Gorra, bandana o tubular (buff)</strong> para cubrir la cabeza.', '<strong>m) Segunda capa térmica de manga larga</strong>, sin algodón, de al menos 180 g en talla M; o, en su lugar, la combinación de una camiseta térmica de manga larga de al menos 110 g en talla M y una chaqueta cortavientos con tratamiento hidrófugo duradero (DWR).', '<strong>n) Gorro</strong> o, en su lugar, un tubular multifuncional adicional al del apartado l).', '<strong>o) Guantes cálidos e impermeables.</strong>', '<strong>p) Sobrepantalón impermeable y transpirable de pierna larga</strong> con costuras termoselladas.', '<strong>q) Documento de identidad</strong> original y en vigor (DNI, NIE, pasaporte o documento nacional de identidad del país del corredor).', '<strong>r) Track oficial de la prueba (GPX)</strong> cargado en el teléfono móvil o en un dispositivo GPS y utilizable sin conexión de datos, de forma que la navegación funcione sin cobertura. Recomendación: dispositivo GPS independiente del teléfono (reloj o navegador de mano) con el track cargado y autonomía o recarga suficientes para toda la prueba.', '<strong>s) Dinero en efectivo:</strong> 100 € como mínimo.', '<strong>t) Navaja de montaña.</strong>', '<strong>5.3. Revisión del material.</strong> La organización comprobará el material obligatorio en la recogida del dorsal, como requisito previo para tomar la salida, y podrá revisarlo, en su totalidad o por muestreo, en cualquier control de paso o punto del recorrido. El corredor debe mostrar el material que se le solicite. Quien no presente el material obligatorio completo en la revisión previa no podrá tomar la salida hasta completarlo.', '<strong>5.4. Incumplimiento.</strong> La falta durante la prueba de cualquier elemento del material obligatorio se sanciona con una penalización en tiempo, salvo en los casos siguientes. Se sanciona con la descalificación, conforme al artículo 9: la falta del teléfono móvil, de las frontales, de la manta de supervivencia, de la chaqueta impermeable o de la reserva de agua; el incumplimiento reiterado; y la negativa a someterse a la revisión del material.', '<strong>5.5. Adaptación a la meteorología.</strong> La organización podrá, en función de la previsión meteorológica, ampliar el material obligatorio o elevar sus mínimos, comunicándolo por escrito a los participantes inscritos antes de la salida. La relación de este artículo es el mínimo vigente en todo caso.', '<strong>5.6. Puntos habilitados para asistencia externa.</strong> La asistencia externa, entendida como la que presta al corredor cualquier persona ajena a la organización, solo está permitida en los puntos que la organización habilita: los controles de Peñacerrada, Laguardia, Santa Cruz de Campezo y Agurain. Fuera de ellos no se puede prestar ni recibir asistencia externa; recibirla es causa de descalificación, conforme al artículo 9. No se considera asistencia externa auxiliar a una persona en una situación de emergencia o de riesgo para su salud o su seguridad, en cualquier punto del recorrido. Tampoco lo es, en la modalidad por relevos, la entrega del tracker, el dorsal y el brevet de un integrante del equipo al siguiente, que puede hacerse en cualquier punto; fuera de los puntos habilitados, esa entrega no permite dar al corredor comida, bebida, material ni ningún otro apoyo. En Cabredo y en los dos controles por definir no se admite asistencia externa mientras la organización no comunique lo contrario. Los acompañantes son responsables de sus actos y de sus vehículos. La organización se reserva la posibilidad de modificar estos puntos por causas justificadas —seguridad, climatología, obras, autorización administrativa o fuerza mayor—, y lo comunicará a las personas inscritas con la mayor antelación posible. Los puntos vigentes se publican en <a href="https://ultratraillarre.org/asistencia-externa/">ultratraillarre.org/asistencia-externa/</a>.', '<strong>5.7. Bolsa de vida.</strong> Bolsa de vida en Cabredo, km 106,6. Cada participante podrá entregar en la salida una bolsa de 40 litros como máximo, identificada con su dorsal, que la organización trasladará a dicho punto. El participante podrá dejar en ella el material que no necesite, nunca el obligatorio, que se lleva siempre encima; la organización la devolverá en meta. La bolsa está disponible en Cabredo desde el paso del primer participante hasta la hora límite del control de corte (artículo 9). En relevos, cada equipo entrega una sola bolsa. Usar la bolsa de vida no se considera asistencia externa. La bolsa no debe contener dinero, joyas, aparatos electrónicos de valor, documentos, medicamentos imprescindibles ni sustancias peligrosas: la organización responde de su custodia, pero no de esos objetos, salvo dolo o negligencia de la propia organización.']],
        ['6. Requisitos de admisión y capacidad para participar', ['Para participar es necesario: (a) tener entre 18 y 65 años, ambos incluidos, el 29 de octubre de 2027, por ser el límite de edad del seguro de accidentes de la prueba; (b) contar con la preparación física y la experiencia en carreras de montaña de larga distancia que exige la prueba —Ultra Trail Larre® no es una prueba de iniciación—; (c) aceptar expresamente este reglamento y el Código Cero (artículo 13); (d) declarar, con una casilla propia al inscribirse, que ningún profesional sanitario ha desaconsejado la participación y que se conocen los riesgos del artículo 12; y (e) aceptar la inclusión en el seguro de accidentes de la prueba (artículo 11).', 'Si su estado de salud cambia antes de la prueba, el participante no debe tomar la salida mientras no sea apto. No se exige certificado médico.', 'La organización puede anular la inscripción de quien no cumpla estos requisitos, falsee datos esenciales o suplante a otra persona, después de escucharle. Si el incumplimiento es atribuible al participante, la anulación no genera derecho a reembolso.']],
        ['7. Preinscripción e inscripción', ['El proceso tiene dos fases. La <strong>preinscripción</strong>, sin pago, se abrió el 1 de diciembre de 2026 a las 14:00 y <strong>se cierra el 1 de enero de 2027 a las 23:59</strong>, al abrirse la inscripción; desde entonces no se admiten preinscripciones. Admite una breve descripción personal, opcional, que no influye en la plaza; no hay reserva de dorsal ni carta de motivación. La preinscripción no garantiza ni reserva plaza: las 300 plazas se adjudican por orden de pago, al completar la inscripción. La <strong>inscripción</strong>, con pago, se abre el 2 de enero de 2027 a las 00:00 y <strong>se cierra el 30 de septiembre de 2027 a las 23:59</strong>, o antes si se agotan las plazas; la plaza se confirma al pagar.', 'La cuota de inscripción es de 185 € en modalidad individual y 135 € por participante en relevos (equipos de 3 o 4 personas), con el IVA incluido. El seguro de responsabilidad civil de la organización está incluido en la cuota. A la cuota se añaden dos conceptos obligatorios: los gastos de gestión, de 20,14 € en modalidad individual y 17,64 € por participante en relevos, con el IVA incluido, y el seguro de accidentes (artículo 11), de 12,00 € por participante. El precio total es de <strong>217,14 €</strong> en modalidad individual y de <strong>164,64 €</strong> por participante en relevos. El formulario muestra el desglose y el total antes de pagar. El DNI u otro documento identificativo se solicita al completar la inscripción, y es necesario para identificar a cada persona asegurada. Al tratarse de un servicio de ocio con fecha determinada, no hay derecho de desistimiento (artículo 103.l del Real Decreto Legislativo 1/2007).', 'La recogida del dorsal es personal: se exige el documento de identidad original y el material obligatorio completo. El lugar y el horario se comunican por correo electrónico a los inscritos antes de la prueba.']],
        ['8. Equipos de relevos', ['Cada integrante de un equipo de relevos se inscribe y paga individualmente, y debe cumplir los requisitos del artículo 6. El equipo se reparte libremente el recorrido, con un único dorsal y un único tracker que se entrega de un corredor al siguiente; lo obligatorio es que, en conjunto, el equipo pase por todos los controles.', 'La persona que gestione la inscripción del equipo actúa como interlocutora con la organización. Cada integrante responde de sus propios actos, salvo lo previsto en el apartado 10.8 para el tracker. Las sanciones deportivas por el incumplimiento de un integrante se aplican a todo el equipo.']],
        ['9. Tiempo límite, control de corte y descalificación', ['<strong>9.1. Tiempo límite.</strong> El tiempo máximo para completar la prueba es de <strong>60 horas</strong>, contadas desde la salida (viernes 29 de octubre de 2027, 14:00, Parque de La Florida, Vitoria-Gasteiz): la meta cierra el <strong>lunes 1 de noviembre de 2027 a la 1:00 de la madrugada</strong> (hora local). El control de corte se calcula sobre una velocidad media de referencia de 4 km/h; el tiempo límite de 60 horas deja margen sobre esa media. Durante la madrugada del domingo 31 se produce el cambio al horario de invierno; todos los tiempos se computan en horas transcurridas desde la salida y la organización publicará la hora oficial del corte.', 'Quien llegue a meta superado el tiempo límite queda fuera de clasificación. Desde el cierre de meta termina el dispositivo de la prueba, salvo la localización y atención de quien siga en el recorrido. Quien quede fuera de carrera y continúe lo hace como usuario particular.', '<strong>9.2. Control de corte.</strong> Control de corte en Cabredo, km 106,6. Hora límite de paso: <strong>sábado 30 de octubre de 2027, 16:40</strong> (26 h 40 min desde la salida), equivalente a una media de 4 km/h desde la salida. El participante que alcance el control fuera de ese horario queda fuera de carrera, entrega el dispositivo de seguimiento y es trasladado por la organización desde ese punto. En relevos, el corte se aplica al equipo.', '<strong>9.3. Descalificación.</strong> Son causas de descalificación: no pasar por algún control; recibir asistencia externa no permitida por el régimen de autosuficiencia; no seguir el recorrido oficial en su sentido y orden; incurrir en los supuestos de descalificación del artículo 5.4; <strong>incumplir el Código Cero</strong>; usar un vehículo u otro medio de transporte para avanzar en el recorrido, sin que afecte en relevos a quien no está corriendo su tramo; usar sustancias o métodos prohibidos (artículo 14); manipular el tracker; no auxiliar a una persona en peligro, pudiendo hacerlo sin riesgo propio; agredir, acosar o discriminar a otra persona, o causar daños intencionados; desobedecer una instrucción de seguridad; ceder el dorsal o el tracker fuera de lo permitido; y falsear datos de inscripción o de paso por los controles. La sanción se comunica con su motivo y puede reclamarse conforme al artículo 18.', '<strong>9.4. Dirección de carrera.</strong> Por razones de seguridad, la organización puede neutralizar, desviar, acortar, detener o suspender la prueba, y retirar a quien muestre signos evidentes de no poder continuar sin peligro. Sus instrucciones son de cumplimiento inmediato. Prevalecen siempre las órdenes de la autoridad y de los servicios de emergencia.']],
        ['10. Abandono, emergencias y tracker', ['<strong>10.1. Abandono.</strong> Quien abandone lo comunica de inmediato a la organización, para evitar una búsqueda innecesaria, y se dirige, si puede hacerlo con seguridad, a la localidad más próxima, por el track o por el itinerario más seguro. La organización traslada a los participantes retirados únicamente desde núcleos de población situados sobre el recorrido o en sus inmediaciones, nunca desde el monte.', '<strong>10.2. Emergencias.</strong> Quien esté lesionado, desorientado o en peligro, o no pueda llegar por sí mismo a una localidad, <strong>llama al 112 (SOS Deiak)</strong> e informa a la organización. En estos casos no tiene que llegar antes a una localidad para pedir ayuda. La evacuación corresponde a los servicios de emergencia; la organización no presta servicios de rescate. Todo participante debe auxiliar a quien esté en peligro, si puede hacerlo sin riesgo propio; la organización compensa ese tiempo en su tiempo de carrera.', '<strong>10.3. Coste.</strong> El coste de una evacuación que no cubra el seguro de accidentes del artículo 11, o que supere sus límites, corresponde al participante, salvo que la normativa de emergencias disponga otra cosa o que el coste sea imputable a la organización.', '<strong>10.4. Tracker.</strong> El dispositivo es propiedad de la organización o de su proveedor y se presta al participante solo para la prueba. El participante firma su recepción al recogerlo, lo lleva encendido, no lo manipula y responde de él desde que lo recibe hasta que lo reciben de vuelta la organización o el proveedor, también durante el envío. El seguimiento puede fallar o retrasarse: es una ayuda, no un servicio de rescate ni de vigilancia continua.', '<strong>10.5. Devolución del tracker.</strong> El participante lo entrega en mano a la organización en cuanto termina, se retira o queda fuera de carrera, y siempre antes del cierre de meta (lunes 1 de noviembre de 2027, 1:00). Si se retira, o sigue en el recorrido tras ese cierre, y no puede entregarlo en mano, avisa a la organización lo antes posible y lo envía, a su cargo y con número de seguimiento, a la dirección que esta le indique, de modo que <strong>llegue como máximo el miércoles 3 de noviembre de 2027</strong>. Si una emergencia médica se lo impide, puede hacerlo otra persona en su nombre. Dejarlo en un control, en un alojamiento o a otra persona sin autorización de la organización no equivale a devolverlo.', '<strong>10.6. Retraso en la devolución.</strong> Quien no devuelve el tracker conforme al apartado 10.5 abona: (a) una penalización de <strong>0,50 € más IVA (0,605 €) por dispositivo y día natural</strong>, desde el 4 de noviembre de 2027 hasta el día en que se recibe y, como máximo, hasta el 1 de diciembre de 2027; y (b) los gastos justificados de localizarlo, recogerlo y enviarlo al proveedor.', '<strong>10.7. Pérdida, sustracción, rotura o falta de devolución.</strong> Si el tracker se pierde, es sustraído o se rompe mientras el participante responde de él, o si no se ha devuelto <strong>el 1 de diciembre de 2027</strong>, el participante abona su coste de reposición, de <strong>95,00 € más IVA (114,95 €) por dispositivo</strong>, además de las cantidades del apartado 10.6 que se hayan generado. No responde del desgaste por el uso normal, de las averías propias del dispositivo ni de los daños imputables a la organización o al proveedor. Si el tracker aparece después y el proveedor devuelve su coste a la organización, esta se lo reembolsa al participante.', '<strong>10.8. Pago y equipos de relevos.</strong> Los importes de los apartados 10.6 y 10.7 trasladan al participante, sin recargo, lo que el proveedor factura a la organización o lo que esta paga por esa causa. No forman parte del precio de la inscripción y solo se pagan si se da el caso. La organización los comunica por correo electrónico con su justificante, y el participante los abona, o presenta alegaciones, en los 10 días naturales siguientes. Si la prueba cambia de fecha, los plazos de estos apartados se desplazan los mismos días. En relevos, todos los integrantes del equipo responden de forma solidaria: la organización puede reclamar el importe completo a cualquiera de ellos.']],
        ['11. Salud y seguros de los participantes', ['<strong>11.1. Seguros de la prueba.</strong> La organización, como tomadora, contrata para la prueba dos seguros: uno de responsabilidad civil y otro de accidentes. Los contrata con la mediación de Belsue Mediación de Seguros, S.L., empresa con domicilio en Zaragoza. Belsue es la mediadora; quien asume la cobertura es la aseguradora de cada póliza. En cuanto se emitan las pólizas, y siempre antes de la prueba, la organización publica en este artículo la aseguradora y el número de cada una, y lo comunica por correo electrónico a los inscritos.', '<strong>11.2. Seguro de responsabilidad civil, incluido con el dorsal.</strong> Cubre, con los límites y en los términos de su póliza, los daños causados a terceros de los que la organización sea civilmente responsable por la celebración de la prueba. No tiene coste añadido. No cubre los daños que el participante cause a otras personas por su propia culpa: de esos responde él. El participante no tiene que contratar ni acreditar un seguro de responsabilidad civil propio, aunque puede tenerlo si lo desea.', '<strong>11.3. Seguro de accidentes, obligatorio.</strong> Todo participante debe quedar incluido en el seguro de accidentes de la prueba, <strong>aunque tenga licencia federativa de montaña o una póliza privada</strong>. Ni la licencia ni otro seguro lo sustituyen. Cuesta 12,00 € por participante, que se suman a la cuota. Al inscribirse, el participante marca la casilla de aceptación, que nunca aparece marcada de antemano. Con ella acepta por escrito ser persona asegurada, también para el caso de fallecimiento, y conoce que sus datos se comunican a la mediadora y a la aseguradora para asegurarlo. <strong>Quien no marca la casilla no puede completar la inscripción ni participar.</strong>', '<strong>11.4. Qué cubre el seguro de accidentes.</strong> Cubre los accidentes sufridos durante la participación en la prueba, con las prestaciones, los límites y las exclusiones de su póliza. La organización toma como referencia las prestaciones mínimas del anexo del Real Decreto 849/1993, de 4 de junio, sobre el seguro obligatorio deportivo. Un seguro de accidentes no cubre las enfermedades ni cualquier problema de salud, salvo que la póliza lo indique.', '<strong>11.5. Cuándo hay cobertura.</strong> La inscripción confirmada incluye al participante en los seguros de la prueba, pero la cobertura solo se aplica durante la prueba, en el periodo que fija cada póliza. No cubre los entrenamientos ni los desplazamientos para acudir a ella, salvo que la póliza lo indique.', '<strong>11.6. Condiciones de las pólizas.</strong> La organización envía por correo electrónico a los inscritos las coberturas, los límites y las exclusiones de cada póliza en cuanto se emita, y siempre antes de la prueba. Facilita una copia a quien la solicite en <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>.', '<strong>11.7. En caso de accidente.</strong> El participante llama al 112 si hay una urgencia, avisa a la organización en cuanto le sea posible y sigue el protocolo de asistencia que recibe por correo antes de la prueba.', '<strong>11.8. Residentes fuera de España y relevos.</strong> Estas reglas se aplican por igual a los participantes que residan fuera de España y a cada integrante de un equipo de relevos. La Tarjeta Sanitaria Europea no sustituye al seguro de accidentes.', '<strong>11.9. Seguro de cancelación.</strong> A la fecha de apertura de las inscripciones, el 2 de enero de 2027, la inscripción no incluye un seguro de cancelación. La organización lo ofrecerá a la mayor brevedad posible, conforme al apartado 17.4.', '<strong>11.10. Recomendación médica.</strong> Se recomienda un reconocimiento médico previo adecuado al esfuerzo de la prueba.']],
        ['12. Asunción de riesgos y responsabilidad de la organización', ['<strong>12.1. Riesgos propios de la prueba.</strong> Ultra Trail Larre® es una prueba exigente, con riesgos graves que la organización no puede eliminar: caídas, desprendimientos, desorientación, agotamiento, falta de sueño, deshidratación, hipotermia, golpe de calor, tormentas, viento, niebla, frío, tráfico, animales, zonas sin cobertura y demora de los servicios de rescate. <strong>Pueden causar lesiones graves o la muerte.</strong> El participante declara conocerlos y los asume de forma libre, informada y voluntaria.', '<strong>12.2. Qué aporta la organización.</strong> El dispositivo de seguridad y sanitario que exijan las autorizaciones, el seguimiento por tracker, los controles, los seguros del artículo 11 y la información necesaria para participar. No aporta guía, acompañamiento, vigilancia continua ni rescate.', '<strong>12.3. De qué no responde.</strong> La organización no responde de los daños que resulten de los riesgos propios de la prueba, de la conducta o las decisiones del propio participante, de terceros ajenos a la organización, de fuerza mayor o de caso fortuito, siempre que no exista una acción u omisión imputable a la organización.', '<strong>12.4. Concurrencia.</strong> Si el participante contribuye al daño —por ejemplo, al incumplir este reglamento, ignorar una instrucción o continuar pese a no estar en condiciones—, la indemnización se reduce en la proporción que corresponda.', '<strong>12.5. Daños a terceros.</strong> El participante responde de los daños que cause por su culpa a otras personas, bienes, ganado o entorno. Si la organización tiene que pagar por ellos, puede reclamárselos en la parte que le sea imputable.', '<strong>12.6. Alcance.</strong> Los seguros del artículo 11 cubren únicamente lo que establecen sus pólizas. Nada de lo dispuesto en este reglamento excluye ni limita la responsabilidad de la organización por la muerte, las lesiones u otros daños que cause por acción u omisión, ni los derechos que la ley reconoce a los consumidores.']],
        ['13. Código Cero', ['Lo que entra con el corredor en el monte, sale con él. Queda prohibido abandonar cualquier residuo en el recorrido. El incumplimiento, constatado por la organización o en un control, <strong>se sanciona con la descalificación</strong>. En relevos, se descalifica al equipo.']],
        ['14. Conducta deportiva y dopaje', ['Se exige en todo momento juego limpio, respeto a los demás participantes, a las personas y al ganado que se encuentren en el recorrido, y al entorno natural por el que transcurre la prueba. Queda prohibido recibir ayuda externa no permitida por el régimen de autosuficiencia y el uso de sustancias o métodos prohibidos por la normativa antidopaje aplicable al deporte. La organización podrá excluir o descalificar a cualquier participante con una sanción antidopaje vigente impuesta por un organismo competente.']],
        ['15. Derechos de imagen', ['<strong>15.1.</strong> La prueba se celebra en espacios abiertos, y la organización, sus colaboradores y los medios de comunicación toman fotografías y vídeo. La organización puede difundir imágenes generales en las que los participantes aparezcan de forma accesoria.', '<strong>15.2.</strong> Para usar imágenes en las que el participante sea protagonista o se le identifique, la organización necesita su autorización. Se presta de forma gratuita con una casilla propia y opcional al inscribirse, y alcanza la web, las redes sociales y los materiales de difusión de Ultra Trail Larre® y Musubigara®, en esta edición y en las siguientes. Ceder esas imágenes a un patrocinador para su propia publicidad exige otra autorización.', '<strong>15.3.</strong> No conceder o retirar la autorización no afecta a la inscripción, al dorsal ni a la clasificación.', '<strong>15.4.</strong> La autorización puede retirarse en cualquier momento escribiendo a <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>. Desde entonces, la organización no usará esas imágenes en publicaciones nuevas y las retirará de sus canales. No responde del uso que hagan por su cuenta los medios de comunicación, el público u otros participantes, ni puede garantizar que la persona no aparezca en tomas colectivas.']],
        ['16. Modificación, suspensión, aplazamiento y cancelación de la prueba', ['<strong>16.1. Modificaciones.</strong> La organización puede modificar el recorrido, los controles, los horarios o el formato por motivos de seguridad, meteorología adversa, aviso oficial naranja o rojo, estado del terreno, obras, exigencia de una autoridad o de un titular de terrenos, o fuerza mayor. Lo comunica a los inscritos cuanto antes. Estos cambios no dan derecho a reembolso si no alteran de forma sustancial la prueba contratada.', '<strong>16.2. Cambios sustanciales antes de la salida.</strong> Son sustanciales, entre otros, el cambio de fecha, el traslado de la salida fuera de Vitoria-Gasteiz, la supresión de la modalidad contratada y una reducción relevante de la distancia. El participante puede aceptar el cambio o darse de baja, con las opciones del apartado 16.3 según la fecha del aviso. El aviso indica un plazo suficiente para decidir. Mientras no comunique su baja, la inscripción se mantiene con las nuevas condiciones.', '<strong>16.3. Cancelación por la organización.</strong> Si la organización cancela la prueba antes del 1 de mayo de 2027, devuelve a cada participante inscrito el importe íntegro que haya pagado, incluidos los gastos de gestión y el seguro de accidentes. Si la cancela a partir de esa fecha, también por falta de autorización o fuerza mayor, <strong>cada participante elige</strong> entre la devolución de ese mismo importe íntegro o un bono del mismo valor para la siguiente edición.', 'El participante comunica su elección por correo electrónico en los 30 días siguientes al aviso de cancelación. Si no responde en ese plazo, recibe el bono; el aviso de cancelación lo indica de forma destacada. La devolución se hace por el mismo medio de pago, en un máximo de 30 días desde que el participante la elige. Si la siguiente edición no se celebra, el bono se reembolsa íntegramente.', '<strong>16.4. Suspensión en carrera.</strong> Si, dada la salida, la prueba se acorta, se neutraliza o se suspende por una causa del apartado 16.1 ajena a la organización, no se devuelve la parte de la cuota que corresponda a los servicios ya prestados o a los gastos ya comprometidos para la prueba. La organización decide si hay clasificación y cómo se calcula.', '<strong>16.5. Otros gastos.</strong> Si la causa no es imputable a la organización, esta no abona viajes, alojamiento ni otros gastos del participante. Este artículo se entiende sin perjuicio de los derechos que la normativa de consumidores reconozca a los participantes.']],
        ['17. Bajas, reembolsos y cesión del dorsal', ['<strong>17.1. Regla general.</strong> La cuota no se devuelve en caso de baja del participante, salvo por las causas médicas del apartado 17.2, en los casos de los artículos 16 y 20.2 y en los que establezca la ley. La plaza queda reservada y la organización asume gastos en función del número de inscritos.', '<strong>17.2. Causas médicas.</strong> Solo dan derecho a devolución las siguientes causas, surgidas o agravadas después de la inscripción, que impidan participar en la fecha de la prueba: (a) fractura ósea, o rotura muscular, tendinosa o ligamentosa; (b) intervención quirúrgica u hospitalización; (c) enfermedad grave diagnosticada después de la inscripción; y (d) embarazo. La lista es cerrada: no dan derecho a devolución otras dolencias, la falta de preparación ni las causas laborales o personales.', 'En los casos (a), (b) y (c) se devuelve el <strong>50 % de la cuota</strong>, si se solicita hasta el <strong>15 de octubre de 2027</strong> incluido. En el caso (d) se devuelve el <strong>100 % de la cuota</strong>, si se solicita antes de la salida. En ningún caso de este apartado se devuelven los gastos de gestión. El importe del seguro de accidentes solo se devuelve si la aseguradora lo reembolsa a la organización, y por la misma cantidad que reembolse.', 'La solicitud se envía a <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> con un justificante firmado por un profesional sanitario colegiado, que indique su número de colegiado, la fecha, la letra de este apartado que corresponde y que la persona no puede participar. No hay que enviar informes ni más detalles clínicos. El justificante se usa solo para resolver la solicitud, con el consentimiento expreso de quien lo envía, y se borra 30 días después de resolverla. Si alguien envía informes o diagnósticos, la organización los borra y pide un justificante sin ese detalle.', '<strong>17.3. Cesión del dorsal.</strong> Hasta el 30 de septiembre de 2027, incluido, el participante puede solicitar la cesión de su inscripción a otra persona, en la misma modalidad. La organización no devuelve la cuota a quien cede. La nueva persona abona 20 € en total por el cambio, con el IVA incluido, sin gastos de gestión ni seguros añadidos.', 'La cesión se solicita escribiendo a <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a> y solo es válida cuando la organización la confirma por escrito. La nueva persona debe cumplir los requisitos del artículo 6, aceptar este reglamento y aceptar su inclusión en el seguro de accidentes (artículo 11). Queda prohibido ceder o vender una inscripción fuera de este procedimiento; hacerlo supone la anulación del dorsal sin reembolso. La organización no interviene en el pago entre particulares.', '<strong>17.4. Seguro de cancelación del participante.</strong> A la fecha de apertura de las inscripciones, <strong>la inscripción no incluye un seguro de cancelación, que tampoco puede contratarse a través del formulario</strong>. La organización lo ofrecerá a la mayor brevedad posible e informará por correo electrónico a todos los inscritos del precio, las causas cubiertas, las exclusiones, el plazo y la forma de contratarlo. Será siempre voluntario. El precio, las coberturas y la aceptación de cada solicitud corresponden a la aseguradora. Que aún no esté disponible no da derecho a cancelar la inscripción ni a recuperar la cuota. Mientras tanto, solo se aplican las devoluciones del artículo 16, de los apartados 17.2 y 20.2 y las que establezca la ley.']],
        ['18. Clasificación, reclamaciones y consumo', ['<strong>18.1. Reclamaciones deportivas.</strong> La clasificación se publica con carácter provisional. Las reclamaciones sobre la clasificación, los tiempos o las sanciones se presentan por escrito, a través del contacto oficial, en los 15 días siguientes a la publicación de la clasificación provisional. La organización resuelve de forma motivada, después de escuchar al participante.', '<strong>18.2. Otras reclamaciones.</strong> Las relativas al contrato, al pago, a los daños o a los datos personales no están sujetas al plazo anterior, sino al que fije la ley. Se presentan en <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>. La organización entrega un justificante con una clave de identificación y responde en un máximo de 15 días.', '<strong>18.3. Hojas de reclamaciones.</strong> Están a disposición de quien las pida en ese mismo correo, en euskera y en castellano. El consumidor puede acudir también a Kontsumobide-Instituto Vasco de Consumo, al organismo de consumo de su lugar de residencia y a los tribunales, sin tener que agotar antes la vía de este artículo.']],
        ['19. Protección de datos y propiedad intelectual', ['El responsable del tratamiento es Ignacio Martín Sanz Arana, con los datos del artículo 2. Los datos de la inscripción se usan para gestionar la inscripción, el cobro, los seguros, los controles, la clasificación y las comunicaciones necesarias sobre la prueba. La <a href="{priv}">política de privacidad</a> detalla la base jurídica, los destinatarios y los plazos de cada uso. Durante la prueba, la organización sigue por GPS la posición de cada dorsal para apoyar la seguridad y comprobar los controles; el seguimiento puede fallar y no es un servicio de rescate. El mapa público muestra el dorsal, y el nombre solo con autorización del participante. La clasificación publica nombre, apellidos, dorsal, equipo, modalidad, categoría, tiempo y puesto. El participante puede oponerse a figurar en el mapa público o en la clasificación publicada. La organización puede conservar y usar los datos necesarios para acreditar lo aceptado y para formular o defender reclamaciones.', 'La autorización de uso de la imagen se rige por el artículo 15. Con la casilla opcional del formulario, el participante puede dar además su consentimiento (artículo 6.1.a del RGPD) para recibir por correo electrónico novedades de próximas ediciones de Ultra Trail Larre®, conforme al artículo 21 de la Ley 34/2002 (LSSI). La organización solo enviará estos correos a quien haya marcado la casilla. Cada envío incluirá una forma sencilla de darse de baja, y la baja también puede pedirse en cualquier momento escribiendo a <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>. El nombre y el correo para las novedades se conservan hasta que el participante se da de baja. Retirar este consentimiento no afecta a la inscripción.', 'El participante puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a <a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>. Si no queda satisfecho, puede reclamar ante la Agencia Española de Protección de Datos (www.aepd.es). Para todo lo demás —destinatarios, transferencias internacionales y plazos de conservación— se aplica la <a href="{priv}">política de privacidad</a>.', 'Los textos, el recorrido, los logotipos y demás contenidos de este reglamento y de la web, así como la marca Ultra Trail Larre®, se rigen por el <a href="{aviso}">aviso legal</a>.']],
        ['20. Aceptación, modificaciones del reglamento y legislación aplicable', ['<strong>20.1. Aceptación.</strong> Al completar la inscripción, el participante acepta la versión de este reglamento vigente en ese momento, que recibe con su correo de confirmación. La organización conserva la prueba de la versión, la fecha y las casillas marcadas.', '<strong>20.2. Cambios posteriores.</strong> Después de la inscripción, la organización solo puede modificar este reglamento por exigencia legal, administrativa o de una aseguradora, por seguridad, por las causas del apartado 16.1, para corregir errores evidentes o para fijar los datos que este texto deja pendientes. Lo publica en ultratraillarre.org y lo comunica por correo electrónico a los inscritos con antelación razonable, salvo urgencia por seguridad, indicando qué cambia y por qué. Si el cambio perjudica de forma relevante al participante, este puede darse de baja, en el plazo que indique el aviso, con las opciones del apartado 16.3 según su fecha. Ningún cambio aumenta el precio ya pagado.', '<strong>20.3. Idiomas.</strong> El reglamento se publica en castellano, euskera e inglés. Si hay diferencias, se aplica la versión en castellano, salvo que la del idioma en que se inscribió el participante le sea más favorable.', '<strong>20.4. Nulidad parcial.</strong> Si una cláusula se declara nula, el resto del reglamento sigue vigente.', '<strong>20.5. Ley y tribunales.</strong> Este reglamento se rige por la legislación española, sin privar al consumidor residente en otro país de la protección imperativa de su ley. Si el participante es consumidor, son competentes los tribunales que fije la ley, incluidos los de su domicilio. En los demás casos, los de Vitoria-Gasteiz.']]
      ]
    }
  }
};
