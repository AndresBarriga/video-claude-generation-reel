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
export const TOCA: Pos = { cad: p(560, SUELO - 226), t: -16, mira: 90, nod: 10, mD: { ...p(470, SUELO - 414), a: 14 }, mI: { ...p(458, SUELO - 470), a: 14 }, pD: { ...p(500, SUELO - 7), a: 0 }, pI: { ...p(430, SUELO - 7), a: 0 }, codoD: { x: 0, y: 1 }, codoI: { x: 0, y: 1 } };
/** A ella el tirón la levanta `u` px y la acerca a la pared: pies por delante, manos donde estaban. */
export const aseSube = (u: number): Pos => { const t = Math.min(1, u / 150), l = (a: number, b: number) => a + (b - a) * t, y = SUELO - 318 - u; return { cad: p(l(N1, 214), y), t: l(-5, -14), mira: 90, nod: l(26, 20), mD: { ...p(l(N1 - 6, 214), y + 82), a: 158 }, mI: { ...p(l(N1 - 128, 104), y - l(86, 124)), a: l(58, 24) }, pD: { ...p(l(N1 + 46, 108), y + l(311, 258)), a: l(0, -10) }, pI: { ...p(l(N1 - 58, 62), y + l(311, 172)), a: l(0, -30) }, codoD: { x: -1, y: 0.2 }, codoI: { x: 0, y: 1 } }; };
