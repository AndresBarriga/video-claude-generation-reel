#!/usr/bin/env python3
"""E147 · pinta la roca con repisas de verdad, las presas de cerca y la goma negra. Salida: public/piezas/marcas/.
Estilo de la cuenta: tonos planos por escalones (sin degradado), con luz de arriba a la izquierda.
Coordenadas = las del mundo de src/historias/Marcas/mundo.ts (1 unidad = S píxeles)."""
import json, os, re
import numpy as np, cv2
OUT = "public/piezas/marcas"; os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)
def ruido(h, w, ex, ey, sem=0):
    r = np.random.default_rng(sem); g = r.standard_normal((max(3, int(h / ey) + 3), max(3, int(w / ex) + 3))).astype(np.float32)
    return cv2.resize(g, (w, h), interpolation=cv2.INTER_CUBIC)
def fbm(h, w, ex, ey, n=4, sem=0):
    return sum(ruido(h, w, ex / 2 ** i, ey / 2 ** i, sem + i) * 0.5 ** i for i in range(n))
def caras(h, w, paso, sem, inclina):
    """Planos de roca: Voronoi deformado, cada celda con su inclinación."""
    r = np.random.default_rng(sem); k = 4; H, W = h // k, w // k; yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); p = paso / k
    xx = xx + ruido(H, W, p * .5, p * .5, sem + 90) * p * .07; yy = yy + ruido(H, W, p * .5, p * .5, sem + 91) * p * .07
    pts = [(x * p + r.uniform(-.4, .4) * p, y * p * 1.25 + r.uniform(-.4, .4) * p) for x in range(-1, int(W / p) + 2) for y in range(-1, int(H / p / 1.25) + 2)]
    d1 = np.full((H, W), 1e9, np.float32); d2 = d1.copy(); gx = np.zeros((H, W), np.float32); gy = gx.copy()
    for (a, b) in pts:
        d = np.hypot(xx - a, (yy - b) * .8); m = d < d1; d2 = np.where(m, d1, np.minimum(d2, d)); d1 = np.where(m, d, d1); gx[m] = r.normal(0, inclina); gy[m] = r.normal(0, inclina)
    e = lambda a: cv2.resize(a, (w, h), interpolation=cv2.INTER_LINEAR)
    return e(gx), e(gy), e((d2 - d1) * k)
TONOS = np.array([[92, 82, 80], [128, 114, 107], [163, 147, 134], [192, 176, 160], [214, 200, 183], [234, 223, 207]], np.float32)
def roca(w, h, S, repisas, paso, sem, detalle=1.0):
    """repisas: (x, y, ancho, vuelo) en unidades. Devuelve la imagen y, por repisa, la coordenada de la tapa."""
    W, H = int(w * S), int(h * S); yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    gx, gy, borde = caras(H, W, paso * S, sem, .27)
    hgt = fbm(H, W, 150 * S, 95 * S, 3, sem + 10) * 8.5 * S * detalle + fbm(H, W, 34 * S, 15 * S, 2, sem + 30) * .62 * S * detalle
    grieta = np.clip(1 - borde / (5 * S), 0, 1) * np.clip(ruido(H, W, 210 * S, 210 * S, sem + 60) * 1.3 - .25, 0, 1); gx, gy = [cv2.GaussianBlur(a, (0, 0), 14 * S) for a in (gx, gy)]; hgt -= grieta * 5 * S
    som = np.zeros((H, W), np.float32); tapas = []
    for i, (x, y, a, v) in enumerate(repisas):
        X, Y = x * S, y * S; on = ruido(1, W, a * S * .32, 1, sem + 200 + i)[0] * v * S * .22; u = (xx - X) / (a * S * .5)
        env = np.clip(1 - np.abs(u) ** 2.2, 0, 1); q = yy - Y - on[None, :]
        sube = np.clip((q + v * S * 1.5) / (v * S * 1.5), 0, 1) ** 1.6; baja = np.clip(1 - q / (v * S * 2.6), 0, 1) ** 1.25
        hgt += env * v * S * 2.3 * np.where(q < 0, sube, baja)
        prof = env * v * S * (2.3 + .5 * u + .35 * ruido(1, W, a * S * .2, 1, sem + 240 + i)[0]) + 1e-3; som = np.maximum(som, (env > .02) * (q > v * S * .16) * np.clip(1.5 - 1.5 * (q - v * S * .16) / prof, 0, 1))
        tapas.append((env, q, v * S))
    hgt = cv2.GaussianBlur(hgt, (0, 0), 1.5 * S)
    dy, dx = np.gradient(hgt); nx, ny, nz = -(dx + gx), -(dy + gy), 1.0; n = np.sqrt(nx ** 2 + ny ** 2 + nz)
    luz = (nx * -.42 + ny * -.62 + nz * .66) / n
    luz = luz - .62 * som - .05 * grieta
    t = np.digitize(cv2.GaussianBlur(luz, (0, 0), .9 * S), [.02, .30, .52, .70, .87])
    img = TONOS[t]; mancha = fbm(H, W, 260 * S, 200 * S, 3, sem + 50)[..., None]
    img = img * (1 + .02 * mancha) + np.array([2.5, .5, -2.5]) * mancha
    return np.clip(img, 0, 255).astype(np.uint8), tapas
