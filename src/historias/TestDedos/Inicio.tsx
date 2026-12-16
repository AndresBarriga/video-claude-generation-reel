// E112 · gancho (Nora colgada del canto, el cronómetro en rojo cruza los 20 s y entra en INTERMEDIO; regla con
// intermedio 20–40 y élite 90–110 desde el fotograma 0) y promesa (las dos pruebas: tabla y barra).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Tabla, Barra, Persona, colgado, Cam, Etiqueta, Crono, Regla, Cartel, colorTiempo, segundos, NORA, IKER, C, cl, pop, type P } from "./comun";

/** Antebrazos que arden (mundo). */
export const Arde: React.FC<{ x: number; y: number; k: number; f: number }> = ({ x, y, k, f }) => k <= 0 ? null : (
  <g opacity={Math.min(1, k)}>
    <ellipse cx={x} cy={y} rx={34 + 3 * Math.sin(f * 0.8)} ry={70} fill={C.rojo} opacity={0.2} />
    {[0, 1, 2].map((i) => { const t = (f * 0.045 + i / 3) % 1; return <path key={i} d={`M${x - 24 + i * 24} ${y + 60 - t * 140} q-10 -18 0 -36 q10 -18 0 -36`} stroke="#FF8A3D" strokeWidth={8} fill="none" strokeLinecap="round" opacity={1 - t} />; })}
  </g>
);
export const Gancho: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), s = segundos(f, 16, 1.4), b = colgado(430, 0.01 * Math.sin(f * 0.4));
  const z = interpolate(f, [0, d], [1.3, 1.42], cl);
  return (
    <>
      <Svg><Sala />
        <Cam cx={520} cy={860} z={z}>
          <Tabla x={430} />
          <Persona p={b.p} a={b.a} quien={NORA} detras cara={s < 20 ? "dolor" : "esfuerzo"} tiembla={Math.sin(f * 2.4) * (s < 20 ? 4 : 2)} />
          <Arde x={b.p.x - 24} y={690} k={1} f={f} />
        </Cam>
      </Svg>
      <Etiqueta t="TEST DE DEDOS" k={12} />
      <Crono s={s} k={12} color={colorTiempo(s)} />
      <Regla s={s} k={12} />
    </>
  );
};
export const Promesa: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fD = pal("dos") ?? 4, fG = pal("grado") ?? 40;
  const n = colgado(0, 0.02 * Math.sin(f * 0.4)), i = colgado(1180, 1);
  return (
    <>
      <Svg><Sala />
        <Cam cx={600} cy={900} z={0.72}>
          <Tabla x={0} /><Persona p={n.p} a={n.a} quien={NORA} detras cara="esfuerzo" />
          <g transform={`translate(0 ${-0})`}><Barra x={1180} /><Persona p={i.p} a={i.a} quien={IKER} cara="esfuerzo" tiembla={Math.sin(f * 2.2) * 2} /></g>
        </Cam>
      </Svg>
      <Cartel t="TEST DE ESCALADOR" x={540} y={520} k={f + 8} fondo={C.cian} tam={70} />
      <Cartel t="1 · DEDOS" x={300} y={1330} k={f - fD + 4} fondo={C.fresa} color="#fff" tam={50} />
      <Cartel t="2 · BLOQUEO" x={790} y={1330} k={f - fD - 2} fondo={C.mostaza} tam={50} />
      <Cartel t="↔ TU GRADO" x={540} y={1490} k={f - fG + 2} fondo={C.blanco} tam={48} />
    </>
  );
};
