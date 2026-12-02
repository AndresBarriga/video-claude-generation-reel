// E91 Kalymnos: piezas propias sobre el kit de Reuniones (roca clara, trazo T).
import React from "react";
import { T, ACERO, ACERO_S, ROJO, F, pop, c01 } from "../Reuniones/comun";
export * from "../Reuniones/comun";

/** Perno de expansión en corte (ESQUEMA): roca, taladro, varilla, cuña y placa. `g` 0–1 = grieta que crece por dentro. */
export const PernoCorte: React.FC<{ x: number; y: number; s?: number; g?: number; dx?: number }> = ({ x, y, s = 1, g = 0, dx = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-250} width={560} height={500} rx={24} fill="#D8CFB8" stroke={T} strokeWidth={10} />
    <rect x={-60} y={-34} width={470} height={68} rx={8} fill="#B8AE96" />
    <g transform={`translate(${dx} 0)`}>
      <rect x={-20} y={-20} width={380} height={40} rx={8} fill={ACERO} stroke={T} strokeWidth={8} />
      <path d="M330 -30 L400 -16 L400 16 L330 30 Z" fill={ACERO_S} stroke={T} strokeWidth={8} />
      <rect x={-70} y={-110} width={44} height={220} rx={12} fill={ACERO} stroke={T} strokeWidth={8} />
      {g > 0 && <path d="M60 -20 L46 -8 L68 2 L50 12 L62 20" stroke={ROJO} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${c01(g)} 1.01`} />}
    </g>
  </g>
);

/** Caja de texto con borde para listas y datos. */
export const Caja: React.FC<{ x: number; y: number; w: number; h: number; k: number; fill?: string; children: React.ReactNode }> = ({ x, y, w, h, k, fill = "#fff", children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${pop(k)})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={36} fill={fill} stroke={T} strokeWidth={9} />
    {children}
  </g>
);
export const Txt: React.FC<{ y: number; t: string; s?: number; fill?: string }> = ({ y, t, s = 58, fill = T }) => (
  <text y={y} fontFamily={F} fontWeight={900} fontSize={s} fill={fill} textAnchor="middle">{t}</text>
);
