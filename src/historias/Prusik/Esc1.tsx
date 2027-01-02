// E150 · 1) no sueltes esa mano, 2) es tu freno, 3) ella suelta las dos, 4) qué lleva.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Titular } from "../Friend/comun";
import { AM, golpe, pop, RO, VE } from "../Toca/piezas";
import { Cerca, type C3 } from "./Cerca";
import { Movil } from "./Arranques2";
import { CORD, Duda, EL, ELLA, FR, Rapelador, Silueta, SUBE, type G } from "./gente";
import { entreV, HX, Lejos, mix, Mundo, sv, T, tr, YR, type Pt, type Vista } from "./mundo";
import { ALTO, Fuga, Picado } from "./Picado";
export const MANGA_EL = { manga: EL.chaqueta, piel: EL.piel }, MANGA_ELLA = { manga: ELLA.chaqueta, piel: ELLA.piel };
/** Encuadre del fotograma 0. */
export const V0: Vista = { x: 60, y: 62, z: 1.4 };
/** Encuadres 3D: la mano de freno; cordino y mano; solo el cordino. */
export const C_MANO: C3 = { pos: [3.4, -0.6, 8.2], mira: [-0.25, -1.35, 0] }, C_AMB: C3 = { pos: [3.2, 0.7, 9.4], mira: [-0.25, -0.15, 0] }, C_COR: C3 = { pos: [1.9, 0.55, 5.2], mira: [-0.28, 0.05, 0] };
export const c3 = (a: C3, b: C3, t: number): C3 => ({ pos: a.pos.map((v, i) => mix(v, b.pos[i], t)), mira: a.mira.map((v, i) => mix(v, b.mira[i], t)) });
export const ElF0: React.FC<{ k?: number; f?: number }> = ({ k = 1, f = 0 }) => <Rapelador x={0} quien={EL} cara="miedo" cabeza={38 + 2 * Math.sin(f / 9)} kB={k} arriba={-2400} />;
/** Ella haciéndose el selfi. `sube`: el brazo del móvil se estira. */
export const Selfi: React.FC<{ f: number; flash?: number; sube?: number; duda?: number }> = ({ f, flash = 0, sube = 1, duda = 1 }) => { const m = Math.sin(f / 7) * 5, h: Pt = [mix(84, 112, sube), mix(-236, -268, sube) - m * 0.5]; return <Rapelador x={HX} quien={ELLA} cara="risa" cabeza={-2 + Math.sin(f / 9) * 3} cordino={4} respaldo={1} kLio={0} arriba={YR} mA={h} mB={[-206, -236 + m]} kB={1} aB={205 + m * 2}><Movil x={h[0] - 4} y={h[1] - 54} r={12} s={1.25} flash={flash} /><circle cx={h[0]} cy={h[1]} r={21} fill={ELLA.piel} stroke={ELLA.pielSombra} strokeWidth={3} /><Duda k={duda} /></Rapelador>; };
export const VS: Vista = { x: HX + 34, y: -6, z: 1.42 };
export const Gancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fn = (pal("Ni") ?? 55) - 1, t = ["NADIE SUJETA", "SU CUERDA"];
  // selfi → de cerca, salta la foto
  const a = f < fn ? entreV(VS, { x: HX + 32, y: -30, z: 1.5 }, f / fn) : entreV({ x: HX + 14, y: -136, z: 2.1 }, { x: HX + 14, y: -136, z: 2.3 }, tr(f, fn, d)), fl = f < fn + 3 ? 0 : Math.max(0, 1 - (f - fn - 3) / 8);
  return <AbsoluteFill><Mundo v={a}><Selfi f={f} sube={sv(tr(f, 0, 16))} flash={fl} duda={1 + 0.06 * Math.sin(f / 4)} /></Mundo><div style={{ position: "absolute", inset: 0, background: "#fff", opacity: fl * 0.75 }} /><Titular l={f < fn ? t : ["NI ELLA"]} tam={f < fn ? 108 : 132} /></AbsoluteFill>;
};
export const Freno: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fc = (pal("caes.") ?? 38), fa = (pal("te") ?? 32) - 1, f3 = (pal("Esa") ?? 50) - 2, fr = pal("freno.") ?? 100;
  if (f < fa) { const b = tr(f, 3, fa); return <AbsoluteFill><Picado h={mix(ALTO - 0.1, 2.6, b ** 1.8)} lio={false} gira={0.1 * Math.sin(f / 7) + 0.25 * b} /><Fuga k={b} f={f} /><Pildora t="30 METROS" x={300} y={1470} k={pop(f, 4, 6)} c={RO} tam={84} /></AbsoluteFill>; }
  if (f < f3) { const g = f - fa + 1, cae = Math.max(0, g - 1), y = 2.1 * cae * cae, v: Vista = { x: 40, y: 60 + Math.min(y * 0.5, 620), z: mix(1.2, 0.86, sv(tr(f, fa, fa + 14))) }; // él suelta de mentira: la silueta se va
    return <AbsoluteFill><Mundo v={v} sy={golpe(f - fc, 8)}><Rapelador x={0} quien={EL} cara="miedo" cabeza={40} kLio={0} kB={0} arriba={-2400} />{g > 0 && <g>{[0, 1, 2].map((i) => <Silueta key={i} x={-34 - cae * 1.6 + i * 2} y={Math.max(0, 2.1 * Math.max(0, cae - i * 1.5) ** 2)} rot={-cae * 1.3} o={[0.8, 0.28, 0.14][i]} />)}</g>}</Mundo></AbsoluteFill>; }
  const k = pop(f, fr - 4, 8), ab = sv(tr(f, f3, f3 + 12)) * (1 - sv(tr(f, f3 + 16, f3 + 22))); // los dedos se aflojan y se cierran de golpe
  return <AbsoluteFill><div style={{ position: "absolute", inset: 0, transform: `translateY(${golpe(f - f3 - 21, 18)}px)` }}><Lejos y={-500} /><Cerca o={{ cam: c3({ pos: [3.2, -0.1, 9.2], mira: [-0.2, -0.7, 0] }, C_MANO, sv(tr(f, f3, fr))), n: 0, mano: { k: 1 - 0.75 * ab, y: -1.45 }, fase: 0.45 * ab, aparato: 0.55, ...MANGA_EL }} /></div><Pildora t="APARATO DE TUBO" x={700} y={560} k={pop(f, f3 + 4, 8) * (1 - tr(f, fr - 10, fr - 5))} /><Pildora t="TU FRENO" x={690} y={1390} k={k} c={AM} tinta={T} tam={84} />{void d}</AbsoluteFill>;
};
/** Lo real: bajando, se te lía la cuerda. */
export const LioE: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f2 = pal("dos:") ?? 45, fl = (pal("lía") ?? 62) - 6, fm = pal("media") ?? 90; void d;
  const baja = 190 * sv(tr(f, 0, fl + 6)), l = Math.max(0, pop(f, fl, 11)), ten = sv(tr(f, fm - 10, fm + 8)), A = [mix(SUBE[0], 40, ten), mix(SUBE[1], 30, ten) + Math.sin(f * 0.7) * 9 * ten] as Pt; // baja, se lía, y alarga la única mano que puede
  const v = entreV({ x: 60, y: 60 + baja * 0.55, z: 1.22 }, { x: 40, y: 300, z: 1.34 }, sv(tr(f, fl - 4, fm)));
  return <AbsoluteFill><Mundo v={v} sy={golpe(f - fl - 4, 14)}><Rapelador x={0} y={baja} quien={EL} cara={f < fl ? "normal" : "miedo"} cabeza={mix(28, 54, sv(tr(f, fl, fl + 8)))} kLio={l} arriba={-2400} mA={A} kA={0.8 * ten} aA={mix(-60, 80, ten)} /><Foco x={FR[0]} y={330 + baja} r={96} k={pop(f, fl + 8, 8)} /></Mundo><Pildora t="1 MANO LIBRE" x={285} y={1190} k={pop(f, fm + 4, 8)} tam={60} />{void f2}</AbsoluteFill>;
};
/** ¿Qué lleva ella? */
export const DudaE: React.FC<P> = ({ d }) => { const f = useCurrentFrame(), p = sv(tr(f, 0, 11)), z = sv(tr(f, 10, d - 2)), A: Vista = { x: 40, y: 250, z: 1.1 }, B: Vista = { x: HX + 40, y: 20, z: 1.2 }, D: Vista = { x: HX + CORD[0] + 4, y: -60, z: 2.4 };
  return <AbsoluteFill><Mundo v={f < 11 ? { ...entreV(A, B, p), z: 1.15 - 0.2 * Math.sin(p * Math.PI) } : entreV(B, D, z)} rapido={Math.sin(p * Math.PI) * 9}>{p < 0.6 && <Rapelador x={0} y={190} quien={EL} cara="miedo" cabeza={54} arriba={-2400} />}<Selfi f={f} duda={1 + 0.12 * Math.sin(f / 3)} /></Mundo></AbsoluteFill>; };
