// 3 · «En un desplome, tus pies cargan menos y tus manos más: lo midieron con presas con sensores. Y cuanto más lejos
//     la cadera, más tiran los brazos.» Pantalla de explicación: la vista de lado en grande; la pared pasa de vertical a
//     desplome y las barras PIES/MANOS se cruzan; después la cadera se aleja y el brazo se pone rojo.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Barras, COL, Etiqueta, Lateral, Svg, T, cl, sale, type P } from "./comun";
import { Colgado } from "./Inicio";

export const Porque: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame();
  const tD = pal("desplome,") ?? 10, tS = pal("sensores.") ?? Math.round(d * 0.45), tL = pal("pega") ?? Math.round(d * 0.6);
  const inclina = sale((f - tD) / 35);
  const aleja = sale((f - tL) / 30);
  const v = 0.3 + 0.32 * inclina - 0.22 * aleja; // el drop knee devuelve peso a los pies
  return (
    <>
      <Svg>
        <g opacity={0.35}><Colgado f={f} /></g>
        <rect x={0} y={0} width={1080} height={1920} fill="#ECE6DC" opacity={0.75} />
        <Lateral x={70} y={640} s={1.45} cerca={aleja} ang={interpolate(inclina, [0, 1], [0, 28], cl)} titulo={inclina > 0.5 ? "DESPLOME" : "PARED VERTICAL"} />
        <Barras x={680} y={1180} v={v} k={f - tD + 6} />
        {aleja > 0 && <text x={330} y={1360} textAnchor="middle" fontFamily="sans-serif" fontWeight={800} fontSize={44} fill={COL.verde} opacity={aleja}>CADERA PEGADA = PESO A LOS PIES</text>}
      </Svg>
      <Etiqueta x={540} y={470} t="PRESAS CON SENSORES" k={f - tS + 8} c={T} tam={38} />
    </>
  );
};
