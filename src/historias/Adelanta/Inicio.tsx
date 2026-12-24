// Gancho en tres frases (abre · contradice · pregunta) y primera pista.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Cuerpo3 } from "../Altos/Cuerpo3";
import { cuelga, sentado } from "../Altos/poses";
import type { Pose } from "../Altos/esqueleto";
import { AM, Cam3, Golpe, Polvo, RO, Titulo, mix, pop, sv, tr } from "../Altos/piezas";
import { Bloque, Esc, Estela, ROPA, X, estirado, pie, vuela } from "../Semana/Arranques";
import { Semana3, SemanaTu, Trepa3, Via, sacaPaso } from "./comun";
/** Los dos en el bloque de ella. `t` 0–1 = la mano va a la última presa. */
export const Dos: React.FC<{ t: number; f: number; golpe?: number }> = ({ t, f, golpe = -1 }) => { const p = sacaPaso(t), q: Pose = { ...p, agI: t > 0.93 ? 1 : 0.15, manoI: { ...p.manoI, n: p.manoI.n + 40 * Math.sin(t * Math.PI) } }; return <Esc z={0}>
  <g transform="translate(-40 330)"><Bloque t="ella" z={0} /><Cuerpo3 q="ella" p={{ ...q, cadera: { ...q.cadera, y: q.cadera.y + 3 * Math.sin(f / 9) } }} g="alivio" cae={14 * (1 - t) * 4} /><Golpe x={444} y={440} g={golpe} r={74} c={AM} /><Polvo x={444} y={436} g={golpe} s={0.8} /></g>
  <Cuerpo3 q="el" p={{ ...sentado(850), mira: -82, nod: 34 + 2.5 * Math.sin(f / 8) }} g="normal" /></Esc>; };
