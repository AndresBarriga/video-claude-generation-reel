// E131 · esqueleto en 3D (sin dibujo): proporciones fijas de los personajes, articulaciones y cámara. Mundo: x a lo largo de la pared, y abajo, n hacia fuera.
export type V3 = { x: number; y: number; n: number };
/** manos: punto de los nudillos. pies: punto de apoyo. giro = grados que gira el cuerpo hacia su izquierda (90 = cadera derecha a la pared).
 *  mira = hacia dónde mira la cabeza EN PANTALLA (90 derecha, −90 izquierda, 180 a cámara). nod = cabeza atrás (mira arriba). */
export type Pose = { cadera: V3; hombros: V3; giro: number; mira?: number; nod?: number; manoD: V3; manoI: V3; pieD: V3; pieI: V3; pieGD?: number; pieGI?: number; talonD?: number; talonI?: number; dirD?: number; dirI?: number; agD?: number; agI?: number; rodD?: V3; rodI?: V3; codoD?: V3; codoI?: V3; alza?: number; alzaI?: number; fija?: number };
export const TALLA = { el: 1, ella: 0.83 };
export const R = Math.PI / 180, B1 = 122, B2 = 116, P1 = 156, P2 = 150;
export const L = (a: number, b: number, t: number) => a + (b - a) * t;
export const O: V3 = { x: 0, y: 0, n: 0 }, mas = (a: V3, b: V3, t = 1): V3 => ({ x: a.x + b.x * t, y: a.y + b.y * t, n: a.n + b.n * t }), res = (a: V3, b: V3) => mas(a, b, -1), dot = (a: V3, b: V3) => a.x * b.x + a.y * b.y + a.n * b.n, mod = (a: V3) => Math.hypot(a.x, a.y, a.n) || 1;
/** Articulación en 3D: codo o rodilla hacia `polo`. Si no llega, el miembro queda recto y la punta donde alcance. */
export const ik3 = (a: V3, b: V3, l1: number, l2: number, polo: V3): { j: V3; b: V3 } => { const d0 = res(b, a), D = mod(d0), u = mas(O, d0, 1 / D), d = Math.min(l1 + l2 - 0.5, Math.max(Math.abs(l1 - l2) + 1, D)), k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)); let p = mas(polo, u, -dot(polo, u)); p = mas(O, p, 1 / mod(p)); return { j: mas(mas(a, u, k), p, h), b: mas(a, u, d) }; };
export const mezcla = (a: Pose, b: Pose, t: number): Pose => { const o: any = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const p = (a as any)[k], q = (b as any)[k]; o[k] = p === undefined ? q : q === undefined ? p : typeof p === "number" ? L(p, q, t) : { x: L(p.x, q.x, t), y: L(p.y, q.y, t), n: L(p.n, q.n, t) }; } return o; };
/** Proyección de la cámara que rodea a `x0`. */
export const camara = (az: number, x0: number) => { const c = Math.cos(az * R), s = Math.sin(az * R); return { x: (p: { x: number; n: number }) => x0 + (p.x - x0) * c - p.n * s, z: (p: { x: number; n: number }) => (p.x - x0) * s + p.n * c, c, s }; };
export const base = (p: Pose, k: number) => {
  const e = (a: V3): V3 => ({ x: a.x / k, y: a.y / k, n: a.n / k }), H = e(p.cadera), S = e(p.hombros), g = p.giro * R;
  const D: V3 = { x: Math.cos(g), y: 0, n: -Math.sin(g) }, F: V3 = { x: -Math.sin(g), y: 0, n: -Math.cos(g) };
  const hD = mas(mas(S, D, 46), { x: 0, y: -(p.alza ?? 0), n: 0 }), hI = mas(mas(S, D, -46), { x: 0, y: -(p.alzaI ?? 0), n: 0 }), cD = mas(H, D, 24), cI = mas(H, D, -24);
  const mu = (m: V3, d: number): V3 => ({ x: m.x + Math.sin(d * R) * -30, y: m.y + Math.cos(d * R) * 30, n: m.n });
  const abajo: V3 = { x: 0, y: 1, n: 0.55 }, aD = ik3(hD, mu(e(p.manoD), p.dirD ?? 0), B1, B2, p.codoD ?? mas(abajo, D, 0.7)), aI = ik3(hI, mu(e(p.manoI), p.dirI ?? 0), B1, B2, p.codoI ?? mas(abajo, D, -0.7));
  return { e, H, S, D, F, hD, hI, cD, cI, aD, aI };
};
/** Hasta dónde llega de verdad la mano derecha (nudillos), con la geometría, sin trampa. */
export const alcance = (q: "el" | "ella", p: Pose): V3 => { const k = TALLA[q], b = base(p, k).aD.b; return { x: b.x * k, y: (b.y - 30) * k, n: b.n * k }; };
