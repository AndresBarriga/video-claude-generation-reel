// E152 · la cuenta y la postura salen de la misma distancia. 376 px = 1 m. Origen = pie de cámara en la pared; la pared desploma 30°.
import type { Pos, P2 } from "../Sexta/Muneco";
import { mix } from "../Altos/piezas";
export { mezclaPos, mueve } from "../Sexta/poses";
export const M = 376, AL = Math.PI / 6, SI = Math.sin(AL), CO = Math.cos(AL);
/** Punto a `s` metros por la pared (hacia arriba) y a `n` metros de ella. */
export const W = (s: number, n = 0): P2 => ({ x: -(SI * s + CO * n) * M, y: (-CO * s + SI * n) * M });
export const LAR = 1.7, PESO = 70, SCM = 0.9;
/** Tirón hacia fuera en las dos manos (kg) con el peso a `d` metros de la pared. */
export const tiron = (d: number) => (PESO * (SCM * SI + d * CO)) / LAR;
export const dist = (kg: number) => ((kg * LAR) / PESO - SCM * SI) / CO;
export const CERCA = 0.2, LEJOS = 0.5;
/** Postura agarrada con el peso a `d` metros. `k` = talla · `gi` 0–1 = cadera girada · `ag` = lo cerrada que está la mano · `v` = temblor (px). */
export const agarrado = (d: number, o: { k?: number; gi?: number; ag?: number; v?: number; ab?: number } = {}): Pos => {
  const { k = 1, gi = 0, ag = 1, v = 0, ab = 0 } = o, e = (p: P2): P2 => ({ x: p.x * k, y: p.y * k }), lej = Math.max(0, Math.min(1, (d - CERCA) / (LEJOS - CERCA)));
  const com = e(W(SCM, d)), ma = e(W(LAR - 0.005, 0.05)), mb = e(W(LAR - 0.05, 0.05)), tro = 0.521 * M * k, br = mix(mix(0.52, 0.62, gi), 0.645, lej) * M * k;
  let t = -20, cad = com;
  for (let i = 0; i < 24; i++) {
    const r = (t * Math.PI) / 180; cad = { x: com.x - Math.sin(r) * 0.1 * M * k + v, y: com.y + Math.cos(r) * 0.1 * M * k };
    const a = { x: ma.x, y: ma.y + 22 * k }, D = Math.hypot(a.x - cad.x, a.y - cad.y), DD = Math.min(D, tro + br - 1), q = (tro * tro - br * br + DD * DD) / (2 * DD), h = Math.sqrt(Math.max(0, tro * tro - q * q)), ux = (a.x - cad.x) / D, uy = (a.y - cad.y) / D;
    const sx = ux * q + uy * h, sy = uy * q - ux * h; t = mix(t, (Math.atan2(sx, -sy) * 180) / Math.PI, 0.6);
  }
  const pD = e(W(0.0, 0.15)), pI = e(W(0.24, 0.15)), pier = (p: P2) => Math.hypot(p.x - cad.x, p.y - cad.y) / (322 * k);
  const esc = (x: number, m: number) => Math.max(0.5, Math.min(1, x * m));
  return { cad, t, mira: 90, nod: 22 + 8 * lej, mD: { x: ma.x - 7 * ab, y: ma.y + 5 * ab, a: -8, ag }, mI: { x: mb.x - 4 * ab, y: mb.y + 3 * ab, a: -4, ag }, pD: { ...pD, a: -28 + 10 * gi }, pI: { ...pI, a: -28 }, cD: esc(pier(pD), 1.06), cI: esc(pier(pI), 1.12), rodD: { x: mix(1, -0.2, gi), y: mix(-0.5, 1, gi) }, rodI: { x: 1, y: -0.6 }, codoD: { x: -0.5, y: 1 }, codoI: { x: -0.2, y: 1 } };
};
/** Chapas por la pared (m) y punto donde apoya la cuerda. */
export const CHAPAS = [1.12, -0.5, -2.1];
export const MOS = (s: number): P2 => { const p = W(s); return { x: p.x - 7, y: p.y + 74 }; };
export const SUELO = 4.55 * M;
/** En el aire y colgado de la cuerda, con la cadera en (x, y). */
export const aire = (c: P2): Pos => ({ cad: c, t: -24, mira: 90, nod: 2, mD: { x: c.x + 108, y: c.y - 250, a: 30, ag: 0.15 }, mI: { x: c.x + 70, y: c.y - 312, a: 18, ag: 0.15 }, pD: { x: c.x + 160, y: c.y + 190, a: -30 }, pI: { x: c.x + 110, y: c.y + 268, a: -10 } });
export const colgado = (c: P2): Pos => ({ cad: c, t: -16, mira: 90, nod: 8, mD: { x: c.x + 42, y: c.y - 158, a: 4 }, mI: { x: c.x + 38, y: c.y - 214, a: 4 }, pD: { x: c.x + 176, y: c.y + 212, a: 4 }, pI: { x: c.x + 120, y: c.y + 276, a: 10 } });
/** Quien asegura: mano de freno abajo, mirada arriba. */
export const asegura = (x: number, grita = 0): Pos => ({ cad: { x, y: SUELO - 300 }, t: -7, mira: 90, nod: 34 + 4 * grita, mD: { x: x + 4, y: SUELO - 214, a: 158 }, mI: { x: x + 118, y: SUELO - 388, a: 52 }, pD: { x: x - 46, y: SUELO - 7 }, pI: { x: x + 58, y: SUELO - 7 }, codoD: { x: -1, y: 0.2 }, codoI: { x: 0, y: 1 } });
