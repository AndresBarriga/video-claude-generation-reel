// E144 · 10) El envío, que vuelve al fotograma 0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Polvo, Titulo } from "../Altos/piezas";
import { Esc, Quien3 } from "./Cero";
import { XL, XR, fallo } from "./EscGancho";
import { Aire, Cam, golpe, mix, pop, AM } from "./piezas";
import { AGACHA, COLGADO, DESPEGA, PALMO, SUELO_DY, T, sube } from "./salto";
import { META } from "./sala";
const TD = T(DESPEGA + PALMO) - T(PALMO), EMP = 6, TOCA = EMP + TD;
export const EscCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fm = (pal("mándaselo") ?? 2) - 5, fq = pal("quien") ?? 22, fr = pal("roza.") ?? 46;
  const fz = d - 13;
  if (f < fz) {
    // envío: el amigo del gorro la roza y se cae, dos veces; él, colgado al lado, lo mira
    const g = f - fm, ciclo = Math.floor((fz - fm) / 2), n = Math.min(1, Math.floor(g / ciclo)), h = g - n * ciclo - 1, tEl = EMP + T(DESPEGA), tc = T(SUELO_DY), gc = h - tEl;
    const p = h < EMP ? sube(XL, mix(AGACHA, DESPEGA, Math.max(0, h / EMP) ** 1.7)) : gc < 0 ? sube(XL, DESPEGA * (gc / T(DESPEGA)) ** 2) : fallo(XL, gc), mz = f - fm;
    return <AbsoluteFill><Cam x={540} y={968} z={1.02 + 0.0006 * mz} sy={golpe(gc - tc, 13)}><Esc xs={[XL, XR]}><Aire x={XL} y={1310} k={h > EMP && gc < 0 ? 1 : 0} />
      <Quien3 q="el" amigo p={p} g={gc > 0 && gc < tc + 6 ? "miedo" : "esfuerzo"} /><Quien3 q="el" p={sube(XR, COLGADO + 2 * Math.sin(f * 0.14), { en: true, ag: 1, vaiven: 26 * Math.sin(f * 0.14), mira: -90, nod: gc > tc - 3 ? -14 : 4 })} g="alivio" />
      <Polvo x={XL} y={1644} g={gc - tc} s={1.4} n={12} piso c="#BFE3E0" /><Polvo x={XL} y={META + 8} g={gc} s={0.9} n={9} /></Esc></Cam>
      <Titulo y={222} tam={108} l={[{ t: "MÁNDASELO", k: pop(f, fm + 2, 7), c: AM }, { t: "A QUIEN SIEMPRE", k: pop(f, fq - 3, 7) }, { t: "LA ROZA", k: pop(f, fr - 4, 7) }]} /></AbsoluteFill>;
  }
  // los últimos fotogramas enlazan con el F0: él a punto de tocar y ella detrás
  const t = f - d, vuelo = (tt: number, alto: number) => { const H = DESPEGA + alto; return tt < 0 ? AGACHA + 10 * Math.sin(tt * 0.5) : tt < EMP ? mix(AGACHA, DESPEGA, (tt / EMP) ** 1.7) : -alto + H * ((T(H) - (tt - EMP)) / T(H)) ** 2; }, tEl = T(DESPEGA) + EMP + t, tE = TOCA - 1.8 + t;
  return <AbsoluteFill><Cam x={540} y={1040} z={1.09}><Esc xs={[XL, XR]}><Aire x={XL} y={1310} k={tEl > EMP ? 1 : 0} /><Aire x={XR} y={1290} k={tE > EMP ? 1 : 0} />
    <Quien3 q="el" p={sube(XL, vuelo(tEl, 0))} g="esfuerzo" /><Quien3 q="ella" p={sube(XR, vuelo(tE, PALMO), { mira: -90 })} g="esfuerzo" /></Esc></Cam></AbsoluteFill>;
};
