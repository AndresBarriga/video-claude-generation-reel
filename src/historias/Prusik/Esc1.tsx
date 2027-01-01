// E150 · 1) no sueltes esa mano, 2) es tu freno, 3) ella suelta las dos, 4) qué lleva.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Titular } from "../Friend/comun";
import { AM, golpe, pop, RO, VE } from "../Toca/piezas";
import { Cerca, type C3, type O } from "./Cerca";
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
export const Gancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fm = (pal("mano.") ?? 36), ft = (pal("Tienes") ?? 48) - 2, c1 = 13;
  // la mano se abre (2D) → de cerca, se cierra de golpe (3D) → caída por la cuerda y vuelta
  if (f < c1) return <AbsoluteFill><Mundo v={entreV(V0, { x: 34, y: -46, z: 1.9 }, sv(f / c1) ** 2)}><ElF0 k={mix(0.62, 1, tr(f, 0, 9))} f={f} /></Mundo><Titular l={["NO SUELTES", "ESA MANO"]} col={RO} /></AbsoluteFill>;
  if (f < ft) { const ci = sv(tr(f, fm - 4, fm)), k = mix(mix(0.3, 0.02, tr(f, c1, fm - 6)), 1, ci), o: O = { cam: c3(C_MANO, { pos: [3.1, -0.8, 7.2], mira: [-0.2, -1.4, 0] }, tr(f, c1, ft)), n: 0, mano: { k, y: -1.5 + 0.06 * ci }, aparato: 0.55, fase: 0.5 * tr(f, c1, fm) ** 2, ...MANGA_EL };
    return <AbsoluteFill><div style={{ position: "absolute", inset: 0, transform: `translate(${golpe(f - fm, 12)}px, ${golpe(f - fm, 22)}px)` }}><Lejos y={-500} /><Cerca o={o} /></div><Titular l={["NO SUELTES", "ESA MANO"]} col={RO} k={1} /></AbsoluteFill>; }
  const fn = pal("nudo") ?? 68, t0 = f - ft, baja = tr(f, fn - 1, d - 15), vu = sv(tr(f, d - 13, d)), h = mix(mix(ALTO, ALTO - 0.16, sv(tr(t0, 0, fn - ft))), 2.6, baja ** 1.9) + vu * (ALTO - 2.6);
  return <AbsoluteFill><Picado h={h} gira={0.1 * Math.sin(f / 7) + 0.25 * baja} /><Fuga k={Math.max(baja * (1 - vu) * (baja < 1 ? 1 : 0), vu * (1 - vu) * 4)} f={f} /><Titular l={["TIENES UN", "NUDO DEBAJO"]} k={pop(f, ft, 7)} /></AbsoluteFill>;
};
export const Freno: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fr = pal("freno.") ?? 30, fs = (pal("Si") ?? 44) - 2, fa = pal("abres,") ?? 57, fv = pal("te") ?? 72; void d;
  if (f < fs) { const k = pop(f, fr - 4, 8); return <AbsoluteFill><Lejos y={-500} /><Cerca o={{ cam: c3({ pos: [3.2, 0.4, 9.6], mira: [-0.2, -0.45, 0] }, C_MANO, sv(tr(f, 0, fr))), n: 0, mano: { k: 1, y: -1.45 }, aparato: 0.55, ...MANGA_EL }} /><Pildora t="APARATO DE TUBO" x={700} y={560} k={pop(f, 5, 8) * (1 - tr(f, fr - 8, fr - 4))} /><Pildora t="TU FRENO" x={690} y={1390} k={k} c={AM} tinta={T} tam={84} /></AbsoluteFill>; }
  const g = f - fa, cae = Math.max(0, f - fa - 1), y = 2.1 * cae * cae, v: Vista = { x: 40, y: 80 + Math.min(y * 0.5, 620), z: mix(1.16, 0.86, sv(tr(f, fa, fa + 14))) };
  return <AbsoluteFill><Mundo v={v} sy={golpe(f - fv, 0)}><Rapelador x={0} quien={EL} cara="miedo" cabeza={40} kB={0} arriba={-2400} />{g > 0 && <g>{[0, 1, 2].map((i) => <Silueta key={i} x={-34 - cae * 1.6 + i * 2} y={Math.max(0, 2.1 * Math.max(0, cae - i * 1.5) ** 2)} rot={-cae * 1.3} o={[0.8, 0.28, 0.14][i]} />)}{cae > 3 && [-70, -14, 44, 92].map((x, i) => <path key={x} d={`M${x - 30} ${y - 330 - i * 26} v${-Math.min(260, y * 0.4)}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />)}</g>}</Mundo></AbsoluteFill>;
};
export const Pildora: React.FC<{ t: string; x: number; y: number; k: number; c?: string; tinta?: string; tam?: number }> = ({ t, x, y, k, c = T, tinta = "#fff", tam = 54 }) => k <= 0.02 ? null : <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${0.7 + 0.3 * k})`, opacity: Math.min(1, k * 3), whiteSpace: "nowrap", fontFamily: "'Bricolage Grotesque'", fontWeight: 800, fontSize: tam, color: tinta, background: c, border: `6px solid ${c === T ? "#fff" : T}`, borderRadius: 34, padding: "4px 32px 10px" }}>{t}</div>;
const lp = (a: Pt, b: Pt, t: number): Pt => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
/** Manos al aire de ella. */
export const AIRE_A: Pt = [66, -300], AIRE_B: Pt = [-206, -236];
/** Ella con las manos `s` sueltas: 0 las dos en la cuerda · 1 las dos al aire. */
export const Suelta: React.FC<Partial<G> & { b: number; a: number; f: number; duda?: number }> = ({ b, a, f, duda = 0, ...o }) => { const m = Math.sin(f / 8) * 5; return <Rapelador x={HX} quien={ELLA} cara={b > 0.6 ? "alivio" : "normal"} cabeza={mix(34, 8, b)} cordino={4} respaldo={1} arriba={YR} mB={lp(FR, [AIRE_B[0], AIRE_B[1] + m], b)} kB={sv(b * 1.6)} aB={mix(20, 205, b)} mA={lp(SUBE, [AIRE_A[0], AIRE_A[1] - m], a)} kA={sv(a * 1.6)} aA={mix(-60, -72, a)} {...o}><Duda k={duda} /></Rapelador>; };
export const EllaE: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fn = pal("nudo.") ?? 39, fs = (pal("suelta") ?? 57) - 2, fd = pal("dos.") ?? 78, fq = (pal("¿Qué") ?? 87) - 2;
  const p = sv(tr(f, 0, 13)), z = sv(tr(f, fq, d - 4)), A: Vista = { x: 40, y: 120, z: 0.98 }, B: Vista = { x: HX + 46, y: 96, z: 1.1 }, D: Vista = { x: HX + CORD[0] + 4, y: -70, z: 2.3 };
  const v = f < 14 ? { ...entreV(A, B, p), z: mix(0.98, 1.1, p) - 0.18 * Math.sin(p * Math.PI) } : entreV(B, D, z), b = pop(f, fs, 9), a = pop(f, fd - 6, 9);
  return <AbsoluteFill><Mundo v={v} rapido={Math.sin(p * Math.PI) * 9} sy={0}><Rapelador x={0} quien={EL} cara="miedo" cabeza={40} arriba={-2400} /><Suelta f={f} b={b} a={a} duda={1 + 0.1 * Math.sin(Math.max(0, f - fq) / 3) * z} /><Foco x={HX + FR[0]} y={330} r={92} k={pop(f, fn - 10, 8) * (1 - tr(f, fs - 4, fs + 2))} /></Mundo></AbsoluteFill>;
};
export const Foco: React.FC<{ x: number; y: number; r: number; k: number; c?: string }> = ({ x, y, r, k, c = AM }) => k <= 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${1.6 - 0.6 * k})`} opacity={Math.min(1, k * 2)} fill="none"><circle r={r} stroke={T} strokeWidth={17} /><circle r={r} stroke={c} strokeWidth={9} /></g>;
export const PrusikE: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fp = pal("prusik:") ?? 8, fe = (pal("enrollado") ?? 45) - 6, fd = pal("debajo") ?? 90, fa = pal("aparato.") ?? 111, fc = (pal("Corto,") ?? 129) - 3, ft = pal("toque.") ?? 165; void fp; void d;
  // las vueltas se hacen delante de ti; luego, largo ✗ (sube hasta el aparato) → corto ✓
  const n = mix(0, 4, sv(tr(f, fe, fe + 30))), su = sv(tr(f, fc + 2, fc + 15)) * (1 - sv(tr(f, ft - 9, ft + 1))), cam = c3(c3(C_COR, { pos: [3.1, 1.1, 8.8], mira: [-0.3, 0.55, 0] }, sv(tr(f, fd - 12, fd + 8))), { pos: [3.0, 1.2, 8.2], mira: [-0.3, 0.62, 0] }, tr(f, fd, d));
  return <AbsoluteFill><Lejos x={HX} y={-500} /><div style={{ position: "absolute", inset: 0, transform: `translateX(${golpe(f - fc - 15, 12)}px)` }}><Cerca o={{ cam, n: Math.max(n, 0.02), aprieta: 0.75, y: su * 1.17, largo: 1 + su * 0.5, aparato: 1.75, ...MANGA_ELLA }} /></div>
    <Pildora t="PRUSIK" x={540} y={470} k={f < 4 ? 0.01 : pop(f, 4, 9) * (1 - tr(f, fe - 4, fe))} c="#35C9C1" tinta={T} tam={128} /><Pildora t="nudo machard" x={735} y={1290} k={pop(f, fe + 30, 8) * (1 - tr(f, fd - 8, fd - 2))} tam={54} />
    <Pildora t="APARATO" x={770} y={560} k={pop(f, fa - 16, 8) * (1 - tr(f, fc - 2, fc + 3))} /><Pildora t="SI LO TOCA, PUEDE FALLAR" x={540} y={1500} k={su > 0.9 ? 1 : 0} c={RO} tam={62} /><Pildora t="CORTO" x={540} y={1500} k={pop(f, ft - 2, 7)} c={VE} tam={84} /></AbsoluteFill>;
};
