"""Radar: material para desmontar los outliers sin que Andrés pase vídeos.
Lee datos/radar.json; por cada reel ≥3× su mediana aún sin procesar (máx. 8 por ejecución) baja el MP4 a /tmp,
saca fotogramas (1/s los primeros 5 s, luego 1 cada 3 s; 360 px) y transcribe la voz con faster-whisper.
Guarda radar/<cuenta>-<id>/: f_XXs.jpg, transcripcion.txt (con tiempos), pie.txt, meta.json. El MP4 no se guarda.
Uso (lo corre la Action «Radar de virales»): pip install faster-whisper && python3 tools/radar-media.py
Si el dueño desactivó descargas, la API no da el vídeo: queda meta.json con "sin_video": true.
"""
import json, os, subprocess, sys, tempfile, time, urllib.request

MAX, RATIO = int(os.environ.get("RADAR_MAX", "8")), 3
# RADAR_CUENTAS="a,b": procesa los RADAR_TOP mejores reels de esas cuentas aunque no lleguen a 3× (cuentas de formato con vistas siempre altas)
SOLO = [x.strip().lstrip("@").lower() for x in os.environ.get("RADAR_CUENTAS", "").split(",") if x.strip()]
TOP_N = int(os.environ.get("RADAR_TOP", "3"))
# RADAR_IDS="id1,id2" (o códigos de reel como DfNQfA0NE1o): procesa esos reels aunque no entren en los 8 mejores
PEDIDOS = [x.strip() for x in os.environ.get("RADAR_IDS", "").split(",") if x.strip()]
GEMINI = os.environ.get("GEMINI_API_KEY", "")
# RADAR_CUENTAS="cuenta:todo": todos sus reels (radar/<cuenta>.json) → radar/cuenta-<cuenta>/<id>/ con una hoja de contacto en vez de fotogramas.
# Para a los RADAR_MINUTOS para que dé tiempo al commit; se relanza y sigue por donde iba.
ENTERA = SOLO[0].split(":")[0] if len(SOLO) == 1 and SOLO[0].endswith(":todo") else None
if ENTERA: SOLO, TOP_N = [ENTERA], 10**6
FIN = time.time() + 60 * int(os.environ.get("RADAR_MINUTOS", "110"))
import shutil
YTDLP = shutil.which("yt-dlp")  # si la API no da el MP4 (música con derechos, descargas cerradas), se baja el reel público con yt-dlp

def bajar(t, mp4):
    """Baja el MP4: primero media_url de la API; si no hay, yt-dlp con el enlace público."""
    if t.get("video"):
        urllib.request.urlretrieve(t["video"], mp4); return True
    if YTDLP and t.get("url"):
        r = subprocess.run([YTDLP, "-q", "--no-warnings", "-f", "mp4/best", "-o", mp4, "--force-overwrites", t["url"]], capture_output=True, text=True, timeout=180)
        if r.returncode == 0 and os.path.exists(mp4): return True
        print(f"yt-dlp falló {t['url']}: {(r.stderr or '')[-200:]}")
    return False
GEMINI_MAX = int(os.environ.get("GEMINI_MAX", "10"))  # vídeos ya procesados a los que añadir la ficha de Gemini por ejecución
radar = json.load(open(f"radar/{ENTERA}.json" if ENTERA else os.environ.get("RADAR_JSON", "datos/radar.json")))
pendientes, pedidos, solo_gemini = [], [], []
for c in radar["cuentas"]:
    for t in c["top"]:
        d = f"radar/cuenta-{c['user']}/{t['id']}" if ENTERA else f"radar/{c['user']}-{t['id']}"
        sin_v = os.path.exists(f"{d}/meta.json") and json.load(open(f"{d}/meta.json")).get("sin_video")
        if os.path.exists(f"{d}/meta.json") and not (sin_v and YTDLP and (not SOLO or c["user"].lower() in SOLO)):
            if GEMINI and t.get("video") and not os.path.exists(f"{d}/gemini.json") and (c["user"].lower() in SOLO if SOLO else t.get("ratio") and t["ratio"] >= RATIO):
                solo_gemini.append((d, c, t))
            continue
        if SOLO:
            if c["user"].lower() in SOLO and c["top"].index(t) < TOP_N: pedidos.append((d, c, t))
            continue
        if any(p == t["id"] or p in t.get("url", "") for p in PEDIDOS):
            pedidos.append((d, c, t))
        elif t.get("ratio") and t["ratio"] >= RATIO:
            pendientes.append((d, c, t))
pendientes.sort(key=lambda x: -x[2]["ratio"])
pendientes = pedidos + pendientes[:MAX]
solo_gemini.sort(key=lambda x: -x[2]["ratio"])
solo_gemini = solo_gemini[:GEMINI_MAX]
if not pendientes and not solo_gemini:
    print("Radar media: nada nuevo"); sys.exit(0)

