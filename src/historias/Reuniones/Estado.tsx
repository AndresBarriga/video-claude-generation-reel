// E93 · rehook: el estado. Anilla oxidada con surco afilado, cuchillo (surco = filo) y la cuerda cortada.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Roca, Anilla, Hilo, Cuchillo, Chip, Pill, Cam, sacude, T, ROJO, pop, mezcla, type P } from "./comun";

const FIBRAS = [[-12, 0], [-4, -9], [6, -4], [13, 7], [0, 12], [-9, 10]];
export const REstado: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fS = pal("surco") ?? Math.round(d * 0.28), fF = pal("filo") ?? Math.round(d * 0.4), fD = pal("dañar") ?? Math.round(d * 0.5), fC = pal("cortar") ?? Math.round(d * 0.62), fB = pal("Baja") ?? Math.round(d * 0.8);
  const mal = mezcla(f, 0, 10), RY = 860, gy = RY + 198, cut = f >= fC, sa = mezcla(f, fD, fC), sk = sacude(f, fC, 10, 16);
  const ix = (cut ? 0 : Math.sin(f * 0.9) * 26 * sa);
  const entera = `M300 ${gy - 150} Q ${420 + ix} ${gy - 20} ${540 + ix} ${gy - 18} Q ${660 + ix} ${gy - 20} 780 ${gy - 150}`;
  return (
    <>
      <Roca>
        <Cam z={1 + 0.06 * (f / d)} cx={540} cy={900} dx={sk.dx} dy={sk.dy}>
          <g transform="translate(540 860) scale(2)"><Anilla x={0} y={0} r={120} mal={mal} chapa={false} /></g>
          {f >= fS && <circle cx={540} cy={gy + 6} r={90} fill="none" stroke={ROJO} strokeWidth={10} strokeDasharray="18 12" />}
        </Cam>
        {f >= fS && <g transform={`translate(0 ${80 * (1 - pop(f - fS + 6))})`}>
          <path d={`M540 ${gy + 96} L540 1180`} stroke={ROJO} strokeWidth={8} strokeDasharray="14 10" />
          <clipPath id="lupa"><circle cx={540} cy={1410} r={230} /></clipPath>
          <circle cx={540} cy={1410} r={230} fill="#F3EFD9" />
          <g clipPath="url(#lupa)"><g transform={`translate(540 1410) scale(2.6) translate(-540 ${-gy + 14})`}>
            <g transform="translate(540 860) scale(2)"><Anilla x={0} y={0} r={120} mal={1} chapa={false} /></g>
            {f >= fF && f < fD && <g transform={`translate(0 ${-120 * (1 - pop(f - fF + 6))})`}><Cuchillo x={540} y={gy + 6} s={1} /></g>}
            {f >= fD && !cut && <Hilo d={entera} w={26} />}
            {cut && <g>
              <Hilo d={`M300 ${gy - 150} Q 420 ${gy - 20} 500 ${gy - 14}`} w={26} />
              <Hilo d={`M780 ${gy - 150} Q 660 ${gy - 20} 586 ${gy - 14}`} w={26} />
              {FIBRAS.map(([dx, dy], i) => <path key={i} d={`M${500 + dx + (i < 3 ? 0 : 86)} ${gy - 14 + dy} l${(i < 3 ? 1 : -1) * 22} ${dy * 1.5}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />)}
            </g>}
          </g></g>
          <circle cx={540} cy={1410} r={230} fill="none" stroke={T} strokeWidth={14} />
        </g>}
        {cut && f < fC + 6 && <rect x={0} y={0} width={1080} height={1920} fill={ROJO} opacity={0.35 * (1 - (f - fC) / 6)} />}
      </Roca>
      <Chip t={f >= fF ? "SURCO = FILO" : "MIRA EL ESTADO"} k={f + 6} top={470} tam={58} />
      {cut && f < fB && <Pill t="PUEDE CORTAR TU CUERDA" top={1650} k={f - fC} tam={52} />}
      {f >= fB && <Pill t="BAJA POR TU MATERIAL Y AVISA" top={1650} k={f - fB} ok tam={46} />}
    </>
  );
};
