// E147 · piezas: mancha de goma, presa usada, roca de frente con apoyos y pie de gato de lado.
import React from "react";
import { Espalda, type Gesto, type Postura } from "../Giro/Espalda";
import { Tono } from "../Cincuenta/sala";
import { Colchoneta, Muro, NA, Presa } from "../Altos/muro";
const T = "#141B26", h = (n: number) => Math.abs(Math.sin(n * 91.7 + 3.1) * 4375.85) % 1;
/** Mancha negra que deja el pie de gato: roces cortos y anchos, difuminados, más densos en el centro. */
export const Goma: React.FC<{ x: number; y: number; w?: number; a?: number; rot?: number; n?: number; op?: number }> = ({ x, y, w = 60, a = 40, rot = 0, n = 16, op = 1 }) => <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={op} style={{ filter: `blur(${Math.max(1, Math.min(w, a) * 0.02)}px)` }}>
  <ellipse rx={w * 0.52} ry={a * 0.42} fill="#2A2A33" opacity={0.3} />
  {Array.from({ length: n }, (_, i) => { const r = Math.sqrt(h(i + w)) * 0.4, an = h(i * 3 + a) * 6.28, px = Math.cos(an) * r * w, py = Math.sin(an) * r * a, l = w * (0.16 + h(i + 5) * 0.24), g = a * (0.1 + h(i + 9) * 0.16), q = -14 + h(i + 2) * 28; return <ellipse key={i} cx={px} cy={py} rx={l} ry={g} transform={`rotate(${q} ${px} ${py})`} fill="#16161C" opacity={0.28 + (0.4 - r) * 0.9} />; })}</g>;
export const Tiza: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="#fff"><path d="M-62 -13 Q-40 -26 -8 -24 T58 -14 Q66 2 40 6 Q6 14 -30 7 Q-64 4 -62 -13 Z" opacity={0.82} /><ellipse cx={-30} cy={-40} rx={34} ry={13} opacity={0.5} transform="rotate(-12)" /><ellipse cx={34} cy={-40} rx={26} ry={11} opacity={0.42} /><ellipse cx={-52} cy={16} rx={16} ry={8} opacity={0.4} /></g>;
export const Mano: React.FC<{ x: number; y: number; w?: number; c?: string[] }> = ({ x, y, w = 1, c = NA }) => <><Presa x={x} y={y} c={c[0]} s={c[1]} o={c[2]} w={w} /><Tiza x={x} y={y} s={w * 0.95} /></>;
export const Roco: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><Muro otras={false} /><Colchoneta />{children}</g>;
/** Repisa pequeña de roca, irregular (semilla `k`): canto claro, panza en sombra. `negro` 0–1 = goma en el canto. */
export const Apoyo: React.FC<{ x: number; y: number; w?: number; negro?: number; blanco?: boolean; k?: number }> = ({ x, y, w = 1, negro = 0, blanco, k = 0 }) => { const e = (i: number, m: number) => (h(k * 13 + i) - 0.5) * m, A = -58 + e(1, 26), B = 62 + e(2, 30); return <g transform={`translate(${x} ${y}) scale(${(k % 2 ? -1 : 1) * w} ${w}) rotate(${e(9, 12)})`}>
  <path d={`M${A} 6 L${-24 + e(3, 16)} ${58 + e(4, 26)} L${12 + e(5, 20)} ${92 + e(6, 30)} L${40 + e(7, 14)} ${46 + e(8, 20)} L${B} 8 Z`} fill="#8D7E6F" opacity={0.75} />
  <path d={`M${A} 6 L${-30 + e(3, 14)} -9 L${10 + e(4, 18)} -14 L${46 + e(5, 8)} -6 L${B} 8 L${20 + e(6, 20)} 17 L${-24 + e(7, 14)} 14 Z`} fill="#E6DBCA" />
  {negro > 0 && <Goma x={0} y={2} w={92} a={34} op={negro} />}{blanco && <Tiza x={0} y={-2} s={0.8} />}</g>; };
export const Roca: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g>
  <rect x={-1400} y={-1200} width={4000} height={4300} fill="#CBBCA8" />
  {Array.from({ length: 34 }, (_, i) => { const x = -700 + h(i) * 2400, y = -500 + h(i + 50) * 2700, w = 90 + h(i + 9) * 210, a = 110 + h(i + 21) * 330, k = i % 3; return <path key={i} d={`M${x} ${y} L${x + w * 0.5} ${y - a * 0.16} L${x + w} ${y + a * 0.1} L${x + w * 0.86} ${y + a * 0.62} L${x + w * 0.5} ${y + a} L${x + w * 0.12} ${y + a * 0.58} Z`} fill={["#BBAA95", "#D8CBB9", "#B3A18D"][k]} opacity={0.75} />; })}
  {[[180, 300, 1], [830, 620, -1], [330, 1080, -1], [900, 1330, 1], [90, 1600, 1]].map(([x, y, s], i) => <path key={i} d={`M${x} ${y} l${40 * s} 90 l${-18 * s} 80 l${52 * s} 110 l${-10 * s} 70`} stroke="#6F6156" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
  <path d="M-200 820 Q240 770 520 830 T1300 800" stroke="#8D7D6E" strokeWidth={12} fill="none" /><path d="M-200 834 Q240 784 520 844 T1300 814" stroke="#E6DBCA" strokeWidth={7} fill="none" />
  {children}</g>;
export const Quien: React.FC<{ q?: "el" | "ella"; p: Postura; g?: Gesto }> = ({ q = "ella", p, g = "normal" }) => <Tono q={q}><Espalda corto={q === "el"} p={p} gesto={g} /></Tono>;
/** Pie de gato grande, de lado, talón a la izquierda; la pierna sale hacia `pierna` (grados, −90 = arriba). Origen: centro de la suela. */
export const Pie: React.FC<{ x: number; y: number; s?: number; rot?: number; pierna?: number }> = ({ x, y, s = 1, rot = 0, pierna = -100 }) => { const a = ((pierna - rot) * Math.PI) / 180, ex = -72 + Math.cos(a) * 640, ey = -96 + Math.sin(a) * 640; return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
  <path d={`M-72 -96 L${ex} ${ey}`} stroke="#2B6263" strokeWidth={104} strokeLinecap="round" /><path d={`M-72 -96 L${-72 + Math.cos(a) * 62} ${-96 + Math.sin(a) * 62}`} stroke="#E3AE84" strokeWidth={80} />
  <path d="M-134 -112 Q-150 -40 -128 0 Q-60 16 30 8 Q120 12 142 -10 Q150 -38 96 -56 Q30 -72 -14 -122 Q-70 -134 -134 -112 Z" fill="#D9472F" /><path d="M-141 -44 Q-140 -12 -128 0 Q-60 16 30 8 Q120 12 142 -10 Q146 -24 132 -38 Q90 -18 20 -16 Q-60 -12 -141 -44 Z" fill={T} />
  <path d="M-10 -98 L34 -60 M-38 -84 L10 -44 M-62 -68 L-16 -32" stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g>; };
