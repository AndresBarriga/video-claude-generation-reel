// E149 · primera caída (arriba cae, abajo la leva muerde) y la segunda, que no para.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CH, FALLA, NUDO, X0, Y, chapando, cuelga, mezclaPos, vuela } from "../Sexta/poses";
import { AM, Aparato, Cartel, CERCA, Estela, LEJOS, MACRO, MEDIO, Partido, type P, Rayos, Rebobina, VE, bote, cam, en, golpeA, mix, pop, px, sv, tr } from "./comun";
import { EJE, F_LEVA, ZAPA, mundo } from "./grigri3d";
import { APRIETA, Escena } from "./mundo";
import { Muneco } from "../Sexta/Muneco";
/** El nudo cae desde que se va el pie hasta que la cuerda se tensa (5,25 m): 23 fotogramas de caída libre. */
export const TENSA = CH[4] - 2.45, CAIDA = 23, libre = (g: number) => Math.max(TENSA, NUDO - 4.9 * (Math.max(0, g) / 30) ** 2), PARA = 4.5;
export const Muerde: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), ft = (pal("tirón") ?? 36) + 1, f0 = ft - CAIDA, fg = pal("gira") ?? 66, fa = (pal("aplasta") ?? 116) + 3, fe = pal("esta") ?? 146, fq = pal("Quieto") ?? 170;
  // tras el tirón, a cámara lenta: la cuerda estira mientras la leva gira
  const m = f < ft ? libre(f - f0) : mix(TENSA, PARA, 1 - (1 - tr(f, ft, fa)) ** 2.2) + 0.2 * bote(f, fa + 2, 0.2, 0.07) * tr(f, fa, fa + 6), cae = sv(tr(f, Math.max(1, f0 - 6), f0 + 3)), q = sv(tr(f, fa - 4, fa + 26));
  const p0 = mezclaPos(chapando(0.95), FALLA, sv(tr(f, Math.max(0, f0 - 10), f0 - 1))), p1 = mezclaPos(p0, vuela(m, f < ft ? f : ft + (f - ft) * 0.22), cae), p = q > 0 ? mezclaPos(p1, cuelga(m), q) : p1, lz = f > Math.max(1, f0 - 8) && f < f0 + 12, vm = mix(7.95, m - 0.05, sv(tr(f, f0 - 2, f0 + 8)));
  const giro = 0.14 * sv(tr(f, ft, ft + 7)) + 0.42 * tr(f, ft + 12, fa - 3) + 0.44 * tr(f, fa - 3, fa), ap = 5.5 * bote(f, ft, 0.5, 0.12) + 1.2 * bote(f, fa, 0.9, 0.2), c = cam(MEDIO, CERCA, 0.34 * sv(tr(f, ft + 6, fg + 14)) + 0.2 * sv(tr(f, fa - 3, fa + 5))), pt = px(mundo(ap)(0.6, 0.23, 0.1), c), s = 26 * golpeA(f, ft, 11) + 16 * golpeA(f, fa, 9);
  const fk = f < fe - 8 ? sv(tr(f, fg - 14, fg - 4)) * (1 - tr(f, fa + 5, fa + 11)) : sv(tr(f, fe - 7, fe + 1)) * (1 - tr(f, fq - 8, fq - 1));
  return <AbsoluteFill><Partido k={1} arriba={<Escena v={en(440, vm, 0.6)} f={f} s={9 * golpeA(f, ft, 8)} p={p} g={q > 0.6 ? "alivio" : f > f0 - 8 ? "miedo" : "esfuerzo"} mano={f <= Math.max(1, f0 - 8)} lazo={lz ? [mix(X0 - 88, X0 - 60, tr(f, f0, f0 + 12)), Y(NUDO) - 214 + 14 * Math.max(0, f - f0 + 6)] : undefined} c={0.4 * (1 - tr(f, ft - 8, ft))} w={11} detras={<Estela x={X0 - 290} y={Y(m)} v={f > f0 + 5 && f < ft + 4 ? 1 : 0} z={0.6} />} />}>
    <Aparato a={{ cam: c, giro, ap, freno: 1, yF: -1 + 0.07 * bote(f, ft), fase: 3.2 + 0.32 * sv(tr(f, ft, ft + 6)) + 0.3 * tr(f, ft + 6, fa), tiembla: 0.12 * Math.sin(f * 2.4) * Math.exp(-Math.max(0, f - ft) / 9) * (f >= ft ? 1 : 0), foco: f < fe - 8 ? F_LEVA : ZAPA, fk }} dy={300 + 40 * sv(tr(f, ft + 6, fg + 14))} f={f} s={s}>
      <Rayos x={pt.x} y={pt.y} g={f - fa} c={AM} r={96} /></Aparato></Partido>
    <Cartel t="QUIETO" k={pop(f, fq - 2, 8)} c={VE} icono="si" /></AbsoluteFill>;
};
/** Rebobina · la misma caída · el mismo grigri · pasa de largo por donde antes paró. */
export const Otra: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fl = (pal("La") ?? 20) - 1, fe = (pal("el") ?? 52) - 2, fy = (pal("Y") ?? 86) - 2, fn = pal("no") ?? 102, m0 = PARA + 0.2;
  if (f >= fe && f < fy) { const c = cam({ pos: [2.2, 1.35, 6], mira: [0.42, 0.42, 0] }, { pos: [1.9, 1.2, 5.2], mira: [0.42, 0.42, 0] }, tr(f, fe, fy)); return <AbsoluteFill><Aparato a={{ cam: c, velo: 1, ap: 4 + 0.8 * Math.sin(f / 3), tiembla: 0.02 * Math.sin(f * 2) }} f={f} /></AbsoluteFill>; }
  const reb = f < fl, g = f - fl - 3, larga = f >= fy, m = reb ? mix(m0, NUDO, sv(tr(f, 1, fl - 1))) : !larga ? Math.min(NUDO, libre(g)) - 0.35 * tr(f, fl + 3 + CAIDA, fe) : mix(TENSA + 0.5, 1.75, tr(f, fy, d) ** 1.25), z = larga ? 0.52 : 0.78, v = en(larga ? 330 : 400, larga ? mix(4.3, 3.15, sv(tr(f, fy, d))) : m + 0.1, z), p = reb ? mezclaPos(cuelga(m), vuela(m, f), sv(tr(f, 0, 6))) : g < 2 && !larga ? mezclaPos(FALLA, vuela(m, f), sv(tr(f, fl, fl + 5))) : vuela(m, f);
  return <AbsoluteFill><Escena v={v} f={f} s={larga ? 0 : 12 * golpeA(f, fl + 3 + CAIDA, 7)} p={p} g="miedo" ge="miedo" e={larga ? APRIETA : undefined} c={m <= TENSA || larga ? 0 : 0.4} w={larga ? 12 : 10}
    detras={<>{larga && <g opacity={0.42 * (1 - tr(f, fn + 6, d)) + 0.12}><Muneco q="el" p={cuelga(m0)} g="alivio" /></g>}{!reb && <Estela x={X0 - 290} y={Y(m)} v={larga || g > 4 ? 1 : 0} z={z} />}</>} />
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><Rebobina f={f} n={fl} y={1080} /></svg></AbsoluteFill>;
};
void LEJOS; void MACRO; void EJE;
