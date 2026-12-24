// E140 · tiempos, cámara 2D, poses de la escaladora y rótulos.
import React from "react";
import { AbsoluteFill } from "remotion";
import type { Cara } from "../../piezas/Escalador";
import { REPARTO } from "../../piezas/kit";
import type { Aspecto } from "../../piezas/Rasgos";
import { fuenteTitulo } from "../../tema";
import type { Escena } from "../../tipos";
import { Nota, ROJ, T } from "./cinta";
import { Buena, bx, CHAPA, ChapaPerfil, Cielo, CintaPerfil, Ella, JUG, Pared, Puesta, type P } from "./perfil";
export type Pr = { e: Escena; d: number; en: (w: string, n?: number) => number };
export const s01 = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
export const tr = (f: number, a: number, n: number) => s01((f - a) / n);
export const L = (a: number, b: number, t: number) => a + (b - a) * t;
export const LP = (a: P, b: P, t: number): P => [L(a[0], b[0], t), L(a[1], b[1], t)];
/** Aparece con rebote leve. */
export const pop = (f: number, a: number) => { const x = Math.max(0, (f - a) / 9); return x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };
export type Cam2 = [x: number, y: number, k: number];
export const LC = (a: Cam2, b: Cam2, t: number): Cam2 => [L(a[0], b[0], t), L(a[1], b[1], t), L(a[2], b[2], t)];
/** Del mundo a la pantalla. */
export const pt = (c: Cam2, v: P): P => [540 + (v[0] - c[0]) * c[2], 960 + (v[1] - c[1]) * c[2]];
export const N: React.FC<Omit<React.ComponentProps<typeof Nota>, "fuente">> = (p) => <Nota {...p} fuente={fuenteTitulo} />;
/** Plano de perfil: cielo con paralaje, pared con su vía y lo que vaya encima en coordenadas de pantalla. */
export const Vista: React.FC<{ cam: Cam2; children?: React.ReactNode; encima?: React.ReactNode; bola?: number; brillo?: number; limpia?: boolean }> = ({ cam, children, encima, bola = 0, brillo = 0, limpia }) => <AbsoluteFill><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
  <g transform={`translate(${540 + (540 - cam[0]) * 0.1} ${960 + (960 - cam[1]) * 0.14}) scale(${1.13 + (cam[2] - 1) * 0.08}) translate(-540 -960)`}><Cielo /></g>
  <g transform={`translate(540 960) scale(${cam[2]}) translate(${-cam[0]} ${-cam[1]})`}><Pared />{!limpia && <Bola o={bola} />}<Regletas o={bola} /><ChapaPerfil k={1.25} /><Buena />{brillo > 0 && <ellipse cx={JUG[0]} cy={JUG[1]} rx={92} ry={60} fill="none" stroke="#45C08A" strokeWidth={11} opacity={brillo} />}{children}</g>{encima}</svg></AbsoluteFill>;
