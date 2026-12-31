# TicketBAI: factura automática de cada pago de Stripe

Programa propuesto: **TicketBAI WS** (Berein Internet, S.L., Vitoria-Gasteiz), inscrito como «Berein Ticketbai Webservice» en el registro de Álava.
Guía del proveedor: https://ticketbaiws.eus/es/integracion-stripe/

## Qué hace la web
- Cuota, gestión y seguro llevan el 21 % incluido. El del seguro es una decisión prudente de Ignacio (31/12/2026): el corredor paga lo mismo.
- Si un asesor confirma que el seguro está exento, `SEGURO_IVA=no` en Netlify y nuevo despliegue: la línea vuelve a llevar `iva=0` y `causa_exencion=E1`.
- La factura la emite y la envía TicketBAI WS. La web no guarda ninguna clave de ese servicio.
- `STRIPE_FACTURAS` debe seguir apagado: si no, el corredor recibe dos documentos distintos.

## Pasos de Ignacio
1. Crear la cuenta gratuita en TicketBAI WS y dar de alta su NIF, con Araba como Hacienda.
2. Registrar el certificado de dispositivo del proveedor en la sede de la Diputación (número de serie en https://ticketbaiws.eus/es/registro-de-certificado-de-dispositivo/).
3. En Stripe, en modo de prueba, crear una clave restringida para una aplicación de terceros con los permisos de la guía. No pegarla en ningún chat.
4. Pegarla en TicketBAI WS, API > Integraciones > Stripe, y pulsar «Crear el webhook en Stripe».
5. Configurar: entorno Test; IVA por defecto 21 %; «Facturar cobros desde» 02/01/2027; serie propia (por ejemplo UTL27) y otra para rectificativas; envío de la factura por correo.
6. Hacer los ensayos de abajo.
7. Contratar el plan, repetir la clave en modo real y pasar a entorno Real antes del primer cobro.

## Ensayos obligatorios (modo de prueba)
- [ ] Individual 217,14 €: base 179,45 € + IVA 37,69 €
- [ ] Relevos 164,64 €: base 136,07 € + IVA 28,57 €
- [ ] Tarjeta o dirección extranjera: la factura debe llevar el IVA español del 21 %. La carrera se celebra en España
- [ ] Bizum
- [ ] Reembolso total: factura rectificativa
- [ ] El corredor recibe el PDF con su código QR

## Riesgos
- En Álava solo se aceptan facturas de las últimas 24 horas: revisar cada día «Últimos cobros de Stripe».
- Plan según lo facturado al mes: 30 facturas y 6.000 €; 30.000 €; sin límite. El peor caso (300 plazas en enero) son 65.142 €.
- La factura simplificada no lleva los datos del corredor. Si alguien pide una completa, se hace a mano desde TicketBAI WS.
