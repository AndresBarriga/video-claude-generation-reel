// E156 · rocódromo de barrio por la tarde: nave con ventanales, focos, otra gente escalando al fondo, y el tablero de madera delante.
import React from "react";
import { random } from "remotion";
import { LAR, W } from "../Palanca/fisica";
import { poli } from "../Palanca/Mundo";
import type { Vista } from "../Sexta/comun";
import { Capa } from "./piezas";
import { META, SG } from "./gesto";
const HC = ["#E2574C", "#3E86C8", "#F0B429", "#8C5FC2", "#F58DA5", "#3DA78A"];
/** Escalador del fondo: pequeño, sin detalle, subiendo despacio. */
const Lejano: React.FC<{ x: number; y: number; c: string; f: number }> = ({ x, y, c, f }) => { const u = Math.sin(f / 16), d = -26 * Math.floor(f / 50 + 0.5 * Math.sin(f / 16)) * 0; return <g transform={`translate(${x} ${y + d})`} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M-8 30 L${-34} ${62 + 8 * u} L-26 104 M8 30 L36 ${58 - 8 * u} L30 98`} stroke="#39445C" strokeWidth={19} /><path d={`M-12 -38 L-40 ${-66 - 10 * u} L-34 ${-112 - 12 * u} M12 -38 L38 ${-62 + 8 * u} L34 ${-104 + 12 * u}`} stroke="#D9A17C" strokeWidth={13} /><path d="M0 -34 V26" stroke={c} strokeWidth={42} /><circle cy={-74} r={24} fill="#4A2F22" /></g>; };
export const Nave: React.FC<{ v: Vista; f: number; gente?: boolean }> = ({ v, f, gente = true }) => <g>
  <rect width={1080} height={1920} fill="#2D5563" />
  <Capa v={v} q={0.3}>
    <rect x={-1400} y={-1500} width={2800} height={2100} fill="#3B6C78" />
    {[-560, -250, 60].map((x, i) => <g key={x} transform={`translate(${x} -640)`}><rect x={-14} y={-14} width={268} height={488} rx={10} fill="#24444F" /><rect width={240} height={460} fill="#F8C98A" /><path d="M0 250 Q60 200 120 240 T240 220 V460 H0 Z" fill="#E59A6C" /><path d="M0 340 L40 300 V330 L90 270 L130 330 V290 L180 300 L240 350 V460 H0 Z" fill="#9A6A72" /><circle cx={60 + i * 50} cy={170} r={38} fill="#FFF1CC" /><path d="M120 0 V460 M0 150 H240 M0 310 H240" stroke="#24444F" strokeWidth={12} /></g>)}
    {[-560, -250, 60].map((x) => <path key={x} d={`M${x} -180 H${x + 240} L${x + 90} 560 H${x - 250} Z`} fill="#FFD79A" opacity={0.13} />)}
    <path d="M-1400 -800 H1400" stroke="#234550" strokeWidth={34} />{[-700, -390, -80, 230].map((x) => <path key={x} d={`M${x} -800 l90 -140 l90 140`} stroke="#234550" strokeWidth={14} fill="none" />)}
  </Capa>
  <Capa v={v} q={0.48}>
    <path d="M-1500 -560 L-640 -470 L-560 560 H-1500 Z" fill="#D8A566" /><path d="M-640 -470 L-560 560 L-500 560 L-590 -462 Z" fill="#8D6238" />
    <path d="M-500 -250 L-170 -330 L60 -240 L90 560 H-470 Z" fill="#E3B676" /><path d="M-170 -330 L60 -240 L90 560 H-130 Z" fill="#C4925A" />
    {Array.from({ length: 46 }, (_, i) => { const a = i < 16, x = a ? -1020 + random(`hx${i}`) * 400 : -470 + random(`hx${i}`) * 520, y = -400 + random(`hy${i}`) * 820, r = 11 + random(`hr${i}`) * 17; return <g key={i} transform={`translate(${x} ${y}) rotate(${random(`ht${i}`) * 180})`}><path d={`M${-r} 0 Q${-r} ${-r * 0.9} 0 ${-r * 0.8} Q${r * 1.2} ${-r * 0.7} ${r} ${r * 0.2} Q${r * 0.6} ${r * 0.9} ${-r * 0.3} ${r * 0.7} Z`} fill={HC[i % 6]} /><path d={`M${-r} 0 Q${-r * 0.2} ${r * 0.5} ${r} ${r * 0.2} Q${r * 0.6} ${r * 0.9} ${-r * 0.3} ${r * 0.7} Z`} fill="#000" opacity={0.18} /></g>; })}
    {gente && <g transform="translate(-470 60) scale(.72)"><Lejano x={0} y={-60 - (f % 400) * 0.3} c="#B9574E" f={f} /></g>}
    <path d="M-1500 330 H900 V900 H-1500 Z" fill="#2C4F86" /><path d="M-1500 330 H900" stroke="#5E8AC9" strokeWidth={14} />{[-900, -560, -220, 120].map((x) => <path key={x} d={`M${x} 336 L${x * 1.3} 900`} stroke="#234070" strokeWidth={8} />)}
  </Capa>
  <rect width={1080} height={1920} fill="#4A7F8C" opacity={0.3} />
  <Capa v={v} q={0.62}>{[-620, -210, 200].map((x, i) => <g key={x} transform={`translate(${x} ${-860 + i * 14}) rotate(${1.6 * Math.sin(f / 50 + i)})`}><path d="M0 -700 V0" stroke="#1B2F3A" strokeWidth={9} /><path d="M-66 44 Q-58 -14 0 -18 Q58 -14 66 44 Z" fill="#F0B429" /><path d="M10 -17 Q58 -14 66 44 H30 Q34 0 10 -17 Z" fill="#B87F14" /><ellipse cy={44} rx={66} ry={13} fill="#FFF6D0" /><path d="M-66 44 H66 L330 1100 H-330 Z" fill="#FFF0B8" opacity={0.1} /></g>)}</Capa>
</g>;
/** Cazo de resina visto de lado: panza, labio y hueco para los dedos. Origen = labio, en la cara del tablero. */
const Cazo: React.FC<{ s: number; g?: number; c: string; o: string }> = ({ s, g = 1, c, o }) => { const p = W(s); return <g transform={`translate(${p.x} ${p.y}) rotate(-30) scale(${g})`}><path d="M12 -40 Q-22 -38 -42 -12 Q-50 2 -40 8 Q-30 12 -24 4 L-16 -2 L-4 34 Q0 50 14 52 Z" fill={c} /><path d="M-24 4 L-16 -2 L-4 34 Q0 50 14 52 L14 20 Q-2 14 -8 -4 Z" fill={o} /><path d="M6 -32 Q-16 -30 -32 -10" stroke="#fff" strokeWidth={7} opacity={0.6} strokeLinecap="round" fill="none" /></g>; };
const Taco: React.FC<{ s: number; c: string; o: string; g?: number }> = ({ s, c, o, g = 1 }) => { const p = W(s); return <g transform={`translate(${p.x} ${p.y}) rotate(-30) scale(${g})`}><path d="M12 -22 L-20 -14 Q-36 -6 -30 6 L-10 16 L12 22 Z" fill={c} /><path d="M-31 2 L-10 16 L12 22 L12 8 Q-12 6 -31 2 Z" fill={o} /><path d="M-18 -11 L6 -17" stroke="#fff" strokeWidth={5} opacity={0.6} strokeLinecap="round" /></g>; };
const BOR: [number, number][] = [[-0.9, 0], [7, 0]];
const cara = (a: number, b: number, n0: number, n1: number) => poli([[a, n0], [b, n0], [b, n1], [a, n1]]) + " Z";
export const Tablero: React.FC<{ k?: number; pie2?: number; sombra?: React.ReactNode }> = ({ k = 1, pie2 = 0.24, sombra }) => { const V = "#7C5BD0", VO = "#4E3593"; return <g>
  <defs><clipPath id="ro-pared"><path d={`${poli(BOR)} L9000 -4000 L9000 4000 L300 4000 Z`} /></clipPath></defs>
  <path d={`${poli(BOR)} L9000 -4000 L9000 4000 L300 4000 Z`} fill="#D9A765" />
  <g clipPath="url(#ro-pared)">{Array.from({ length: 24 }, (_, q) => { const i = Math.floor(q / 4), j = q % 4; return <g key={q}><path d={cara(-1 + i * 1.22, 0.2 + i * 1.22, -j * 1.1, -(j + 1) * 1.1)} fill={["#E8BD80", "#DFB073", "#E4B679", "#D8A768"][(i * 3 + j) % 4]} />{[0.22, 0.47, 0.71, 0.93].map((a, m) => <path key={m} d={poli([[-1 + i * 1.22, -j * 1.1 - a], [-0.4 + i * 1.22, -j * 1.1 - a - 0.05], [0.2 + i * 1.22, -j * 1.1 - a]])} stroke="#B98549" strokeWidth={4} fill="none" opacity={0.45} />)}<path d={cara(-1 + i * 1.22, 0.2 + i * 1.22, -j * 1.1, -(j + 1) * 1.1)} fill="none" stroke="#8F6231" strokeWidth={6} /></g>; })}
    {Array.from({ length: 70 }, (_, i) => { const p = W(-0.8 + Math.floor(i / 5) * 0.3, -0.16 - (i % 5) * 0.27 - (Math.floor(i / 5) % 2) * 0.13); return <circle key={i} cx={p.x} cy={p.y} r={6.5} fill="#7A5228" />; })}
    {[[0.62, -0.62, "#E2574C", "#A93830"], [1.42, -0.86, "#3E86C8", "#275E93"], [2.1, -0.6, "#F0B429", "#B37F12"], [-0.34, -0.72, "#3DA78A", "#25735D"], [3, -0.95, "#F58DA5", "#C05B76"]].map(([s, n, c, o], i) => { const p = W(s as number, n as number); return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${-34 + i * 21}) scale(${1.1 + (i % 2) * 0.4})`}><path d="M-58 10 Q-52 -34 0 -36 Q56 -34 60 6 Q40 40 0 38 Q-46 40 -58 10 Z" fill={c as string} /><path d="M-58 10 Q-20 20 0 16 Q36 18 60 6 Q40 40 0 38 Q-46 40 -58 10 Z" fill={o as string} /><path d="M-38 -12 Q-20 -26 6 -26" stroke="#fff" strokeWidth={7} opacity={0.5} strokeLinecap="round" fill="none" /><circle r={6} cy={-4} fill={o as string} /></g>; })}
    {(() => { const a = W(0.98, -0.25), b = W(1.5, -0.42), c = W(0.92, -0.78), d = W(1.14, -0.5); return <g><path d={`M${a.x} ${a.y} L${b.x} ${b.y} L${d.x} ${d.y} Z`} fill="#F3ECDF" /><path d={`M${a.x} ${a.y} L${d.x} ${d.y} L${c.x} ${c.y} Z`} fill="#A59A8A" /><path d={`M${b.x} ${b.y} L${d.x} ${d.y} L${c.x} ${c.y} Z`} fill="#CFC5B4" /></g>; })()}
    {sombra}
    <path d={poli(BOR)} stroke="#FFE7B8" strokeWidth={22} fill="none" opacity={0.9} /></g>
  {[LAR * k, META * k].map((s) => [0, 1].map((i) => { const p = W(s + 0.02 + i * 0.05, -0.1 - i * 0.06); return <ellipse key={`${s}${i}`} cx={p.x} cy={p.y} rx={36 - i * 10} ry={22 - i * 5} fill="#fff" opacity={0.55 - i * 0.15} />; }))}
  <Cazo s={LAR * k} c={V} o={VO} /><Cazo s={META * k} c={V} o={VO} g={1.1} /><Taco s={0} c={V} o={VO} g={1.15} /><Taco s={pie2 * k} c={V} o={VO} /><Taco s={-0.42} c="#3DA78A" o="#25735D" /><Taco s={3.1} c="#E2574C" o="#A93830" />
