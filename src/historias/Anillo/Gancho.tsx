// E139 «El anillo» · gancho: cinco planos en cinco segundos
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { L, Mueve, rebote, ROJO, sac, sv, Tit, tr } from "./piezas";
import { DeCerca, DeFrente, DeLado, DesdeElCanto, Lienzo } from "./planos";
import { Perfil } from "./Perfil";
export const Gancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, el = w("el", 36) - 2, ca = w("caer.", 62) - 5, te = w("quedas", 82) - 10, o = w("o", 114) - 2, de = w("dedo?", 140);
  if (f < el) { const e = Math.exp(-f / 13), osc = Math.cos(f / 4.2) * e; return <><Mueve x={sac(f, 0, 16)} y={14 * e * Math.cos(f / 2)} s={1.035 + 0.12 * sv(f / el)} ox={760} oy={740}><DesdeElCanto osc={osc} pat={f / 3.2} tira={0.6 + 0.3 * osc} marca={f < 16 ? 1 - 0.55 * tr(f, 6, 16) : 0.45 + 0.25 * Math.sin(f / 3)} /></Mueve><Tit l={["SE TE ENGANCHA", "EL ANILLO"]} /></>; }
  if (f < ca) { const t = f - el; return <><Mueve s={1.02 + 0.06 * (t / (ca - el))} ox={820} oy={560}><DeLado ang={Math.cos(t / 5.5) * (1 - t / 60)} salto={0.05 * Math.abs(Math.sin(t / 4))} /></Mueve><Tit l={["SE TE ENGANCHA", "EL ANILLO"]} /></>; }
  if (f < te) { const t = tr(f, ca, te - 4); return <><Mueve x={sac(f, ca + 3, 14)} s={1.04 + 0.1 * sv(t)} ox={540} oy={860}><Lienzo><Perfil espejo tira={0.2 + 0.8 * sv(t)} marca={tr(f, ca + 2, ca + 7)} flecha={0.9 + 0.14 * Math.sin(f / 2)} /></Lienzo></Mueve><Tit l={["SE TE ENGANCHA", "EL ANILLO"]} /></>; }
  if (f < o) { const t = f - te, mi = tr(f, te + 12, te + 18) * (1 - tr(f, o - 14, o - 9)); return <><Mueve s={1 + 0.05 * (t / (o - te))} oy={700}><DeFrente osc={Math.sin(t / 7) * 0.9} ojos={[L(-0.7, 0.35, mi), L(0.9, -0.3, mi)]} /></Mueve><Tit l={["¿TE QUEDAS", "COLGADO…"]} k={tr(f, te, te + 6)} /></>; }
  const t = f - o; return <><Mueve s={1 + 0.07 * (t / Math.max(1, d - o))} ox={420} oy={1000}><DeCerca sube={rebote(tr(f, o, o + 9))} abre={10 + 3 * Math.sin(t / 3)} foco={tr(f, de - 3, de + 3)} ojos={[-0.6 + 0.2 * Math.sin(t / 5), -0.4]} /></Mueve><Tit l={["…O PIERDES", "EL DEDO?"]} col={ROJO} k={tr(f, o, o + 6)} /></>;
};
