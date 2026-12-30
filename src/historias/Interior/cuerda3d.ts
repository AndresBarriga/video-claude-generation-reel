// E148 · la cuerda por dentro, en 3D con color plano: funda de 32 cabos trenzados + 7 cabos de alma de 3 hilos, apoyada en un filo.
// El filo va a lo largo de X y apunta a +Z. La cuerda pasa por delante, tensa, y barre el filo DE LADO (eje X): eso es lo que corta (NKF/UIAA 2025).
import * as THREE from "three";
export type Est = { /** 0 opaca – 1 cristal */ cristal: number; /** posición de lado */ x: number; /** profundidad del corte: −1.1 nada … 1 todo */ corte: number; cam: number[]; mira: number[]; fov?: number; tension?: number; tiembla?: number; /** ya rota: separación de las dos mitades */ suelta?: number };
const h = (n: number) => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const A = 0.72, E = 0.95, SM = 9.5; // ángulo de la cuerda a cada lado, radio del doblez, medio largo
const eje = (s: number) => { const y = s * Math.cos(A * Math.min(1, Math.abs(s) / 1.2)), z = 1 - (Math.sqrt(s * s + E * E) - E) * Math.sin(A); return [y, z]; };
const marco = (s: number) => { const [y0, z0] = eje(s - 0.01), [y1, z1] = eje(s + 0.01), l = Math.hypot(y1 - y0, z1 - z0), ty = (y1 - y0) / l, tz = (z1 - z0) / l; return { c: eje(s), n: [-tz, ty] as number[] }; }; // n = hacia fuera (lejos de la roca)
type Hilo = { r: (s: number) => number; a: (s: number) => number; g: number; col: string; funda: boolean; id: number };
const HILOS: Hilo[] = [];
for (let i = 0; i < 32; i++) { const d = i % 2 ? 1 : -1, a0 = (i / 32) * Math.PI * 2 * 1; HILOS.push({ r: (s) => 0.95 + 0.05 * d * Math.sin(s * 9.2 + i * 1.7), a: (s) => a0 + d * s * 1.15, g: 0.112, col: i % 8 === 1 || i % 8 === 2 ? "#2F62C0" : "#FF6A1F", funda: true, id: i }); }
const POS = [[0, 0], ...Array.from({ length: 6 }, (_, i) => [0.545, (i / 6) * Math.PI * 2 + 0.2])];
POS.forEach(([pr, pa], k) => { for (let j = 0; j < 3; j++) { const f = (s: number) => { const q = s * 4.6 + (j / 3) * Math.PI * 2 + k, u = pr * Math.cos(pa) + 0.135 * Math.cos(q), v = pr * Math.sin(pa) + 0.135 * Math.sin(q); return [u, v]; }; HILOS.push({ r: (s) => Math.hypot(...(f(s) as [number, number])), a: (s) => Math.atan2(f(s)[1], f(s)[0]), g: 0.128, col: ["#FFFDF5", "#EFE7D4", "#DCD1B8"][j], funda: false, id: 100 + k * 3 + j }); } });
const LADOS = 7, PASOS = 220;
const punto = (H: Hilo, s: number, X: number, off = 0) => { const { c, n } = marco(s + off), r = H.r(s), a = H.a(s), u = r * Math.cos(a), v = r * Math.sin(a); return new THREE.Vector3(X + v, c[0] + n[0] * u, c[1] + n[1] * u); };
/** Tubo por puntos con marcos paralelos sencillos. */
const tubo = (P: THREE.Vector3[], g: number) => { const n = P.length, pos = new Float32Array(n * LADOS * 3), nor = new Float32Array(n * LADOS * 3), idx: number[] = []; let N = new THREE.Vector3(1, 0, 0.01); const t = new THREE.Vector3(), b = new THREE.Vector3();
  for (let i = 0; i < n; i++) { t.subVectors(P[Math.min(n - 1, i + 1)], P[Math.max(0, i - 1)]).normalize(); N.addScaledVector(t, -N.dot(t)).normalize(); b.crossVectors(t, N); const q = g * Math.min(1, 0.35 + Math.min(i, n - 1 - i) * 0.4);
    for (let j = 0; j < LADOS; j++) { const a = (j / LADOS) * Math.PI * 2, x = Math.cos(a), y = Math.sin(a), o = (i * LADOS + j) * 3; for (let e = 0; e < 3; e++) { const v = N.getComponent(e) * x + b.getComponent(e) * y; nor[o + e] = v; pos[o + e] = P[i].getComponent(e) + v * q; } if (i < n - 1) { const k = i * LADOS + j, m = i * LADOS + ((j + 1) % LADOS); idx.push(k, m, k + LADOS, m, m + LADOS, k + LADOS); } } }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.BufferAttribute(pos, 3)); G.setAttribute("normal", new THREE.BufferAttribute(nor, 3)); G.setIndex(idx); return G; };
