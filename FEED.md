# FEED.md — Novedades

La pestaña **Novedades** lee `feed.json`, que vive en este repo público. Solo se publican resúmenes genéricos: sin nombre de la escuela ni del niño, sin montos de cuentas, matrículas, claves ni datos de contacto.

## Formato de `feed.json`

```json
{
  "items": [
    {
      "id": "n-20261207-01",
      "fecha": "2026-12-07",
      "etiqueta": "Pagos",
      "titulo": "Título corto y genérico",
      "resumen": "Una o dos frases con lo esencial.",
      "puntos": ["Dato clave 1", "Dato clave 2"],
      "pendientes": ["Acción concreta 1"],
      "fase": "f2"
    }
  ]
}
```

| Campo | Obligatorio | Notas |
| --- | --- | --- |
| `id` | sí | Único y estable. Es lo que marca la nota como vista en cada teléfono. |
| `titulo` | sí | Máx. 140 caracteres. |
| `fecha` | no | `AAAA-MM-DD`. Ordena de la más reciente a la más antigua. |
| `etiqueta` | no | Tema corto (Pagos, Uniformes, Calendario…). Con dos o más temas aparecen filtros. |
| `resumen` | no | Máx. 500 caracteres. |
| `puntos` | no | Hasta 12, de 300 caracteres. |
| `pendientes` | no | Hasta 12; se muestran como "Qué hacer". |
| `fase` | no | `f1` a `f5`. Agrega un botón que abre esa fase del plan. |

Para corregir una nota se reutiliza el mismo `id`; para quitarla se borra del arreglo.
