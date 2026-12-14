// Correos de la inscripción con pago. EU: primera pasada técnica, pendiente de revisión de Ignacio.
import { shell, rowsHtml, esc, MAIL_T } from './emails.mjs';

const fmtEur = (cents) => (cents / 100).toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

const I = {
  es: {
    subject: (r) => `Inscripción confirmada · ${r} · Ultra Trail Larre®`, pre: 'Tu plaza está confirmada. Guarda este correo.', title: 'Inscripción confirmada',
    intro: 'Hemos recibido tu pago y tu plaza en la I Edición de Ultra Trail Larre® (del 29 al 31 de octubre de 2027) está confirmada. Este es tu número de inscripción:',
    nextTitle: 'Qué tienes que hacer ahora',
    next: ['Acredita tu seguro personal de accidentes y responsabilidad civil hasta el 15 de octubre de 2027: responde a este correo adjuntando tu licencia federativa 2027 o el certificado de tu póliza. Sin seguro acreditado no hay dorsal (artículo 11 del reglamento).', 'Revisa el reglamento y el Código Cero: al inscribirte los has aceptado.', 'La cuota no es reembolsable por baja voluntaria y no se admite la cesión del dorsal (artículo 17).', 'Para cualquier cambio o consulta, responde a este correo citando tu número de inscripción.'],
    given: 'Datos de tu inscripción', mode: 'Modalidad', solo: 'Individual', relay: 'Relevos', team: 'equipo', name: 'Nombre y apellidos', paid: 'Importe pagado', ins: 'Seguro declarado', insT: { licencia: 'Licencia federativa', poliza: 'Póliza privada', dia: 'Seguro de día de la organización (por contratar)' },
    legal: 'Recibes este correo porque te has inscrito en Ultra Trail Larre® con esta dirección. Tratamos tus datos según nuestra política de privacidad:', rules: 'Reglamento', rulesUrl: '/reglamento/'
  },
  eu: {
    subject: (r) => `Izen-ematea berretsita · ${r} · Ultra Trail Larre®`, pre: 'Zure plaza berretsita dago. Gorde mezu hau.', title: 'Izen-ematea berretsita',
    intro: 'Zure ordainketa jaso dugu eta Ultra Trail Larre®-ren I. Edizioko (2027ko urriaren 29tik 31ra) zure plaza berretsita dago. Hau da zure izen-emate zenbakia:',
    nextTitle: 'Orain egin behar duzuna',
    next: ['Egiaztatu zure istripu- eta erantzukizun zibileko aseguru pertsonala 2027ko urriaren 15a baino lehen: erantzun mezu honi zure 2027ko federazio-lizentzia edo polizaren ziurtagiria erantsiz. Aseguru egiaztaturik gabe ez dago dortsalik (araudiaren 11. artikulua).', 'Berrikusi araudia eta Zero Kodea: izena ematean onartu dituzu.', 'Kuota ez da itzultzen norberak uko eginez gero, eta ezin da dortsala beste bati laga (17. artikulua).', 'Edozein aldaketa edo galderatarako, erantzun mezu honi zure izen-emate zenbakia aipatuz.'],
    given: 'Zure izen-ematearen datuak', mode: 'Modalitatea', solo: 'Bakarka', relay: 'Erreleboka', team: 'taldea', name: 'Izen-abizenak', paid: 'Ordaindutako zenbatekoa', ins: 'Adierazitako asegurua', insT: { licencia: 'Federazio-lizentzia', poliza: 'Poliza pribatua', dia: 'Antolakuntzaren eguneko asegurua (kontratatzeko)' },
    legal: 'Mezu hau jasotzen duzu helbide honekin Ultra Trail Larre®-n izena eman duzulako. Zure datuak gure pribatutasun-politikaren arabera tratatzen ditugu:', rules: 'Araudia', rulesUrl: '/eu/araudia/'
  },
  en: {
    subject: (r) => `Registration confirmed · ${r} · Ultra Trail Larre®`, pre: 'Your place is confirmed. Keep this email.', title: 'Registration confirmed',
    intro: 'We have received your payment and your place in the 1st Edition of Ultra Trail Larre® (29–31 October 2027) is confirmed. This is your registration number:',
    nextTitle: 'What you need to do now',
    next: ['Prove your personal accident and third-party liability insurance by 15 October 2027: reply to this email attaching your 2027 federation licence or your policy certificate. No proven insurance, no bib (article 11 of the rules).', 'Read the rules and the Zero Code: you accepted them when registering.', 'The fee is not refundable if you withdraw, and bibs cannot be transferred (article 17).', 'For any change or question, reply to this email quoting your registration number.'],
    given: 'Your registration details', mode: 'Category', solo: 'Solo', relay: 'Relay', team: 'team', name: 'Full name', paid: 'Amount paid', ins: 'Insurance declared', insT: { licencia: 'Federation licence', poliza: 'Private policy', dia: 'Organisation day insurance (to be purchased)' },
    legal: 'You are receiving this email because you registered for Ultra Trail Larre® with this address. We process your data according to our privacy policy:', rules: 'Rules', rulesUrl: '/en/rules/'
  }
};

