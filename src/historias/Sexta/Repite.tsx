// E136 · la misma caída tres veces, quitando una causa cada vez. Las tres salvan; solo una sobra.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { AM, Barras, Escena, RO, T, VE, type Trozo } from "./mundo";
import { anillo } from "./Muneco";
import { ASE, CH, CHAPA, SUELO, X0, Y, aseSube, chapando, cuelga, mezclaPos, mueve, quedaFloja, vuela } from "./poses";
import { BAJO, Cam, Estela, Flecha, Impacto, Pill, TODO, XB, cae, conSuelo, en, entre, gr, mix, pop, sv, tr } from "./comun";
/** Las barras se juntan al quitar la `q`; lo que queda hasta el suelo, en verde. */
const quitada = (q: 0 | 1 | 2, f: number, f0: number, fin: number): Trozo[] => { const s = sv(tr(f, f0 + 3, f0 + 11)), H = [3, 2, 2], out: Trozo[] = []; let a = 7.05; for (const i of [0, 1, 2] as const) { const a0 = 7.05 - H.slice(0, i).reduce((x, y) => x + y, 0); if (i === q) { out.push({ i, a: a0, b: a0 - H[i], dx: -420 * s * s, r: -14 * s, o: 1 - tr(f, f0 + 8, f0 + 12) }); continue; } const a1 = mix(a0, a, sv(tr(f, f0 + 5, f0 + 12))); out.push({ i, a: a1, b: a1 - H[i] + (i === 2 && s < 0.1 ? 0.02 : 0) }); a -= H[i]; } out.push({ i: 3, a: H[q] + 0.05, b: 0.03, hueco: true, v: sv(tr(f, fin - 2, fin + 5)), s: 1 + 0.12 * Math.max(0, pop(f, fin, 8) - 1) }); return out; };
export const PRepite: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), P = (w: string, x: number) => pal(w) ?? x, fn = P("llegas.", 43), fp = P("Pero", 63), fno = P("chapas.", 92), f2 = P("Si", 106) - 2, fe = P("estira,", 124), ft = P("tampoco.", 143), fg = P("golpe", 173), fpe = fg - 10, fse = P("seco.", 197), f3 = fse + 17, fl = f3 + 19, ft3 = f3 + 34, fy = f3 + 55, fso = P("sobra.", 286);
  const vb = (g: number, a: number, b: number) => entre(TODO, BAJO, sv(tr(g, a, b)));
  const quieto = (g: number, k: number) => g < 0 ? 0 : k * Math.exp(-g / 7) * Math.cos(g / 2.6);
  /* 1 · sin sacar cuerda: a 3 m */
  if (f < fp - 2) { const a = 13, b = fn - 9, m = cae(f, a, b, 7.98, 3.95), g = f - b, tz = sv(tr(f, b - 1, b + 8)), mm = m - 0.12 * (g > 0 ? 1 - Math.exp(-g / 4) : 0) + quieto(g, 0.16), p = f < a ? chapando(0) : mezclaPos(mezclaPos(chapando(0), vuela(m, f), sv(tr(f, a, a + 5))), cuelga(mm), tz), u = 70 * sv(tr(f, b, b + 6)) + quieto(g, 14);
    return <AbsoluteFill><Cam v={vb(f, a + 2, b + 4)} f={f} s={g > 0 && g < 6 ? 4 : 0}><Escena p={p} g={tz > 0.6 ? "alivio" : f < a ? "normal" : "miedo"} mano={false} larga={0.36 + 2.1 * tr(f, a + 3, b)} c={quedaFloja(m - 2.0 * tr(f, a + 3, b))} e={u > 2 ? aseSube(u) : ASE} w={gr(TODO.z)} fondo={<><Barras x={XB} z={TODO.z} t={quitada(0, f, 0, b)} /><Estela x={X0 - 330} y={Y(m)} v={f > a && g < 0 ? tr(f, a, b) : 0} z={TODO.z} /></>} /></Cam></AbsoluteFill>; }
  /* pero sin ella no chapas */
  if (f < f2) { const g = f - fp + 2, no = tr(f, fno - 6, fno), va = sv(tr(f, fp + 2, fp + 14)), p0 = chapando(va), p = { ...p0, mD: { ...p0.mD, ag: mix(1, 0.15, va), y: p0.mD.y - 16 * va + 5 * Math.sin(f / 2.2) * va }, mira: 90 + 8 * Math.sin(f / 2.4) * no }, y6 = Y(CH[5]);
    return <AbsoluteFill><Cam v={en(455, 8.45, 1.12 + 0.002 * g)} f={f}><Escena p={p} g="esfuerzo" mano={false} larga={0.4} w={8.5} aro={pop(f, fp + 12, 8)} sala={{ colAro: RO }} encima={no > 0 ? <g stroke={RO} strokeWidth={13} strokeLinecap="round" opacity={no}><path d={`M${X0 - 62} ${y6 - 54} l90 90 M${X0 + 28} ${y6 - 54} l-90 90`} /></g> : undefined} /></Cam>
      <Pill t="NO CHAPAS" x={300} y={1240} k={pop(f, fno - 5, 8)} f={RO} tam={74} r={-3} /></AbsoluteFill>; }
  /* 2 · si nada estira: a 2 m, pero seco */
  if (f < fpe) { const a = f2 + 14, b = ft - 6, m = cae(f, a, b, 7.98, 3.05), g = f - b, p = f < a ? CHAPA : g < 0 ? mezclaPos(CHAPA, vuela(m, f), sv(tr(f, a, a + 5))) : mezclaPos(vuela(3.05, f), { ...cuelga(3.0), t: -38 }, sv(tr(f, b, b + 4)));
    return <AbsoluteFill><Cam v={vb(f, a + 2, b)} f={f} s={g > 0 && g < 9 ? 13 * Math.exp(-g / 4) : 0}><Escena p={p} g={f < a ? "normal" : "miedo"} mano={f < a} c={quedaFloja(m)} w={gr(TODO.z)} fondo={<><Barras x={XB} z={TODO.z} t={quitada(2, f, f2 + 2, b)} /><Estela x={X0 - 380} y={Y(m)} v={f > a && g < 0 ? tr(f, a, b) : 0} z={TODO.z} /></>} encima={<Impacto x={X0 - 400} y={Y(3.05)} g={g} r={110} z={TODO.z} />} /></Cam>{void fe}</AbsoluteFill>; }
  if (f < f3) { // el mismo tirón, de cerca y más lento
    const b = fg - 1, m = cae(f, fpe, b, 3.9, 3.05), g = f - b, s = sv(tr(f, b, b + 5)), re = sv(tr(f, b + 8, b + 24)), seco: any = { ...cuelga(3.05), cad: { ...cuelga(3.05).cad, x: X0 - 470 }, t: 34, nod: -26 }, mano = (q: any, dx: number, dy: number) => ({ ...q, x: X0 - 470 + dx, y: Y(3.05) + dy, ag: 0.2 });
    seco.mD = mano(seco.mD, 214, 60); seco.mI = mano(seco.mI, 236, 10); seco.pD = { ...seco.pD, x: X0 - 470 + 206, y: Y(3.05) + 150, a: -30 }; seco.pI = { ...seco.pI, x: X0 - 470 + 176, y: Y(3.05) + 226, a: -16 };
    const suave = mueve(cuelga(3.05), 0, -238), p = g < 0 ? vuela(m, f) : mezclaPos(mezclaPos(vuela(3.05, f), seco, s), suave, re), n = anillo("el", p);
    return <AbsoluteFill><Cam v={en(330, 3.15, 1.12 + 0.05 * s)} f={f} s={g >= 0 && g < 12 ? 20 * Math.exp(-g / 4) : 0}><Escena p={p} g={re > 0.6 ? "esfuerzo" : "miedo"} mano={false} c={0} w={8.5} cae={g > 0 ? 10 * Math.exp(-g / 8) : -8} encima={<><Impacto x={n.x} y={n.y} g={g} r={150} z={1.12} /><Impacto x={n.x} y={n.y} g={g - 5} r={210} z={1.12} c={AM} /></>} /></Cam>
      <Pill t="GOLPE SECO" x={300} y={1330} k={pop(f, fse - 5, 8)} f={RO} tam={76} r={-4} /></AbsoluteFill>; }
  /* 3 · sin la cuerda floja: a 2 m, blando */
  if (f < fy) { const a = f3 + 9, b = ft3 - 2, m = cae(f, a, b - 6, 7.98, 5.15), t2 = tr(f, b - 6, b + 8), mm = f < b - 6 ? m : mix(5.15, 2.98, 1 - (1 - t2) ** 2.2), tz = sv(tr(f, b - 4, b + 8)), p = f < a ? CHAPA : mezclaPos(mezclaPos(CHAPA, vuela(mm, f), sv(tr(f, a, a + 4))), cuelga(mm), tz), u = 150 * sv(t2);
    return <AbsoluteFill><Cam v={vb(f, a + 2, b + 6)} f={f}><Escena p={p} g={tz > 0.8 ? "alivio" : f < a ? "normal" : "miedo"} mano={f < a} c={0} e={u > 1 ? aseSube(u) : ASE} w={gr(TODO.z)} fondo={<><Barras x={XB} z={TODO.z} t={quitada(1, f, f3, b + 5)} /><Estela x={X0 - 360} y={Y(mm)} v={f > a && f < b ? tr(f, a, b) : 0} z={TODO.z} /></>} /></Cam>{void fl}{void RO}</AbsoluteFill>; }
  /* y esa sobra */
  const r = sv(tr(f, fso - 3, fso + 9)), v = entre(conSuelo(420, 1.2, 1440), conSuelo(420, 1.4, 1440), sv(tr(f, fy, fy + 14)));
  return <AbsoluteFill><Cam v={v} f={f}><Escena p={CHAPA} soloElla e={mezclaPos(ASE, { ...ASE, mI: { ...ASE.mI, y: ASE.mI.y - 60, x: ASE.mI.x - 26 }, mD: { ...ASE.mD, y: ASE.mD.y + 36, x: ASE.mD.x - 14 } }, Math.sin(r * Math.PI))} ge={r > 0.7 ? "alivio" : "normal"} c={mix(1, 0.04, r)} luz={r > 0.7 ? VE : AM} kl={0.7 + 0.3 * Math.sin(f / 2.5)} w={8.5} encima={<Flecha a={[560, SUELO - 40]} b={[560, SUELO - 300]} k={sv(tr(f, fso - 6, fso + 4)) * (1 - tr(f, fso + 12, fso + 18))} c={AM} z={1.4} w={13} />} /></Cam>
    <Pill t="ESTA SOBRA" x={600} y={1462} k={pop(f, fso - 4, 8)} c={T} f={AM} tam={66} r={-3} />{void d}{void SUELO}</AbsoluteFill>;
};
