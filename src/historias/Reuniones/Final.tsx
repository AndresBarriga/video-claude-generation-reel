// E93 · estado (rehook), top-rope, regla y CTA de la tarjeta.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Roca, Anilla, Cuerno, Hilo, Tick, Paso, Chip, Pill, T, ROJO, VERDE, ACERO, F, COL, pop, mezcla, type P } from "./comun";

export const REstado: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fS = pal("surco,") ?? Math.round(d * 0.3), fC = pal("cortar") ?? Math.round(d * 0.55), fB = pal("Baja") ?? Math.round(d * 0.75);
  const cut = mezcla(f, fS, fC);
  return (
    <>
      <Roca>
        <Anilla x={540} y={800} r={230} surco={mezcla(f, 4, fS)} />
        <g transform={`translate(540 ${1030 - 20 * cut})`}><circle r={150 + 0 * cut} fill="none" stroke={ROJO} strokeWidth={14} strokeDasharray="22 14" opacity={mezcla(f, fS - 6, fS)} /></g>
        <Hilo d={`M300 1100 Q540 ${1100 + 40 * (1 - cut)} 780 1100`} w={44 - 24 * cut} />
        {cut > 0.95 && <Tick x={540} y={1360} ok={false} k={f - fC + 4} />}
      </Roca>
      <Chip t="SURCO = FILO" k={f - fS + 6} top={470} tam={58} />
      {f >= fB && <Pill t="BAJA POR TU MATERIAL Y AVISA" top={1650} k={f - fB} ok tam={46} />}
    </>
  );
};

export const RTop: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cintas,") ?? Math.round(d * 0.35), fU = pal("último") ?? Math.round(d * 0.7);
  const n = f < fC ? 0 : Math.min(3, 1 + Math.floor((f - fC) / 14)), ultimo = f >= fU;
  return (
    <>
      <Roca>
        <Anilla x={540} y={560} r={110} />
        <Hilo d={`M540 450 Q300 700 340 ${ultimo ? 1000 : 1400}`} w={36} />
        <path d="M540 700 L540 920 M500 920 L580 920" stroke={VERDE} strokeWidth={26} strokeLinecap="round" opacity={ultimo ? 0.35 : 1} />
        <text x={820} y={1000} fontFamily={F} fontWeight={900} fontSize={170} fill={T} textAnchor="middle">×{n}</text>
        <text x={820} y={1090} fontFamily={F} fontWeight={900} fontSize={42} fill={T} textAnchor="middle">PEGUES</text>
      </Roca>
      <Paso n={3} t="¿VARIOS PEGUES?" k={f + 6} top={470} />
      <Pill t={ultimo ? "SOLO EL ÚLTIMO BAJA" : "TUS CINTAS, POR DEBAJO"} top={1650} k={f} ok tam={50} neutro={!ultimo} />
    </>
  );
};

export const RRegla: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cómo") ?? Math.round(d * 0.55);
  return (
    <>
      <Roca tono="#F3EFD9">
        <Anilla x={300} y={900} r={130} />
        <Anilla x={780} y={900} r={130} surco={1} />
        <Tick x={300} y={1200} ok k={f - 4} /><Tick x={780} y={1200} ok={false} k={f - fC + 4} />
      </Roca>
      <Chip t="NO POR SU NOMBRE" k={f + 6} top={470} tam={60} />
      {f >= fC - 2 && <Chip t="SINO POR CÓMO ESTÁ" k={f - fC + 6} top={620} tam={60} />}
    </>
  );
};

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
          <g transform="translate(-120 -20) scale(0.4)"><Anilla x={0} y={0} r={150} /></g>
          <g transform="translate(130 -60) scale(0.3)"><Cuerno x={0} y={0} /></g>
          {[0, 1, 2].map((i) => <g key={i}><circle cx={-220} cy={150 + i * 70} r={18} fill={VERDE} /><rect x={-180} y={140 + i * 70} width={380 - i * 70} height={20} rx={10} fill="#C9D1D8" /></g>)}
        </g>}
      </Roca>
      <Chip t="¿ABIERTA O CERRADA?" k={f + 6} top={470} tam={56} />
      {f >= fK - 4 && <Pill t="COMENTA “REUNION”" top={1620} k={f - fK + 4} ok tam={62} />}
    </>
  );
};
