# Preinscripciones en una hoja de cálculo de Google

La fuente de verdad son los registros de Netlify Blobs (almacén `preinscripciones`). La hoja es una vista cómoda:

- **En directo:** cada preinscripción nueva se envía como fila (mejor esfuerzo: si la hoja falla, la preinscripción y los correos funcionan igual).
- **Sincronización diaria** (`preinscripciones-sync`, 05:10 UTC) y **tras cada despliegue de producción** (`deploy-succeeded` → `/api/preinscripciones-sync`): se envían todos los registros y el Apps Script añade solo los códigos que falten. Nunca borra ni duplica.

Hoja: «Preinscripciones Ultra Trail Larre®» (pestaña «Preinscripciones») en el Drive de **ignacio@musubigara.org** (desde el 14 dic 2026; antes estaba en i.sanz.arana@gmail.com).

## Montarla de nuevo
1. Hoja nueva → **Extensiones → Apps Script** → pega `docs/apps-script-preinscripciones.gs`.
2. **Configuración del proyecto → Propiedades del script**: `TOKEN` = una clave larga aleatoria.
3. **Implementar → Nueva implementación → Aplicación web**: ejecutar como *Yo*, acceso *Cualquier usuario*. Copia la URL `/exec`.
4. Netlify → variables de entorno: `SHEETS_WEBHOOK_URL` = URL `/exec`, `SHEETS_WEBHOOK_TOKEN` = la misma clave. Redeploy: la hoja se rellena sola con todo el histórico.

## Si un corredor pide que se borren sus datos
Borrar solo la fila de la hoja no sirve: la sincronización diaria la vuelve a crear desde Netlify Blobs. Orden correcto:
1. **Netlify → Blobs → `preinscripciones`**: abre el registro del corredor (la clave son los 40 primeros caracteres del SHA-256 de su correo en minúsculas), apunta su código y bórralo.
2. **Netlify → Blobs → `preinscripciones-codigo`**: borra la entrada cuya clave es ese código.
3. **Netlify → Forms → `larre-preinscripcion`**: borra el envío de ese correo (mira también en la pestaña de spam).
4. **Hoja de Google**: borra la fila y comprueba al día siguiente que no ha vuelto.
5. **Correo**: borra en ignacio@musubigara.org el aviso de esa preinscripción (y vacíalo de la papelera).

No lo hagas a medias ni cambies el orden. Antes de borrar, confirma que la petición llega desde el correo con el que se preinscribió.

## Inscripciones pagadas (hoja aparte)
Hoja «Inscripciones Ultra Trail Larre®» (pestaña «Inscripciones») en el Drive de **ignacio@musubigara.org**, creada por Ignacio el 30 dic 2026 con `docs/apps-script-inscripciones.gs`. Su propiedad `TOKEN` es la misma que la de preinscripciones (`SHEETS_WEBHOOK_TOKEN`) y su URL `/exec` está en Netlify como `SHEETS_INSCRIPCIONES_URL` (Production; en Deploy Previews solo para la prueba del 30 dic). Cada pago añade su fila al momento, y la purga diaria vuelve a mandar todas las pagadas: la hoja nunca pierde ni duplica un número de inscripción. Lleva DNI, nacimiento y contactos de emergencia: no se comparte por enlace.
