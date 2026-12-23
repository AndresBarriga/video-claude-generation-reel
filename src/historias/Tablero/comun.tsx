// E135 «Cuarenta y cinco grados» · geometría del tablero inclinable y del cuerpo.
// Todo sale del ángulo `g` (0 = vertical, + = desplome): P(g, s, n) = punto a `s` px por el tablero desde la bisagra y a `n` px de su cara.
// Cuerpo: cadera (sH, nH) + largo de brazo → torso por IK, para que manos y pies toquen SIEMPRE sus presas.
import React from "react";
import type { Angulos, Cara } from "../../piezas/Escalador";
import { Figura } from "./Figura";
import type { Aspecto } from "../../piezas/Rasgos";
import { ikBrazo, mix } from "../../piezas/kit";
export { type P as Props, pop, sale, suave, c01, EscenaCtx } from "../LaPuerta/comun";

export type Pt = { x: number; y: number };
const R = Math.PI / 180;
export const B: Pt = { x: 700, y: 1000 }; // bisagra
export const SUELO = 1030;
export const P = (g: number, s: number, n = 0): Pt => ({ x: B.x - Math.sin(g * R) * s - Math.cos(g * R) * n, y: B.y - Math.cos(g * R) * s + Math.sin(g * R) * n });
/** Presas usadas (posición por el tablero). */
export const S_MA = 478, S_MB = 468, S_PA = 262, S_PB = 214;
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const col = (a: string, b: string, t: number) => { const h = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), x = h(a), y = h(b); return "#" + x.map((v, i) => Math.round(lerp(v, y[i], Math.max(0, Math.min(1, t)))).toString(16).padStart(2, "0")).join(""); };

/** Protagonista: camiseta crema sin mangas (los brazos se ven y se ponen rojos), pantalón ciruela, barba corta. */
export const EL: Aspecto = { chaqueta: "#F1E7D2", chaquetaSombra: "#CDBF9F", pantalon: "#6A4C93", casco: null, arnes: false, pelo: "#1F1713", peinado: "corto", barba: "#2A1E17", piel: "#C98F65", pielSombra: "#A06D48", manos: "piel" };
/** Colega que mueve el tablero con el mando. */
export const ELLA: Aspecto = { chaqueta: "#2A9D8F", chaquetaSombra: "#1D6F66", pantalon: "#33384A", casco: null, arnes: false, pelo: "#6B2F1A", peinado: "coleta", piel: "#E6BC98", pielSombra: "#C2946D", manos: "piel" };

