// E91 · lecciones (sin falsa seguridad) y cierre en bucle con la reunión del principio.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Roca, Reunion2, Chip, Pill, Caja, Txt, T, VERDE, ROJO, type P } from "./comun";

export const KLista1: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("material") ?? Math.round(d * 0.45), fE = pal("edad") ?? Math.round(d * 0.75);
  return (
    <>
      <Roca tono="#E8F2FC">
        <Caja x={540} y={880} w={860} h={420} k={f - 4}><Txt y={-80} t="MIRA CUÁNDO Y" s={64} /><Txt y={0} t="CON QUÉ MATERIAL" s={64} /><Txt y={90} t="LA REEQUIPARON" s={64} /></Caja>
        {f >= fE - 4 && <Caja x={540} y={1330} w={860} h={200} k={f - fE + 4} fill="#FFF3C4"><Txt y={22} t="LA EDAD SOLA NO BASTA" s={54} /></Caja>}
      </Roca>
      <Chip t="1 · ANTES DE IR" k={f + 6} top={470} tam={56} />
      {f >= fM && <Pill t="FECHA + MATERIAL" top={1620} k={f - fM} ok tam={52} />}
    </>
  );
};

export const KLista2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fO = pal("óxido") ?? Math.round(d * 0.1), fD = pal("dudas") ?? Math.round(d * 0.6), fA = pal("avisa") ?? Math.round(d * 0.85);
  return (
    <>
      <Roca tono="#E8F2FC">
        <Caja x={540} y={800} w={860} h={330} k={f - fO + 8}><Txt y={-30} t="SIN ÓXIDO" s={80} /><Txt y={70} t="NO ES “ESTÁ BIEN”" s={62} fill={ROJO} /></Caja>
        {f >= fD - 4 && <Caja x={540} y={1240} w={860} h={330} k={f - fD + 4}><Txt y={-30} t="¿DUDAS?" s={80} /><Txt y={70} t="OTRA VÍA" s={62} fill={VERDE} /></Caja>}
      </Roca>
      <Chip t="2 · CADA VEZ" k={f - fO + 8} top={470} tam={56} />
      {f >= fA - 4 && <Pill t="Y AVISA AL EQUIPADOR" top={1600} k={f - fA + 4} ok tam={50} />}
    </>
  );
};

export const KFinal: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("Mándaselo") ?? Math.round(d * 0.6);
  return (
    <>
      <Roca><Reunion2 cx={540} cy={820} sep={540} r={120} f={f} /><text x={540} y={1180} fontFamily="Bricolage Grotesque, sans-serif" fontWeight={900} fontSize={190} fill={T} textAnchor="middle">¿? AÑOS</text></Roca>
      <Chip t="¿CUÁNTOS AÑOS TIENE?" k={f + 6} top={470} tam={58} />
      {f >= fM - 4 && <Pill t="MÁNDASELO A QUIEN BAJA SIN MIRAR" top={1560} k={f - fM + 4} tam={44} ok />}
    </>
  );
};
