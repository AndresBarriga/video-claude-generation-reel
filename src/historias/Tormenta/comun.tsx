// E114 «Truena y te metes debajo del techo». Vista lateral fija en pantalla: pared con un techo de roca, tormenta encima.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import type { Angulos } from "../../piezas/kit";
export { C, Etiqueta, clamp, golpe, type P, Chip, mix, POSE, type Angulos, FondoInfo, INFO } from "../../piezas/kit";

export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const tramo = (f: number, a: number, b: number) => cl01((f - a) / Math.max(1, b - a));
export const sv = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };

export const SUELO = 1450;
/** Labio del techo y pared: la pared sube a la derecha; el techo sale hacia la izquierda. */
export const LABIO = { x: 250, y: 960 }, BASE_PARED = 720;
export const ROCA = `M${BASE_PARED} ${SUELO} L${BASE_PARED - 30} 1100 L${BASE_PARED - 60} 1030 L460 1000 L${LABIO.x} ${LABIO.y} L240 900 L420 850 L640 800 L760 600 L820 300 L1200 260 L1200 ${SUELO} Z`;
export const CIMA = { x: 830, y: 300 };

const ESC = { chaqueta: "#E5A524", chaquetaSombra: "#B47E12", pantalon: "#2B3442", casco: "#E5484D", arnes: true } as const;
const COMP = { chaqueta: "#3F8F86", chaquetaSombra: "#2A625C", pantalon: "#3A3530", casco: "#F2F2F2", arnes: true } as const;

