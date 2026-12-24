// E139 «El anillo» · fuera: el anillo a la mochila → la mano desnuda en el mismo cazo, y sigue escalando. Sin silicona: el consejo es escalar siempre sin anillo (Andrés, 24-dic).
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Bolsillo } from "./Bolsillo";
import { Mueve, Placa, Sello, sv, tr } from "./piezas";
import { DesdeElCanto } from "./planos";
export const Fuera: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, si = w("siempre", 30), sn = w("sin", 44), an = w("anillo.", 52), c = si - 1;
  if (f < c) return <Bolsillo f={f} d={c + 4} cae={8} />;
  const t = (f - c) / Math.max(1, d - c);
  return <><Mueve s={1.05 + 0.07 * sv(t)} ox={760} oy={740}><DesdeElCanto antes desnuda alegre marca={0} pat={f / 9} osc={0.35 * Math.sin(f / 9)} /></Mueve>
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><Placa x={530} y={1340} t="SIN ANILLO" w={720} k={tr(f, sn - 2, sn + 7)} tam={112} /><Sello x={905} y={1236} k={tr(f, an, an + 9)} ok r={78} /></svg></>;
};
