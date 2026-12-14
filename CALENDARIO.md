# CALENDARIO.md — Fechas

La pestaña **Fechas** lee `calendario.json`, que vive en este repo público. Solo etiquetas genéricas: sin nombre de la escuela, logotipos ni lemas. El PDF original no se sube al repo.

## Formato de `calendario.json`

```json
{
  "ciclo": "2026-2027",
  "actualizado": "2026-12-14",
  "eventos": [
    {"id": "e-0302", "inicio": "2027-03-02", "fin": "2027-03-05", "tipo": "family", "titulo": "Family Conference", "nivel": "todos", "nota": "", "fase": ""}
  ]
}
```

| Campo | Obligatorio | Notas |
| --- | --- | --- |
| `id` | sí | Único y estable; también es el UID del evento en el calendario del teléfono. |
| `inicio` | sí | `AAAA-MM-DD`. |
| `fin` | no | Último día incluido, para rangos. |
| `tipo` | sí | `vacaciones`, `family`, `consejo`, `suspension`, `inicio`, `fin`, `orientacion`, `graduacion`, `plus` (programa complementario), `nursery`. |
| `titulo` | sí | Máx. 100 caracteres. |
| `nivel` | no | `todos` (por defecto), `preescolar` o `prepa`. Los de `prepa` se ocultan salvo que se active "Mostrar fechas de otros niveles". |
| `nota` | no | Máx. 200 caracteres. |
| `fase` | no | `f1` a `f5`: el evento abre esa fase del plan. |

Vacaciones, consejo técnico y suspensión cuentan como días sin clases.

## Fechas del checklist

La app agrega sola, sin tocar el JSON: la fecha de ingreso (Ajustes), el cierre sugerido de cada fase y las tareas agregadas con fecha (campo `f`, sincronizado por el servicio de Apps Script).

## Suscripción

`calendario.ics` es la versión para suscribirse desde el teléfono (`webcal://`), con fechas de nivel `todos` y `preescolar`. Después de cambiar `calendario.json`:

```
python3 scripts/build_ics.py
```
