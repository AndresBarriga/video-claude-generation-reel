// E144 · 5) Ella empuja con las piernas: su cero queda 10 cm por encima. 6) Llega a la presa todavía subiendo y le da tiempo a cerrar la mano.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Esc, Quien3 } from "./Cero";
import { AZ, camGiro } from "./EscCero";
import { EscCierra } from "./EscMano";
import { Cam, Cero, Contador, Motas, Raya, golpe, mix, pop, sv, tr, AM, T, VE } from "./piezas";
import { AGACHA, DESPEGA, G, PALMO, kmh, sube } from "./salto";
import { META } from "./sala";
import { fuenteTitulo } from "../../tema";
const X = 540, ALTO = 118;
/** Las dos rayas: el cero de él, en la presa; el de ella, 10 cm por encima. */
export const X_EL = 190, X_ELLA = 256, R0 = 26;
export const Rayas: React.FC<{ k: number; palmo?: number; x0?: number; x1?: number }> = ({ k, palmo = 1, x0 = 130, x1 = 562 }) => <g><Raya x0={x0} x1={x1} y={META - 14 - PALMO} c={VE} k={k} w={7} /><Cero x={X_ELLA} y={META - 14 - PALMO} c={VE} k={k > 0.3 ? sv((k - 0.3) / 0.5) : 0} r={R0} />{palmo > 0 && <g opacity={palmo}><path d={`M310 ${META - 14} H338 M310 ${META - 14 - PALMO} H338 M324 ${META - 14} V${META - 14 - PALMO}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" fill="none" /><text x={330} y={META - 90} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={48} fill="#fff" stroke={T} strokeWidth={11} paintOrder="stroke" strokeLinejoin="round">10 cm</text></g>}</g>;
/** Lo que falta de salto, en puntos: uno cada misma fracción de segundo. */
const Camino: React.FC<{ x: number; desde: number; k: number }> = ({ x, desde, k }) => { const D = desde + PALMO, n = 9; return <g>{Array.from({ length: n + 1 }, (_, i) => { const u = 1 - i / n, y = META - 14 - PALMO + D * u * u, e = sv(k * (n + 3) - i); return e <= 0 ? null : <circle key={i} cx={x} cy={y} r={11 * e} fill={VE} stroke={T} strokeWidth={5} />; })}</g>; };
export const EscPiernas: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fe = pal("empuja") ?? 10, fp = (pal("piernas.") ?? 48) - 2, fs = pal("Su") ?? 66, fc = pal("cero") ?? 88, fq = pal("queda") ?? 98, fx = pal("encima.") ?? 118;
  // dos rebotes para cargar las piernas y sale disparada; se congela a medio salto
  const carga = 30 * Math.sin(Math.PI * tr(f, fe - 6, fe + 8)) + 46 * sv(tr(f, fe + 10, fp - 5)), t = tr(f, fp - 1, fp + 8), fr = fp + 8, alto = f < fp - 1 ? AGACHA + carga : f < fr ? mix(AGACHA + 46, 190, t ** 1.6) : ALTO + (190 - ALTO) * Math.exp(-(f - fr) / 4);
  const zr = sv(tr(f, fq - 6, fx + 4));
  const giro = sv(tr(f, fr + 1, fr + 34)), C = camGiro(giro), bajo = 1 - sv(tr(f, fp - 2, fp + 12)), fl = f < fp + 6 ? sv(tr(f, fe + 2, fe + 14)) : 0, sh = Math.sin(f * 2.4) * 3 * tr(f, fe + 14, fp) * (f < fp ? 1 : 0);
  return <AbsoluteFill><Cam x={C.x + sh - 60 * zr} y={C.y + 218 * bajo - 118 * zr} z={C.z - 0.03 * bajo + 0.44 * zr}><Esc az={AZ * giro} noche={0.5 * sv(tr(f, fr, fr + 10))}>
    <Quien3 q="ella" az={AZ * giro} p={sube(X, alto, { nod: 28 })} g="esfuerzo" />
    {fl > 0 && [-1, 1].map((l) => { const y = 1470 - 26 * ((f * 0.9) % 10) / 10 - 40 * tr(f, fp - 2, fp + 5); return <path key={l} d={`M${X + l * 262} ${y} V${y - 190 * fl} M${X + l * 262 - 44} ${y - 190 * fl + 50} L${X + l * 262} ${y - 190 * fl} L${X + l * 262 + 44} ${y - 190 * fl + 50}`} stroke={VE} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={fl * (1 - tr(f, fp + 2, fp + 6))} />; })}
    {f > fr && <Motas x={X} az={AZ * giro} x0={X} n={22} t={4} semilla="p" />}
    {giro > 0.9 && <><Raya x0={130} x1={562} y={META - 14} c={AM} k={tr(f, fs + 6, fs + 16)} w={7} /><Cero x={X_EL} y={META - 14} c={AM} k={pop(f, fs + 10, 8)} r={R0} /></>}
    <Camino x={470} desde={ALTO + 6} k={tr(f, fc - 4, fx - 8)} /><Rayas k={tr(f, fq + 4, fx)} palmo={sv(tr(f, fx - 2, fx + 5))} /></Esc></Cam>{void d}</AbsoluteFill>;
};
export const EscSubiendo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fp = pal("presa") ?? 38, ft = pal("todavía") ?? 50, fs = pal("subiendo.") ?? 66, fY = (pal("Y") ?? 86) - 2, fc = pal("cerrar") ?? 120, fm = pal("mano.") ?? 140;
  if (f >= fY) return <EscCierra f={f - fY} f1={fc - fY - 8} f2={fm - fY - 2} d={d - fY} />;
  // retoma el salto a cámara lenta (frena como frenaría de verdad) y casi se detiene el tiempo al tocar la presa
  const D = ALTO + PALMO, uf = Math.sqrt(PALMO / D), u = f < fp ? mix(1, uf, sv(tr(f, 2, fp) * 0.98 + 0.02)) : uf - 0.05 * tr(f, fp, fY), dy = -PALMO + D * u * u, lat = golpe(f - fp, 6), pul = Math.max(0, 1 - Math.abs(f - fs) / 7);
  const C = camGiro(1), zr = 1 - sv(tr(f, 0, 16)), z = C.z + 0.14 * sv(tr(f, ft - 8, fY)) + 0.44 * zr;
  return <AbsoluteFill><Cam x={C.x + 14 * sv(tr(f, ft - 8, fY)) - 60 * zr} y={C.y - 60 * sv(tr(f, ft - 8, fY)) - 118 * zr} z={z} sy={lat}><Esc az={AZ} noche={0.5}>
    <Quien3 q="ella" az={AZ} p={sube(X, dy, { en: f >= fp, nod: 28 })} g={f > fp ? "normal" : "esfuerzo"} />
    <Raya x0={130} x1={562} y={META - 14} c={AM} k={1} w={7} /><Cero x={X_EL} y={META - 14} c={AM} r={R0} /><Rayas k={1} palmo={0} />
    {f >= fp && <><Motas x={X} az={AZ} x0={X} n={34} t={5 + 0.03 * (f - fp)} semilla="q" />{[0, 1, 2].map((i) => { const k = ((f * 0.055 + i / 3) % 1), y = META + 330 - 150 * k; return <path key={i} d={`M${300 - 34} ${y + 34} L300 ${y} L${300 + 34} ${y + 34}`} stroke={VE} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={Math.sin(k * Math.PI) * sv(tr(f, ft - 4, ft + 4))} />; })}</>}</Esc></Cam>
    <Contador v={kmh(D * u * u)} c={VE} k={pop(f, 11, 7)} s={1 + 0.3 * Math.exp(-Math.max(0, f - fp) / 5) * (f >= fp ? 1 : 0) + 0.14 * pul} /></AbsoluteFill>;
};
void G; void DESPEGA;
