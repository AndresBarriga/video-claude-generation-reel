// E142 · estudio (dos levantadores: 1 min frente a 3 min) y campus (rápido, lento, y quién puede ir sin pies).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Escalador, type Angulos } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
import { Espalda, type Gesto } from "../Giro/Espalda";
import { Tono } from "./sala";
import { Cam, Capa, Num, Pildora, Svg, lerp, pop, suave, EL, SUELO, T, AM, RO, VE, type P } from "./comun";
const PASO = 100, Y0 = 970; // separación real entre listones (~22 cm) y altura del primero
const yR = (i: number) => Y0 - i * PASO;
export const SalaCampus: React.FC = () => <g>
  <defs><linearGradient id="cp-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A4A7C" /><stop offset="1" stopColor="#3C2A50" /></linearGradient><linearGradient id="cp-m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F0C78C" /><stop offset="1" stopColor="#C08A4E" /></linearGradient><radialGradient id="cp-l"><stop offset="0" stopColor="#FFD9A0" stopOpacity={0.5} /><stop offset="1" stopColor="#FFD9A0" stopOpacity={0} /></radialGradient></defs>
  <rect x={-900} y={-1400} width={3000} height={3100} fill="url(#cp-w)" /><ellipse cx={540} cy={600} rx={900} ry={1000} fill="url(#cp-l)" />
  <rect x={-900} y={SUELO} width={3000} height={1200} fill="#2D6B73" /><rect x={-900} y={SUELO} width={3000} height={28} fill="#4B97A0" />
</g>;
/** Panel de campus: listones de madera en un tablero. `pies` = listón ancho abajo para apoyar. */
export const Panel: React.FC<{ x: number; w?: number; pies?: boolean }> = ({ x, w = 470, pies }) => <g transform={`translate(${x} 0)`}>
  <rect x={-w / 2 + 18} y={yR(9) - 60} width={w} height={1130} rx={16} fill="#1C1228" opacity={0.45} /><rect x={-w / 2} y={yR(9) - 80} width={w} height={1130} rx={16} fill="url(#cp-m)" />
  {Array.from({ length: 10 }, (_, i) => <g key={i}><rect x={-w / 2 + 30} y={yR(i) + 12} width={w - 60} height={18} rx={6} fill="#7A4F28" opacity={0.55} /><rect x={-w / 2 + 30} y={yR(i) - 6} width={w - 60} height={24} rx={7} fill="#8F5F33" /><rect x={-w / 2 + 30} y={yR(i) - 8} width={w - 60} height={10} rx={5} fill="#FFE3B4" /></g>)}
  {pies && <g><rect x={-w / 2 + 10} y={1508} width={w - 20} height={34} rx={10} fill="#8F5F33" /><rect x={-w / 2 + 10} y={1504} width={w - 20} height={13} rx={6} fill="#FFE3B4" /></g>}
