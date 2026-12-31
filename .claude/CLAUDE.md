# Instrucciones para Claude — ultratraillarre.org (Ultra Trail Larre®)

Repositorio de la web ultratraillarre.org (Ultra Trail Larre®) (de Ignacio Sanz Arana). Netlify publica cada commit en `main`.
Lee esto ANTES de tocar cualquier fichero. Estas reglas existen porque ya hubo fallos en producción
(13, 16 y 17 nov 2026) y Ignacio ha dejado claro que no pueden repetirse.

## 1. Sitemap: cada cambio de HTML lleva su `<lastmod>` en el MISMO commit
- Si un commit cambia una página HTML, ese mismo commit debe poner el `<lastmod>` de su URL en
  `public/sitemap.xml` con la fecha del día (zona Europe/Madrid).
- La web publicada está en `public/`. Hazlo con `node tools/check-seo.mjs --root public --fix-sitemap`, o a mano si editas desde la web de GitHub.
- Si subes varios commits seguidos, el sitemap con las fechas finales va en el PRIMERO
  (si no, cada commit intermedio falla el control).

## 2. Comprobar antes de subir
- Ejecuta `node tools/check-seo.mjs --root public` (la ruta es `tools/`, no `scripts/`) y debe terminar en «✓ Todo correcto».
- Si sale en rojo, NO subas nada hasta corregirlo.
- `check-seo` compara además las horas y el tiempo límite de los textos y del evento de schema.org con
  `tools/data/hechos.json`. Si cambia un dato de la carrera, cámbialo primero en `hechos.json` y después en los textos.

## 3. Una incidencia no está cerrada hasta verla en verde
- Tras cada push, abre `github.com/isanzarana-create/larrelongdistance/actions` y comprueba que
  «Control SEO» está en verde SOBRE TU COMMIT. Si falla, corrígelo ese mismo día y avisa a Ignacio.
- Anotar el problema no es arreglarlo: el arreglo tiene que estar en `main`.
- Si no puedes subir el arreglo (sin permisos, sin sesión en GitHub…), díselo a Ignacio ese
  mismo día con el fichero corregido listo. Nunca lo des por hecho.
- Si no hay acceso por token, se puede editar desde el Chrome de Ignacio con sesión en GitHub:
  `github.com/isanzarana-create/larrelongdistance/edit/main/<fichero>`; comprueba la huella SHA-256 del
  contenido antes de confirmar el commit.

## 4. Datos estructurados (JSON-LD)
- Ningún evento (Event, MusicEvent, SportsEvent…) se publica o modifica sin performer, offers,
  startDate/endDate completos, location, image, organizer, eventStatus y description con datos REALES.
- Si falta un dato, no lo inventes ni publiques incompleto: pregunta a Ignacio.
- Antes de cada commit que toque datos estructurados, pasa la Prueba de resultados enriquecidos de Google.

## 4 bis. Reglamento
- Cada vez que se toque el reglamento (ES/EU/EN), pasa el subagente `reglamento-reviewer` antes del commit
  y corrige lo que señale. La revisión final del euskera es de Ignacio.

## 5. Despliegues de Netlify = créditos
- Cada commit sin `[skip netlify]` es un despliegue y gasta créditos. Agrupa los cambios en el menor
  número de commits; en tandas de varios commits, todos llevan `[skip netlify]` menos el último.
- Commits que no cambian la web publicada (como este fichero) llevan `[skip netlify]`.
- **Máximo dos publicaciones por semana, martes y viernes** (decisión de Ignacio, 16/12/2026; vale para los
  chats y para las tareas programadas). El resto de días, todo commit o fusión a `main` lleva
  `[skip netlify]`: el cambio queda guardado y se le dice a Ignacio qué día sale.
- El martes o el viernes, la primera sesión o tarea que trabaje en el repo publica todo lo acumulado en un
  solo commit sin `[skip netlify]` (si no hay cambio propio, `git commit --allow-empty`), salvo que ese día
  ya se haya publicado. Si una tarea encuentra cambios con más de 4 días sin publicar, los publica aunque
  sea otro día; cuenta como una de las dos de la semana.
- La verificación en vivo y la petición de indexación se hacen tras publicar, no tras el commit guardado.
- No cuentan en el límite: la galería de Instagram (su robot publica cada 4 días y saca también lo acumulado).
- El hook `tools/hooks/aviso-publicacion.mjs` pide confirmación si un commit o push a `main` publicaría fuera de
  martes o viernes sin `[skip netlify]` ni «publícalo ya». El hook `tools/hooks/no-editar-netlify-toml.mjs` impide editar `netlify.toml` a mano.
- Excepciones, que se publican en el momento: web o formulario caídos, un fallo de seguridad, lo necesario
  para la apertura de inscripciones y pagos del 2 de enero de 2027, o que Ignacio diga «publícalo ya».

## 6. Antes de cambios grandes
- Comenta las dudas con Ignacio antes de ejecutar cambios grandes de contenido o diseño.

## 7. Contenido de Ultra Trail Larre®
- La organiza Ignacio Sanz Arana. Nada de Beinke ni de Mugarri como organizador.
- `netlify.toml` lo genera `tools/make-netlify.mjs`: no lo edites a mano.
- No inventes fechas, recorrido, material ni precios que Ignacio no haya confirmado.
- **Regla de oro (Ignacio, 31/12/2026): las cifras de distancia y desnivel son las del GPX oficial: 227 km y +5.290 m.** Da igual lo publicado antes (+5.590 m es un dato viejo y erróneo). No se vuelve a preguntar.
- **Regla de oro (Ignacio, 31/12/2026): la preinscripción se cierra cuando se abre la inscripción con pago, el 2 de enero de 2027 a las 00:00** (`preinscripcionCierra` en `hechos.json`), y se anuncia en todas partes.

