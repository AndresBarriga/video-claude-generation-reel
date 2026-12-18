// E117 · El Capitán con profundidad: cielo y Half Dome lejos (se mueven poco), la pared (proa de La Nariz, cara suroeste
// iluminada con la Salathé, cara sureste en sombra con la diorita), prado y río, y pinos enormes delante (se mueven más).
// La cámara se acerca a la pared; las vías se dibujan siguiendo la pared y dos escaladores diminutos suben de verdad.
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Pino, PH } from "../Honnold/comun";
import { Persona, POSE } from "../../piezas/kit";
import { Svg, Cartel, Anio, B, cl, c01, type P } from "./comun";

// vías (mundo): La Nariz por la proa, Salathé por la cara suroeste
export const NARIZ = "M604 1470 C596 1300 588 1150 594 1000 S600 700 590 560 S572 420 566 392";
export const MEDI = "M470 1470 C462 1300 440 1150 452 1000 S520 760 548 600 S566 460 568 400";
export const SALA = "M330 1470 C352 1300 372 1120 398 960 S446 640 500 480 S540 410 552 396";
const punto = (seg: [number, number, number, number, number, number, number, number], t: number) => {
  const [x0, y0, x1, y1, x2, y2, x3, y3] = seg, u = 1 - t;
  return { x: u * u * u * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t * t * t * x3, y: u * u * u * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t * t * t * y3 };
};
const Lejos: React.FC = () => (
  <g>
    <defs><linearGradient id="bo-ci" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3E7DC0" /><stop offset="1" stopColor="#CFE3F0" /></linearGradient></defs>
    <rect x={-800} y={-800} width={2700} height={3400} fill="url(#bo-ci)" />
    {[[100, 240, 170], [760, 170, 210], [1100, 320, 150]].map(([x, y, w], i) => <g key={i} opacity={0.85}><ellipse cx={x} cy={y} rx={w} ry={32} fill="#fff" /><ellipse cx={x + w * 0.35} cy={y - 22} rx={w * 0.5} ry={30} fill="#fff" /></g>)}
    <path d="M880 900 Q900 700 980 640 Q1060 600 1110 660 L1110 900 Z" fill="#AEB9C6" />
    <path d="M980 640 Q1010 760 1000 900" stroke="#8E9AA8" strokeWidth={6} fill="none" />
  </g>
);
const Pared: React.FC<{ nariz: number; sala: number; medi?: number; f: number }> = ({ nariz, sala, medi = 0, f }) => (
  <g>
    <path d="M-120 900 Q20 760 120 700 Q300 520 470 420 Q520 380 560 380 L600 1480 L-120 1480 Z" fill="#E9E4D8" />
    <path d="M560 380 Q640 360 720 400 Q900 480 1040 640 Q1120 740 1200 800 L1200 1480 L600 1480 C596 1300 588 1150 594 1000 S600 700 590 560 S572 420 560 380 Z" fill="#B3AB9C" />
    <path d="M560 380 Q600 350 660 362 Q620 372 590 400 Z" fill="#F4F0E6" />
    {[[505, 395, 0.9], [530, 375, 0.7], [470, 420, 0.8]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 0 L-12 -34 L-24 0 Z M-6 -18 L-12 -46 L-18 -18 Z" fill="#3E5A44" /></g>)}
    <path d="M760 760 Q820 700 900 720 Q980 760 1000 860 Q960 980 880 1000 Q820 960 800 900 Q740 860 760 760 Z" fill="#4E4A44" opacity={0.7} />
    {Array.from({ length: 12 }).map((_, i) => { const x = 40 + i * 46 + random(`ec${i}`) * 20; return <path key={i} d={`M${x} ${620 + i * 14 + random(`ey${i}`) * 80} C${x + 8} 900 ${x + 20 + random(`eq${i}`) * 20} 1200 ${x + 22} 1470`} stroke="#C7C0B1" strokeWidth={3 + random(`ew${i}`) * 3} fill="none" opacity={0.8} />; })}
    {Array.from({ length: 9 }).map((_, i) => { const x = 640 + i * 62 + random(`ed${i}`) * 20; return <path key={i} d={`M${x} ${440 + i * 30} C${x - 6} 800 ${x - 12} 1100 ${x + 6} 1470`} stroke="#8F877A" strokeWidth={3 + random(`ex${i}`) * 3} fill="none" opacity={0.7} />; })}
    {[[300, 940, 70], [430, 700, 56], [200, 1180, 80], [680, 1000, 60], [880, 1200, 90]].map(([x, y, w], i) => <g key={i}><path d={`M${x} ${y} q${w / 2} -10 ${w} 4 l-4 10 q${-w / 2} -6 ${-w + 4} 2 Z`} fill="#6F685C" opacity={0.55} /></g>)}
    <path d={NARIZ} stroke="#6F685C" strokeWidth={6} fill="none" opacity={0.7} />
    {nariz > 0 && <path d={NARIZ} pathLength={1} stroke={B.ambar} strokeWidth={12} strokeDasharray={`${nariz} 1`} fill="none" strokeLinecap="round" />}
    {medi > 0 && <><path d={MEDI} pathLength={1} stroke={B.tinta} strokeWidth={20} strokeDasharray={`${medi} 1`} fill="none" strokeLinecap="round" /><path d={MEDI} pathLength={1} stroke={B.ambar} strokeWidth={11} strokeDasharray={`${medi} 1`} fill="none" strokeLinecap="round" /></>}
    {sala > 0 && <path d={SALA} pathLength={1} stroke={B.verde} strokeWidth={12} strokeDasharray={`${sala} 1`} fill="none" strokeLinecap="round" />}
  </g>
);
const Prado: React.FC = () => (
  <g>
    <rect x={-400} y={1470} width={1900} height={900} fill={PH.prado} />
    <path d="M-400 1610 Q300 1570 600 1630 T1500 1610 L1500 1700 Q700 1670 300 1730 T-400 1710 Z" fill="#6FA3C7" opacity={0.85} />
    {Array.from({ length: 40 }).map((_, i) => <Pino key={i} x={-300 + i * 44 + random(`pp${i}`) * 18} y={1490 + random(`pq${i}`) * 34} s={1.1 + random(`ps${i}`) * 0.6} />)}
  </g>
);
const Delante: React.FC = () => (
  <g>{[[-60, 2050, 6.5], [1120, 2100, 7.5], [980, 2150, 5]].map(([x, y, s], i) => <Pino key={i} x={x} y={y} s={s} />)}</g>
);
/** Escalador diminuto que sube por el tramo (cubic) de la vía; alterna posturas. */
const Mini: React.FC<{ seg: [number, number, number, number, number, number, number, number]; t: number; f: number; o: number }> = ({ seg, t, f, o }) => {
  const p = punto(seg, t), alt = Math.floor(f / 9) % 2;
  return <g opacity={o} transform={`translate(${p.x} ${p.y}) scale(0.16)`}><Persona p={{ x: 0, y: 0 }} ang={alt ? POSE.agarre : POSE.agarreMira} /></g>;
};
/** Capas con zoom z hacia (cx, cy): cada capa se acerca con su factor (paralaje). */
export const ElCapCapas: React.FC<{ z: number; cx: number; cy: number; nariz?: number; sala?: number; medi?: number; minis?: number; f: number }> = ({ z, cx, cy, nariz = 0, sala = 0, medi = 0, minis = 0, f }) => {
  const capa = (k: number, el: React.ReactNode) => { const zz = 1 + (z - 1) * k, ox = (cx - 540) * (zz - 1) / zz, oy = (cy - 960) * (zz - 1) / zz; return <g transform={`translate(540 960) scale(${zz}) translate(${-540 - ox} ${-960 - oy})`}>{el}</g>; };
  return (
    <g>
      {capa(0.25, <Lejos />)}
      {capa(1, <><Pared nariz={nariz} sala={sala} medi={medi} f={f} />{medi > 0 ? <><Mini seg={[470, 1470, 462, 1300, 440, 1150, 452, 1000]} t={0.7 + 0.0012 * f} f={f} o={minis} /><Mini seg={[470, 1470, 462, 1300, 440, 1150, 452, 1000]} t={0.6 + 0.0012 * f} f={f + 5} o={minis} /></> : <><Mini seg={[604, 1470, 596, 1300, 588, 1150, 594, 1000]} t={0.55 + 0.0012 * f} f={f} o={minis} /><Mini seg={[330, 1470, 352, 1300, 372, 1120, 398, 960]} t={0.62 + 0.001 * f} f={f + 4} o={minis} /></>}</>)}
      {capa(1.25, <Prado />)}
      {capa(1.9, <Delante />)}
    </g>
  );
};
export const Gallego: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fE = pal("españoles") ?? 20, fG = pal("Gallego.") ?? 60;
  // vista general → acercamiento lateral → sigue al escalador de la proa
  const z = interpolate(f, [0, d * 0.55, d], [1, 1.7, 3.4], { ...cl, easing: (t) => t * t * (3 - 2 * t) });
  const cx = interpolate(f, [0, d * 0.55, d], [470, 560, 595], cl), cy = interpolate(f, [0, d * 0.55, d], [980, 1050, 1160], cl);
  return (
    <>
      <Svg><ElCapCapas z={z} cx={cx} cy={cy} minis={c01((f - 4) / 10)} f={f} /></Svg>
      <Anio t="EL CAPITÁN · YOSEMITE" k={f + 4} color={B.ambar} />
      <Cartel t="ESCALADORES ESPAÑOLES" x={540} y={1480} k={f - fE + 4} fondo={B.papel} tam={52} />
      {f >= fG - 4 && <Cartel t="HNOS. GARCÍA GALLEGO" x={540} y={1360} k={f - fG + 4} fondo={B.ambar} tam={52} />}
    </>
  );
};