let R: THREE.WebGLRenderer | null = null, grad: THREE.DataTexture, roca: THREE.Group;
const escalones = (v: number[]) => { const t = new THREE.DataTexture(new Uint8Array(v.flatMap((x) => [x, x, x, 255])), v.length, 1); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; };
const haceRoca = () => { const g = new THREE.Group(), pos: number[] = [], col: number[] = [], NX = 64, NV = 12, L = 22, C = ["#8E7F75", "#A59587", "#BCAC9B", "#CFC1AF"].map((c) => new THREE.Color(c));
  const V = (i: number, j: number, arr: boolean) => { const x = (i / NX - 0.5) * L, d = (j / NV) ** 1.35 * 9, w = j === 0 ? 0 : (h(i * 13 + j * 7 + (arr ? 0 : 500)) - 0.5) * (0.12 + d * 0.13), z0 = -0.02 - 0.05 * h(i * 3), ang = arr ? 0.98 : 0.86; return [x + (j ? (h(i + j * 31) - 0.5) * 0.2 : 0), (arr ? 1 : -1) * d * Math.cos(ang) + w * 0.75, z0 - d * Math.sin(ang) + w * 0.6]; };
  for (const arr of [true, false]) for (let i = 0; i < NX; i++) for (let j = 0; j < NV; j++) { const a = V(i, j, arr), b = V(i + 1, j, arr), c = V(i, j + 1, arr), d = V(i + 1, j + 1, arr); for (const [k, tri] of [arr ? [a, b, d] : [a, d, b], arr ? [a, d, c] : [a, c, d]].entries()) { tri.forEach((p) => pos.push(...p)); const q = C[Math.floor(h(i * 5 + j * 17 + k * 3) * 4)]; for (let e = 0; e < 3; e++) col.push(q.r, q.g, q.b); } }
  const G = new THREE.BufferGeometry(); G.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); G.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); G.computeVertexNormals();
  g.add(new THREE.Mesh(G, new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: escalones([120, 175, 225, 255]), side: THREE.DoubleSide })));
  // el filo: dientes de cristal, claros y afilados
  const dp: number[] = []; for (let i = 0; i < 90; i++) { const x = -10 + i * 0.222, w = 0.13 + h(i) * 0.1, z = 0.05 + h(i + 40) * 0.1; dp.push(x - w, 0.15, -0.14, x + w, 0.13, -0.14, x, 0, z, x + w, -0.13, -0.14, x - w, -0.14, -0.14, x, 0, z); }
  const D = new THREE.BufferGeometry(); D.setAttribute("position", new THREE.Float32BufferAttribute(dp, 3)); D.computeVertexNormals(); g.add(new THREE.Mesh(D, new THREE.MeshBasicMaterial({ color: "#FFF6E2", side: THREE.DoubleSide }))); return g; };
