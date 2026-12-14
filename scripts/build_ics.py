#!/usr/bin/env python3
"""Genera calendario.ics (suscripción webcal) a partir de calendario.json.

Incluye solo las fechas de nivel "todos" y "preescolar"; las de otros niveles se quedan fuera.
Correr después de cada cambio en calendario.json:  python3 scripts/build_ics.py
"""
import json
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def tx(s):
    return str(s).replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,").replace("\n", "\\n")


def main():
    data = json.loads((ROOT / "calendario.json").read_text(encoding="utf-8"))
    stamp = data.get("actualizado", "2026-01-01").replace("-", "") + "T000000Z"
    lines = [
        "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//checklist-ingreso//ES", "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH", "X-WR-CALNAME:Calendario escolar", "REFRESH-INTERVAL;VALUE=DURATION:P1D",
        "X-PUBLISHED-TTL:P1D",
    ]
    for e in data["eventos"]:
        if e.get("nivel", "todos") not in ("todos", "preescolar"):
            continue
        ini = date.fromisoformat(e["inicio"])
        fin = date.fromisoformat(e.get("fin", e["inicio"])) + timedelta(days=1)
        lines += [
            "BEGIN:VEVENT", f"UID:{e['id']}@checklist-ingreso", f"DTSTAMP:{stamp}",
            f"DTSTART;VALUE=DATE:{ini:%Y%m%d}", f"DTEND;VALUE=DATE:{fin:%Y%m%d}",
            f"SUMMARY:{tx(e['titulo'])}",
        ]
        if e.get("nota"):
            lines.append(f"DESCRIPTION:{tx(e['nota'])}")
        lines += ["TRANSP:TRANSPARENT", "END:VEVENT"]
    lines.append("END:VCALENDAR")
    (ROOT / "calendario.ics").write_text("\r\n".join(lines) + "\r\n", encoding="utf-8", newline="")
    print("calendario.ics:", sum(l == "BEGIN:VEVENT" for l in lines), "eventos")


if __name__ == "__main__":
    main()
