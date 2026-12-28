// E144 · 3) El momento cero: sube, frena, se para en la presa; todo se congela y la cámara lo rodea. Luego, solo cae.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Esc, Quien3 } from "./Cero";
import { Cam, Cero, Contador, Marcas, Motas, Raya, golpe, mix, pop, sv, tr, AM, RO } from "./piezas";
import { AGACHA, DESPEGA, G, kmh, sube } from "./salto";
import { META } from "./sala";
const X = 540;
export const AZ = 77;
/** Cámara compartida por él y por ella para poder compararlos: de espaldas → de perfil. */
export const camGiro = (k: number) => ({ x: mix(X, 462, k), y: mix(786, 752, k), z: mix(1.24, 1.44, k) });
export const EscCero: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f0 = 11, fz = (pal("presa.") ?? 62) + 5, fg = fz + 7, fs = (pal("solo") ?? 150) - 2, fr = (pal("partir") ?? 120) - 3;
  const u = (fz - f) / (fz - f0), dyS = f < f0 ? mix(AGACHA, DESPEGA, (tr(f, 1, f0)) ** 1.7) : f < fz ? DESPEGA * u * u : 0;
  // al soltar el tiempo, cae a cámara lenta (×0,2)
  const tau = Math.max(0, f - fs) * 0.2, dy = f < fz ? dyS : G * tau * tau * (tau > 0 ? 1 : 0), v = f < f0 ? kmh(DESPEGA) * tr(f, 4, f0) : f < fz ? kmh(DESPEGA) * u : tau * (9.8 / 30) * 3.6;
  const giro = sv(tr(f, fg, fg + 46)), az = AZ * giro + 2.5 * tr(f, fg + 46, fs + 20), ncg = sv(tr(f, fz, fz + 7)) * (1 - 0.65 * sv(tr(f, fs, fs + 6))), C = camGiro(giro), e = golpe(f - fz, 9), zo = 0.05 * sv(tr(f, fz, fz + 5)) * (1 - giro);
  const enc = f >= fz && f < fs, tm = f < fz ? 0.5 : 5 + 0.6 * tr(f, fz, fz + 5) + tau * 1.4;
  return <AbsoluteFill><Cam x={C.x} y={C.y + 60 * (1 - sv(tr(f, 6, 30)))} z={C.z + zo - 0.14 * (1 - sv(tr(f, 6, 30)))} sy={e}><Esc az={az} noche={0.5 * ncg}>
    <Marcas x={X} dy={dy} o={(1 - tr(f, fg, fg + 9)) * (f < fz ? 1 : 0.8)} />
    <Quien3 q="el" az={az} p={sube(X, dy, { en: f >= fz, tiembla: enc ? 0 : 0 })} g={f >= fs + 2 ? "miedo" : f < fz ? "esfuerzo" : "normal"} />
    {f >= fz - 1 && <Motas x={X} az={az} x0={X} t={tm} n={84} />}
    <Raya x0={mix(X - 330, 150, giro)} x1={mix(X + 330, 562, giro)} y={META - 14} c={AM} k={tr(f, fr, fr + 10)} /><Cero x={mix(X - 330, 236, giro)} y={META - 14} c={AM} k={pop(f, fr + 2, 8)} /></Esc></Cam>
    <Contador v={f < fz ? Math.max(1, v) : v} c={f < fz ? "#fff" : enc ? AM : RO} k={pop(f, 8, 6)} s={f < fz ? 1 : 1 + 0.42 * Math.exp(-(f - fz) / 5) + 0.16 * (enc ? 1 : 0)} />
    {f >= fz && f < fz + 3 && <AbsoluteFill style={{ background: "#fff", opacity: 0.55 * (1 - (f - fz) / 3) }} />}{void d}</AbsoluteFill>;
};
