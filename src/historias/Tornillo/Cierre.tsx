// E141 · cierre: el que siempre dice «eso aguanta» le da palmadas a la chapa… y vuelve el fotograma 0, girando (bucle).
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { sv, Titular, tr } from "../Friend/comun";
import { cam } from "./escena3d";
import { EnPared, mezclaCam, SUBE, TEO, Toma } from "./comun";
import { Toque } from "./Gancho";
export const Cierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, si = w("siempre", 23) - 2, es = w("eso", 55) - 3;
  if (f < es) { const c = mezclaCam(cam(23, 9.4, [-1.1, -1.1, 0]), cam(24, 8.8, [-1.05, -0.95, 0]), sv(f / es)), g = Math.max(0, Math.sin((f - 4) * 0.62)) * (f > 6 ? 1 : 0); return <><Toma o={{ cam: c, roca: {}, tornillo: { tuerca: 0.05 }, chapa: { giro: -36 + 13 * g, hueco: 0.03 } }} d={-20}><EnPared c={c} asp={TEO} gatos="#D9472F" cara="chulo" mira={[-9, 3]} p={{ ...SUBE, dedo: [-0.5 - 0.22 * (1 - g), -0.42 - 0.2 * (1 - g)], ang: 56 }} /></Toma><Titular l={f < si ? ["MÁNDASELO"] : ["MÁNDASELO", "A QUIEN SIEMPRE DICE"]} tam={f < si ? 92 : 84} k={f < si ? tr(f, 0, 6) : tr(f, si, si + 5)} /></>; }
  // dos toques; en los últimos fotogramas el dedo vuelve a la chapa y empalma con el fotograma 0 (k = 3)
  const q = d - f, t = f - es + 1, seg = t >= 28, k = q <= 3 ? 3 - q : seg ? t - 27 : t;
  return <><Toque k={k} hasta={q <= 3 ? 0 : seg ? q - 3 : 28 - t} z={0.35 * (1 - sv(tr(f, es, d - 8)))} /><Titular l={["«ESO AGUANTA»"]} tam={104} k={tr(f, es, es + 5)} /></>;
};
