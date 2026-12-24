// E141 · gancho: el dedo levanta la chapa y cae bamboleándose → la última chapa, muy abajo → «y gira» → la roca se abre.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { sv, T as _T, Titular, tr } from "../Friend/comun";
import { cam, enChapa, proy } from "./escena3d";
import { EnPared, Gira, mezclaCam, ROJO, SUBE, Toma, vaiven, ventana } from "./comun";
import type { Cam } from "./Escena";
void _T;
const V0 = -36, TOCA = (th: number) => enChapa(th, -0.44, -0.2, -0.21), P0 = TOCA(V0); // el dedo va pegado al canto de la chapa
/** Primer plano del dedo y la chapa (F0 y último fotograma: bucle). k = fotogramas desde el toque. */
export const Toque: React.FC<{ k: number; z?: number; arcos?: number; /** fotogramas hasta el siguiente toque (el dedo vuelve) */ hasta?: number }> = ({ k, z = 0, arcos = 1, hasta = 99 }) => {
  const c: Cam = cam(20 - z * 2, 3.0 - 0.25 * z, [-0.42 + 0.06 * z, 0.02, 0]), th = vaiven(k), p = TOCA(k < 11 ? th : vaiven(11)), s = sv(tr(k, 11, 20)) * sv(hasta / 9), q = proy([-0.12, 0, 0], c);
  return <Toma o={{ cam: c, roca: { cerca: true, tono: 1 }, tornillo: { tuerca: 0.06 }, chapa: { giro: th, hueco: 0.035, claro: 1 }, mano: { pos: [-2.12 - 0.37 * s, -0.7 + (p[1] - P0[1]) - 0.12 * s, 0.12 + (p[2] - P0[2]) * 0.9], rot: [0, 0, -80], tipo: "empuja" } }} d={k * 0.3}>{arcos > 0 && <g opacity={arcos}><Gira x={q.x} y={q.y} r={q.m * 0.57} w={20} /></g>}</Toma>;
};
export const MEDIO: Cam = cam(24, 9, [-1.05, -0.95, 0]);
export const Gancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, a = w("que", 26) - 1, b = w("Y", 50) - 1, e = w("Se", 70) - 1, h = w("Hay", 97) - 1;
  if (f < a) return <><Toque k={f + 3} z={f / a} /><Titular l={["ESTO TE TIENE", "QUE PARAR"]} tam={112} /></>;
  if (f < b) { const t = (f - a) / (b - a), c = mezclaCam(cam(17, 34, [-3.0, -5.6, 0]), cam(17, 38, [-3.2, -7.9, 0]), sv(t)); return <><Toma o={{ cam: c, roca: {}, tornillo: { tuerca: 0.05 }, chapa: { giro: vaiven(f - a + 14), hueco: 0.03 } }} d={-190 - 26 * t}><EnPared c={c} cara="miedo" mira={[-1.2, -17]} ultima={-17.1} /></Toma><Titular l={["ESTO TE TIENE", "QUE PARAR"]} tam={112} /></>; }
  if (f < e) { const k = f - b - 1, th = vaiven(k, 62, 8), p = enChapa(k < 8 ? th : vaiven(8, 62, 8)), p0 = enChapa(-36), s = sv(tr(k, 8, 15)), c = mezclaCam(MEDIO, cam(23, 8.6, [-1.0, -0.9, 0]), k / (e - b)), q = proy([-0.12, 0, 0], c);
    return <><Toma o={{ cam: c, roca: {}, tornillo: { tuerca: 0.05 }, chapa: { giro: th, hueco: 0.03 } }} d={-20}><EnPared c={c} cara="miedo" p={{ ...SUBE, dedo: [-0.44 - 0.2 * s, -0.4 + (p[1] - p0[1]) - 0.2 * s], ang: 56 }} /><Gira x={q.x} y={q.y} r={q.m * 0.8} /></Toma><Titular l={["Y GIRA"]} col={ROJO} k={tr(f, b, b + 5)} tam={130} /></>; }
  const t = sv(tr(f, e, h + 8)), t2 = sv(tr(f, h, d - 6)), c = mezclaCam(mezclaCam(cam(27, 3.15, [-0.04, 0, 0]), cam(24, 2.9, [0.02, 0.02, 0]), t), cam(14, 2.4, [0.12, 0.08, 0]), t2), r = 0.36 * sv(tr(f, e + 2, e + 15)) + 0.012 * Math.sin(f / 3) + 0.7 * sv(tr(f, h + 2, h + 18)) + 2.6 * sv(tr(f, d - 14, d - 1)) ** 2;
  return <><Toma o={{ cam: c, roca: { cerca: true, tono: 1 - t }, tornillo: { tuerca: 0.06, abre: 0.5 }, chapa: { giro: vaiven(f - e, 40), hueco: 0.035, claro: 1 - t } }} v={ventana(c, r, 0.12 + 0.08 * t2)} d={-10} />
    <Titular l={f < h ? ["¿SE VA", "A SALIR?"] : ["HAY QUE MIRAR", "DENTRO"]} k={f < h ? tr(f, e, e + 5) : tr(f, h, h + 5)} tam={112} /></>;
};