/** Cielo, lluvia y destellos. flash: 0–1. */
export const Cielo: React.FC<{ flash?: number }> = ({ flash = 0 }) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><linearGradient id="tm-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141B2A" /><stop offset="1" stopColor="#2E3A4E" /></linearGradient></defs>
      <rect width={1080} height={1920} fill="url(#tm-cielo)" />
      {[[160, 220, 260], [520, 160, 300], [880, 240, 240], [340, 360, 220]].map(([x, y, r], i) => <ellipse key={i} cx={x + Math.sin(f / 40 + i) * 12} cy={y} rx={r} ry={r * 0.42} fill="#3A465C" opacity={0.85} />)}
      <path d={`M-100 ${SUELO - 40} Q200 ${SUELO - 120} 420 ${SUELO - 60}`} fill="none" />
      <rect y={SUELO} width={1080} height={470} fill="#3C3A2E" />
      <path d={`M0 ${SUELO} H1080`} stroke="#59553F" strokeWidth={10} />
      {Array.from({ length: 70 }, (_, i) => { const x = (i * 157 + f * 9) % 1180 - 50, y = (i * 263 + f * 38) % 1900; return <path key={i} d={`M${x} ${y} l-10 46`} stroke="#9FB3CC" strokeWidth={3} opacity={0.45} />; })}
      <rect width={1080} height={1920} fill="#EAF2FF" opacity={0.75 * flash} />
    </g>
  );
};
export const Roca: React.FC<{ rojo?: number; tachado?: number }> = ({ rojo = 0, tachado = 0 }) => (
  <g>
    <path d={ROCA} fill="#7D6E5C" />
    <path d={`M${LABIO.x} ${LABIO.y} L460 1000 L${BASE_PARED - 60} 1030 L${BASE_PARED - 30} 1100 L${BASE_PARED} ${SUELO}`} stroke="#4E4336" strokeWidth={14} fill="none" /><path d={`M${LABIO.x} ${LABIO.y} L460 1000 L${BASE_PARED - 60} 1030 L${BASE_PARED - 30} 1100 L${BASE_PARED} ${SUELO} L${LABIO.x} ${SUELO} Z`} fill="#000" opacity={0.18} />
    {[[860, 500], [930, 820], [800, 1000], [1000, 1150], [900, 1320]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q40 -20 80 10`} stroke="#5E5244" strokeWidth={8} fill="none" />)}
    {rojo > 0 && <path d={`M${LABIO.x - 10} ${LABIO.y - 10} L${BASE_PARED - 50} 1010 L${BASE_PARED + 10} ${SUELO} L${LABIO.x - 10} ${SUELO} Z`} fill="#E5484D" opacity={0.35 * rojo} stroke="#E5484D" strokeWidth={10} strokeOpacity={rojo} />}
    {tachado > 0 && <g opacity={tachado}><path d={`M${LABIO.x + 40} 1040 L${BASE_PARED - 40} ${SUELO - 30} M${BASE_PARED - 40} 1040 L${LABIO.x + 40} ${SUELO - 30}`} stroke="#E5484D" strokeWidth={26} strokeLinecap="round" /></g>}
  </g>
);
/** Rayo en zigzag de (x0,y0) a (x1,y1); k = cuánto se ha dibujado. */
export const Rayo: React.FC<{ x0: number; y0: number; x1: number; y1: number; k?: number; w?: number; seed?: number }> = ({ x0, y0, x1, y1, k = 1, w = 14, seed = 1 }) => {
  const n = 9, pts = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; const j = i === 0 || i === n ? 0 : Math.sin(i * 12.9898 * seed) * 60; return [x0 + (x1 - x0) * t + j, y0 + (y1 - y0) * t]; });
  const m = Math.max(1, Math.ceil(n * cl01(k))), d = pts.slice(0, m + 1).map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
  return <g><path d={d} stroke="#FFE27A" strokeWidth={w * 2.4} opacity={0.35} fill="none" strokeLinejoin="round" /><path d={d} stroke="#FFFBE6" strokeWidth={w} fill="none" strokeLinejoin="round" /></g>;
};
/** Corriente por la cara de la roca: de la cima al labio del techo. */
export const CAMINO: [number, number][] = [[CIMA.x, CIMA.y], [790, 450], [760, 600], [640, 800], [420, 850], [240, 900], [LABIO.x, LABIO.y]];
export const Corriente: React.FC<{ k: number }> = ({ k }) => {
  const f = useCurrentFrame(), m = CAMINO.length - 1, u = cl01(k) * m, i = Math.floor(u), r = u - i;
  const pts = CAMINO.slice(0, i + 1).concat(i < m ? [[CAMINO[i][0] + (CAMINO[i + 1][0] - CAMINO[i][0]) * r, CAMINO[i][1] + (CAMINO[i + 1][1] - CAMINO[i][1]) * r]] : []);
  const d = pts.map((p, j) => `${j ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
  return <g><path d={d} stroke="#FFD34D" strokeWidth={30} opacity={0.3 + 0.1 * Math.sin(f)} fill="none" strokeLinejoin="round" /><path d={d} stroke="#FFF3B0" strokeWidth={10} strokeDasharray="30 16" strokeDashoffset={-f * 8} fill="none" strokeLinejoin="round" /></g>;
};

/* Personas */
const PIE: Angulos = { torso: 4, cabeza: 0, brazoA: [20, 30], brazoB: [-10, 0], piernaA: [2, 0], piernaB: [-4, -4] };
const CUCL: Angulos = { torso: 30, cabeza: -10, brazoA: [70, 100], brazoB: [60, 90], piernaA: [100, -20], piernaB: [92, -28] };
export const correr = (f: number): Angulos => { const s = Math.sin(f / 2.6); return { torso: 18, cabeza: -6, brazoA: [50 * s, 60 * s + 40], brazoB: [-50 * s, -60 * s + 40], piernaA: [40 * s, 40 * s - 30], piernaB: [-40 * s, -40 * s - 30] }; };
export const Escalador1: React.FC<{ x: number; y?: number; a?: Angulos; cara?: "normal" | "miedo" | "esfuerzo" | "dolor"; mira?: 1 | -1; s?: number; agachado?: number }> = ({ x, y, a, cara = "normal", mira = 1, s = 1.7, agachado = 0 }) => {
  const ang = a ?? (agachado > 0 ? CUCL : PIE), yy = y ?? SUELO - (agachado > 0 ? 52 : 128) * s;
  return <Escalador x={x} y={yy} quien="joe" angulos={ang} aspecto={ESC as never} s={s} cara={cara} mira={mira} />;
};
export const Companero: React.FC<{ x: number; a?: Angulos; agachado?: number; s?: number }> = ({ x, a, agachado = 0, s = 1.6 }) => (
  <Escalador x={x} y={SUELO - (agachado > 0 ? 52 : 128) * s} quien="joe" angulos={a ?? (agachado > 0 ? CUCL : PIE)} aspecto={COMP as never} s={s} cara="miedo" />
);
export const Pantalla: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{children}</svg>;
export const destello = (f: number, a: number) => (f >= a && f < a + 8 ? (f - a < 2 ? 1 : 1 - (f - a) / 8) : 0);
