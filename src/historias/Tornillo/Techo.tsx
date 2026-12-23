// E141 · la pared se vuelve techo alrededor de la chapa (la cinta sigue a plomo) → por dentro: la tuerca tira del cono, la pieza se abre y muerde.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Flecha, Mota, sv, tr } from "../Friend/comun";
import { cam, engancheEn, proy } from "./escena3d";
import { AMA, Foco, Lara, mezclaCam, NAR, Toma, Trazo, type Pose } from "./comun";
const COLG: Pose = { a: { torso: -20, cabeza: 20, brazoA: [150, 172], brazoB: [-26, -8], piernaA: [58, 10], piernaB: [26, -8] } as any, A: [1.18, 5.6], altaA: true, cierraB: 0 };
export const Techo: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, a = w("Al", 28) - 2, tu = w("tuerca,", 47), co = w("cono", 72), ab = w("abre", 79), pi = w("pieza,", 93), mu = w("muerde", 114);
  if (f < a) {
    const R = 24 + 66 * sv(tr(f, 0, 19)), rr = (R * Math.PI) / 180, sx = 1.0, sy = 4.6, c = cam(17 - 5 * (R / 90), 27, [-(Math.cos(rr) * sx + Math.sin(rr) * sy), Math.sin(rr) * sx - Math.cos(rr) * sy, 0], 6 * (1 - R / 90), R), e = proy(engancheEn(-R), c), bal = 0.5 * Math.sin(f / 7), px = { x: e.x + (bal - 1.5) * e.m, y: e.y + 10.6 * e.m, m: e.m };
    return <Toma o={{ cam: c, roca: {}, tornillo: {}, chapa: { giro: 0 }, cinta: true, pend: -R }} d={-60}><Lara cam={c} x={0} y={0} px={px} pose={COLG} cara="miedo" mira={[0, 0]} debajo={<Trazo d={`M${e.x} ${e.y} C${e.x - 20} ${e.y + 400} ${e.x - 150} ${e.y + 800} ${e.x - 190} 2000`} w={e.m * 0.115} c={NAR} />} cuerda={(n) => `M${e.x} ${e.y} L${n.x} ${n.y}`} /></Toma>;
  }
  const c = mezclaCam(cam(12, 2.9, [0.08, -0.02, 0], 0, 90), cam(12, 1.6, [0.33, 0, 0], 0, 90), sv(tr(f, tu + 14, co))), t = sv(tr(f, ab - 5, pi + 8)), muerde = sv(tr(f, mu - 2, mu + 10)), sh = f > mu && f < mu + 9 ? 0.006 * Math.sin(f * 2.5) * (1 - (f - mu) / 9) : 0;
  const cc = { ...c, mira: [c.mira[0], c.mira[1] + sh, 0] }, i = proy([0.445, 0.075, 0], cc), j = proy([0.445, -0.075, 0], cc), nut = proy([-0.09, 0, 0], cc);
  return <Toma o={{ cam: cc, roca: { cerca: true, dentro: true, zc: 0 }, tornillo: { flojo: 1 - t, abre: 0.05 + 0.75 * t + 0.35 * muerde, tg: -0.16 * Math.max(0, Math.min(f, pi + 8) - a - 4) }, chapa: { giro: 0 }, cinta: true, pend: -90 }} d={-80}>
    <Foco c={cc} p={[-0.09, 0, 0.05]} r={0.24} k={sv(tr(f, tu - 6, tu + 4)) * (1 - sv(tr(f, co - 14, co - 6)))} f={f} />
    {f < co - 10 && f > a + 8 && <g opacity={tr(f, a + 8, a + 14) * (1 - tr(f, co - 16, co - 10))} fill="none" strokeLinecap="round" strokeLinejoin="round">{[["#141B26", 30], [AMA, 17]].map(([k, W]) => <path key={k} d={`M${nut.x - 190} ${nut.y + 20} q190 120 380 0 m-58 -14 l58 14 l-20 58`} stroke={k as string} strokeWidth={W as number} />)}</g>}
    <Foco c={cc} p={[0.555 - 0.075 * t, 0, 0.05]} r={0.12} k={sv(tr(f, co - 5, co + 4)) * (1 - sv(tr(f, ab + 6, ab + 14)))} f={f} />
    <Flecha x={i.x - 24} y={i.y} a={180} largo={230} k={muerde} /><Flecha x={j.x + 24} y={j.y} a={0} largo={230} k={muerde} />
    <Mota x={i.x} y={i.y} d={-1} t={f - mu - 3} s={1.1} /><Mota x={j.x} y={j.y} d={1} t={f - mu - 3} s={1.1} />
  </Toma>;
};
