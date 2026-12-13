// E108 · «Un minuto de descanso y otra ronda. Al acabar la tercera, llevas 300»: descanso con cuenta atrás, luego
// dominadas rápidas con «RONDA 2/3 → 3/3» y el contador volando de 100 a 300 (verde y golpe al llegar).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Chip, Contador, Check, rep, reloj, cl, COL, type P } from "./comun";
import { Mover } from "./Mover";

export const Rondas: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fR = pal("al") ?? Math.round(d * 0.45), fT = pal("tercera") ?? fR + 20, f3 = pal("300") ?? d - 30;
  const descanso = f < fR;
  const s = interpolate(f, [0, fR - 4], [60, 0], cl);
  const n = Math.round(interpolate(f, [fR, fT, f3], [100, 200, 300], cl));
  const v = rep(f, fR, f3, (f3 - fR) / 12).v;
  const cansado = interpolate(f, [fT, f3], [0, 1], cl);
  return (
    <>
      <Svg>
        <Sala barra={!descanso} />
        {descanso ? <Mover e="descanso" v={0} f={f} /> : <Mover e="dominadas" v={f >= f3 ? 0.15 : v} f={f} cara={f >= f3 ? "alivio" : cansado > 0.5 ? "dolor" : "esfuerzo"} />}
      </Svg>
      {descanso ? <Chip key="d" texto="DESCANSO" k={12} color={COL.acero} /> : <Chip key={f < fT ? "r2" : "r3"} texto={f < fT ? "RONDA 2/3" : "RONDA 3/3"} k={f - (f < fT ? fR : fT) + 1} />}
      {descanso ? <Contador n={0} texto={reloj(s)} k={12} /> : <Contador n={n} k={12} dk={f >= f3 ? f - f3 : 99} color={f >= f3 ? COL.verde : COL.tinta} />}
      <Check texto="300 REPETICIONES" k={f - f3 + 1} />
    </>
  );
};
