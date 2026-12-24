// E138 · los pares ANTES / AHORA: pies, cintura, cuerda y quien asegura. En cada uno pasa algo antes de que la línea barra.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Zapato } from "../Boreal/Zapato";
import { P as POSE, Presas, suelta } from "./Arranques";
import { Hombro, Lupa, Suelo } from "./Asegurar";
import { T } from "./Cabo";
import { CuerdaAhora, CuerdaAntes, DefsMat } from "./Materiales";
import { Lado, Muro, PieGrande, type Cam } from "./Muro";
import { Aro, Barrido, Flecha, L, muelle, pop, sale, tr, Vivo, type P } from "./comun";
export const Pies: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), a = en("cáñamo.") + 3, s = Math.max(a + 11, en("Goma.") - 4), t = sale(f, a, 13), pisa = pop(f, 0, 9), pr = pop(f, s + 9, 10), z = 1 + 0.07 * tr(f, 0, d);
  const v = 5 * Math.sin(f * 1.6) * (f < a ? 1 : 0);
  return <Barrido k={tr(f, s, 11)} antes={<Lado z={z} marcas={0.4 + 0.9 * t}><g transform={`translate(${-96 * t + v * 0.5} ${L(-46, 0, pisa) + 150 * t})`}><PieGrande ang={-2 - 17 * t} /></g></Lado>} ahora={<Lado z={z}><g transform={`translate(6 ${-4 + 5 * pr}) scale(1.22 ${1.22 - 0.03 * pr}) rotate(-2)`}><g style={{ filter: "hue-rotate(192deg) saturate(1.7) brightness(.9)" }}><Zapato viejo={false} /></g><g transform="scale(20.4) translate(-27.4 -0.3)"><path d="M1.35 -8.9 L-0.8 -34 L-5.6 -90 L8.3 -90 L9.6 -35 L10.2 -9.3 Q5.6 -7.6 1.35 -8.9 Z" fill="#4A5262" stroke={T} strokeWidth={0.5} strokeLinejoin="round" /><path d="M7.6 -9 L6.9 -35 L5.4 -90 L8.3 -90 L9.6 -35 L10 -9.4 Z" fill="#2C3340" opacity={0.5} /></g></g><Aro x={-40} y={-10} r={150} k={pop(f, s + 12)} /></Lado>} />;
};
export const Cintura: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), a = en("barriga.") - 3, s = Math.max(a + 12, en("Un", 2) - 5), t = pop(f, a, 8), z = 3.5 + 0.55 * tr(f, 0, d), cam: Cam = { x: 0, y: 14, z }, u = muelle(f, s + 12, 8, 10);
  return <Barrido k={tr(f, s, 11)} antes={<Muro cam={cam}><Presas /><Vivo p={POSE.sube} dy={14 * t + 1.4 * Math.sin(f * 1.7)} dx={2 * Math.sin(f / 5)} g="esfuerzo" r={{ viejo: true }} baja={suelta} w={17 + 2.5 * t} />{f > a - 2 && <Flecha x={-78} y={-36 + 14 * t} k={0.62 * t} f={f} />}</Muro>} ahora={<Muro cam={cam}><Presas /><Vivo p={POSE.sube} dy={7 * u + 1.2 * Math.sin(f / 7)} dx={2 * u} g="normal" baja={suelta} w={17} /></Muro>} />;
};
export const Cuerdas: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), a = en("estira.") - 3, s = Math.max(a + 14, en("Una", 2) - 5), g = en("suave.") - 8, cam: Cam = { x: 0, y: 0, z: 1 + 0.06 * tr(f, 0, d) }, seco = muelle(f, a, 2.2, 5), e = f < g ? 0 : 1 - muelle(f, g, 11, 13);
  const sombra = <g opacity={0.35} transform="translate(34 40)"><rect x={-95} y={-60} width={190} height={1900} rx={60} fill="#3B2C38" /></g>;
  const cota = (h: number, c: string, k: number) => k <= 0 ? null : <g transform={`translate(-318 ${-60}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round"><path d={`M0 ${-h} L58 ${-h + 72} H22 V${h - 72} H58 L0 ${h} L-58 ${h - 72} H-22 V${-h + 72} H-58 Z`} fill={c} stroke={T} strokeWidth={13} /></g>;
  return <Barrido k={tr(f, s, 11)} antes={<Muro cam={cam}><DefsMat /><g transform={`translate(${90 + 15 * seco} ${-150 + 7 * seco}) rotate(${13 + 1.6 * seco})`}>{sombra}<CuerdaAntes l={1900} /></g>{cota(92, "#F0D79F", pop(f, a))}</Muro>} ahora={<Muro cam={cam}><DefsMat /><g transform={`translate(90 ${-150 + 40 * e}) rotate(13) scale(${1 - 0.06 * e} ${1 + 0.17 * e})`}>{sombra}<CuerdaAhora l={1900} /></g>{cota(92 + 250 * e, "#5AD08C", pop(f, s + 9))}</Muro>} />;
};
export const Asegura: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), a = en("hombro.") - 2, s = Math.max(a + 12, en("Un") - 5), l = en("aparato") - 1, g = en("frenar.") - 5, cam: Cam = { x: 54, y: -56, z: 1.5 + 0.1 * tr(f, 0, d) }, k = pop(f, g, 9), ti = 0.8 * pop(f, a, 7) * (1 - 0.4 * tr(f, a + 8, 10)) + 0.08 * Math.sin(f / 3);
  return <AbsoluteFill><Barrido k={tr(f, s, 11)} antes={<Muro cam={cam}><Hombro tiron={ti} g="esfuerzo" /></Muro>} ahora={<Muro cam={cam}><Suelo alza={18 * k + 6 * muelle(f, g, 8, 9)} frena={k} g={f > g ? "alivio" : "normal"} /><Lupa x={248} y={-206} rr={132} k={pop(f, l)} /><Aro x={192} y={70} r={58} k={pop(f, g + 3)} /></Muro>} /></AbsoluteFill>;
};
