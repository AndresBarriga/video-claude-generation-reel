// E120 · lupa sobre el talón: el MISMO desplome (caliza, canto a 43°, cielo detrás) dibujado de cerca, con la presa y el pie de gato.
// Coordenadas locales de 0 a 2R. La pantorrilla entra por la izquierda (va a la cadera), el talón se apoya ENCIMA de la presa y la punta mira arriba.
import React from "react";
import { AbsoluteFill } from "remotion";
import { PIES, ASPECTO, sale, type Pt } from "./comun";

export type EstadoPie = { gira?: number; lado?: number; goma?: number; cae?: number; tobillo?: number; anillo?: { c: string; o: number } };
const S = 470; // lado del dibujo (se escala al radio real)
const TALON: Pt = { x: 262, y: 236 }; // punto de apoyo del talón sobre la presa

const Dibujo: React.FC<EstadoPie> = ({ gira = 0, lado = 0, goma = 0, cae = 0, tobillo = 0, anillo }) => {
  // el pie: rotación base (punta hacia arriba e izquierda) + gira (+ = baja la punta hacia la pared)
  const th = -100 + gira - 28 * cae, dx = -60 * cae + 34 * tobillo, dy = 110 * cae - 40 * tobillo;
  const hx = TALON.x + dx, hy = TALON.y + dy;
  return (
    <svg width={S} height={S} viewBox={`0 0 ${S} ${S}`}>
      <defs><linearGradient id="lu-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7DB9E0" /><stop offset="1" stopColor="#CFE8F2" /></linearGradient>
        <linearGradient id="lu-roca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E3D3B6" /><stop offset="1" stopColor="#BFAB8C" /></linearGradient></defs>
      <rect width={S} height={S} fill="url(#lu-cielo)" />
      <path d="M90 -20 L560 470 L560 -20 Z" fill="url(#lu-roca)" />
      <path d="M300 60 q60 30 160 10 M360 180 q50 20 140 -6" stroke="#A8957A" strokeWidth={6} fill="none" opacity={0.6} />
      <ellipse cx={420} cy={110} rx={16} ry={10} fill="#8E7E66" /><ellipse cx={380} cy={300} rx={12} ry={8} fill="#8E7E66" />
      <path d="M90 -20 L560 470" stroke="#FFF8E6" strokeWidth={10} opacity={0.8} />
      {/* la presa: canto de caliza que sale del desplome, con magnesio arriba */}
      <g transform="translate(290 300) scale(1.55) translate(-290 -300)">
        <path d="M238 244 Q214 262 226 300 Q246 340 300 338 Q336 334 352 314 L300 262 Z" fill="#A89272" stroke="#4A3D2E" strokeWidth={5} strokeLinejoin="round" />
        <path d="M232 262 Q262 248 300 262" stroke="#fff" strokeWidth={8} fill="none" opacity={0.8} strokeLinecap="round" />
      </g>
      {/* pantorrilla que va a la cadera (fuera de la lupa, a la izquierda) */}
      <path d={`M-60 ${300 + dy * 0.6} L${hx - 26} ${hy - 30}`} stroke="#141B26" strokeWidth={104} strokeLinecap="round" />
      <path d={`M-60 ${300 + dy * 0.6} L${hx - 26} ${hy - 30}`} stroke={ASPECTO.pantalon ?? "#2B2F3A"} strokeWidth={90} strokeLinecap="round" />
      {/* pie de gato: origen en el talón, eje x hacia la punta, la suela en +y (mira a la pared) */}
      <g transform={`translate(${hx} ${hy}) rotate(${th}) scale(0.9 ${1.3 * (1 - 0.18 * lado)})`}>
        {goma > 0 && <circle cx={-8} cy={14} r={46 + 16 * goma} fill="#FFE27A" opacity={0.6 * goma} />}
        <path d="M-18 -64 Q-44 -20 -26 22 Q-12 40 20 40 L172 40 Q214 38 212 12 Q208 -8 176 -16 L60 -46 Q20 -70 -18 -64 Z" fill={PIES} stroke="#141B26" strokeWidth={7} strokeLinejoin="round" />
        {/* goma del talón (copa) y suela; con `lado` asoma la banda del canto */}
        <path d="M-30 -34 Q-46 4 -24 28 Q-8 40 30 40 L30 26 Q-6 24 -14 0 Q-20 -22 -10 -44 Z" fill="#1E222B" />
        <path d="M20 40 L172 40 Q214 38 212 12" stroke="#1E222B" strokeWidth={12 + 16 * lado} fill="none" strokeLinecap="round" />
        <path d="M54 -44 L76 -2 M88 -36 L108 2 M122 -26 L138 6" stroke="#F4F1EA" strokeWidth={9} opacity={0.85} strokeLinecap="round" /><path d="M54 -44 L76 -2 M88 -36 L108 2 M122 -26 L138 6" stroke="#141B26" strokeWidth={3} opacity={0.5} strokeLinecap="round" />
        <path d="M-8 -58 Q30 -70 62 -44" stroke="#F4F1EA" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
      </g>
      {anillo && anillo.o > 0 && <circle cx={hx + 8 + (tobillo > 0.5 ? -30 : 0)} cy={hy + 22 + (tobillo > 0.5 ? -40 : 0)} r={48} fill="none" stroke={anillo.c} strokeWidth={9} opacity={anillo.o} />}
    </svg>
  );
};

/** Lupa en pantalla: círculo en (sx, sy) de radio R, con una línea al punto real (px, py) del plano general. */
export const Lupa: React.FC<EstadoPie & { sx: number; sy: number; R: number; px: number; py: number; k: number }> = ({ sx, sy, R, px, py, k, ...est }) => {
  const e = sale(k / 10);
  if (e <= 0) return null;
  const r = R * e;
  return <AbsoluteFill>
    <svg width={1080} height={1920} style={{ position: "absolute" }}>
      <circle cx={px} cy={py} r={30} fill="none" stroke="#fff" strokeWidth={6} />
      <path d={`M${px} ${py + 30} L${sx} ${sy - r}`} stroke="#fff" strokeWidth={6} opacity={0.85} />
    </svg>
    <div style={{ position: "absolute", left: sx - r, top: sy - r, width: 2 * r, height: 2 * r, borderRadius: "50%", overflow: "hidden", border: "12px solid #fff", boxShadow: "0 0 0 8px #141B26, 0 18px 40px rgba(0,0,0,0.45)" }}>
      <div style={{ position: "absolute", left: -12, top: -12, transform: `scale(${(2 * r) / S})`, transformOrigin: "0 0" }}><Dibujo {...est} /></div>
    </div>
  </AbsoluteFill>;
};
