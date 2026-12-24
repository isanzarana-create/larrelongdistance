# Protección de datos: cómo cumple la web lo que promete

Texto: `tools/i18n/privacidad.mjs` (ES manda; EU y EN deben tener la misma estructura). Versión: `netlify/functions/_lib/legal.mjs`.
**Si cambia el texto, sube `PRIV_VERSION` y la fecha en el mismo commit.** Cada envío guarda versión, fecha y casillas (`privacidad`).

## Plazos automáticos (`purga-diaria`, 04:40 UTC)
- Código derivado de la IP y huecos de reserva: 24 horas.
- Inscripción sin pagar (pendiente, caducada o fallida): 7 días, con sus enlaces de documento y sesión.
- Nunca toca inscripciones pagadas, en proceso de pago o anuladas.
- El mismo proceso repone en la hoja las inscripciones pagadas que falten.

## Plazos manuales
| Fecha | Qué se borra | Dónde |
|---|---|---|
| 15/11/2027 | Preinscripciones que no acabaron en inscripción | Blobs, Netlify Forms, hoja, correo y CRM |
| 30 días tras la prueba | Contactos de emergencia y salud de voluntarios | Blobs, hojas y correo |
| 30 días tras la clasificación definitiva | Posiciones GPS | Proveedor (con certificado de borrado) |
| 30 días tras resolver | Justificantes médicos | Correo |
| 12 meses tras el último contacto | Colabora y consultas | Blobs, Netlify Forms, correo y CRM |

## Reglas
- Ningún aviso por correo lleva documento, nacimiento, emergencia, seguro ni salud.
- Imagen, mapa, novedades y WhatsApp: casillas opcionales y sin marcar. Nunca pueden bloquear un envío.
- Sin analítica ni recursos de terceros. Si se añade alguno, antes se pide consentimiento y se cambia la política.
- Antes de contratar el GPS: evaluación de impacto y contrato de encargado; después, nombrar al proveedor en la política.
- Los datos de corredores y voluntarios no se entregan a asistentes de IA, patrocinadores ni plataformas de publicidad.