const deg = (r: number) => r / R;
export const lpt = (a: Pt, b: Pt, t: number): Pt => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) });
const ikPierna = (dx: number, dy: number, dobla: 1 | -1): [number, number] => {
  const L1 = 66, L2 = 64, d = Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy)), b = Math.atan2(dx, dy);
  const al = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)))), a1 = b + dobla * al;
  return [deg(a1), deg(Math.atan2(dx - Math.sin(a1) * L1, dy - Math.cos(a1) * L1))];
};
/** `brazo` 0 = doblado, 1 = estirado · `cadera` 0 = lejos, 1 = pegada · `pies` 0 = apoyados, 1 = tiran (puntera clavada). */
export type Tecnica = { brazo: number; cadera: number; pies: number };
export const MAL: Tecnica = { brazo: 0, cadera: 0, pies: 0 }, BIEN: Tecnica = { brazo: 1, cadera: 1, pies: 1 };
export type Cuerpo = { h: Pt; a: Angulos; puntera?: { A: number; B: number }; g: number; manoA: number; manoB: number; curva: number; giro: number; bal: number };
/** Extras de actuación: `j` cuerpo que se despega (inercia), `res` pie de atrás que resbala, `sueltaB` mano de atrás que se va, `bal` balanceo de la bolsa. */
export type Extra = { j?: number; res?: number; sueltaB?: number; bal?: number; vaiven?: number; tiron?: number };
/** Latigazo del cuerpo tras un golpe del tablero (k = fotogramas desde el golpe). */
export const inercia = (k: number, a = 14) => (k <= 1 ? 0 : a * Math.sin((k - 1) * 0.48) * Math.exp(-(k - 1) / 8));
export const cuerpo = (g: number, t: Tecnica, x: number | Extra = 0): Cuerpo => {
  const { j = 0, res = 0, sueltaB = 0, bal = 0, vaiven = 0, tiron = 0 } = typeof x === "number" ? { j: x } : x;
  const k = Math.max(0, Math.min(1, g / 45));
  const nH = lerp(lerp(66, 90, k), lerp(52, 44, k), t.cadera) - 7 * t.pies - 15 * tiron + j, sH = lerp(lerp(352, 322, k), lerp(350, 332, k), t.cadera) - t.brazo * 6;
  const h = P(g, sH, nH), m = P(g, (S_MA + S_MB) / 2, 14);
  // hombro: a 88 de la cadera y a `lb` de las manos; de las dos soluciones, la que queda hacia fuera de la pared
  const lb = lerp(lerp(74, 87, k), 100, t.brazo), dx = m.x - h.x, dy = m.y - h.y, D = Math.min(87 + lb, Math.hypot(dx, dy));
  const al = Math.acos(Math.max(-1, Math.min(1, (88 * 88 + D * D - lb * lb) / (2 * 88 * D)))), base = Math.atan2(dx, -dy);
  const torso = deg(base - al);
  let a: Angulos = { torso, cabeza: -torso * 0.6 - 24 - 26 * k, brazoA: [160, 178], brazoB: [150, 170], piernaA: [0, 0], piernaB: [0, 0] };
  const mA = P(g, S_MA - 4, 13), mB = P(g, S_MB - 4, 13);
  const br = (q: Pt): [number, number] => { const v = ikBrazo(torso, q.x - h.x, q.y - h.y, -1); return [v[0] < -60 ? v[0] + 360 : v[0], v[1] < -60 ? v[1] + 360 : v[1]]; }; // codo hacia abajo
  a = { ...a, brazoA: br(mA), brazoB: br(lpt(mB, { x: h.x + Math.sin(torso * R) * 88 - 34, y: h.y - Math.cos(torso * R) * 88 + 82 }, sueltaB)) };
  const pie = lerp(27, 24, t.pies), fA = P(g, S_PA + 9, pie), fB = lpt(P(g, S_PB + 9, pie), { x: P(g, S_PB, pie).x - 26 + vaiven, y: P(g, S_PB, pie).y + 34 }, res);
  a.piernaA = ikPierna(fA.x - h.x, fA.y - h.y, 1);
  a.piernaB = ikPierna(fB.x - h.x, fB.y - h.y, 1);
  // puntera hacia la presa; al tirar, se clava hacia abajo por el tablero
  const q = 98 + g;
  return { h, a, puntera: { A: q, B: q - 40 * res }, g, manoA: 1, manoB: sueltaB > 0.12 ? 0 : 1, curva: t.pies * (0.9 + 0.8 * tiron), giro: t.cadera, bal };
};
const AIRE: Angulos = { torso: -34, cabeza: -12, brazoA: [128, 104], brazoB: [110, 82], piernaA: [82, 34], piernaB: [64, 18] };
const TUMBA: Angulos = { torso: -84, cabeza: 20, brazoA: [150, 118], brazoB: [-110, -96], piernaA: [122, 34], piernaB: [104, 20] };
/** Cuánto se hunde la colchoneta tras el impacto. */
export const hundido = (k: number) => (k < 0 ? 0 : 26 * Math.exp(-k / 7) * Math.max(0, Math.cos(k / 6)) + 5);
export const T_CAE = 17; // fotogramas de vuelo hasta la colchoneta
/** Caída desde la postura mala a `g`: k = fotogramas desde que se sueltan las manos. Primero manos, luego pies. */
export const cae = (g: number, k: number, x: number | Extra = 0): Cuerpo => {
  const c = cuerpo(g, MAL, x), fin = SUELO - 20;
  if (k <= 0) return c;
  const x0 = c.h.x, y0 = c.h.y, v = (fin - y0) / (T_CAE * T_CAE), kk = Math.min(k, T_CAE), y = y0 + v * kk * kk;
  const bote = k > T_CAE ? Math.max(0, 13 * Math.sin(Math.min(1, (k - T_CAE) / 9) * Math.PI)) : 0;
  const a = k < 7 ? mix(c.a, AIRE, k / 7) : mix(AIRE, TUMBA, Math.min(1, (k - 7) / (T_CAE - 7)));
  return { h: { x: x0 - 2.6 * kk, y: y - bote + hundido(k - T_CAE) }, a, g, manoA: 0, manoB: 0, curva: 0, giro: 0, bal: 30 * Math.min(1, k / 8) };
};

/** Quien escala. `rojo` 0–1 = lo cargados que van los brazos. */
export const Escala: React.FC<{ c: Cuerpo; cara?: Cara; rojo?: number; o?: number; sudor?: number }> = ({ c, cara = "esfuerzo", rojo = 0, o = 1, sudor }) => (
  <Figura h={c.h} a={c.a} asp={EL} cara={cara} g={c.g} puntera={c.puntera} curva={c.curva} manoA={c.manoA} manoB={c.manoB} giro={c.giro} bal={c.bal} gatos="#1FB5C4" bolsa="#D85C8A" sudor={sudor ?? c01v((rojo - 0.55) * 3)} o={o}
    piel={[col(EL.piel!, "#E8442E", rojo * 0.9), col(EL.pielSombra!, "#A92A1B", rojo * 0.9)]} />
);
const c01v = (v: number) => Math.max(0, Math.min(1, v));
export const colEsf = (v: number) => (v > 0.74 ? "#F0523D" : v > 0.42 ? "#F2B632" : "#35B871");
/** Esfuerzo de brazos (barra SIN cifra: es orientativa, sube con la inclinación y baja con cada gesto). */
export const esfuerzo = (g: number, t: Tecnica) => { const k = Math.max(0, Math.min(1, g / 45)); return 0.16 + 0.8 * Math.pow(k, 0.85) - k * (0.17 * t.brazo + 0.14 * t.cadera + 0.13 * t.pies) - 0.03 * t.brazo; };
/** Tirón del tablero hacia el ángulo nuevo: rápido, se pasa un poco y se asienta. */
export const golpeG = (k: number) => { if (k <= 0) return 0; if (k >= 14) return 1; const t = k / 14; return 1 - Math.pow(1 - t, 3) * Math.cos(t * 7.5); };
