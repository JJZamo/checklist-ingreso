# DESIGN.md — Ingreso a Nursery

## Discovery

- **Artifact:** mobile app (web app instalable en la pantalla de inicio del iPhone).
- **Who / why:** dos padres que preparan el ingreso de su hijo a preescolar en enero. Una acción principal: marcar lo que ya está hecho y ver qué sigue.
- **Adjectives:** calmado, ordenado, cálido, preciso.
- **Essence:** agenda cálida nocturna.

## Aesthetic and signature move

- **Aesthetic:** modo oscuro cálido (casi negro con tinte ámbar), una sola acción de color, tipografía editorial suave en títulos y sans amigable en el cuerpo. Sin tarjetas decorativas ni sombras.
- **Signature move:** el **riel de fases**: cinco segmentos fijos bajo la barra superior que se llenan conforme avanzan las tareas de cada fase. La fase en curso lleva borde ámbar y una atrasada, borde rojo. Tocar un segmento abre esa fase.

## Typography

- Display: **Fraunces** (SOFT 100, opsz óptico) para títulos y la cuenta regresiva.
- Body: **Figtree** 400–700.
- Escala 1.25, base 16 px: 12.8 · 16 · 20 · 25 · 31.25 · 48.8.

## Color (OKLCH)

| Rol | Valor |
| --- | --- |
| bg | `oklch(0.17 0.012 60)` |
| surface | `oklch(0.215 0.013 60)` |
| surface-2 | `oklch(0.255 0.014 60)` |
| border | `oklch(0.32 0.014 60)` |
| fg | `oklch(0.94 0.012 80)` |
| muted | `oklch(0.72 0.016 70)` |
| accent (caléndula) | `oklch(0.80 0.135 68)` |
| accent-fg | `oklch(0.22 0.035 60)` |
| success (salvia) | `oklch(0.77 0.085 160)` |
| warning | `oklch(0.83 0.12 90)` |
| error | `oklch(0.71 0.14 28)` |

Distribución 60-30-10: neutros cálidos, salvia para progreso y ámbar solo para la acción principal, la fase en curso y la etiqueta "Prioridad".

## Tokens

- Espaciado base 4 px: 4 · 8 · 12 · 16 · 24 · 32 · 48.
- Radios: 10 px (superficies y botones) y píldora (chips, interruptor).
- Elevación por luminosidad (bg → surface → surface-2). Sin sombras.
- Movimiento: `cubic-bezier(.2,.8,.2,1)`, 140 ms (feedback) y 220 ms (vistas, hojas).

## Craft layer

- **Layout:** barra superior fija con riel de fases; contenido de una columna (máx. 640 px); barra de pestañas inferior (Hoy, Plan, Buscar, Ajustes) dentro de la zona del pulgar, respetando las áreas seguras.
- **Components:** filas de tarea como `role=checkbox` de 52 px mínimo; botones jerarquizados (primario ámbar, secundario superficie, terciario texto, destructivo rojo suave); hojas inferiores para confirmar y para la primera conexión; avisos breves.
- **Motion:** check con escala y opacidad; entrada de vista con 6 px de desplazamiento; respeta `prefers-reduced-motion`.
- **Icons:** trazo 1.8, extremos redondos, retícula de 24 px, `currentColor`.
- **Imagery:** ninguna; el riel de fases es la pieza visual.
- **Dark mode:** diseñado como modo único, no invertido; texto blanco roto, acento desaturado.
- **Accessibility:** foco visible con doble anillo; objetivos de 44 px o más; "Prioridad" y el estado de cada fase se dicen con texto, no solo con color.

## Privacy

Sin nombre de la escuela ni del niño. El avance vive en `checklist-ingreso.json` en Google Drive con permiso `drive.file`.

## Slop audit

Pasa: sin Inter ni morados, sin gradientes, sin bordes laterales de acento, sin sombra más borde en el mismo elemento, radios de 10 px o menos en superficies, jerarquía de botones por importancia, estados vacíos diseñados y sin errores de script en carga.

## Changelog

- 1.0.0: rebuild como app móvil con pestañas, riel de fases, fecha de ingreso editable e inicio de sesión por redirección en modo pantalla de inicio.
