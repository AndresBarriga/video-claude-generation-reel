// E86 · decorado propio (Andrés, 1-dic: no repetir el de E89): DESPLOME DE CALIZA NARANJA AL ATARDECER con barranco de fondo.
// Y la apertura en primera persona: miras abajo desde la reunión, tus manos en el ocho y el suelo a 25 m.
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { OchoGrande, Agarre } from "../../piezas/kit";

const T = "#14213A";
/** Fondo de tarde: cielo cálido, barranco con mesas rojizas (paralaje). */
export const FondoTarde: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const px = (cx - 600) * 0.2, py = (cy - 1400) * 0.12, s = 1 + (z - 1) * 0.2;
  return (
    <g>
      <defs><linearGradient id="e86-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6B26B" /><stop offset="0.5" stopColor="#FAD7A0" /><stop offset="1" stopColor="#FCEBD0" /></linearGradient></defs>
      <rect x={-200} y={-200} width={1480} height={2400} fill="url(#e86-cielo)" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        <circle cx={260} cy={620} r={110} fill="#FFE6B0" opacity={0.95} />
        <path d="M-200 1120 L-60 1120 L-30 1010 L140 1010 L170 1120 L360 1120 L390 960 L600 960 L630 1120 L800 1120 L800 2200 L-200 2200 Z" fill="#C98A6A" />
        <path d="M-200 1250 Q150 1190 400 1250 T800 1240 L800 2200 L-200 2200 Z" fill="#A8B57A" />
        {Array.from({ length: 26 }).map((_, i) => { const x = -180 + random(`tx${i}`) * 950, y = 1300 + random(`ty${i}`) * 450, r = 22 + random(`tr${i}`) * 26; return <circle key={i} cx={x} cy={y} r={r} fill={i % 3 ? "#6F8F4E" : "#82A15C"} />; })}
      </g>
    </g>
  );
};
export const FILTRO_ROCA = "sepia(0.35) saturate(1.35) hue-rotate(-12deg) brightness(1.04)";

/** Primera persona desde la reunión: miras abajo. El suelo lejos (punto de fuga en V), la pared en perspectiva,
 * la cuerda bajando hasta quien asegura diminuto, y tu ocho con tu mano en primer plano (abajo a la izquierda). */
export const PovDesatar: React.FC<{ f: number }> = ({ f }) => {
  const V = { x: 690, y: 1130 }, sw = Math.sin(f / 9) * 5;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <radialGradient id="e86-prof" cx={V.x / 1080} cy={V.y / 1920} r="0.75"><stop offset="0" stopColor="#B9C98A" /><stop offset="0.35" stopColor="#93A866" /><stop offset="1" stopColor="#5E7440" /></radialGradient>
          <linearGradient id="e86-pared" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#B06B45" /><stop offset="1" stopColor="#E3A67C" /></linearGradient>
        </defs>
        <rect width={1080} height={1920} fill="url(#e86-prof)" />
        {/* árboles: más pequeños cuanto más cerca del punto de fuga (lejos) */}
        {Array.from({ length: 46 }).map((_, i) => { const a = random(`pa${i}`) * Math.PI * 2, d = 90 + random(`pd${i}`) * 900; const x = V.x + Math.cos(a) * d, y = V.y + Math.sin(a) * d * 1.2; return <circle key={i} cx={x} cy={y} r={4 + d / 45} fill={i % 2 ? "#4F6B37" : "#66853F"} opacity={0.9} />; })}
        <ellipse cx={V.x} cy={V.y + 8} rx={34} ry={14} fill="#9C8763" />
        <circle cx={V.x} cy={V.y} r={10} fill="#3CC9B0" stroke={T} strokeWidth={3} /><circle cx={V.x} cy={V.y - 10} r={7} fill="#E8A33C" stroke={T} strokeWidth={3} />
        {/* la pared en perspectiva: de la esquina derecha hacia el punto de fuga */}
        <path d={`M1080 0 L760 0 L${V.x + 40} ${V.y - 30} L${V.x + 60} ${V.y + 20} L1080 1700 Z`} fill="url(#e86-pared)" stroke={T} strokeWidth={8} strokeLinejoin="round" />
        {[0.2, 0.4, 0.6, 0.8].map((t, i) => <path key={i} d={`M${1080 - 40 * t} ${1700 * t - 500 * t} L${V.x + 50} ${V.y - 5}`} stroke="#7E4A2E" strokeWidth={5} opacity={0.35} />)}
        {/* cuerda: de tu arnés al asegurador, y cota 25 m */}
        <path d={`M410 880 Q${580 + sw} 960 ${V.x - 4} ${V.y + 2}`} stroke={T} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={`M410 880 Q${580 + sw} 960 ${V.x - 4} ${V.y + 2}`} stroke="#E2561A" strokeWidth={9} fill="none" strokeLinecap="round" />
        {/* tu ocho y tu mano */}
        <OchoGrande x={300} y={1480} s={1.3} />
        <Agarre x={130} y={1640} s={0.66} rot={24} cierra={0.5 + 0.08 * Math.sin(f / 5)} piel="#C98E66" pielS="#A26C48" manga="#3D7BE0" />
      </svg>
    </AbsoluteFill>
  );
};
