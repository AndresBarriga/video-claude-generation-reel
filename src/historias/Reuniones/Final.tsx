// E93 · CTA: tarjeta animada y palabra clave.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Roca, Anilla, Cuerno, Chip, Pill, T, VERDE, F, pop, type P } from "./comun";

export const RCta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("tarjeta") ?? Math.round(d * 0.4), fK = pal("REUNION") ?? Math.round(d * 0.7);
  const s = pop(f - fT + 6);
  return (
    <>
      <Roca tono="#E8F2FC">
        {f < fT && <g><text x={300} y={1000} fontFamily={F} fontWeight={900} fontSize={80} fill={T} textAnchor="middle">ABIERTA</text><text x={780} y={1000} fontFamily={F} fontWeight={900} fontSize={80} fill={T} textAnchor="middle">CERRADA</text></g>}
        {f >= fT - 6 && <g transform={`translate(540 1020) scale(${s})`}>
          <rect x={-300} y={-380} width={600} height={760} rx={44} fill="#fff" stroke={T} strokeWidth={10} />
          <text y={-250} fontFamily={F} fontWeight={900} fontSize={54} fill={T} textAnchor="middle">¿QUÉ REUNIÓN</text>
          <text y={-190} fontFamily={F} fontWeight={900} fontSize={54} fill={T} textAnchor="middle">TENGO ARRIBA?</text>
          <g transform="translate(-130 -60) scale(0.45)"><Anilla x={0} y={0} r={120} chapa={false} /></g>
          <g transform="translate(110 -90) scale(0.26)"><Cuerno x={0} y={0} /></g>
          {[0, 1, 2].map((i) => <g key={i}><circle cx={-220} cy={150 + i * 70} r={18} fill={VERDE} /><rect x={-180} y={140 + i * 70} width={380 - i * 70} height={20} rx={10} fill="#C9D1D8" /></g>)}
        </g>}
      </Roca>
      <Chip t="¿ABIERTA O CERRADA?" k={f + 6} top={470} tam={56} />
      {f >= fK - 4 && <Pill t="COMENTA “REUNION”" top={1620} k={f - fK + 4} ok tam={62} />}
    </>
  );
};