const BOLA = "M602 930 C566 852 518 764 526 664 C536 560 602 480 640 372";
const Bola: React.FC<{ o: number }> = ({ o }) => o <= 0 ? null : <g fill="none" strokeLinecap="round" strokeDasharray={`${o * 620} 900`}><path d={BOLA} stroke={ROJ} strokeWidth={56} opacity={0.42} /></g>;
/** Presas malas: regletas de nada en la panza. */
const Regletas: React.FC<{ o: number }> = ({ o }) => <g>{[905, 832, 762, 640, 575].map((y) => <path key={y} d={`M${bx(y) + 6} ${y - 5} q-16 -1 -18 7 q9 7 24 4 Z`} fill={o > 0.5 ? "#F5B3A8" : "#DDE1E9"} stroke="#69728A" strokeWidth={3} />)}</g>;
export type Pose = { cad: P; torso: number; cabeza: number; mA: P; mB: P; pA: P; pB: P };
export const MJ: P = [JUG[0] - 30, JUG[1] + 2], ALTA: P = [bx(505) - 4, 500];
/** Pie en la presa buena, por fuera de la cinta que cuelga (nunca encima de una exprés). */
export const PIE: P = [594, 986];
/** Colgada cómoda de la buena, la otra mano suelta. */
export const BIEN: Pose = { cad: [448, 1292], torso: -4, cabeza: -16, mA: MJ, mB: [346, 1326], pA: [630, 1352], pB: [622, 1484] };
export const ALARGA: Pose = { ...BIEN, cabeza: -28, mB: [526, 934] };
export const BOLA1: Pose = { cad: [372, 1112], torso: 8, cabeza: -18, mA: [bx(832) - 4, 836], mB: [bx(762) - 4, 766], pA: PIE, pB: [430, 1346] };
export const BOLA2: Pose = { cad: [378, 934], torso: 6, cabeza: -18, mA: [bx(762) - 4, 766], mB: [bx(640) - 4, 644], pA: PIE, pB: [404, 1172] };
export const ARRIBA: Pose = { cad: [450, 782], torso: -3, cabeza: -10, mA: ALTA, mB: [bx(575) - 6, 575], pA: PIE, pB: [470, 1030] };
/** Un movimiento: mano, cuerpo, mano, pies (cada uno en su ventana). */
export const mov = (a: Pose, b: Pose, t: number): Pose => { const w = (i: number, f: number) => s01((t - i) / (f - i)), u = w(0.12, 0.9); return { cad: LP(a.cad, b.cad, u), torso: L(a.torso, b.torso, u), cabeza: L(a.cabeza, b.cabeza, u), mB: LP(a.mB, b.mB, w(0, 0.4)), mA: LP(a.mA, b.mA, w(0.38, 0.75)), pB: LP(a.pB, b.pB, w(0.3, 0.7)), pA: LP(a.pA, b.pA, w(0.6, 1)) }; };
export const B0: P = [667, 1684], BAJA = " C676 1780 640 1850 650 1980 V3100";
/** Mosquetón de la cuerda de la cinta larga (y de una normal) ya colgadas de la chapa. */
export const MOSL: P = [CHAPA[0] - 5, 1006], MOSN: P = [CHAPA[0] - 8, 868];
/** Trazado de la cuerda desde el nudo pasando por `v` hasta la última chapa y abajo. `comba`: cuánta sobra. */
export const soga = (p: Pose, v: P[] = [], comba = 0): string => { const n: P = [p.cad[0] + 24 + p.torso, p.cad[1] - 48], q = [n, ...v, B0]; let d = ""; for (let i = 1; i < q.length; i++) { const a = q[i - 1], b = q[i], dy = b[1] - a[1], s = i === 1 ? comba : comba * 0.4; d += ` C${a[0] + (b[0] - a[0]) * 0.18 - s * 0.35} ${a[1] + dy * 0.36 + s} ${a[0] + (b[0] - a[0]) * 0.72 - s * 0.2} ${a[1] + dy * 0.7 + s} ${b[0]} ${b[1]}`; } return d + BAJA; };
/** Escaladora en una pose, con su cuerda y la exprés de abajo. `enMano`: qué lleva en la mano suelta. */
export const Quien: React.FC<{ p: Pose; cara: Cara; f?: number; suda?: boolean; via?: P[]; comba?: number; id: string; aspecto?: Aspecto; enMano?: { h: P; larga?: boolean; abre?: number }; tiembla?: number; medio?: React.ReactNode }> = ({ p, cara, f = 0, suda, via = [], comba = 0, id, aspecto = REPARTO.ella, enMano, tiembla = 0, medio }) => {
  const r = Math.sin(f / 9) * 3, q: Pose = { ...p, cad: [p.cad[0] + tiembla * 3 * Math.sin(f * 2.3), p.cad[1] + r + tiembla * 2 * Math.sin(f * 3.1)], cabeza: p.cabeza + Math.sin(f / 11) * 1.6 };
  return <g>{enMano && <CintaPerfil m={p.mB} h={enMano.h} larga={enMano.larga} abre={enMano.abre} />}<Ella id={id} {...q} cara={cara} aspecto={aspecto} brazo medio={medio} sudor={suda ? f : undefined} cuerda={soga(q, via, comba)} /><Puesta v={[684, 1604]} />{enMano && <circle cx={p.mB[0]} cy={p.mB[1]} r={24} fill={aspecto.piel} />}</g>; };
/** Cinta colgada de la chapa: larga o normal. */
export const Colgada: React.FC<{ larga?: boolean; abre?: number; k?: number }> = ({ larga, abre = 0, k = 1 }) => k <= 0 ? null : <CintaPerfil m={[CHAPA[0] - 8, CHAPA[1] - 4 + (larga ? 250 : 110)]} h={[CHAPA[0] - 14, CHAPA[1] - 4]} larga={larga} abre={abre} />;
/** Ficha con ✓ o ✗ (como en los otros vídeos). */
export const Ficha: React.FC<{ t: string; ok?: boolean; k: number; y?: number; x?: number; s?: number }> = ({ t, ok, k, y = 1450, x = 340, s = 1 }) => { if (k <= 0) return null; const w = t.length * 33 + 150; return <g transform={`translate(${x} ${y}) scale(${k * s})`}><rect x={-w / 2} y={-50} width={w} height={106} rx={30} fill={T} opacity={0.35} transform="translate(0 10)" /><rect x={-w / 2} y={-52} width={w} height={104} rx={30} fill={ok ? "#2FA873" : ROJ} stroke={T} strokeWidth={9} />
  <path d={ok ? "M-20 0 L-6 15 L20 -15" : "M-15 -15 L15 15 M15 -15 L-15 15"} transform={`translate(${-w / 2 + 58} 0)`} stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" /><text x={34} y={19} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={54} fill="#fff">{t}</text></g>; };
