// E140 · la cabeza de los muñecos de la cuenta, tal cual (misma geometría que Escalador), para ponerla en el plano desde arriba y para el gesto de gritar.
import React from "react";
import { Ojos, type Cara } from "../../piezas/Escalador";
import { REPARTO } from "../../piezas/kit";
import { Tocado, type Aspecto } from "../../piezas/Rasgos";
const T = "#141B26";
/** Enfado del kit (ceño y ojos de punto) con la boca abierta. */
const Grito: React.FC = () => <g><path d="M-1 -15 L12 -8 M31 -15 L18 -8" stroke={T} strokeWidth={5} strokeLinecap="round" /><circle cx={7} cy={-2} r={3.8} fill={T} /><circle cx={23} cy={-2} r={3.8} fill={T} /><ellipse cx={16} cy={14} rx={8.5} ry={8} fill={T} /><path d="M9.5 18 Q16 12.5 22.5 18 Q16 24 9.5 18 Z" fill="#E2533F" /></g>;
export const CabezaKit: React.FC<{ a?: Aspecto; cara: Cara | "grito"; /** largo de la melena (vista desde arriba, más corta) */ melena?: number }> = ({ a = REPARTO.ella, cara, melena = 1 }) => <g>
  {a.peinado === "melena" && <path d="M-26 -14 Q-46 20 -36 70 Q-6 82 8 58 Q4 30 6 6 Z" fill={a.pelo} transform={`scale(1 ${melena})`} />}<circle r={30} fill={a.piel} /><path d="M-30 2 A30 30 0 0 0 -6 30" fill={a.pielSombra} opacity={0.6} />{a.casco === null && <Tocado a={a} capa="debajo" />}
  <g transform="translate(-8 6)">{cara === "grito" ? <Grito /> : <Ojos cara={cara} />}</g>
  {a.casco === null ? <Tocado a={a} capa="encima" /> : <><path d="M-35 -2 A35 35 0 0 1 35 -2 L42 2 L-35 4 Z" transform="translate(0 -6)" fill={a.casco} /><path d="M-28 -12 Q0 -36 26 -12" stroke="#fff" strokeWidth={4} opacity={0.35} fill="none" /></>}</g>;
/** Gotas de sudor que saltan a los lados de la cabeza (radio 30). */
export const Sudor: React.FC<{ f?: number }> = ({ f = 6 }) => <g fill="#8FD0F0" stroke="#fff" strokeWidth={1.6}>{[[-42, -20, -38, 0], [-46, 4, -70, 7], [44, -32, 34, 12]].map(([x, y, r, d]) => { const u = ((f + d) % 18) / 18, k = Math.sign(x); return <path key={y} opacity={1 - u * u} d="M0 -9 q8 11 0 15 q-8 -4 0 -15 Z" transform={`translate(${x + k * u * 16} ${y - Math.sin(u * 3.1) * 10 + u * u * 12}) rotate(${r})`} />; })}</g>;
export const Globo: React.FC<{ x: number; y: number; t: string; s?: number; rot?: number; cola: [number, number]; fuente: string }> = ({ x, y, t, s = 1, rot = 0, cola, fuente }) => { const w = t.length * 62 + 90; return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
  <path d={`M-38 40 L${cola[0]} ${cola[1]} L38 40 Z`} fill="#fff" stroke={T} strokeWidth={13} strokeLinejoin="round" /><rect x={-w / 2} y={-78} width={w} height={140} rx={52} fill="#fff" stroke={T} strokeWidth={13} /><path d={`M-31 46 L${cola[0] * 0.86} ${cola[1] * 0.84} L31 46 Z`} fill="#fff" /><text y={26} textAnchor="middle" fontFamily={fuente} fontWeight={800} fontSize={98} fill={T}>{t}</text></g>; };
