// Analogía a pantalla completa: correa larga y floja → el perro ya está lejos y la correa sigue floja → tirón tarde y lejos.
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { clamp } from "./comun";

const T = "#050B14", GRIS = "#A7AFBA", GRIS_S = "#7E8794";
/** Galgo corriendo (de perfil, mira a +x). Origen = pecho a la altura del lomo; `t` = fase del galope. */
const Galgo: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const g = Math.sin(t), h = Math.cos(t);
  const pata = (px: number, py: number, a1: number, a2: number, col: string) => {
    const r = (d: number) => (d * Math.PI) / 180, k = { x: px + Math.sin(r(a1)) * 46, y: py + Math.cos(r(a1)) * 46 }, e = { x: k.x + Math.sin(r(a2)) * 44, y: k.y + Math.cos(r(a2)) * 44 };
    return <g><path d={`M${px} ${py} L${k.x} ${k.y} L${e.x} ${e.y}`} stroke={T} strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${px} ${py} L${k.x} ${k.y} L${e.x} ${e.y}`} stroke={col} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
  };
  return (
    <g transform={`translate(${x} ${y + Math.abs(g) * -10}) scale(${s})`}>
      {pata(-92, -24, 15 + 35 * g, -30 + 35 * g, GRIS_S)}{pata(40, -10, -5 - 40 * g, 10 - 40 * g, GRIS_S)}
      <path d="M-112 -38 Q-150 -30 -172 0" stroke={T} strokeWidth={12} fill="none" strokeLinecap="round" /><path d="M-112 -38 Q-150 -30 -172 0" stroke={GRIS} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M-114 -36 Q-124 -78 -62 -80 Q0 -76 42 -66 Q74 -58 82 -30 Q80 4 42 10 Q0 6 -42 -4 Q-84 -14 -114 -36 Z" fill={GRIS} stroke={T} strokeWidth={7} strokeLinejoin="round" />
      <path d="M40 -62 L92 -116 L122 -100 L76 -40 Z" fill={GRIS} stroke={T} strokeWidth={7} strokeLinejoin="round" />
      <path d="M90 -124 Q122 -136 160 -114 Q170 -104 158 -98 Q126 -96 100 -94 Z" fill={GRIS} stroke={T} strokeWidth={7} strokeLinejoin="round" />
      <path d="M100 -122 L82 -138 L108 -130 Z" fill={GRIS_S} stroke={T} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={126} cy={-112} r={4} fill={T} /><circle cx={162} cy={-104} r={5} fill={T} />
      <path d="M70 -86 L100 -104" stroke="#E5483B" strokeWidth={12} strokeLinecap="round" />
      {pata(-70, -22, 15 - 35 * h, -30 - 35 * h, GRIS)}{pata(58, -12, -5 + 40 * h, 10 + 40 * h, GRIS)}
    </g>
  );
};

export const PerroEscena: React.FC<{ k: number; d: number }> = ({ k, d }) => {
  const u = interpolate(k, [0, d * 0.62], [0, 1], clamp), tensa = u >= 0.93, j = tensa ? k - d * 0.62 * 0.93 : -1;
  // con el tirón el perro se para en seco (retrocede un poco y deja de correr)
  const uu = Math.min(u, 0.93), retro = j >= 0 ? 26 * Math.exp(-j / 6) : 0;
  const dogX = 430 + 470 * uu - retro, suelo = 1380, mano = { x: 236 + (j >= 0 ? 34 * (1 - Math.exp(-j / 5)) : 0), y: 1170 };
  const cuello = { x: dogX + 85, y: suelo - 150 }, dist = cuello.x - mano.x, largo = 690;
  const panza = Math.sqrt(Math.max(0, largo * largo - dist * dist)) * 0.5;
  const lean = j >= 0 ? 16 * Math.exp(-j / 8) : 0;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#BFE0F2, #E9F4FA)" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <rect y={suelo} width={1080} height={540} fill="#9CC27A" /><rect y={suelo} width={1080} height={18} fill="#7FA862" />
        {/* dueño: de pie, brazo estirado con la correa; con el tirón se le va el cuerpo hacia delante */}
        <g transform={`rotate(${lean} 190 ${suelo})`}>
          <path d={`M176 ${suelo} L170 1260 M204 ${suelo} L210 1260`} stroke="#3A3530" strokeWidth={26} strokeLinecap="round" />
          <rect x={150} y={1060} width={84} height={210} rx={30} fill="#3F7F86" stroke={T} strokeWidth={7} />
          <circle cx={192} cy={1010} r={46} fill="#C99068" stroke={T} strokeWidth={7} /><path d="M150 996 Q192 950 236 996 Z" fill="#B4553C" stroke={T} strokeWidth={6} />
          <path d={`M222 1100 L${mano.x} ${mano.y}`} stroke="#3F7F86" strokeWidth={26} strokeLinecap="round" />
          <circle cx={mano.x} cy={mano.y} r={16} fill="#C99068" stroke={T} strokeWidth={5} />
        </g>
        <path d={`M${mano.x} ${mano.y} Q${(mano.x + cuello.x) / 2} ${(mano.y + cuello.y) / 2 + (tensa ? 0 : panza)} ${cuello.x} ${cuello.y}`} stroke={T} strokeWidth={14} fill="none" />
        <path d={`M${mano.x} ${mano.y} Q${(mano.x + cuello.x) / 2} ${(mano.y + cuello.y) / 2 + (tensa ? 0 : panza)} ${cuello.x} ${cuello.y}`} stroke={tensa ? "#E5483B" : "#C46A2A"} strokeWidth={8} fill="none" />
        <g transform={`rotate(${j >= 0 ? -10 * Math.exp(-j / 7) : 0} ${dogX} ${suelo - 60})`}><Galgo x={dogX} y={suelo - 92} t={j >= 0 ? d * 0.62 * 0.93 * 0.9 : k * 0.9} s={1.05} /></g>
        {/* cota de distancia recorrida antes del tirón */}
        <path d={`M430 ${suelo + 90} H${dogX}`} stroke={T} strokeWidth={14} /><path d={`M430 ${suelo + 90} H${dogX}`} stroke="#fff" strokeWidth={6} />
      </svg>
      <div style={{ position: "absolute", top: 600, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 84, color: tensa ? "#E5483B" : "#050B14", WebkitTextStroke: "0px" }}>{tensa ? "¡TIRÓN!… pero lejos" : u > 0.35 ? "ya corre… y aún floja" : "correa larga"}</div>
    </AbsoluteFill>
  );
};