export const Pildora: React.FC<{ t: string; x: number; y: number; k: number; c?: string; tinta?: string; tam?: number }> = ({ t, x, y, k, c = T, tinta = "#fff", tam = 54 }) => k <= 0.02 ? null : <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 3), whiteSpace: "nowrap", fontFamily: "'Bricolage Grotesque'", fontWeight: 800, fontSize: tam, color: tinta, background: c, border: `6px solid ${c === T ? "#fff" : T}`, borderRadius: 34, padding: "4px 32px 10px" }}>{t}</div>;
const lp = (a: Pt, b: Pt, t: number): Pt => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
/** Manos al aire de ella. */
export const AIRE_A: Pt = [66, -300], AIRE_B: Pt = [-206, -236];
/** Ella con las manos `s` sueltas: 0 las dos en la cuerda · 1 las dos al aire. */
export const Suelta: React.FC<Partial<G> & { b: number; a: number; f: number; duda?: number }> = ({ b, a, f, duda = 0, ...o }) => { const m = Math.sin(f / 8) * 5; return <Rapelador x={HX} quien={ELLA} cara={b > 0.6 ? "alivio" : "normal"} cabeza={mix(34, 8, b)} cordino={4} respaldo={1} arriba={YR} mB={lp(FR, [AIRE_B[0], AIRE_B[1] + m], b)} kB={sv(b * 1.6)} aB={mix(20, 205, b)} mA={lp(SUBE, [AIRE_A[0], AIRE_A[1] - m], a)} kA={sv(a * 1.6)} aA={mix(-60, -72, a)} {...o}><Duda k={duda} /></Rapelador>; };
export const Foco: React.FC<{ x: number; y: number; r: number; k: number; c?: string }> = ({ x, y, r, k, c = AM }) => k <= 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${1.6 - 0.6 * k})`} opacity={Math.min(1, k * 2)} fill="none"><circle r={r} stroke={T} strokeWidth={17} /><circle r={r} stroke={c} strokeWidth={9} /></g>;
export const PrusikE: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fp = pal("prusik:") ?? 8, fe = (pal("enrollado") ?? 45) - 6, fd = pal("debajo") ?? 90, fa = pal("aparato.") ?? 111, fc = (pal("Corto,") ?? 129) - 3, ft = pal("toque.") ?? 165; void fp; void d;
  // las vueltas se hacen delante de ti; luego, largo ✗ (sube hasta el aparato) → corto ✓
  const n = mix(0, 4, sv(tr(f, fe, fe + 30))), su = sv(tr(f, fc + 2, fc + 15)) * (1 - sv(tr(f, ft - 9, ft + 1))), cam = c3(c3(C_COR, { pos: [3.1, 1.1, 8.8], mira: [-0.3, 0.55, 0] }, sv(tr(f, fd - 12, fd + 8))), { pos: [3.0, 1.2, 8.2], mira: [-0.3, 0.62, 0] }, tr(f, fd, d));
  return <AbsoluteFill><Lejos x={HX} y={-500} /><div style={{ position: "absolute", inset: 0, transform: `translateX(${golpe(f - fc - 15, 12)}px)` }}><Cerca o={{ cam, n: Math.max(n, 0.02), aprieta: 0.75, y: su * 1.17, largo: 1 + su * 0.5, aparato: 1.75, ...MANGA_ELLA }} /></div>
    <Pildora t="PRUSIK" x={540} y={470} k={f < 4 ? 0.01 : pop(f, 4, 9) * (1 - tr(f, fe - 4, fe))} c="#35C9C1" tinta={T} tam={128} /><Pildora t="nudo machard" x={735} y={1290} k={pop(f, fe + 30, 8) * (1 - tr(f, fd - 8, fd - 2))} tam={54} />
    <Pildora t="APARATO" x={770} y={560} k={pop(f, fa - 16, 8) * (1 - tr(f, fc - 2, fc + 3))} /><Pildora t="SI LO TOCA, PUEDE FALLAR" x={540} y={1500} k={su > 0.9 ? 1 : 0} c={RO} tam={62} /><Pildora t="CORTO" x={540} y={1500} k={pop(f, ft - 2, 7)} c={VE} tam={84} /></AbsoluteFill>;
};
