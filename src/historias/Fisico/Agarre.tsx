// E108 · «Y el agarre no es solo para escalar»: corte a la pared del rocódromo. El atleta agarrado a una presa,
// la cámara entra a la mano y aparece la diana roja con «AGARRE».
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { POSE, conMano, conManoB } from "../../piezas/kit";
import { Svg, Chip, Atleta, cl, sale, COL, S, type P } from "./comun";

const PX = 790, COLORES = ["#E5484D", "#2FB36B", "#F2C230", "#3D7BE0", "#8E7CC3"];
const Muro: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#EEF1F5" />
    <rect x={PX} y={0} width={400} height={1920} fill="#D8C3A0" />
    <rect x={PX} y={0} width={14} height={1920} fill="#B89F78" />
    {Array.from({ length: 40 }, (_, i) => <circle key={"t" + i} cx={PX + 40 + (i % 5) * 60} cy={40 + Math.floor(i / 5) * 240} r={5} fill="#9E8661" />)}
    {[200, 420, 980, 1180, 1420, 1650].map((y, i) => <ellipse key={y} cx={PX + 10} cy={y} rx={22} ry={16} fill={COLORES[i % 5]} stroke={COL.tinta} strokeWidth={4} />)}
  </g>
);

export const Agarre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  const p = { x: PX - 250, y: 1080 + 6 * Math.sin(f * 0.15) };
  const hA = { x: PX + 4, y: 640 }, hB = { x: PX + 2, y: 760 };
  const a = conManoB(conMano({ ...POSE.agarre, cabeza: -26 }, (hA.x - p.x) / S, (hA.y - p.y) / S, true), (hB.x - p.x) / S, (hB.y - p.y) / S, true);
  const z = interpolate(f, [0, d], [1, 1.28], cl), k = f - 4;
  return (
    <>
      <Svg>
        <g transform={`translate(${hA.x} ${hA.y}) scale(${z}) translate(${-hA.x} ${-hA.y})`}>
          <Muro />
          <ellipse cx={hA.x + 6} cy={hA.y + 4} rx={26} ry={18} fill="#E5484D" stroke={COL.tinta} strokeWidth={4} />
          <ellipse cx={hB.x + 6} cy={hB.y + 4} rx={24} ry={16} fill="#3D7BE0" stroke={COL.tinta} strokeWidth={4} />
          <Atleta detras p={p} a={a} cara="esfuerzo" />
          {k > 0 && <g opacity={Math.min(1, k / 5)}>
            <circle cx={hA.x - 6} cy={hA.y} r={70 * sale(k / 8)} fill="none" stroke={COL.rojo} strokeWidth={10} />
            <circle cx={hA.x - 6} cy={hA.y} r={14} fill={COL.rojo} />
            <path d={`M${hA.x - 76} ${hA.y} L${hA.x - 240} ${hA.y - 90}`} stroke={COL.rojo} strokeWidth={8} strokeLinecap="round" opacity={sale(k / 10)} />
          </g>}
        </g>
      </Svg>
      <Chip texto="AGARRE" k={k} color={COL.rojo} />
    </>
  );
};
