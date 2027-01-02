// E155 · todo en un mismo plano: entra el maillón → entra la cuerda (sin desatarte) → gira la rosca → la cuerda sale de la exprés.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { sv, tr } from "../Friend/comun";
import { cam } from "../Tornillo/escena3d";
import { Foco, mezclaCam } from "../Tornillo/comun";
import { ABAJO, ARNES, ARRIBA, Banco, CERCA, DX, Letrero, MA, mez, OJ, type Est, type Q } from "./maniobra";
export const COLG: Q = [OJ[0] + DX, OJ[1]], AS: Q = [0.05, -8];
export const PonMaillon: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, ma = w("maillón,", 20), ch = w("chapa.", 58), pi = w("Pide", 72), me = w("métela", 92), sd = w("sin", 104), ro = w("rosca.", 140), sa = w("sácala", 158);
  const ent = sv(tr(f, ma - 8, ma + 2)), pon = sv(tr(f, ch - 12, ch)), p = mez(mez([-2.4, -1.6], [-0.95, -0.95], ent), COLG, pon), esc = 1.9 - 0.9 * pon, cie = sv(tr(f, ro - 16, ro + 6));
  const pide = sv(tr(f, pi, pi + 14)), me1 = sv(tr(f, me - 2, me + 16)), sal = sv(tr(f, sa - 2, sa + 14)), bu: Q = [-0.9, -2.2];
  const p1 = me1 < 0.5 ? mez(ABAJO, bu, me1 * 2) : mez(bu, MA, me1 * 2 - 1), p2 = sal < 0.5 ? mez(ABAJO, [-0.75, -3.1], sal * 2) : mez([-0.75, -3.1], MA, sal * 2 - 1);
  const s: Est = { e1: { a: OJ, b: ABAJO }, e2: { a: ARRIBA, b: ARNES }, ma: ent > 0 ? { p, cierra: cie, s: esc, rot: -14 * (1 - pon) } : null, soga: [ARNES, p1, p2, AS], comba: [0.3 + 0.35 * pide - 0.1 * me1, 0.5 * Math.sin(Math.PI * Math.min(1, me1)) + 0.28 * me1 * (1 - sal), 0] };
  const c = mezclaCam(CERCA, cam(40, 4.1, [-0.35, -1.0, 0]), sv(tr(f, sd, ro)) * (1 - sv(tr(f, sa - 8, sa + 4))));
  return <Banco c={c} s={s}><Letrero x={700} y={1060} t="MAILLÓN" k={tr(f, ma, ma + 6) * (f < ch - 8 ? 1 : 0)} /><Letrero y={1480} t="SIN DESATARTE" col="#FFC83D" k={f < sa - 4 ? tr(f, sd, sd + 6) : 0} /><Foco c={c} p={[COLG[0] + 0.2, COLG[1] - 0.42, -0.21]} r={0.4} k={sv(tr(f, ro - 18, ro - 10)) * (f < sa - 4 ? 1 : 0)} f={f} /></Banco>;
};