</g>;
/** u = listón de la mano de arriba (fraccional: la otra mano está en camino al siguiente). */
export const EnPanel: React.FC<{ x: number; u: number; q?: "el" | "ella"; g?: Gesto; f: number; pies?: boolean; cae?: number }> = ({ x, u, q = "el", g = "esfuerzo", f, pies, cae = 0 }) => {
  const n = Math.floor(u), t = u - n, s = t * t * (3 - 2 * t), par = n % 2 === 0, fija = { x: x + (par ? 62 : -62), y: yR(n) + cae }, va = { x: x + (par ? -62 : 62) * (1 + 0.25 * Math.sin(s * Math.PI)), y: lerp(yR(n - 1), yR(n + 1), s) + cae };
  const D = par ? fija : va, I = par ? va : fija, sw = pies ? 0 : Math.sin(u * Math.PI) * 26 + Math.sin(f * 0.2) * 4, c = { x: x + sw * 0.4, y: pies ? yR(n) + 430 - PASO * s : yR(n) + 404 - PASO * s + cae };
  return <Tono q={q}><Espalda gesto={g} corto={q === "el"} p={{ cadera: c, incl: sw / 7, manoD: D, manoI: I, codoD: 1, codoI: -1, pieD: pies ? { x: x + 84, y: 1500 } : { x: c.x + 52 + sw, y: c.y + 322 }, pieI: pies ? { x: x - 84, y: 1500 } : { x: c.x - 52 + sw, y: c.y + 330 }, puntaD: pies ? 0 : 46, puntaI: pies ? 0 : 46 }} /></Tono>;
};
const ARRIBA: Angulos = { torso: 0, cabeza: -6, brazoA: [150, 184], brazoB: [-150, -184], piernaA: [12, 0], piernaB: [-12, 0] }, MEDIO: Angulos = { torso: 0, cabeza: 0, brazoA: [52, 158], brazoB: [-52, -158], piernaA: [12, 0], piernaB: [-12, 0] };
const mez = (t: number): Angulos => { const m = (a: [number, number], b: [number, number]): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)]; return { torso: 0, cabeza: -6 * t, brazoA: m(MEDIO.brazoA, ARRIBA.brazoA), brazoB: m(MEDIO.brazoB, ARRIBA.brazoB), piernaA: ARRIBA.piernaA, piernaB: ARRIBA.piernaB }; };
const LEV: Aspecto = { ...EL, chaqueta: "#7C8CA3", chaquetaSombra: "#59677C", pantalon: "#1F2733", piel: "#8A5A3C", pielSombra: "#6B432B", peinado: "rapado" }, LEV2: Aspecto = { ...LEV, chaqueta: "#3FA37A", chaquetaSombra: "#2B7A5A", piel: "#E0B08A", pielSombra: "#BC8B66", pelo: "#A5602C", peinado: "corto" };
/** Levantador: la barra sigue a las manos. `discos` = tamaño de la carga (sin cifra: el dato es «más», no cuánto). */
const Levanta: React.FC<{ x: number; t: number; discos: number; asp: Aspecto; cara: "esfuerzo" | "alivio" }> = ({ x, t, discos, asp, cara }) => {
  const s = 2.05, y = SUELO - 140 * s, a = mez(t), r = (g: number) => (g * Math.PI) / 180, my = y - 88 * s + (Math.cos(r(a.brazoA[0])) * 52 + Math.cos(r(a.brazoA[1])) * 50) * s;
  return <g><ellipse cx={x} cy={SUELO + 12} rx={130} ry={16} fill="#0D2A2F" opacity={0.5} /><Escalador x={x} y={y} s={s} quien="joe" angulos={a} aspecto={asp} pies="#F1F3F5" cara={cara} />
    <rect x={x - 215} y={my - 8} width={430} height={16} rx={8} fill="#D5DCE4" />{[-1, 1].map((l) => <g key={l}>{[0, 1].map((i) => i / 2 < discos && <rect key={i} x={x + l * (160 + i * 34) - 14} y={my - 40 - 62 * discos} width={28} height={80 + 124 * discos} rx={9} fill={i ? "#C23A22" : RO} stroke={T} strokeWidth={5} />)}</g>)}</g>;
};
export const EscEstudio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), m = pal("dio") ?? 60, k = pal("campus") ?? d - 26, c = pal("Pero") ?? k - 14, sube = suave(f, m - 4, m + 10), v = suave(f, c, c + 12);
  if (f >= c + 6) return <Svg><Cam cx={540 + 900 * (1 - suave(f, c, c + 13))} cy={760} z={0.86 + 0.1 * suave(f, k, d)}><SalaCampus /><Panel x={540} /><EnPanel x={540} u={1} f={f} g="normal" /></Cam></Svg>;
  return <><Svg><Cam cx={540 - 900 * v} cy={1170} z={1.02}><SalaCampus /><Levanta x={295} t={0.5 * sube + 0.02 * Math.sin(f * 1.9)} discos={0.42} asp={LEV} cara="esfuerzo" /><Levanta x={785} t={sube} discos={0.42 + 0.58 * suave(f, m - 14, m - 2)} asp={LEV2} cara={sube > 0.8 ? "alivio" : "esfuerzo"} /></Cam></Svg>
    {f < c && <><Pildora t="1 MIN" x={285} y={1490} k={f - (pal("uno") ?? 50) + 3} c={RO} s={60} /><Pildora t="3 MIN" x={795} y={1490} k={f - (pal("tres") ?? 25) + 3} c={VE} s={60} /><Pildora t={"21 hombres entrenados · 8 semanas\nSchoenfeld et al., 2016 · gimnasio, no escalada"} y={500} k={f + 6} c="rgba(20,27,38,.82)" s={36} /></>}</>;
};
/** Velocímetro: v 0–1. */
const Veloc: React.FC<{ v: number }> = ({ v }) => <Capa><g transform="translate(215 1330)"><path d="M-165 40 A165 165 0 0 1 165 40 Z" fill={T} stroke="#fff" strokeWidth={9} />{[RO, AM, VE].map((c, i) => { const p = (g: number) => `${-128 * Math.cos((g * Math.PI) / 180)} ${-128 * Math.sin((g * Math.PI) / 180) + 20}`; return <path key={i} d={`M${p(i * 60 + 4)} A128 128 0 0 1 ${p(i * 60 + 56)}`} stroke={c} strokeWidth={30} fill="none" />; })}<g transform={`translate(0 20) rotate(${-80 + 160 * v})`}><path d="M-9 0 L0 -104 L9 0 Z" fill="#fff" /></g><circle cy={20} r={17} fill="#fff" /><Num y={92} s={40}>VELOCIDAD</Num></g></Capa>;
export const EscCampus: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), a = pal("¿Subes") ?? 40, para = pal("Para.") ?? 78, b = pal("Y") ?? 95, sin = pal("solo") ?? b + 20;
  if (f >= b + 3) return <><Svg><Cam cx={540} cy={1165} z={0.9}><SalaCampus /><Panel x={250} w={400} /><Panel x={830} w={400} pies /><EnPanel x={250} u={1 + Math.min(3, Math.max(0, f - b) / 12)} f={f} /><EnPanel x={830} u={1 + 0.5 - 0.5 * Math.cos(Math.max(0, f - b) / 14)} q="ella" g="normal" f={f} pies /></Cam></Svg>
    <Pildora t={"SIN PIES: ADULTOS\nCON EXPERIENCIA"} x={285} y={1530} k={f - sin + 5} c={RO} s={40} /><Pildora t={"MENORES DE 18:\nNUNCA SIN PIES"} x={795} y={1530} k={f - sin - 16} c={VE} tinta={T} s={40} /></>;
  const lenta = f >= a - 2, k = lenta ? f - a + 2 : f, u = lenta ? 1 + Math.min(k, para - a + 6) / 19 : 1 + Math.min(6.999, k / 5.6), cae = Math.max(0, f - para - 5), cy = yR(u) + 330;
  return <><Svg><Cam cx={560} cy={lerp(740, Math.min(860, cy), 0.55)} z={lenta ? 1.12 : 1}><SalaCampus /><Panel x={540} /><EnPanel x={540} u={u} f={f} g={lenta ? "miedo" : "esfuerzo"} cae={2.6 * cae * cae} />
    {!lenta && u < 7.5 && [0, 1, 2].map((i) => <path key={i} d={`M${330 + i * 200} ${yR(u) + 640 + ((i * 47) % 80)} v${110 + i * 20}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6} />)}</Cam></Svg>
    <Veloc v={lenta ? 0.92 - 0.8 * suave(f, a, a + 12) + 0.02 * Math.sin(f) : 0.9 + 0.05 * Math.sin(f * 1.3)} /><Pildora t="PARA" y={760} k={f - para + 3} c={RO} s={150} /></>;
};
