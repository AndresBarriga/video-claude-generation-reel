// E120 «Talón en el desplome» · común. Estructura del reel del talón de @betaclimblab (Andrés 21-dic), con nuestro dibujo:
// vista DE LADO de un desplome fuerte de rocódromo, un solo escalador grande, barra «PESO EN LAS MANOS» SIN cifras (las suyas no tienen fuente).
// Estado del cuerpo con `cuerpo(t)`: t 0 = colgado con los pies fuera · 1 = talón enganchado, cadera pegada · `suelta` 0–1 suelta la mano B.
import React from "react";
import { REPARTO, type Angulos, conMano, conManoB, crearVia, type Via } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";
export { EscenaCtx, type P, pop, sale, suave, c01, COL, T, Etiqueta } from "../LaPuerta/comun";

export type Pt = { x: number; y: number };
/** Canto del desplome: ~43° (cada 100 px que baja, 95 px hacia la derecha). Arriba queda más a la izquierda. */
export const W = (y: number) => 700 + (y - 1000) * 0.95;
export const VIA: Via = crearVia({ perfil: W, suelo: 4600, chapas: [], presas: [] }) // suelo muy abajo: las presas «de la vía» de Sala quedan fuera de plano;
/** Presas: manos (A delantera, B trasera), talón (a la altura de la cadera, sobre el canto), pies de antes de escaparse. */
export const MA: Pt = { x: W(745), y: 745 }, MB: Pt = { x: W(790), y: 790 };
export const TAL: Pt = { x: W(850) + 4, y: 850 };
export const PIE_VUELA: Pt = { x: W(960), y: 960 }; // donde estaban los pies antes de escaparse
export const PIE = PIE_VUELA;
/** Cadera: antes de escaparse (pies en la pared) · colgando bajo las manos · con el talón (arriba y pegada al canto). */
export const HPRE: Pt = { x: 545, y: 922 }, H0: Pt = { x: 425, y: 942 }, H1: Pt = { x: 515, y: 915 };
export const ASPECTO = REPARTO.tu;
export const PIES = "#D9472F";

const lp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lpt = (a: Pt, b: Pt, t: number): Pt => ({ x: lp(a.x, b.x, t), y: lp(a.y, b.y, t) });
const deg = (r: number) => (r * 180) / Math.PI;
/** IK de pierna (convención de Escalador: 0 = abajo, 90 = hacia la pared). `dobla` 1 = rodilla hacia arriba/fuera. */
export const ikPierna = (dx: number, dy: number, dobla: 1 | -1): [number, number] => {
  const L1 = 66, L2 = 64, d = Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy));
  const base = Math.atan2(dx, dy), al = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const a1 = base + dobla * al, kx = Math.sin(a1) * L1, ky = Math.cos(a1) * L1;
  return [deg(a1), deg(Math.atan2(dx - kx, dy - ky))];
};

/** Estado del cuerpo. t: 0 colgado · 1 talón. pieA 0–1: el pie delantero va del aire al talón. suelta 0–1. escapa: 0 pies en la pared → 1 colgando (con péndulo). */
export const cuerpo = (t: number, o: { pieA?: number; suelta?: number; escapa?: number } = {}) => {
  const { pieA = t, suelta = 0, escapa = 1 } = o;
  // péndulo al escaparse los pies: sale de HPRE, se pasa de largo hacia fuera y vuelve
  const e = c01v(escapa), osc = e >= 1 ? 0 : -0.22 * Math.sin(e * Math.PI) * (1 - e);
  const hc = escapa >= 1 ? H0 : lpt(HPRE, H0, Math.min(1, e * 1.25) + osc);
  const h = lpt(hc, H1, t);
  const torso = lp(-4, -32, t);
  let a: Angulos = { torso, cabeza: lp(-30, -40, t), brazoA: [160, 178], brazoB: [150, 170], piernaA: [0, 0], piernaB: [0, 0] };
  a = conMano(a, MA.x - h.x, MA.y - h.y, true);
  const mb = suelta > 0 ? lpt(MB, { x: h.x - 26, y: h.y - 30 }, suelta) : MB; // la mano B baja a la bolsa de magnesio
  a = conManoB(a, mb.x - h.x, mb.y - h.y, suelta < 0.5);
  const cuelgaA = { x: h.x + 26, y: h.y + 126 }, cuelgaB = { x: h.x - 4, y: h.y + 129 };
  const fA = lpt(lpt(PIE_VUELA, cuelgaA, e), TAL, pieA);
  a.piernaA = ikPierna(fA.x - h.x, fA.y - h.y, pieA > 0.5 ? 1 : -1);
  const fB = lpt(PIE_VUELA, lpt(cuelgaB, { x: h.x + 60, y: h.y + 112 }, t), e);
  a.piernaB = ikPierna(fB.x - h.x, fB.y - h.y, -1);
  return { h, a };
};
const c01v = (v: number) => Math.max(0, Math.min(1, v));

/** Quien escala, de lado, mirando a la pared. `rojo` 0–1 tiñe los antebrazos (bombeo). */
export const Tu: React.FC<{ h: Pt; a: Angulos; cara?: "normal" | "esfuerzo" | "miedo" | "contento" }> = ({ h, a, cara = "esfuerzo" }) => (
  <Escalador x={h.x} y={h.y} quien="joe" angulos={a} cara={cara as any} aspecto={ASPECTO} pies={PIES} mira={1} />
);

/** Presa de resina (vista de lado, pegada al canto). */
export const Presa: React.FC<{ p: Pt; r?: number; c?: string; brillo?: number }> = ({ p, r = 26, c = "#3FA76A", brillo = 0 }) => (
  <g transform={`rotate(-44 ${p.x} ${p.y})`}>
    {brillo > 0 && <ellipse cx={p.x + 8} cy={p.y} rx={r + 22} ry={r * 0.6 + 22} fill="#FFE27A" opacity={0.5 * brillo} />}
    <ellipse cx={p.x + 8} cy={p.y} rx={r} ry={r * 0.6} fill={c} stroke="#141B26" strokeWidth={4} />
    <ellipse cx={p.x + 4} cy={p.y - 5} rx={r * 0.55} ry={r * 0.18} fill="#fff" opacity={0.4} />
  </g>
);
export const PresasVia: React.FC<{ brilloTal?: number }> = ({ brilloTal = 0 }) => (
  <g>
    {[560, 650, 1060, 1160, 1270].map((y, i) => <Presa key={y} p={{ x: W(y) + 2, y }} r={22 + (i % 2) * 6} />)}
    <Presa p={MA} r={28} /><Presa p={MB} r={24} /><Presa p={TAL} r={30} brillo={brilloTal} /><Presa p={PIE} r={22} c="#E3A33B" />
  </g>
);