export const PGancho: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fd = pal("después") ?? 25, ft = (pal("después") ?? 25) + 14 /* «tú» casa con «Tu» sin tilde */, fy = pal("ya") ?? 57, fa = pal("adelantado.") ?? 71, fv = (pal("vais") ?? 97) - 4, fm = pal("mismos") ?? 108, fq = (pal("hace") ?? 143) - 6, fe = pal("ella") ?? 149, fn = pal("no?") ?? 169;
  if (f < fv) {
    const a = sv(tr(f, ft - 13, ft - 2)), b = sv(tr(f, fy - 2, fa - 2)), t = mix(0.72, 1, sv(tr(f, 0, 7)));
    return <AbsoluteFill><Cam3 x={mix(mix(690, 800, a), 520, b)} y={mix(mix(1085, 1390, a), 790, b)} z={mix(mix(1.32 + 0.0015 * f, 1.75, a), 1.72, b) + 0.0012 * Math.max(0, f - fa)} r={mix(2 * a, -2, b)}><Dos t={t} f={f} golpe={f - 7} /></Cam3>
      {f < fy - 2 ? <Titulo tam={122} l={[{ t: "EMPEZÓ", k: 1 }, { t: "DESPUÉS", k: 1 }, { t: "QUE TÚ", k: 0.9 + 0.1 * pop(f, ft - 8, 8), c: AM }]} /> : <Titulo tam={132} l={[{ t: "Y YA TE HA", k: pop(f, fy - 2, 8) }, { t: "ADELANTADO", k: pop(f, fa - 2, 8), c: RO }]} />}{void fd}</AbsoluteFill>;
  }
  if (f < fq) {
    const g = f - fv, r = Math.max(0, 1 - g / 6) ** 2, s = 6 * Math.sin(f / 5), L = 285, R = 800, m = (p: Pose, x: number): Pose => { const o: any = { ...p }; for (const k of ["cadera", "hombros", "manoD", "manoI", "pieD", "pieI"]) o[k] = { ...(p as any)[k], x: (p as any)[k].x + x - X }; return o; };
    const el = cuelga(X, "el"), ella = cuelga(X, "ella");
    return <AbsoluteFill><Cam3 x={543 + 200 * r} y={1035 - 0.3 * g} z={0.96}><Esc z={2}><g transform={`translate(${L - X} 0)`}><Bloque t="pie" z={2} /></g><g transform={`translate(${R - X} 0)`}><Bloque t="pie" z={2} /></g><Cuerpo3 q="el" p={{ ...m(el, L), cadera: { ...el.cadera, x: L + s } }} g="normal" /><Cuerpo3 q="ella" p={{ ...m(ella, R), cadera: { ...ella.cadera, x: R - s } }} g="normal" /></Esc></Cam3>
      <Titulo tam={132} l={[{ t: "Y VAIS LOS", k: pop(f, fv, 7) }, { t: "MISMOS DÍAS", k: pop(f, fm - 2, 8), c: AM }]} /><SemanaTu y={1130} k={pop(f, fv + 3, 8)} /><SemanaTu y={1345} quien="ELLA" c="#94762A" k={pop(f, fm, 8)} /></AbsoluteFill>;
  }
  const g = f - fq;
  return <AbsoluteFill><Cam3 x={810} y={1420} z={1.62 + 0.0025 * g} r={2}><Dos t={1} f={f} /></Cam3>
    <Titulo tam={128} l={[{ t: "¿QUÉ HACE", k: pop(f, fq, 7) }, { t: "ELLA", k: pop(f, fe - 2, 7), c: AM }, { t: "QUE TÚ NO?", k: pop(f, fn - 10, 7) }]} /><Semana3 ab={[0, 0, 0]} k={pop(f, fe - 4, 8)} /></AbsoluteFill>;
};
/** «Tú te subes a lo que salga»: tres bloques, tres cortes. «Ella ya sabe a qué va»: se destapa el lunes. */
export const PPista: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fs = pal("salga.") ?? 26, fe = (pal("Ella") ?? 43) - 2, fq = (pal("sabe") ?? 58) + 13, c1 = 10, c2 = 20;
  if (f < fe) {
    const i = f < c1 ? 0 : f < c2 ? 1 : 2, g = f - [0, c1, c2][i], tm = Math.sin(f * 2.1) * 2.5, cae = sv(tr(f, c2 + 3, fe + 4)), y = mix(1000, 1330, cae * cae);
    return <AbsoluteFill><Cam3 x={[600, 500, 580][i]} y={[800, 860, mix(960, 1130, cae)][i]} z={[1.32, 1.26, 1.18][i] + 0.004 * g} r={[-3, 3, -4][i]}>
      {i === 0 && <Esc z={1}><Bloque t="estira" z={1} /><Cuerpo3 q="el" p={{ ...estirado, cadera: { ...estirado.cadera, y: 1000 - 8 * Math.sin(g / 3), x: X + 8 + tm } }} g="esfuerzo" /></Esc>}
      {i === 1 && <Esc z={3} esp><Bloque t="pie" z={3} /><Cuerpo3 q="el" p={{ ...pie, cadera: { ...pie.cadera, x: pie.cadera.x + tm } }} g="esfuerzo" ropa={ROPA[1]} /></Esc>}
      {i === 2 && <Esc z={2}><Bloque t="vuela" z={2} /><Estela y={y} /><Cuerpo3 q="el" p={vuela(y)} g="alivio" ropa={ROPA[2]} /></Esc>}</Cam3><SemanaTu y={1330} n={i + 1} t="LO QUE SALGA" />{void fs}</AbsoluteFill>;
  }
  const g = f - fe;
  return <AbsoluteFill><Cam3 x={540} y={1300 - 0.8 * g} z={1.42 + 0.002 * g}><Esc z={3}><Via z={3} a={14} /><Trepa3 p={0.0001 + 0.9 * sv(tr(f, fe + 6, fe + 40))} g="normal" /></Esc></Cam3><Semana3 ab={[tr(f, fq - 6, fq + 4), 0, 0]} on={0} /></AbsoluteFill>;
};
