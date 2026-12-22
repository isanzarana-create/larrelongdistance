# Cifrado de datos personales en Netlify Blobs (20/12/2026)

Qué se cifra (AES-256-GCM, clave `DATOS_CLAVE` de Netlify; módulos `netlify/functions/_lib/cifrado.mjs` y `campos.mjs`):

| Almacén | Campos cifrados | Sin cifrar (hace falta para funcionar) |
|---|---|---|
| `voluntarios` | DNI/NIE, fecha de nacimiento, móvil, salud, contacto y teléfono de emergencia | id, fecha, idioma, nombre, correo, talla, disponibilidad… |
| `preinscripciones` | teléfono | código, fecha, nombre, correo, modalidad… |
| `inscripciones` (rama `pagos-inscripcion`) | la ficha entera | estado, caducidad, modalidad, huella del equipo |

- **Sin `DATOS_CLAVE`** (o mal escrita): voluntarios y preinscripción siguen funcionando, pero los campos sensibles **no se guardan** en el almacén (llegan a la hoja y al correo de Ignacio, como antes). La inscripción con pago no se abre.
- **Fichas anteriores al 20/12/2026**: se cifran solas en la primera sincronización con la clave puesta (cada día a las 05:10 UTC y tras cada despliegue). Sin clave no se tocan: nunca se borra nada.
- **Crear la clave** (una sola vez, la misma para voluntarios, preinscripción e inscripción): ver `docs/PAGOS.md` de la rama de pago, apartado «Seguridad de los datos» (PowerShell). Marcarla como secreta en Netlify y guardarla en el gestor de contraseñas: **si se pierde o se cambia, lo cifrado no se puede leer.**
- **Qué no cubre**: la hoja de Google y el correo interno llevan los datos legibles (los necesita Ignacio). Ahí protege el acceso a esas cuentas: doble factor de Google y hojas sin compartir por enlace. Netlify Forms guarda la copia de seguridad de la preinscripción, también legible.
