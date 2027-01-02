// E156 · posturas del gesto: fuera → dentro → arriba (flota) → la mano. `k` = talla.
import type { Pos, P2 } from "../Sexta/Muneco";
import { mix, sv } from "../Altos/piezas";
import { agarrado, LAR, mezclaPos, W } from "../Palanca/fisica";
export const E2 = 1.65 / 1.78, META = 2.36;
export const en = (k: number, s: number, n: number): P2 => { const p = W(s, n); return { x: p.x * k, y: p.y * k }; };
/** Mano de atrás, un poco más alta que la de cámara: así los dos brazos quedan rectos a la vez. */
const MI = (k: number) => ({ ...en(k, LAR + 0.035, 0.05), a: -4, ag: 1 });
export const fuera = (k: number, d = 0.58): Pos => ({ ...agarrado(d, { k }), mI: MI(k) });
/** Cadera pegada y brazos doblados. */
export const dentro = (k: number, v = 0): Pos => { const c = en(k, 0.84, 0.25); return { ...agarrado(0.2, { k }), mI: MI(k), cad: { x: c.x + v, y: c.y }, t: -40, nod: 30, codoD: { x: 0.6, y: 1 }, codoI: { x: 0.6, y: 1 } }; };
/** Cuerpo arriba. `m` 0–1 = la mano va de su presa a la siguiente; `falta` = metros que le faltan. */
export const arriba = (k: number, m: number, sube = 1, falta = 0): Pos => ({
  cad: en(k, 0.98 + 0.16 * sube, 0.27), t: -27, mira: 90, nod: 26, mD: { ...en(k, mix(LAR, META - 0.03 - falta, m), 0.06 - 0.03 * Math.sin(Math.PI * m)), a: -8, ag: m <= 0.02 || (m >= 0.98 && !falta) ? 1 : 0.2 }, mI: MI(k),
  pI: { ...en(k, 0.24, 0.15), a: -34 }, pD: { ...en(k, 0.14, 0.46), a: 24 }, codoD: { x: 0.6, y: 1 }, codoI: { x: 0.6, y: 1 }, rodD: { x: 1, y: -0.3 }, rodI: { x: 1, y: -0.3 } });
/** Suelta pronto: la cadera aún va por abajo y la mano se queda muy corta. */
export const pronto = (): Pos => ({ ...arriba(1, 1, -0.75, 0.46), t: -32, nod: 34 });
/** Suelta tarde: ya se ha separado de la pared y baja; la mano sale lejos y al aire. */
export const tarde = (): Pos => ({ ...arriba(1, 0), cad: en(1, 0.84, 0.56), t: -36, nod: 30, mD: { ...en(1, 1.93, 0.44), a: 6, ag: 0.15 }, pD: { ...en(1, -0.05, 0.62), a: 30 } });
/** u: 0 fuera · 1 dentro · 2 arriba · 3 mano en la presa. */
export const gesto = (k: number, u: number): Pos => u < 1 ? mezclaPos(fuera(k), dentro(k), sv(u)) : u < 2 ? mezclaPos(dentro(k), arriba(k, 0), sv(u - 1)) : arriba(k, sv(u - 2));
/** Por dónde ha pasado la cadera entre dos momentos del gesto. */
export const camino = (k: number, u0: number, u1: number, n = 26): P2[] => Array.from({ length: n + 1 }, (_, i) => gesto(k, mix(u0, u1, i / n)).cad);
/** Suelo del rocódromo (px) y posturas sobre la colchoneta. */
export const SG = 262;
export const dePie = (x: number, k: number, o: { nod?: number; alza?: number; f?: number } = {}): Pos => { const h = 318 * k, y = SG - h - 7, a = o.alza ?? 0, b = Math.sin((o.f ?? 0) / 9) * 3; return { cad: { x: x + b * 0.5, y }, t: 1, mira: 90, nod: o.nod ?? 26, mD: { x: x + mix(44, 66, a) * k, y: y + mix(-96, -420, a) * k, a: mix(70, 10, a), ag: 0.5 }, mI: { x: x + mix(60, 96, a) * k, y: y + mix(-116, -400, a) * k + b, a: mix(60, 16, a), ag: 0.5 }, pD: { x: x - 34 * k, y: SG - 7 }, pI: { x: x + 46 * k, y: SG - 7 }, codoD: { x: -1, y: mix(0.3, 1, a) }, codoI: { x: -0.4, y: 1 }, rodD: { x: 1, y: 0 }, rodI: { x: 1, y: 0 } }; };
/** Cae de pie en la colchoneta con las rodillas dobladas. `x` cadera. */
export const aterriza = (x: number, k: number, hundo = 1): Pos => { const y = SG - mix(300, 196, hundo) * k; return { cad: { x, y }, t: mix(2, 22, hundo), mira: 90, nod: mix(20, 4, hundo), mD: { x: x + 176 * k, y: y - 66 * k, a: 96, ag: 0.2 }, mI: { x: x + 190 * k, y: y - 104 * k, a: 84, ag: 0.2 }, pD: { x: x - 20 * k, y: SG - 7 }, pI: { x: x + 66 * k, y: SG - 7 }, codoD: { x: -0.2, y: 1 }, codoI: { x: 0, y: 1 }, rodD: { x: 1, y: -0.3 }, rodI: { x: 1, y: -0.3 } }; };
/** En el aire, entre la pared y la colchoneta. */
export const vuela = (x: number, y: number, k: number): Pos => ({ cad: { x, y }, t: -8, mira: 90, nod: 2, mD: { x: x + 128 * k, y: y - 268 * k, a: 24, ag: 0.15 }, mI: { x: x + 86 * k, y: y - 320 * k, a: 12, ag: 0.15 }, pD: { x: x + 40 * k, y: y + 268 * k, a: 6 }, pI: { x: x + 96 * k, y: y + 236 * k, a: 2 }, codoD: { x: 0, y: 1 }, codoI: { x: 0, y: 1 }, rodD: { x: 1, y: -0.2 }, rodI: { x: 1, y: -0.2 } });
/** Caída desde `p0` a la colchoneta; `g` = fotogramas desde que se suelta. */
export const caeA = (p0: Pos, g: number, k: number, x1: number): Pos => { const y1 = SG - 250 * k, n = 13; if (g <= 0) return p0; if (g < n) { const t = g / n, c = { x: mix(p0.cad.x, x1, t), y: mix(p0.cad.y, y1, t * t) }; return mezclaPos(p0, vuela(c.x, c.y, k), sv(g / 6)); } const h = g - n; return mezclaPos(vuela(x1, y1, k), h < 7 ? aterriza(x1, k, 1) : aterriza(x1, k, 1 - 0.75 * sv((h - 7) / 12)), sv(h / 4)); };
