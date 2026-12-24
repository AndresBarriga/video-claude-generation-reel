// E141 · «mide como tu dedo» y «tú tiras hacia abajo».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Flecha, sv, tr } from "../Friend/comun";
import { cam, proy } from "./escena3d";
import { AMA, Cota, mezclaCam, ROJO, T, Toma, vaiven } from "./comun";
import { Escena } from "./Escena";
import { Carga } from "./Caidas";
const CORTE = { cerca: true, dentro: true, zc: 0 };
export const Dedo: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, to = w("tornillo.", 19), es = w("Este", 40), de = w("dedo.", 68), en = sv(tr(f, es - 6, es + 12));
  const c = mezclaCam(cam(14, 2.4, [0.12, 0.08, 0]), cam(10, 2.75, [-0.12, 0.02, 0]), sv(tr(f, 6, es + 14))), a = proy([-0.17, 0, 0], c), b = proy([0.53, 0, 0], c), k = sv(tr(f, to - 3, to + 6)) * (1 - sv(tr(f, es - 6, es + 2)));
  return <Toma o={{ cam: c, roca: CORTE, tornillo: { tuerca: 0.06, abre: 0.5 }, chapa: { giro: vaiven(f + 60, 40), hueco: 0.035 }, mano: en > 0 ? { pos: [-1.32 - 2.4 * (1 - en), -0.62 - 0.35 * (1 - en), 0.2], rot: [0, 0, -85], tipo: "sujeta" } : undefined }} d={-10}>
    {k > 0 && <g fill="none" opacity={k}><rect x={a.x - 34} y={a.y - 74 - 10 * (1 - k)} width={b.x - a.x + 68} height={148 + 20 * (1 - k)} rx={70} stroke={T} strokeWidth={22} /><rect x={a.x - 34} y={a.y - 74 - 10 * (1 - k)} width={b.x - a.x + 68} height={148 + 20 * (1 - k)} rx={70} stroke={AMA} strokeWidth={11} /></g>}
    {f > de - 4 && <g opacity={tr(f, de - 4, de + 2)}><Cota cam={c} a={[-0.17, 0, 0]} b={[0.53, 0, 0]} dy={-250} t="7 cm" /></g>}
  </Toma>;
};
/** El peso tira hacia abajo y el tornillo se apoya en la roca; para salir tendría que ir hacia fuera (fantasma). */
export const Abajo: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, ti = w("tiras", 20), ab = w("abajo.", 35), sa = w("salirse,", 59), fu = w("fuera.", 102);
  const c = mezclaCam(cam(14, 3.6, [-0.1, -0.42, 0]), cam(11, 3.2, [-0.12, -0.3, 0]), sv(tr(f, 0, 60))), e = proy([-0.27, -1.25, -0.2], c), b = proy([0.06, -0.11, 0], c), b2 = proy([0.4, -0.11, 0], c), n = proy([-0.17, 0, 0], c), g = sv(tr(f, sa - 4, fu + 6)), vuelve = sv(tr(f, d - 9, d)), op = 0.78 * tr(f, sa - 6, sa) * (1 - vuelve), tira = 0.012 * Math.sin(f / 2.2) * tr(f, ti, ti + 6) * (1 - tr(f, ab, ab + 14));
  return <><Toma o={{ cam: c, roca: CORTE, tornillo: {}, chapa: { giro: 0 }, cinta: true, pend: 14 * tira }} d={-20}>
    {[0, 1, 2].map((i) => { const k = sv(tr(f, ab + 2 + i * 3, ab + 10 + i * 3)) * (1 - tr(f, sa - 10, sa - 4)), x = b.x + ((b2.x - b.x) * i) / 2; return k > 0 && <path key={i} d={`M${x} ${b.y + 165} V${b.y + 40} M${x - 34} ${b.y + 74} L${x} ${b.y + 36} L${x + 34} ${b.y + 74}`} stroke="#2FA66A" strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={k} />; })}
    <Flecha x={e.x + 120} y={e.y - 230} a={90} largo={430} k={sv(tr(f, ti - 2, ti + 10)) * (1 - tr(f, sa - 10, sa - 3))} />
    {f < ti - 1 && <g opacity={1 - tr(f, ti - 7, ti - 1)}><Carga n={2400} k={1} /></g>}
  </Toma>
    {op > 0 && <AbsoluteFill style={{ opacity: op, filter: "sepia(1) saturate(7) hue-rotate(-38deg)" }}><Escena o={{ cam: c, roca: null, tornillo: {}, chapa: { giro: 0 }, mueve: [-0.82 * g, 0, 0.02] }} /></AbsoluteFill>}
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><Flecha x={n.x + 60} y={n.y - 190} a={180} largo={330} k={sv(tr(f, sa + 14, fu)) * (1 - vuelve)} c={ROJO} /></svg></>;
};
