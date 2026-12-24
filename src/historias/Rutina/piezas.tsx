// E143 · barra de dominadas, dominada y sala propia (pared terracota, colchoneta azul).
import React from "react";
import { Espalda, type Gesto } from "../Giro/Espalda";
import { Madera, Tono } from "../Cincuenta/sala";
import { SUELO } from "../Cincuenta/comun";
export const BY = 540;
/** Barra de dominadas anclada a la pared. */
export const Barra: React.FC = () => <g>{[-300, 300].map((x) => <g key={x}><rect x={540 + x - 26} y={BY - 90} width={52} height={120} rx={10} fill="#39424F" /><rect x={540 + x - 9} y={BY - 40} width={18} height={50} fill="#8A95A8" /></g>)}<rect x={225} y={BY - 2} width={660} height={26} rx={13} fill="#0B1A23" opacity={0.4} /><rect x={225} y={BY - 14} width={630} height={26} rx={13} fill="#C6D0DA" /><rect x={235} y={BY - 11} width={610} height={7} rx={3} fill="#fff" opacity={0.7} /></g>;
/** Dominada: t 0 = colgada, 1 = barbilla por encima. */
export const Dominada: React.FC<{ t: number; q?: "el" | "ella"; g?: Gesto }> = ({ t, q = "ella", g = "esfuerzo" }) => { const y = BY + 424 - 236 * t; return <Tono q={q}><Espalda gesto={g} corto={q === "el"} p={{ cadera: { x: 540, y }, incl: 0, manoD: { x: 540 + 118, y: BY - 4 }, manoI: { x: 540 - 118, y: BY - 4 }, codoD: 1, codoI: -1, pieD: { x: 590, y: y + 326 }, pieI: { x: 490, y: y + 332 }, puntaD: 48, puntaI: 48 }} /></Tono>; };
export const Vel: React.FC = () => <g stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.65}>{[[330, 1010, 150], [750, 1040, 130], [430, 1130, 110], [660, 1150, 120]].map(([x, y, h], i) => <path key={i} d={`M${x} ${y} v${h}`} />)}</g>;
/** Sala de esta sesión: distinta de la de «Te faltan dos minutos». */
export const Sala: React.FC = () => <g>
  <defs><Madera /><linearGradient id="ru-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8C4A3E" /><stop offset="1" stopColor="#55282A" /></linearGradient><radialGradient id="ru-l"><stop offset="0" stopColor="#FFD9A0" stopOpacity={0.5} /><stop offset="1" stopColor="#FFD9A0" stopOpacity={0} /></radialGradient></defs>
  <rect x={-1600} y={-1200} width={4400} height={2900} fill="url(#ru-w)" />{Array.from({ length: 10 }, (_, j) => <g key={j}><path d={`M-1600 ${-900 + j * 280} H2800`} stroke="#47201F" strokeWidth={5} opacity={0.45} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${-1500 + i * 480 + (j % 2) * 240} ${-900 + j * 280} v280`} stroke="#47201F" strokeWidth={5} opacity={0.3} />)}</g>)}
  <ellipse cx={540} cy={720} rx={1000} ry={980} fill="url(#ru-l)" />
  <rect x={-1600} y={SUELO} width={4400} height={1200} fill="#23506E" /><rect x={-1600} y={SUELO} width={4400} height={30} fill="#3C7BA3" />
</g>;