/** Profundidad (−1 roca … 1 fuera) de un hilo donde toca el filo. */
const hondo = (H: Hilo) => H.r(0) * Math.cos(H.a(0));
export const pinta = (e: Est, w = 1080, hh = 1920) => {
  if (!R) { R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); grad = escalones([110, 190, 255]); roca = haceRoca(); }
  R.setSize(w, hh, false); const S = new THREE.Scene(), usar: THREE.BufferGeometry[] = [], mats: THREE.Material[] = []; S.add(roca);
  S.add(new THREE.HemisphereLight("#ffffff", "#7d8aa0", 1.5)); const l = new THREE.DirectionalLight("#fff4e0", 2.4); l.position.set(3, 7, 8); S.add(l);
  const X = e.x + (e.tiembla ?? 0), roj = new THREE.Color("#FF4A2E");
  const capa = (geos: THREE.BufferGeometry[], cs: THREE.Color[], glass: boolean) => geos.forEach((G, i) => { usar.push(G); const m = new THREE.MeshToonMaterial({ color: cs[i], gradientMap: grad, transparent: glass, opacity: glass ? 1 - 0.92 * e.cristal : 1, depthWrite: !glass || e.cristal < 0.05 }); mats.push(m); const M = new THREE.Mesh(G, m); M.renderOrder = glass ? 2 : 0; S.add(M); });
  const linea = (P: THREE.Vector3[], g: number, o: number) => { if (o <= 0.02) return; const G = tubo(P, g + 0.032); usar.push(G); const m = new THREE.MeshBasicMaterial({ color: "#1A1C28", side: THREE.BackSide, transparent: o < 1, opacity: o, depthWrite: o >= 1 }); mats.push(m); S.add(new THREE.Mesh(G, m)); };
  let sanos = 0; HILOS.forEach((H) => { if (!H.funda && hondo(H) >= e.corte) sanos++; });
  for (const H of HILOS) { const n0 = hondo(H), pasa = e.corte - n0, roto = pasa > 0, k = Math.min(1, pasa / 0.16), hueco = roto ? (0.05 + (0.2 + 0.42 * h(H.id)) * k) : 0, sc = (h(H.id + 9) - 0.5) * 0.34; // cada hilo, cortado un poco más arriba o abajo
    const tr: [number, number][] = roto ? [[-SM, sc - hueco], [sc + hueco, SM]] : [[-SM, SM]];
    for (const [a, b] of tr) { const n = Math.max(6, Math.round((PASOS * (b - a)) / (2 * SM))), P: THREE.Vector3[] = [];
      for (let i = 0; i <= n; i++) { const s = a + ((b - a) * i) / n, p = punto(H, s, X, a === -SM ? -(e.suelta ?? 0) : (e.suelta ?? 0)); if (roto) { const dEnd = a === -SM ? b - s : s - a, f = Math.max(0, 1 - dEnd / 0.75) ** 2 * k; p.x += (h(H.id + 3) - 0.35) * 0.75 * f; p.z += (h(H.id + 5) - 0.75) * 0.5 * f; p.y += (a === -SM ? -1 : 1) * 0.16 * f; } P.push(p); }
      // puntas deshilachadas: de cada hilo cortado salen fibras finas que se abren
      if (roto && (!H.funda || e.cristal < 0.5)) { const ini = a !== -SM, q = ini ? P[0] : P[P.length - 1], p2 = ini ? P[2] : P[P.length - 3], dir = new THREE.Vector3().subVectors(q, p2).normalize();
        for (let j = 0; j < (H.funda ? 5 : 15); j++) { const o = H.id * 11 + j * 3 + (ini ? 500 : 0), v = new THREE.Vector3(h(o) - 0.5, h(o + 1) - 0.5, h(o + 2) - 0.5), L = (0.16 + 0.26 * h(o + 7)) * k, F: THREE.Vector3[] = []; for (let i = 0; i <= 6; i++) { const t = i / 6; F.push(q.clone().addScaledVector(dir, L * t - 0.06).addScaledVector(v, 0.2 + 0.8 * L * t * t)); } capa([tubo(F, 0.018)], [new THREE.Color(H.funda ? H.col : j % 3 ? "#FFFDF5" : "#CFC3A6")], false); linea(F, -0.004, 1); } }
      const c = new THREE.Color(H.col); if (!H.funda && !roto) c.lerp(roj, (e.tension ?? 0) * Math.max(0, 1 - sanos / 21) * 0.75);
      capa([tubo(P, H.g)], [c], H.funda); linea(P, H.g, H.funda ? 1 - e.cristal : 1); } }
  const cam = new THREE.PerspectiveCamera(e.fov ?? 32, w / hh, 0.1, 80); cam.position.set(e.cam[0], e.cam[1], e.cam[2]); cam.lookAt(e.mira[0], e.mira[1], e.mira[2]); R.render(S, cam);
  usar.forEach((g) => g.dispose()); mats.forEach((m) => m.dispose()); return R.domElement; };
