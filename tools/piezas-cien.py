#!/usr/bin/env python3
"""E138: entinta los pases 3D de Piezas3D.tsx y deja public/piezas/cien-{clavo,chapa}.png (con sombra) y -sombra incluida.
Uso: python3 tools/piezas-cien.py carpeta_con_pases  (clavo-color.png, clavo-id.png, clavo-normal.png, clavo-sombra.png, chapa-…)"""
import sys, os, cv2, numpy as np
src = sys.argv[1]; raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TINTA = (38, 27, 20)
for p in ("clavo", "chapa"):
    L = {k: cv2.imread(f"{src}/{p}-{k}.png", cv2.IMREAD_UNCHANGED) for k in ("color", "id", "normal", "sombra")}
    col, a = L["color"][:, :, :3], L["color"][:, :, 3]
    idm = np.where(L["id"][:, :, 3] > 127, cv2.cvtColor(L["id"][:, :, :3], cv2.COLOR_BGR2RGB)[:, :, 0], 0).astype(np.uint8)
    m = (L["id"][:, :, 3] > 127).astype(np.uint8) * 255
    k3 = np.ones((3, 3), np.uint8)
    # contorno entre piezas (id) y aristas vivas (normal)
    e_id = cv2.morphologyEx(idm, cv2.MORPH_GRADIENT, k3); e_id = ((e_id > 4) & (m > 0)).astype(np.uint8) * 255
    n = cv2.GaussianBlur(L["normal"][:, :, :3], (0, 0), 1.2); g = np.zeros(m.shape, np.uint8)
    for c in range(3): g = cv2.max(g, cv2.morphologyEx(n[:, :, c], cv2.MORPH_GRADIENT, k3))
    e_n = ((g > 46) & (idm // 18 != 9) & (cv2.erode(m, k3, iterations=3) > 0)).astype(np.uint8) * 255
    el = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))
    fuera = cv2.dilate(m, el(8)); dentro = cv2.dilate(e_id, el(3)); fina = cv2.dilate(e_n, el(1))
    s = lambda x, q=1.1: cv2.GaussianBlur(x, (0, 0), q)
    f = lambda x: (s(x).astype(np.float32) / 255)[:, :, None]
    rgb = np.empty(col.shape, np.float32); rgb[:] = TINTA
    A = (a.astype(np.float32) / 255)[:, :, None]
    rgb = rgb * (1 - A) + col.astype(np.float32) * A
    for e, o in ((fina, .75), (dentro, 1.)): rgb = rgb * (1 - f(e) * o) + np.array(TINTA, np.float32) * f(e) * o
    af = f(fuera)[:, :, 0]
    so = (cv2.GaussianBlur(L["sombra"][:, :, 3], (0, 0), 5).astype(np.float32) / 255) * .5
    out_a = af + so * (1 - af); som = np.array((62, 44, 58), np.float32)
    out = (rgb * af[:, :, None] + som * (so * (1 - af))[:, :, None]) / np.maximum(out_a, 1e-4)[:, :, None]
    cv2.imwrite(f"{raiz}/public/piezas/cien-{p}.png", np.dstack([np.clip(out, 0, 255), out_a * 255]).astype(np.uint8))
    ys, xs = np.nonzero(m); print(p, "caja", xs.min(), ys.min(), xs.max(), ys.max())
