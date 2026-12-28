// E144 · 1) Los dos tocan la presa; a él se le va, ella se queda. 2) Rebobinado hasta la salida.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Titulo, Golpe, Polvo } from "../Altos/piezas";
import { Esc, Quien3 } from "./Cero";
import { Aire, Cam, Motas, Pild, Resbala, golpe, mix, pop, sv, tr, AM, RO, VE } from "./piezas";
import { AGACHA, G, PALMO, SUELO_DY, T, cae, cuelgaDy, sube, suelo, vaiven } from "./salto";
import { META, SUELO } from "./sala";
export const XL = 298, XR = 782;
/** Él desde que toca (g = fotogramas reales): roza, se le va, cae y se queda mirando. */
export const fallo = (x: number, g: number) => { const dy = G * g * g, tc = T(SUELO_DY); return g < 0 ? sube(x, G * g * g) : dy < 26 ? sube(x, dy, { en: true, tiembla: Math.sin(g * 9) * 2 }) : g < tc ? cae(x, dy) : suelo(x, sv((g - tc - 5) / 16)); };
/** Ella desde que toca: aún le queda un palmo de subida. */
export const acierto = (x: number, g: number, mira = 90) => g < 0 ? sube(x, -PALMO + G * (T(PALMO) - g) ** 2, { mira }) : sube(x, cuelgaDy(g), { en: true, ag: sv(g / 4), vaiven: vaiven(g - 3), mira });
export const EscGancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("Él") ?? pal("él") ?? 58, fE = (pal("Ella") ?? 84) - 3, fQ = pal("queda.") ?? 100;
  // tiempo: la llegada a velocidad real, cámara lentísima mientras «los dos tocan la presa», y otra vez real
  const suelta = Math.max(fA - 3, (pal("va.") ?? 70) - 9), lento = 0.052, g = f < 3 ? f : f < suelta ? 3 + (f - 3) * lento : 3 + (suelta - 3) * lento + (f - suelta);
  const gEl = Math.max(0, g - 2.2), gElla = g - 1.8, tc = T(SUELO_DY), imp = gEl - tc, sh = golpe(imp), ac = 0.86 * (1 - (1 - tr(f, 5, 15)) ** 3) + 0.14 * tr(f, 15, suelta), sal = sv(tr(f, suelta - 1, suelta + 5)), ella = sv(tr(f, fE, fE + 12));
  // «la presa»: la cámara se va a los dedos de él, que ya resbalan
  const fL = (pal("tocan") ?? 13) + 12, ded = sv(tr(f, fL, fL + 7)), zD = 2.35 + 0.15 * tr(f, fL + 7, suelta);
  const z = mix(mix(mix(1.09, 1.42, ac), zD, ded), 1.07, sal) + 0.33 * ella, cy = mix(mix(mix(1040, 852, ac), 730, ded), 1045, sal) - 225 * ella, cx = mix(mix(540, XL + 6, ded), 540, sal) + 190 * ella;
  return <AbsoluteFill><Cam x={cx} y={cy} z={z} sy={sh}><Esc xs={[XL, XR]} noche={0.22 * ac * (1 - sal)}>
    <Aire x={XR} y={1290} k={1 - f / 7} />
    <Quien3 q="el" p={fallo(XL, gEl)} g={f < suelta - 6 ? "esfuerzo" : imp > 6 ? "normal" : "miedo"} cae={0} />
    <Quien3 q="ella" p={acierto(XR, gElla, -90)} g={f > fQ - 4 ? "alivio" : "esfuerzo"} cae={gElla > 0 ? -vaiven(gElla) * 0.2 : 0} />
    <Resbala x={XL} k={tr(f, suelta - 16, suelta - 6) * (1 - tr(f, suelta + 1, suelta + 6))} />
    <Motas x={XL} az={0} x0={540} n={26} t={1.2 + gEl * 1.5} o={1 - tr(gEl, 6, 16)} semilla="h" /><Motas x={XR} az={0} x0={540} n={26} t={1 + Math.max(0, gElla) * 1.5} o={gElla < 0 ? 0 : 1 - tr(gElla, 7, 18)} semilla="k" />
    <Aire x={XL - 10} y={META + 60 + G * gEl * gEl * 0.8} k={gEl > 5 && imp < 0 ? 1 : 0} s={-1} /><Polvo x={XL} y={SUELO + 4} g={imp} s={1.5} n={12} piso c="#BFE3E0" /><Golpe x={XR} y={META - 8} g={f - fQ + 2} r={104} c={AM} /></Esc></Cam>
    <Titulo y={222} l={f < fE + 1 ? [{ t: "LA TOCAS", k: 0.9 + 0.1 * pop(f, 0, 6) }, { t: "Y SE TE VA", k: (0.9 + 0.1 * pop(f, 0, 6)) * (1 + 0.1 * Math.max(0, 1 - Math.abs(f - suelta - 5) / 5)), c: RO }] : [{ t: "ELLA", k: pop(f, fE + 1, 7) }, { t: "SE QUEDA", k: pop(f, fQ - 5, 7), c: VE }]} />{void d}</AbsoluteFill>;
};
export const EscLento: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fD = pal("despacio.") ?? 28, tc = T(SUELO_DY), X = 540;
  // rebobinado: del suelo a la presa y de la presa a la salida
  const g = tc + 6 - (tc + 6) * sv(tr(f, 2, 14)), baja = sv(tr(f, 15, fD - 1)), reb = f < fD - 1, k = sv(tr(f, 10, d)), resp = 5 * Math.sin((f - fD) * 0.32) * tr(f, fD, fD + 6);
  const p = f < 15 ? fallo(X, g) : sube(X, AGACHA * baja + resp);
  return <AbsoluteFill><Cam x={X} y={mix(1090, 1010, k)} z={mix(1.08, 1.24, k)} sx={reb ? Math.sin(f * 3.1) * 5 : 0}><Esc><Quien3 q="el" p={p} g={f < 15 ? "miedo" : "esfuerzo"} /></Esc></Cam>
    {reb && <AbsoluteFill style={{ opacity: 0.5 }}>{[0, 1, 2, 3, 4].map((i) => { const y = (f * 97 + i * 431) % 1920; return <div key={i} style={{ position: "absolute", left: 0, top: y, width: 1080, height: 10 + (i % 3) * 16, background: "rgba(255,255,255,.34)", transform: `translateX(${Math.sin(f * 2 + i) * 40}px)` }} />; })}</AbsoluteFill>}
    <Pild t="◀◀" x={176} y={860} k={reb ? 1 : 0} tam={84} /><Pild t="CÁMARA LENTA" y={1500} k={pop(f, fD - 1, 7)} /></AbsoluteFill>;
};
