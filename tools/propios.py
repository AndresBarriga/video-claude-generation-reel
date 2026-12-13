"""Nuestros reels con la misma ficha que el radar: busca en la API (nuestra cuenta) los de datos/propios-muestra.json
por fecha + primeras palabras y escribe datos/radar-propios.json en el formato de datos/radar.json.
Luego: RADAR_JSON=datos/radar-propios.json RADAR_CUENTAS=ultimo.pegue RADAR_TOP=40 python3 tools/radar-media.py
"""
import json, os, urllib.request, urllib.parse
TOKEN = os.environ["IG_TOKEN"]; VER = os.environ.get("IG_API_VERSION", "v25.0"); IG = os.environ.get("IG_USER_ID", "17841432994190346")
url = f"https://graph.facebook.com/{VER}/{IG}/media?" + urllib.parse.urlencode({"fields": "id,caption,permalink,timestamp,media_url,media_product_type", "limit": 100, "access_token": TOKEN})
media = []
while url and len(media) < 400:
    j = json.load(urllib.request.urlopen(url)); media += j.get("data", []); url = j.get("paging", {}).get("next")
muestra = json.load(open("datos/propios-muestra.json"))["reels"]
norm = lambda s: " ".join((s or "").lower().split())
top = []
for r in muestra:
    c = [m for m in media if m["timestamp"][:10] == r["fecha"] and norm(m.get("caption"))[:15] == norm(r["empieza"])[:15]]
    if not c:
        c = [m for m in media if norm(m.get("caption")).startswith(norm(r["empieza"])[:12])]
    if not c: print("no encontrado:", r); continue
    m = c[0]
    top.append({"id": m["id"], "url": m["permalink"], "video": m.get("media_url"), "fecha": r["fecha"], "vistas": r["vistas"], "ratio": 99,
                "skip": r["skip"], "grupo": r["grupo"], "pie": (m.get("caption") or "")[:160], "pie_completo": m.get("caption") or ""})
json.dump({"cuentas": [{"user": "ultimo.pegue", "seguidores": 0, "mediana": 0, "tipo": "propio", "top": top}]}, open("datos/radar-propios.json", "w"), ensure_ascii=False, indent=1)
print(f"{len(top)}/{len(muestra)} reels propios encontrados")
