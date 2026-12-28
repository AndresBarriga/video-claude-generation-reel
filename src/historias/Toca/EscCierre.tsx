// E144 · 7) Ahora él. 8) La regla, los dos a la vez, y el envío que vuelve al fotograma 0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Golpe, Polvo, Titulo } from "../Altos/piezas";
import { Esc, Quien3 } from "./Cero";
import { XL, XR, fallo } from "./EscGancho";
import { AZ, camGiro } from "./EscCero";
import { Rayas } from "./EscElla";
import { Aire, Cam, Cero, Contador, Motas, Raya, golpe, mix, pop, sv, tr, AM, VE } from "./piezas";
import { AGACHA, COLGADO, DESPEGA, PALMO, SUELO_DY, T, cuelgaDy, kmh, sube, vaiven } from "./salto";
import { META } from "./sala";
/** Salto entero a velocidad real, t = fotogramas desde que empuja. Devuelve dy hasta tocar la presa. */
const TD = T(DESPEGA + PALMO) - T(PALMO), EMP = 6, TOCA = EMP + TD;
const salto = (x: number, t: number, mira = 90) => t < 0 ? sube(x, AGACHA + 24 * sv(tr(t, -9, -1)), { mira }) : t < EMP ? sube(x, mix(AGACHA + 24, DESPEGA, (t / EMP) ** 1.7), { mira }) : t < TOCA ? sube(x, -PALMO + (DESPEGA + PALMO) * ((T(DESPEGA + PALMO) - (t - EMP)) / T(DESPEGA + PALMO)) ** 2, { mira }) : sube(x, cuelgaDy(t - TOCA), { en: true, ag: sv((t - TOCA) / 4), vaiven: vaiven(t - TOCA - 3), mira });
export const EscAhora: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fE = (pal("él.") ?? 12) + 2, t = f - fE, g = t - TOCA, X = 540, s = sv(tr(f, fE, fE + EMP + TD));
  return <AbsoluteFill><Cam x={X} y={mix(1006, 812, s)} z={mix(1.2, 1.24, s) + 0.05 * sv(tr(g, 0, 14))} sy={golpe(g, 12)}><Esc><Aire x={X} y={1330 - 200 * s} k={t > 2 && g < 1 ? 1 : 0} />
    {g > 0 && <Motas x={X} az={0} x0={X} n={34} t={g} o={1 - tr(g, 10, 24)} semilla="z" />}<Quien3 q="el" p={salto(X, t)} g={g > 6 ? "alivio" : "esfuerzo"} /><Polvo x={X} y={META - 4} g={g} s={1.1} n={10} /><Golpe x={X} y={META - 10} g={g} r={120} c={AM} /></Esc></Cam>{void d}</AbsoluteFill>;
};
export const EscCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fa = pal("alto") ?? 20, fp = pal("presa.") ?? 44, fg = pal("Agárrala") ?? 58, fc = pal("cero.") ?? 112, fm = (pal("mándaselo") ?? 128) - 5, fq = pal("quien") ?? 154, fr = pal("roza.") ?? 186;
  const D = DESPEGA + PALMO, uf = Math.sqrt(PALMO / D);
  if (f < fg - 2) {
    // «salta más alto que la presa»: los dos a la vez, a cámara lenta; la raya verde es hasta dónde hay que llegar
    const u = f < 8 ? 1 : mix(1, uf - 0.12, tr(f, 8, fg)), dy = f < 8 ? mix(AGACHA, DESPEGA, tr(f, 0, 8) ** 1.7) : -PALMO + D * u * u, en = dy <= 0, r = tr(f, fp, fg);
    return <AbsoluteFill><Cam x={540} y={mix(1000, 900, sv(tr(f, 0, fp)))} z={mix(1.1, 1.2, sv(tr(f, 0, fg)))}><Esc xs={[XL, XR]} noche={0.28 * sv(tr(f, 6, 20))}>
      <Raya x0={60} x1={1020} y={META - 14 - PALMO} c={VE} k={tr(f, fa - 8, fa + 6)} />
      <Quien3 q="el" p={sube(XL, dy, { en, ag: 0.3 * r })} g="esfuerzo" /><Quien3 q="ella" p={sube(XR, dy, { en, ag: 0.3 * r, mira: -90 })} g="esfuerzo" />
      <Cero x={540} y={META - 14 - PALMO} c={VE} k={pop(f, fa - 2, 8)} r={46} />
      {en && [XL, XR].map((x) => <Motas key={x} x={x} az={0} x0={540} n={20} t={2 + 0.05 * (f - fp)} semilla={`c${x}`} />)}</Esc></Cam></AbsoluteFill>;
  }
  if (f < fm) {
    // «agárrala antes del momento cero»: él, de perfil; cierra la mano mientras el contador llega a cero
    const g = f - fg + 2, k = tr(f, fg + 2, fc + 2), u = uf * (1 - k), dy = -PALMO + D * u * u, ag = sv(tr(f, fg + 6, fg + 24)), C = camGiro(1), fin = f - fc - 2, hang = fin > 0 ? cuelgaDy(T(PALMO) + fin * 0.5) : dy;
    return <AbsoluteFill><Cam x={C.x + 6} y={C.y - 30 - 26 * k} z={C.z + 0.06 + 0.1 * k}><Esc az={AZ} noche={0.5 - 0.25 * sv(tr(fin, 0, 8))}>
      <Rayas k={1} palmo={0} /><Raya x0={150} x1={562} y={META - 14} c={AM} k={1} />
      <Motas x={540} az={AZ} x0={540} n={40} t={4 + 0.04 * g + (fin > 0 ? fin * 0.4 : 0)} semilla="w" />
      <Quien3 q="el" az={AZ} p={sube(540, hang, { en: true, ag, nod: 26, vaiven: fin > 0 ? 18 * Math.sin(fin * 0.2) : 0 })} g={ag > 0.9 ? "alivio" : "esfuerzo"} />
      <Cero x={236} y={META - 14 - PALMO} c={VE} k={1} r={34 * (1 + 0.6 * Math.max(0, 1 - Math.abs(fin - 1) / 7))} /></Esc></Cam>
      <Contador v={kmh(D * u * u)} c={VE} s={1 + 0.25 * Math.exp(-Math.max(0, g) / 4) + 0.3 * (fin >= 0 ? Math.exp(-fin / 5) : 0)} /></AbsoluteFill>;
  }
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
