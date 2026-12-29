// E147 · los dos mundos con las MISMAS posiciones (para saltar de roca a roco sin mover la cámara), las posturas y la cámara.
import React from "react";
import { staticFile } from "remotion";
import { Muro, Colchoneta, GS, NA, Presa } from "../Altos/muro";
import type { Postura } from "../Giro/Espalda";
import { mix, sv, T, AM } from "../Toca/piezas";
import M from "./mundo.json";
export const APOYOS = M.apoyos.map(([x, y]) => ({ x, y })), MANOS = M.manos.map(([x, y]) => ({ x, y }));
const img = (n: string) => staticFile(`piezas/marcas/${n}`);
export { img };
/** Goma del apoyo i (0–3). o = opacidad. */
export const GomaApoyo: React.FC<{ i: number; o?: number }> = ({ i, o = 1 }) => o <= 0 ? null : <image href={img(`goma-${i}.png`)} x={APOYOS[i].x - 100} y={APOYOS[i].y - 100} width={200} height={200} opacity={o} />;
/** Colchonetas de bloque y hierba al pie. */
const Pie: React.FC = () => <g><path d="M-900 1800 Q-200 1764 500 1790 T2000 1778 V3000 H-900 Z" fill="#6E8F5F" /><path d="M-900 1800 Q-200 1764 500 1790 T2000 1778" stroke="#93B27C" strokeWidth={14} fill="none" />{Array.from({ length: 40 }, (_, i) => <path key={i} d={`M${-500 + i * 52} ${1796 + (i % 5) * 5} q-6 -26 -14 -34 M${-500 + i * 52} ${1796 + (i % 5) * 5} q4 -28 12 -38`} stroke="#5B7A4E" strokeWidth={6} strokeLinecap="round" fill="none" />)}
  {[[110, "#2F6F8F", "#25576F"], [560, "#C2553F", "#98402F"]].map(([x, c, s]) => <g key={x as number}><path d={`M${x} 1760 h430 l26 40 h-482 Z`} fill={c as string} /><rect x={(x as number) - 26} y={1800} width={482} height={64} rx={10} fill={s as string} /><path d={`M${(x as number) + 90} 1760 l-14 104 M${(x as number) + 340} 1760 l14 104`} stroke="#1B2230" strokeWidth={16} opacity={0.55} /></g>)}</g>;
export const RocaM: React.FC<{ goma?: number | number[]; children?: React.ReactNode }> = ({ goma = 1, children }) => <g><g transform={`translate(0 ${2 * M.roca[1] + 1}) scale(1 -1)`}><image href={img("roca.jpg")} x={M.roca[0]} y={M.roca[1]} width={M.roca[2]} height={M.roca[3]} /></g><image href={img("roca.jpg")} x={M.roca[0]} y={M.roca[1]} width={M.roca[2]} height={M.roca[3]} /><image href={img("roca-tiza.png")} x={M.tiza[0]} y={M.tiza[1]} width={M.tiza[2]} height={M.tiza[3]} />{[0, 1, 2, 3].map((i) => <GomaApoyo key={i} i={i} o={Array.isArray(goma) ? goma[i] : goma} />)}<Pie />{children}</g>;
/** El mismo bloque en el rocódromo: presas ámbar donde había manos y apoyos. */
export const RocoM: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><Muro otras={false} /><Colchoneta />{M.limpias.map(([x, y], i) => <Presa key={i} x={x} y={y} c={GS[0]} s={GS[1]} o={GS[2]} w={0.85} pie />)}
  {MANOS.map((p, i) => <g key={i}><Presa x={p.x} y={p.y + 8} c={NA[0]} s={NA[1]} o={NA[2]} w={1.1} /><g fill="#fff"><path d={`M${p.x - 60} ${p.y - 6} q30 -14 60 -10 t58 8 q4 16 -28 18 t-60 0 q-32 -2 -30 -16 Z`} opacity={0.85} /><ellipse cx={p.x - 30} cy={p.y - 34} rx={32} ry={12} opacity={0.5} /><ellipse cx={p.x + 34} cy={p.y - 32} rx={24} ry={9} opacity={0.4} /></g></g>)}
  {APOYOS.map((p, i) => <g key={i}><Presa x={p.x} y={p.y + 8} c={NA[0]} s={NA[1]} o={NA[2]} w={0.92} pie /><GomaApoyo i={i} /></g>)}{children}</g>;
