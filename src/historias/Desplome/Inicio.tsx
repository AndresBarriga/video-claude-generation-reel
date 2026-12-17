// 1 · «A Fermín le revientan los brazos en el desplome. Y no es fuerza: es la cadera.» F0: colgado, brazos rojos,
//     la mano tiembla a un palmo de la presa amarilla; recuadro DE LADO con la cadera lejos (línea roja).
// 2 · «Con un giro de rodilla, llega. Y al final, el ejercicio…» Flecha y «?» sobre la rodilla derecha; chip de la promesa.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Fermin } from "../../piezas/Fermin";
import { Cam, COL, Etiqueta, Lateral, Objetivo, Pared, PRESAS, Svg, Titular, cl, cuerpo, pop, sale, type P } from "./comun";

/** El fotograma 0 (lo reusa el cierre para enlazar el bucle). */
export const Colgado: React.FC<{ f: number; z?: number; cara?: "esfuerzo" | "miedo" | "normal" }> = ({ f, z = 1.06, cara = "esfuerzo" }) => {
  const c = cuerpo(0, 0, Math.sin(f * 1.7) * 7);
  return (
    <Cam z={z} cx={c.h.x - 40} cy={1060}>
      <Pared presas={PRESAS} />
      <Objetivo f={f} />
      <Fermin x={c.h.x} y={c.h.y + Math.sin(f / 4) * 3} s={1.15} pose={c.pose} cara={cara} mira={0} tinteBrazos={COL.rojo} cuerdaX={c.h.x + 10} sombra />
    </Cam>
  );
};

export const Abre: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), tC = pal("cadera.") ?? 70;
  return (
    <>
      <Svg>
        <Colgado f={f} z={interpolate(f, [0, 90], [1.12, 1.04], cl)} />
        <Lateral x={50} y={1120} s={0.95} cerca={0} k={f + 12} />
      </Svg>
      <Titular l1="NO ES FUERZA:" l2="ES LA CADERA" k2={f - tC + 2} top={430} oculta2 />
    </>
  );
};

export const Promesa: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), tR = pal("rodilla,") ?? 20, tF = pal("final,") ?? 50;
  const c = cuerpo(0, 0, Math.sin(f * 1.7) * 5);
  const rod = { x: c.h.x + 150, y: c.h.y + 130 }, e = pop(f - tR + 4);
  return (
    <>
      <Svg>
        <Cam z={1.04 + 0.08 * sale((f - tR) / 30)} cx={rod.x - 80} cy={1150}>
          <Pared presas={PRESAS} />
          <Objetivo f={f} />
          <Fermin x={c.h.x} y={c.h.y} s={1.15} pose={c.pose} cara="esfuerzo" mira={1} tinteBrazos={COL.rojo} cuerdaX={c.h.x + 10} sombra />
          {e > 0 && <g transform={`translate(${rod.x + 120} ${rod.y - 40}) scale(${e})`}>
            <circle r={58} fill={COL.amarillo} stroke="#141B26" strokeWidth={7} />
            <text y={26} textAnchor="middle" fontSize={78} fontWeight={900} fill="#141B26">?</text>
            <path d="M-50 40 Q-90 90 -110 120" stroke="#141B26" strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>}
        </Cam>
        <Lateral x={50} y={1120} s={0.95} cerca={0} />
      </Svg>
      <Etiqueta x={540} y={470} t="AL FINAL: EL EJERCICIO" k={f - tF + 2} c={COL.rojo} tam={40} />
    </>
  );
};
