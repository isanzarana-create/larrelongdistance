// Bloque «Seguros»: tres piezas y, debajo, el texto explicativo en letra pequeña.
// Se usa en el formulario (con la casilla obligatoria de accidentes) y en la página de inscripción (solo lectura).
// La nota no baja de 12 px: la ley exige un mínimo de 2,5 mm en las condiciones de contratación con consumidores (art. 80.1.b TRLGDCU).
// EU: primera pasada técnica de Claude, pendiente de revisión de Ignacio. Hoy no hay página de inscripción en euskera.
export default {
  es: {
    rc: ['Responsabilidad civil', 'Incluida', 'con tu dorsal'], acc: ['Accidentes', '12 €', 'obligatorio'], can: ['Cancelación', 'No incluido', 'te informaremos'],
    off: 'Marca para aceptar', on: 'Aceptado',
    nota: [
      ['RC', 'Cubre la responsabilidad de la organización, no los daños que causes tú a otras personas. No tienes que acreditar nada.'],
      ['Accidentes', 'Obligatorio también con licencia federativa u otro seguro: sin él no se participa. Al marcarlo aceptas quedar incluido en él, en los términos del artículo 11. Se aplica durante la prueba. Si te interesa conocer lo que cubre, la organización te hará llegar una copia de su clausulado: escribe a {mail}.'],
      ['Cancelación', 'La inscripción no lo incluye. La organización lo ofrecerá a la mayor brevedad posible, con carácter voluntario, e informará por correo a todos los inscritos (apartado 17.4).']
    ],
    pie: 'Mediadora: Belsue Mediación de Seguros, S.L. (Zaragoza).', art: ['Artículo 11', '/reglamento/#art-11']
  },
  eu: {
    rc: ['Erantzukizun zibila', 'Barne', 'zure dortsalarekin'], acc: ['Istripuak', '12 €', 'derrigorrezkoa'], can: ['Ezeztapena', 'Ez dago barne', 'jakinaraziko dizugu'],
    off: 'Markatu onartzeko', on: 'Onartuta',
    nota: [
      ['EZ', 'Antolakuntzaren erantzukizuna estaltzen du, ez zuk beste pertsona batzuei eragindako kalteak. Ez duzu ezer egiaztatu behar.'],
      ['Istripuak', 'Derrigorrezkoa, federazio-lizentzia edo beste aseguru bat izan arren: hori gabe ez da parte hartzen. Markatzean, haren barruan egotea onartzen duzu, 11. artikuluaren arabera. Probak irauten duen bitartean aplikatzen da. Zer estaltzen duen jakin nahi baduzu, antolakuntzak haren klausulen kopia bat helaraziko dizu: idatzi {mail} helbidera.'],
      ['Ezeztapena', 'Izen-emateak ez du barne hartzen. Antolakuntzak ahalik eta lasterren eskainiko du, borondatezko gisa, eta posta bidez jakinaraziko die izena emandako guztiei (17.4 atala).']
    ],
    pie: 'Bitartekaria: Belsue Mediación de Seguros, S.L. (Zaragoza).', art: ['11. artikulua', '/eu/araudia/#art-11']
  },
  en: {
    rc: ['Civil liability', 'Included', 'with your bib'], acc: ['Accident', '€12', 'mandatory'], can: ['Cancellation', 'Not included', 'we will keep you informed'],
    off: 'Tick to accept', on: 'Accepted',
    nota: [
      ['Liability', 'Covers the organiser’s liability, not damage you cause to other people. You don’t have to prove anything.'],
      ['Accident', 'Mandatory even with a federation licence or other insurance: without it you cannot take part. By ticking it you agree to be included in it, under the terms of Article 11. It applies during the race. If you would like to know what it covers, the organiser will send you a copy of the policy wording: write to {mail}.'],
      ['Cancellation', 'Registration does not include it. The organiser will offer it as soon as possible, on an optional basis, and will email all registered runners (section 17.4).']
    ],
    pie: 'Intermediary: Belsue Mediación de Seguros, S.L. (Zaragoza, Spain).', art: ['Article 11', '/en/rules/#art-11']
  }
};
