// E91 · gancho: la reunión bajo tensión en el fotograma 0, salta (dos placas y la cuerda), quedan dos agujeros. Sin cuerpo.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Roca, Reunion2, Anilla, Hilo, Chip, T, CUERDA, c01, type P } from "./comun";

export const KGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fR = pal("rompieron") ?? 12, fM = pal("Murió.") ?? pal("Murió") ?? Math.round(d * 0.4), fT = pal("todos") ?? Math.round(d * 0.8);
  const k = c01((f - fR) / 14), roto = f >= fR, mudo = f >= fM;
  const tiem = Math.sin(f * 2.2) * (roto ? 0 : 3);
  return (
    <>
      <Roca>
        <g transform={`translate(${tiem} 0) translate(540 900) scale(1.12) translate(-540 -820)`}>
          {!roto && <><Reunion2 cx={540} cy={820} sep={540} r={120} f={f} /><Hilo d="M540 940 L540 1900" w={34} /></>}
          {roto && !mudo && <>
            <g transform={`translate(${-300 * k} ${600 * k * k}) rotate(${-200 * k} 420 820)`}><Anilla x={420} y={820} r={120} chapa={false} /></g>
            <g transform={`translate(${300 * k} ${600 * k * k}) rotate(${200 * k} 660 820)`}><Anilla x={660} y={820} r={120} chapa={false} /></g>
            <Hilo d={`M540 ${940 + 500 * k} L540 1900`} w={34} color={CUERDA} />
          </>}
          {roto && <>
            <circle cx={420} cy={720} r={26} fill={T} opacity={0.8} /><circle cx={660} cy={720} r={26} fill={T} opacity={0.8} />
          </>}
        </g>
        {roto && f < fR + 5 && <rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={0.6 * (1 - (f - fR) / 5)} />}
      </Roca>
      <Chip t="KALYMNOS · 27 MAR 2026" k={f + 6} top={470} tam={52} />
      {roto && !mudo && <Chip t="LOS DOS SEGUROS, ROTOS" k={f - fR + 2} top={1640} tam={56} />}
      {mudo && f < fT - 4 && <Chip t="MURIÓ" k={f - fM + 2} top={1640} tam={80} />}
      {f >= fT - 4 && <Chip t="BAJANDO, COMO TODOS" k={f - fT + 4} top={1640} tam={58} />}
    </>
  );
};
