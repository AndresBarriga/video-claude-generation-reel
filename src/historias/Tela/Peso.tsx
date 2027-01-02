// E155 · ¡pilla!: la cuerda se tensa en el maillón → ella cuelga de él, con la otra exprés floja → lo mira. Y Quita: fuera las dos exprés.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { rebote, sv, tr } from "../Friend/comun";
import { cam } from "../Tornillo/escena3d";
import { Foco, mezclaCam, Sello } from "../Tornillo/comun";
import { ABAJO, ARNES, ARRIBA, Banco, CERCA, MA, mez, OJ, px, type Q } from "./maniobra";
import { ARR, Pegada } from "./Pegada";
import { AS, COLG } from "./PonMaillon";
export const CARGA: Q = [-2.0, -2.5], FLOJA: Q = [-1.9, -2.95];
export const Peso: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, q = w("Que", 22) - 2, mi = w("Míralo", 60) - 2, t = sv(tr(f, 3, 9)), vib = f < 30 ? Math.exp(-Math.max(0, f - 8) / 5) * Math.sin((f - 8) * 1.6) * (f > 8 ? 1 : 0) : 0;
  if (f < q || f >= mi) { const z = f >= mi ? sv(tr(f, mi, d)) : 0, c = mezclaCam(CERCA, cam(38, 2.9, [-0.25, -0.75, 0]), z), T1 = f >= mi ? 1 : t, M: Q = [MA[0], MA[1] - 0.015 * vib], g = px(c, [0.62, -0.75]);
    return <Banco c={c} s={{ e1: { a: OJ, b: ABAJO }, e2: { a: ARRIBA, b: mez(ARNES, FLOJA, T1) }, ma: { p: COLG, cierra: 1, rot: 3 * vib }, soga: [mez(ARNES, CARGA, T1), M, M, AS], comba: [0.55 * (1 - T1), 0, 0] }}><Foco c={c} p={[COLG[0], COLG[1] - 0.4, -0.21]} r={0.62} k={f >= mi ? sv(tr(f, mi, mi + 8)) : 0} f={f} /><Sello x={g[0]} y={g[1]} k={f >= mi ? tr(f, mi + 26, mi + 34) : 0} ok s={0.9} /></Banco>; }
  const b = rebote(tr(f, q - 4, q + 8)), c = cam(24, 15.6 - 1.2 * tr(f, q, mi), [-3, 0.1, 0]);
  return <Pegada c={c} x={ARR.x + 0.32} y={ARR.y + 0.1 + 0.1 * (1 - b)} cara="chulo" mira={[-0.2, -0.7]} ma e2={[ARRIBA, [CARGA[0] + 0.25, CARGA[1] - 0.95]]} por={[MA]} coge={[-1.15, -3.3]} cogeB={[-0.95, -4.2]} />;
};
export const Quita: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, fu = w("fuera", 20), ex = w("exprés.", 40), a = sv(tr(f, fu - 2, fu + 12)), b = sv(tr(f, ex - 8, ex + 8));
  const v = (p: Q, k: number, dx: number, dy: number): Q => [p[0] + dx * k, p[1] + dy * k];
  return <Banco s={{ e2: a < 1 ? { a: v(ARRIBA, a, -2.6, -1.2), b: v(FLOJA, a, -2.4, -2) } : null, e1: b < 1 ? { a: v(OJ, b, -2.9, 0.1 - 0.9 * b), b: v(ABAJO, b, -3.3, -0.6) } : null, ma: { p: COLG, cierra: 1 }, soga: [CARGA, MA, MA, AS] }} ><Foco c={CERCA} p={[COLG[0], COLG[1] - 0.4, -0.21]} r={0.62} k={sv(tr(f, ex + 10, ex + 18))} f={f} /></Banco>;
};
