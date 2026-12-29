// E149 · la regla (grigri libre, mano en la cuerda) y el cierre, que enlaza con el primer fotograma.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ASE, FALLA, NUDO, X0, Y, chapando, mezclaPos, vuela } from "../Sexta/poses";
import { AM, Aparato, Aro, CERCA, MEDIO, Num, type P, Titulo, VE, cam, en, entre, mix, pop, px, sv, tr } from "./comun";
import { Escena } from "./mundo";
import { mG } from "./Escenas1";
export const Regla: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fg = pal("grigri") ?? 22, fl = pal("libre") ?? 38, fm = pal("mano") ?? 64, fs = pal("siempre") ?? 74, c = cam(cam(MEDIO, CERCA, 0.15), { pos: [2.9, 1.1, 8.8], mira: [0.5, -0.3, 0] }, sv(tr(f, 2, 26))), v = sv(tr(f, 0, 18)), a = px([0.5, 0.24, 0.3], c), h = px([1.1, -1, 0.1], c);
  return <AbsoluteFill><Aparato a={{ cam: c, velo: v, sale: 1.1 * (1 - v), giro: 1 - sv(tr(f, 10, 26)), freno: 1, ap: 5 * (1 - sv(tr(f, 8, 26))), foco: [2, 4], fk: 0.75 * sv(tr(f, fm - 4, fm + 6)) }} f={f} k={0.16}>
    <Aro x={a.x} y={a.y + 6} rx={262} ry={205} k={sv(tr(f, fg - 2, fg + 12))} c={VE} /><Num x={a.x - 268} y={a.y - 165} t="1" k={pop(f, fl - 4, 8)} />
    <Aro x={h.x - 10} y={h.y + 6} rx={172} ry={158} k={sv(tr(f, fm, fs + 4))} c={VE} /><Num x={h.x + 122} y={h.y - 170} t="2" k={pop(f, fs, 8)} /></Aparato></AbsoluteFill>;
};
export const Cierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fq = pal("quien") ?? 24, fg = pal("grigri") ?? 66, f0 = d - 11, u = sv(tr(f, f0 - 8, d - 1)), m = f < f0 ? NUDO : NUDO - (NUDO - mG(0)) * tr(f, f0, d - 1) ** 2, v = entre(en(330, 1.25, 1.25), { ...en(400, m + mix(0.42, 0.05, u), mix(1, 1.18, u)) }, sv(tr(f, 16, fg - 4)));
  const p = f < f0 - 8 ? chapando(0.55 + 0.4 * sv(tr(f, 40, f0 - 10))) : mezclaPos(mezclaPos(chapando(0.95), FALLA, sv(tr(f, f0 - 8, f0 - 1))), vuela(m, 4), sv(tr(f, f0 - 2, d - 2)));
  return <AbsoluteFill><Escena v={v} f={f} p={p} g={f < f0 - 6 ? "esfuerzo" : "miedo"} e={{ ...ASE, nod: 26 + 2 * Math.sin(f / 7) }} ge="alivio" mano={f < f0 - 8} lazo={f >= f0 - 8 ? [X0 - 88, Y(NUDO) - 200 + 5 * (f - f0 + 8)] : undefined} c={0.5} w={9} />
    <Titulo l={[{ t: "MÁNDASELO", k: pop(f, 0, 7) }, { t: "A QUIEN TE ASEGURA", k: pop(f, fq - 5, 7) }, { t: "CON GRIGRI", k: pop(f, fg - 9, 7), c: AM }]} y={236} tam={92} /></AbsoluteFill>;
};
