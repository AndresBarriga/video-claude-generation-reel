// E141 · ¿y si gira? La tuerca baja por la rosca; el tornillo sigue dentro; la tuerca cae, la chapa se va detrás y ella la ve caer (de pie en la pared: nadie colgado de esa chapa).
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { sv, tr } from "../Friend/comun";
import { cam, proy } from "./escena3d";
import { EnPared, Foco, Gira, mezclaCam, POSES, ROJO, Sello, SUBE, Toma, vaiven, ventana } from "./comun";
import { Escena } from "./Escena";
export const Tuerca: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, su = w("Suele", 22) - 2, tu = w("tuerca,", 40), fl = w("floja.", 58), el = w("El", 76) - 2, de = w("dentro,", 102), pe = w("pero", 122), sl = w("suelta,", 145), ch = w("chapa", 166);
  if (f < su) { const c = mezclaCam(cam(32, 3.2, [-0.15, -0.05, 0]), cam(32, 2.8, [-0.15, -0.03, 0]), f / su), q = proy([-0.12, 0, 0], c); return <Toma o={{ cam: c, roca: { cerca: true }, tornillo: { tuerca: 0.045 }, chapa: { giro: vaiven(f, 60, 7), hueco: 0.03 } }}><Gira x={q.x} y={q.y} r={q.m * 0.66} w={20} /></Toma>; }
  if (f < el) { const t = sv(tr(f, su + 4, fl + 8)), c = mezclaCam(cam(40, 1.9, [-0.1, -0.05, 0]), cam(33, 1.45, [-0.1, 0, 0]), sv(tr(f, su, fl))), jig = f > fl ? 0.006 * Math.sin(f * 1.7) : 0; return <Toma o={{ cam: c, roca: { cerca: true }, tornillo: { tuerca: 0.005 + 0.06 * t + jig, tg: 5.2 * t }, chapa: { giro: -36 + 5 * Math.sin(f / 5) * t, hueco: 0.034 * t + jig } }}><Foco c={c} p={[-0.09 - 0.06 * t, 0, 0]} r={0.21} k={sv(tr(f, tu - 8, tu + 3))} f={f} col={f > fl - 4 ? ROJO : undefined} /></Toma>; }
  const g = 49, cN = Math.max(0, f - sl) / 30, cC = Math.max(0, f - ch) / 30, corta = ch + 7;
  // la roca se abre: el tornillo sigue firme
  if (f < pe - 1) { const c = mezclaCam(cam(16, 2.6, [0.1, 0.02, 0]), cam(15, 2.45, [0.1, 0.02, 0]), tr(f, el, pe)), v = ventana(c, 0.74 * sv(tr(f, el, el + 12)) + 0.01 * Math.sin(f / 3), 0.2), q = proy([0.2, 0, 0], c);
    return <Toma o={{ cam: c, roca: { cerca: true }, tornillo: { tuerca: 0.062, tg: 5.2 }, chapa: { giro: -36 + 4 * Math.sin(f / 4), hueco: 0.036 } }} v={v}><Sello x={q.x + 40} y={q.y - 210} k={tr(f, de - 3, de + 7)} ok /></Toma>; }
  // de cerca: la tuerca da la última vuelta y cae; la chapa resbala por la rosca y se va detrás
  if (f < corta) { const t1 = tr(f, pe - 1, sl), slip = 0.125 * sv(tr(f, sl + 5, ch + 1)), c = mezclaCam(cam(34, 1.75, [-0.2, -0.08, 0]), cam(30, 1.95, [-0.22, -0.16, 0]), sv(tr(f, pe, ch))), tb = f < sl ? 0 : 2.4 * Math.exp(-(f - sl) / 7) * Math.sin((f - sl) * 1.1);
    const nut = f > sl ? [-0.55 * cN, -g * cN * cN * 0.4, -8 * cN] : null, cae = f > ch ? [-slip - 0.8 * cC, -g * cC * cC * 0.42, 0.42 + 3.4 * cC] : [-slip, -0.02 * tr(f, sl + 5, ch), 0.42 * tr(f, sl + 6, ch) ** 2];
    const q = proy([-0.12, 0, 0], c), R = q.m * 0.24, gi = 1 - tr(f, sl - 5, sl); return <Toma o={{ cam: c, roca: { cerca: true, tono: 0.5 }, tornillo: { tuerca: 0.062 + 0.085 * t1, tg: 5.2 + 11 * t1, cae: nut }, chapa: { giro: -36 + tb + 3 * Math.sin(f / 3), hueco: 0.036, cae, claro: 0.8 } }} d={-10}>{gi > 0 && <g opacity={gi * tr(f, pe, pe + 5)}><Gira x={q.x - q.m * 0.06 * t1} y={q.y} r={R} w={13} /></g>}</Toma>; }
  // ella, en la pared y sin colgarse de esa chapa, la ve caer hacia las nubes
  const u = f - corta, t = (u + 4) / 30, yP = -0.9 - g * t * t * 0.42, xP = -0.35 + 0.5 * t, yN = yP - 1.5 - 3 * t, c = mezclaCam(cam(20, 10.2, [-1.35, -2.0, 0]), cam(20, 10.8, [-1.35, -2.7, 0]), sv(tr(u, 0, d - corta))), k = sv(tr(u, 3, 10)), pieza = { cam: c, roca: null, escala: 1, mueve: [0, 0, 2.3], tornillo: { fuera: true, solo: true, cae: [xP + 0.1, yN, -9 * t] }, chapa: { giro: -36 - 260 * t, cae: [xP, yP, 6 * t], claro: 0.8 } };
  return <><Toma o={{ cam: c, roca: {}, tornillo: { sin: true } }} d={-20 - u}><EnPared c={c} cara="miedo" mira={[xP + 0.9, yP]} p={{ ...SUBE, a: { ...POSES.sube, cabeza: POSES.sube.cabeza + 24 * k }, dedo: [-0.72 - 0.3 * k, -0.62 - 0.3 * k], ang: 56 }} />
    {[0, 1, 2].map((i) => { const h = proy([xP - 0.55 + i * 0.3, yP + 0.55 + (i % 2) * 0.35, 2.3], c); return u > 1 && <path key={i} d={`M${h.x} ${h.y} v${-90 - i * 24}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.8} />; })}</Toma><Escena o={pieza} /></>;
};
