// E112 · cierre: Nora e Iker colgados lado a lado en dos tablas con sus cronómetros; libreta con los tiempos de hoy y
// de dentro de un mes; «MÁNDASELO» y «¿QUIÉN AGUANTA MÁS?».
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Tabla, Persona, colgado, Cam, Cartel, enPie, DE_PIE, IKER, NORA, C, F, cl, pop, type P } from "./comun";

const Mini: React.FC<{ x: number; s: number; color: string; k: number }> = ({ x, s, color, k }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: x, top: 1180, transform: `translateX(-50%) scale(${pop(k)})`, fontFamily: F, fontWeight: 800, fontSize: 70, color: C.tinta, background: color, border: `6px solid ${C.tinta}`, borderRadius: 16, padding: "2px 22px 8px" }}>{`0:${String(Math.floor(s)).padStart(2, "0")}`}</div>
);
export const Cta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("mes") ?? 40, fE = pal("mándaselo") ?? 70, fQ = pal("quién") ?? 110;
  const sN = interpolate(f, [0, d], [24, 41], cl), sI = interpolate(f, [0, d * 0.8], [22, 33], cl), suelta = f > d * 0.8;
  const n = colgado(0, 0.02 * Math.sin(f * 0.4)), i = colgado(1100, 0.02 * Math.sin(f * 0.37 + 1));
  return (
    <>
      <Svg><Sala />
        <Cam cx={560} cy={900} z={0.74}>
          <Tabla x={0} /><Persona p={n.p} a={n.a} quien={NORA} detras cara="esfuerzo" tiembla={Math.sin(f * 2.4) * 2} />
          <Tabla x={1100} />{suelta ? <Persona p={enPie(i.p.x)} a={DE_PIE} quien={IKER} cara="risa" /> : <Persona p={i.p} a={i.a} quien={IKER} detras cara="dolor" tiembla={Math.sin(f * 2.6) * 3} />}
        </Cam>
      </Svg>
      <Mini x={300} s={sN} color={C.fresa} k={f + 4} />
      <Mini x={790} s={sI} color={suelta ? C.rojo : C.mostaza} k={f + 4} />
      {f >= fM && f < fE && <Cartel t={"HOY: ___ s · ___ s\nEN 1 MES: ___ s · ___ s"} x={540} y={560} k={f - fM + 2} fondo={C.blanco} tam={50} />}
      {f >= fE && f < fQ && <Cartel t="MÁNDASELO ➤" x={540} y={560} k={f - fE + 2} fondo={C.cian} tam={74} />}
      {f >= fQ && <Cartel t="¿QUIÉN AGUANTA MÁS?" x={540} y={560} k={f - fQ + 2} fondo={C.ambar} tam={70} />}
    </>
  );
};
