// E93 · gancho (apertura A, 2-dic): clímax en el fotograma 0 (cuerda aserrando el surco afilado), corte a la mano con
// los mosquetones, anillas limpias ("sobran") y vuelta al surco donde la cuerda se corta ("la que paga").
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { MosquetonGrande, Agarre } from "../../piezas/kit";
import { Roca, Anilla, Reunion2, Hilo, Cam, Tick, Chip, Pill, ROJO, IRENE, cl, sacude, mezcla, type P } from "./comun";

const GY = 1058;
const FIB = [[-12, 0], [-4, -9], [6, -4], [13, 7], [0, 12], [-9, 10]];
/** Plano muy cerrado del surco: la cuerda sierra (o ya cortada). */
const Surco: React.FC<{ f: number; cut: boolean; fc: number }> = ({ f, cut, fc }) => {
  const ix = cut ? 0 : Math.sin(f * 1.1) * 30, ent = `M300 ${GY - 190} Q ${420 + ix} ${GY - 24} ${540 + ix} ${GY - 22} Q ${660 + ix} ${GY - 24} 780 ${GY - 190}`;
  return (
    <g transform={`translate(540 1130) scale(2.3) translate(-540 ${-GY})`}>
      <g transform="translate(540 860) scale(2)"><Anilla x={0} y={0} r={120} mal={1} chapa={false} /></g>
      {!cut && <Hilo d={ent} w={30} />}
      {!cut && FIB.map(([dx, dy], i) => <path key={i} d={`M${540 + ix + dx * 2} ${GY - 22 + dy} l${dx} ${dy * 1.4 + 8}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f + i)} />)}
      {cut && <g>
        <Hilo d={`M300 ${GY - 190} Q 420 ${GY - 24} 504 ${GY - 16}`} w={30} /><Hilo d={`M780 ${GY - 190} Q 660 ${GY - 24} 590 ${GY - 16}`} w={30} />
        {FIB.map(([dx, dy], i) => <path key={i} d={`M${504 + dx + (i < 3 ? 0 : 86)} ${GY - 16 + dy} l${(i < 3 ? 1 : -1) * 24} ${dy * 1.6}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />)}
      </g>}
    </g>
  );
};

export const RGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("sacas") ?? 40, fS = pal("sobran") ?? Math.round(d * 0.55), fO = pal("otras") ?? Math.round(d * 0.66), fP = pal("paga") ?? Math.round(d * 0.8);
  const a = f < fM, b = f >= fM && f < fS - 6, c = f >= fS - 6 && f < fO, e = f >= fO;
  const cut = f >= fP, sk = sacude(f, fP, 10, 18), caen = mezcla(f, fS, fS + 12);
  const ent = interpolate(f - fM, [0, 14], [0, 1], cl), hx = 150 + 260 * ent + Math.sin(f / 4) * 5, hy = 1560 - 260 * ent + Math.cos(f / 5) * 6;
  return (
    <>
      <Roca>
        {(a || e) && <Cam z={1 + 0.05 * Math.sin(f / 2)} dx={sk.dx} dy={sk.dy}><Surco f={f} cut={cut} fc={fP} /></Cam>}
        {(b || c) && <Cam z={1.25 + 0.3 * mezcla(f, fM, fS)} cx={540} cy={900}>
          <Reunion2 cx={540} cy={900} sep={560} r={130} f={f} />
          <g opacity={1 - 0.8 * caen} transform={`translate(0 ${120 * caen})`}>
            <Agarre x={hx} y={hy} s={0.95} rot={-10} cierra={0.6} piel={IRENE.piel} pielS={IRENE.pielSombra} manga={IRENE.chaqueta} />
            <MosquetonGrande x={hx + 110} y={hy - 140} s={0.75} rosca={1} rot={Math.sin(f / 3) * 6} />
            <MosquetonGrande x={hx + 250} y={hy - 90} s={0.75} rosca={1} rot={-Math.sin(f / 3.4) * 6} />
          </g>
        </Cam>}
        {c && f >= fS && <Tick x={540} y={640} ok k={f - fS + 4} s={1.4} />}
        {cut && f < fP + 6 && <rect x={0} y={0} width={1080} height={1920} fill={ROJO} opacity={0.4 * (1 - (f - fP) / 6)} />}
      </Roca>
      <Chip t="¿CUÁL CORTA TU CUERDA?" k={f + 6} top={470} tam={62} />
      {c && <Pill t="EN UNAS SOBRAN" top={1650} k={f - fS} ok tam={52} />}
      {cut && <Pill t="LA QUE PAGA: TU CUERDA" top={1650} k={f - fP} tam={52} />}
    </>
  );
};
