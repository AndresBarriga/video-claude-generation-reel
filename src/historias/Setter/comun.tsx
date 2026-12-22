// E125 «El route setter»: primeros planos de la pared (presa, mano del escalador, guante y llave de quien monta).
import React from "react";
import { useCurrentFrame } from "remotion";
export { EscenaCtx, type P, pop, sale, suave, c01, Pildora } from "../Semana/comun";
import { c01, suave } from "../Semana/comun";

export const PIEL = "#E2A57E", PIELS = "#C4845C", TINTA = "#141B26", GUANTE = "#5B6472", GUANTES = "#3F4652";
export const lp = (a: number, b: number, t: number) => a + (b - a) * c01(t);

/** Pared de contrachapado de cerca: tuercas en rejilla, juntas de panel, algo de magnesio viejo. */
export const Pared: React.FC<{ dx?: number }> = ({ dx = 0 }) => (
  <g>
    <rect width={1080} height={1920} fill="#E8DCC4" />
    {Array.from({ length: 9 }, (_, i) => <rect key={"v" + i} x={((i * 260 + dx) % 2340) - 260} y={0} width={4} height={1920} fill="#D2C3A6" />)}
    {[640, 1280].map((y) => <rect key={y} x={0} y={y} width={1080} height={4} fill="#D2C3A6" />)}
    {Array.from({ length: 13 * 17 }, (_, i) => { const c = i % 13, r = Math.floor(i / 13); return <circle key={i} cx={((c * 90 + 30 + dx) % 1170) - 45} cy={60 + r * 110} r={7} fill="#9A8A6E" />; })}
  </g>
);
/** Mano del escalador (de frente, dedos hacia arriba). `cierra` 0–1 dobla los dedos; `s` escala. */
export const Mano: React.FC<{ x: number; y: number; rot?: number; cierra?: number; s?: number; corta?: number }> = ({ x, y, rot = 0, cierra = 0, s = 1, corta = 0 }) => {
  const largo = 120 * (1 - 0.45 * cierra) * (1 - corta);
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={0} width={140} height={300} rx={50} fill={PIELS} />
    <rect x={-82} y={-10} width={164} height={170} rx={60} fill={PIEL} stroke={TINTA} strokeWidth={6} />
    {[-54, -18, 18, 54].map((fx, i) => <rect key={i} x={fx - 16} y={-largo + 10 + (i === 0 || i === 3 ? 18 : 0)} width={32} height={largo} rx={16} fill={PIEL} stroke={TINTA} strokeWidth={6} />)}
    <rect x={-112} y={30} width={40} height={90} rx={20} fill={PIEL} stroke={TINTA} strokeWidth={6} transform="rotate(-28 -92 75)" />
  </g>;
};
/** Guante de quien monta con la llave allen. `gira` en grados (la llave hace «clic»). Entra desde la derecha. */
export const Guante: React.FC<{ x: number; y: number; gira?: number; s?: number }> = ({ x, y, gira = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={40} y={-60} width={420} height={130} rx={60} fill={GUANTES} />
    <rect x={-20} y={-80} width={170} height={170} rx={60} fill={GUANTE} stroke={TINTA} strokeWidth={6} />
    <g transform={`rotate(${gira} 0 0)`}>
      <rect x={-150} y={-12} width={170} height={24} rx={8} fill="#1E2229" />
      <rect x={-150} y={-12} width={24} height={110} rx={8} fill="#1E2229" />
    </g>
    {[-50, -16, 18].map((yy, i) => <rect key={i} x={-58} y={yy - 20} width={70} height={34} rx={17} fill={GUANTE} stroke={TINTA} strokeWidth={5} />)}
  </g>
);
/** «CLIC» que salta cuando gira la llave. */
export const Clic: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => {
  if (k < 0 || k > 14) return null; const e = Math.sin((k / 14) * Math.PI);
  return <text x={x} y={y - k * 3} textAnchor="middle" fontFamily="Figtree" fontWeight={900} fontSize={64 * (0.6 + e * 0.5)} fill={TINTA} opacity={e}>CLIC</text>;
};
/** Regleta (canto de madera/resina). */
export const Regleta: React.FC<{ x: number; y: number; w?: number; c?: string }> = ({ x, y, w = 380, c = "#E0703C" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-50} width={w} height={100} rx={26} fill={c} stroke={TINTA} strokeWidth={7} />
    <rect x={-w / 2 + 14} y={-46} width={w - 28} height={26} rx={12} fill="#fff" opacity={0.35} />
    <circle cx={0} cy={18} r={12} fill={TINTA} opacity={0.8} />
  </g>
);
/** Bloque (volumen) atornillado encima de la regleta: deja una ranura de `ranura` px. */
export const Bloque: React.FC<{ x: number; y: number; w?: number; o?: number; dy?: number }> = ({ x, y, w = 460, o = 1, dy = 0 }) => (
  <g transform={`translate(${x} ${y + dy})`} opacity={o}>
    <path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2 - 60} -260 L${-w / 2 + 60} -260 Z`} fill="#7F8CA3" stroke={TINTA} strokeWidth={7} />
    <path d={`M${-w / 2 + 60} -260 L${w / 2 - 60} -260 L${w / 2 - 110} -300 L${-w / 2 + 110} -300 Z`} fill="#A2AEC2" stroke={TINTA} strokeWidth={7} />
    <circle cx={0} cy={-130} r={14} fill={TINTA} />
  </g>
);
/** Cazo: presa gorda con labio; `rot` 0 = labio arriba (buena), 180 = invertida. */
export const Cazo: React.FC<{ x: number; y: number; rot?: number; c?: string }> = ({ x, y, rot = 0, c = "#3FA76A" }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path d="M-200 -40 Q-210 120 0 130 Q210 120 200 -40 Q120 30 0 30 Q-120 30 -200 -40 Z" fill={c} stroke={TINTA} strokeWidth={8} />
    <path d="M-200 -40 Q-120 30 0 30 Q120 30 200 -40 Q100 -10 0 -10 Q-100 -10 -200 -40 Z" fill="#245F3D" />
    <ellipse cx={-90} cy={70} rx={40} ry={16} fill="#fff" opacity={0.3} />
    <circle cx={0} cy={80} r={13} fill={TINTA} />
  </g>
);
/** Flecha gruesa (dirección de tracción). */
export const Flecha: React.FC<{ x: number; y: number; ang: number; l?: number; c?: string; o?: number }> = ({ x, y, ang, l = 180, c = "#F2C230", o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang})`} opacity={o}>
    <rect x={0} y={-18} width={l - 50} height={36} rx={12} fill={c} stroke={TINTA} strokeWidth={6} />
    <path d={`M${l - 70} -50 L${l} 0 L${l - 70} 50 Z`} fill={c} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
  </g>
);
export const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg>;
/** Temblor de cámara pequeño. */
export const useTiembla = (k: number) => { const f = useCurrentFrame(); return k > 0 ? Math.sin(f * 2.3) * 6 * k : 0; };
export { suave as ease };
