// E151 · a veces se rompen sin avisar (brilla por fuera, grieta por dentro) → las tres señales sobre la chapa → la mano vuelve (bucle con F0).
import React from "react";
import { useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import type { P } from "../../piezas/kit";
import { rebote, sv, Titular, tr } from "../Friend/comun";
import { proy } from "../Tornillo/escena3d";
import { AMA, mezclaCam, ROJO, T, ventana } from "../Tornillo/comun";
import { Agarra } from "./Gancho";
import { CER, SANA, Toma } from "./comun";
const Nota: React.FC<{ x: number; y: number; t: string; k: number; a: [number, number] }> = ({ x, y, t, k, a }) => { const w = t.length * 31 + 64; return k <= 0 ? null : <g opacity={Math.min(1, k * 3)}><path d={`M${x + w / 2} ${y + 44} L${a[0]} ${a[1]}`} stroke={T} strokeWidth={18} strokeLinecap="round" /><path d={`M${x + w / 2} ${y + 44} L${a[0]} ${a[1]}`} stroke={AMA} strokeWidth={9} strokeLinecap="round" /><circle cx={a[0]} cy={a[1]} r={15} fill={AMA} stroke={T} strokeWidth={6} /><g transform={`translate(${x + w / 2} ${y + 44}) scale(${rebote(k)})`}><rect x={-w / 2} y={-44} width={w} height={88} rx={26} fill="#fff" stroke={T} strokeWidth={8} /><text y={18} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={52} fill={T}>{t}</text></g></g>; };
export const Cierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, ro = w("rompen", 32), gu = w("Guárdalo", 70) - 3, pr = w("para", 88);
  if (f < gu) { const c = mezclaCam(CER(26, 2.6, [-0.05, -0.05, 0]), CER(15, 2.1, [0.12, 0, 0]), sv(tr(f, 4, ro + 6))), v = ventana(c, 0.75 * sv(tr(f, ro - 8, ro + 6)), 0.2), P = (x: number, y: number) => { const q = proy([x, y, 0.06], c); return `${q.x} ${q.y}`; }, k = sv(tr(f, ro + 2, ro + 16)), D = `M${P(0.17, 0.052)} L${P(0.19, 0.022)} L${P(0.175, 0)} L${P(0.2, -0.024)} L${P(0.185, -0.05)}`;
    return <><Toma o={{ cam: c, roca: { cerca: true }, ...SANA }} v={v}>{k > 0 && <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={D} stroke={T} strokeWidth={22} pathLength={1} strokeDasharray={`${k} 2`} /><path d={D} stroke={ROJO} strokeWidth={11} pathLength={1} strokeDasharray={`${k} 2`} /></g>}</Toma>{f >= 7 && <Titular l={f < ro - 6 ? ["OJO"] : ["A VECES SE ROMPEN", "SIN AVISAR"]} tam={f < ro - 6 ? 130 : 96} k={f < ro - 6 ? tr(f, 7, 12) : tr(f, ro - 6, ro - 1)} />}</>; }
  const c = CER(30, 3.3, [-0.42, -0.5, 0]), p = (x: number, y: number, z: number): [number, number] => { const q = proy([x, y, z], c); return [q.x, q.y]; }, en = tr(f, d - 15, d - 2), o = 1 - tr(f, d - 15, d - 9);
  return <><Agarra en={en}>{o > 0 && <g opacity={o}><Nota x={70} y={900} t="ÓXIDO" k={tr(f, pr - 4, pr + 3)} a={p(-0.34, -0.42, -0.19)} /><Nota x={90} y={560} t="¿GIRA?" k={tr(f, pr + 6, pr + 13)} a={p(-0.16, 0.02, 0)} /><Nota x={520} y={1500} t="GRIETA CERCA" k={tr(f, pr + 16, pr + 23)} a={p(-0.05, -0.78, 0.6)} /></g>}</Agarra><Titular l={f < d - 6 ? ["GUÁRDALO"] : ["GUÁRDALO"]} tam={124} k={f < d - 6 ? tr(f, gu, gu + 5) : 1} /></>;
};
