# Inscripción con pago (Stripe Checkout): puesta en marcha

## Cómo funciona
1. El corredor rellena el formulario de `/inscripcion/` (o `/en/registration/`).
2. `POST /api/inscripcion` valida los datos, reserva la plaza 30 minutos y crea una página de pago de Stripe.
3. El corredor paga en la página de Stripe. Ve los métodos activados en el panel que sirven para su país y su dispositivo: tarjeta, Apple Pay, Google Pay, Bizum, PayPal, Klarna, iDEAL | Wero…
4. Stripe avisa a `POST /api/stripe-webhook` (firmado). **Solo ahí** la inscripción pasa a «pagada», se envía el correo al corredor y el aviso a Ignacio, y se marca el código de preinscripción como usado.
5. El corredor vuelve a `/inscripcion/confirmacion/`, que muestra el estado.

El código no fija los métodos de pago. Se activan y desactivan en el panel de Stripe, sin tocar la web.

## Pasos de Ignacio (en este orden)

### A. Stripe, en modo de prueba
1. Panel de Stripe → **Desarrolladores → Claves de API** (modo de prueba). Copia la clave secreta `sk_test_…`.
2. **Desarrolladores → Webhooks → Añadir destino**. Usa:
   - URL: `https://ultratraillarre.org/api/stripe-webhook`. Para probar en una previsualización, usa la URL de la previsualización.
   - Eventos: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `checkout.session.expired`, `charge.refunded`, `charge.dispute.created`.
   - Copia el **secreto de firma** `whsec_…`.
3. **Configuración → Métodos de pago**. Activa Tarjetas, Apple Pay, Google Pay, Bizum (pide aprobación y tu DNI en Configuración → Impuestos), Klarna, iDEAL | Wero y PayPal (conecta tu cuenta PayPal Business; ver más abajo).
4. **Configuración → Empresa → Datos públicos**. Revisa el nombre que verá el corredor y el texto del extracto bancario, por ejemplo `ULTRA TRAIL LARRE`.

### B. Netlify → Site configuration → Environment variables
| Variable | Valor |
|---|---|
| `STRIPE_SECRET_KEY` | `sk_test_…` para probar; `sk_live_…` al abrir |
| `STRIPE_WEBHOOK_SECRET` | `whsec_…` del destino de webhook (uno distinto en prueba y en real) |
| `INSCRIPCION_ABRE` | opcional; por defecto `2027-01-02T00:00:00+01:00` |
| `INSCRIPCION_CIERRA` | opcional; por defecto `2027-10-15T23:59:59+02:00` |
| `INSCRIPCION_PLAZAS` | opcional; por defecto `300` (cuenta por corredor, también en relevos) |
| `GASTOS_GESTION_PCT` | porcentaje de gastos de gestión sobre la cuota. Vacío = no se cobran |
| `SEGURO_DIA_COSTE` | lo que cobra la aseguradora por participante, en euros. Vacío = seguro sin precio: no se cobra en la inscripción |
| `SEGURO_DIA_SUPLEMENTO` | euros que se suman al coste del seguro |
| `SHEETS_INSCRIPCIONES_URL` | opcional; app web de Apps Script para una hoja «Inscripciones» (columnas en `_lib/sheets.mjs`, `INS_HEADERS`) |

Los gastos de gestión y el seguro son datos internos: sus valores van solo en Netlify, porque este repositorio es público. El corredor ve los importes en euros antes de pagar. Cambiar una variable exige un nuevo despliegue.

Las claves las pegas tú en Netlify. Nunca van en el repositorio ni en un chat.

### C. Ensayo (previsto el 28 dic 2026)
1. En la previsualización de la rama `pagos-inscripcion`, pon `INSCRIPCION_ABRE` en una fecha pasada (solo en *Deploy Previews*).
2. Inscríbete con la tarjeta de prueba `4242 4242 4242 4242`, cualquier fecha futura y cualquier CVC. Prueba también Bizum y PayPal en modo de prueba.
3. Comprueba: el correo al corredor, el aviso a ignacio@musubigara.org, la página de confirmación y el pago en Stripe.
4. Prueba también: cancelar en la página de Stripe, un DNI con la letra mal y un código de preinscripción inventado.

### D. Paso a real (antes del 2 ene 2027)
1. Cambia `STRIPE_SECRET_KEY` a `sk_live_…`. Crea el webhook en modo real y pon su `whsec_…`.
2. **Antes de fusionar:** el reglamento ya lleva los arts. 7, 9, 15, 16, 17 y 19 nuevos (ES, EU, EN). Falta publicar la lista cerrada de causas médicas en el art. 17.2 (lista, importe, plazo y justificante), que la web promete antes del 2 de enero de 2027, y quitar esa promesa de las páginas de inscripción. `GASTOS_GESTION_PCT` debe dar los totales del art. 7 (194,25 € y 141,75 €). Después, fusiona la rama en `main`.
3. Haz un pago real pequeño de prueba si quieres y devuélvelo desde el panel.

## PayPal
Tienes una cuenta PayPal Business aparte. Lo recomendado es **conectarla dentro de Stripe** (Configuración → Métodos de pago → PayPal). Así PayPal aparece en la misma página de pago y la web no necesita una segunda integración. Puedes elegir que el dinero se liquide en tu saldo de Stripe o en tu saldo de PayPal.

## Riesgos conocidos (peor caso)
- **Klarna** restringe a organizadores de eventos y venta de entradas. Puede rechazar la cuenta o retirarla más adelante. El resto de métodos sigue funcionando.
- **Bizum** exige aprobación, DNI y el NIF visible en la web (ya está en el aviso legal). No admite pagos de más de 5.000 €.
- **Pagos simultáneos con la última plaza:** si dos personas pagan a la vez la plaza 300, la segunda queda «pagada» con el aviso «SUPERA EL CUPO». Tú decides si amplías el cupo o devuelves el importe. Nada se devuelve automáticamente.
- **iDEAL** está pasando a llamarse Wero (2026–2028). Stripe lo gestiona, pero puede pedirte activar Wero más adelante.
