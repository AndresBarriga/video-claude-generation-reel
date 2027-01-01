#!/usr/bin/env python3
"""E152: Whisper escribe «36» y «26» en cifras y no las casa; tiempos medidos en la onda (voz-api.mp3 apretada). Ejecutar tras tools/alinear-fw.py E152."""
import json, os
p = os.path.join(os.path.dirname(__file__), "../../../public/datos/E152.json"); d = json.load(open(p)); P = d["palabras"]
i = next(k for k, x in enumerate(P) if x["w"] == "Treinta"); v = [k for k, x in enumerate(P) if x["w"] == "Veintiséis."][0]
for k, (s, e) in {i: (17.12, 17.38), i + 1: (17.40, 17.52), i + 2: (17.60, 17.94), i + 3: (18.14, 18.22), v: (23.64, 24.38)}.items(): P[k]["start"], P[k]["end"] = s, e
json.dump(d, open(p, "w"), ensure_ascii=False, indent=2); print("ok")
