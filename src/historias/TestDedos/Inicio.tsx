// E112 · gancho (Nora de espalda colgada del canto de 3 cm de la tabla, antebrazos en rojo, el cronómetro en rojo cruza
// los 20 s y entra en INTERMEDIO; regla intermedio 20–40 / élite 90–110 desde el fotograma 0) y promesa (las dos pruebas).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Tabla, Barra, enTabla, enBarra, Cam, Etiqueta, Crono, Regla, Cartel, colorTiempo, NORA, IKER, C, S, cl, type P } from "./comun";
import { Espalda, Frente } from "./Cuerpo";

/** Gotas de sudor (mundo) junto a la cabeza. */
export const Sudor: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => <g>{[0, 1, 2].map((i) => { const t = ((f + i * 9) % 27) / 27; return <path key={i} d={`M${x + (i - 1) * 70} ${y + t * 90} q-10 18 0 26 q10 -8 0 -26 Z`} fill={C.cian} stroke={C.tinta} strokeWidth={3} opacity={1 - t} />; })}</g>;

export const Gancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fV = pal("veinte") ?? 86, s = 16 + (4 * f) / fV, b = enTabla(540);
  const z = interpolate(f, [0, d], [1.0, 1.08], cl);
  return (
    <>
      <Svg><Sala />
        <Cam cx={540} cy={900} z={z}>
          <Tabla x={540} />
          <Espalda x={b.x} y={b.y} s={S} mi={b.mi} md={b.md} l={NORA} arde={0.55 + 0.25 * Math.sin(f * 0.4)} tiembla={Math.sin(f * 2.4) * (s < 20 ? 4 : 2)} />
          <Sudor x={540} y={b.y - 330 * S / 2.2} f={f} />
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
  const n = enTabla(0), i = enBarra(1250, 1);
  return (
    <>
      <Svg><Sala />
        <Cam cx={620} cy={950} z={0.66}>
          <Tabla x={0} /><Espalda x={n.x} y={n.y} s={S} mi={n.mi} md={n.md} l={NORA} arde={0.4} tiembla={Math.sin(f * 2.4) * 2} />
          <Barra x={1250} /><Frente x={i.x} y={i.y} s={S} mi={i.mi} md={i.md} l={IKER} cara="esfuerzo" tiembla={Math.sin(f * 2.2) * 2} />
        </Cam>
      </Svg>
      <Cartel t="TEST DE ESCALADOR" x={540} y={480} k={f + 8} fondo={C.cian} tam={70} />
      <Cartel t="1 · DEDOS" x={290} y={1420} k={f - fD + 4} fondo={C.fresa} color="#fff" tam={52} />
      <Cartel t="2 · BLOQUEO" x={800} y={1420} k={f - fD - 2} fondo={C.mostaza} tam={52} />
      <Cartel t="↔ TU GRADO" x={540} y={1540} k={f - fG + 2} fondo={C.blanco} tam={46} />
    </>
  );
};
