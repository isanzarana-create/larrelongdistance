// Política de privacidad (versión 2.0) e información básica de los formularios (art. 13 RGPD y art. 11 LOPDGDD).
// Manda el castellano. EU: primera pasada técnica, pendiente de la revisión final de Ignacio.
// Un párrafo puede ser texto, una tabla { h: [cabeceras], r: [[celdas]] } o una lista { l: [puntos] }.
import { PRIV_VERSION } from '../../netlify/functions/_lib/legal.mjs';

const NIF = '72752567W';
const DOM = 'Ricardo Sacristán 38, 01008';
const M = '<a href="mailto:ignacio@musubigara.org">ignacio@musubigara.org</a>';
const AEPD = '<a href="https://www.aepd.es/">www.aepd.es</a>';

export default {
  es: {
    version: `Versión ${PRIV_VERSION}`,
    priv: {
      title: 'Política de privacidad',
      metaDesc: 'Política de privacidad de Ultra Trail Larre®: qué datos tratamos, para qué, con qué base jurídica, quién los recibe y cuánto tiempo los guardamos.',
      date: '31 de diciembre de 2026',
      sections: [
        ['1. Responsable del tratamiento', [
          `<strong>Responsable:</strong> Ignacio Martín Sanz Arana, organizador de Ultra Trail Larre® bajo la marca Musubigara® («la organización»).<br><strong>NIF:</strong> ${NIF}<br><strong>Domicilio:</strong> ${DOM}, Vitoria-Gasteiz (Álava), España.<br><strong>Correo electrónico:</strong> ${M}`,
          'La organización no ha designado delegado de protección de datos porque no está obligada a ello. Puedes escribir directamente a ese correo.']],
        ['2. Lo esencial', [{ l: [
          'Usamos tus datos para organizar la prueba, atenderte, cumplir la ley y defendernos si hay una reclamación.',
          'No vendemos tus datos ni entregamos listados a patrocinadores.',
          'La imagen, tu nombre en el mapa, las novedades por correo y los avisos por WhatsApp son opcionales y no influyen en tu plaza.',
          `Puedes ejercer tus derechos escribiendo a ${M}.`] }]],
        ['3. Qué datos tratamos, para qué y con qué base jurídica', [
          '<strong>3.1. Preinscripción</strong>',
          { h: ['Para qué', 'Datos', 'Base jurídica'], r: [
            ['Gestionar tu solicitud, la fase de inscripción y los avisos sobre tu plaza', 'Modalidad, equipo, nombre, apellidos, edad, sexo, correo, teléfono, si estás federado y en qué federación, código, idioma, fecha y hora', 'Medidas previas al contrato que tú solicitas (art. 6.1.b RGPD)'],
            ['Conocerte mejor', 'Referencias, descripción personal y observaciones, si quieres darlas', 'Tu consentimiento (art. 6.1.a RGPD)'],
            ['Enviarte avisos por WhatsApp e invitarte a la comunidad', 'Nombre y teléfono', 'Tu consentimiento, con casilla propia (art. 6.1.a RGPD)'],
            ['Darte un código de descuento en merchandising', 'Correo, código y si se ha canjeado', 'Tu solicitud (art. 6.1.b RGPD)']] },
          'Si te preinscribiste antes de esta versión, lo hiciste con tu consentimiento. Lo seguimos respetando y puedes retirarlo cuando quieras.',
          '<strong>3.2. Inscripción y participación</strong>',
          { h: ['Para qué', 'Datos', 'Base jurídica'], r: [
            ['Tramitar la inscripción, el cobro, el dorsal, los cambios, las bajas y la cesión', 'Modalidad, equipo, nombre, apellidos, DNI, NIE o pasaporte, fecha de nacimiento, sexo, país, correo, teléfono, club si lo indicas, importe, método y referencia del pago', 'Contrato de inscripción (art. 6.1.b RGPD)'],
            ['Entregarte la camiseta', 'Talla y corte', 'Contrato (art. 6.1.b RGPD)'],
            ['Contratar el seguro de accidentes y, si lo pides, el de cancelación', 'Nombre, apellidos, documento y fecha de nacimiento', 'Contrato (art. 6.1.b RGPD)'],
            ['Facturar y llevar la contabilidad', 'Identificación, importe y datos del pago', 'Obligación legal (art. 6.1.c RGPD)'],
            ['Avisar a tu contacto si te ocurre algo', 'Nombre y teléfono de esa persona', 'Interés legítimo en proteger tu seguridad (art. 6.1.f RGPD)'],
            ['Saber qué canales de difusión funcionan', '«¿Cómo nos has conocido?», si quieres responder', 'Tu consentimiento (art. 6.1.a RGPD)'],
            ['Darte un código de descuento en merchandising', 'Correo, código y si se ha canjeado', 'Tu solicitud (art. 6.1.b RGPD)'],
            ['Enviarte por correo novedades de próximas ediciones', 'Nombre y correo', 'Tu consentimiento, con casilla propia (arts. 6.1.a RGPD y 21 LSSI)']] },
          'El pago se hace en la página de Stripe. La organización no ve ni guarda el número completo de tu tarjeta ni los datos de tu cuenta. Puede recibir la marca y las cuatro últimas cifras.',
          '<strong>3.3. Seguimiento GPS y clasificación</strong>',
          { h: ['Para qué', 'Datos', 'Base jurídica'], r: [
            ['Apoyar la seguridad de la prueba y comprobar controles y tiempos', 'Dorsal, posición y hora, desde la entrega del dispositivo hasta su devolución', 'Contrato (art. 6.1.b RGPD)'],
            ['Mostrar la carrera en un mapa público', 'Dorsal y posición', 'Interés legítimo en difundir la prueba (art. 6.1.f RGPD)'],
            ['Mostrar además tu nombre en el mapa', 'Nombre', 'Tu consentimiento, con casilla propia (art. 6.1.a RGPD)'],
            ['Publicar la clasificación', 'Nombre, apellidos, dorsal, equipo, modalidad, categoría, tiempo y puesto', 'Interés legítimo en publicar los resultados deportivos (art. 6.1.f RGPD)']] },
          'Puedes oponerte a aparecer en el mapa público o en la clasificación publicada. La organización seguirá viendo tu posición durante la prueba. En relevos, el dispositivo se asigna al equipo.',
          'El GPS es una ayuda, no un servicio de rescate. Depende de la cobertura, la batería y el terreno, y puede fallar o mostrar una posición con retraso. No sustituye tus obligaciones de seguridad ni la llamada al 112.',
          '<strong>3.4. Fotografías y vídeos</strong>',
          { h: ['Para qué', 'Datos', 'Base jurídica'], r: [
            ['Informar de la prueba con planos generales en los que apareces de forma accesoria', 'Imagen', 'Interés legítimo (art. 6.1.f RGPD) y art. 8.2 de la Ley Orgánica 1/1982'],
            ['Usar imágenes en las que eres protagonista o se te identifica, en la web, las redes y los materiales de Ultra Trail Larre® y Musubigara®, en esta edición y en las siguientes', 'Imagen y voz', 'Tu consentimiento, con casilla propia (art. 6.1.a RGPD)']] },
          'No dar este permiso, o retirarlo, no afecta a tu inscripción. Si lo retiras, eliminaremos esas imágenes de nuestros canales y no las usaremos en publicaciones nuevas.',
          'Los medios de comunicación, el público y otros participantes que tomen imágenes por su cuenta responden de su propio uso. Si nos lo pides, trasladaremos tu solicitud a quienes hayan recibido las imágenes de nosotros, cuando sea posible.',
          '<strong>3.5. Datos de salud</strong>',
          'No pedimos tu historial médico. No escribas información de salud en los campos de texto libre: si lo haces, la borraremos cuando la detectemos.',
          { h: ['Para qué', 'Datos', 'Base jurídica'], r: [
            ['Resolver una devolución por causa médica', 'Justificante con la letra del art. 17.2 del reglamento, sin informes ni diagnósticos', 'Contrato (art. 6.1.b) y consentimiento explícito (art. 9.2.a RGPD)'],
            ['Cuidar de tu seguridad como voluntario confirmado', 'Alergias o información médica que decidas dar', 'Consentimiento explícito (arts. 6.1.a y 9.2.a RGPD)'],
            ['Atender una emergencia en la que no puedas consentir', 'Los imprescindibles', 'Interés vital (arts. 6.1.d y 9.2.c RGPD)']] },
          'Recibir un dato de salud no significa que la organización valore tu aptitud física ni que preste un servicio médico. Declarar que puedes participar es responsabilidad tuya (art. 6 del reglamento).',
          '<strong>3.6. Voluntariado</strong>',
          { h: ['Para qué', 'Datos', 'Base jurídica'], r: [
            ['Recibir tu solicitud y asignarte puesto y horario', 'Nombre, apellidos, móvil, correo, población, declaración de mayoría de edad, talla y corte, experiencia, formación, vehículo y carné, disponibilidad, preferencias e idiomas', 'Medidas previas y relación de voluntariado que solicitas (art. 6.1.b RGPD)'],
            ['Asegurarte, solo si te confirmamos', 'DNI, NIE o pasaporte y fecha de nacimiento', 'Relación de voluntariado (art. 6.1.b RGPD)'],
            ['Avisar a tu contacto de emergencia, solo si te confirmamos', 'Nombre y teléfono de esa persona', 'Interés legítimo (art. 6.1.f RGPD)'],
            ['Difundir tu imagen', 'Imagen', 'Tu consentimiento, con casilla propia (art. 6.1.a RGPD)']] },
          '<strong>3.7. Contacto y colaboraciones</strong>',
          { h: ['Para qué', 'Datos', 'Base jurídica'], r: [
            ['Atender tu consulta por correo, teléfono o WhatsApp', 'Datos de contacto y contenido del mensaje', 'Tu solicitud (art. 6.1.b RGPD) o interés legítimo en responderte (art. 6.1.f RGPD)'],
            ['Estudiar una colaboración', 'Entidad, nombre, cargo, correo, tipo de colaboración y mensaje', 'Medidas previas (art. 6.1.b RGPD) o interés legítimo en la relación profesional (arts. 6.1.f RGPD y 19 LOPDGDD)']] },
          'Si sigues nuestro canal de WhatsApp o nuestra cuenta de Instagram, esas plataformas tratan tus datos según sus propias políticas.',
          '<strong>3.8. Seguridad, prueba y defensa</strong>',
          { h: ['Para qué', 'Datos', 'Base jurídica'], r: [
            ['Evitar envíos automáticos, fraudes y bloqueos de plazas', 'Código derivado de tu dirección IP, hora e intentos', 'Interés legítimo en proteger la web (art. 6.1.f RGPD)'],
            ['Alojar la web y resolver fallos', 'Dirección IP y datos técnicos en los registros del proveedor', 'Interés legítimo (art. 6.1.f RGPD)'],
            ['Demostrar qué aceptaste y cuándo', 'Fecha, versión de esta política y casillas marcadas', 'Obligación legal de acreditarlo (arts. 5.2, 6.1.c y 7.1 RGPD)'],
            ['Formular, ejercer o defender reclamaciones', 'Los necesarios en cada caso, incluidos datos GPS, comunicaciones y, si es imprescindible, de salud', 'Interés legítimo (art. 6.1.f) y, para datos de salud, art. 9.2.f RGPD']] },
          'Cuando usamos el interés legítimo, hemos valorado que el uso es previsible y limitado y que no prevalece sobre tus derechos. Puedes pedir un resumen de esa valoración y oponerte.']],
        ['4. Datos obligatorios y veracidad', [
          'Los campos con asterisco son necesarios. Sin ellos no podemos tramitar tu solicitud, asegurarte ni entregarte el dorsal. Los demás son opcionales.',
          'Los datos que nos des deben ser tuyos, ciertos y estar al día. Avísanos si cambian. Dar datos falsos puede impedir tu participación o la cobertura de los seguros, con los efectos previstos en el reglamento y en cada póliza.']],
        ['5. Datos de otras personas', [
          'Antes de darnos los datos de tu contacto de emergencia, infórmale y enséñale esta política. Solo usaremos su nombre y su teléfono si ocurre algo. Esa persona tiene los mismos derechos que tú.',
          'Cada integrante de un equipo de relevos debe inscribirse por sí mismo. No inscribas a otra persona sin su autorización.']],
        ['6. Quién recibe tus datos', [
          '<strong>6.1. Proveedores que trabajan por cuenta de la organización</strong>',
          { h: ['Proveedor', 'Servicio', 'Lugar y garantía'], r: [
            ['Netlify, Inc.', 'Alojamiento de la web, formularios y almacenamiento', 'Estados Unidos. Marco de Privacidad de Datos UE-EE. UU. y, de respaldo, cláusulas contractuales tipo'],
            ['Plus Five Five, Inc. (Resend)', 'Envío de correos', 'Estados Unidos. Marco de Privacidad de Datos y cláusulas contractuales tipo'],
            ['Google Ireland Limited (Google Workspace)', 'Correo y hojas de cálculo', 'Unión Europea y Estados Unidos. Marco de Privacidad de Datos y cláusulas contractuales tipo'],
            ['Supabase Pte. Ltd.', 'Base de datos de gestión interna, donde se ven avisos y mensajes', 'Alojada en Fráncfort (Alemania). Posible acceso desde Singapur y Estados Unidos, con cláusulas contractuales tipo'],
            ['Stripe Payments Europe, Limited', 'Gestión de los pagos', 'Irlanda. Transferencias a Estados Unidos con Marco de Privacidad de Datos y cláusulas contractuales tipo'],
            ['Berein Internet, S.L. (TicketBAI WS)', 'Emisión y envío de las facturas a la Hacienda Foral de Álava y al participante', 'Vitoria-Gasteiz (España)'],
            ['Proveedor del seguimiento GPS', 'Dispositivos, mapa y tiempos', 'Aún sin contratar. Lo identificaremos aquí antes de entregarle ningún dato']] },
          '<strong>6.2. Entidades que deciden por su cuenta sobre tus datos</strong>',
          { h: ['Destinatario', 'Motivo'], r: [
            [`Stripe, para prevenir el fraude y cumplir sus obligaciones; tu banco, Bizum u otro método que elijas`, 'Pago'],
            ['Belsue Mediación de Seguros, S.L. y la aseguradora que emita cada póliza, que te identificaremos antes de contratarla', 'Contratación y gestión de los seguros'],
            ['Servicios de emergencia, sanitarios y de rescate', 'Atención en caso de accidente'],
            ['Administración tributaria, autoridades que autorizan la prueba, juzgados y policía', 'Obligación legal'],
            ['Abogados, peritos y aseguradoras de responsabilidad civil', 'Gestión de un accidente o una reclamación'],
            ['WhatsApp Ireland Limited y Meta Platforms Ireland Limited', 'Solo si usas WhatsApp o Instagram para relacionarte con nosotros, o si autorizas publicar tu imagen en redes'],
            ['Cualquier persona que consulte la web', 'Clasificación, mapa público e imágenes, en los términos del apartado 3']] }]],
        ['7. Transferencias internacionales', [
          'Algunos proveedores pueden tratar datos en Estados Unidos o Singapur, con las garantías indicadas en el apartado 6.1 (arts. 45 y 46 RGPD). Puedes pedirnos una copia de esas garantías.']],
        ['8. Cuánto tiempo conservamos tus datos', [
          { h: ['Datos', 'Plazo de uso', 'Después'], r: [
            ['Preinscripción que no acaba en inscripción', 'Hasta el 15 de noviembre de 2027', 'Se borran'],
            ['Inscripción iniciada y no pagada', '7 días', 'Se borran'],
            ['Inscripción pagada, incluida la prueba de lo aceptado', 'Hasta cerrar la edición y sus reclamaciones', 'Bloqueados 5 años desde la prueba (art. 1964 del Código Civil)'],
            ['Facturas y contabilidad', '6 años (art. 30 del Código de Comercio)', 'Se borran'],
            ['Contacto de emergencia', '30 días después de la prueba', 'Se borra'],
            ['Posiciones GPS', '30 días después de la clasificación definitiva', 'Se borran'],
            ['Clasificación', 'Mientras se mantenga el histórico deportivo', 'Se oculta tu nombre si procede tu oposición'],
            ['Justificante médico', '30 días después de resolver la solicitud', 'Se borra; queda solo la decisión'],
            ['Voluntariado', 'Hasta liquidar el seguro', 'Bloqueados 5 años'],
            ['Salud de voluntarios', 'Hasta el final de la prueba', 'Se borran en 30 días'],
            ['Imágenes', 'Hasta que retires tu permiso o dejen de ser útiles', 'Se borran'],
            ['Novedades y WhatsApp', 'Hasta que te des de baja', 'Prueba del permiso y de la baja, bloqueada 3 años'],
            ['Consultas y colaboraciones', '12 meses desde el último contacto', 'Se borran, salvo que haya contrato'],
            ['Solicitudes de derechos', 'Hasta resolverlas', 'Bloqueadas 3 años'],
            ['Código derivado de la IP', '24 horas', 'Se borra en la limpieza diaria siguiente']] },
          'Si hay un accidente, una reclamación, un impago o un procedimiento, conservaremos los datos necesarios hasta que termine de forma definitiva, aunque el plazo de la tabla sea menor.',
          '«Bloqueados» significa que solo pueden usarse para ponerlos a disposición de jueces, fiscales o administraciones, y para exigir o atender responsabilidades (art. 32 LOPDGDD).']],
        ['9. Tus derechos', [
          { h: ['Derecho', 'Qué puedes pedir'], r: [
            ['Acceso', 'Saber qué datos tenemos y recibir una copia'],
            ['Rectificación', 'Corregir los que estén mal'],
            ['Supresión', 'Que los borremos'],
            ['Oposición', 'Que dejemos de usarlos cuando nos basamos en un interés legítimo'],
            ['Limitación', 'Que los conservemos sin usarlos'],
            ['Portabilidad', 'Recibirlos en un formato que puedas llevar a otro sitio'],
            ['Retirar el consentimiento', 'En cualquier momento, sin afectar a lo ya hecho'],
            ['No sufrir decisiones automatizadas', 'No las tomamos ni elaboramos perfiles']] },
          `Escribe a ${M} o al domicilio del apartado 1 e indica qué derecho ejerces. Es gratis. Responderemos en un mes como máximo, ampliable dos meses más en casos complejos.`,
          'Si hay dudas razonables sobre tu identidad, te pediremos un dato adicional, para no entregar tu información a otra persona. Si una solicitud es claramente infundada o excesiva, podremos rechazarla de forma motivada o cobrar un importe razonable (art. 12.5 RGPD).',
          'No podremos borrar los datos que la ley nos obligue a conservar ni los necesarios para una reclamación. Si pides borrar datos imprescindibles antes de la prueba, no podremos mantener tu inscripción y se aplicará el régimen de bajas del reglamento.',
          `También puedes reclamar ante la Agencia Española de Protección de Datos, C/ Jorge Juan, 6, 28001 Madrid (${AEPD}).`]],
        ['10. Cookies y almacenamiento en tu dispositivo', [
          'Esta web no usa cookies, publicidad ni herramientas de analítica. Solo guarda en tu navegador lo necesario para recordar lo que tú eliges:',
          { h: ['Nombre', 'Para qué sirve', 'Duración'], r: [
            ['larre-tema', 'Recordar el modo claro u oscuro', 'Hasta que lo borres'],
            ['larre-launch-…', 'No repetir el aviso de apertura el mismo día', 'Hasta que lo borres'],
            ['larre-rb', 'Recordar tus opciones en el roadbook', 'Hasta que lo borres'],
            ['larre-ins-borrador', 'No perder el formulario de inscripción si vuelves atrás. No incluye el documento, la fecha de nacimiento, el contacto de emergencia ni las observaciones', 'Hasta que pagas o cierras la pestaña']] },
          'Esa información se queda en tu dispositivo. Si pagas, la página de Stripe puede usar sus propias cookies, según su política.']],
        ['11. Menores de edad', ['Solo pueden participar o ser voluntarias personas que tengan 18 años cumplidos el día de la salida. Si detectamos datos de un menor en los formularios, los borraremos.']],
        ['12. Seguridad', [
          'Aplicamos conexión cifrada, cifrado de los datos más sensibles en el almacenamiento de la web y acceso limitado. Ningún sistema es infalible: si una brecha supone un alto riesgo para ti, te avisaremos sin demora indebida.',
          'Cuida tú también tu código de preinscripción y tu correo, y no nos envíes datos de tarjetas ni documentos que no te hayamos pedido.']],
        ['13. Cambios', ['Podemos actualizar esta política por cambios legales, técnicos o de la prueba. Si el cambio es importante, te avisaremos por correo antes de aplicarlo y, si hace falta, te pediremos permiso. Puedes solicitarnos las versiones anteriores.']]
      ]
    },
    capa: {
      h: 'Información básica sobre protección de datos',
      k: { resp: 'Responsable', fin: 'Finalidad', base: 'Base jurídica', dest: 'Destinatarios', der: 'Derechos', ley: 'Normativa', mas: 'Más información' },
      ley: 'Reglamento (UE) 2016/679, General de Protección de Datos (RGPD), y Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD).',
      resp: 'Ignacio Martín Sanz Arana (Ultra Trail Larre®).',
      der: 'Acceso, rectificación, supresión, oposición, limitación, portabilidad y retirada del consentimiento, en ignacio@musubigara.org.',
      mas: '<a href="{priv}">Política de privacidad</a> completa.',
      pre: { fin: 'Gestionar tu solicitud de plaza.', base: 'Tu solicitud; tu consentimiento en lo opcional.', dest: 'Proveedores tecnológicos, algunos en Estados Unidos y Singapur, con garantías.' },
      ins: { fin: 'Gestionar tu inscripción, el pago, los seguros, la seguridad y la clasificación.', base: 'Contrato, obligación legal e interés legítimo; tu consentimiento en lo opcional.', dest: 'Proveedores tecnológicos y de GPS, entidades de pago, mediador y aseguradoras, y servicios de emergencia. Algunos están en Estados Unidos y Singapur, con garantías.' },
      vol: { fin: 'Organizar el voluntariado.', base: 'Tu solicitud; tu consentimiento para el uso de tu imagen.', dest: 'Proveedores tecnológicos, algunos en Estados Unidos y Singapur, con garantías, y la aseguradora si te confirmamos.' },
      col: { fin: 'Atender tu propuesta.', base: 'Tu solicitud e interés legítimo en la relación profesional.', dest: 'Proveedores tecnológicos, algunos en Estados Unidos y Singapur, con garantías.' }
    }
  },
  eu: {
    version: `${PRIV_VERSION} bertsioa`,
    priv: {
      title: 'Pribatutasun-politika',
      metaDesc: 'Ultra Trail Larre®-ren pribatutasun-politika: zer datu tratatzen ditugun, zertarako, nork jasotzen dituen eta zenbat denbora gordetzen ditugun.',
      date: '2026ko abenduaren 31',
      sections: [
        ['1. Tratamenduaren arduraduna', [
          `<strong>Arduraduna:</strong> Ignacio Martín Sanz Arana, Ultra Trail Larre®-ren antolatzailea, Musubigara® markapean («antolakuntza»).<br><strong>IFZ:</strong> ${NIF}<br><strong>Helbidea:</strong> ${DOM}, Gasteiz (Araba), Espainia.<br><strong>Posta elektronikoa:</strong> ${M}`,
          'Antolakuntzak ez du datuak babesteko ordezkaririk izendatu, ez baitago horretara behartuta. Zuzenean idatz dezakezu helbide horretara.']],
        ['2. Funtsezkoa', [{ l: [
          'Zure datuak proba antolatzeko, zuri erantzuteko, legea betetzeko eta erreklamaziorik badago geure burua defendatzeko erabiltzen ditugu.',
          'Ez ditugu zure datuak saltzen, eta ez diegu babesleei zerrendarik ematen.',
          'Irudia, zure izena mapan, posta bidezko berriak eta WhatsApp bidezko abisuak aukerakoak dira, eta ez dute eraginik zure plazan.',
          `Zure eskubideak erabil ditzakezu ${M} helbidera idatziz.`] }]],
        ['3. Zer datu tratatzen ditugun, zertarako eta zein oinarri juridikorekin', [
          '<strong>3.1. Aurre-izen-ematea</strong>',
          { h: ['Zertarako', 'Datuak', 'Oinarri juridikoa'], r: [
            ['Zure eskaera, izen-emate fasea eta zure plazari buruzko abisuak kudeatzeko', 'Modalitatea, taldea, izena, abizenak, adina, sexua, posta elektronikoa, telefonoa, federatuta zauden eta zein federaziotan, kodea, hizkuntza, data eta ordua', 'Zuk eskatutako kontratu aurreko neurriak (DBEO, 6.1.b art.)'],
            ['Zu hobeto ezagutzeko', 'Erreferentziak, azalpen pertsonala eta oharrak, eman nahi badituzu', 'Zure adostasuna (DBEO, 6.1.a art.)'],
            ['WhatsApp bidez abisuak bidaltzeko eta komunitatera gonbidatzeko', 'Izena eta telefonoa', 'Zure adostasuna, lauki propioarekin (DBEO, 6.1.a art.)'],
            ['Merchandisingerako deskontu-kode bat emateko', 'Posta elektronikoa, kodea eta trukatu den ala ez', 'Zure eskaera (DBEO, 6.1.b art.)']] },
          'Bertsio hau baino lehen eman bazenuen aurre-izena, zure adostasunarekin egin zenuen. Errespetatzen jarraitzen dugu, eta nahi duzunean ken dezakezu.',
          '<strong>3.2. Izen-ematea eta parte-hartzea</strong>',
          { h: ['Zertarako', 'Datuak', 'Oinarri juridikoa'], r: [
            ['Izen-ematea, kobrantza, dortsala, aldaketak, bajak eta lagapena izapidetzeko', 'Modalitatea, taldea, izena, abizenak, NANa, AIZa edo pasaportea, jaiotze-data, sexua, herrialdea, posta elektronikoa, telefonoa, kluba (adierazten baduzu), zenbatekoa, ordaintzeko modua eta ordainketaren erreferentzia', 'Izen-emate kontratua (DBEO, 6.1.b art.)'],
            ['Kamiseta emateko', 'Neurria eta ebakera', 'Kontratua (DBEO, 6.1.b art.)'],
            ['Istripu-asegurua eta, eskatzen baduzu, ezeztapen-asegurua kontratatzeko', 'Izena, abizenak, agiria eta jaiotze-data', 'Kontratua (DBEO, 6.1.b art.)'],
            ['Fakturak egiteko eta kontabilitatea eramateko', 'Identifikazioa, zenbatekoa eta ordainketaren datuak', 'Legezko betebeharra (DBEO, 6.1.c art.)'],
            ['Zerbait gertatuz gero zure kontaktuari abisatzeko', 'Pertsona horren izena eta telefonoa', 'Zure segurtasuna babesteko interes legitimoa (DBEO, 6.1.f art.)'],
            ['Zein zabalkunde-bidek funtzionatzen duten jakiteko', '«Nola ezagutu gaituzu?», erantzun nahi baduzu', 'Zure adostasuna (DBEO, 6.1.a art.)'],
            ['Merchandisingerako deskontu-kode bat emateko', 'Posta elektronikoa, kodea eta trukatu den ala ez', 'Zure eskaera (DBEO, 6.1.b art.)'],
            ['Hurrengo edizioetako berriak posta elektronikoz bidaltzeko', 'Izena eta posta elektronikoa', 'Zure adostasuna, lauki propioarekin (DBEO, 6.1.a art., eta LSSI, 21. art.)']] },
          'Ordainketa Striperen orrian egiten da. Antolakuntzak ez du zure txartelaren zenbaki osoa ez zure kontuaren daturik ikusten, ezta gordetzen ere. Txartelaren marka eta azken lau zifrak jaso ditzake.',
          '<strong>3.3. GPS bidezko jarraipena eta sailkapena</strong>',
          { h: ['Zertarako', 'Datuak', 'Oinarri juridikoa'], r: [
            ['Probaren segurtasunean laguntzeko eta kontrolak eta denborak egiaztatzeko', 'Dortsala, kokapena eta ordua, gailua ematen denetik itzultzen den arte', 'Kontratua (DBEO, 6.1.b art.)'],
            ['Lasterketa mapa publiko batean erakusteko', 'Dortsala eta kokapena', 'Proba zabaltzeko interes legitimoa (DBEO, 6.1.f art.)'],
            ['Mapan, gainera, zure izena erakusteko', 'Izena', 'Zure adostasuna, lauki propioarekin (DBEO, 6.1.a art.)'],
            ['Sailkapena argitaratzeko', 'Izena, abizenak, dortsala, taldea, modalitatea, kategoria, denbora eta postua', 'Kirol-emaitzak argitaratzeko interes legitimoa (DBEO, 6.1.f art.)']] },
          'Mapa publikoan edo argitaratutako sailkapenean agertzearen aurka egin dezakezu. Antolakuntzak zure kokapena ikusten jarraituko du proban zehar. Erreleboetan, gailua taldeari esleitzen zaio.',
          'GPSa laguntza bat da, ez erreskate-zerbitzu bat. Estalduraren, bateriaren eta lurraren mende dago, eta huts egin dezake edo kokapena atzerapenarekin erakutsi. Ez ditu ordezten zure segurtasun-betebeharrak, ezta 112ra deitzea ere.',
          '<strong>3.4. Argazkiak eta bideoak</strong>',
          { h: ['Zertarako', 'Datuak', 'Oinarri juridikoa'], r: [
            ['Probaren berri emateko, modu osagarrian agertzen zaren plano orokorrekin', 'Irudia', 'Interes legitimoa (DBEO, 6.1.f art.) eta 1/1982 Lege Organikoaren 8.2 art.'],
            ['Protagonista zaren edo identifikatzen zaituzten irudiak Ultra Trail Larre®-ren eta Musubigara®-ren webguneetan, sareetan eta materialetan erabiltzeko, edizio honetan eta hurrengoetan', 'Irudia eta ahotsa', 'Zure adostasuna, lauki propioarekin (DBEO, 6.1.a art.)']] },
          'Baimen hori ez emateak edo kentzeak ez dio zure izen-emateari eragiten. Kentzen baduzu, irudi horiek gure kanaletatik ezabatuko ditugu, eta ez ditugu argitalpen berrietan erabiliko.',
          'Beren kabuz irudiak hartzen dituzten komunikabideek, ikusleek eta beste parte-hartzaileek beren erabileraren erantzukizuna dute. Eskatzen badiguzu, zure eskaera helaraziko diegu irudiak gugandik jaso dituztenei, ahal denean.',
          '<strong>3.5. Osasun-datuak</strong>',
          'Ez dugu zure historia medikorik eskatzen. Ez idatzi osasun-informaziorik testu libreko eremuetan: idazten baduzu, antzematen dugunean ezabatuko dugu.',
          { h: ['Zertarako', 'Datuak', 'Oinarri juridikoa'], r: [
            ['Arrazoi medikoengatiko itzulketa bat ebazteko', 'Araudiaren 17.2 ataleko letra adierazten duen egiaztagiria, txostenik eta diagnostikorik gabe', 'Kontratua (6.1.b art.) eta berariazko adostasuna (DBEO, 9.2.a art.)'],
            ['Boluntario berretsi gisa zure segurtasuna zaintzeko', 'Eman nahi dituzun alergiak edo informazio medikoa', 'Berariazko adostasuna (DBEO, 6.1.a eta 9.2.a art.)'],
            ['Adostasunik eman ezin duzun larrialdi bati erantzuteko', 'Ezinbestekoak', 'Bizi-interesa (DBEO, 6.1.d eta 9.2.c art.)']] },
          'Osasun-datu bat jasotzeak ez du esan nahi antolakuntzak zure gaitasun fisikoa baloratzen duenik, ezta zerbitzu medikorik ematen duenik ere. Parte har dezakezula adieraztea zure erantzukizuna da (araudiaren 6. art.).',
          '<strong>3.6. Boluntariotza</strong>',
          { h: ['Zertarako', 'Datuak', 'Oinarri juridikoa'], r: [
            ['Zure eskaera jasotzeko eta postua eta ordutegia esleitzeko', 'Izena, abizenak, mugikorra, posta elektronikoa, herria, adin-nagusitasunaren adierazpena, neurria eta ebakera, esperientzia, prestakuntza, ibilgailua eta gidabaimena, erabilgarritasuna, lehentasunak eta hizkuntzak', 'Zuk eskatutako aurretiazko neurriak eta boluntariotza-harremana (DBEO, 6.1.b art.)'],
            ['Zu aseguratzeko, berresten bazaitugu bakarrik', 'NANa, AIZa edo pasaportea eta jaiotze-data', 'Boluntariotza-harremana (DBEO, 6.1.b art.)'],
            ['Larrialdietarako zure kontaktuari abisatzeko, berresten bazaitugu bakarrik', 'Pertsona horren izena eta telefonoa', 'Interes legitimoa (DBEO, 6.1.f art.)'],
            ['Zure irudia zabaltzeko', 'Irudia', 'Zure adostasuna, lauki propioarekin (DBEO, 6.1.a art.)']] },
          '<strong>3.7. Harremanetarako eta lankidetzarako</strong>',
          { h: ['Zertarako', 'Datuak', 'Oinarri juridikoa'], r: [
            ['Posta, telefono edo WhatsApp bidezko zure kontsultari erantzuteko', 'Harremanetarako datuak eta mezuaren edukia', 'Zure eskaera (DBEO, 6.1.b art.) edo zuri erantzuteko interes legitimoa (DBEO, 6.1.f art.)'],
            ['Lankidetza bat aztertzeko', 'Erakundea, izena, kargua, posta elektronikoa, lankidetza mota eta mezua', 'Aurretiazko neurriak (DBEO, 6.1.b art.) edo harreman profesionalerako interes legitimoa (DBEO, 6.1.f art., eta DBEDBLO, 19. art.)']] },
          'Gure WhatsApp kanala edo gure Instagram kontua jarraitzen baduzu, plataforma horiek beren politiken arabera tratatzen dituzte zure datuak.',
          '<strong>3.8. Segurtasuna, froga eta defentsa</strong>',
          { h: ['Zertarako', 'Datuak', 'Oinarri juridikoa'], r: [
            ['Bidalketa automatikoak, iruzurrak eta plazen blokeoak saihesteko', 'Zure IP helbidetik eratorritako kodea, ordua eta saiakerak', 'Webgunea babesteko interes legitimoa (DBEO, 6.1.f art.)'],
            ['Webgunea ostatatzeko eta akatsak konpontzeko', 'IP helbidea eta datu teknikoak hornitzailearen erregistroetan', 'Interes legitimoa (DBEO, 6.1.f art.)'],
            ['Zer onartu zenuen eta noiz frogatzeko', 'Data, politika honen bertsioa eta markatutako laukiak', 'Hori egiaztatzeko legezko betebeharra (DBEO, 5.2, 6.1.c eta 7.1 art.)'],
            ['Erreklamazioak aurkezteko, gauzatzeko edo haien aurrean defendatzeko', 'Kasu bakoitzean beharrezkoak direnak, GPS datuak, komunikazioak eta, ezinbestekoa bada, osasunekoak barne', 'Interes legitimoa (6.1.f art.) eta, osasun-datuetarako, DBEOren 9.2.f art.']] },
          'Interes legitimoa erabiltzen dugunean, erabilera aurreikusteko modukoa eta mugatua dela eta zure eskubideei gailentzen ez zaiela baloratu dugu. Balorazio horren laburpena eska dezakezu, eta aurka egin.']],
        ['4. Nahitaezko datuak eta egiazkotasuna', [
          'Izartxoa duten eremuak beharrezkoak dira. Horiek gabe ezin dugu zure eskaera izapidetu, zu aseguratu ez dortsala eman. Gainerakoak aukerakoak dira.',
          'Ematen dizkiguzun datuek zureak, egiazkoak eta eguneratuak izan behar dute. Jakinarazi aldatzen badira. Datu faltsuak emateak zure parte-hartzea edo aseguruen estaldura eragotz dezake, araudian eta poliza bakoitzean aurreikusitako ondorioekin.']],
        ['5. Beste pertsona batzuen datuak', [
          'Larrialdietarako kontaktuaren datuak eman aurretik, jakinarazi pertsona horri eta erakutsi politika hau. Haren izena eta telefonoa zerbait gertatzen bada bakarrik erabiliko ditugu. Pertsona horrek zuk dituzun eskubide berberak ditu.',
          'Errelebo-talde bateko kide bakoitzak bere kabuz eman behar du izena. Ez eman beste inoren izena haren baimenik gabe.']],
        ['6. Nork jasotzen dituen zure datuak', [
          '<strong>6.1. Antolakuntzaren kontura lan egiten duten hornitzaileak</strong>',
          { h: ['Hornitzailea', 'Zerbitzua', 'Lekua eta bermea'], r: [
            ['Netlify, Inc.', 'Webgunearen ostatatzea, formularioak eta biltegiratzea', 'Estatu Batuak. EB-AEB Datuen Pribatutasun Esparrua eta, ordezko gisa, kontratu-klausula tipoak'],
            ['Plus Five Five, Inc. (Resend)', 'Mezu elektronikoak bidaltzea', 'Estatu Batuak. Datuen Pribatutasun Esparrua eta kontratu-klausula tipoak'],
            ['Google Ireland Limited (Google Workspace)', 'Posta elektronikoa eta kalkulu-orriak', 'Europar Batasuna eta Estatu Batuak. Datuen Pribatutasun Esparrua eta kontratu-klausula tipoak'],
            ['Supabase Pte. Ltd.', 'Barne-kudeaketarako datu-basea, abisuak eta mezuak ikusteko', 'Frankfurten (Alemania) ostatatua. Singapurretik eta Estatu Batuetatik sarbidea izan daiteke, kontratu-klausula tipoekin'],
            ['Stripe Payments Europe, Limited', 'Ordainketen kudeaketa', 'Irlanda. Estatu Batuetarako transferentziak, Datuen Pribatutasun Esparruarekin eta kontratu-klausula tipoekin'],
            ['Berein Internet, S.L. (TicketBAI WS)', 'Fakturak egitea eta Arabako Foru Ogasunari eta parte-hartzaileari bidaltzea', 'Gasteiz (Espainia)'],
            ['GPS jarraipenaren hornitzailea', 'Gailuak, mapa eta denborak', 'Oraindik kontratatu gabe. Hemen identifikatuko dugu inolako daturik eman aurretik']] },
          '<strong>6.2. Zure datuei buruz beren kabuz erabakitzen duten erakundeak</strong>',
          { h: ['Hartzailea', 'Arrazoia'], r: [
            [`Stripe, iruzurra prebenitzeko eta bere betebeharrak betetzeko; zure bankua, Bizum edo aukeratzen duzun beste ordainbide bat`, 'Ordainketa'],
            ['Belsue Mediación de Seguros, S.L. eta poliza bakoitza egiten duen aseguru-etxea, kontratatu aurretik identifikatuko dizuguna', 'Aseguruak kontratatzea eta kudeatzea'],
            ['Larrialdi-, osasun- eta erreskate-zerbitzuak', 'Istripu baten kasuan laguntzea'],
            ['Zerga-administrazioa, proba baimentzen duten agintariak, epaitegiak eta polizia', 'Legezko betebeharra'],
            ['Abokatuak, perituak eta erantzukizun zibileko aseguru-etxeak', 'Istripu edo erreklamazio bat kudeatzea'],
            ['WhatsApp Ireland Limited eta Meta Platforms Ireland Limited', 'WhatsApp edo Instagram gurekin harremanetan jartzeko erabiltzen baduzu, edo zure irudia sareetan argitaratzeko baimena ematen baduzu bakarrik'],
            ['Webgunea kontsultatzen duen edonor', 'Sailkapena, mapa publikoa eta irudiak, 3. atalean adierazitako moduan']] }]],
        ['7. Nazioarteko transferentziak', [
          'Hornitzaile batzuek Estatu Batuetan edo Singapurren trata ditzakete datuak, 6.1 atalean adierazitako bermeekin (DBEO, 45. eta 46. art.). Berme horien kopia eska diezagukezu.']],
        ['8. Zenbat denbora gordetzen ditugun zure datuak', [
          { h: ['Datuak', 'Erabiltzeko epea', 'Ondoren'], r: [
            ['Izen-emate bihurtzen ez den aurre-izen-ematea', '2027ko azaroaren 15era arte', 'Ezabatu egiten dira'],
            ['Hasitako eta ordaindu gabeko izen-ematea', '7 egun', 'Ezabatu egiten dira'],
            ['Ordaindutako izen-ematea, onartutakoaren froga barne', 'Edizioa eta haren erreklamazioak itxi arte', '5 urtez blokeatuta, probatik zenbatuta (Kode Zibila, 1964. art.)'],
            ['Fakturak eta kontabilitatea', '6 urte (Merkataritza Kodea, 30. art.)', 'Ezabatu egiten dira'],
            ['Larrialdietarako kontaktua', 'Probaren ondorengo 30 egun', 'Ezabatu egiten da'],
            ['GPS kokapenak', 'Behin betiko sailkapenaren ondorengo 30 egun', 'Ezabatu egiten dira'],
            ['Sailkapena', 'Kirol-historikoari eusten zaion bitartean', 'Zure izena ezkutatzen da, aurkaratzea bidezkoa bada'],
            ['Egiaztagiri medikoa', 'Eskaera ebatzi ondorengo 30 egun', 'Ezabatu egiten da; erabakia bakarrik gordetzen da'],
            ['Boluntariotza', 'Asegurua likidatu arte', '5 urtez blokeatuta'],
            ['Boluntarioen osasun-datuak', 'Proba amaitu arte', '30 eguneko epean ezabatzen dira'],
            ['Irudiak', 'Baimena kendu arte edo erabilgarri izateari utzi arte', 'Ezabatu egiten dira'],
            ['Berriak eta WhatsApp', 'Baja eman arte', 'Baimenaren eta bajaren froga, 3 urtez blokeatuta'],
            ['Kontsultak eta lankidetzak', '12 hilabete, azken harremanetik zenbatuta', 'Ezabatu egiten dira, kontraturik ez badago'],
            ['Eskubideak erabiltzeko eskaerak', 'Ebatzi arte', '3 urtez blokeatuta'],
            ['IP helbidetik eratorritako kodea', '24 ordu', 'Hurrengo eguneroko garbiketan ezabatzen da']] },
          'Istripu, erreklamazio, ez-ordaintze edo prozeduraren bat badago, beharrezko datuak behin betiko amaitu arte gordeko ditugu, nahiz eta taulako epea laburragoa izan.',
          '«Blokeatuta» egoteak esan nahi du epaileen, fiskalen edo administrazioen esku jartzeko eta erantzukizunak eskatzeko edo haiei erantzuteko bakarrik erabil daitezkeela (DBEDBLO, 32. art.).']],
        ['9. Zure eskubideak', [
          { h: ['Eskubidea', 'Zer eska dezakezun'], r: [
            ['Sarbidea', 'Zer datu dauzkagun jakitea eta kopia bat jasotzea'],
            ['Zuzenketa', 'Oker daudenak zuzentzea'],
            ['Ezabatzea', 'Datuak ezabatzea'],
            ['Aurkaratzea', 'Interes legitimo batean oinarritzen garenean erabiltzeari uztea'],
            ['Mugatzea', 'Erabili gabe gordetzea'],
            ['Eramangarritasuna', 'Beste leku batera eramateko moduko formatuan jasotzea'],
            ['Adostasuna kentzea', 'Edozein unetan, ordura arte egindakoari eragin gabe'],
            ['Erabaki automatizatuen mende ez egotea', 'Ez dugu halakorik hartzen, ezta profilik egiten ere']] },
          `Idatzi ${M} helbidera edo 1. ataleko helbidera, eta adierazi zein eskubide erabiltzen duzun. Doakoa da. Gehienez hilabeteko epean erantzungo dugu; kasu konplexuetan, beste bi hilabetez luza daiteke.`,
          'Zure identitateari buruzko arrazoizko zalantzarik badago, datu gehigarri bat eskatuko dizugu, zure informazioa beste inori ez emateko. Eskaera bat argi eta garbi oinarririk gabekoa edo gehiegizkoa bada, arrazoituta uka dezakegu edo arrazoizko zenbateko bat kobratu (DBEO, 12.5 art.).',
          'Ezin izango ditugu ezabatu legeak gordetzera behartzen gaituen datuak, ezta erreklamazio baterako beharrezkoak direnak ere. Proba baino lehen ezinbestekoak diren datuak ezabatzeko eskatzen baduzu, ezin izango diogu zure izen-emateari eutsi, eta araudiko bajen araubidea aplikatuko da.',
          `Erreklamazioa ere aurkez dezakezu Datuak Babesteko Espainiako Agentzian, C/ Jorge Juan, 6, 28001 Madril (${AEPD}).`]],
        ['10. Cookieak eta zure gailuko biltegiratzea', [
          'Webgune honek ez du cookierik, publizitaterik ez analitika-tresnarik erabiltzen. Zuk aukeratzen duzuna gogoratzeko behar dena bakarrik gordetzen du zure nabigatzailean:',
          { h: ['Izena', 'Zertarako den', 'Iraupena'], r: [
            ['larre-tema', 'Modu argia edo iluna gogoratzeko', 'Ezabatu arte'],
            ['larre-launch-…', 'Irekierako abisua egun berean ez errepikatzeko', 'Ezabatu arte'],
            ['larre-rb', 'Roadbookeko zure aukerak gogoratzeko', 'Ezabatu arte'],
            ['larre-ins-borrador', 'Atzera eginez gero izen-emateko formularioa ez galtzeko. Ez ditu barne hartzen agiria, jaiotze-data, larrialdietarako kontaktua ez oharrak', 'Ordaindu edo fitxa itxi arte']] },
          'Informazio hori zure gailuan geratzen da. Ordaintzen baduzu, Striperen orriak bere cookieak erabil ditzake, bere politikaren arabera.']],
        ['11. Adingabeak', ['Irteera-egunean 18 urte beteta dituzten pertsonek bakarrik har dezakete parte edo izan daitezke boluntario. Formularioetan adingabe baten datuak antzematen baditugu, ezabatu egingo ditugu.']],
        ['12. Segurtasuna', [
          'Konexio zifratua, webgunearen biltegiko datu sentikorrenen zifratzea eta sarbide mugatua erabiltzen ditugu. Ez dago sistema hutsezinik: segurtasun-urraketa batek zuretzat arrisku handia badakar, bidegabeko atzerapenik gabe jakinaraziko dizugu.',
          'Zaindu zuk ere zure aurre-izen-emateko kodea eta zure posta, eta ez bidali txartelen daturik, ezta eskatu ez dizugun agiririk ere.']],
        ['13. Aldaketak', ['Politika hau eguneratu dezakegu legezko aldaketengatik, aldaketa teknikoengatik edo probaren aldaketengatik. Aldaketa garrantzitsua bada, aplikatu aurretik posta elektronikoz jakinaraziko dizugu eta, behar izanez gero, baimena eskatuko dizugu. Aurreko bertsioak eska diezazkigukezu.']]
      ]
    },
    capa: {
      h: 'Datuen babesari buruzko oinarrizko informazioa',
      k: { resp: 'Arduraduna', fin: 'Helburua', base: 'Oinarri juridikoa', dest: 'Hartzaileak', der: 'Eskubideak', ley: 'Araudia', mas: 'Informazio gehiago' },
      ley: '(EB) 2016/679 Erregelamendua, Datuak Babesteko Erregelamendu Orokorra (DBEO), eta 3/2018 Lege Organikoa, Datu Pertsonalak Babesteari eta Eskubide Digitalak Bermatzeari buruzkoa.',
      resp: 'Ignacio Martín Sanz Arana (Ultra Trail Larre®).',
      der: 'Sarbidea, zuzenketa, ezabatzea, aurkaratzea, mugatzea, eramangarritasuna eta adostasuna kentzea: ignacio@musubigara.org.',
      mas: '<a href="{priv}">Pribatutasun-politika</a> osoa.',
      pre: { fin: 'Zure plaza-eskaera kudeatzea.', base: 'Zure eskaera; zure adostasuna aukerakoetan.', dest: 'Hornitzaile teknologikoak, batzuk Estatu Batuetan eta Singapurren, bermeekin.' },
      ins: { fin: 'Zure izen-ematea, ordainketa, aseguruak, segurtasuna eta sailkapena kudeatzea.', base: 'Kontratua, legezko betebeharra eta interes legitimoa; zure adostasuna aukerakoetan.', dest: 'Hornitzaile teknologikoak eta GPSarena, ordainketa-erakundeak, aseguru-bitartekaria eta aseguru-etxeak, eta larrialdi-zerbitzuak. Batzuk Estatu Batuetan eta Singapurren daude, bermeekin.' },
      vol: { fin: 'Boluntariotza antolatzea.', base: 'Zure eskaera; zure adostasuna zure irudia erabiltzeko.', dest: 'Hornitzaile teknologikoak, batzuk Estatu Batuetan eta Singapurren, bermeekin, eta aseguru-etxea, berresten bazaitugu.' },
      col: { fin: 'Zure proposamenari erantzutea.', base: 'Zure eskaera eta harreman profesionalerako interes legitimoa.', dest: 'Hornitzaile teknologikoak, batzuk Estatu Batuetan eta Singapurren, bermeekin.' }
    }
  },
  en: {
    version: `Version ${PRIV_VERSION}`,
    priv: {
      title: 'Privacy policy',
      metaDesc: 'Ultra Trail Larre® privacy policy: what data we process, why, on what legal basis, who receives it and how long we keep it.',
      date: '31 December 2026',
      sections: [
        ['1. Data controller', [
          `<strong>Controller:</strong> Ignacio Martín Sanz Arana, organiser of Ultra Trail Larre® under the Musubigara® brand (“the organiser”).<br><strong>Tax ID (NIF):</strong> ${NIF}<br><strong>Address:</strong> ${DOM}, Vitoria-Gasteiz (Álava), Spain.<br><strong>Email:</strong> ${M}`,
          'The organiser has not appointed a data protection officer because it is not required to. You can write directly to that address.']],
        ['2. The essentials', [{ l: [
          'We use your data to organise the race, assist you, comply with the law and defend ourselves if there is a claim.',
          'We do not sell your data or give lists to sponsors.',
          'Image use, your name on the map, news by email and WhatsApp messages are optional and do not affect your place.',
          `You can exercise your rights by writing to ${M}.`] }]],
        ['3. What data we process, why and on what legal basis', [
          '<strong>3.1. Pre-registration</strong>',
          { h: ['Purpose', 'Data', 'Legal basis'], r: [
            ['Managing your request, the registration phase and messages about your place', 'Category, team, first name, surname, age, sex, email, phone, whether you belong to a federation and which one, code, language, date and time', 'Steps before a contract, at your request (Art. 6.1.b GDPR)'],
            ['Getting to know you better', 'Previous races, personal description and comments, if you wish to give them', 'Your consent (Art. 6.1.a GDPR)'],
            ['Sending you WhatsApp messages and inviting you to the community', 'Name and phone', 'Your consent, with its own box (Art. 6.1.a GDPR)'],
            ['Giving you a merchandising discount code', 'Email, code and whether it has been redeemed', 'Your request (Art. 6.1.b GDPR)']] },
          'If you pre-registered before this version, you did so on the basis of your consent. We continue to respect it and you can withdraw it at any time.',
          '<strong>3.2. Registration and participation</strong>',
          { h: ['Purpose', 'Data', 'Legal basis'], r: [
            ['Handling registration, payment, bib, changes, withdrawals and transfers', 'Category, team, first name, surname, ID card, NIE or passport, date of birth, sex, country, email, phone, club if given, amount, method and payment reference', 'Registration contract (Art. 6.1.b GDPR)'],
            ['Giving you the T-shirt', 'Size and fit', 'Contract (Art. 6.1.b GDPR)'],
            ['Taking out accident insurance and, if you ask for it, cancellation insurance', 'First name, surname, ID document and date of birth', 'Contract (Art. 6.1.b GDPR)'],
            ['Invoicing and accounting', 'Identification, amount and payment details', 'Legal obligation (Art. 6.1.c GDPR)'],
            ['Notifying your contact if something happens to you', 'That person’s name and phone', 'Legitimate interest in protecting your safety (Art. 6.1.f GDPR)'],
            ['Finding out which promotion channels work', '“How did you hear about us?”, if you wish to answer', 'Your consent (Art. 6.1.a GDPR)'],
            ['Giving you a merchandising discount code', 'Email, code and whether it has been redeemed', 'Your request (Art. 6.1.b GDPR)'],
            ['Emailing you news about future editions', 'Name and email', 'Your consent, with its own box (Art. 6.1.a GDPR and Art. 21 LSSI)']] },
          'Payment is made on Stripe’s page. The organiser never sees or stores your full card number or your account details. It may receive the card brand and the last four digits.',
          '<strong>3.3. GPS tracking and results</strong>',
          { h: ['Purpose', 'Data', 'Legal basis'], r: [
            ['Supporting race safety and checking controls and times', 'Bib number, position and time, from the moment the device is handed over until it is returned', 'Contract (Art. 6.1.b GDPR)'],
            ['Showing the race on a public map', 'Bib number and position', 'Legitimate interest in promoting the race (Art. 6.1.f GDPR)'],
            ['Also showing your name on the map', 'Name', 'Your consent, with its own box (Art. 6.1.a GDPR)'],
            ['Publishing the results', 'First name, surname, bib number, team, category, class, time and position', 'Legitimate interest in publishing sports results (Art. 6.1.f GDPR)']] },
          'You can object to appearing on the public map or in the published results. The organiser will still see your position during the race. In relays, the device is assigned to the team.',
          'GPS is an aid, not a rescue service. It depends on coverage, battery and terrain, and it may fail or show a delayed position. It does not replace your safety obligations or a call to 112.',
          '<strong>3.4. Photographs and videos</strong>',
          { h: ['Purpose', 'Data', 'Legal basis'], r: [
            ['Reporting on the race with general shots in which you appear incidentally', 'Image', 'Legitimate interest (Art. 6.1.f GDPR) and Art. 8.2 of Spanish Organic Law 1/1982'],
            ['Using images in which you are the main subject or are identified, on the websites, social media and materials of Ultra Trail Larre® and Musubigara®, for this edition and future ones', 'Image and voice', 'Your consent, with its own box (Art. 6.1.a GDPR)']] },
          'Not giving this permission, or withdrawing it, does not affect your registration. If you withdraw it, we will remove those images from our channels and will not use them in new posts.',
          'Media, spectators and other participants who take images on their own account are responsible for their own use. If you ask us, we will pass your request on to those who received the images from us, where possible.',
          '<strong>3.5. Health data</strong>',
          'We do not ask for your medical history. Do not write health information in the free-text fields: if you do, we will delete it when we detect it.',
          { h: ['Purpose', 'Data', 'Legal basis'], r: [
            ['Deciding on a refund for medical reasons', 'Certificate stating the letter of Art. 17.2 of the rules, without reports or diagnoses', 'Contract (Art. 6.1.b) and explicit consent (Art. 9.2.a GDPR)'],
            ['Looking after your safety as a confirmed volunteer', 'Allergies or medical information you choose to give', 'Explicit consent (Arts. 6.1.a and 9.2.a GDPR)'],
            ['Dealing with an emergency in which you cannot consent', 'Only what is essential', 'Vital interest (Arts. 6.1.d and 9.2.c GDPR)']] },
          'Receiving health data does not mean that the organiser assesses your physical fitness or provides a medical service. Declaring that you are able to take part is your responsibility (Art. 6 of the rules).',
          '<strong>3.6. Volunteers</strong>',
          { h: ['Purpose', 'Data', 'Legal basis'], r: [
            ['Receiving your application and assigning you a post and shift', 'First name, surname, mobile, email, town, declaration that you are of age, T-shirt size and fit, experience, training, vehicle and driving licence, availability, preferences and languages', 'Prior steps and volunteering relationship that you request (Art. 6.1.b GDPR)'],
            ['Insuring you, only if we confirm you', 'ID card, NIE or passport and date of birth', 'Volunteering relationship (Art. 6.1.b GDPR)'],
            ['Notifying your emergency contact, only if we confirm you', 'That person’s name and phone', 'Legitimate interest (Art. 6.1.f GDPR)'],
            ['Publishing your image', 'Image', 'Your consent, with its own box (Art. 6.1.a GDPR)']] },
          '<strong>3.7. Contact and partnerships</strong>',
          { h: ['Purpose', 'Data', 'Legal basis'], r: [
            ['Answering your enquiry by email, phone or WhatsApp', 'Contact details and content of the message', 'Your request (Art. 6.1.b GDPR) or legitimate interest in replying (Art. 6.1.f GDPR)'],
            ['Considering a partnership', 'Organisation, name, position, email, type of partnership and message', 'Prior steps (Art. 6.1.b GDPR) or legitimate interest in the professional relationship (Art. 6.1.f GDPR and Art. 19 LOPDGDD)']] },
          'If you follow our WhatsApp channel or our Instagram account, those platforms process your data under their own policies.',
          '<strong>3.8. Security, evidence and defence</strong>',
          { h: ['Purpose', 'Data', 'Legal basis'], r: [
            ['Preventing automated submissions, fraud and blocking of places', 'Code derived from your IP address, time and attempts', 'Legitimate interest in protecting the website (Art. 6.1.f GDPR)'],
            ['Hosting the website and fixing faults', 'IP address and technical data in the provider’s logs', 'Legitimate interest (Art. 6.1.f GDPR)'],
            ['Proving what you accepted and when', 'Date, version of this policy and boxes ticked', 'Legal duty to demonstrate it (Arts. 5.2, 6.1.c and 7.1 GDPR)'],
            ['Making, exercising or defending claims', 'What is necessary in each case, including GPS data, communications and, if essential, health data', 'Legitimate interest (Art. 6.1.f) and, for health data, Art. 9.2.f GDPR']] },
          'Where we rely on legitimate interest, we have assessed that the use is foreseeable and limited and does not override your rights. You can ask for a summary of that assessment and object.']],
        ['4. Mandatory data and accuracy', [
          'Fields marked with an asterisk are necessary. Without them we cannot process your request, insure you or give you your bib. The rest are optional.',
          'The data you give us must be your own, true and up to date. Tell us if it changes. Giving false data may prevent you from taking part or affect insurance cover, with the effects set out in the rules and in each policy.']],
        ['5. Other people’s data', [
          'Before giving us your emergency contact’s details, tell them and show them this policy. We will only use their name and phone if something happens. That person has the same rights as you.',
          'Each member of a relay team must register personally. Do not register another person without their authorisation.']],
        ['6. Who receives your data', [
          '<strong>6.1. Providers working on the organiser’s behalf</strong>',
          { h: ['Provider', 'Service', 'Place and safeguard'], r: [
            ['Netlify, Inc.', 'Website hosting, forms and storage', 'United States. EU-US Data Privacy Framework and, as a fallback, standard contractual clauses'],
            ['Plus Five Five, Inc. (Resend)', 'Sending emails', 'United States. Data Privacy Framework and standard contractual clauses'],
            ['Google Ireland Limited (Google Workspace)', 'Email and spreadsheets', 'European Union and United States. Data Privacy Framework and standard contractual clauses'],
            ['Supabase Pte. Ltd.', 'Internal management database, where notices and messages are viewed', 'Hosted in Frankfurt (Germany). Possible access from Singapore and the United States, with standard contractual clauses'],
            ['Stripe Payments Europe, Limited', 'Payment handling', 'Ireland. Transfers to the United States with the Data Privacy Framework and standard contractual clauses'],
            ['Berein Internet, S.L. (TicketBAI WS)', 'Issuing invoices and sending them to the Álava tax authority and to the participant', 'Vitoria-Gasteiz (Spain)'],
            ['GPS tracking provider', 'Devices, map and times', 'Not yet contracted. We will identify it here before giving it any data']] },
          '<strong>6.2. Entities that decide on your data on their own account</strong>',
          { h: ['Recipient', 'Reason'], r: [
            [`Stripe, to prevent fraud and meet its obligations; your bank, Bizum or any other method you choose`, 'Payment'],
            ['Belsue Mediación de Seguros, S.L. and the insurer issuing each policy, which we will identify to you before it is taken out', 'Taking out and managing insurance'],
            ['Emergency, health and rescue services', 'Assistance in the event of an accident'],
            ['Tax authorities, authorities that authorise the race, courts and police', 'Legal obligation'],
            ['Lawyers, experts and civil liability insurers', 'Handling an accident or a claim'],
            ['WhatsApp Ireland Limited and Meta Platforms Ireland Limited', 'Only if you use WhatsApp or Instagram to deal with us, or if you authorise us to publish your image on social media'],
            ['Anyone who visits the website', 'Results, public map and images, as set out in section 3']] }]],
        ['7. International transfers', [
          'Some providers may process data in the United States or Singapore, with the safeguards indicated in section 6.1 (Arts. 45 and 46 GDPR). You can ask us for a copy of those safeguards.']],
        ['8. How long we keep your data', [
          { h: ['Data', 'Period of use', 'Afterwards'], r: [
            ['Pre-registration that does not become a registration', 'Until 15 November 2027', 'Deleted'],
            ['Registration started but not paid', '7 days', 'Deleted'],
            ['Paid registration, including proof of what was accepted', 'Until the edition and its claims are closed', 'Blocked for 5 years from the race (Art. 1964 Spanish Civil Code)'],
            ['Invoices and accounts', '6 years (Art. 30 Spanish Commercial Code)', 'Deleted'],
            ['Emergency contact', '30 days after the race', 'Deleted'],
            ['GPS positions', '30 days after the final results', 'Deleted'],
            ['Results', 'For as long as the sports record is maintained', 'Your name is hidden if your objection is upheld'],
            ['Medical certificate', '30 days after the request is decided', 'Deleted; only the decision is kept'],
            ['Volunteers', 'Until the insurance is settled', 'Blocked for 5 years'],
            ['Volunteers’ health data', 'Until the end of the race', 'Deleted within 30 days'],
            ['Images', 'Until you withdraw your permission or they are no longer useful', 'Deleted'],
            ['News and WhatsApp', 'Until you unsubscribe', 'Proof of the permission and of its withdrawal, blocked for 3 years'],
            ['Enquiries and partnerships', '12 months from the last contact', 'Deleted, unless there is a contract'],
            ['Requests to exercise rights', 'Until they are resolved', 'Blocked for 3 years'],
            ['Code derived from the IP address', '24 hours', 'Deleted in the next daily clean-up']] },
          'If there is an accident, a claim, a non-payment or legal proceedings, we will keep the necessary data until they are finally concluded, even if the period in the table is shorter.',
          '“Blocked” means that data can only be used to make it available to judges, prosecutors or public authorities, and to establish or meet liabilities (Art. 32 LOPDGDD).']],
        ['9. Your rights', [
          { h: ['Right', 'What you can ask for'], r: [
            ['Access', 'To know what data we hold and receive a copy'],
            ['Rectification', 'To correct data that is wrong'],
            ['Erasure', 'To have it deleted'],
            ['Objection', 'To have us stop using it when we rely on a legitimate interest'],
            ['Restriction', 'To have us keep it without using it'],
            ['Portability', 'To receive it in a format you can take elsewhere'],
            ['Withdrawing consent', 'At any time, without affecting what has already been done'],
            ['Not being subject to automated decisions', 'We do not take them or create profiles']] },
          `Write to ${M} or to the address in section 1 and say which right you are exercising. It is free. We will reply within one month at most, which may be extended by two further months in complex cases.`,
          'If there are reasonable doubts about your identity, we will ask you for additional information, so as not to give your data to someone else. If a request is manifestly unfounded or excessive, we may refuse it, giving reasons, or charge a reasonable fee (Art. 12.5 GDPR).',
          'We cannot delete data that the law requires us to keep or that is needed for a claim. If you ask us to delete essential data before the race, we cannot maintain your registration and the withdrawal terms in the rules will apply.',
          `You can also complain to the Spanish Data Protection Agency, C/ Jorge Juan, 6, 28001 Madrid (${AEPD}).`]],
        ['10. Cookies and storage on your device', [
          'This website uses no cookies, advertising or analytics tools. It only stores in your browser what is needed to remember your choices:',
          { h: ['Name', 'What it is for', 'Duration'], r: [
            ['larre-tema', 'Remembering light or dark mode', 'Until you delete it'],
            ['larre-launch-…', 'Not repeating the opening notice on the same day', 'Until you delete it'],
            ['larre-rb', 'Remembering your roadbook options', 'Until you delete it'],
            ['larre-ins-borrador', 'Not losing the registration form if you go back. It does not include the ID document, date of birth, emergency contact or notes', 'Until you pay or close the tab']] },
          'That information stays on your device. If you pay, Stripe’s page may use its own cookies, under its policy.']],
        ['11. Minors', ['Only people who are 18 or over on the day of the start may take part or volunteer. If we detect a minor’s data in the forms, we will delete it.']],
        ['12. Security', [
          'We use encrypted connections, encryption of the most sensitive data in the website’s storage, and restricted access. No system is infallible: if a breach poses a high risk to you, we will notify you without undue delay.',
          'Please also take care of your pre-registration code and your email, and do not send us card details or documents we have not asked for.']],
        ['13. Changes', ['We may update this policy because of legal, technical or race changes. If the change is significant, we will email you before applying it and, where necessary, ask for your permission. You can ask us for previous versions.']]
      ]
    },
    capa: {
      h: 'Basic information on data protection',
      k: { resp: 'Controller', fin: 'Purpose', base: 'Legal basis', dest: 'Recipients', der: 'Rights', ley: 'Legislation', mas: 'More information' },
      ley: 'Regulation (EU) 2016/679, General Data Protection Regulation (GDPR), and Spanish Organic Law 3/2018 on Personal Data Protection and Guarantee of Digital Rights (LOPDGDD).',
      resp: 'Ignacio Martín Sanz Arana (Ultra Trail Larre®).',
      der: 'Access, rectification, erasure, objection, restriction, portability and withdrawal of consent, at ignacio@musubigara.org.',
      mas: 'Full <a href="{priv}">privacy policy</a>.',
      pre: { fin: 'Managing your request for a place.', base: 'Your request; your consent for optional items.', dest: 'Technology providers, some in the United States and Singapore, with safeguards.' },
      ins: { fin: 'Managing your registration, payment, insurance, safety and results.', base: 'Contract, legal obligation and legitimate interest; your consent for optional items.', dest: 'Technology and GPS providers, payment entities, insurance broker and insurers, and emergency services. Some are in the United States and Singapore, with safeguards.' },
      vol: { fin: 'Organising the volunteers.', base: 'Your request; your consent for the use of your image.', dest: 'Technology providers, some in the United States and Singapore, with safeguards, and the insurer if we confirm you.' },
      col: { fin: 'Dealing with your proposal.', base: 'Your request and legitimate interest in the professional relationship.', dest: 'Technology providers, some in the United States and Singapore, with safeguards.' }
    }
  }
};
