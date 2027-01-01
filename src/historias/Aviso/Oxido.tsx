// E151 · óxido: picado y en escamas (saltan trozos) → solo manchado → junto al mar.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { sv, tr } from "../Friend/comun";
import { proy } from "../Tornillo/escena3d";
import { mezclaCam, Sello, T } from "../Tornillo/comun";
import { Canon, CER, Chorro, Mar, Toma } from "./comun";
const ESC = [[-0.14, 0.0, -0.19, 0], [-0.24, -0.1, -0.19, 6], [-0.42, -0.3, -0.19, 11], [-0.05, 0.11, 0.1, 17], [-0.05, -0.12, 0.08, 23], [-0.3, -0.455, -0.19, 30], [-0.09, -0.22, -0.19, 38]];
export const Oxido: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, pi = w("Picado", 14), es = w("escamas:", 36), cu = w("cuelgues.", 84), so = w("Solo", 104) - 3, ta = w("Tampoco", 132), me = w("menos", 170) - 5;
  if (f < so) { const c = mezclaCam(CER(34, 2.7, [-0.16, -0.12, 0]), CER(42, 1.55, [-0.2, -0.1, 0]), sv(tr(f, 4, es))), q = proy([-0.2, -0.1, 0], c);
    return <Toma o={{ cam: c, roca: { cerca: true }, tornillo: { oxt: 1 }, chapa: { giro: 0, oxido: 0.7 + 0.3 * sv(tr(f, 0, pi)) } }} d={-20}><Chorro c={c} k={0.5 + 0.5 * sv(tr(f, 0, 30))} />
      {ESC.map(([x, y, z, t0], i) => { const p = proy([x, y, z], c), u = (f - es + 14 - t0) / 30, s = p.m * (0.034 + 0.01 * (i % 3)); if (u < -0.25) return null; const v = Math.max(0, u), dx = -60 * v * (1 + (i % 3)), dy = 1500 * v * v, lev = u < 0 ? (1 + u * 4) * 8 : 8; return p.y + dy > 2000 ? null : <g key={i}><ellipse cx={p.x} cy={p.y} rx={s * 0.62} ry={s * 0.48} fill="#4E2412" opacity={0.9} /><path transform={`translate(${p.x + dx - lev} ${p.y + dy - lev}) rotate(${i * 50 + 400 * v}) scale(${s})`} d="M-1 -.3 L-.4 -.8 L.5 -.7 L1 0 L.5 .6 L-.5 .7 Z" fill={i % 2 ? "#B9622F" : "#8F4420"} stroke={T} strokeWidth={0.13} strokeLinejoin="round" /></g>; })}
      <Sello x={q.x + 300} y={q.y + 420} k={tr(f, cu - 8, cu)} s={1.25} /></Toma>; }
  if (f < me) { const c = mezclaCam(CER(36, 2.6, [-0.14, -0.2, 0]), CER(40, 2.1, [-0.14, -0.2, 0]), sv(tr(f, so, me))), q = proy([-0.1, -0.1, 0], c), k = tr(f, ta - 2, ta + 6);
    return <Toma o={{ cam: c, roca: { cerca: true }, tornillo: {}, chapa: { giro: 0, oxido: 0.22, claro: 0.7 } }} d={-20}><Chorro c={c} k={0.6} o={0.7} />{k > 0 && <g transform={`translate(${q.x + 300} ${q.y + 480}) scale(${1.25 * Math.min(1, k * 1.1)})`}><circle r={78} fill="#FFC83D" stroke={T} strokeWidth={14} /><path d="M0 -40 V12" stroke={T} strokeWidth={22} strokeLinecap="round" /><circle cy={42} r={12} fill={T} /></g>}</Toma>; }
  const c = mezclaCam(CER(16, 4.6, [-0.75, -0.3, 0]), CER(17, 4.0, [-0.65, -0.25, 0]), sv(tr(f, me, d)));
  void Canon; return <Toma fondo={<Mar f={f} />} o={{ cam: c, roca: { cerca: true }, tornillo: {}, chapa: { giro: 0, oxido: 0.22 + 0.2 * tr(f, me, d), claro: 0.6 } }}><Chorro c={c} k={0.9} o={0.8} />{Array.from({ length: 16 }, (_, i) => { const t = ((f + i * 7) % 30) / 30; return <circle key={i} cx={(i * 61) % 430 + 60 * t} cy={1560 - 620 * t + 760 * t * t + (i % 4) * 40} r={(7 + (i % 3) * 5) * (1 - t * 0.5)} fill="#fff" opacity={0.85 * (1 - t)} />; })}</Toma>;
};
