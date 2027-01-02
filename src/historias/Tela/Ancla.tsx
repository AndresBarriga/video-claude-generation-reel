// E155 · se pega a la chapa → saca otra exprés del arnés → la engancha al mosquetón de arriba → se sienta y la cuerda se afloja.
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { rebote, sv, tr } from "../Friend/comun";
import { cam } from "../Tornillo/escena3d";
import { Foco, mezclaCam } from "../Tornillo/comun";
import { ABAJO, ARNES, ARRIBA, Banco, CERCA, mez, OJ, type Q } from "./maniobra";
import { ARR, MEDIA, Pegada } from "./Pegada";
import { AS } from "./PonMaillon";
export const Ancla: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, pe = w("pégate", 14), ot = w("otra", 58) - 6, ar = w("arriba.", 120), mo = w("mosquetón", 104) - 5, s = sv(tr(f, pe - 4, pe + 22)), y = -8 + (ARR.y + 8) * s;
  const c = mezclaCam(mezclaCam(cam(22, 15.5, [-3.6, -2.4, 0]), MEDIA, s), cam(24, 15.2, [-3, 0.1, 0]), sv(tr(f, ot, ot + 24)));
  if (f >= mo) { const k = sv(tr(f, mo, ar - 1)), n = sv(tr(f, ar + 1, ar + 11)), a = mez([-1.35, -1.25], ARRIBA, k), b: Q = mez([-2.75, -3.0], ARNES, k), m = 0.03 * Math.exp(-Math.max(0, f - ar) / 4) * Math.sin((f - ar) * 1.3) * (f > ar ? 1 : 0);
    return <Banco s={{ e1: { a: OJ, b: [ABAJO[0] + m, ABAJO[1]] }, e2: { a: [a[0], a[1] - m], b }, soga: [ARNES, [ABAJO[0] + m, ABAJO[1]], [ABAJO[0] + m, ABAJO[1]], AS], comba: [0.06 + 0.26 * n, 0, 0] }}><Foco c={CERCA} p={[ARRIBA[0], ARRIBA[1] + 0.12, -0.21]} r={0.5} k={sv(tr(f, mo + 2, mo + 10))} f={f} /></Banco>; }
  const g = f < ot ? null : tr(f, ot, ot + 9), lleg = sv(tr(f, ar - 16, ar - 2)), sien = sv(tr(f, ar + 2, ar + 12)), baja = 0.22 * rebote(sien), h: Q = [ARNES[0] + (ARR.x + 1.09 - ARNES[0]), y + 1.55 - baja];
  const punta: Q = mez([h[0] + 0.5, h[1] + 2.5], ARRIBA, lleg);
  return <Pegada c={c} y={y - baja} cara={f < ar ? "duda" : "chulo"} mira={f > ot && f < ar - 14 ? [h[0], h[1]] : [-0.3, -0.8]} coge={g === null ? [-0.34, -1.55] : [punta[0] - 0.05, punta[1] - 0.55]} cogeB={g === null ? undefined : [-0.9, -3.4]} e2={g === null ? null : [punta, h]} por={[ABAJO]} comba={[0.9 * s * (0.35 + 0.65 * sien)]} pies={[-9.9 + 4.3 * sv(tr(f, pe - 4, pe + 12)), -12.3 + 4.1 * sv(tr(f, pe + 8, pe + 22))]}>
    <Foco c={c} p={[ARRIBA[0], ARRIBA[1] + 0.1, -0.21]} r={0.75} k={sv(tr(f, ar - 2, ar + 6))} f={f} /></Pegada>;
};
