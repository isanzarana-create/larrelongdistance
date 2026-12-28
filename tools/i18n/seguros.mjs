// Bloque «Seguros»: tres piezas y, debajo, el texto explicativo en letra pequeña.
// Se usa en el formulario (con la casilla obligatoria de accidentes) y en la página de inscripción (solo lectura).
// La nota no baja de 12 px: la ley exige un mínimo de 2,5 mm en las condiciones de contratación con consumidores (art. 80.1.b TRLGDCU).
// EU: primera pasada técnica de Claude, pendiente de revisión de Ignacio. Hoy no hay página de inscripción en euskera.
export default {
  es: {
    rc: ['Responsabilidad civil', 'Incluida', 'con tu dorsal'], acc: ['Accidentes', '9 €', 'obligatorio'], can: ['Cancelación', 'Sin cotización', 'te avisaremos'],
    off: 'Marca para aceptar', on: 'Aceptado',
    nota: [
      ['RC', 'Cubre la responsabilidad de la organización, no los daños que causes tú a otras personas. No tienes que acreditar nada.'],
      ['Accidentes', 'Obligatorio también con licencia federativa u otro seguro: sin él no se participa. Al marcarlo aceptas ser persona asegurada, también en caso de fallecimiento. Cubre durante la prueba, según su póliza. Te enviaremos por correo sus coberturas, límites y exclusiones en cuanto se emita, siempre antes de la prueba.'],
      ['Cancelación', 'Lo ofreceremos a la mayor brevedad posible, en cuanto tengamos cotización, y te escribiremos. Será voluntario. Hoy no podemos garantizarlo.']
    ],
    pie: 'Mediadora: Belsue Mediación de Seguros, S.L. (Zaragoza).', art: ['Artículo 11', '/reglamento/#art-11']
  },
  eu: {
    rc: ['Erantzukizun zibila', 'Barne', 'zure dortsalarekin'], acc: ['Istripuak', '9 €', 'derrigorrezkoa'], can: ['Ezeztapena', 'Kotizaziorik gabe', 'abisatuko dizugu'],
    off: 'Markatu onartzeko', on: 'Onartuta',
    nota: [
      ['EZ', 'Antolakuntzaren erantzukizuna estaltzen du, ez zuk beste pertsona batzuei eragindako kalteak. Ez duzu ezer egiaztatu behar.'],
      ['Istripuak', 'Derrigorrezkoa, federazio-lizentzia edo beste aseguru bat izan arren: hori gabe ez da parte hartzen. Markatzean, aseguratua izatea onartzen duzu, baita heriotza-kasurako ere. Probak irauten duen bitartean estaltzen du, bere polizaren arabera. Estaldurak, mugak eta salbuespenak posta bidez bidaliko dizkizugu jaulki bezain laster, beti proba baino lehen.'],
      ['Ezeztapena', 'Ahalik eta lasterren eskainiko dugu, kotizazioa izan bezain laster, eta idatziko dizugu. Borondatezkoa izango da. Gaur ezin dugu bermatu.']
    ],
    pie: 'Bitartekaria: Belsue Mediación de Seguros, S.L. (Zaragoza).', art: ['11. artikulua', '/eu/araudia/#art-11']
  },
  en: {
    rc: ['Civil liability', 'Included', 'with your bib'], acc: ['Accident', '€9', 'mandatory'], can: ['Cancellation', 'No quote yet', 'we will let you know'],
    off: 'Tick to accept', on: 'Accepted',
    nota: [
      ['Liability', 'Covers the organiser’s liability, not damage you cause to other people. You don’t have to prove anything.'],
      ['Accident', 'Mandatory even with a federation licence or other insurance: without it you cannot take part. By ticking it you accept being an insured person, including in the event of death. It covers you during the race, under its policy. We will email you its cover, limits and exclusions as soon as it is issued, always before the race.'],
      ['Cancellation', 'We will offer it as soon as possible, once we have a quote, and we will write to you. It will be optional. We cannot guarantee it today.']
    ],
    pie: 'Intermediary: Belsue Mediación de Seguros, S.L. (Zaragoza, Spain).', art: ['Article 11', '/en/rules/#art-11']
  }
};
