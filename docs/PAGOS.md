# Inscripción con pago (Stripe Checkout): puesta en marcha

## Cómo funciona
1. El corredor rellena el formulario de `/inscripcion/` (o `/en/registration/`).
2. `POST /api/inscripcion` valida los datos, reserva la plaza 30 minutos y crea una página de pago de Stripe.
3. El corredor paga en la página de Stripe. Ve los métodos activados en el panel que sirven para su país y su dispositivo: tarjeta, Apple Pay, Google Pay, Bizum, iDEAL | Wero…
4. Stripe avisa a `POST /api/stripe-webhook` (firmado). **Solo ahí** la inscripción pasa a «pagada», se envía el correo al corredor, se añade la fila a la hoja «Inscripciones» (el aviso por correo a Ignacio de cada inscripción está apagado desde el 30 dic 2026 para ahorrar cupo de Resend; sale solo si se supera el cupo de plazas o con `INSCRIPCION_AVISO=si`), y se marca el código de preinscripción como usado.
5. El corredor vuelve a `/inscripcion/confirmacion/`, que muestra el estado.

El código no fija los métodos de pago, salvo dos que excluye: Klarna (decisión de Ignacio, 17 dic 2026) y PayPal (descartado, 29 dic 2026). Los demás se activan y desactivan en el panel de Stripe, sin tocar la web. Amazon Pay y Link se ofrecen: decisión de Ignacio, 30 dic 2026.

## Pasos de Ignacio (en este orden)

### A. Stripe, en modo de prueba
1. Panel de Stripe → **Desarrolladores → Claves de API** (modo de prueba). Copia la clave secreta `sk_test_…`.
2. **Desarrolladores → Webhooks → Añadir destino**. Usa:
   - URL: `https://ultratraillarre.org/api/stripe-webhook`. Para probar en una previsualización, usa la URL de la previsualización.
   - Eventos: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`, `charge.refunded`, `charge.dispute.created`.
   - Copia el **secreto de firma** `whsec_…`.
3. **Configuración → Métodos de pago**. Activa Tarjetas, Apple Pay, Google Pay, Bizum (pide aprobación y tu DNI en Configuración → Impuestos) e iDEAL | Wero. PayPal, no: está descartado.
4. **Configuración → Empresa → Datos públicos**. Revisa el nombre que verá el corredor y el texto del extracto bancario, por ejemplo `ULTRA TRAIL LARRE`.

### B. Netlify → Site configuration → Environment variables
| Variable | Valor |
|---|---|
| `STRIPE_SECRET_KEY` | `sk_test_…` para probar; `sk_live_…` al abrir |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…` del destino de webhook (uno distinto en prueba y en real) |
| `DATOS_CLAVE` | **obligatoria**: clave que cifra los datos de los corredores. Sin ella la inscripción no se abre. Ver «Seguridad de los datos» |
| `INSCRIPCION_MAX_SIN_PAGAR` | opcional; plazas sin pagar a la vez por conexión. Por defecto `8` |
| `INSCRIPCION_ABRE` | opcional; por defecto `2027-01-02T00:00:00+01:00` |
| `INSCRIPCION_CIERRA` | opcional; por defecto `2027-09-30T23:59:59+02:00` |
| `INSCRIPCION_PLAZAS` | opcional; por defecto `300` (cuenta por corredor, también en relevos) |
| `SHEETS_INSCRIPCIONES_URL` | **necesaria antes de abrir** (el aviso por correo ya no lleva documento, teléfonos, emergencia ni seguro); app web de Apps Script para una hoja «Inscripciones» (columnas en `_lib/sheets.mjs`, `INS_HEADERS`) |

**Precios.** La cuota, los gastos de gestión y el seguro de accidentes son públicos (art. 7 del reglamento) y viven en `netlify/functions/_lib/precios.mjs`, la única fuente. Las variables antiguas de Netlify `GASTOS_GESTION_PCT`, `BELSUE_ACCIDENTES`, `BELSUE_CANCELACION` y `BELSUE_MARGEN_PCT` ya no se leen: se pueden borrar. Si cambia un importe, cambia también el reglamento; `tests/precios.test.mjs` comprueba que coinciden.

**Seguros.** La responsabilidad civil de la organización va incluida con el dorsal: el corredor no acredita nada. El de accidentes es obligatorio para todos, también con licencia: sin su casilla no hay inscripción. El de cancelación no se ofrece todavía.

El corredor ve el desglose en euros antes de pagar. Cambiar un precio exige un nuevo despliegue.

Las claves las pegas tú en Netlify. Nunca van en el repositorio ni en un chat.

