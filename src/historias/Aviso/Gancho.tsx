// E151 · gancho v2: se cuelga (tirón) → el tornillo sale a tirones → su cara → ◀◀ rebobina → «te estaba avisando».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Mota, sv, Titular, tr } from "../Friend/comun";
import { cam, ENGANCHE, proy } from "../Tornillo/escena3d";
import { Foco, Lara, mezclaCam, POSES, ROJO, T } from "../Tornillo/comun";
import type { Cam } from "../Tornillo/Escena";
import { Chorro, CER, DUDA, GATOS, Grieta, IVO, Ivo, MED, PIEL, Toma } from "./comun";
/** Primer plano del cierre: la mano entra y agarra la cinta (empalma con «Te cuelgas»). */
export const Agarra: React.FC<{ en: number; children?: React.ReactNode }> = ({ en, children }) => {
  const c = CER(30, 3.3, [-0.42, -0.5, 0]), s = 1 - sv(en);
  return <Toma o={{ cam: c, roca: { cerca: true }, ...DUDA, cinta: true, mano: s < 1 ? { pos: [-1.15 - 2.6 * s, -1.75 - 0.9 * s, -0.42], rot: [0, 180, -78], tipo: "puno", ...PIEL } : undefined }} d={-60}><Chorro c={c} o={0.75} /><Grieta c={c} />{children}</Toma>;
};
/** Colgado de la cinta. `b` = bote (dm hacia abajo), `s` = cuánto ha salido el tornillo (dm). */
const Colgado: React.FC<{ c: Cam; b: number; s: number; cara?: "miedo" | "chulo"; d?: number; pierna?: number }> = ({ c, b, s, cara = "miedo", d = 0, pierna = 0 }) => {
  const a = POSES.colgada, x = ENGANCHE[0] - 1.2 - s, y = ENGANCHE[1] - 1.35 - b;
  return <Toma o={{ cam: c, roca: {}, ...DUDA, cinta: true, mueve: [-s, -0.3 * s, 0], pend: 0 }} d={d}><Chorro c={c} o={0.75} />
    <Lara cam={c} x={x} y={y} asp={IVO} gatos={GATOS} cara={cara} pose={{ a: { ...a, piernaA: [a.piernaA[0] + 12 * pierna, a.piernaA[1] + 18 * pierna], piernaB: [a.piernaB[0] - 9 * pierna, a.piernaB[1] - 14 * pierna], brazoB: [a.brazoB[0] - 26 * pierna, a.brazoB[1] - 20 * pierna] }, A: [-0.5 - s, -2.75 - b * 0.4], altaA: false, cierraB: 0 }} cuerda={(n, m) => `M${n.x} ${n.y} C${n.x + m * 0.6} ${n.y + m * 2} ${n.x - m * 0.8} ${n.y + m * 4} ${n.x - m * 0.3} ${n.y + m * 14}`} /></Toma>;
};
const TIR = [0, 9, 17]; // tirones del tornillo (fotogramas desde «Y»)
const sale = (k: number) => TIR.reduce((s, t, i) => s + [0.055, 0.075, 0.12][i] * sv(tr(k, t, t + 3)), 0), sac = (k: number) => TIR.reduce((s, t) => s + (k >= t && k < t + 9 ? Math.exp(-(k - t) / 3) * Math.sin((k - t) * 2.4) : 0), 0);
export const Gancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, a = w("Y", 22) - 2, b = w("Aguanta", 44) - 2, r = w("Rebobina:", 62) - 2, e = w("estaba", 100) - 7, av = w("avisando.", 100);
  const bote = (k: number) => 0.9 * (1 - Math.exp(-k / 3.5) * Math.cos(k * 0.55)) - 0.35;
  if (f < a) { const t = f / a, c = cam(17, 15.4 - 1.4 * t, [-1.9, 0.2 - 0.25 * bote(f + 3) * Math.exp(-f / 8), 0]); return <><Colgado c={c} b={bote(f + 3)} s={0} pierna={Math.exp(-f / 9) * Math.cos(f * 0.5)} /><Titular l={["TE CUELGAS"]} tam={132} /></>; }
  if (f < b) { const k = f - a, s = sale(k), q = sac(k), c = CER(30 - 4 * tr(k, 0, b - a), 2.5 - 0.5 * tr(k, 0, b - a), [-0.2 - 0.5 * s + 0.02 * q, -0.1 + 0.03 * q, 0]), p = proy([-0.02, -0.02, 0], c);
    return <><Toma o={{ cam: c, roca: { cerca: true }, ...DUDA, tornillo: {}, chapa: { ...DUDA.chapa, giro: 5 * s * 10 * 0.3 + 2 * q }, cinta: true, mueve: [-s, -0.25 * s, 0] }}><Chorro c={c} o={0.8} /><Grieta c={c} />{TIR.map((t, i) => <Mota key={i} x={p.x + 20} y={p.y + 30} d={-1} t={k - t} n={14 + i * 5} s={1.6 + i * 0.5} />)}</Toma><Titular l={["Y SE MUEVE"]} col={ROJO} tam={132} k={tr(k, 0, 5)} /></>; }
  if (f < r) { const k = f - b, g = sac(k + 9) * 0.6, c = cam(20, 11.2 - 1.3 * tr(k, 0, r - b), [-2.35 + 0.05 * g, 0.25 + 0.06 * g, 0]); return <><Colgado c={c} b={0.55 + 0.05 * g} s={0.24 + 0.04 * sv(tr(k, 6, 9))} /><Titular l={["¿AGUANTA?"]} tam={136} k={tr(k, 0, 5)} /></>; }
  if (f < e) { const k = tr(f, r, e), atras = k < 0.42; // ◀◀ hacia atrás a saltos
    const c = atras ? CER(27, 2.1, [-0.24, -0.1, 0]) : k < 0.68 ? cam(17, 14.4, [-1.9, 0.1, 0]) : MED(7.4, -1.2), s = 0.25 * (1 - tr(k, 0, 0.4));
    return <><div style={{ position: "absolute", inset: 0, filter: "saturate(.55) contrast(1.08)" }}>{atras ? <Toma o={{ cam: c, roca: { cerca: true }, ...DUDA, cinta: true, mueve: [-s, -0.25 * s, 0] }}><Chorro c={c} o={0.8} /><Grieta c={c} /></Toma> : k < 0.68 ? <Colgado c={c} b={0.55 * (1 - tr(k, 0.42, 0.68))} s={0} /> : <Toma o={{ cam: c, roca: {}, ...DUDA, cinta: true }}><Chorro c={c} o={0.75} /><Ivo c={c} cara="duda" mano={[-0.62, -2.75]} /></Toma>}</div>
      <AbsoluteFill>{[0, 1, 2].map((i) => <div key={i} style={{ position: "absolute", left: 0, width: 1080, top: ((f * 97 + i * 700) % 2100) - 100, height: 46 + i * 22, background: "rgba(255,255,255,.2)" }} />)}</AbsoluteFill>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(${540 - 8 * (f % 4)} 1180)`} fill="#fff" stroke={T} strokeWidth={18} strokeLinejoin="round"><path d="M0 -95 L-150 0 L0 95 Z M150 -95 L0 0 L150 95 Z" /></g></svg><Titular l={["REBOBINA"]} tam={124} col="#fff" k={tr(f, r, r + 4)} /></>; }
  const c = mezclaCam(CER(34, 3.1, [-0.2, -0.25, 0]), CER(46, 2.2, [-0.08, -0.12, 0]), sv(tr(f, e, d)));
  return <><Toma o={{ cam: c, roca: { cerca: true }, ...DUDA }}><Chorro c={c} o={0.8} /><Grieta c={c} /><Foco c={c} p={[-0.1, -0.12, -0.05]} r={0.44} k={sv(tr(f, av - 6, av + 4))} f={f} /></Toma><Titular l={["TE ESTABA", "AVISANDO"]} tam={120} k={tr(f, e, e + 5)} /></>;
};
