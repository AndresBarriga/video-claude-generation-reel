// E91 · rebobinado a 2002, acero de los anclajes de al lado, grieta por dentro (ESQUEMA), reunión normal.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Roca, Reunion2, Chip, Pill, PernoCorte, Caja, Txt, T, VERDE, ROJO, F, c01, cl, type P } from "./comun";
import { interpolate } from "remotion";

export const KRebobina: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fV = pal("Veinticuatro") ?? Math.round(d * 0.45);
  const k = c01(f / Math.max(1, d * 0.6)), anyo = Math.round(2026 - 24 * k), dx = interpolate(f, [fV, fV + 30], [260, 0], cl);
  return (
    <>
      <Roca tono="#EADFC8"><PernoCorte x={170} y={1120} s={1.3} dx={dx} />
        <text x={540} y={800} fontFamily={F} fontWeight={900} fontSize={250} fill={T} textAnchor="middle">{anyo}</text></Roca>
      <Chip t="◀◀ REBOBINANDO" k={f + 6} top={470} tam={58} />
      {f >= fV && <Pill t="2002 · PERNOS NUEVOS" top={1560} k={f - fV} ok tam={56} />}
    </>
  );
};

export const KAcero: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fI = pal("inquietante") ?? Math.round(d * 0.2);
  return (
    <>
      <Roca tono="#E8F2FC">
        <Caja x={540} y={900} w={800} h={420} k={f - fI + 8}><Txt y={-60} t="ANCLAJES DE AL LADO" s={58} /><Txt y={30} t="ANALIZADOS POR LA UIAA" s={50} fill="#586573" /><Txt y={120} t="(los que no se rompieron)" s={40} fill="#586573" /></Caja>
      </Roca>
      <Chip t="LO INQUIETANTE" k={f - fI + 8} top={470} tam={58} />
    </>
  );
};

export const KAcero2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fB = pal("bueno") ?? Math.round(d * 0.7);
  return (
    <>
      <Roca tono="#E8F2FC">
        <Caja x={540} y={900} w={800} h={560} k={f + 8}><Txt y={-150} t="ANCLAJES DE AL LADO" s={50} /><Txt y={-90} t="ANALIZADOS POR LA UIAA" s={44} fill="#586573" /><Txt y={60} t="ACERO 316L" s={110} /><Txt y={150} t="inoxidable" s={50} fill="#586573" /></Caja>
      </Roca>
      <Chip t="LO INQUIETANTE" k={f + 8} top={470} tam={58} />
      {f >= fB - 4 && <Pill t="DE LOS BUENOS" top={1480} k={f - fB + 4} ok tam={62} />}
    </>
  );
};

export const KGrieta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fG = pal("grieta") ?? Math.round(d * 0.5);
  return (
    <>
      <Roca tono="#EADFC8"><PernoCorte x={380} y={960} s={2.2} g={(f - fG + 10) / 40} /></Roca>
      <Chip t="POR DENTRO" k={f + 6} top={470} tam={58} />
      <Pill t="ESQUEMA: ASÍ PUEDE PASAR" top={1500} k={f - 4} neutro tam={54} />
    </>
  );
};

export const KNormal: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("corrosión") ?? Math.round(d * 0.2), fN = pal("normal") ?? Math.round(d * 0.55), fT = pal("trampa") ?? Math.round(d * 0.85);
  return (
    <>
      <Roca>{f >= fN - 4 && <Reunion2 cx={540} cy={900} sep={540} r={120} f={f} />}
        {f < fN - 4 && <text x={540} y={900} fontFamily={F} fontWeight={900} fontSize={104} fill={T} textAnchor="middle">CORROSIÓN</text>}
        {f < fN - 4 && <text x={540} y={1020} fontFamily={F} fontWeight={900} fontSize={104} fill={ROJO} textAnchor="middle">BAJO TENSIÓN</text>}
      </Roca>
      <Chip t="SEGÚN LA UIAA · PRELIMINAR" k={f - fC + 8} top={470} tam={46} />
      {f >= fN - 4 && <Pill t="DESDE FUERA: NORMAL" top={1300} k={f - fN + 4} ok tam={58} />}
      {f >= fT - 4 && <Pill t="ESA ERA LA TRAMPA" top={1480} k={f - fT + 4} tam={58} />}
    </>
  );
};
void VERDE;
