// E152 · desplome de caliza sobre un valle, al final de la tarde; cuerda, chapas y las personas. Todo a escala (fisica.ts).
import React from "react";
import { useCurrentFrame } from "remotion";
import { anillo, Muneco, type Pos } from "../Sexta/Muneco";
import { Cuerda, curva, Freno, Ocho, T } from "../Sexta/mundo";
import type { Gesto } from "../Giro/Espalda";
import { col as mezclaCol } from "../Tablero/comun";
import { CHAPAS, LAR, MOS, SUELO, W } from "./fisica";
export const RO = "#FF4D3D", VE = "#35C97A", AM = "#FFC83D";
export const pt = (s: number, n = 0) => { const p = W(s, n); return `${p.x.toFixed(1)} ${p.y.toFixed(1)}`; };
export const poli = (l: [number, number][]) => l.map(([s, n], i) => `${i ? "L" : "M"}${pt(s, n)}`).join(" ");
// borde de la roca: irregular, pero a ras de la pared donde apoyan manos y pies
export const BORDE: [number, number][] = [[-5.4, -0.1], [-4.6, 0.05], [-3.9, -0.03], [-3.1, 0.06], [-2.5, -0.02], [-1.7, 0.05], [-1.1, -0.03], [-0.6, 0.01], [-0.2, 0], [0.5, 0], [0.9, -0.03], [1.3, 0.01], [1.6, 0], [2, -0.01], [2.4, 0.06], [3, -0.02], [3.7, 0.09], [4.4, 0], [5.2, 0.1], [7, 0], [9, 0.05]];
/** Canto natural donde apoya una mano o un pie. */
export const Canto: React.FC<{ s: number; g?: number }> = ({ s, g = 1 }) => { const p = W(s); return <g transform={`translate(${p.x} ${p.y}) rotate(-30) scale(${g})`}><path d="M10 -12 L-20 -9 Q-30 -5 -26 2 L-12 9 L12 24 Z" fill="#E9BE8C" /><path d="M-27 1 L-12 9 L12 24 L12 12 L-8 2 Z" fill="#8E5B38" /><path d="M-19 -9 L6 -12" stroke="#FFF3E0" strokeWidth={5} strokeLinecap="round" opacity={0.9} /></g>; };
export const Chapa: React.FC<{ s: number }> = ({ s }) => { const p = W(s), m = MOS(s); return <g><path d={`M${p.x + 6} ${p.y - 12} l-16 6 l-2 18 l12 2 Z`} fill="#A9B4C0" stroke="#5B6878" strokeWidth={3} /><g transform={`translate(${m.x} ${m.y})`}><ellipse cy={-62} rx={8} ry={16} fill="none" stroke="#DDE4EB" strokeWidth={5} /><rect x={-6} y={-54} width={13} height={34} rx={4} fill="#7A55D6" /><path d="M0 -24 q11 0 10 13 q-1 18 -10 18 q-9 0 -10 -18 q-1 -13 10 -13 Z" fill="none" stroke="#98A4B2" strokeWidth={7} /><path d="M0 -24 q11 0 10 13 q-1 18 -10 18 q-9 0 -10 -18 q-1 -13 10 -13 Z" fill="none" stroke="#EEF2F6" strokeWidth={3.5} /></g></g>; };
export const Fondo: React.FC<{ px?: number }> = ({ px = 0 }) => <g>
  <defs><linearGradient id="pl-c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4F8FC6" /><stop offset=".55" stopColor="#A9D3E4" /><stop offset="1" stopColor="#FBE3BE" /></linearGradient></defs>
  <rect x={-6000} y={-4200} width={12000} height={5400} fill="url(#pl-c)" /><rect x={-6000} y={1190} width={12000} height={3000} fill="#8FB58A" />
  <g transform={`translate(${px} 0)`}><g fill="#fff" opacity={0.75}><path d="M-1500 -820 q60 -90 170 -60 q60 -80 170 -30 q110 -10 120 90 Z" /><path d="M-760 -1500 q50 -70 140 -50 q60 -60 150 -10 q90 0 90 60 Z" /></g>
    <path d="M-4000 800 L-2700 120 L-2250 420 L-1650 -60 L-1180 330 L-760 130 L-200 620 L900 400 V1500 H-4000 Z" fill="#8FB3C9" /><path d="M-1650 -60 L-1180 330 L-1330 380 L-1500 210 L-1610 330 L-1760 90 Z M-2700 120 L-2250 420 L-2480 440 L-2640 300 Z" fill="#B9D0DC" />
    <path d="M-4000 1120 L-2900 700 L-2000 980 L-1300 660 L-500 1000 L900 800 V1700 H-4000 Z" fill="#6F9E93" /></g>
  <path d="M-4000 1330 Q-2400 1080 -1200 1290 T900 1260 V2400 H-4000 Z" fill="#4F8270" />
  {[-2300, -1980, -1500, -1290, -900, -690].map((x, i) => <g key={x} transform={`translate(${x} ${1310 + (i % 3) * 40}) scale(${0.8 + (i % 3) * 0.25})`}><path d="M0 -190 L58 -70 H32 L74 10 H-74 L-32 -70 H-58 Z" fill="#2F5E52" /><path d="M0 -190 L-58 -70 H-32 L-74 10 H-20 Z" fill="#3D7464" /></g>)}