### C. Ensayo (previsto el 28 dic 2026)
1. El PR 15 ya está fusionado (28 dic 2026) y su previsualización quedó anticuada. Desde el 30 dic 2026 el ensayo se hace en la previsualización de la rama `ensayo-pagos` (mismo código que la web). El 30 dic 2026 Ignacio creó en el entorno de prueba de Stripe el destino «Ensayo vista previa 22» (`https://deploy-preview-22--larrelongdistance.netlify.app/api/stripe-webhook`, los 6 eventos) y puso su secreto en `STRIPE_WEBHOOK_SECRET` solo para *Deploy Previews*. Corrección del mismo día: la clave de prueba de Netlify es la del **«Modo de prueba» clásico** de la cuenta, no la del entorno de prueba (sandbox). Su destino «Ultra Trail Larre - previsualizacion (prueba)», que apuntaba a la vista previa 15, apunta ya a la 22, y su secreto está en `STRIPE_WEBHOOK_SECRET` (*Deploy Previews*). El destino «Ensayo vista previa 22» del sandbox sobra. Pon `INSCRIPCION_ABRE` en una fecha pasada (solo en *Deploy Previews*).
2. Inscríbete con la tarjeta de prueba `4242 4242 4242 4242`, cualquier fecha futura y cualquier CVC. Prueba también Bizum en modo de prueba.
3. Comprueba: el correo al corredor, el aviso a ignacio@musubigara.org, la página de confirmación y el pago en Stripe.
4. Prueba también: cancelar en la página de Stripe, un DNI con la letra mal y un código de preinscripción inventado.

### D. Paso a real (antes del 2 ene 2027)
1. Cambia `STRIPE_SECRET_KEY` a `sk_live_…`. Crea el webhook en modo real y pon su `whsec_…`.
2. **Antes de fusionar:** el reglamento ya lleva los arts. 7, 9, 15, 16, 17 y 19 nuevos (ES, EU, EN). La lista de causas médicas del art. 17.2 está publicada. Los totales del art. 7 (217,14 € y 164,64 €) salen de `precios.mjs`. Después, fusiona la rama en `main`.
3. Haz un pago real pequeño de prueba si quieres y devuélvelo desde el panel.

## Seguridad de los datos
- **Cifrado.** Cada ficha se guarda cifrada (AES-256-GCM) en Netlify Blobs. Solo quedan sin cifrar el estado, la caducidad, la modalidad y una huella del equipo, que hacen falta para contar plazas. Las claves del almacén son huellas con secreto: no permiten adivinar un DNI ni un correo.
- **`DATOS_CLAVE`.** Genérala en PowerShell y pégala en Netlify marcada como secreta, sin pasarla por chat ni por correo:
  `$b=[byte[]]::new(32);[Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($b);[Convert]::ToBase64String($b)|Set-Clipboard`
  Usa una clave distinta para *Production* y para *Deploy Previews*. **Guarda la de producción en tu gestor de contraseñas: si se pierde o se cambia, las fichas guardadas no se pueden leer.** No la cambies con inscripciones abiertas.
- **Qué no cubre.** La hoja de Google de inscripciones lleva los datos legibles, y el correo de aviso a la organización, solo nombre, correo e importes: ahí protege el acceso a esas cuentas. Stripe recibe nombre y correo.
- **Plazas sin pagar.** Una conexión puede tener 8 reservas sin pagar a la vez; al pagar o caducar (30 min) se libera el hueco. En IPv6 cuenta la red (/64), con un tope conjunto de 24 por bloque /48. Si un club grande choca con el tope, sube `INSCRIPCION_MAX_SIN_PAGAR` y vuelve a desplegar.
- **Borrar a un corredor que lo pida.** La clave de su ficha se calcula con `DATOS_CLAVE` puesta en el entorno: `node -e "import('./netlify/functions/_lib/inscripcion.mjs').then(m=>console.log(m.keyOf('correo@ejemplo.com')))"`.

## PayPal
**Descartado definitivamente** (decisión de Ignacio, 29 dic 2026). Está excluido en `netlify/functions/_lib/pagos.mjs`: no se ofrece aunque siga activo en el panel de Stripe. No volver a proponerlo.

## Devoluciones
- Se hacen desde el panel de Stripe. El webhook cambia la columna «Estado» de la hoja: `anulada` si se devuelve todo, `pagada · devuelto X €` si es una parte.
- Si la hoja no se puede actualizar, el correo de aviso lo dice y hay que cambiarla a mano.
- Quien se inscribe de nuevo tras una devolución recibe otro número y otra fila.
- Hace falta la versión de `docs/apps-script-inscripciones.gs` con la acción `estado`. Tras pegarla: **Gestionar implementaciones → editar → Versión nueva**, para que la dirección `/exec` no cambie.

