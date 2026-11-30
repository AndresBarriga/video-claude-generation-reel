// E85 · escena 4 (rehook «pasa todo el rato»): fichas de informes de accidentes que caen una tras otra (casos reales del AAC,
// solo lugar y altura), luego el anillo «MÁS DE LA MITAD» de los accidentes al descolgar y el extremo pasando por el aparato.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Lupa } from "../../piezas/kit";
import { Svg, COL, F, pop, ROJO, NAR, T, GrigriCabo, type P } from "./comun";

const ci = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const FICHAS: [string, string, string][] = [["COLORADO", "7,5 m", "cuerda recortada"], ["CALIFORNIA", "12 m", "dos tobillos rotos"], ["IDAHO", "10 m", "vía de 33 m"], ["YOSEMITE", "7,5 m", "cuerda recortada"]];

export const DDato: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("mitad") ?? Math.round(d * 0.45), fE = pal("extremo") ?? Math.round(d * 0.8);
  const anillo = interpolate(f, [fM - 4, fM + 14], [0, 0.56], ci), fuera = interpolate(f, [fM - 10, fM - 2], [0, 1], ci);
  const R = 230, L = 2 * Math.PI * R;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #DCE7F2 80%)" }} />
      <Svg>
        {FICHAS.map(([lugar, m, nota], i) => {
          const k = f - i * 7, y = interpolate(k, [0, 9], [-500, 560 + i * 245], ci), rot = (i % 2 ? 1 : -1) * 3;
          return k < 0 ? null : (
            <g key={lugar} transform={`translate(${540 + (i % 2 ? 50 : -50)} ${y - 900 * fuera}) rotate(${rot})`} opacity={1 - fuera}>
              <rect x={-310} y={-110} width={620} height={230} rx={18} fill={COL.crema} stroke={T} strokeWidth={8} />
              <rect x={-310} y={-110} width={620} height={52} rx={18} fill={T} />
              <text x={-284} y={-73} fontFamily={F} fontWeight={800} fontSize={28} fill="#fff">ACCIDENTE AL DESCOLGAR · INFORME</text>
              <text x={-284} y={20} fontFamily={F} fontWeight={900} fontSize={62} fill={T}>{lugar}</text>
              <text x={284} y={20} textAnchor="end" fontFamily={F} fontWeight={900} fontSize={66} fill={ROJO}>{m}</text>
              <text x={-284} y={88} fontFamily="Figtree" fontWeight={700} fontSize={40} fill="#5A6478">{nota}</text>
            </g>
          );
        })}
        {fuera > 0 && <g transform={`translate(540 880) scale(${pop((f - fM + 10) * 1.2)})`}>
          <circle r={R} fill="none" stroke="#fff" strokeWidth={86} /><circle r={R} fill="none" stroke={T} strokeWidth={6} opacity={0.2} />
          <circle r={R} fill="none" stroke={ROJO} strokeWidth={86} strokeDasharray={`${anillo * L} ${L}`} transform="rotate(-90)" />
          <text y={-10} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={84} fill={T}>MÁS DE</text>
          <text y={80} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={84} fill={T}>LA MITAD</text>
          <text y={R + 110} textAnchor="middle" fontFamily="Figtree" fontWeight={700} fontSize={40} fill="#5A6478">de los accidentes al descolgar</text>
          <text y={R + 160} textAnchor="middle" fontFamily="Figtree" fontWeight={700} fontSize={34} fill="#5A6478">informes del Club Alpino Americano</text>
        </g>}
        {void NAR}
      </Svg>
      <Lupa x={860} y={1430} r={140} fondo="#F6D9D2" k={(f - fE + 4) / 6}>
        <g transform="scale(0.4) translate(0 40)"><GrigriCabo cabo={Math.max(-40, 160 - (f - fE) * 14)} corre={f * 30} /></g>
      </Lupa>
    </>
  );
};
