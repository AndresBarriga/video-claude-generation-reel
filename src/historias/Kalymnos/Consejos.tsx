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
      <Chip t="TRES COSAS · 1" k={f + 6} top={470} tam={56} />
      {f >= fM && <Pill t="FECHA + MATERIAL" top={1620} k={f - fM} ok tam={52} />}
    </>
  );
};

export const KLista2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("dudas") ?? Math.round(d * 0.2), fA = pal("avisa") ?? Math.round(d * 0.7);
  return (
    <>
      <Roca tono="#E8F2FC">
        <Caja x={540} y={900} w={860} h={360} k={f - fD + 8}><Txt y={-30} t="¿DUDAS?" s={96} /><Txt y={80} t="OTRA VÍA" s={72} fill={VERDE} /></Caja>
      </Roca>
      <Chip t="2 · SI DUDAS" k={f + 6} top={470} tam={56} />
      {f >= fA - 4 && <Pill t="Y AVISA AL EQUIPADOR" top={1560} k={f - fA + 4} ok tam={50} />}
    </>
  );
};

export const KLista3: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fO = pal("óxido") ?? Math.round(d * 0.4), fB = pal("bien") ?? Math.round(d * 0.8);
  return (
    <>
      <Roca tono="#FFF3C4">
        <Caja x={540} y={900} w={860} h={420} k={f - fO + 10}><Txt y={-40} t="SIN ÓXIDO" s={100} /><Txt y={90} t="NO ES “ESTÁ BIEN”" s={68} fill={ROJO} /></Caja>
      </Roca>
      <Chip t="3 · LA QUE CASI NADIE MIRA" k={f + 6} top={470} tam={52} />
      {f >= fB - 4 && <Pill t="LA GRIETA NO SE VE" top={1560} k={f - fB + 4} tam={54} />}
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