## Comprobación automática de los cobros reales
- `comprobacion-pagos`, cada 10 minutos el 31 de diciembre y el 1 y 2 de enero: abre una página de pago real igual que la del corredor, la cierra sin cobrar y espera el aviso firmado de Stripe. Prueba a la vez `STRIPE_SECRET_KEY` y `STRIPE_WEBHOOK_SECRET`.
- Escribe a Ignacio la primera vez que va bien, si falla (uno cada 3 h) y al recuperarse. No ocupa plazas. En Stripe quedan páginas de pago caducadas con el metadato `comprobacion`.

## Alerta del plan de TicketBAI WS
- Con cada pago y cada devolución, la web suma lo cobrado en el mes y lo compara con el plan. Al llegar al 50, 75, 90 y 100 % escribe a Ignacio, una vez por nivel y mes (petición suya, 31/12/2026).
- `TBAI_PLAN` en Netlify: `basico` (por defecto; 30 facturas y 6.000 €), `profesional` (30.000 €) o `avanzado` (sin límite, sin avisos). **Al cambiar de plan, cambia la variable y vuelve a desplegar.**
- Peor caso: importes con IVA; cada devolución cuenta como otra factura. No ve las facturas hechas a mano en TicketBAI WS.

## Riesgos conocidos (peor caso)
- **Bizum** exige aprobación, DNI y el NIF visible en la web (ya está en el aviso legal). No admite pagos de más de 5.000 €.
- **Pagos simultáneos con la última plaza:** si dos personas pagan a la vez la plaza 300, la segunda queda «pagada» con el aviso «SUPERA EL CUPO». Tú decides si amplías el cupo o devuelves el importe. Nada se devuelve automáticamente.
- **iDEAL** está pasando a llamarse Wero (2026–2028). Stripe lo gestiona, pero puede pedirte activar Wero más adelante.

## Correo de apertura a los preinscritos (2 ene 2027)
- La función programada `apertura-inscripcion` corre cada 10 minutos del 1 al 3 de enero y no hace nada antes de `INSCRIPCION_ABRE`. A las 00:00 del 2 de enero escribe a cada preinscrito, en su idioma, con su enlace de pago y su código ya puesto (`/inscripcion/?codigo=…`). Plantilla: `netlify/functions/_lib/emails-apertura.mjs`; cabecera animada: `public/correo/apertura-{es,eu,en}.gif` (`python3 tools/make-mail-assets.py apertura`).
- Cada preinscrito lo recibe una sola vez (almacén `apertura-enviados`). Quien ya usó su código no lo recibe. Tras cada vuelta con envíos te llega un resumen.
- Si los pagos no están listos (sin clave real de Stripe o sin `DATOS_CLAVE`), no se envía nada y te llega un aviso URGENTE. En cuanto se arregle y se publique, sale en la siguiente vuelta.
- **Apagado desde el 30 dic 2026** (decisión de Ignacio: ya escribió él a los preinscritos el 29 de diciembre, y con el plan gratuito de Resend el cupo diario queda para las confirmaciones). Solo saldría con `APERTURA_CORREO=si` en Netlify y un nuevo despliegue.
- Solo corre en la web publicada: el PR tiene que estar fusionado y publicado antes del 1 de enero.
- Resend: Ignacio se queda con el plan gratuito (100 correos al día; decisión del 30/12/2026). La web cuenta los correos de cada día y, al llegar a 90 (`CORREO_AVISO_DIA`), le escribe un aviso URGENTE una sola vez para que pase a un plan de pago. Pasado el límite, los correos esperan: la apertura y el recordatorio se reintentan en la siguiente vuelta; la confirmación de inscripción queda marcada como pendiente.
- Falta la revisión del euskera.

## Recordatorio a los preinscritos (29-31 dic 2026)
- La función programada `recordatorio-inscripcion` corre cada 10 minutos del 29 al 31 de diciembre. Plantilla: `netlify/functions/_lib/emails-recordatorio.mjs`; cabecera: `python3 tools/make-mail-assets.py recordatorio`.
- **Sin `RECORDATORIO_CORREO` en Netlify no se escribe a ningún corredor**: solo sale una muestra en los tres idiomas a `NOTIFY_TO`, una vez.
- Para autorizar el envío (solo con el OK de Ignacio): `RECORDATORIO_CORREO=si` y volver a desplegar. Sale en la siguiente vuelta (cada 10 minutos); para una hora concreta, con `RECORDATORIO_DESDE` (fecha ISO con zona). Para detenerlo: `RECORDATORIO_CORREO=no` y volver a desplegar.
- Una vez por persona (almacén `recordatorio-enviados`), en su idioma. Con Stripe en pruebas no sale y llega un aviso URGENTE.

## Comprobación del 31 dic 2026
- Ignacio volvió a pegar en Netlify (*Production*) el secreto de firma del destino real `https://ultratraillarre.org/api/stripe-webhook` (cuenta real, sin botón de eventos de prueba). Nuevo despliegue para que la web lo use. La firma se comprueba de verdad con el primer pago real.
