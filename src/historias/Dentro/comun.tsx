// E149 · cámaras del aparato, pantalla partida (arriba él, abajo la leva) y rótulos.
import React from "react";
import { fuenteTitulo } from "../../tema";
import { curva } from "../Sexta/mundo";
import { cl, mix, sv, tr } from "../Altos/piezas";
import { Grigri, type A, type Cam } from "./Grigri";
import { FondoCerca } from "./mundo";
import { proy } from "./grigri3d";
export { cl, mix, pop, sv, tr, Polvo, Titulo } from "../Altos/piezas";
export { Estela, en, entre, type Vista } from "../Sexta/comun";
export type { P } from "../../piezas/kit";
export const T = "#141B26", AM = "#FFC83D", RO = "#FF4D3D", VE = "#35C97A", MU = "#4FC3E8";
/** Lejos: aparato, arnés y mano · medio · cerca de la leva · muelle · la cuerda de freno de abajo. */
export const LEJOS: Cam = { pos: [4.2, 1.6, 12], mira: [0.4, -0.05, 0] }, MEDIO: Cam = { pos: [2.4, 1.2, 7.4], mira: [0.5, -0.1, 0] }, CERCA: Cam = { pos: [1.7, 0.9, 4.7], mira: [0.6, 0.16, 0] }, MACRO: Cam = { pos: [1.35, 0.7, 3.5], mira: [0.52, 0.2, 0] }, ABAJO: Cam = { pos: [2.6, -0.2, 7.6], mira: [0.75, -0.95, 0] };
export const cam = (a: Cam, b: Cam, t: number): Cam => ({ pos: a.pos.map((v, i) => mix(v, b.pos[i], t)), mira: a.mira.map((v, i) => mix(v, b.mira[i], t)) });
/** Muelle amortiguado: 0 → 1 con rebote. */
export const bote = (f: number, a: number, w = 0.55, am = 0.16) => (f <= a ? 0 : 1 - Math.exp(-(f - a) * am) * Math.cos((f - a) * w));
/** Sacudida que se apaga. */
export const golpeA = (f: number, a: number, n = 12) => (f < a || f > a + n ? 0 : (1 - (f - a) / n) ** 2);
/** Plano del aparato. `dy`: cuánto baja en pantalla (para dejar sitio a la franja de arriba). */
export const Aparato: React.FC<{ a: A; dy?: number; s?: number; f?: number; dx?: number; k?: number; children?: React.ReactNode }> = ({ a, dy = 0, s = 0, f = 0, dx = 0, k, children }) => { const x = s * Math.sin(f * 2.1), y = s * Math.cos(f * 2.7); return <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}><FondoCerca x={x * 0.4 + dx * 0.3} y={dy * 0.25 + y * 0.4} k={k} /><div style={{ position: "absolute", inset: 0, transform: `translate(${x + dx}px, ${dy + y}px)` }}><Grigri a={a} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible" }}>{children}</svg></div></div>; };
export const px = (p: number[], c: Cam) => proy([p[0], p[1], p[2] ?? 0], c);
export const ALTO = 812;
/** Pantalla partida: la franja de arriba entra desde fuera con k. */
export const Partido: React.FC<{ k: number; arriba: React.ReactNode; children: React.ReactNode }> = ({ k, arriba, children }) => <>{children}{k > 0.002 && <div style={{ position: "absolute", left: 0, top: -(1 - k) * (ALTO + 20), width: 1080, height: ALTO, overflow: "hidden", borderBottom: `14px solid ${T}` }}><div style={{ position: "absolute", left: 0, top: -340, width: 1080, height: 1920 }}>{arriba}</div></div>}</>;
/** Cartel sobre la línea que parte la pantalla. */
export const Cartel: React.FC<{ t: string; k: number; c: string; y?: number; tam?: number; icono?: "si" | "no" }> = ({ t, k, c, y = ALTO + 7, tam = 74, icono }) => k <= 0 ? null : <div style={{ position: "absolute", top: y - tam * 0.86, width: 1080, display: "flex", justifyContent: "center", opacity: cl(k * 3), transform: `scale(${0.6 + 0.4 * k})` }}><span style={{ display: "flex", alignItems: "center", gap: 22, fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1.1, color: c === AM ? T : "#fff", background: c, border: `9px solid ${T}`, borderRadius: 26, padding: "10px 34px 14px" }}>{icono && <svg width={tam * 0.8} height={tam * 0.8} viewBox="0 0 40 40"><path d={icono === "si" ? "M6 21 L16 31 L35 9" : "M8 8 L32 32 M32 8 L8 32"} stroke="#fff" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>}{t}</span></div>;
/** Nombre de una pieza, con una línea hasta ella. */
export const Nombre: React.FC<{ de: { x: number; y: number }; a: [number, number]; t: string; k: number; c?: string; tam?: number }> = ({ de, a, t, k, c = AM, tam = 66 }) => { if (k <= 0) return null; const u = cl(k * 1.6), w = t.length * tam * 0.63 + 56, h = tam * 1.42; return <g opacity={cl(k * 4)}><path d={`M${a[0]} ${a[1]} L${mix(a[0], de.x, u)} ${mix(a[1], de.y, u)}`} stroke={T} strokeWidth={17} strokeLinecap="round" /><path d={`M${a[0]} ${a[1]} L${mix(a[0], de.x, u)} ${mix(a[1], de.y, u)}`} stroke={c} strokeWidth={8} strokeLinecap="round" /><circle cx={mix(a[0], de.x, u)} cy={mix(a[1], de.y, u)} r={13} fill={c} stroke={T} strokeWidth={6} /><g transform={`translate(${a[0]} ${a[1]}) scale(${0.6 + 0.4 * k})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill={c} stroke={T} strokeWidth={8} /><text y={tam * 0.35} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={tam} fill={T}>{t}</text></g></g>; };
/** Trazo con flecha en la punta por una lista de puntos en pantalla; k = cuánto se ha dibujado. */
export const Trazo: React.FC<{ p: { x: number; y: number }[]; k: number; c?: string; w?: number; o?: number }> = ({ p, k, c = "#fff", w = 18, o = 1 }) => {
  if (k <= 0.02 || o <= 0) return null; const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y)); const m = L[L.length - 1] * cl(k), q: [number, number][] = []; let e = p[0], an = p[0];
  for (let i = 0; i < p.length; i++) { if (L[i] <= m) { q.push([p[i].x, p[i].y]); an = p[Math.max(0, i - 1)]; e = p[i]; } else { const t = (m - L[i - 1]) / (L[i] - L[i - 1]); an = p[i - 1]; e = { x: mix(p[i - 1].x, p[i].x, t), y: mix(p[i - 1].y, p[i].y, t) }; if (t > 0.05) q.push([e.x, e.y]); break; } }
  const g = Math.atan2(e.y - an.y, e.x - an.x), z = (r: number, s: number) => `${e.x + Math.cos(g + r) * s} ${e.y + Math.sin(g + r) * s}`, d = curva(q), pt = `M${z(0, w * 2.7)} L${z(2, w * 1.9)} L${z(-2, w * 1.9)} Z`;
  return <g opacity={o} strokeLinecap="round" strokeLinejoin="round"><path d={d} fill="none" stroke={T} strokeWidth={w + 14} /><path d={pt} fill={T} stroke={T} strokeWidth={14} /><path d={d} fill="none" stroke={c} strokeWidth={w} /><path d={pt} fill={c} /></g>; };
/** Rayos cortos de golpe. */
export const Rayos: React.FC<{ x: number; y: number; g: number; c?: string; r?: number }> = ({ x, y, g, c = "#fff", r = 74 }) => g < 0 || g > 13 ? null : <g stroke={c} strokeWidth={15} strokeLinecap="round" opacity={1 - (g / 13) ** 2}>{[...Array(10)].map((_, i) => { const a = (i / 10) * 6.283 + 0.2, q = r + g * 7, l = 52 - g * 3; return <path key={i} d={`M${x + Math.cos(a) * q} ${y + Math.sin(a) * q} l${Math.cos(a) * l} ${Math.sin(a) * l}`} />; })}</g>;
/** Círculo que se dibuja alrededor de algo. */
export const Aro: React.FC<{ x: number; y: number; rx: number; ry: number; k: number; c?: string; o?: number; rot?: number }> = ({ x, y, rx, ry, k, c = RO, o = 1, rot = -8 }) => k <= 0 || o <= 0 ? null : <g transform={`rotate(${rot} ${x} ${y})`} fill="none" strokeLinecap="round" opacity={o}>{([[T, 30], [c, 16]] as const).map(([s, w]) => <ellipse key={w} cx={x} cy={y} rx={rx} ry={ry} pathLength={100} stroke={s} strokeWidth={w} strokeDasharray={`${100 * cl(k)} 200`} />)}</g>;
/** Rebobinar: dos triángulos y rayas. */
export const Rebobina: React.FC<{ f: number; n: number; y?: number }> = ({ f, n, y = 960 }) => f >= n ? null : <g opacity={Math.min(1, (n - f) / 3)}>{[...Array(7)].map((_, i) => <rect key={i} x={-20} y={((i * 311 + f * 97) % 1920)} width={1120} height={8 + (i % 3) * 7} fill="#fff" opacity={0.34} />)}<g transform={`translate(${540 - 5 * Math.sin(f)} ${y})`} stroke={T} strokeWidth={14} strokeLinejoin="round" fill="#fff"><path d="M4 -74 L-112 0 L4 74 Z M120 -74 L4 0 L120 74 Z" /></g></g>;
export const Num: React.FC<{ x: number; y: number; t: string; k: number; c?: string }> = ({ x, y, t, k, c = VE }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><circle r={62} fill={c} stroke={T} strokeWidth={11} /><text y={31} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={88} fill="#fff">{t}</text></g>;
void sv; void tr;
