// E108 · «Por cada 5 kilos menos de fuerza al apretar, el riesgo subía un 16 %»: el atleta con el dinamómetro;
// la aguja cae y sale «−5 KG»; luego la barra de RIESGO sube hasta «+16 %».
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Atleta, enPie, cl, sale, pop, F, COL, DE_PIE, type P } from "./comun";
import { Dinamo } from "./Estudio";

export const Riesgo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f5 = pal("5") ?? 15, f16 = pal("16") ?? d - 25;
  const v = interpolate(f, [f5, f5 + 10], [0.62, 0.42], cl), r = interpolate(f, [f16 - 14, f16 + 4], [0.15, 0.7], cl);
  const p = enPie(300);
  return (
    <>
      <Svg>
        <Sala barra={false} />
        <Atleta p={p} a={{ ...DE_PIE, brazoA: [80, 92] }} cara={f >= f16 ? "miedo" : "esfuerzo"} />
        <Dinamo x={640} y={1010} r={140} v={v} k={f + 1} />
        <g transform={`translate(900 ${1020})`}>
          <rect x={-50} y={0} width={100} height={420} rx={24} fill="#fff" stroke={COL.tinta} strokeWidth={6} />
          <rect x={-38} y={408 - 396 * r} width={76} height={396 * r} rx={16} fill={COL.rojo} />
          <text y={480} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={44} fill={COL.tinta}>RIESGO</text>
        </g>
      </Svg>
      {f >= f5 && <div style={{ position: "absolute", left: 520, top: 610, transform: `scale(${pop(f - f5 + 1)}) rotate(-6deg)`, fontFamily: F, fontWeight: 800, fontSize: 110, color: COL.rojo, WebkitTextStroke: "5px #14213A" }}>−5 KG</div>}
      {f >= f16 && <div style={{ position: "absolute", left: 560, top: 1290, transform: `scale(${pop(f - f16 + 1) * (1 + 0.3 * Math.max(0, 1 - (f - f16) / 6))})`, fontFamily: F, fontWeight: 800, fontSize: 120, color: COL.rojo, WebkitTextStroke: "5px #14213A", opacity: sale((f - f16 + 2) / 4) }}>+16 %</div>}
    </>
  );
};