FICHA = """Eres analista de vídeos cortos. Este reel (puede ser de escalada o de otro tema) superó de 3 a 100 veces las vistas medias de su cuenta.
Analiza el vídeo entero (imagen y audio) y devuelve SOLO un JSON con estas claves, en español:
- "fotograma_0": qué se ve exactamente en el primer fotograma (plano, sujeto, texto, colores).
- "gancho_voz": la primera frase hablada literal y en qué segundo termina.
- "gancho_texto": texto en pantalla de los primeros 3 s, literal.
- "primeros_3s": qué cambia segundo a segundo en 0–3 s.
- "planos": lista de {"s": segundo de inicio, "que_se_ve": breve, "texto_pantalla": literal o "", "movimiento": qué se anima o se mueve}.
- "cambios_por_10s": número aproximado de cambios visuales cada 10 s.
- "graficos": lista de {"s", "tipo" (barra, línea, contador, medidor sobre el cuerpo, flecha, ✗/✓, diagrama…), "que_muestra", "como_se_anima"}.
- "estudio_o_cifra": estudios o cifras que cita y cómo los presenta.
- "estructura_retencion": una de [error→consecuencia→solución, antes/después, recompensa progresiva, bucle abierto, escalada, expectativa→giro, demostración→explicación, lista, historia] y por qué.
- "bucles": lista de {"s_abre", "promesa", "s_cierra"}.
- "cierre_cta": cómo acaba y qué pide.
- "estilo_visual": tipo de animación o grabación, paleta, personajes.
- "por_que_funciona": 3 hipótesis concretas, cada una ligada a un segundo del vídeo.
- "replicable_en_animacion": qué recurso concreto podría copiar una cuenta de escalada animada (sin copiar el tema).
- "metodo_viral": la fórmula del vídeo en 1-2 frases, independiente del tema (tipo de gancho + estructura + ritmo visual + cierre), y un ejemplo de cómo aplicarla a un reel animado de escalada o montaña.
No inventes: si algo no se ve o no se oye, pon null."""

MODELOS = []
def gemini_modelos():
    global MODELOS
    if MODELOS: return MODELOS
    if os.environ.get("GEMINI_MODEL"):
        MODELOS = [os.environ["GEMINI_MODEL"]]; return MODELOS
    j = json.load(urllib.request.urlopen(f"https://generativelanguage.googleapis.com/v1beta/models?pageSize=200&key={GEMINI}"))
    ok = [m["name"] for m in j.get("models", []) if "generateContent" in m.get("supportedGenerationMethods", [])
          and "flash" in m["name"] and not any(x in m["name"] for x in ("lite", "image", "tts", "live", "audio", "exp", "thinking"))]
    ok.sort(key=lambda n: ("preview" in n, [-int(x) if x.isdigit() else 0 for x in n.replace("-", ".").split(".")]))
    MODELOS = (ok[:3] or ["models/gemini-flash-latest"])
    return MODELOS

def gemini_ficha(mp4, modelo_g):
    n = os.path.getsize(mp4)
    req = urllib.request.Request("https://generativelanguage.googleapis.com/upload/v1beta/files", method="POST",
        headers={"x-goog-api-key": GEMINI, "X-Goog-Upload-Protocol": "resumable", "X-Goog-Upload-Command": "start",
                 "X-Goog-Upload-Header-Content-Length": str(n), "X-Goog-Upload-Header-Content-Type": "video/mp4",
                 "Content-Type": "application/json"}, data=json.dumps({"file": {"display_name": "reel"}}).encode())
    up = urllib.request.urlopen(req).headers["X-Goog-Upload-URL"]
    req = urllib.request.Request(up, method="POST", data=open(mp4, "rb").read(),
        headers={"Content-Length": str(n), "X-Goog-Upload-Offset": "0", "X-Goog-Upload-Command": "upload, finalize"})
    f = json.load(urllib.request.urlopen(req))["file"]
    for _ in range(60):
        if f.get("state") == "ACTIVE": break
        if f.get("state") == "FAILED": raise RuntimeError("Gemini: vídeo FAILED")
        time.sleep(3)
        f = json.load(urllib.request.urlopen(urllib.request.Request(
            f"https://generativelanguage.googleapis.com/v1beta/{f['name']}", headers={"x-goog-api-key": GEMINI})))
    cuerpo = {"contents": [{"parts": [{"file_data": {"mime_type": "video/mp4", "file_uri": f["uri"]}}, {"text": FICHA}]}],
              "generationConfig": {"responseMimeType": "application/json", "temperature": 0.2}}
    req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/{modelo_g}:generateContent", method="POST",
        headers={"x-goog-api-key": GEMINI, "Content-Type": "application/json"}, data=json.dumps(cuerpo).encode())
    r = json.load(urllib.request.urlopen(req, timeout=150))
    txt = "".join(p.get("text", "") for p in r["candidates"][0]["content"]["parts"])
    try: out = json.loads(txt)
    except Exception: out = {"texto": txt}
    if isinstance(out, list): out = out[0] if out and isinstance(out[0], dict) else {"items": out}
    out["_modelo"] = modelo_g
    try: urllib.request.urlopen(urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/{f['name']}",
                                method="DELETE", headers={"x-goog-api-key": GEMINI}))
    except Exception: pass
    return out

