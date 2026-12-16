// E77B · escenario propio: mediodía de verano (cielo azul limpio, sin sol bajo, lomas ocres con matorral)
// y caliza anaranjada con chorreras grises. Misma geometría que `Roca` del kit (perfil, suelo, cintas, magnesio).
import React from "react";
import { random } from "remotion";
import { PC, PERFILES, Expres, type Perfil } from "../../piezas/kit";

export const FondoMediodia: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const px = (cx - 600) * 0.22, py = (cy - 1300) * 0.16, s = 1 + (z - 1) * 0.25;
  return (
    <g>
      <defs><linearGradient id="gb-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2F7FD0" /><stop offset="0.7" stopColor="#8CC6F0" /><stop offset="1" stopColor="#D8EEFA" /></linearGradient></defs>
      <rect x={-200} y={-200} width={1480} height={2400} fill="url(#gb-cielo)" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        {[[80, 520, 1.2], [460, 760, 0.8], [200, 900, 0.6]].map(([x, y, k], i) => <path key={i} d={`M${x - 160 * k} ${y} q${80 * k} -14 ${160 * k} -4 t${180 * k} 2`} stroke="#FFFFFF" strokeWidth={14 * k} strokeLinecap="round" fill="none" opacity={0.7} />)}
        <path d="M-200 1180 Q0 1120 160 1160 T480 1130 T760 1170 L760 2200 L-200 2200 Z" fill="#C9A46A" />
        <path d="M-200 1290 Q200 1240 420 1300 T760 1280 L760 2200 L-200 2200 Z" fill="#B38A52" />
        {Array.from({ length: 34 }).map((_, i) => { const x = -180 + random(`mx${i}`) * 900, y = 1330 + random(`my${i}`) * 460, r = 16 + random(`mr${i}`) * 22; return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill={i % 3 ? "#6E7D3C" : "#8A9A4C"} />; })}
      </g>
    </g>
  );
};

export const RocaO: React.FC<{ xF?: Perfil; suelo?: number; cintas?: number[]; magnesio?: number[]; cinta: string }> = ({ xF = PERFILES.vertical, suelo = 2650, cintas = [], magnesio = [], cinta }) => {
  const ys = Array.from({ length: 60 }, (_, i) => -300 + i * 52), cara = ys.map((y) => `${xF(y)} ${y}`).join(" L");
  return (
    <g>
      <defs><linearGradient id="gb-roca" x1="0" y1="0" x2="1" y2="0.1"><stop offset="0" stopColor="#F6C99A" /><stop offset="0.2" stopColor="#E3A06A" /><stop offset="0.7" stopColor="#C97F4C" /><stop offset="1" stopColor="#A9663C" /></linearGradient></defs>
      <path d={`M${cara} L1600 ${suelo + 400} L1600 -300 Z`} fill="url(#gb-roca)" />
      {Array.from({ length: 9 }).map((_, i) => { const x0 = xF(0) + 90 + i * 110 + random(`ox${i}`) * 50, l = 900 + random(`ol${i}`) * 1300, y0 = -300 + random(`oy${i}`) * 500; return <path key={i} d={`M${x0} ${y0} q${-20 + random(`oq${i}`) * 40} ${l / 2} ${10} ${l}`} stroke={i % 2 ? "#6F7378" : "#4B4F55"} strokeWidth={30 + random(`ow${i}`) * 40} fill="none" opacity={0.28} strokeLinecap="round" />; })}
      {Array.from({ length: 30 }).map((_, i) => { const y = random(`oay${i}`) * 2700, x = xF(y) + 70 + random(`oax${i}`) * 740, r = 8 + random(`oar${i}`) * 14; return <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.5} fill="#6A3E22" opacity={0.75} /><path d={`M${x - r * 0.8} ${y + 4} Q${x} ${y + r * 0.6} ${x + r * 0.8} ${y + 4}`} stroke="#FFE7CC" strokeWidth={3} fill="none" opacity={0.6} /></g>; })}
      <path d={`M${cara}`} stroke="#FFE2C0" strokeWidth={12} fill="none" opacity={0.7} />
      <path d={`M${cara}`} stroke={PC.tinta} strokeWidth={4} fill="none" opacity={0.55} />
      {magnesio.map((y, i) => <g key={i}><ellipse cx={xF(y) + 12} cy={y} rx={22} ry={9} fill="#8A5634" /><ellipse cx={xF(y) + 12} cy={y - 4} rx={18} ry={6} fill="#fff" opacity={0.8} /></g>)}
      <path d={`M-400 ${suelo + 14} Q300 ${suelo - 12} 900 ${suelo} L1600 ${suelo} L1600 3200 L-400 3200 Z`} fill="#A07A4E" />
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={-350 + i * 140 + random(`os${i}`) * 60} cy={suelo + 20 + random(`osy${i}`) * 30} rx={30} ry={16} fill="#7E8B45" />)}
      {[[-120, 46, 70], [300, 36, 52], [980, 24, 100]].map(([x, dy, r], i) => <ellipse key={i} cx={x} cy={suelo + dy} rx={r} ry={r * 0.42} fill="#D2B48C" stroke="#7A5A3A" strokeWidth={5} />)}
      {cintas.map((y, i) => <Expres key={i} x={xF(y)} y={y} color={cinta} />)}
    </g>
  );
};
