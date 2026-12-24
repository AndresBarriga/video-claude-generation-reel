// E136 · escala, chapas y posturas. 376 px = 1 m; suelo en y = 1640; la cara de la pared en x = 700.
import type { Pos, P2 } from "./Muneco";
export const PM = 376, X0 = 700, SUELO = 1640, Y = (m: number) => SUELO - m * PM;
export const CH = [3.1, 4.1, 5.2, 6.4, 7.7, 9.1, 10.6], NUDO = 9.1 - 1.05, XC = X0 - 17;
const p = (n: number, y: number): P2 => ({ x: X0 - n, y });
/** Presas exactas donde apoya al chapar (alturas en px). */
export const PRESAS = { mano: Y(NUDO) - 262, pd: Y(NUDO) + 382, pi: Y(NUDO) + 262 };
const base = (dy = 0): Pos => { const k = Y(NUDO) + dy; return { cad: p(176, k + 32), t: -8, mira: 90, nod: 24, mD: { ...p(38, k - 362), a: 14 }, mI: { ...p(68, PRESAS.mano + 2), a: 6 }, pD: { ...p(62, PRESAS.pd - 14), a: 6 }, pI: { ...p(62, PRESAS.pi - 14), a: 4 }, alza: 12, codoD: { x: -0.1, y: 1 }, codoI: { x: -0.6, y: 1 } }; };
export const CHAPA = base();
/** Se le va el pie de cámara: la cadera cae y sale, suelta la cuerda, que queda en el aire haciendo un lazo. */
export const FALLA: Pos = { ...base(), cad: p(216, Y(NUDO) + 90), t: -13, nod: 4, mD: { ...p(172, Y(NUDO) - 268), a: 10, ag: 0.1 }, mI: { ...p(72, PRESAS.mano + 4), a: 8, ag: 0.7 }, pD: { ...p(176, Y(NUDO) + 430), a: 24 }, pI: { ...p(64, PRESAS.pi - 12), a: 10 }, alzaI: 14, codoD: { x: 0.6, y: 1 }, codoI: { x: 0, y: 1 } };
/** En el aire, con el nudo a `m` metros: brazos delante, rodillas flexionadas. */
export const aire = (m: number, n = 300): Pos => { const k = Y(m), d = n - 300; return { cad: p(n, k + 32), t: -14, mira: 90, nod: -4, mD: { ...p(176 + d, k - 258), a: 28, ag: 0.15 }, mI: { ...p(150 + d, k - 196), a: 40, ag: 0.15 }, pD: { ...p(168 + d, k + 236), a: -16 }, pI: { ...p(212 + d, k + 318), a: 14 }, codoD: { x: 0.2, y: 1 }, codoI: { x: 0.2, y: 1 } }; };
/** Ella asegura: pies separados, rodillas sueltas; mano derecha en el cabo de freno, izquierda en la cuerda que sube. */
export const N1 = 345;
export const ASE: Pos = { cad: p(N1, SUELO - 318), t: -5, mira: 90, nod: 26, mD: { ...p(N1 - 6, SUELO - 236), a: 158 }, mI: { ...p(N1 - 128, SUELO - 404), a: 58 }, pD: { ...p(N1 + 46, SUELO - 7) }, pI: { ...p(N1 - 58, SUELO - 7) }, codoD: { x: -1, y: 0.2 }, codoI: { x: 0, y: 1 } };
/** Cuelga de la cuerda ya tensa, con los pies contra la pared. */
export const cuelga = (m: number): Pos => { const k = Y(m); return { cad: p(232, k + 32), t: -20, mira: 90, nod: 14, mD: { ...p(176, k - 128), a: 6 }, mI: { ...p(170, k - 186), a: 6 }, pD: { ...p(66, k + 196), a: -38 }, pI: { ...p(66, k + 96), a: -46 }, codoD: { x: 0, y: 1 }, codoI: { x: 0, y: 1 } }; };
/** Toca la colchoneta, frenado: de pie y con las piernas cediendo. */
export const TOCA: Pos = { cad: p(640, SUELO - 226), t: -16, mira: 90, nod: 10, mD: { ...p(550, SUELO - 414), a: 14 }, mI: { ...p(538, SUELO - 470), a: 14 }, pD: { ...p(580, SUELO - 7), a: 0 }, pI: { ...p(510, SUELO - 7), a: 0 }, codoD: { x: 0, y: 1 }, codoI: { x: 0, y: 1 } };
/** A ella el tirón la levanta `u` px y la acerca a la pared: pies por delante, manos donde estaban. */
export const aseSube = (u: number): Pos => { const t = Math.min(1, u / 150), l = (a: number, b: number) => a + (b - a) * t, y = SUELO - 318 - u; return { cad: p(l(N1, 214), y), t: l(-5, -14), mira: 90, nod: l(26, 20), mD: { ...p(l(N1 - 6, 214), y + 82), a: 158 }, mI: { ...p(l(N1 - 128, 104), y - l(86, 124)), a: l(58, 24) }, pD: { ...p(l(N1 + 46, 108), y + l(311, 258)), a: l(0, -10) }, pI: { ...p(l(N1 - 58, 62), y + l(311, 172)), a: l(0, -30) }, codoD: { x: -1, y: 0.2 }, codoI: { x: 0, y: 1 } }; };

