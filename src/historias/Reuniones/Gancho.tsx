// E93 · gancho: mano con mosquetones ante la reunión (dos anillas con cadena); al final, la que paga es tu cuerda.
import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { MosquetonGrande, Agarre } from "../../piezas/kit";
import { Roca, Reunion2, Hilo, Cam, Tick, Chip, Pill, T, IRENE, cl, sacude, mezcla, type P } from "./comun";

export const RGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fS = pal("sobran") ?? Math.round(d * 0.5), fP = pal("paga") ?? Math.round(d * 0.8);
  const roja = f >= fP, ent = interpolate(f, [0, 26], [0, 1], cl), e = 1 - Math.pow(1 - ent, 3);
  const caen = mezcla(f, fS, fS + 14), sk = sacude(f, fP);
  const hx = 90 + 290 * e + Math.sin(f / 4) * 5, hy = 1620 - 300 * e + Math.cos(f / 5) * 6;
  const z = 1 + 0.22 * (f / d);
  return (
    <>
      <Roca>
        <Cam z={z} cx={540} cy={900} dx={sk.dx} dy={sk.dy}>
          <Reunion2 cx={540} cy={900} sep={560} r={130} mal={roja ? 1 : 0} f={f} />
          {roja && <g>
            <Hilo d="M150 1750 Q200 1300 262 1010 Q300 960 380 930" p={mezcla(f, fP, fP + 8)} />
            {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${262 + (i - 2) * 9} 1012 l${(i - 2) * 11} 30`} stroke="#fff" strokeWidth={4} strokeLinecap="round" />)}
          </g>}
          <g opacity={1 - 0.75 * caen} transform={`translate(0 ${120 * caen})`}>
            <Agarre x={hx} y={hy} s={0.95} rot={-10} cierra={0.6} piel={IRENE.piel} pielS={IRENE.pielSombra} manga={IRENE.chaqueta} />
            <MosquetonGrande x={hx + 110} y={hy - 140} s={0.75} rosca={1} rot={Math.sin(f / 3) * 6} />
            <MosquetonGrande x={hx + 250} y={hy - 90} s={0.75} rosca={1} rot={-Math.sin(f / 3.4) * 6} />
          </g>
        </Cam>
        {f >= fS && !roja && <Tick x={540} y={700} ok k={f - fS + 4} s={1.4} />}
        {roja && <Tick x={540} y={700} ok={false} k={f - fP + 4} s={1.4} />}
      </Roca>
      <Chip t="¿SACAS TUS MOSQUETONES?" k={f + 6} top={470} tam={62} />
      {f >= fS && !roja && <Pill t="EN UNAS SOBRAN" top={1650} k={f - fS} ok tam={52} />}
      {roja && <Pill t="LA QUE PAGA: TU CUERDA" top={1650} k={f - fP} tam={52} />}
    </>
  );
};