export function insRunnerEmail(lang, r) {
  const t = I[lang] || I.es; const base = MAIL_T[lang] || MAIL_T.es;
  const rows = [[t.mode, r.modalidad === 'relevos' ? `${t.relay} · ${t.team} «${r.equipo}»` : t.solo], [t.name, `${r.nombre} ${r.apellidos}`], [t.paid, fmtEur(r.importe)], [t.ins, t.insT[r.seguro] + (r.seguroEntidad ? ` · ${r.seguroEntidad} · ${r.seguroNumero}` : '')]];
  const body = `<p style="margin:0 0 14px">${esc(base.hello(r.nombre))}</p><p style="margin:0 0 18px">${esc(t.intro)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center" style="margin:0 auto 22px"><tr><td align="center" style="border:2px dashed #FFFFFF;padding:12px 16px;white-space:nowrap;font:700 20px 'IBM Plex Mono','Courier New',monospace;letter-spacing:2px;color:#FFFFFF">${esc(r.ref)}</td></tr></table>
<p style="margin:0 0 8px;font:700 14px 'IBM Plex Mono','Courier New',monospace;text-transform:uppercase;letter-spacing:1px">${esc(t.nextTitle)}</p><ol style="margin:0 0 22px;padding-left:20px">${t.next.map((x) => `<li style="margin:0 0 8px">${esc(x)}</li>`).join('')}</ol>
<p style="margin:0 0 22px"><a href="https://ultratraillarre.org${t.rulesUrl}" style="color:#FFFFFF">${esc(t.rules)} →</a></p>
<p style="margin:0 0 8px;font:700 14px 'IBM Plex Mono','Courier New',monospace;text-transform:uppercase;letter-spacing:1px">${esc(t.given)}</p>${rowsHtml(rows)}`;
  const text = [base.hello(r.nombre), '', t.intro, '', `    ${r.ref}`, '', t.nextTitle, ...t.next.map((x, i) => `${i + 1}. ${x}`), '', `${t.rules}: https://ultratraillarre.org${t.rulesUrl}`, '', t.given + ':', ...rows.map(([k, v]) => `${k}: ${v}`), '', base.sign, base.team, 'https://ultratraillarre.org' + base.home, '', `${t.legal} https://ultratraillarre.org${base.priv}`].join('\n');
  return { subject: t.subject(r.ref), html: shell(lang in I ? lang : 'es', { title: t.title, pre: t.pre, body, legal: t.legal }), text };
}

// Aviso interno (para Ignacio), siempre en castellano y con todos los datos.
export function insInternal(r, extra = {}) {
  const seg = { licencia: 'Licencia federativa', poliza: 'Póliza privada', dia: 'Seguro de día (por contratar)' }[r.seguro];
  const rows = [['Nº inscripción', r.ref], ['Estado', r.estado + (r.exceso ? ' · ⚠ SUPERA EL CUPO DE PLAZAS' : '')], ['Importe', fmtEur(r.importe || 0)], ['Método de pago', r.metodo || '—'], ['Pago Stripe', r.paymentIntent || '—'], ['Código preinscripción', r.codigo || '— (sin preinscripción)'], ['Idioma', (r.lang || 'es').toUpperCase()], ['Modalidad', r.modalidad === 'relevos' ? `Relevos · equipo «${r.equipo}»` : 'Individual'], ['Nombre', r.nombre], ['Apellidos', r.apellidos], ['Documento', r.documento], ['Nacimiento', `${r.nacimiento} (${r.edad} años el día de la prueba)`], ['Sexo', r.sexo], ['Correo', r.email], ['Teléfono', r.telefono], ['País', r.pais], ['Contacto de emergencia', `${r.emergenciaNombre} · ${r.emergenciaTelefono}`], ['Club', r.club || '—'], ['Seguro', seg + (r.seguroEntidad ? ` · ${r.seguroEntidad} · ${r.seguroNumero}` : '')], ['Observaciones', r.observaciones || '—'], ['Plazas pagadas', String(extra.paid ?? '—')], ['Pagada', r.pagada || '—']];
  const title = extra.title || `Nueva inscripción pagada · ${r.ref}`;
  const html = shell('es', { title, pre: `${r.nombre} ${r.apellidos}`, body: `${extra.note ? `<p style="margin:0 0 10px"><strong>${esc(extra.note)}</strong></p>` : ''}<p style="margin:0 0 10px">Responde a este correo para escribir directamente a ${esc(r.nombre)}.</p>${rowsHtml(rows)}`, legal: 'Aviso interno de ultratraillarre.org.' });
  return { subject: `${title} · ${r.nombre} ${r.apellidos}`, html, text: [extra.note || '', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n') };
}
export { fmtEur };
