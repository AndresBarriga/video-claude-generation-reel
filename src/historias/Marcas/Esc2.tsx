// E147 · 4–7) dónde está la goma = qué hace el pie. Primero se ve la marca; luego entra el pie que la hizo.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Cam, mix, Pild, pop, sv, tr, T, VE } from "../Toca/piezas";
import { RocoFondo } from "./Esc1";
import { img } from "./mundo";
import { Grande, Zapa } from "./Zapa";
const Tira: React.FC<{ d: string; k: number }> = ({ d, k }) => k <= 0 ? null : <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.min(1, k * 3)}><path d={d} stroke={T} strokeWidth={46} /><path d={d} stroke={VE} strokeWidth={26} /></g>;
const Rot: React.FC<{ t: string; f: number }> = ({ t, f }) => <Pild t={t} y={470} k={pop(f, 1, 8)} tam={104} />;
export const Encima: React.FC<P> = ({ d }) => { const f = useCurrentFrame(), k = sv(tr(f, 3, 11)), a = tr(f, 10, 14); return <AbsoluteFill><Cam x={540} y={1080} z={1.03 + 0.05 * tr(f, 0, d)}><RocoFondo /><Grande n="ambar" y={1190} /><Zapa x={545} y={mix(520, 1124, k)} s={1.62} rot={mix(-9, 2, k)} pierna={-98} aplasta={a} /></Cam><Rot t="ENCIMA" f={f} /></AbsoluteFill>; };
export const Debajo: React.FC<P> = ({ d, pal }) => { const f = useCurrentFrame(), fe = pal("engancha") ?? 14, k = sv(tr(f, 5, fe + 8)), t = sv(tr(f, fe + 10, fe + 18)); return <AbsoluteFill><Cam x={540} y={1080} z={1.03 + 0.04 * tr(f, 0, d)}><RocoFondo /><Zapa x={mix(-300, 452, k)} y={mix(1600, 1374, k) - 16 * t} s={1.6} rot={mix(10, -12, k)} pierna={-138} /><Grande n="azul" x={590} y={1000 - 14 * t} /><Tira k={t} d={`M760 ${1560 - 50 * t} V${1430 - 50 * t} M712 ${1474 - 50 * t} L760 ${1426 - 50 * t} L808 ${1474 - 50 * t}`} /></Cam><Rot t="DEBAJO" f={f} /></AbsoluteFill>; };
export const Lado: React.FC<P> = ({ d, pal }) => { const f = useCurrentFrame(), fe = pal("prueba") ?? 14, k = sv(tr(f, 5, fe + 7)), t = sv(tr(f, fe + 9, fe + 17)); return <AbsoluteFill><Cam x={628} y={1080} z={0.98 + 0.04 * tr(f, 0, d)}><RocoFondo /><Grande n="verde" x={400} y={1130} k={0.78} /><Zapa x={mix(1300, 938, k) - 10 * t} y={mix(900, 1150, k)} s={1.3} rot={mix(-40, -20, k)} pierna={-142} /><Tira k={t} d={`M${910 - 40 * t} 1470 H${730 - 40 * t} M${780 - 40 * t} 1420 L${730 - 40 * t} 1470 L${780 - 40 * t} 1520`} /></Cam><Rot t="AL LADO" f={f} /></AbsoluteFill>; };
export const Pared: React.FC<P> = ({ d, pal }) => { const f = useCurrentFrame(), fa = pal("aprieta") ?? 30, fs = pal("suela") ?? 40, fc = pal("contra") ?? 50, k = sv(tr(f, fa - 8, fa + 4)), ap = tr(f, fs, fs + 5), r = 20 * tr(f, fc, d);
  return <AbsoluteFill><Cam x={540} y={1080} z={1.03 + 0.07 * tr(f, 0, d)}><RocoFondo /><image href={img("pared-goma.png")} x={150} y={700} width={800} height={800} /><Zapa x={mix(-260, 520, k)} y={mix(760, 1090, k) + r} s={1.7} rot={mix(-60, -38, k)} pierna={-112} aplasta={ap} />
    {ap > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${700 + i * 34} ${1240 - i * 78 + r} l${44 * ap} ${36 * ap}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={ap} />)}</Cam><Rot t="SIN PRESA" f={f} /></AbsoluteFill>; };
