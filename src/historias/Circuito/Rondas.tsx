// E124 · «Tres minutos de descanso entre rondas»: de pie con la cuenta atrás de 3:00, luego RONDA 2/3 → 3/3 y «3 RONDAS ✓».
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Chip, Contador, Check, rep, reloj, cl, COL, type P } from "./comun";
import { Mover } from "./Mover";

export const Rondas: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fR = pal("entre") ?? Math.round(d * 0.5), fFin = pal("rondas.") ?? d - 14;
  const descanso = f < fR;
  const s = interpolate(f, [0, fR - 2], [180, 0], cl);
  const r3 = f >= (fR + fFin) / 2;
  const v = rep(f, fR, d, (d - fR) / 10).v;
  return (
    <>
      <Svg>
        <Sala barra={!descanso} />
        {descanso ? <Mover e="descanso" v={0} f={f} /> : <Mover e="dominadas" v={v} f={f} cara={r3 ? "dolor" : "esfuerzo"} />}
      </Svg>
      {descanso ? <Chip key="d" texto="DESCANSO" k={12} color={COL.acero} /> : <Chip key={r3 ? "r3" : "r2"} texto={r3 ? "RONDA 3/3" : "RONDA 2/3"} k={f - fR + 1} />}
      {descanso ? <Contador n={0} texto={reloj(s)} k={12} /> : <Contador n={0} texto={r3 ? "3/3" : "2/3"} k={12} color={r3 ? COL.verde : COL.tinta} />}
      <Check texto="3 RONDAS" k={f - fFin} />
    </>
  );
};
