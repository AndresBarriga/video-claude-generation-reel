// E150 · 5) la prueba que falla, 6) una vuelta más, 7) a media pared, 8) cierre que enlaza con el fotograma 0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Titular } from "../Friend/comun";
import { AM, golpe, pop, RO, VE } from "../Toca/piezas";
import { Cerca } from "./Cerca";
import { C_AMB, C_COR, c3, ElF0, Foco, MANGA_ELLA, Pildora, Suelta, V0 } from "./Esc1";
import { ELLA, FR, Rapelador, SUBE } from "./gente";
import { entreV, HX, Lejos, mix, Mundo, PARED, Reunion, sv, T, tr, YR, type Pt, type Vista } from "./mundo";
/** Cadera de ella cuando está arriba, en la reunión. */
const YA = YR + 560, XM = PARED - 62;
const Cabo: React.FC<{ k: number }> = ({ k }) => { const D = `M${HX + 16} ${YA - 16} C${HX - 70} ${YA - 190} ${HX + 20} ${YA - 480} ${HX + XM} ${YR + 14}`; return <g fill="none" strokeLinecap="round"><path d={D} stroke={T} strokeWidth={24} /><path d={D} stroke="#F2B632" strokeWidth={14} />{k > 0.02 && <path d={D} stroke="#fff" strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />}</g>; };
const Arriba: React.FC<{ f: number; kCabo: number; n?: number }> = ({ f, kCabo, n = 3 }) => <g><Cabo k={kCabo} /><Rapelador x={HX} y={YA} quien={ELLA} cara="normal" cabeza={36 + 2 * Math.sin(f / 10)} cordino={n} kLio={0} arriba={YR + 20} fin={4200} /><Reunion x={HX + XM} y={YR} s={1.15} /></g>;
export const Falla: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fb = pal("bajar") ?? 30, fp = pal("probó.") ?? 48, fA = pal("Atada") ?? 60, fl = (pal("aflojó") ?? 95) - 3, fy = pal("y") ?? 129, fn = pal("no") ?? 132, fm = pal("mordió.") ?? 138; void fp; void fn;
  if (f < fl) { const t = sv(tr(f, 2, fb)), v = entreV({ x: HX + 46, y: 96, z: 1.05 }, { x: HX + 60, y: YA - 130, z: 1.02 }, t), m = Math.sin(t * Math.PI), z = sv(tr(f, fA - 6, fl)); // la cámara sube por la cuerda
    return <AbsoluteFill><Mundo v={{ ...v, x: v.x + 20 * z, y: v.y - 70 * z, z: v.z - 0.22 * m + 0.12 * z }} rapido={m * 7}>{t <= 0.45 && <Suelta f={f} b={0} a={0} respaldo={0} />}{t > 0.45 && <Arriba f={f} kCabo={sv(tr(f, fA, fA + 16))} />}</Mundo><Pildora t="ANTES DE BAJAR" x={540} y={1380} k={pop(f, fb - 6, 8) * (1 - tr(f, fA - 6, fA))} tam={72} /><Pildora t="SIGUE ATADA" x={300} y={600} k={pop(f, fA + 8, 8)} c="#F2B632" tinta={T} tam={62} /></AbsoluteFill>; }
  // de cerca: afloja… la cuerda resbala entre las vueltas y la mano la vuelve a cerrar
  const ab = sv(tr(f, fl + 4, fl + 22)), s = tr(f, fy - 2, fm + 8), ci = sv(tr(f, fm + 5, fm + 10)), fase = 2.6 * s ** 1.6, k = mix(mix(1, 0.34, ab), 1, ci);
  return <AbsoluteFill><Lejos x={HX} y={-900} /><div style={{ position: "absolute", inset: 0, transform: `translate(${s > 0 && ci < 0.5 ? Math.sin(f * 2.3) * 5 : 0}px, ${golpe(f - fm - 10, 18)}px)` }}><Cerca o={{ cam: c3(C_AMB, { pos: [3.0, 0.7, 8.6], mira: [-0.25, -0.2, 0] }, tr(f, fl, d)), n: 3, aprieta: 0.06, y: 0.05 * Math.sin(s * 9), fase, mano: { k, y: -1.5 }, aparato: 2.5, ...MANGA_ELLA }} /></div>{s > 0.02 && <Sube k={Math.min(1, s * 3) * (1 - ci)} f={f} c={RO} />}<Pildora t="RESBALA" x={540} y={470} k={pop(f, fm - 2, 6)} c={RO} tam={104} /></AbsoluteFill>;
};
/** Flechas que suben pegadas a la cuerda. */
const Sube: React.FC<{ k: number; f: number; c: string }> = ({ k, f, c }) => k <= 0.02 ? null : <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k}>{[0, 1, 2].map((i) => { const t = (f * 0.07 + i / 3) % 1, y = 1180 - t * 620, o = Math.sin(t * Math.PI); return <g key={i} opacity={o}><path d={`M712 ${y + 34} l46 -46 l46 46`} stroke={T} strokeWidth={34} /><path d={`M712 ${y + 34} l46 -46 l46 46`} stroke={c} strokeWidth={19} /></g>; })}</g></svg>;
export const Muerde: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fv = pal("vuelta.") ?? 32, fa = (pal("añade") ?? 50) - 5, fp = (pal("prueba") ?? 67), fc = (pal("Cada") ?? 103) - 2, fa2 = pal("aprieta") ?? 128, fm = pal("muerde.") ?? 169; void fv;
  const n = mix(3, 4, sv(tr(f, fa, fa + 15))), ab = sv(tr(f, fp + 2, fp + 20)), A = mix(mix(0.06, 0.35, tr(f, fa + 15, fp)), 1, sv(tr(f, fa2, fm))), br = f < fa2 - 2 ? undefined : Math.floor(mix(0, 4.99, tr(f, fa2, fm - 6))) - 1;
  const fase = 0.5 * sv(tr(f, fp + 10, fm)) * 1.1, ten = sv(tr(f, fm - 8, fm)), z1 = sv(tr(f, fc - 8, fc + 8)), cam = c3(c3(C_COR, C_AMB, sv(tr(f, fp - 8, fp + 8))), { pos: [1.5, 0.45, 4.1], mira: [-0.16, 0.08, 0] }, z1);
  return <AbsoluteFill><Lejos x={HX} y={-900} apaga={0.25 * z1} /><div style={{ position: "absolute", inset: 0, transform: `translate(${golpe(f - fm, 10)}px, ${golpe(f - fm, 26)}px)` }}><Cerca o={{ cam, n, aprieta: A, y: 0.1 * ten + 0.05 * tr(f, fa2, fm), fase, brilla: f < fm + 2 ? br : undefined, mano: f > fp - 9 && z1 < 1 ? { k: mix(1, 0.34, ab), y: mix(-4, -1.5, sv(tr(f, fp - 9, fp + 4))) } : undefined, aparato: 2.5, ...MANGA_ELLA }} /></div>
    <Pildora t={f < fa + 9 ? "3 VUELTAS" : "4 VUELTAS"} x={540} y={1400} k={f < fa + 9 ? pop(f, 6, 7) : pop(f, fa + 9, 7) * (1 - tr(f, fp - 2, fp + 3))} c={f < fa + 9 ? T : AM} tinta={f < fa + 9 ? "#fff" : T} tam={84} /><Pildora t="MUERDE" x={540} y={1440} k={pop(f, fm - 1, 6)} c={VE} tam={128} /><Pildora t="depende de tu cuerda y tu cordino" x={540} y={1505} k={pop(f, fa + 14, 7) * (1 - tr(f, fp - 2, fp + 3))} tam={42} />{void d}</AbsoluteFill>;
};
const NUD: Pt = [FR[0] + 2, 150];
export const Ahora: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fd = (pal("deja") ?? 45) - 3, fm = pal("muerda,") ?? 63, fq = pal("¿Aguanta?") ?? 117, fh = (pal("Haz") ?? 138) - 3, fc = pal("cuerda,") ?? 174, fe = (pal("como") ?? 213) - 3, fA = (pal("Ahora") ?? 237) - 2, fs = (pal("suelta.") ?? 255) - 3;
  if (f < fd) { const t = sv(tr(f, 0, 20)), v = entreV({ x: HX + 60, y: YA, z: 0.9 }, { x: HX + 40, y: 130, z: 1.06 }, t); return <AbsoluteFill><Mundo v={v} rapido={Math.sin(t * Math.PI) * 8}><Rapelador x={HX} quien={ELLA} cara="normal" cabeza={40} cordino={4} arriba={YR} />{t < 0.5 && <Reunion x={HX + XM} y={YR} />}<Foco x={HX + FR[0]} y={330} r={92} k={pop(f, 22, 8)} /></Mundo></AbsoluteFill>; }
  if (f < fe) { const ab = sv(tr(f, fd + 4, fm)), te = sv(tr(f, fm - 6, fm + 2)), ve = sv(tr(f, fh - 6, fh + 10)), kn = sv(tr(f, fh + 14, fc + 2)), cam = c3(C_AMB, { pos: [3.4, -0.9, 10.6], mira: [-0.35, -1.45, 0] }, ve); // muerde con la mano todavía puesta → nudo por debajo
    return <AbsoluteFill><Lejos x={HX} y={-500} /><div style={{ position: "absolute", inset: 0, transform: `translateY(${golpe(f - fm, 16) + golpe(f - fc, 12)}px)` }}><Cerca o={{ cam, n: 4, aprieta: mix(0.4, 1, te), y: 0.1 * te, fase: 0.35 * sv(tr(f, fd + 6, fm)), mano: { k: mix(1, 0.34, ab) + 0.66 * sv(tr(f, fq + 8, fh)), y: -1.5 }, nudo: f > fh + 2 ? { y: -3.15, k: kn } : undefined, aparato: 2.5, ...MANGA_ELLA }} /></div>
      <Pildora t="SIN SOLTAR TODAVÍA" x={540} y={470} k={pop(f, fm + 6, 8) * (1 - tr(f, fq - 4, fq))} tam={66} /><Pildora t="¿AGUANTA?" x={540} y={480} k={pop(f, fq - 2, 7) * (1 - tr(f, fh - 5, fh))} c={AM} tinta={T} tam={104} /><Pildora t="NUDO POR DEBAJO" x={292} y={1500} k={pop(f, fc - 2, 7)} c={VE} tam={42} /></AbsoluteFill>; }
  // ahora sí: suelta la de abajo, suelta la de arriba y deshace el lío con las dos
  const b = pop(f, fs, 8), a = pop(f, fs + 5, 8), w = sv(tr(f, fs - 16, fs)), v = entreV({ x: HX + 40, y: 110, z: 1.35 }, { x: HX + 30, y: 130, z: 1.12 }, w);
  return <AbsoluteFill><Mundo v={v} sy={golpe(f - fs - 3, 10)}><Suelta f={f} b={b} a={a} respaldo={1} cara={f < fs ? "normal" : "alivio"} /><Foco x={HX + NUD[0]} y={NUD[1]} r={56} c={VE} k={pop(f, fe, 7) * (1 - tr(f, fA - 2, fA + 4))} /></Mundo>{void d}</AbsoluteFill>;
};
export const Cta: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), c1 = (pal("rapela") ?? 37) - 2;
  if (f < c1) { const u = sv(tr(f, 2, 12)), k = 1 - sv(tr(f, 12, 24)), m = Math.sin(f * 0.9) * 12 * u * (k > 0.05 ? 1 : 0), A: Pt = [mix(66, -66, u), mix(-300, 20 + m, u)], B: Pt = [mix(-206, -128, u), mix(-236, 14 - m, u)]; // recoge la cuerda y deshace el lío con las dos manos
    return <AbsoluteFill><Mundo v={{ x: HX + 30, y: 110, z: 1.2 }}><Rapelador x={HX} quien={ELLA} cara={k < 0.3 ? "risa" : "normal"} cabeza={40} cordino={4} respaldo={1} arriba={YR} mA={A} mB={B} aA={120} aB={80} kA={0.25} kB={0.25} recoge={u} kLio={k} yRes={150} /></Mundo><Titular l={["MÁNDASELO A QUIEN", "RAPELA CONTIGO"]} tam={92} k={pop(f, 0, 7)} /></AbsoluteFill>; }
  return <AbsoluteFill><Mundo v={entreV({ x: 60, y: 62, z: 1.16 }, V0, sv(tr(f, c1, d - 2)))}><ElF0 k={mix(0, 0.62, sv(tr(f, c1 + 10, d - 2)))} f={0} /></Mundo><Titular l={["MÁNDASELO A QUIEN", "RAPELA CONTIGO"]} tam={92} /></AbsoluteFill>;
};
void SUBE;