</g>;
/** `k` = talla de quien escala: su canto de mano queda a su altura (ella es más baja). */
export const Roca: React.FC<{ k?: number; /** E156: altura (m) de la presa siguiente */ meta?: number }> = ({ k = 1, meta = LAR + 0.75 }) => <g>
  <path d={`${poli(BORDE)} L9000 -4000 L9000 4000 Z`} fill="#C98B57" />
  <path d={`${poli(BORDE)} ${poli([...BORDE].reverse().map(([s, n], i) => [s, n - 0.17 - (i % 3) * 0.05] as [number, number])).replace("M", "L")} Z`} fill="#E0A870" />
  {[[-3.4, 0.5], [-1.4, 0.7], [0.55, 0.6], [2.6, 0.8], [4.6, 0.6]].map(([s, h], i) => <path key={i} d={poli([[s, -0.24], [s + h * 0.5, -0.9], [s + h, -1.15], [s + h * 0.7, -1.9], [s - 0.1, -1.6], [s - 0.25, -0.7]]) + " Z"} fill={i % 2 ? "#B87845" : "#D69A64"} opacity={0.75} />)}
  {[-2.9, -1.95, -0.85, 0.42, 1.34, 2.2, 3.3, 4.1].map((s, i) => <path key={s} d={poli([[s, -0.02], [s - 0.07, -0.3], [s + 0.06, -0.55], [s - 0.05, -0.95 - (i % 3) * 0.3]])} stroke="#8E5B38" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />)}
  {[[-2.3, -0.5], [-0.25, -0.38], [0.75, -0.42], [1.95, -0.5], [2.85, -0.36], [3.6, -0.6]].map(([s, n], i) => { const p = W(s, n); return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(-34)`}><ellipse rx={30 + (i % 2) * 14} ry={17} fill="#7E4E30" /><ellipse cy={7} rx={24 + (i % 2) * 12} ry={9} fill="#A4693F" /></g>; })}
  {/* chorreras grises */}
  {[1.5, 2.7, -1.2].map((s, i) => <path key={i} d={poli([[s + 0.9, -0.3], [s + 0.3, -0.42], [s - 0.5, -0.36]])} stroke="#9AA3A8" strokeWidth={26} opacity={0.45} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
  {/* magnesio donde se agarra */}
  {[[LAR * k, 0.9], [meta, 0.6], [0.86, 0.5]].map(([s, o], i) => { const p = W(s, -0.07); return <ellipse key={i} cx={p.x} cy={p.y} rx={40} ry={24} fill="#fff" opacity={0.45 * o} />; })}
  <Canto s={LAR * k} g={1.5} /><Canto s={0} /><Canto s={0.24 * k} g={0.9} /><Canto s={meta} g={meta === LAR + 0.75 ? 1 : 1.5} /><Canto s={0.86} g={0.8} /><Canto s={-0.85} g={0.9} /><Canto s={-1.5} /><Canto s={2.95} g={0.9} />
  {[...CHAPAS, 2.8].map((s) => <Chapa key={s} s={s} />)}
</g>;
export const Suelo: React.FC = () => <g><path d={`M-4000 ${SUELO - 4} Q-1400 ${SUELO - 16} -600 ${SUELO} T2600 ${SUELO - 30} V4200 H-4000 Z`} fill="#A98256" /><path d={`M-4000 ${SUELO - 4} Q-1400 ${SUELO - 16} -600 ${SUELO} T2600 ${SUELO - 30}`} stroke="#CFAA78" strokeWidth={18} fill="none" />{[-1500, -1120, -260, 240, 620].map((x, i) => <g key={x} transform={`translate(${x} ${SUELO + 30 + (i % 2) * 60})`}><path d="M-60 14 Q-50 -26 -6 -30 Q44 -26 58 14 Z" fill="#8A6844" /><path d="M-60 14 Q-50 -26 -6 -30 Q10 -10 -10 14 Z" fill="#C29A6A" /></g>)}{[-1800, -900, 60].map((x) => <path key={x} d={`M${x} ${SUELO} q-14 -60 -34 -72 M${x} ${SUELO} q0 -70 8 -92 M${x} ${SUELO} q16 -50 40 -62`} stroke="#5C8A4E" strokeWidth={9} fill="none" strokeLinecap="round" />)}</g>;
/** Reparto de este vídeo. */
export const EL = { top: "#8C4FA3", topS: "#643574", piel: "#B9794E", pielS: "#8F5834", malla: "#33475B", mallaS: "#233342", pelo: "#201713", peloL: "#4A352A" };
export const ELLA = { top: "#2F8F83", topS: "#1F665D", piel: "#EBC3A0", pielS: "#C9966F", malla: "#5B3B52", mallaS: "#412839", pelo: "#A2542B", peloL: "#C97943" };
export const rojo = (c: typeof EL, r: number) => r <= 0 ? c : { ...c, piel: mezclaCol(c.piel, "#E5452F", r * 0.55), pielS: mezclaCol(c.pielS, "#A92A1B", r * 0.55) };
/** Escalador con su nudo y la cuerda hasta la chapa; de ahí baja por las demás hasta quien asegura. `r` 0–1 = brazos cargados. */
export const Cordada: React.FC<{ p: Pos; g?: Gesto; q?: "el" | "ella"; r?: number; tensa?: number; ase?: Pos; gAse?: Gesto; cae?: number; /** otra camiseta */ ropa?: Partial<typeof EL> }> = ({ p, g = "esfuerzo", q = "el", r = 0, tensa = 0, ase, gAse = "normal", cae, ropa }) => {
  const n = anillo(q, p), m = MOS(CHAPAS[0]), otra = q === "el" ? "ella" : "el", s = 1 - tensa;
  const arriba = curva([[m.x, m.y], [m.x + (n.x - m.x) * 0.3, m.y + (n.y - m.y) * 0.3 + 46 * s], [m.x + (n.x - m.x) * 0.7, m.y + (n.y - m.y) * 0.7 + 64 * s], [n.x + 8, n.y - 22]]);
  const f = ase && anillo(otra, ase), h = ase?.mI, u = MOS(CHAPAS[2]);
  return <g>
    <Cuerda d={`M${CHAPAS.map((c) => { const k = MOS(c); return `${k.x} ${k.y}`; }).join(" L")}`} />
    {ase && f && h && <><Cuerda d={curva([[u.x, u.y], [h.x + (u.x - h.x) * 0.5, (u.y + h.y) / 2 + 40], [h.x, h.y + 6], [f.x + 12, f.y - 18]])} />
      <g transform={`translate(${ase.cad.x - 260} ${SUELO - 2})`}>{[0, 1, 2].map((i) => <Cuerda key={i} d={`M${-80 + i * 6} ${-6 - i * 14} q-17 -8 0 -14 H${76 - i * 7} q19 6 2 14`} />)}</g>
      <Muneco q={otra} p={ase} g={gAse} col={q === "el" ? ELLA : EL} sinGorro entre={<><Cuerda d={curva([[ase.cad.x - 186, SUELO - 12], [ase.cad.x - 90, SUELO - 40], [ase.mD.x - 8, ase.mD.y + 50], [ase.mD.x + 2, ase.mD.y - 4], [f.x - 4, f.y + 44], [f.x + 10, f.y + 16]])} /><Freno p={f} a={ase.t} /></>} /></>}
    <Muneco q={q} p={p} g={g} cae={cae} col={rojo({ ...(q === "el" ? EL : ELLA), ...ropa }, r)} sinGorro entre={<><Cuerda d={arriba} /><g transform={`translate(${n.x} ${n.y}) scale(.72) translate(${-n.x} ${-n.y})`}><Ocho p={n} a={p.t} /></g></>} />
  </g>; };
/** El tirón dibujado: sale de los dedos hacia fuera de la pared y crece con los kilos. */
export const Tira: React.FC<{ kg: number; z: number; k?: number }> = ({ kg, z, k = 1 }) => { const f = useCurrentFrame(), a = W(LAR + 0.03, 0.13), b = W(LAR + 0.03, 0.13 + (0.1 + (kg - 20) * 0.021) * k), g = Math.atan2(b.y - a.y, b.x - a.x), h = 62 / z, p = (o: number, r = h) => `${b.x + Math.cos(g + o) * r} ${b.y + Math.sin(g + o) * r}`, c = kg >= 32.5 ? RO : kg >= 28.5 ? AM : VE, e = 1 + 0.08 * Math.sin(f / 2.5); if (k <= 0.05) return null; const d = `M${a.x} ${a.y} L${b.x} ${b.y}`, t = `M${p(0)} L${p(2.1)} L${p(-2.1)} Z`; return <g strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={T} strokeWidth={(46 * e) / z} /><path d={t} fill={T} stroke={T} strokeWidth={26 / z} /><path d={d} stroke={c} strokeWidth={(24 * e) / z} /><path d={t} fill={c} stroke={c} strokeWidth={6 / z} /></g>; };
/** Línea que mide del peso a la pared. */
export const Hueco: React.FC<{ d: number; s?: number; k?: number; c: string; z: number; e?: number }> = ({ d, s = 0.9, k = 1, c, z, e = 1 }) => { const a = W(s, d), b = W(s, 0.01), f = useCurrentFrame(); if (k <= 0) return null; const A = { x: a.x * e, y: a.y * e }, B = { x: (a.x + (b.x - a.x) * k) * e, y: (a.y + (b.y - a.y) * k) * e }, w = 24 / z; return <g strokeLinecap="round"><path d={`M${A.x} ${A.y} L${B.x} ${B.y}`} stroke={T} strokeWidth={w * 1.9} /><path d={`M${A.x} ${A.y} L${B.x} ${B.y}`} stroke={c} strokeWidth={w} /><circle cx={A.x} cy={A.y} r={(30 + 3 * Math.sin(f / 4)) / z} fill={c} stroke={T} strokeWidth={10 / z} /></g>; };
