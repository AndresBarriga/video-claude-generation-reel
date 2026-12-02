// E93 «¿Qué reunión tengo arriba?» (abierta / cerrada / estado). Planos cerrados sobre roca clara, trazo grueso T.
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { COL, F, pop, cl, c01, Grande, IRENE, Pill, type P } from "../Nudo/comun";
export { Paso, Chip } from "../Nudo/comun";
export { COL, F, pop, cl, c01, Grande, IRENE, Pill, type P };

export const T = "#050B14", ROJO = "#E5483B", VERDE = "#2FB36B", ACERO = "#C9D1D8", ACERO_S = "#8A96A3", OXIDO = "#B5651D", CUERDA = "#E2561A", CUERDA_C = "#FF9A4A";

/** Fondo de roca clara con manchas; sin degradados oscuros (anti-skip). */
export const Roca: React.FC<{ children?: React.ReactNode; tono?: string }> = ({ children, tono = "#E9E2D0" }) => (
  <AbsoluteFill style={{ background: tono }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={(i * 197) % 1080} cy={(i * 331) % 1920} rx={150 + (i % 4) * 40} ry={90 + (i % 3) * 30} fill="#D8CFB8" opacity={0.55} />)}
      {children}
    </svg>
  </AbsoluteFill>
);

/** Anilla de reunión (círculo de acero). (x,y) centro; `surco` 0–1 = desgaste. */
export const Anilla: React.FC<{ x: number; y: number; r?: number; surco?: number }> = ({ x, y, r = 150, surco = 0 }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="none" stroke={T} strokeWidth={70} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={ACERO} strokeWidth={52} />
    <circle cx={x} cy={y} r={r - 16} fill="none" stroke="#fff" strokeWidth={8} opacity={0.6} />
    {surco > 0 && <path d={`M${x - r * 0.55} ${y + r * 0.78} Q${x} ${y + r + 4} ${x + r * 0.55} ${y + r * 0.78}`} stroke={T} strokeWidth={10 + 16 * surco} fill="none" strokeLinecap="round" />}
  </g>
);

/** Cuerno de bajada (reunión abierta): anilla de anclaje arriba y gancho curvo con la punta SIN cerrar. (x,y) = anclaje. */
export const Cuerno: React.FC<{ x: number; y: number; s?: number; espejo?: boolean }> = ({ x, y, s = 1, espejo }) => {
  const forma = "M0 40 L0 190 Q0 290 -85 290 Q-150 290 -150 225";
  return (
    <g transform={`translate(${x} ${y}) scale(${espejo ? -s : s} ${s})`}>
      <circle cx={0} cy={0} r={34} fill="none" stroke={T} strokeWidth={30} />
      <circle cx={0} cy={0} r={34} fill="none" stroke={ACERO} strokeWidth={16} />
      <path d={forma} stroke={T} strokeWidth={58} fill="none" strokeLinecap="round" />
      <path d={forma} stroke={ACERO} strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d="M-6 90 L-6 200" stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" />
    </g>
  );
};
export const GanchoAbierto = Cuerno;

/** Cuerda como trazo grueso naranja. */
export const Hilo: React.FC<{ d: string; w?: number }> = ({ d, w = 44 }) => (
  <g><path d={d} stroke="#C2441A" strokeWidth={w + 12} fill="none" strokeLinecap="round" /><path d={d} stroke={CUERDA_C} strokeWidth={w} fill="none" strokeLinecap="round" /></g>
);

export const Tick: React.FC<{ x: number; y: number; ok: boolean; k: number; s?: number }> = ({ x, y, ok, k, s = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${pop(k) * s})`}>
    <circle r={64} fill={ok ? VERDE : ROJO} stroke={T} strokeWidth={8} />
    <path d={ok ? "M-30 4 L-8 28 L32 -22" : "M-26 -26 L26 26 M26 -26 L-26 26"} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
export const mezcla = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], cl);
