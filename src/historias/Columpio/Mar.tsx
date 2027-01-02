// E156 · acantilado sobre el mar, al salir el sol. Siete capas; `tm` es el tiempo del mundo (a cámara lenta casi se para).
import React from "react";
import { random } from "remotion";
import { BORDE, Chapa, poli } from "../Palanca/Mundo";
import { CHAPAS, LAR, W } from "../Palanca/fisica";
import type { Vista } from "../Sexta/comun";
import { Capa } from "./piezas";
import { META } from "./gesto";
const Nube: React.FC<{ x: number; y: number; e: number; c?: string; s?: string }> = ({ x, y, e, c = "#F7C9B4", s = "#FFE9CF" }) => <g transform={`translate(${x} ${y}) scale(${e})`}><path d="M-190 30 Q-200 -14 -140 -18 Q-120 -74 -48 -60 Q-6 -112 62 -70 Q120 -84 134 -28 Q196 -22 190 30 Z" fill={c} /><path d="M-190 30 Q-186 8 -120 12 Q-40 -8 20 14 Q110 -2 190 30 Z" fill={s} /></g>;
export const Gaviota: React.FC<{ x: number; y: number; e: number; a: number }> = ({ x, y, e, a }) => { const u = Math.sin(a) * 34; return <g transform={`translate(${x} ${y}) scale(${e})`}><path d={`M-4 2 Q-34 ${-26 - u} -84 ${-6 - u * 1.5} Q-40 ${-4 - u * 0.5} -4 14 Z`} fill="#fff" /><path d={`M4 2 Q34 ${-26 - u} 84 ${-6 - u * 1.5} Q40 ${-4 - u * 0.5} 4 14 Z`} fill="#DCE4F0" /><path d={`M-84 ${-6 - u * 1.5} l20 ${2 + u * 0.3} l2 8 Z M84 ${-6 - u * 1.5} l-20 ${2 + u * 0.3} l-2 8 Z`} fill="#3B4560" /><ellipse cx={4} cy={9} rx={25} ry={9} fill="#fff" /><path d="M28 7 l15 3 l-15 4 Z" fill="#F2A33A" /></g>; };
/** Ola que revienta contra la base de la roca. `w` = fase. */
const Ola: React.FC<{ x: number; y: number; w: number; e?: number }> = ({ x, y, w, e = 1 }) => { const k = Math.max(0, Math.sin(w)); return <g transform={`translate(${x} ${y}) scale(${e})`}><path d={`M-230 30 Q-150 ${-20 - 30 * k} -60 ${0 - 50 * k} Q20 ${-60 - 130 * k} 90 ${-20 - 60 * k} Q160 ${-10 - 40 * k} 240 30 Z`} fill="#EAF6F8" opacity={0.95} />{Array.from({ length: 20 }, (_, i) => { const a = random(`ola${i}`), b = random(`olb${i}`); return <circle key={i} cx={-130 + a * 300} cy={-10 - k * (70 + b * 250)} r={5 + random(`olr${i}`) * 13} fill="#fff" opacity={0.9 * k} />; })}</g>; };
export const Cielo: React.FC<{ v: Vista; tm: number; aves?: boolean }> = ({ v, tm, aves = true }) => <g>
  <defs><linearGradient id="cm-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#35508F" /><stop offset=".38" stopColor="#8E86BC" /><stop offset=".7" stopColor="#F3A58C" /><stop offset=".86" stopColor="#FFD59A" /></linearGradient><linearGradient id="cm-m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F2B69A" /><stop offset=".16" stopColor="#6E93B8" /><stop offset=".6" stopColor="#2C5C8C" /><stop offset="1" stopColor="#173A62" /></linearGradient></defs>
  <rect width={1080} height={1920} fill="url(#cm-c)" />
  <Capa v={v} q={0.06}>
    <g transform="translate(-250 255)">{Array.from({ length: 14 }, (_, i) => <path key={i} d="M0 0 L-46 -1500 L46 -1500 Z" fill="#FFE9B8" opacity={0.13} transform={`rotate(${-84 + i * 12.5 + 4 * Math.sin(tm / 60)})`} />)}{[300, 220, 155].map((r, i) => <circle key={r} r={r} fill="#FFF0C4" opacity={0.16 + i * 0.12} />)}<circle r={104} fill="#FFF8DF" /></g>
    <Nube x={-420} y={-560} e={1.2} c="#B59CC4" s="#E9B7B8" /><Nube x={170} y={-250} e={0.95} /><Nube x={-330} y={-130} e={0.7} /><Nube x={330} y={30} e={0.6} c="#F4B49A" />
  </Capa>
  <Capa v={v} q={0.16}><path d="M-900 320 L-760 210 L-690 236 L-610 150 L-520 232 L-400 190 L-300 320 Z" fill="#8A86B4" /><path d="M-610 150 L-520 232 L-560 320 L-640 320 Z" fill="#A79BC0" /><path d="M60 320 L190 224 L270 250 L380 170 L560 320 Z" fill="#9A8FB6" />
    <rect x={-3000} y={318} width={6000} height={2400} fill="url(#cm-m)" />
    {Array.from({ length: 40 }, (_, i) => { const y = 328 + i * i * 0.72, k = Math.sin(tm / 11 + i * 1.7); return <path key={i} d={`M${-205 + Math.sin(i * 2.3) * (26 + i * 9) - 24 - i * 3 + 9 * k} ${y} h${50 + i * 6 + 16 * k}`} stroke="#FFE9C6" strokeWidth={3 + i * 0.28} strokeLinecap="round" opacity={0.85 - i * 0.017} />; })}</Capa>
  <Capa v={v} q={0.24}><g transform={`translate(${-420 + tm * 0.5} ${372 + 3 * Math.sin(tm / 16)}) rotate(${2 * Math.sin(tm / 20)})`}><path d="M-52 0 H56 Q46 27 24 30 H-28 Q-46 24 -52 0 Z" fill="#7A3B34" /><path d="M0 -6 V-150" stroke="#4A2B25" strokeWidth={6} /><path d="M6 -148 Q72 -76 62 -14 H6 Z" fill="#FFF6E6" /><path d="M-6 -126 Q-52 -60 -44 -14 H-6 Z" fill="#F0B8A4" /></g></Capa>
  <Capa v={v} q={0.5}>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M-2000 ${480 + i * 76} ${Array.from({ length: 22 }, (_, j) => `q50 ${-16 - 5 * Math.sin(tm / 14 + i + j)} 100 0 t100 0`).join(" ")} V2400 H-2000 Z`} fill={["#2F6596", "#28598A", "#214D7B", "#1B426C"][i]} opacity={0.75} />)}
    {[[-620, 560, 1.1], [-360, 640, 0.8], [-40, 520, 1.25], [230, 610, 1.5]].map(([x, y, e], i) => <g key={i}><Ola x={x + 20} y={y + 6} w={tm / 17 + i * 1.9} e={e} /><path d={`M${x - 90 * e} ${y + 40} L${x - 60 * e} ${y - 36 * e} L${x - 10 * e} ${y - 74 * e} L${x + 44 * e} ${y - 30 * e} L${x + 96 * e} ${y + 40} Z`} fill="#4A5068" /><path d={`M${x - 60 * e} ${y - 36 * e} L${x - 10 * e} ${y - 74 * e} L${x - 20 * e} ${y + 40} L${x - 90 * e} ${y + 40} Z`} fill="#8C7F90" /></g>)}</Capa>
  {aves && <Capa v={v} q={0.55}>{[[-620, -560, 1.5, 0.28], [-560, -760, 0.9, 0.34], [-90, -420, 0.7, 0.3]].map(([x, y, e, w], i) => <Gaviota key={i} x={x + tm * (1.6 - i * 0.4)} y={y + 16 * Math.sin(tm / 22 + i)} e={e} a={tm * w + i * 2} />)}</Capa>}
</g>;
// —— roca: facetas con luz rasante desde el sol, repisas y grietas ——
const TON = ["#C9B3AE", "#B7A3A6", "#A5949E", "#938694", "#82798A", "#746D80", "#686277"];
const nudo = (i: number, j: number): [number, number] => [-4.6 + i * 0.44 + (random(`ra${i}-${j}`) - 0.5) * 0.34, j === 0 ? 0.001 : -(j * 0.36) - j * j * 0.05 + (random(`rb${i}-${j}`) - 0.5) * 0.24];
const FACETAS = Array.from({ length: 25 * 8 }, (_, q) => { const i = Math.floor(q / 8), j = q % 8, t = Math.max(0, Math.min(6, Math.round(j * 0.75 + (random(`rc${q}`) - 0.5) * 2.6))); return { d: poli([nudo(i, j), nudo(i + 1, j), nudo(i + 1, j + 1), nudo(i, j + 1)]) + " Z", c: TON[t], g: random(`rd${q}`), a: nudo(i, j), b: nudo(i, j + 1) }; });
const Repisa: React.FC<{ s: number; g?: number }> = ({ s, g = 1 }) => { const p = W(s); return <g transform={`translate(${p.x} ${p.y}) rotate(-30) scale(${g})`}><path d="M16 -14 L-16 -12 Q-31 -7 -27 3 L-12 12 L14 30 Z" fill="#E6D2C4" /><path d="M-28 1 L-12 12 L14 30 L14 12 L-8 2 Z" fill="#5E5468" /><path d="M-18 -11 L8 -14" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.95} /></g>; };
const Mata: React.FC<{ s: number; n: number; tm: number }> = ({ s, n, tm }) => { const p = W(s, n), b = 4 * Math.sin(tm / 13 + s); return <g transform={`translate(${p.x} ${p.y})`} strokeLinecap="round" fill="none">{[-34, -18, -4, 10, 26].map((a, i) => <path key={a} d={`M0 0 Q${a * 0.5} -26 ${a + b} ${-44 - (i % 3) * 12}`} stroke={i % 2 ? "#6FA05A" : "#4F8350"} strokeWidth={9} />)}<circle cx={-30 + b} cy={-48} r={8} fill="#F6E27A" /><circle cx={14 + b} cy={-60} r={8} fill="#F6E27A" /></g>; };
export const Acantilado: React.FC<{ k?: number; tm?: number; sombra?: React.ReactNode }> = ({ k = 1, tm = 0, sombra }) => <g>
  <defs><clipPath id="cm-roca"><path d={`${poli(BORDE)} L9000 -4000 L9000 4000 Z`} /></clipPath></defs>
  <path d={`${poli(BORDE)} L9000 -4000 L9000 4000 Z`} fill="#686277" />
  <g clipPath="url(#cm-roca)">{FACETAS.map((x, i) => <path key={i} d={x.d} fill={x.c} stroke={x.c} strokeWidth={2} />)}
    {FACETAS.filter((x) => x.g > 0.62).map((x, i) => <g key={i} strokeLinecap="round"><path d={poli([x.a, x.b])} stroke="#4C465A" strokeWidth={9} opacity={0.75} /><path d={poli([[x.a[0] + 0.03, x.a[1]], [x.b[0] + 0.03, x.b[1]]])} stroke="#E9D3C6" strokeWidth={5} opacity={0.5} /></g>)}
    {[1.95, -0.42, 3.1].map((s, i) => <path key={i} d={poli([[s + 0.9, -0.5], [s + 0.3, -0.6], [s - 0.5, -0.52], [s - 1.1, -0.66]])} stroke="#D98E62" strokeWidth={46 - i * 8} opacity={0.35} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    {sombra}
    <path d={poli(BORDE)} stroke="#FFE3BE" strokeWidth={34} fill="none" opacity={0.85} strokeLinejoin="round" /></g>
  {[LAR * k, META * k].map((s) => [0, 1, 2].map((i) => { const p = W(s - 0.02 + i * 0.05, -0.09 - i * 0.05); return <ellipse key={`${s}${i}`} cx={p.x} cy={p.y} rx={34 - i * 8} ry={20 - i * 4} fill="#fff" opacity={0.6 - i * 0.15} />; }))}
  <Mata s={0.66} n={-0.3} tm={tm} /><Mata s={2.9} n={-0.22} tm={tm} /><Mata s={-0.5} n={-0.5} tm={tm} />
  <Repisa s={LAR * k} g={1.5} /><Repisa s={META * k} g={1.5} /><Repisa s={0} g={1.1} /><Repisa s={0.24 * k} /><Repisa s={-0.85} /><Repisa s={-1.5} g={1.1} /><Repisa s={3.2} />
  {[...CHAPAS, 3.45].map((s) => { const p = W(s); return <g key={s}><Chapa s={s} /><g transform={`translate(${p.x} ${p.y}) scale(.5)`}><path d="M52 -34 L60 -2 L20 6 L-10 8 Q-19 0 -12 -10 L14 -26 Z" fill="#C4CDD8" stroke="#4B586A" strokeWidth={4} strokeLinejoin="round" /><path d="M52 -34 L60 -2 L46 1 L38 -32 Z" fill="#8E9BAC" /><circle cx={36} cy={-14} r={11} fill="#E9EEF4" stroke="#4B586A" strokeWidth={4} /><circle cx={36} cy={-14} r={4} fill="#4B586A" /><circle cx={-4} cy={-1} r={5.5} fill="#4B586A" /></g></g>; })}
</g>;
/** Matojo oscuro pegado al objetivo: da fondo a todo lo demás. */
export const Delante: React.FC<{ v: Vista; tm: number }> = ({ v, tm }) => <Capa v={v} q={1.7}><g fill="#1F2A44">{Array.from({ length: 16 }, (_, i) => { const x = -1010 + i * 34, b = 12 * Math.sin(tm / 15 + i * 0.6), h = 60 + random(`dl${i}`) * 110; return <path key={i} d={`M${x - 15} 40 Q${x + b * 0.4} ${-h * 0.5} ${x + b + (random(`dm${i}`) - 0.5) * 70} ${-h} Q${x + 16 + b * 0.4} ${-h * 0.4} ${x + 17} 40 Z`} />; })}<path d="M-1200 20 Q-800 -40 -430 60 V700 H-1200 Z" /></g></Capa>;