def raspa(h, w, sem, ex, ey):  # veta de la goma arrastrada
    return fbm(h, w, ex, ey, 3, sem)
def goma_repisa(tapa, sem, S, fuerza=1.0):
    """Goma pulida en la tapa de una repisa: negra y continua en el canto, a mechones hacia arriba y abajo."""
    env, q, v = tapa; H, W = env.shape
    m = np.clip(env * 1.5 - .42, 0, 1); arriba = np.clip(1 + q / (v * .95), 0, 1); abajo = np.clip(1 - q / (v * .75), 0, 1)
    d = m * np.where(q < 0, arriba, abajo) * 1.35 * fuerza + raspa(H, W, sem, 16 * S, 2.2 * S) * .13 - .06
    return tinta(d, S)
NEG = np.array([24, 23, 28], np.float32)
def tinta(d, S):
    """Densidad → dos tonos planos con borde limpio (negro y roce) y algo de brillo en lo más pulido."""
    d = d * (cv2.GaussianBlur((d > .3).astype(np.float32), (0, 0), 7 * S) > .30); d = cv2.GaussianBlur(d.astype(np.float32), (0, 0), .5 * S); s = lambda a, b: np.clip((d - a) / (b - a), 0, 1)
    al = .34 * s(.16, .22) + .34 * s(.36, .42) + .24 * s(.58, .64); br = s(1.02, 1.08) * .16
    rgb = NEG[None, None] * (1 - br[..., None]) + np.array([120, 118, 132]) * br[..., None]
    return np.dstack([np.broadcast_to(rgb, d.shape + (3,)), al * 255]).astype(np.uint8)
def tiza_repisa(tapa, sem, S):
    env, q, v = tapa; H, W = env.shape; m = np.clip(env * 1.4 - .3, 0, 1) * np.where(q < 0, np.clip(1 + q / (v * 2.0), 0, 1), np.clip(1 - q / (v * 1.5), 0, 1)) * 1.3 + fbm(H, W, 12 * S, 9 * S, 3, sem) * .16
    m = m * (cv2.GaussianBlur((m > .5).astype(np.float32), (0, 0), 6 * S) > .3); m = cv2.GaussianBlur(m, (0, 0), .6 * S); al = .42 * np.clip((m - .2) / .05, 0, 1) + .46 * np.clip((m - .5) / .05, 0, 1)
    return np.dstack([np.full(env.shape, 250), np.full(env.shape, 249), np.full(env.shape, 246), al * 255]).astype(np.uint8)
def guarda(n, im, q=90):
    im = cv2.cvtColor(im, cv2.COLOR_RGBA2BGRA if im.shape[2] == 4 else cv2.COLOR_RGB2BGR); cv2.imwrite(f"{OUT}/{n}", im, [cv2.IMWRITE_JPEG_QUALITY, q] if n.endswith("jpg") else [])
def une(a, b):  # b encima de a
    ab, aa = b[..., 3:] / 255., a[..., 3:] / 255.; o = ab + aa * (1 - ab); c = (b[..., :3] * ab + a[..., :3] * aa * (1 - ab)) / np.maximum(o, 1e-4); return np.dstack([c, o * 255]).astype(np.uint8)
def presa(col, sem, W=1240, H=860, S=2):
    """Presa grande de resina, de frente: cuerpo redondeado con labio y hueco arriba, en cinco tonos planos."""
    w, h = W * S // 2, H * S // 2; yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); x = (xx - w / 2) / (w * .40); y = (yy - h * .52) / (h * .36)
    x = x + .05 * ruido(h, w, w * .4, h * .4, sem); y = y + .06 * ruido(h, w, w * .35, h * .5, sem + 1) + .10 * x * x
    r = (np.abs(x) ** 2.5 + np.abs(y) ** 2.5) ** (1 / 2.5); dentro = r < 1; z = np.sqrt(np.clip(1 - r ** 2.4, 0, 1)) * h * .30
    lab = y + .42 - .16 * x * x; hueco = np.clip(1 - np.abs(x / .84) ** 3, 0, 1) * np.exp(-((lab) / .15) ** 2); z -= hueco * h * .085
    z += np.clip(1 - np.abs(x / .9) ** 3, 0, 1) * np.exp(-((lab - .30) / .13) ** 2) * h * .03; z += fbm(h, w, 5 * S, 5 * S, 2, sem + 5) * .28 * S
    z = cv2.GaussianBlur(z, (0, 0), 1.3 * S); dy, dx = np.gradient(z); n = np.sqrt(dx ** 2 + dy ** 2 + 1); luz = (dx * .42 + dy * .62 + .66) / n
    t = np.digitize(cv2.GaussianBlur(luz, (0, 0), .8 * S), [.10, .38, .63, .84, .965]); base = np.array(col, np.float32); k = np.array([.38, .55, .76, .93, 1.0, 1.0])[t][..., None]; img = base * k; img = np.where((t == 5)[..., None], base * .55 + 255 * .45, img)
    tx, ty = w * .5, h * .70; dt = np.hypot(xx - tx, yy - ty); R = h * .042
    img[dt < R * 1.5] = base * .45; img[dt < R] = (150, 156, 164); img[(dt < R) & (yy - ty + (xx - tx) * .5 < -R * .2)] = (196, 201, 208); img[dt < R * .45] = (52, 56, 64)
    al = np.clip((1 - r) * h * .30, 0, 1) * 255; out = np.dstack([np.clip(img, 0, 255), al]).astype(np.uint8)
    return out, x, y, lab, dentro
