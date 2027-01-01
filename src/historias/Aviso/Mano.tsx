// E151 · el último no está en la chapa: la mano abierta mide desde el tornillo; la grieta cae dentro.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { sv, tr } from "../Friend/comun";
import { proy } from "../Tornillo/escena3d";
import { AMA, mezclaCam, ROJO, T } from "../Tornillo/comun";
import { Escena } from "../Tornillo/Escena";
import { Capa, CER, Grieta, PIEL, SANA, Toma } from "./comun";
export const Mano: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, no = w("no", 24), ab = w("Abre", 66) - 4, ma = w("mano.", 82), gr = w("grieta", 112), ce = w("cerca", 134), eso = w("eso?", 154);
  const c = mezclaCam(mezclaCam(CER(58, 1.9, [-0.1, 0, 0]), CER(64, 4.3, [-0.1, -0.1, 0.72]), sv(tr(f, 6, ab + 4))), CER(66, 3.5, [-0.1, -0.05, 0.4]), sv(tr(f, gr, d)));
  const en = sv(tr(f, ab, ma)) * (1 - sv(tr(f, gr - 8, gr + 6))), o = proy([-0.06, 0, 0], c), R = 1.55, k = sv(tr(f, ma, ma + 16)), pts = Array.from({ length: 61 }, (_, i) => { const a = (i / 60) * Math.PI * 2, q = proy([-0.06, R * Math.cos(a), R * Math.sin(a)], c); return `${q.x} ${q.y}`; });
  const luz = sv(tr(f, gr - 2, ce));
  return <><Toma o={{ cam: c, roca: { cerca: true, pts: [[0, 0], [0, 1.0], [-0.9, 1.1]] }, ...SANA }}>
    {k > 0 && <g fill="none" opacity={0.95}><path d={`M${pts.join(" L")}`} stroke={T} strokeWidth={20} pathLength={1} strokeDasharray={`${k} 2`} /><path d={`M${pts.join(" L")}`} stroke={AMA} strokeWidth={10} pathLength={1} strokeDasharray={`${k} 2`} /></g>}
    <Grieta c={c} k={sv(tr(f, no - 4, no + 26))} luz={luz} col={ROJO} /></Toma>
    {en > 0 && <Escena o={{ cam: c, roca: null, escala: 1, mano: { pos: [-0.24 - 0.5 * (1 - en), -0.62 - 3.6 * (1 - en), 1.3 + 0.5 * (1 - en)], rot: [0, -90, 0], tipo: "abierta", ...PIEL } }} />}
    <Capa>{f > eso && <circle cx={o.x} cy={o.y} r={10} fill="none" />}</Capa></>;
};
