// E93 · reunión cerrada (dos anillas con cadena): primero te anclas (línea de vida con mosquetón de seguridad), luego la cuerda entra por la anilla y sale por el otro lado.
import React from "react";
import { useCurrentFrame } from "remotion";
import { MosquetonGrande } from "../../piezas/kit";
import { Roca, Reunion2, Hilo, Cinta, Paso, Pill, Tick, T, mezcla, pop, type P } from "./comun";

export const RCerrada: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("anclas") ?? Math.round(d * 0.35), fL = pal("luego") ?? Math.round(d * 0.55), fN = pal("Nunca") ?? Math.round(d * 0.82);
  const anc = mezcla(f, fA, fA + 16), rop = mezcla(f, fL, fL + 30);
  const cx = 820, cy = 700, ent = `M600 1750 Q700 1250 780 820 L${cx} ${cy + 8}`, sal = `M${cx} ${cy + 8} Q ${cx + 90} ${cy - 30} 1005 ${cy + 120} L1005 1750`;
  return (
    <>
      <Roca>
        <Hilo d={sal} p={mezcla(f, fL + 22, fL + 40)} />
        <Reunion2 cx={540} cy={cy} sep={560} r={130} f={f} />
        {anc > 0 && <g>
          <Cinta x1={460} y1={1560 - 580 * anc + 0} x2={460} y2={1560} />
          <Cinta x1={290} y1={1010} x2={460 - 170 * (1 - anc)} y2={1560 - 400 * (1 - anc)} />
          <MosquetonGrande x={262} y={985} s={0.5} rosca={1} rot={0} />
          <g transform="translate(460 1620)"><circle r={56} fill="#fff" stroke={T} strokeWidth={8} /><text y={16} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={900} fontSize={44} fill={T}>TÚ</text></g>
        </g>}
        <Hilo d={ent} p={rop} />
        {f >= fN && <Tick x={540} y={1000} ok k={f - fN + 4} s={1.3} />}
      </Roca>
      <Paso n={2} t="CERRADA · ANILLAS" k={f + 6} top={470} />
      <Pill t={f >= fN ? "SIEMPRE UNIDO" : f >= fL ? "2 · PASAS LA CUERDA" : f >= fA ? "1 · PRIMERO TE ANCLAS" : "ANILLAS O CADENA"} top={1650} k={f} ok={f >= fA} neutro={f < fA} tam={50} />
    </>
  );
};
