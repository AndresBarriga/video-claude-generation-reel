// E150 · los dos que rapelan, con los personajes de la cuenta. La cuerda va en dos cabos, como en un rápel de verdad.
import React from "react";
import type { Cara } from "../../piezas/Escalador";
import { Escalador } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
import { ikBrazo } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { mix, PARED, T, type Pt } from "./mundo";
export const S = 2.05;
export const EL: Aspecto = { chaqueta: "#C9A23C", chaquetaSombra: "#94762A", pantalon: "#2F3B4C", casco: "#D9483B", pelo: "#231914", peinado: "corto", barba: "#231914", piel: "#E3AE84", pielSombra: "#C48A60", manos: "piel" };
export const ELLA: Aspecto = { chaqueta: "#B8477E", chaquetaSombra: "#86305A", pantalon: "#31405C", casco: "#2F8FB8", pelo: "#3A2418", peinado: "coleta", piel: "#D9A57C", pielSombra: "#B6835C", manos: "piel" };
const rad = (g: number) => (g * Math.PI) / 180, gr = (r: number) => (r * 180) / Math.PI;
const ikP = (dx: number, dy: number): [number, number] => { const a = 66, b = 64, D = Math.min(a + b - 1, Math.hypot(dx, dy)), base = Math.atan2(dx, dy), al = Math.acos((a * a + D * D - b * b) / (2 * a * D)), u = base + al, ex = Math.sin(u) * a, ey = Math.cos(u) * a, k = D / Math.hypot(dx, dy); return [gr(u), gr(Math.atan2(dx * k - ex, dy * k - ey))]; };
/** Puntos del cuerpo (px del mundo respecto a la cadera). */
export const DEV: Pt = [40 * S, -44 * S], FR: Pt = [9 * S, 8 * S], CORD: Pt = [25 * S, -14 * S], SUBE: Pt = [38 * S, -80 * S], ANI: Pt = [9 * S, -8 * S];
const cabo = (d: string, w: number) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#A83C0A" strokeWidth={w + 5} /><path d={d} stroke="#FF6A1F" strokeWidth={w} /><path d={d} stroke="#FFC29A" strokeWidth={w * 0.22} strokeDasharray={`${w * 1.1} ${w * 1.3}`} /></g>;
/** Dos cabos paralelos a lo largo de unos puntos (curva suave). */
export const Doble: React.FC<{ p: Pt[]; w?: number; sep?: number }> = ({ p, w = 9, sep = 6 }) => { const D = (o: number) => { const q = p.map(([x, y]) => [x + o, y] as Pt); let d = `M${q[0].join(" ")}`; for (let i = 1; i < q.length - 1; i++) { const m = [(q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2]; d += ` Q${q[i].join(" ")} ${m.join(" ")}`; } return `${d} L${q[q.length - 1].join(" ")}`; }; return <g>{cabo(D(-sep), w)}{cabo(D(sep), w)}</g>; };
/* el lío: una vuelta detrás de otra; `k` 1 = lío · 0 = cuerda recta */
const VUELTA: Pt[] = Array.from({ length: 90 }, (_, i) => { const t = i / 89, a = t * Math.PI * 2 * 3.4, r = 30 + 26 * Math.sin(t * Math.PI) + 12 * Math.sin(a * 0.7 + 1); return [Math.cos(a * 1.0 + 0.6) * r * 1.15 + 14 * Math.sin(a * 0.31), -52 + t * 104 + Math.sin(a) * r * 0.95]; });
export const Lio: React.FC<{ x: number; y: number; k?: number; s?: number }> = ({ x, y, k = 1, s = 1 }) => { const p = VUELTA.map(([a, b], i): Pt => { const t = i / 89, f = Math.min(1, t * 8, (1 - t) * 8) * k; return [a * f * s, mix(-52 + t * 104, b, f) * s * 1.05]; }); const tr = [p.slice(0, 34), p.slice(32, 62), p.slice(60)]; return <g transform={`translate(${x} ${y})`}>{tr.map((q, i) => <Doble key={i} p={q} w={9} sep={5} />)}</g>; };
/** Nudo de respaldo, con los dos cabos. */
export const Respaldo: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => k <= 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinecap="round" strokeLinejoin="round"><path d="M-22 -20 Q0 -34 24 -18 Q38 4 20 24 Q-4 36 -26 18 Q-36 -4 -22 -20 Z" fill="#FF6A1F" stroke="#A83C0A" strokeWidth={6} /><path d="M-27 -4 Q-6 -16 28 6 M-24 12 Q-2 2 20 20 M-10 -25 Q10 -14 30 -8" fill="none" stroke="#A83C0A" strokeWidth={5} /><path d="M-16 -14 Q0 -22 14 -16" fill="none" stroke="#FFC29A" strokeWidth={4} /></g>;
/** Cordino visto de lejos. */
const Cordino: React.FC<{ v: Pt; a?: number; n?: number }> = ({ v, a = 30, n = 4 }) => <g strokeLinecap="round">{[-1, 1].map((d) => <g key={d}>{[["#0F6F6B", 12], ["#35C9C1", 6.5]].map(([c, w]) => <path key={c} d={`M${ANI[0]} ${ANI[1]} L${v[0] - 12} ${v[1] + d * 15}`} stroke={c as string} strokeWidth={w as number} />)}</g>)}<g transform={`translate(${v[0]} ${v[1]}) rotate(${a})`}>{Array.from({ length: n }, (_, i) => -15 + (i * 30) / Math.max(1, n - 1)).map((y) => <g key={y}><path d={`M-17 ${y + 2} L17 ${y - 2}`} stroke="#0F6F6B" strokeWidth={12.5} /><path d={`M-17 ${y + 2} L17 ${y - 2}`} stroke="#35C9C1" strokeWidth={7.5} /></g>)}</g></g>;
/** Mano con dedos: `k` 0 cerrada – 1 abierta; `a` hacia dónde apuntan los dedos. */
const Palma: React.FC<{ v: Pt; k: number; a: number; c: Aspecto }> = ({ v, k, a, c }) => <g transform={`translate(${v[0]} ${v[1]}) rotate(${a})`} strokeLinecap="round">{k > 0.04 && [-52, -18, 14, 46].map((g, i) => { const l = (30 + (i === 1 || i === 2 ? 7 : 0)) * k + 10, x = Math.cos(rad(g * (0.5 + 0.5 * k))) * l, y = Math.sin(rad(g * (0.5 + 0.5 * k))) * l; return <path key={g} d={`M0 0 L${x} ${y}`} stroke={c.pielSombra} strokeWidth={15} />; })}{k > 0.04 && [-52, -18, 14, 46].map((g, i) => { const l = (30 + (i === 1 || i === 2 ? 7 : 0)) * k + 10, x = Math.cos(rad(g * (0.5 + 0.5 * k))) * l, y = Math.sin(rad(g * (0.5 + 0.5 * k))) * l; return <path key={g} d={`M0 0 L${x} ${y}`} stroke={c.piel} strokeWidth={11.5} />; })}<circle r={22} fill={c.piel} stroke={c.pielSombra} strokeWidth={3} />{k < 0.6 && [-9, -1, 7].map((y) => <path key={y} d={`M4 ${y} h13`} stroke={c.pielSombra} strokeWidth={3.4} opacity={1 - k} />)}</g>;
export type G = { x: number; y?: number; quien: Aspecto; cara: Cara; cabeza?: number; torso?: number; /** manos (respecto a la cadera) */ mA?: Pt; mB?: Pt; kA?: number; kB?: number; aA?: number; aB?: number; cordino?: number; respaldo?: number; yRes?: number; /** altura del lío bajo la cadera y cuánto lío queda */ lio?: number; xLio?: number; kLio?: number; arriba: number; fin?: number; /** 0–1: sube el lío a las manos, por delante */ recoge?: number; pies?: number; o?: number; children?: React.ReactNode };
export const YLIO = 330, YRES = 150;
export const Rapelador: React.FC<G> = ({ x, y = 0, quien, cara, cabeza = 30, torso = -18, mA = SUBE, mB = FR, kA = 0, kB = 0, aA = -60, aB = 20, cordino = 0, respaldo = 0, yRes = YRES, lio = YLIO, xLio, kLio = 1, arriba, fin = 2400, pies = 0, recoge = 0, o = 1, children }) => {
  const u = (m: Pt) => ikBrazo(torso, m[0] / S, m[1] / S, -1), xl = xLio ?? FR[0] - 2, c = cordino > 0, base: Pt = c ? [CORD[0] - 8, CORD[1] + 40] : FR;
  const lx = mix(xl, -98, recoge), ly = mix(lio, 62, recoge);
  const pie = (dx: number, dy: number) => ikP((PARED - 6 + dx) / S, dy / S + pies);
  const cuerpo = <Escalador x={0} y={0} s={S} quien="joe" aspecto={quien} cara={cara} pies="#E2533F" bolsa="#E8E3D6" angulos={{ torso, cabeza, brazoA: u(mA), brazoB: u(mB), piernaA: pie(0, 14), piernaB: pie(0, 96) }} />;
  return <g transform={`translate(${x} ${y})`} opacity={o}>
    <Doble p={[[PARED - 62, arriba - y], [mix(PARED - 62, DEV[0], 0.5), mix(arriba - y, DEV[1], 0.5)], DEV]} />
    {recoge < 0.02 && <><Doble p={[base, [mix(base[0], xl, 0.6), lio * 0.45], [xl, lio - 54]]} /><Doble p={[[xl, lio + 54], [xl + 10, lio + 400], [xl - 6, fin]]} /><Lio x={xl} y={lio} k={kLio} /></>}
    {cuerpo}
    {recoge >= 0.02 && <><Doble p={[base, [xl, yRes], [xl, mix(lio * 0.6, 300, recoge)], [mix(xl, -40, recoge), mix(lio, 350, recoge)], [lx, mix(lio, 200, recoge)], [lx, ly + 54]]} /><Doble p={[[lx, ly - 54], [lx - 50 * recoge, ly - 40], [lx - 62 * recoge, ly + 160], [lx - 50 * recoge, ly + 500], [xl - 90 * recoge, fin]]} /><Lio x={lx} y={ly} k={kLio} /></>}
    <Doble p={[DEV, [CORD[0] + 9, CORD[1] - 10], c ? CORD : [mix(DEV[0], FR[0], 0.6), mix(DEV[1], FR[1], 0.6)], base]} w={8.5} sep={5.5} />
    <path d={`M${ANI[0]} ${ANI[1]} L${DEV[0]} ${DEV[1]}`} stroke={T} strokeWidth={17} strokeLinecap="round" /><path d={`M${ANI[0]} ${ANI[1]} L${DEV[0]} ${DEV[1]}`} stroke="#8A5BC7" strokeWidth={10} strokeLinecap="round" />
    <g transform={`translate(${DEV[0]} ${DEV[1]}) rotate(18)`}><path d="M-24 -20 H24 L19 21 H-19 Z" fill="#5B6B86" stroke={T} strokeWidth={6.5} strokeLinejoin="round" /><path d="M-8 -10 V11 M8 -10 V11" stroke="#1F2738" strokeWidth={7} strokeLinecap="round" /><ellipse cx={-14} cy={8} rx={17} ry={10} fill="none" stroke="#DDE5EC" strokeWidth={5.5} /></g>
    {c && <Cordino v={CORD} n={cordino} />}<Respaldo x={xl + 2} y={yRes} k={respaldo} />
    <Palma v={mA} k={kA} a={aA} c={quien} /><Palma v={mB} k={kB} a={aB} c={quien} />{children}</g>; };
/** El «?» que tapa lo que lleva ella. */
export const Duda: React.FC<{ v?: Pt; r?: number; k: number }> = ({ v = CORD, r = 62, k }) => k <= 0.02 ? null : <g transform={`translate(${v[0]} ${v[1]}) scale(${(k * r) / 62})`}><circle r={62} fill={T} stroke="#FFC83D" strokeWidth={9} /><text y={31} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={88} fill="#FFC83D">?</text></g>;
/** Silueta blanca de lo que pasaría. */
export const Silueta: React.FC<{ x: number; y: number; rot?: number; o?: number }> = ({ x, y, rot = 0, o = 0.6 }) => { const b: Aspecto = { chaqueta: "#fff", chaquetaSombra: "#E6ECF5", pantalon: "#fff", casco: "#fff", pelo: "#fff", piel: "#fff", pielSombra: "#E6ECF5", manos: "piel", peinado: "corto" }; return <g opacity={o} style={{ filter: "brightness(0) invert(1)" }}><Escalador x={x} y={y} s={S} rot={rot} quien="joe" aspecto={b} cara="miedo" pies="#fff" angulos={{ torso: -24, cabeza: -10, brazoA: [140, 120], brazoB: [-130, -110], piernaA: [64, 20], piernaB: [24, -20] }} /></g>; };
