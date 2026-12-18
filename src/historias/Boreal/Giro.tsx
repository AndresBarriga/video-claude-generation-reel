// E117 · segundo gancho: «Pero lo que lo hizo famoso fue un escalador de Yosemite». Camp 4 al anochecer, cámara baja
// que se acerca entre ramas de pino desenfocadas (delante): el bloque del rayo de magnesio y una silueta a contraluz; un
// destello en sus pies de gato y un «?» enorme. En la escena siguiente («John Bachar…») la luz cae sobre él y la cámara
// baja a los pies; él sigue siendo una figura genérica (no se retrata a una persona real).
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Pino } from "../Honnold/comun";
import { Persona, POSE } from "../../piezas/kit";
import { Svg, Anio, B, F, cl, c01, pop, type P } from "./comun";

const SOMBRA = { chaqueta: "#141A24", chaquetaSombra: "#0B0F16", pantalon: "#141A24", casco: null, pelo: "#0B0F16", peinado: "corto", piel: "#141A24", pielSombra: "#0B0F16", manos: "piel", arnes: false } as any;
const LUZ = { chaqueta: "#C24B3A", chaquetaSombra: "#8F3328", pantalon: "#E8E1CF", casco: null, pelo: "#4A2F1E", peinado: "corto", piel: "#E3B089", pielSombra: "#C48E66", manos: "piel", arnes: false } as any;
/** luz 0 = contraluz, 1 = iluminado; z/cx/cy = cámara; brillo = destello en los pies. */
export const Camp4: React.FC<{ f: number; luz: number; z: number; cx?: number; cy?: number; brillo?: number }> = ({ f, luz, z, cx = 540, cy = 1100, brillo = 0 }) => {
  const capa = (k: number, el: React.ReactNode) => { const zz = 1 + (z - 1) * k; return <g transform={`translate(540 960) scale(${zz}) translate(${-cx} ${-cy})`}>{el}</g>; };
  return (
    <g>
      <defs><linearGradient id="bo-an" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C2A4A" /><stop offset="0.7" stopColor="#C9735A" /><stop offset="1" stopColor="#F2B074" /></linearGradient>
        <filter id="bo-blur"><feGaussianBlur stdDeviation="14" /></filter>
        <radialGradient id="bo-foco"><stop offset="0" stopColor="#FFE9B8" stopOpacity="0.75" /><stop offset="1" stopColor="#FFE9B8" stopOpacity="0" /></radialGradient></defs>
      <rect width={1080} height={1920} fill="url(#bo-an)" />
      {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={random(`st${i}`) * 1080} cy={random(`sy${i}`) * 700} r={2 + random(`sr${i}`) * 2} fill="#fff" opacity={0.6} />)}
      {capa(0.4, <><path d="M-300 1100 Q200 900 520 980 T1400 900 V1600 H-300 Z" fill="#3A3550" />
        {Array.from({ length: 34 }).map((_, i) => <Pino key={i} x={-260 + i * 46} y={1180 + random(`gp${i}`) * 40} s={1.6 + random(`gs${i}`)} />)}</>)}
      {capa(1, <g>
        <path d="M160 1560 Q150 1220 330 1110 Q540 1000 760 1080 Q930 1160 920 1560 Z" fill="#8F8A84" stroke={B.tinta} strokeWidth={10} />
        <path d="M330 1110 Q540 1000 760 1080 Q600 1060 420 1140 Z" fill="#B3ADA5" />
        {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={220 + random(`bk${i}`) * 640} cy={1150 + random(`bl${i}`) * 380} r={3 + random(`bm${i}`) * 5} fill="#6F6A62" opacity={0.6} />)}
        <path d="M600 1150 L540 1280 L600 1280 L520 1440" stroke="#F4F4F2" strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" opacity={0.92} />
        {luz > 0 && <ellipse cx={560} cy={1020} rx={260} ry={300} fill="url(#bo-foco)" opacity={luz} />}
        <g transform="translate(560 1080) scale(0.9)"><g opacity={1 - luz}><Persona p={{ x: 0, y: 0 }} ang={POSE.reposo} aspecto={SOMBRA} /></g><g opacity={luz}><Persona p={{ x: 0, y: 0 }} ang={POSE.reposo} aspecto={LUZ} cara="normal" /></g></g>
        {brillo > 0 && [0, 1, 2, 3].map((i) => <path key={i} d="M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6 Z" fill="#FFF6D8" transform={`translate(${600 + i * 18} ${1112 + (i % 2) * 14}) scale(${brillo * (0.6 + 0.4 * Math.sin(f * 0.8 + i))})`} />)}
        <rect x={-300} y={1540} width={1700} height={600} fill="#2B2A36" />
      </g>)}
      {capa(2.2, <g filter="url(#bo-blur)" opacity={0.9}>{[[-120, 300, 1], [1180, 520, -1], [-80, 1700, 1]].map(([x, y, sx], i) => <g key={i} transform={`translate(${x} ${y}) scale(${sx * 3} 3)`}>{[0, 1, 2, 3, 4].map((j) => <path key={j} d={`M0 ${j * 26} q60 -20 120 ${10 + j * 4}`} stroke="#122018" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>)}</g>)}
    </g>
  );
};
export const Giro: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fF = pal("famoso") ?? 30, fY = pal("Yosemite.") ?? 60, q = pop(f - fY + 4);
  const z = interpolate(f, [0, d], [1, 1.35], { ...cl, easing: (t) => t * (2 - t) });
  return (
    <>
      <Svg><Camp4 f={f} luz={0} z={z} brillo={c01((f - fY) / 6)} />
        {q > 0 && <text x={560} y={760} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={300 * q} fill={B.ambar} stroke={B.tinta} strokeWidth={14} paintOrder="stroke">?</text>}
      </Svg>
      <Anio t="CAMP 4 · YOSEMITE" k={f - fF + 4} color={B.ambar} />
    </>
  );
};