if __name__ == "__main__":
    m = json.load(open("src/historias/Marcas/mundo.json"))
    # 1) roca del reto. Origen de la imagen: (x0, y0) del mundo
    S = 2; X0, Y0, W, H = m["roca"]; R = [(x - X0, y - Y0, a, v) for x, y, a, v in m["manos"] + m["apoyos"] + m["limpias"]]
    img, tp = roca(W, H, S, R, 330, 21); guarda("roca.jpg", img, 82)
    nm = len(m["manos"]); t = None
    for i in range(nm): a = tiza_repisa(tp[i], 300 + i, S); t = a if t is None else une(t, a)
    a, b, c, d = m["tiza"]; guarda("roca-tiza.png", t[(b - Y0) * S:(b - Y0 + d) * S, (a - X0) * S:(a - X0 + c) * S])
    for i in range(4):
        x, y, a, v = m["apoyos"][i]; g = goma_repisa(tp[nm + i], 400 + i, S); c = 100; px, py = int((x - X0 - c) * S), int((y - Y0 - c) * S); guarda(f"goma-{i}.png", g[py:py + 2 * c * S, px:px + 2 * c * S])
    # 2) repisa de cerca (misma posición que la presa grande)
    img, tp = roca(1300, 2100, 1.5, [(650, 1190, 560, 74)], 620, 63, 1.0); guarda("cerca.jpg", img, 82); guarda("cerca-goma.png", goma_repisa(tp[0], 71, 3.2, 1.05))
    # 3) presas grandes y su goma según el sitio
    for nom, col, sem in [("ambar", (250, 184, 40), 3), ("azul", (74, 142, 224), 12), ("verde", (78, 178, 122), 25)]:
        p, x, y, lab, d = presa(col, sem); guarda(f"presa-{nom}.png", p); h, w = x.shape
        if nom == "ambar": den = np.clip(1.25 - np.abs(x / .62) ** 4, 0, 1.25) * np.clip(1.15 - ((lab - .12) / .24) ** 2, 0, 1.2) + raspa(h, w, 5, 60, 9) * .16 - .06
        if nom == "azul": den = np.clip(1.25 - np.abs((x - .12) / .55) ** 4, 0, 1.25) * np.clip(1.15 - ((y - .84) / .26) ** 2, 0, 1.2) + raspa(h, w, 6, 14, 50) * .16 - .06
        if nom == "verde": den = np.clip(1.25 - ((x - .90) / .27) ** 2, 0, 1.2) * np.clip(1.2 - np.abs((y + .02) / .52) ** 4, 0, 1.2) + raspa(h, w, 7, 60, 9) * .16 - .06
        g = tinta(den * d, 2.4); g[..., 3] = (g[..., 3] * (p[..., 3] / 255.)).astype(np.uint8); guarda(f"presa-{nom}-goma.png", g)
    # 4) pisadas en la pared: barridos de puntera hacia abajo
    h, w = 1000, 1000; den = np.zeros((h, w), np.float32); yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); r = np.random.default_rng(11)
    for k in range(15):
        cx, cy, an, L, A = 500 + r.normal(0, 78), 430 + r.normal(0, 60), np.radians(90 + r.normal(6, 8)), r.uniform(190, 330), r.uniform(30, 54)
        u = (xx - cx) * np.cos(an) + (yy - cy) * np.sin(an); v = -(xx - cx) * np.sin(an) + (yy - cy) * np.cos(an) + 26 * np.sin(u / 260 + k); f = np.clip(u / L + .25, 0, 1.25)
        an2 = A * (1 - .62 * f); den += np.clip(1 - (v / an2) ** 4, 0, 1) * np.clip((u + L * .25) / 26, 0, 1) * np.clip((L - u) / (L * .75), 0, 1) * .5
    den = np.clip(den, 0, 1.3) + raspa(h, w, 21, 9, 120) * .15 * (den > .05); guarda("pared-goma.png", tinta(den, 2.2))
