// Copia de Sala (kit) sin la columna de presas de la vía propia: en E103 solo se dibujan las presas que se tocan.
import React from "react";
import { random } from "remotion";
import { PC } from "../../piezas/kit/base";
import { Expres } from "../../piezas/kit/Cuerda";
import type { Perfil } from "../../piezas/kit/via";
const COL = ["#E0B63C", "#D4533F", "#4FA06F", "#4F7FD0", "#B06FC4", "#E8E3D6"];
export const SalaLimpia: React.FC<{ xF: Perfil; suelo: number; cintas?: number[] }> = ({ xF, suelo, cintas = [] }) => {
  const ys = Array.from({ length: 60 }, (_, i) => -300 + i * 52), cara = ys.map((y) => `${xF(y)} ${y}`).join(" L");
  return (
    <g>
      <defs><linearGradient id="kit-panel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D8D2C4" /><stop offset="0.25" stopColor="#BDB7AA" /><stop offset="1" stopColor="#8E897F" /></linearGradient></defs>
      <path d={`M${cara} L1600 ${suelo + 400} L1600 -300 Z`} fill="url(#kit-panel)" />
      {/* juntas de panel y tuercas */}
      {Array.from({ length: 13 }).map((_, i) => { const y = -200 + i * 244; return <path key={i} d={`M${xF(y)} ${y} H1600`} stroke="#7F7A70" strokeWidth={5} opacity={0.7} />; })}
      {[260, 520, 780].map((dx) => <path key={dx} d={`M${ys.map((y) => `${xF(y) + dx} ${y}`).join(" L")}`} stroke="#7F7A70" strokeWidth={5} fill="none" opacity={0.6} />)}
      {Array.from({ length: 150 }).map((_, i) => { const y = -100 + Math.floor(i / 5) * 98, x = xF(y) + 48 + (i % 5) * 122 + (Math.floor(i / 5) % 2) * 61; return <circle key={i} cx={x} cy={y} r={4} fill="#6F6A61" opacity={0.6} />; })}
      {/* presas de otras vías (apagadas) y la vía propia (color vivo, junto al canto) */}
      {Array.from({ length: 46 }).map((_, i) => { const y = random(`hy${i}`) * 2600, x = xF(y) + 150 + random(`hx${i}`) * 700, r = 16 + random(`hr${i}`) * 26, c = COL[i % 6]; return <g key={i} transform={`rotate(${random(`ht${i}`) * 180} ${x} ${y})`} opacity={0.7}><ellipse cx={x} cy={y} rx={r} ry={r * 0.62} fill={c} stroke={PC.tinta} strokeWidth={4} /><circle cx={x} cy={y} r={4} fill={PC.tinta} opacity={0.6} /></g>; })}
      <path d={`M${cara}`} stroke="#F2EEE4" strokeWidth={10} fill="none" opacity={0.6} />
      <path d={`M${cara}`} stroke={PC.tinta} strokeWidth={4} fill="none" opacity={0.6} />
      {/* suelo: colchoneta */}
      <path d={`M-400 ${suelo} H1600 V3200 H-400 Z`} fill="#232836" />
      <path d={`M-400 ${suelo} H1600`} stroke="#3B4256" strokeWidth={10} />
      <path d={`M-400 ${suelo + 70} H1600`} stroke="#1A1E29" strokeWidth={8} />
      {cintas.map((y, i) => <Expres key={i} x={xF(y)} y={y} color="#22262C" />)}
    </g>
  );

};
