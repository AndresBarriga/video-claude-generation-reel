// E140 · paisaje pintado por rayos en un canvas: caliza azulada con relieve de verdad, bosque visto desde arriba, suelo y sierra al atardecer.
// Misma cámara que src/historias/Vertigo/mundo.tsx (x derecha, y arriba, z hacia fuera; metros), para que personas y cuerda encajen encima.
import { fbm as fbm0, noise as noise0 } from "../../piezas/mano3d/sdf";
import type { Cam, V } from "../Vertigo/mundo";
type RGB = [number, number, number];
const noise = (x: number, y: number, z: number): number => (noise0 as any)(x, y, z) * 0.5 + 0.5, fbm = (x: number, y: number, z: number): number => (fbm0 as any)(x, y, z) * 0.62 + 0.5;
const N = 2048, TAM = 14, W = 1080, H = 1920; // el relieve se repite cada 14 m
const hex = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const mez = (a: RGB, b: RGB, t: number): RGB => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const ss = (a: number, b: number, t: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const nor = (a: V): V => { const d = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / d, a[1] / d, a[2] / d]; };
const cruz = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const TONOS: RGB[] = ["#55597A", "#7E86A3", "#A9B1C4", "#CBD1DA", "#DDE0E3"].map(hex), OCRE = hex("#D9BFA6"), HUMO = hex("#5E6B86");
let alt: Float32Array | null = null, man: Float32Array;
/** Relieve: bloques, chorreras verticales, cornisas y grietas. */
const prepara = () => {
  if (alt) return alt; alt = new Float32Array(N * N); man = new Float32Array(N * N);
  // Se mezcla con su copia desplazada para que el borde case al repetirse.
  /** Bloques: celdas de Voronoi, cada una un plano con su inclinación. */
  const bloque = (x: number, y: number, ax: number, ay: number, k: number, tilt: number) => {
    const X = x / ax + (noise(x * 0.9, y * 0.9, k) - 0.5) * 0.5, Y = y / ay + (noise(x * 0.9 + 9, y * 0.9, k) - 0.5) * 0.5, i0 = Math.floor(X), j0 = Math.floor(Y); let m = 9, m2 = 9, v = 0;
    for (let i = i0 - 1; i < i0 + 2; i++) for (let j = j0 - 1; j < j0 + 2; j++) { const dx = X - i - noise(i * 1.37, j * 2.11, k + 0.5), dy = Y - j - noise(i * 2.73, j * 1.19, k + 7.5), d = dx * dx + dy * dy; if (d < m) { m2 = m; m = d; v = noise(i * 3.17 + 0.3, j * 1.71, k + 3.3) + tilt * (dx * (noise(i * 1.9, j * 3.3, k + 1.7) - 0.5) + dy * (noise(i * 2.9, j * 1.3, k + 5.1) - 0.62)); } else if (d < m2) m2 = d; }
    return v - 0.16 * ss(0.05, 0, Math.sqrt(m2) - Math.sqrt(m));
  };
  const h = (x: number, y: number) => {
    const ch = 1 - Math.abs(noise(x * 1.3 + 40, y * 0.16, 3.1) * 2 - 1);
    return bloque(x, y, 1.35, 2.2, 2, 1.7) * 0.4 + bloque(x, y, 0.6, 0.85, 13, 1.1) * 0.045 + ch * ch * 0.06 + fbm(x * 0.9, y * 0.9, 5) * 0.1;
  };
  const m = (x: number, y: number) => fbm(x * 0.9 + 20, y * 0.2, 4);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i / N) * TAM, y = (j / N) * TAM, u = ss(0.8, 1, i / N), v = ss(0.8, 1, j / N);
    const f = (g: (a: number, b: number) => number) => { const a = g(x, y) * (1 - u) + (u ? g(x - TAM, y) * u : 0); if (!v) return a; const b = g(x, y - TAM) * (1 - u) + (u ? g(x - TAM, y - TAM) * u : 0); return a * (1 - v) + b * v; };
    alt[j * N + i] = f(h) - 0.38; man[j * N + i] = f(m);
  }
  // Suaviza los escalones un poco (si no, de refilón salen dentados).
  for (let v = 0; v < 2; v++) { const o = alt.slice(); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = (i + 1) % N, b = (i + N - 1) % N, c = ((j + 1) % N) * N, d = ((j + N - 1) % N) * N, e = j * N; alt[e + i] = (o[e + i] * 2 + o[e + a] + o[e + b] + o[c + i] + o[d + i]) / 6; } }
  return alt;
};
const lee = (t: Float32Array, x: number, y: number) => {
  const a = (((x / TAM) % 1) + 1) % 1 * N, b = (((y / TAM) % 1) + 1) % 1 * N, i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, i1 = (i + 1) % N, j1 = (j + 1) % N;
  return (t[(j % N) * N + (i % N)] * (1 - u) + t[(j % N) * N + i1] * u) * (1 - v) + (t[j1 * N + (i % N)] * (1 - u) + t[j1 * N + i1] * u) * v;
};
export type Sitio = { /** x donde acaba la pared (arista); fuera se ve el valle. */ arista?: number; /** "bosque" = copas muy abajo · "suelo" = pie de vía */ abajo?: "bosque" | "suelo"; /** y del suelo o de las copas */ base?: number; /** caliza cálida, como la roca plana de la cuenta (por defecto, azulada) */ calida?: boolean; /** desenfoque del fondo en primeros planos */ lejos?: boolean };
const CALIDOS: RGB[] = ["#8A7358", "#B59C78", "#D3BF9A", "#E3D3B2", "#EFE4CB"].map(hex);
const LUZ = nor([-0.55, 0.62, 0.56]);
/** Pinta el paisaje. `paso` 2 = media resolución. */
export const pinta = (c: Cam, s: Sitio = {}, paso = 1): HTMLCanvasElement => {
  const T = prepara(), w = Math.ceil(W / paso), h = Math.ceil(H / paso), cv = document.createElement("canvas"); cv.width = w; cv.height = h;
  const g = cv.getContext("2d")!, im = g.createImageData(w, h), D = im.data, f = nor([c.mira[0] - c.pos[0], c.mira[1] - c.pos[1], c.mira[2] - c.pos[2]]), r = nor(cruz(f, c.up ?? [0, 1, 0])), u = cruz(r, f);
  const ar = s.arista ?? 1e9, base = s.base ?? 0, bosque = (s.abajo ?? "bosque") === "bosque", P = c.pos, A = 0.42;
  const borde = (y: number) => ar + (lee(T, 3.3, y) + 0.1) * 1.1;
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
    const a = (px * paso - 540) / c.f, b = -(py * paso - 960) / c.f, d = nor([f[0] + r[0] * a + u[0] * b, f[1] + r[1] * a + u[1] * b, f[2] + r[2] * a + u[2] * b]);
    let col: RGB | null = null;
    if (d[2] < -0.004) {
      // Marcha por el relieve: del plano z = A hacia dentro.
      let t = Math.max(0, (P[2] - A) / -d[2]), dt = Math.min(0.14, 0.05 / -d[2]), x = 0, y = 0, z = 0, da = false;
      for (let k = 0; k < 34; k++) { x = P[0] + d[0] * t; y = P[1] + d[1] * t; z = P[2] + d[2] * t; if (z < lee(T, x, y) || z < -A) { da = true; break; } t += dt; }
      for (let k = 0; k < 5; k++) { dt /= 2; t += z < lee(T, x, y) ? -dt : dt; x = P[0] + d[0] * t; y = P[1] + d[1] * t; z = P[2] + d[2] * t; }
      if (da && x < borde(y) && (bosque || y > base)) {
        const e = 0.016 + t * 0.0012, n = nor([lee(T, x - e, y) - lee(T, x + e, y), lee(T, x, y - e) - lee(T, x, y + e), 2 * e]);
        let l = n[0] * LUZ[0] + n[1] * LUZ[1] + n[2] * LUZ[2], so = 0; // sombra arrojada
        for (let k = 1; k < 9; k++) { const q = k * 0.055; if (lee(T, x + LUZ[0] * q, y + LUZ[1] * q) > z + LUZ[2] * q + 0.012) { so = 1; break; } }
        l = Math.max(0, l) * (so ? 0.38 : 1); const q = l * 5.1, i = Math.min(3, Math.floor(q)), v = ss(0.42, 0.58, q - i), m = lee(man, x, y);
        const TT = s.calida ? CALIDOS : TONOS; col = mez(TT[i], TT[i + 1], v); col = mez(col, OCRE, 0.5 * ss(0.5, 0.56, m)); col = mez(col, HUMO, (s.calida ? 0.1 : 0.22) * ss(0.42, 0.38, m));
        const nb = ss(9, 60, t) * 0.6; if (nb) col = mez(col, [196, 205, 222], nb); if (!bosque) col = mez(col, HUMO, 0.5 * ss(0.5, 0, y - base));
      }
    }
    if (!col && d[1] < -0.002) {
      const t = (base - P[1]) / d[1], x = P[0] + d[0] * t, z = P[2] + d[2] * t;
      if (bosque) { // copas: celdas redondas con su luz
        const E = 2.7, ix = Math.floor(x / E), iz = Math.floor(z / E); let m1 = 9, lu = 0, id = 0;
        for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const q = ix + i, o = iz + j, jx = (q + noise(q * 1.7, o * 2.3, 1)) * E, jz = (o + noise(q * 2.1, o * 1.3, 8)) * E, dx = (x - jx) / E, dz = (z - jz) / E, m = dx * dx + dz * dz; if (m < m1) { m1 = m; lu = -dx * 0.8 + dz * 0.7; id = noise(q * 3.1, o * 4.7, 3); } }
        const v = 0.5 + lu * 0.75 - m1 * 0.75; col = v > 0.62 ? hex("#8DB57F") : v > 0.38 ? hex("#5C9168") : v > 0.12 ? hex("#3B6E58") : hex("#264E48"); col = mez(col, id > 0.55 ? [116, 140, 84] : [44, 92, 92], 0.28);
        col = mez(col, [222, 205, 196], ss(20, 210, t) * 0.94);
      } else {
        const n = fbm(x * 1.4, z * 1.4, 3), p = noise(x * 9, z * 9, 1), se = Math.abs(z - 2.1 - Math.sin(x * 0.5) * 0.4); col = n > 0.5 ? hex("#7F9A62") : hex("#6B8857"); if (p > 0.72) col = hex("#9BB277");
        if (se < 1.5 + n * 0.8) { col = n > 0.46 ? hex("#C9A98A") : hex("#B8967A"); if (p > 0.76) col = hex("#DCC3A6"); } col = mez(col, [60, 66, 88], 0.55 * ss(1.1, 0.1, z)); col = mez(col, [214, 196, 186], ss(9, 60, t) * 0.8);
      }
    }
    if (!col) { // cielo y sierras
      const el = d[1], az = (Math.atan2(d[0] * r[0] + d[2] * r[2], d[0] * f[0] + d[2] * f[2]) + Math.atan2(f[0], Math.abs(f[2]))) * 5.2; col = mez(hex("#F9D3B4"), hex("#F2B9A6"), ss(0.0, 0.1, el)); col = mez(col, hex("#A9B8DC"), ss(0.06, 0.34, el)); col = mez(col, hex("#5F86C4"), ss(0.3, 0.95, el));
      const nu = fbm(az * 0.55, el * 9, 6); if (el > 0.1) col = mez(col, [255, 232, 218], 0.75 * ss(0.56, 0.66, nu) * ss(0.7, 0.2, el));
      for (const [k, al, c0] of [[1, 0.17, "#B9AFCB"], [2, 0.115, "#8E93B8"], [3, 0.062, "#64789C"]] as [number, number, string][]) if (el < al * (0.45 + fbm(az * 0.55 * k + k * 9, 1, k) * 1.15)) col = hex(c0);
      if (!bosque && el < 0.05 + noise(az * 7, 2, 2) * 0.075 + noise(az * 23, 1, 4) * 0.02) col = noise(az * 9, el * 40, 5) > 0.5 ? hex("#4C7A60") : hex("#3C6654");
    }
    const o = (py * w + px) * 4; D[o] = col[0]; D[o + 1] = col[1]; D[o + 2] = col[2]; D[o + 3] = 255;
  }
  g.putImageData(im, 0, 0); return cv;
};
/** Altura del relieve en un punto, para apoyar manos, pies y chapas. */
export const relieve = (x: number, y: number) => lee(prepara(), x, y);
