// Posturas de E98: misma presa, dos maneras. y = altura de la presa de mano.
import { pared, type Postura } from "./comun";

/** ÉL a pulso: brazos DOBLADOS, cadera separada, pies colgando (compensa con los brazos). */
export const pulso = (y: number, cuelga = 0, sube = 0): Postura => {
  const m: [number, number] = [pared(y) - 10, y];
  const hx = pared(y) - 63 + sube * 4, hy = y + 168 - sube * 40;
  return { hx, hy, torso: -18, manoA: m, manoB: [m[0] - 6, m[1] + 10], cuelga };
};
/** ELLA: brazos ESTIRADOS, cadera pegada y baja, peso en los pies (dos presas de pie). */
export const estirada = (y: number, avanza = 0): Postura => {
  const m: [number, number] = [pared(y) - 10, y];
  const pA: [number, number] = [pared(y + 310) - 8, y + 310], pB: [number, number] = [pared(y + 330) - 8, y + 330];
  return { hx: pared(y) - 108 + avanza * 8, hy: y + 225 - avanza * 30, torso: 14, manoA: m, manoB: [m[0] - 4, m[1] + 12], pieA: pA, pieB: pB };
};
/** Presas de pie que usa `estirada` (para dibujarlas). */
export const piesDe = (y: number) => [y + 318, y + 338];

/** Él con pies puestos pero a pulso: brazos doblados, cadera lejos; los pies apoyan pero apenas cargan. */
export const pulsoPies = (y: number): Postura => { const p = pulso(y); return { ...p, pieA: [pared(y + 300) - 8, y + 300], pieB: [pared(y + 318) - 8, y + 318] }; };
