// E77B · razón 2 en bandas horizontales (no columnas): caliza (regletas y agujeros) · granito (adherencia y fisuras) · tus dedos de resina.
// Cada banda se abre a pantalla completa cuando se nombra. Sin conglomerado.
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { cl, K, T, Rot, type P } from "./comun";

const Caliza: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#C9CCD1" />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M0 ${180 + i * 200} q540 ${random(`cl${i}`) * 80 - 40} 1080 0`} stroke={i % 2 ? "#AEB3BA" : "#DCDDE0"} strokeWidth={24 + random(`cw${i}`) * 30} opacity={0.6} fill="none" />)}
    {[[260, 760, 520], [620, 1120, 360]].map(([x, y, w], i) => <g key={i}><path d={`M${x} ${y} h${w} l-20 26 h${-w + 40} Z`} fill="#8F959E" stroke={T} strokeWidth={8} /><path d={`M${x} ${y} h${w}`} stroke="#fff" strokeWidth={6} opacity={0.6} /></g>)}
    {[[340, 1380, 64], [760, 1500, 48], [460, 1620, 40]].map(([x, y, r], i) => <g key={i}><circle cx={x} cy={y} r={r} fill="#4C525C" stroke={T} strokeWidth={8} /><circle cx={x + r * 0.15} cy={y + r * 0.2} r={r * 0.6} fill="#1F232A" /></g>)}
  </g>
);
const Granito: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#E3D9CC" />
    {Array.from({ length: 380 }).map((_, i) => <rect key={i} x={random(`gx${i}`) * 1080} y={random(`gy${i}`) * 1920} width={4 + random(`gr${i}`) * 8} height={3 + random(`gh${i}`) * 6} fill={["#2E2A28", "#F4EFE8", "#C98F7B"][i % 3]} opacity={0.75} />)}
    <path d="M240 420 L300 700 L250 980 L320 1260 L270 1600" stroke="#2A2522" strokeWidth={30} fill="none" strokeLinejoin="round" />
    <g transform="translate(720 1280) rotate(14)"><path d="M-120 20 Q-110 -50 -20 -46 H70 Q140 -40 140 20 Q136 64 90 64 H-80 Q-122 64 -120 20 Z" fill={K.azul} stroke={T} strokeWidth={9} /><path d="M-122 46 H140" stroke={T} strokeWidth={14} /></g>
  </g>
);
const Resina: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill={K.papel} />
    {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={90 + (i % 6) * 180} cy={420 + Math.floor(i / 6) * 330} r={8} fill="#B9C2D0" />)}
    {[[300, 760, K.malva], [760, 880, K.aviso], [460, 1220, K.ok], [800, 1450, K.azul], [280, 1560, K.mal]].map(([x, y, c], i) => <rect key={i} x={(x as number) - 80} y={(y as number) - 50} width={160} height={100} rx={46} fill={c as string} stroke={T} strokeWidth={9} transform={`rotate(${(i - 2) * 11} ${x} ${y})`} />)}
  </g>
);
const BANDAS = [Caliza, Granito, Resina];
export const Dos: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fs = [pal("caliza,") ?? 50, pal("granito,") ?? 120, pal("resina.") ?? 190].map((v) => v - 6);
  const i = fs.filter((v) => f >= v).length - 1;
  // Bandas de 640 px; la activa crece a pantalla completa.
  const abre = i < 0 ? 0 : interpolate(f - fs[i], [0, 10], [0, 1], cl);
  return (
    <>
      <AbsoluteFill style={{ zIndex: 0 }}>{BANDAS.map((B, j) => {
        const act = j === i, top = act ? interpolate(abre, [0, 1], [j * 640, 0]) : j * 640, h = act ? interpolate(abre, [0, 1], [640, 1920]) : 640;
        return <div key={j} style={{ position: "absolute", left: 0, top, width: 1080, height: h, overflow: "hidden", zIndex: act ? 2 : 1, borderBottom: `8px solid ${T}` }}><svg viewBox={act ? `0 ${j * 640 * (1 - abre)} 1080 ${640 + 1280 * abre}` : `0 ${j * 640} 1080 640`} preserveAspectRatio="none" width={1080} height={h}><B /></svg></div>;
      })}</AbsoluteFill>
      {i < 0 && <Rot t={"CADA ROCA\nSE ESCALA DISTINTO"} x={540} y={960} k={f + 6} tam={78} fondo={K.aviso} />}
      {i === 0 && <><Rot t="CALIZA" x={540} y={460} k={f - fs[0]} tam={96} fondo={K.papel} /><Rot t="REGLETAS" x={540} y={1000} k={f - fs[0] - 8} fondo={K.azul} color="#fff" /><Rot t="AGUJEROS" x={540} y={1250} k={f - fs[0] - 16} fondo={K.azul} color="#fff" /></>}
      {i === 1 && <><Rot t="GRANITO" x={540} y={460} k={f - fs[1]} tam={96} fondo={K.papel} /><Rot t="FISURAS" x={330} y={880} k={f - fs[1] - 8} fondo={K.malva} color="#fff" /><Rot t="ADHERENCIA" x={700} y={1500} k={f - fs[1] - 14} fondo={K.malva} color="#fff" /></>}
      {i === 2 && <Rot t={"TUS DEDOS:\nDE RESINA"} x={540} y={1080} k={f - fs[2]} tam={88} fondo={K.mal} color="#fff" />}
    </>
  );
};