/* ---- movimiento ---- */
const L = (a: number, b: number, t: number) => a + (b - a) * t;
/** Mezcla dos posturas (posiciones y ángulos). */
export const mezclaPos = (a: Pos, b: Pos, t: number): Pos => { if (t <= 0) return a; if (t >= 1) return b; const o: any = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const p = (a as any)[k], q = (b as any)[k]; o[k] = p === undefined ? q : q === undefined ? p : typeof p === "number" ? L(p, q, t) : Object.fromEntries([...new Set([...Object.keys(p), ...Object.keys(q)])].map((j) => [j, L(p[j] ?? (j === "ag" ? 1 : 0), q[j] ?? (j === "ag" ? 1 : 0), t)])); } return o; };
/** Baja o sube una postura entera `dy` px (y `dx`). */
export const mueve = (p: Pos, dy: number, dx = 0): Pos => { const m = <T extends P2>(q: T): T => ({ ...q, x: q.x + dx, y: q.y + dy }); return { ...p, cad: m(p.cad), mD: m(p.mD), mI: m(p.mI), pD: m(p.pD), pI: m(p.pI) }; };
/** Sube la cuerda del arnés (0) a la chapa (1) sin mover el resto. */
export const chapando = (r: number): Pos => { const k = Y(NUDO), t = Math.max(0, Math.min(1, r)), arco = Math.sin(t * Math.PI); return { ...CHAPA, nod: L(-6, 24, t), mD: { x: L(X0 - 104, CHAPA.mD.x, t) - 26 * arco, y: L(k - 26, CHAPA.mD.y, t), a: L(44, 14, t) }, alza: L(0, 12, t) }; };
/** Separación de la pared según lo que ha caído. */
export const nCae = (m: number) => L(236, 625, Math.max(0, Math.min(1, (7.4 - m) / 4.4)));
/** Cayendo con el nudo a `m` metros, con brazos y piernas vivos. */
export const vuela = (m: number, f = 0, n = nCae(m)): Pos => { const p = aire(m, n), s = (v: number, d: number, a: number) => a * Math.sin(f / v + d); return { ...p, t: (p.t ?? 0) + s(5, 0, 2.5), mD: { ...p.mD, x: p.mD.x + s(3.2, 0, 12), y: p.mD.y + s(3.2, 1.4, 15) }, mI: { ...p.mI, x: p.mI.x + s(3.6, 2, 12), y: p.mI.y + s(3.6, 0.4, 14) }, pD: { ...p.pD, x: p.pD.x + s(4, 0.8, 12), y: p.pD.y + s(4, 2, 10) }, pI: { ...p.pI, x: p.pI.x + s(4.4, 2.6, 10), y: p.pI.y + s(4.4, 0, 8) } }; };
/** Cuánta cuerda floja queda abajo cuando el nudo está a `m`: primero se gasta la sacada (2,45 m) y luego la de ella. */
export const quedaFloja = (m: number, c0 = 1) => c0 * Math.max(0, Math.min(1, 1 - (CH[4] - m - 2.45) / 1.95));
/** Lo que la levanta el tirón (px) en los últimos dos metros. */
export const subeElla = (m: number) => { const t = Math.max(0, Math.min(1, (3.1 - m) / 2.05)); return 240 * t * t * (3 - 2 * t); };
