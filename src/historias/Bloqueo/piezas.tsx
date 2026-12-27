// E146 · test del bloqueo: sala con ventanal, barra larga y las dos figuras de espaldas (reparto propio).
import React from "react";
import { fuenteTitulo } from "../../tema";
import { Espalda, type Gesto } from "../Giro/Espalda";
import { AM, RO, T, VE } from "../Cincuenta/comun";
import { BY } from "../Rutina/piezas";
export { AM, RO, T, VE };
const PISO = 1330;
const TONO = { el: ["#5B6FD6", "#3F4FA6", "#2B2F3A", "#1E2129", "#8A5A3C", "#6B432B", "#17110D"], ella: ["#E4674F", "#B4452F", "#3A3F6B", "#2A2E52", "#E3AE84", "#C48A60", "#B5532A"] } as const;
export type Q = keyof typeof TONO;
/** Bloqueo: t 1 = barbilla por encima de la barra, 0 = brazos estirados. tb = temblor. */
export const Bloqueo: React.FC<{ q: Q; x?: number; t?: number; g?: Gesto; tb?: number }> = ({ q, x = 540, t = 1, g = "esfuerzo", tb = 0 }) => { const c = TONO[q], y = BY + 424 - 252 * t;
  return <g style={{ "--e-top": c[0], "--e-topS": c[1], "--e-malla": c[2], "--e-mallaS": c[3], "--e-piel": c[4], "--e-pielS": c[5], "--e-pelo": c[6] } as React.CSSProperties}><Espalda gesto={g} corto={q === "el"} p={{ cadera: { x: x + tb, y }, incl: tb / 5, manoD: { x: x + 118, y: BY - 4 }, manoI: { x: x - 118, y: BY - 4 }, codoD: 1, codoI: -1, pieD: { x: x + 50 + tb * 2, y: y + 326 }, pieI: { x: x - 50 + tb * 2, y: y + 332 }, puntaD: 48, puntaI: 48 }} />{tb !== 0 && <g stroke={RO} strokeWidth={12} strokeLinecap="round" fill="none">{[-1, 1].map((s) => <path key={s} d={`M${x + s * 215} ${BY + 60} q${s * 26} 34 0 68 M${x + s * 255} ${BY + 50} q${s * 32} 44 0 88`} />)}</g>}</g>; };
export const Sala: React.FC = () => <g><defs><linearGradient id="bq-w" x2="0" y2="1"><stop stopColor="#3E6B63" /><stop offset="1" stopColor="#274843" /></linearGradient><linearGradient id="bq-v" x2="0" y2="1"><stop stopColor="#F6C98B" /><stop offset="1" stopColor="#E89A6C" /></linearGradient></defs>
  <rect x={-1600} y={-1200} width={4400} height={2900} fill="url(#bq-w)" />
  {[-560, 20, 600, 1180].map((x) => <g key={x}><rect x={x} y={-700} width={500} height={1560} rx={18} fill="#1D3632" /><rect x={x + 22} y={-678} width={456} height={1516} rx={8} fill="url(#bq-v)" /><path d={`M${x + 22} 700 L${x + 130} 560 L${x + 220} 640 L${x + 340} 500 L${x + 478} 660 V838 H${x + 22} Z`} fill="#C97B5F" /><path d={`M${x + 250} -678 V838 M${x + 22} 80 H${x + 478}`} stroke="#1D3632" strokeWidth={16} /></g>)}
  <rect x={-1600} y={-1200} width={4400} height={2900} fill="#1C2B33" opacity={0.42} />
  <rect x={-1600} y={PISO} width={4400} height={1500} fill="#C98B3A" /><rect x={-1600} y={PISO} width={4400} height={30} fill="#E8B062" /><g transform={`translate(215 ${PISO + 30})`}><rect x={-120} y={-190} width={240} height={200} rx={16} fill="#D8A35E" /><path d="M-106 -180 h212" stroke="#FFE0AE" strokeWidth={8} strokeLinecap="round" /><rect x={-45} y={-130} width={90} height={28} rx={14} fill="#5A3618" /></g></g>;
/** Barra larga: caben dos. */
export const BarraL: React.FC = () => <g>{[-140, 540, 1220].map((x) => <g key={x}><rect x={x - 16} y={-1200} width={32} height={1200 + BY} fill="#39424F" /><rect x={x - 26} y={BY - 34} width={52} height={56} rx={10} fill="#4C5767" /></g>)}<rect x={-300} y={BY - 14} width={1680} height={28} rx={14} fill="#C6D0DA" /><rect x={-290} y={BY - 11} width={1660} height={7} rx={3} fill="#fff" opacity={0.75} /></g>;
/** Reloj grande con las dos marcas de la zona media (28 ellas, 36 ellos) sobre 54 s. */
export const Reloj: React.FC<{ s: number; c?: string; x?: number; y?: number; marcas?: boolean; k?: number }> = ({ s, c = AM, x = 540, y = 1470, marcas, k = 1 }) => { const a = (m: number) => (m / 60) * 2 * Math.PI, p = (m: number, r: number) => `${Math.sin(a(m)) * r} ${-Math.cos(a(m)) * r}`; return <g transform={`translate(${x} ${y}) scale(${k})`}><circle r={190} fill={T} stroke="#fff" strokeWidth={12} /><circle r={154} fill="none" stroke="#33404F" strokeWidth={28} /><circle r={154} fill="none" stroke={c} strokeWidth={28} strokeDasharray={`${(s / 60) * 967.6} 2000`} transform="rotate(-90)" />{marcas && [28, 36].map((m) => <g key={m}><path d={`M${p(m, 132)} L${p(m, 214)}`} stroke={T} strokeWidth={26} strokeLinecap="round" /><path d={`M${p(m, 132)} L${p(m, 214)}`} stroke={VE} strokeWidth={13} strokeLinecap="round" /></g>)}<text textAnchor="middle" y={44} fontFamily={fuenteTitulo} fontWeight={800} fontSize={130} fill="#fff">{s}</text></g>; };