</g>; };
/** Colchoneta, cubo de magnesio, botella y cepillo. `h` = hundimiento de la lona en x. */
export const Lona: React.FC<{ hx?: number; h?: number }> = ({ hx = -300, h = 0 }) => <g><path d={`M-3000 ${SG} H${hx - 190} Q${hx - 90} ${SG} ${hx - 60} ${SG + 34 * h} Q${hx + 20} ${SG + 46 * h} ${hx + 90} ${SG + 34 * h} Q${hx + 120} ${SG} ${hx + 220} ${SG} H3000 V1900 H-3000 Z`} fill="#3567B0" /><path d={`M-3000 ${SG} H${hx - 190} Q${hx - 90} ${SG} ${hx - 60} ${SG + 34 * h} Q${hx + 20} ${SG + 46 * h} ${hx + 90} ${SG + 34 * h} Q${hx + 120} ${SG} ${hx + 220} ${SG} H3000`} stroke="#7FB0F0" strokeWidth={14} fill="none" /><path d={`M-3000 ${SG + 128} H3000`} stroke="#264E8C" strokeWidth={10} /><rect x={-3000} y={SG + 132} width={6000} height={1400} fill="#2A5596" />{[-1100, -520, 60].map((x) => <path key={x} d={`M${x} ${SG + 6} V${SG + 124}`} stroke="#264E8C" strokeWidth={8} />)}
  <g transform={`translate(-905 ${SG})`}><path d="M-60 -92 H60 L50 0 H-50 Z" fill="#E9E3D4" /><path d="M12 -92 H60 L50 0 H10 Z" fill="#B9B19E" /><ellipse cy={-92} rx={60} ry={15} fill="#fff" /><path d="M-54 -60 H54" stroke="#E2574C" strokeWidth={10} /><path d="M20 -96 L74 -170" stroke="#8D6238" strokeWidth={13} strokeLinecap="round" /><path d="M58 -150 L92 -196" stroke="#F3ECDF" strokeWidth={26} strokeLinecap="round" /></g></g>;
