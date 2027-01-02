// E156 · escenas en el acantilado: el gancho y el instante en que no pesas (a cámara lenta).
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import type { Gesto } from "../Giro/Espalda";
import { Titulo } from "../Altos/piezas";
import { entre, type Vista } from "../Sexta/comun";
import type { Pos } from "../Sexta/Muneco";
import { Cordada } from "../Palanca/Mundo";
import { arriba, dentro, E2, en, fuera, gesto, META } from "./gesto";
import { mezclaPos } from "../Palanca/fisica";
import { Acantilado, Cielo, Delante, Gaviota } from "./Mar";
import { AM, Capa, Lienzo, Meta, mix, Momento, NINA, pop, Sombra, sv, Tiza, tr } from "./piezas";
const Costa: React.FC<{ p: Pos; v: Vista; tm: number; g?: Gesto; pelo?: number; s?: number; children?: React.ReactNode; tras?: React.ReactNode; aves?: boolean }> = ({ p, v, tm, g, pelo = 0, s, children, tras, aves }) => <Lienzo s={s}><Cielo v={v} tm={tm} aves={aves} />{tras}<Capa v={v} q={1}><Acantilado k={E2} tm={tm} sombra={<Sombra q="ella" p={p} clip="cm-roca" calle={false} />} /><Cordada q="ella" p={p} g={g} cae={pelo} ropa={NINA} />{children}</Capa><Delante v={v} tm={tm} /></Lienzo>;
const V0: Vista = { x: -330, y: -360, z: 1.78 }, V1: Vista = { x: -330, y: -420, z: 1.16 };
const ida = (f: number) => fuera(E2, 0.42 + 0.2 * (1 - Math.exp(-(f + 2) / 9)));
const T0 = <Titulo y={230} tam={122} l={[{ t: "QUIERE SUBIR", k: 1 }, { t: "Y SE VA ATRÁS", k: 1, c: AM }]} />;
/** s 0: se está yendo de espaldas sobre el mar; la cámara se abre y se ve la presa que quiere. */
export const Atras: React.FC<P> = ({ pal, d }) => { const f = useCurrentFrame(), k2 = pal("Y") ?? 24, v = entre(V0, V1, sv(tr(f, 8, d * 0.85)));
  return <AbsoluteFill><Costa p={ida(f)} v={v} tm={f} g={f < k2 + 8 ? "esfuerzo" : "normal"} pelo={-34 * Math.exp(-f / 16)}><Meta p={en(E2, META, 0.02)} o={tr(f, k2 + 2, k2 + 10)} z={v.z} /></Costa>{T0}</AbsoluteFill>; };
/** El tiempo se frena: sube rápido, se para arriba y todo queda colgado. La mano cruza despacio y, al agarrar, vuelve la velocidad real. */
export const Flota: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), kn = pal("durante") ?? 20, ka = pal("Ahí") ?? 80, km = (pal("mano.") ?? 100) + 8, g = f - km;
  const sube = f < 9 ? 0.72 * sv(f / 9) : 0.72 + 0.28 * (1 - Math.exp(-(f - 9) / 26)), m = sv(tr(f, ka + 2, km)), base = m > 0 ? arriba(E2, m) : mezclaPos(dentro(E2), arriba(E2, 0), sube);
  const lento = f < 9 ? 1 : g > 0 ? 1 : 0.09, tm = 200 + (f < 9 ? f : 9 + (Math.min(f, km) - 9) * 0.09) + Math.max(0, g), flo = 11 * Math.sin(Math.PI * tr(f, 9, km)), rec = g > 0 ? 16 * Math.exp(-g / 5) * Math.sin(g / 2) : 0;
  const p: Pos = { ...base, t: base.t - 5 * Math.sin(Math.PI * m), nod: (base.nod ?? 0) - 6 * Math.sin(Math.PI * m), cad: { x: base.cad.x - flo * 0.4 + rec, y: base.cad.y - flo + rec * 0.5 }, pD: { ...base.pD, x: base.pD.x - 46 * sv(tr(f, 9, km)) + rec * 3, y: base.pD.y - 30 * sv(tr(f, 9, km)) } };
  const osc = sv(tr(f, 7, 15)) * (1 - tr(g, -1, 3)), v = g > 0 ? entre({ x: -420, y: -590, z: 1.95 }, { x: -370, y: -520, z: 1.3 }, sv(g / 10)) : entre({ x: -350, y: -430, z: 1.22 }, { x: -420, y: -590, z: 1.95 }, sv(tr(f, 6, km)));
  const mano = en(E2, 1.7, 0.08), fin = en(E2, META, 0.05);
  return <AbsoluteFill><Costa p={p} v={v} tm={tm} g={g > 0 ? "alivio" : "normal"} pelo={-46 * osc} s={g > 0 && g < 6 ? 8 : 0} aves={false} tras={<><rect width={1080} height={1920} fill="#1B2C66" opacity={0.42 * osc} /><Capa v={v} q={0.8}><Gaviota x={-560 + (tm - 200) * 5} y={-370 - (tm - 200) * 1.2} e={1.25} a={4.1 + (tm - 200) * 0.3} /><Gaviota x={-500 + (tm - 200) * 4} y={-690} e={0.6} a={1 + (tm - 200) * 0.34} /></Capa></>}>
      {/* magnesio y piedrecitas que se quedan en el aire */}
      <g opacity={osc}>{Array.from({ length: 34 }, (_, i) => { const a = random(`fa${i}`) * 6.283, r = 130 + random(`fb${i}`) * 330, t = f - 9; return <circle key={i} cx={p.cad.x - 40 + Math.cos(a) * r + Math.cos(a) * t * 0.5} cy={p.cad.y - 90 + Math.sin(a) * r * 1.1 - t * 0.55} r={3 + random(`fc${i}`) * 10} fill={i % 5 ? "#fff" : "#E6D2C4"} opacity={0.9} />; })}</g>
      <Meta p={en(E2, META, 0.02)} o={osc * tr(f, kn + 20, kn + 32)} z={v.z} />
      <Tiza x={mano.x} y={mano.y} g={f - ka} v={0.3} n={14} e={0.8} /><Tiza x={fin.x} y={fin.y} g={g} n={18} e={1.5} /></Costa>
    <AbsoluteFill style={{ background: "radial-gradient(circle at 52% 46%, transparent 34%, #0C1640 105%)", opacity: 0.75 * osc }} />
    <Momento u={f < ka ? mix(0.02, 0.46, sv(tr(f, 9, (pal("casi") ?? 50) + 4))) : mix(0.46, 0.54, tr(f, ka, km))} k={pop(f, kn) * (1 - tr(g, 14, 20))} />{void lento}</AbsoluteFill>; };
export const bucle = (w: number) => <AbsoluteFill style={{ transform: `translateY(${(1 - w) * 1920}px)` }}><Costa p={ida(0)} v={V0} tm={0} g="esfuerzo" pelo={-34} />{T0}</AbsoluteFill>;
void gesto;
