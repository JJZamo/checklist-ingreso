# DESIGN.md — Ingreso a Nursery

## Discovery

- **Artifact:** mobile app (web app instalable en la pantalla de inicio del iPhone).
- **Who / why:** dos padres que preparan el ingreso de su hijo a preescolar en enero. Una acción principal: marcar lo que ya está hecho y ver qué sigue.
- **Adjectives:** calmado, ordenado, cálido, preciso.
- **Essence:** agenda cálida nocturna.

## Aesthetic and signature move

- **Aesthetic:** colores institucionales de la escuela sobre un modo oscuro azul marino. Barra superior en azul de marca (#253081); amarillo (#FFD500) solo para la acción principal, lo completado y la fase en curso. Sin el nombre de la escuela.
- **Signature move:** el **riel de fases**: cinco segmentos en la barra superior que se llenan de amarillo conforme avanzan las tareas. Una línea amarilla marca la fase en curso y una roja la atrasada. El riel también sirve para elegir la fase; la seleccionada se pinta en lila (#E5E9FF).

## Typography

- Display: **Raleway** 800 (tipografía de títulos de la escuela).
- Body: **Montserrat** 400–700 (tipografía de texto de la escuela).
- Escala 1.25, base 16 px: 12.8 · 16 · 20 · 25 · 31.25.

## Color (OKLCH)

| Rol | Valor |
| --- | --- |
| bg | `oklch(0.19 0.075 270)` |
| surface | `oklch(0.24 0.09 270)` |
| surface-2 | `oklch(0.29 0.1 270)` |
| border | `oklch(0.36 0.1 270)` |
| brand (#253081) | `oklch(0.36 0.14 270)` |
| brand-light (#E5E9FF) | `oklch(0.94 0.035 275)` |
| fg | `oklch(0.95 0.025 275)` |
| muted | `oklch(0.80 0.04 275)` |
| accent (#FFD500) | `oklch(0.89 0.18 96)` |
| accent-fg (#00094D) | `oklch(0.21 0.11 268)` |
| error | `oklch(0.72 0.15 25)` |

El azul cae en la banda índigo que el skill pide evitar; aquí se usa porque es el color de marca solicitado.

## Tokens

- Espaciado base 4 px: 4 · 8 · 12 · 16 · 24 · 32 · 48.
- Radios: 10 px (superficies y botones) y píldora (chips, interruptor).
- Elevación por luminosidad (bg → surface → surface-2). Sin sombras.
- Movimiento: `cubic-bezier(.2,.8,.2,1)`, 140 ms (feedback) y 220 ms (vistas, hojas).

## Craft layer

- **Layout:** barra superior fija con riel de fases; contenido de una columna (máx. 640 px); barra de pestañas inferior (Resumen, Plan, Novedades, Fechas, Buscar, Ajustes); días restantes y avance total en el subtítulo de la barra superior dentro de la zona del pulgar, respetando las áreas seguras.
- **Components:** filas de tarea como `role=checkbox` de 52 px mínimo; botones jerarquizados (primario ámbar, secundario superficie, terciario texto, destructivo rojo suave); hojas inferiores para confirmar y para la primera conexión; avisos breves.
- **Motion:** check con escala y opacidad; entrada de vista con 6 px de desplazamiento; respeta `prefers-reduced-motion`.
- **Icons:** trazo 1.8, extremos redondos, retícula de 24 px, `currentColor`.
- **Imagery:** ninguna; el riel de fases es la pieza visual.
- **Dark mode:** diseñado como modo único, no invertido; texto blanco roto, acento desaturado.
- **Accessibility:** foco visible con doble anillo; objetivos de 44 px o más; "Prioridad" y el estado de cada fase se dicen con texto, no solo con color.

## Privacy

Sin nombre de la escuela ni del niño. `feed.json` es público: solo resúmenes genéricos (FEED.md). El avance vive en `checklist-ingreso.json` en Google Drive con permiso `drive.file`.

## Slop audit

Pasa: sin Inter, azul solo por marca, sin gradientes, sin bordes laterales de acento, sin sombra más borde en el mismo elemento, radios de 10 px o menos en superficies, jerarquía de botones por importancia, estados vacíos diseñados y sin errores de script en carga.

## Changelog

- 1.13.0: Resumen > Respuestas muestra un resumen por tema en viñetas (primer día, qué llevar, rutina, salud, entrega y comunicación, extraescolar y pendientes) en lugar de una tarjeta por respuesta. Las respuestas por pregunta quedan en un desplegable compacto y siguen siendo editables.
- 1.12.1: carga única con las respuestas de la llamada del 14 de diciembre (68 respuestas, 5 tareas agregadas e ingreso al 7 de enero). Se mezcla una vez por teléfono; gana el cambio más reciente. Sin nombres del niño ni del personal de la escuela.
- 1.12.2: ajuste único que cambia los nombres del personal por "coordinación" o "la escuela" en los registros que no se han tocado desde la carga.
- 1.12.0: pestaña Fechas (calendario escolar). Lee `calendario.json` (formato en CALENDARIO.md): tarjeta con días para el ingreso y arranque del trimestre, "Lo que viene" con las próximas 4 fechas, mes de lunes a domingo con relleno para vacaciones y Family Conference, anillo para consejo técnico, borde punteado para suspensión y puntos para lo demás; tocar un día muestra sus fechas. Filtro por nivel (lo de Preparatoria oculto por defecto). Suscripción `webcal://` a `calendario.ics` (se regenera con `scripts/build_ics.py`) y descarga .ics con ingreso y tareas con fecha. Enlace con el checklist: la fecha de ingreso, el cierre de cada fase y las tareas agregadas con fecha (campo `f`) aparecen en el calendario y abren su fase. Barra de pestañas de 5 a 6.
- 1.11.0: respuestas por pregunta. Cada pregunta (texto que empieza con ¿) tiene un lápiz en el Plan que abre una hoja para anotar lo que respondieron; guardar una respuesta marca la pregunta como lista. Las respuestas se sincronizan en el mismo registro de la tarea (campos `a` y `ad`, hasta 600 caracteres), se ven bajo la pregunta y en Resumen > Respuestas, agrupadas por sección, y también las encuentra Buscar. No cambia el servicio de Apps Script. Las respuestas viven en el teléfono y en el servicio privado, nunca en el repo público.
- 1.10.0: 11 preguntas nuevas en la fase 1 (materiales, horario, botella, siesta, reposición, lavado de manos, tolerancia de salida, plataformas, Communication Book, reunión de seguimiento) y sección genérica "Salud y emergencias médicas" (sin datos de salud del niño: el repo es público). Migración única que tacha las 7 preguntas que se quitaron.
- 1.9.0: animación de inicio de unos 2 s: el riel de cinco fases se llena de amarillo, aparece el título y la cuenta regresiva. Un toque la salta; no se muestra con movimiento reducido ni tras una actualización automática.
- 1.8.0: pestaña Novedades (newsfeed) que lee `feed.json` del repo: tarjetas con etiqueta, resumen, puntos clave y pendientes; filtros por tema, marca "Nuevo" y globo de no leídas por teléfono, copia sin conexión y botón a la fase relacionada. Formato en FEED.md. Barra de pestañas de 4 a 5.
- 1.7.0: en Ajustes se pueden agregar tareas propias eligiendo fase y sección; se sincronizan, se marcan como las demás, llevan la etiqueta "Agregada" y se pueden quitar.
- 1.6.0: la sincronización pasa de Google Drive con selector de archivos a un servicio de Google Apps Script; sin inicio de sesión ni sesiones que vencen. Si no hay dirección configurada, la app lo pide al abrir.
- 1.5.0: al abrir o volver a la app sin conexión aparece una hoja para conectar o reconectar Drive; "Ahora no" pausa el aviso 10 minutos. Actualización automática con version.json.
- 1.4.0: se quita la gráfica de ritmo; título en Montserrat con suavizado; riel de fases con línea de avance inferior y punto en la fase en curso; pistas en lila tenue.
- 1.3.0: pantalla Resumen al inicio con anillo de avance, gráfica de ritmo contra el plan sugerido (crosshair y ventanita al tocar), barras por fase y vista de tabla. El ritmo real es la única serie de color; el plan va en gris neutro porque el amarillo de marca queda fuera de la banda de luminosidad para dos series categóricas en modo oscuro.
- 1.2.0: secciones contraíbles con estado recordado y botón Contraer o Expandir todo.
- 1.1.0: colores y tipografías institucionales, sin sección Hoy, riel como selector de fase, campo de fecha corregido en iOS.

- 1.0.0: rebuild como app móvil con pestañas, riel de fases, fecha de ingreso editable e inicio de sesión por redirección en modo pantalla de inicio.
