// E139 «El anillo» · cierre: su amiga le señala el anillo
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { AMA, cl, CREMA, L, Mueve, rebote, sv, T, Tit, tr } from "./piezas";
import { AMIGA, camara, Cuerpo, NOVATO, Roco, sum, type V } from "./mundo2d";
import { DesdeElCanto, Lienzo } from "./planos";
export const Cierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, y = w("aún", 74) - 2, an = w("anillo.", 94), fin = d - 15, dos = f >= y - 4;
  const tit = <Tit l={dos ? ["Y AÚN LLEVA", "ANILLO"] : ["MÁNDASELO A QUIEN", "ACABA DE EMPEZAR"]} k={dos ? tr(f, y - 4, y + 3) : tr(f, 0, 6)} tam={dos ? 116 : 90} />;
  if (f >= fin) { const u = tr(f, fin, d - 1); return <><Mueve s={1 + 0.03 * u} ox={760} oy={740}><DesdeElCanto antes marca={0} g={u > 0.6 ? "miedo" : "normal"} pat={0.8 * u} osc={0.5 * u} /></Mueve>{tit}</>; }
  const z = sv(tr(f, y - 8, an - 4)), c = camara({ pos: [L(0, -0.05, z), L(1.72, 1.98, z), 5.3], mira: [L(0, -0.05, z), L(1.42, 1.72, z), 1.2], f: L(2100 + 3 * Math.min(f, y - 8), 2850, z) }), res = Math.sin(f / 9) * 0.006, h1: V = [-0.5, 1.24 + res, 1.2], h2: V = [0.52, 1.24 - res, 1.2], se = rebote(tr(f, 26, 36)), mira = tr(f, 34, 42), mD: V = [0.3, 0.34 + 0.02 * Math.sin(f / 5), 0.34], anP = c.p(sum(h1, sum(mD, [-0.022, 0.13, 0.01])));
  return <><Lienzo fondo={CREMA}><Roco c={c} ojo={[0, 1.7, 5.3]} sin={[9, 10, 11]} />
    {[h1, h2].map((h, i) => { const q = c.p([h[0], 0.36, h[2]]); return <ellipse key={i} cx={q.x} cy={q.y} rx={q.k * 0.34} ry={q.k * 0.05} fill="#0B1A2A" opacity={0.4} />; })}
    <Cuerpo c={c} o={h2} k={{ mD: [0.24, 0.08, 0.06], mI: [L(-0.24, -0.5, se), L(0.0, 0.43, se), L(0.1, 0.24, se)], pD: [0.12, -0.862, 0.02], pI: [-0.12, -0.862, 0.02], rodD: [0.25, 0, 1], rodI: [-0.25, 0, 1], cara: [-0.6, 0.02, 0.8], codoD: [1, -0.2, -0.1], codoI: [-0.4, -1, 0.1] }} t={AMIGA} g={mira > 0.5 ? "duda" : "normal"} ojos={[-0.8, -0.1]} mD={{ u: [-0.5, -0.6, 0.3], s: [0, 0.4, 1], iz: true }} mI={{ u: [-1, 0.12, 0.1], s: [0, 1, 0], abre: 5, dob: [4, 8, 14, 20, 12] }} />
    <Cuerpo c={c} o={h1} k={{ mD, mI: [-0.26, 0.02, 0.08], pD: [0.12, -0.862, 0.02], pI: [-0.12, -0.862, 0.02], rodD: [0.25, 0, 1], rodI: [-0.25, 0, 1], cara: [L(0.05, 0.42, mira), L(0, -0.05, mira), 1], codoD: [0.8, -0.8, 0], codoI: [-1, -0.2, -0.1] }} t={NOVATO} g={mira > 0.5 ? "duda" : "normal"} ojos={[L(0, 0.8, mira), L(0, 0.05, mira)]} mD={{ u: [0.04, 1, 0.05], s: [1, 0, 0], dob: [3, 2, 3, 5, 6], abre: 9, k: 1.45, anillo: true, iz: true }} mI={{ u: [0, -1, 0.1], s: [1, 0, 0], abre: 5, iz: true }} />
    {f > y && (() => { const q = tr(f, y, y + 8), r = 74 * (1.6 - 0.6 * rebote(q)) * (1 + 0.05 * Math.sin(f / 3)); return <g fill="none" opacity={cl(q * 2)}><circle cx={anP.x} cy={anP.y} r={r} stroke={T} strokeWidth={24} /><circle cx={anP.x} cy={anP.y} r={r} stroke={AMA} strokeWidth={12} /></g>; })()}</Lienzo>{tit}</>;
};
