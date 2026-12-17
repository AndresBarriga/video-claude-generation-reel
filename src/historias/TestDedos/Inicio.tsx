// E112 · gancho (Nora de espalda colgada del canto de 3 cm de la tabla, antebrazos en rojo, el cronómetro en rojo cruza
// los 20 s y entra en INTERMEDIO; regla intermedio 20–40 / élite 90–110 desde el fotograma 0) y promesa (las dos pruebas).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Tabla, Barra, enTabla, enBarra, Cam, Etiqueta, Crono, Regla, Cartel, colorTiempo, NORA, IKER, C, S, cl, type P } from "./comun";
import { Espalda, Frente } from "./Cuerpo";

/** Gotas de sudor (mundo) junto a la cabeza. */
export const Sudor: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => <g>{[0, 1, 2].map((i) => { const t = ((f + i * 9) % 27) / 27; return <path key={i} d={`M${x + (i - 1) * 70} ${y + t * 90} q-10 18 0 26 q10 -8 0 -26 Z`} fill={C.cian} stroke={C.tinta} strokeWidth={3} opacity={1 - t} />; })}</g>;

/** Vista del gancho: Nora colgada del canto de 3 cm, antebrazos en rojo, cronómetro en s; la regla aparece con `regla`. */
const Vista: React.FC<{ f: number; s: number; z: number; regla: number }> = ({ f, s, z, regla }) => {
  const b = enTabla(540);
  return (
    <>
      <Svg><Sala />
        <Cam cx={540} cy={900} z={z}>
          <Tabla x={540} />
          <Espalda x={b.x} y={b.y} s={S} mi={b.mi} md={b.md} l={NORA} arde={0.55 + 0.25 * Math.sin(f * 0.4)} tiembla={Math.sin(f * 2.4) * (s < 20 ? 4 : 2)} />
          <Sudor x={540} y={b.y - 330 * S / 2.2} f={f} />
        </Cam>
      </Svg>
      <Etiqueta t="CANTO DE 3 cm" k={12} />
      <Crono s={s} k={12} color={colorTiempo(s)} />
      <Regla s={s} k={regla} elite={0} />
    </>
  );
};
/** «Cuélgate de un canto de tres centímetros.» El cronómetro corre desde 0:16 hacia la marca de 20 s. */
export const Gancho: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  return <Vista f={f} s={16 + (3 * f) / Math.max(1, d)} z={interpolate(f, [0, d], [1.0, 1.04], cl)} regla={0} />;
};
/** «Un escalador intermedio aguanta de veinte a cuarenta segundos.» Cruza los 20 s en «veinte»; entra la regla. */
export const ReglaEsc: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fI = pal("intermedio") ?? 4, fV = pal("veinte") ?? Math.round(d * 0.5);
  return <Vista f={f + 60} s={interpolate(f, [0, fV, d], [19, 20.2, 24], cl)} z={interpolate(f, [0, d], [1.04, 1.1], cl)} regla={f - fI + 4} />;
};
/** «Te digo cómo hacerlo bien y cuánto aguanta la élite.» El cronómetro se congela; CÓMO · ¿Y LA ÉLITE? 🔒 */
export const Promesa: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fB = pal("bien") ?? 10, fE = pal("élite.") ?? 30;
  return (
    <>
      <Vista f={70} s={24} z={1.1} regla={12} />
      <Cartel t="CÓMO HACERLO ✓" x={540} y={760} k={f - fB + 4} fondo={C.cian} tam={64} />
      <Cartel t={"¿Y LA ÉLITE? 🔒"} x={540} y={880} k={f - fE + 4} fondo={C.verde} tam={64} />
    </>
  );
};
