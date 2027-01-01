// E151 · piezas: cañón y mar, seguro dudoso, grieta, chorretones, el escalador que baja.
import React from "react";
import type { Aspecto } from "../../piezas/Rasgos";
import { sv, tr } from "../Friend/comun";
import { cam, proy } from "../Tornillo/escena3d";
import { Escena, type Cam, type O, type Ventana } from "../Tornillo/Escena";
import { ExpresMini, Lara, NAR, POSES, Repisa, T, Trazo, type Gesto3, type Pose } from "../Tornillo/comun";
export const IVO: Aspecto = { chaqueta: "#E3A32B", chaquetaSombra: "#A8741A", pantalon: "#3B3F55", casco: null, pelo: "#1E1512", peinado: "rizado", piel: "#8F5B3C", pielSombra: "#6E432B", manos: "piel" };
export const PIEL = { piel: "#8F5B3C", manga: "#E3A32B" }, GATOS = "#D8503C";
export const CER = (g: number, a: number, m: number[], p = 6): Cam => cam(g, a, m, p), MED = (alto = 7, y = -1.1): Cam => cam(24, alto, [-1.15, y, 0]);
/** Ni sano ni podrido: algo de óxido. */
export const DUDA = { tornillo: {}, chapa: { giro: 0, oxido: 0.38, claro: 0.45 } }, SANA = { tornillo: {}, chapa: { giro: 0, claro: 0.9 } };
export const Canon: React.FC<{ d?: number }> = ({ d = 0 }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
  <defs><linearGradient id="ca" x2="0" y2="1"><stop stopColor="#4B4E8C" /><stop offset=".55" stopColor="#E58A6B" /><stop offset="1" stopColor="#FFD79A" /></linearGradient></defs>
  <rect width={1080} height={1920} fill="url(#ca)" /><g transform={`translate(0 ${d})`}><circle cx={250} cy={720} r={78} fill="#FFF0C4" />
    <path d="M-20 800 H130 L160 730 H330 L360 790 H520 L560 700 H760 L800 780 H1100 V3000 H-20 Z" fill="#C4705E" /><path d="M-20 930 H90 L130 860 H270 L330 980 H620 L660 900 H860 L900 960 H1100 V3000 H-20 Z" fill="#9C5156" />
    <path d="M-20 1120 H180 L240 1040 H400 L470 1180 H740 L800 1090 H1100 V3000 H-20 Z" fill="#743F52" /><path d="M-20 1000 H120 M150 905 H280 M680 945 H850 M-20 1190 H210 M260 1100 H410 M810 1150 H1100" stroke="#fff" strokeOpacity={0.16} strokeWidth={12} />
    <path d="M-20 1420 L220 1350 L420 1480 L700 1400 L1100 1470 V3000 H-20 Z" fill="#4C3148" /><path d="M420 1480 Q520 1580 380 1680 T470 1900 T400 2600" stroke="#7E86B8" strokeWidth={26} fill="none" /></g></svg>;
/** Costa: mar con olas que se mueven. */
export const Mar: React.FC<{ f: number }> = ({ f }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><defs><linearGradient id="ma" x2="0" y2="1"><stop stopColor="#4D97C9" /><stop offset="1" stopColor="#D9EEF2" /></linearGradient></defs><rect width={1080} height={900} fill="url(#ma)" />
  {[["#2B7FA3", 860], ["#226C90", 1000], ["#1B5A7C", 1180], ["#154A69", 1400], ["#103B56", 1660]].map(([c, y], i) => { const x = ((f * (1.2 + i * 0.7) + i * 90) % 180) - 180, n = 9; let d = `M${x} ${y}`; for (let k = 0; k < n; k++) d += ` q45 ${-26 - i * 5} 90 0 t90 0`; return <g key={i}><path d={`${d} V1920 H-200 Z`} fill={c as string} /><path d={d} stroke="#E8F6FA" strokeWidth={7 + i * 2} fill="none" opacity={0.75} /></g>; })}</svg>;
/** Chorretones de óxido que bajan del tornillo por la roca. */
export const Chorro: React.FC<{ c: Cam; k?: number; o?: number }> = ({ c, k = 1, o = 1 }) => { const q = proy([-0.01, -0.2, 0.1], c), m = q.m; return <g opacity={o}><defs>{["#C98452", "#A95F34"].map((q2, i) => <linearGradient key={i} id={`ox${i}`} x2="0" y2="1"><stop stopColor={q2} stopOpacity=".2" /><stop offset=".12" stopColor={q2} stopOpacity=".9" /><stop offset="1" stopColor={q2} stopOpacity="0" /></linearGradient>)}</defs>
  <filter id="oxb" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation={Math.min(12, m * 0.02)} /></filter><g style={{ mixBlendMode: "multiply" }} filter="url(#oxb)">{[[-0.1, 0.7, 0.13, 0.1], [-0.03, 1.1, 0.14, 0.09], [0.035, 0.85, 0.13, 0.08], [0.09, 1.35, 0.12, 0.06], [0.145, 0.6, 0.1, 0.05]].map(([x, l, W, y0], i) => { const X = q.x + x * m, Y = q.y + (y0 - 0.075) * m, L = l * m * k, a = W * m, z = (i % 2 ? 1 : -1) * 0.035 * m; return <path key={i} d={`M${X} ${Y} C${X + a} ${Y + L * 0.08} ${X + a * 0.7 + z} ${Y + L * 0.5} ${X + z * 1.8} ${Y + L} C${X - a * 0.5 + z} ${Y + L * 0.5} ${X - a} ${Y + L * 0.08} ${X} ${Y} Z`} fill={`url(#ox${i % 2})`} />; })}</g></g>; };
/** Grieta de la roca, a unos 9 cm del tornillo. k = 0–1 cuánto se ve; `luz` = encendida. */
const GR: [number, number][] = [[1.5, 0.34], [1.22, 0.5], [1.05, 0.44], [0.78, 0.62], [0.62, 0.58], [0.4, 0.72], [0.16, 0.6], [-0.06, 0.68], [-0.3, 0.56], [-0.46, 0.66], [-0.78, 0.6], [-0.95, 0.76], [-1.3, 0.7]];
export const Grieta: React.FC<{ c: Cam; k?: number; luz?: number; col?: string }> = ({ c, k = 1, luz = 0, col = "#FF5A3C" }) => { const P = (y: number, z: number) => { const q = proy([-0.05, y, z], c); return `${q.x.toFixed(1)} ${q.y.toFixed(1)}`; }, m = proy([0, 0, 0.9], c).m, d = `M${GR.map(([y, z]) => P(y, z)).join(" L")}`, r = `M${P(0.4, 0.72)} L${P(0.3, 0.9)} L${P(0.1, 1.0)} M${P(-0.46, 0.66)} L${P(-0.62, 0.48)} L${P(-0.84, 0.42)}`; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke="#F2F5FA" strokeOpacity={0.5} strokeWidth={m * 0.03} transform={`translate(${m * 0.022} ${m * 0.012})`} pathLength={1} strokeDasharray={`${k} 2`} /><path d={d} stroke={T} strokeWidth={m * 0.03} pathLength={1} strokeDasharray={`${k} 2`} /><path d={r} stroke={T} strokeWidth={m * 0.02} opacity={k} />{luz > 0 && <path d={d} stroke={col} strokeWidth={m * 0.026} pathLength={1} strokeDasharray={`${luz} 2`} />}</g>; };
/** Plano: paisaje, roca y lo que vaya encima. */
export const Toma: React.FC<{ o: O; v?: Ventana; d?: number; fondo?: React.ReactNode; children?: React.ReactNode }> = ({ o, v, d = 0, fondo, children }) => <>{fondo ?? <Canon d={d} />}<Escena o={o} ventana={v} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg></>;
export const Capa: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg>;
/* ---- él en la pared: baja pasos de S dm; pies y manos se mueven de uno en uno entre resaltes fijos ---- */
export const S = 4.3, ULT = -17.1, H0 = { x: -2.45, y: -11.4 };
const PA = [-0.95, -13.8], PB = [-0.9, -16.3], MA = [-0.3, -4.2], MB = [-0.15, -6.4];
const paso = (D: number, a: number, b: number) => { const n = Math.floor(D), r = D - n; return n + sv(tr(r, a, b)); };
/** D = pasos bajados (0–2). `mano` = dónde va la mano A si no está en su presa. */
export const Ivo: React.FC<{ c: Cam; D?: number; cara: Gesto3; mira?: [number, number]; mano?: [number, number]; dedo?: [number, number]; ang?: number; ultima?: boolean; baja?: boolean; cuelga?: number }> = ({ c, D = 0, cara, mira, mano, dedo, ang = 56, ultima, baja, cuelga = 0 }) => {
  const sep = (p: number[], t: number) => { const u = Math.sin(Math.PI * Math.min(1, Math.max(0, t - Math.floor(t)))); return [p[0] - 0.55 * u, p[1] - S * t] as [number, number]; };
  const pB = sep(PB, paso(D, 0, 0.3)), pA = sep(PA, paso(D, 0.22, 0.52)), B = sep(MB, paso(D, 0.48, 0.78)), A = sep(MA, paso(D, 0.7, 1)), y = H0.y - S * (0.5 * paso(D, 0.05, 0.6) + 0.5 * paso(D, 0.45, 1)) ;
  const pose: Pose = { a: POSES.sube, A: mano ?? A, B, pA, pB, altaA: true, altaB: true, cierraA: 1, dedo, ang };
  const u = ultima ? proy([-0.45, ULT - 2.75, 0], c) : null, b = ultima ? proy([-0.05, ULT, 0], c) : null;
  return <Lara cam={c} x={H0.x - 0.25 * cuelga} y={y} pose={pose} cara={cara} mira={mira} asp={IVO} gatos={GATOS} delante cuerda={(n, m) => { if (!u) return `M${n.x} ${n.y} C${n.x + m * 0.4} ${n.y + m * 1.6} ${n.x - m * 0.9} ${n.y + m * 3} ${n.x - m * 0.5} ${n.y + m * 12}`; const h = Math.max(0, Math.min(1, (u.y - n.y) / (m * 5))); return `M${n.x} ${n.y} C${n.x + m * 0.7 * h} ${n.y + m * 2.2 * h} ${u.x - m * 1.3 * h} ${u.y - m * 3 * h} ${u.x} ${u.y}`; }}
    debajo={<>{(baja ? [0, 1, 2] : [0]).flatMap((n) => [PA, PB].map((q, i) => { const w = proy([q[0] + 0.85, q[1] - S * n - 0.62, 0], c); return <Repisa key={`${n}${i}`} x={w.x} y={w.y} k={w.m * (baja ? 0.62 : 1)} />; }))}{u && b && <><Trazo d={`M${u.x} ${u.y} C${u.x + 4} ${u.y + 60} ${u.x - 26} ${u.y + 200} ${u.x - 20} 2400`} w={u.m * 0.115} c={NAR} /><ExpresMini x={b.x} y={b.y} k={b.m} /></>}</>} />;
};
