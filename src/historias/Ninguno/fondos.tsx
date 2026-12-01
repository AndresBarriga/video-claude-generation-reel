// E89 · fondos propios para que cada caso sea un SITIO distinto (no solo un filtro): atardecer (Pilot Mountain) y bosque de
// otoño por la mañana (Vermont). Coordenadas de pantalla con paralaje suave según la cámara.
import React from "react";

const par = (cx: number, cy: number, z: number) => ({ px: (cx - 600) * 0.25, py: (cy - 1300) * 0.18, s: 1 + (z - 1) * 0.25 });

export const FondoAtardecer: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const { px, py, s } = par(cx, cy, z);
  return (
    <g>
      <defs><linearGradient id="n-atar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3B2F6B" /><stop offset="0.45" stopColor="#C0587A" /><stop offset="0.75" stopColor="#F29A5C" /><stop offset="1" stopColor="#F7D08A" /></linearGradient></defs>
      <rect x={-200} y={-200} width={1480} height={2400} fill="url(#n-atar)" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        <circle cx={260} cy={1020} r={120} fill="#FFE3A3" opacity={0.95} />
        <path d="M-200 1140 L60 980 L220 1080 L380 900 L560 1060 L760 960 L760 2200 L-200 2200 Z" fill="#5A3B6E" />
        <path d="M-200 1300 L120 1160 L300 1240 L520 1120 L760 1260 L760 2200 L-200 2200 Z" fill="#3A2A4E" />
      </g>
    </g>
  );
};

export const FondoOtono: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const { px, py, s } = par(cx, cy, z);
  const arboles = Array.from({ length: 26 }, (_, i) => ({ x: -180 + ((i * 97) % 940), y: 1150 + ((i * 53) % 380), r: 70 + ((i * 31) % 50), c: ["#D9662B", "#E8A33C", "#B8432C", "#C98E2E", "#6E8B3D"][i % 5] }));
  return (
    <g>
      <defs><linearGradient id="n-oto" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9CC8E8" /><stop offset="1" stopColor="#F4E6C8" /></linearGradient></defs>
      <rect x={-200} y={-200} width={1480} height={2400} fill="url(#n-oto)" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        <path d="M-200 1120 Q200 1000 500 1080 T760 1060 L760 2200 L-200 2200 Z" fill="#9AA77A" />
        {arboles.map((a, i) => <g key={i}><rect x={a.x - 8} y={a.y} width={16} height={a.r} fill="#5B3A22" /><circle cx={a.x} cy={a.y} r={a.r} fill={a.c} /><circle cx={a.x - a.r * 0.3} cy={a.y - a.r * 0.3} r={a.r * 0.35} fill="#fff" opacity={0.12} /></g>)}
      </g>
    </g>
  );
};