GEMINI_ENTERA = 15  # cuenta entera: ficha de Gemini solo para los más vistos (límite del plan gratis)
def con_gemini(d, mp4):
    global GEMINI_ENTERA
    if not GEMINI: return
    if ENTERA:
        if GEMINI_ENTERA <= 0: return
        GEMINI_ENTERA -= 1
    # 503 = modelo saturado: se prueba el siguiente modelo flash; 429 = límite: una espera y otro intento
    intentos = [(m, w) for m in gemini_modelos()[:2] for w in (0,)]  # máx. 2 intentos: si Gemini está saturado, se rellena luego con solo_gemini
    for i, (m, espera) in enumerate(intentos):
        time.sleep(espera)
        try:
            json.dump(gemini_ficha(mp4, m), open(f"{d}/gemini.json", "w"), ensure_ascii=False, indent=1)
            print(f"{d}: ficha Gemini ok ({m})"); break
        except Exception as e:
            err = str(e)
            print(f"{d}: Gemini {m} falló: {err[:120]}")
            if not any(x in err for x in ("503", "429", "500", "timed out", "Timeout")): break
    time.sleep(7)  # margen para el límite por minuto del plan gratis

for d, c, t in solo_gemini:
    mp4 = "/tmp/radar.mp4"
    try:
        urllib.request.urlretrieve(t["video"], mp4)
        con_gemini(d, mp4)
    except Exception as e:
        print(f"{d}: descarga para Gemini falló: {str(e)[:150]}")
    finally:
        if os.path.exists(mp4): os.remove(mp4)

modelo = None
def transcribir(mp4):
    global modelo
    if modelo is None:
        from faster_whisper import WhisperModel
        modelo = WhisperModel("small", device="cpu", compute_type="int8")
    segs, info = modelo.transcribe(mp4, beam_size=5, vad_filter=True)
    return info.language, "\n".join(f"[{s.start:5.1f}–{s.end:5.1f}] {s.text.strip()}" for s in segs)

def hoja(mp4, dur, destino):
    """Hoja de contacto 5×3: 0,3 · 1 · 2 · 3 · 5 s y diez repartidos hasta el final."""
    ms = [0.3, 1, 2, 3, 5] + [round(5 + (dur - 5.5) * i / 10, 1) for i in range(1, 11)]
    with tempfile.TemporaryDirectory() as tmp:
        for i, s in enumerate(ms):
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(s), "-i", mp4, "-frames:v", "1", "-vf", "scale=300:534:force_original_aspect_ratio=decrease,pad=300:534:(ow-iw)/2:(oh-ih)/2", f"{tmp}/{i:02d}.png"], check=False)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{tmp}/%02d.png", "-vf", "tile=5x3", "-frames:v", "1", "-q:v", "5", destino], check=False)
    return ms

for d, c, t in pendientes:
    if ENTERA and time.time() > FIN:
        print("Tiempo agotado: relanzar para seguir"); break
    os.makedirs(d, exist_ok=True)
    meta = {k: t.get(k) for k in ("url", "fecha", "vistas", "likes", "comentarios", "ratio", "cta", "com_por_mil", "skip", "grupo")}
    meta.update(tipo=c.get("tipo", "nicho"), cuenta=c["user"], seguidores=c["seguidores"], mediana_cuenta=c["mediana"])
    open(f"{d}/pie.txt", "w").write(t.get("pie_completo") or t.get("pie") or "")
    mp4 = "/tmp/radar.mp4"
    if not t.get("video") and not YTDLP:
        meta["sin_video"] = True
    else:
        try:
            if not bajar(t, mp4):
                meta["sin_video"] = True; raise RuntimeError("sin vídeo")
            dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", mp4],
                                       capture_output=True, text=True).stdout or 0)
            meta["duracion_s"] = round(dur, 1)
            momentos = [0.3, 1, 2, 3, 4, 5] + [x for x in range(8, int(dur), 3)] + ([round(dur - 0.5, 1)] if dur > 6 else [])
            if ENTERA: meta["hoja_s"] = hoja(mp4, dur, f"{d}/hoja.jpg")
            for s in [] if ENTERA else momentos[:24]:
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(s), "-i", mp4, "-frames:v", "1", "-vf", "scale=360:-2",
                                "-q:v", "6", f"{d}/f_{s:05.1f}s.jpg"], check=False)
            lang, txt = transcribir(mp4)
            meta["idioma"] = lang
            open(f"{d}/transcripcion.txt", "w").write(txt)
            con_gemini(d, mp4)
        except Exception as e:  # URL caducada, vídeo sin audio…
            meta["error"] = str(e)[:200]
        finally:
            if os.path.exists(mp4): os.remove(mp4)
    json.dump(meta, open(f"{d}/meta.json", "w"), ensure_ascii=False, indent=1)
    print(f"{d}: {meta.get('duracion_s', '-')} s, {'sin vídeo' if meta.get('sin_video') else meta.get('error', 'ok')}")
