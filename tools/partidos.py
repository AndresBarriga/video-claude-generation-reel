# Detecta fotogramas partidos o en mosaico (la misma franja repetida hacia abajo). Le pasa a mano3d (WebGL) si Remotion renderiza
# con más de una pestaña: usar --concurrency=1. Uso: python3 tools/partidos.py out/E125.mp4
import subprocess, sys, numpy as np
w, h = 90, 160
b = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", sys.argv[1], "-vf", f"scale={w}:{h},format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
a = np.frombuffer(b, np.uint8).reshape(-1, h, w).astype(np.float32)
def roto(x):
    return min(np.abs(x[2:h - o - 2] - x[2 + o:h - 2]).mean() for o in range(16, h // 2 + 5)) < 5.5
r = [i for i, x in enumerate(a) if roto(x)]
print(len(a), "fotogramas; partidos:", len(r), r[:30])
sys.exit(1 if r else 0)
