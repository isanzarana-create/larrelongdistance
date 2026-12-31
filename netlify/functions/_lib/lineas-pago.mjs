// Conceptos de la página de pago de Stripe. Los usan la inscripción y la comprobación automática (comprobacion-pagos.mjs):
// así se comprueba exactamente lo mismo que pagará el corredor.
import { insCfg, cents, gestionDe } from './inscripcion.mjs';

export const PRODUCT = {
  es: { individual: 'Inscripción individual', relevos: 'Inscripción en relevos (1 participante)', gestion: 'Gastos de gestión', seguro: 'Seguro de accidentes', seguroDesc: 'Obligatorio para todos los participantes · mediadora: Belsue Mediación de Seguros, S.L.', cancelacion: 'Seguro de cancelación (Belsue)', cancelacionDesc: 'Opcional · se rige por las condiciones de Belsue', desc: 'I Edición · 29 oct–1 nov 2027 · 227 km · Vitoria-Gasteiz · IVA incluido', note: 'La cuota solo se devuelve en los casos de los arts. 16 y 17 del reglamento. Tu plaza se confirma al completarse el pago.' },
  eu: { individual: 'Izen-ematea bakarka', relevos: 'Izen-ematea erreleboka (parte-hartzaile 1)', gestion: 'Kudeaketa-gastuak', seguro: 'Istripu-asegurua', seguroDesc: 'Derrigorrezkoa parte-hartzaile guztientzat · bitartekaria: Belsue Mediación de Seguros, S.L.', cancelacion: 'Ezeztapen-asegurua (Belsue)', cancelacionDesc: 'Aukerakoa · Belsueren baldintzek arautzen dute', desc: 'I. Edizioa · 2027ko urr. 29 – aza. 1 · 227 km · Vitoria-Gasteiz · BEZa barne', note: 'Kuota araudiaren 16. eta 17. artikuluetako kasuetan soilik itzultzen da. Zure plaza ordainketa amaitzean berresten da.' },
  en: { individual: 'Solo registration', relevos: 'Relay registration (1 runner)', gestion: 'Handling fee', seguro: 'Accident insurance', seguroDesc: 'Mandatory for all participants · intermediary: Belsue Mediación de Seguros, S.L.', cancelacion: 'Cancellation insurance (Belsue)', cancelacionDesc: 'Optional · governed by Belsue’s terms and conditions', desc: '1st Edition · 29 Oct–1 Nov 2027 · 227 km · Vitoria-Gasteiz · VAT included', note: 'The fee is only refunded in the cases set out in arts. 16 and 17 of the rules. Your place is confirmed once payment is complete.' }
};

/** Líneas de la página de pago. `segFiscal`: el seguro lleva IVA en la factura. */
export function lineasDePago({ lang, modalidad, iva, cancelacion = 0 }) {
  const c = insCfg(); const P = PRODUCT[lang];
  const cuota = cents(modalidad === 'relevos' ? c.feeRelay : c.feeSolo), gestion = gestionDe(modalidad), seguro = c.accidentes.precio;
  // Seguro: 21 % incluido por defecto (decisión de Ignacio, 31/12/2026). Con SEGURO_IVA=no va exento (art. 20.Uno.16 LIVA).
  // Los metadatos iva y causa_exencion los lee TicketBAI WS para emitir la factura (docs/TICKETBAI.md). Sin ellos aplicaría su IVA por defecto.
  const exento = { metadata: { iva: '0', causa_exencion: 'E1' } };
  const segFiscal = c.seguroConIva && iva;
  const line_items = [{ quantity: 1, price_data: { currency: 'eur', unit_amount: cuota, product_data: { name: `Ultra Trail Larre® 2027 · ${P[modalidad]}`, description: P.desc } }, ...(iva ? { tax_rates: [iva] } : {}) }];
  if (gestion) line_items.push({ quantity: 1, price_data: { currency: 'eur', unit_amount: gestion, product_data: { name: P.gestion } }, ...(iva ? { tax_rates: [iva] } : {}) });
  if (seguro) line_items.push({ quantity: 1, price_data: { currency: 'eur', unit_amount: seguro, product_data: { name: P.seguro, description: P.seguroDesc, ...(segFiscal ? {} : exento) } }, ...(segFiscal ? { tax_rates: [iva] } : {}) });
  if (cancelacion) line_items.push({ quantity: 1, price_data: { currency: 'eur', unit_amount: cancelacion, product_data: { name: P.cancelacion, description: P.cancelacionDesc, ...exento } } });
  return { line_items, segFiscal };
}
