#!/usr/bin/env python3
"""E118 · genera latido.wav, respira.wav y exhala.wav (sintetizados, sin derechos) en videos/escalada/E118/sonido/.
Los latidos caen en los mismos instantes que dibuja el vídeo (src/historias/Corazon/ritmo.ts): si cambias uno, cambia el otro.
Uso: python3 videos/escalada/E118/generar-sonido.py   (después de `npm run voz -- E118 ...`; vuelve a ejecutarlo con la voz real)
"""
import json, math, os, re, unicodedata, wave
import numpy as np
from scipy.signal import butter, sosfilt

SR = 44100
raiz = os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
d = json.load(open(os.path.join(raiz, "public", "datos", "E118.json")))
salida = os.path.join(os.path.dirname(os.path.abspath(__file__)), "sonido")
os.makedirs(salida, exist_ok=True)

def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    return re.sub(r"[^a-zñ0-9]", "", "".join(c for c in w if unicodedata.category(c) != "Mn"))

fps = d["fps"]
total = math.ceil(d["duracion"] * fps) + (0 if d.get("mudo") else 15)
fin = (total - 1) / fps
tb = next((p["start"] for p in d["palabras"] if norm(p["w"]) == "entrena"), d["duracion"] * 0.6)
esc = lambda v: next((e.get("inicio", d["duracion"]) for e in d["escenas"] if e.get("visual") == v), d["duracion"])
tc = esc("cierre")

# --- latidos (misma receta que ritmo.ts) ---
lat = []  # (t, volumen)
t = 0.0
while t < tb - 0.15:
    lat.append((t, 0.45 + 0.55 * (t / tb) ** 1.3)); t += 60 / (72 + 66 * (t / tb) ** 1.5)
t = tb + 1.2
while t < tc - 0.2:
    lat.append((t, 0.32)); t += 60 / 62
D = []
t = fin
while t > tc:
    D.append(t); t -= 60 / 80
for t in reversed(D):
    lat.append((t, 0.32 + 0.25 * (t - tc) / max(0.5, fin - tc)))

def bp(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], btype="band", fs=SR, output="sos"), x)

rng = np.random.default_rng(118)
def golpe(f0, dur, g):
    n = int(dur * SR); tt = np.arange(n) / SR
    fase = 2 * np.pi * np.cumsum(f0 * (1 + 0.6 * np.exp(-tt * 30))) / SR
    env = np.sin(np.pi * np.minimum(1, tt / dur)) * np.exp(-tt * 16)
    tono = np.sin(fase) + 0.45 * np.sin(2 * fase) + 0.25 * np.sin(3 * fase)   # armónicos: que se oiga en el móvil
    ruido = bp(rng.standard_normal(n), 120, 420) * np.exp(-tt * 45) * 0.6
    return (tono + ruido) * env * g

L = np.zeros(int((fin + 1.0) * SR))
def mezclar(buf, x, t0, g=1.0):
    i = int(t0 * SR); j = min(len(buf), i + len(x))
    if i < len(buf): buf[i:j] += x[: j - i] * g
for t, v in lat:
    mezclar(L, golpe(58, 0.17, 1.0), t, v); mezclar(L, golpe(70, 0.13, 0.65), t + 0.26, v)

# --- respiración corta (0 … tb): cada vez más rápida y más fuerte ---
R = np.zeros(int((tb + 0.5) * SR))
t = 0.3
while t < tb - 0.6:
    u = t / tb; per = 2.6 - 1.3 * u; g = 0.25 + 0.75 * u
    for k, (dur, lo, hi, a) in enumerate(((per * 0.38, 700, 2600, 0.8), (per * 0.45, 400, 1800, 1.0))):
        n = int(dur * SR); tt = np.arange(n) / SR
        env = np.sin(np.pi * tt / dur) ** 1.5
        mezclar(R, bp(rng.standard_normal(n), lo, hi) * env * a, t + k * per * 0.42, g)
    t += per

# --- exhalación larga (el respiro) ---
n = int(2.4 * SR); tt = np.arange(n) / SR
E = bp(rng.standard_normal(n), 250, 1600) * np.minimum(1, tt / 0.12) * np.exp(-tt * 1.4)

def guardar(nombre, x, pico=0.85):
    x = x / (np.max(np.abs(x)) + 1e-9) * pico
    with wave.open(os.path.join(salida, nombre), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype("<i2").tobytes())
guardar("latido.wav", L); guardar("respira.wav", R, 0.7); guardar("exhala.wav", E, 0.8)
print(f"OK E118: {len(lat)} latidos (respiro en {tb:.2f} s, cierre {tc:.2f} s, fin {fin:.2f} s) → {salida}")
