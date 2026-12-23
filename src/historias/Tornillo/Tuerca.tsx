// E141 · ¿y si gira? La tuerca baja por la rosca; el tornillo sigue dentro; la tuerca se suelta y la chapa se va detrás. Nadie colgado.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { sv, tr } from "../Friend/comun";
import { cam, proy } from "./escena3d";
import { Foco, Gira, mezclaCam, ROJO, Sello, Toma, vaiven, ventana } from "./comun";
export const Tuerca: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, su = w("Suele", 22) - 2, tu = w("tuerca,", 40), fl = w("floja.", 58), el = w("El", 76) - 2, de = w("dentro,", 102), pe = w("pero", 122), sl = w("suelta,", 145), ch = w("chapa", 166);
  if (f < su) { const c = mezclaCam(cam(32, 3.2, [-0.15, -0.05, 0]), cam(32, 2.8, [-0.15, -0.03, 0]), f / su), q = proy([-0.12, 0, 0], c); return <Toma o={{ cam: c, roca: { cerca: true }, tornillo: { tuerca: 0.045 }, chapa: { giro: vaiven(f, 60, 7), hueco: 0.03 } }}><Gira x={q.x} y={q.y} r={q.m * 0.66} w={20} /></Toma>; }
  if (f < el) { const t = sv(tr(f, su + 4, fl + 8)), c = mezclaCam(cam(40, 1.9, [-0.1, -0.05, 0]), cam(33, 1.45, [-0.1, 0, 0]), sv(tr(f, su, fl))), jig = f > fl ? 0.006 * Math.sin(f * 1.7) : 0; return <Toma o={{ cam: c, roca: { cerca: true }, tornillo: { tuerca: 0.005 + 0.06 * t + jig, tg: 5.2 * t }, chapa: { giro: -36 + 5 * Math.sin(f / 5) * t, hueco: 0.034 * t + jig } }}><Foco c={c} p={[-0.09 - 0.06 * t, 0, 0]} r={0.21} k={sv(tr(f, tu - 8, tu + 3))} f={f} col={f > fl - 4 ? ROJO : undefined} /></Toma>; }
  // la roca se abre: el tornillo sigue firme; luego se va la tuerca y detrás la chapa
  const c = mezclaCam(mezclaCam(cam(16, 2.6, [0.1, 0.02, 0]), cam(14, 3.7, [-0.18, -0.35, 0]), sv(tr(f, pe - 4, pe + 16))), cam(14, 2.5, [0.12, 0, 0]), sv(tr(f, ch + 9, d + 6))), v = ventana(c, (0.74 + 0.1 * tr(f, pe, pe + 16)) * sv(tr(f, el, el + 12)) + 0.01 * Math.sin(f / 3), 0.2), t1 = tr(f, pe, sl), cN = Math.max(0, f - sl) / 30, cC = Math.max(0, f - ch - 1) / 30, slip = 0.13 * sv(tr(f, sl + 4, ch + 1)), g = 49;
  const nut = f > sl ? [-0.5 * cN, -g * cN * cN * 0.55, -7 * cN] : null, cae = f > ch + 1 ? [-slip - 0.7 * cC, -g * cC * cC * 0.55, 3.2 * cC] : [-slip, 0, 0.5 * slip], q = proy([0.2, 0, 0], c);
  return <Toma o={{ cam: c, roca: { cerca: true }, tornillo: { tuerca: 0.062 + 0.085 * t1, tg: 5.2 + 7 * t1, cae: nut }, chapa: { giro: -36 + 4 * Math.sin(f / 4), hueco: 0.036, cae } }} v={v}><Sello x={q.x + 40} y={q.y - 210} k={tr(f, de - 3, de + 7) * (1 - tr(f, pe + 4, pe + 10))} ok /></Toma>;
};