/** Colgada, buscando los pies. k = fase del pataleo. */
export const busca = (f: number): Postura => { const a = Math.sin(f / 4.2), b = Math.sin(f / 4.2 + 2.1); return { cadera: { x: 540 + 5 * a, y: 1098 }, incl: 2.5 * a, manoD: { x: 655, y: 692 }, manoI: { x: 415, y: 724 }, pieD: { x: 606 + 24 * a, y: 1372 - 26 * b }, pieI: { x: 502 + 20 * b, y: 1384 + 18 * a }, puntaD: 24 + 14 * b, puntaI: 24 - 14 * a, codoD: 1, codoI: -1, mira: -1 }; };
export const PISA12: Postura = { cadera: { x: 548, y: 1092 }, incl: 0, manoD: { x: 655, y: 692 }, manoI: { x: 415, y: 724 }, pieD: { x: 704, y: 1324 }, pieI: { x: 400, y: 1390 }, puntaD: 0, puntaI: 0, codoD: 1, codoI: -1, mira: 1 };
export const PISA34: Postura = { cadera: { x: 572, y: 896 }, incl: 0, manoD: { x: 610, y: 488 }, manoI: { x: 415, y: 724 }, pieD: { x: 728, y: 1070 }, pieI: { x: 444, y: 1180 }, puntaD: 0, puntaI: 0, codoD: 1, codoI: -1, mira: 1 };
type XY = { x: number; y: number };
const pt = (a: XY, b: XY, t: number, alza = 0): XY => ({ x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) - alza * Math.sin(Math.PI * t) });
/** Mezcla de posturas con cada extremidad a su ritmo (0–1). */
export const mezcla = (a: Postura, b: Postura, t: { c: number; mD?: number; mI?: number; pD?: number; pI?: number }): Postura => ({ ...b, cadera: pt(a.cadera, b.cadera, sv(t.c)), incl: mix(a.incl, b.incl, sv(t.c)), manoD: pt(a.manoD, b.manoD, sv(t.mD ?? t.c), 20), manoI: pt(a.manoI, b.manoI, sv(t.mI ?? t.c)), pieD: pt(a.pieD, b.pieD, sv(t.pD ?? t.c), 34), pieI: pt(a.pieI, b.pieI, sv(t.pI ?? t.c), 34), puntaD: mix(a.puntaD ?? 0, b.puntaD ?? 0, sv(t.pD ?? t.c)), puntaI: mix(a.puntaI ?? 0, b.puntaI ?? 0, sv(t.pI ?? t.c)), mira: t.c > 0.3 ? b.mira : a.mira });
/** Aro numerado que se dibuja. */
export const Aro: React.FC<{ x: number; y: number; r?: number; k: number; c?: string; n?: string }> = ({ x, y, r = 78, k, c = AM, n }) => k <= 0 ? null : <g fill="none"><circle cx={x} cy={y} r={r} stroke={T} strokeWidth={24} opacity={0.75 * Math.min(1, k * 2)} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} transform={`rotate(-90 ${x} ${y})`} /><circle cx={x} cy={y} r={r} stroke={c} strokeWidth={13} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} transform={`rotate(-90 ${x} ${y})`} />{n && k > 0.6 && <g transform={`translate(${x + r * 0.78} ${y - r * 0.78}) scale(${sv((k - 0.6) / 0.4)})`}><circle r={33} fill={c} stroke={T} strokeWidth={7} /><text y={15} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={44} fill={T}>{n}</text></g>}</g>;
