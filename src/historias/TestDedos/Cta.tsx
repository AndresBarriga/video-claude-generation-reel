// E112 · cierre: Nora e Iker de espalda en dos tablas con sus cronómetros; Iker se suelta y se gira; libreta «hoy / en un
// mes», «MÁNDASELO» y «¿QUIÉN AGUANTA MÁS?».
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Tabla, enTabla, dePie, Cam, Cartel, IKER, NORA, C, F, S, cl, pop, type P } from "./comun";
import { Espalda, Frente } from "./Cuerpo";

const Mini: React.FC<{ x: number; s: number; color: string; k: number }> = ({ x, s, color, k }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: x, top: 1250, transform: `translateX(-50%) scale(${pop(k)})`, fontFamily: F, fontWeight: 800, fontSize: 76, color: C.tinta, background: color, border: `6px solid ${C.tinta}`, borderRadius: 16, padding: "2px 22px 8px" }}>{`0:${String(Math.floor(s)).padStart(2, "0")}`}</div>
);
export const Cta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("apunta") ?? 2, fE = pal("mándaselo") ?? 40, fQ = pal("quién") ?? 70;
  const sN = interpolate(f, [0, d], [24, 41], cl), sI = interpolate(f, [0, d * 0.75], [22, 33], cl), suelta = f > d * 0.75;
  const n = enTabla(-60), i = enTabla(1060), pi = dePie(1060);
  return (
    <>
      <Svg><Sala />
        <Cam cx={500} cy={960} z={0.5}>
          <Tabla x={-60} /><Espalda x={n.x} y={n.y} s={S} mi={n.mi} md={n.md} l={NORA} arde={0.6} tiembla={Math.sin(f * 2.4) * 2} />
          <Tabla x={1060} />
          {suelta ? <Frente x={pi.x} y={pi.y} s={S} mi={pi.mi} md={pi.md} l={IKER} cara="risa" /> : <Espalda x={i.x} y={i.y} s={S} mi={i.mi} md={i.md} l={IKER} arde={0.7} tiembla={Math.sin(f * 2.6) * 3} />}
        </Cam>
      </Svg>
      <Mini x={240} s={sN} color={C.fresa} k={f + 4} />
      <Mini x={840} s={sI} color={suelta ? C.rojo : C.mostaza} k={f + 4} />
      {f >= fM && <Cartel t={"MI TIEMPO: ___ s (CANTO 2,5 cm)\nESTUDIO 7a–8b: MEDIA 62 s (33–103)\nREPÍTELO EN 1 MES (MISMO CANTO)"} x={540} y={1560} k={f - fM + 2} fondo={C.blanco} tam={40} />}
      {f >= fE && f < fQ && <Cartel t="MÁNDASELO ➤" x={540} y={520} k={f - fE + 2} fondo={C.cian} tam={76} />}
      {f >= fQ && <Cartel t="¿QUIÉN AGUANTA MÁS?" x={540} y={520} k={f - fQ + 2} fondo={C.ambar} tam={72} />}
    </>
  );
};
