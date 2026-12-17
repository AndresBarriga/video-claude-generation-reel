// E112 · gancho (Nora de espalda colgada del canto de 2,5 cm de la tabla, antebrazos en rojo, el cronómetro en rojo
// corre; regla del estudio 7a–8b, 33–103 s, media 62) y promesa (cómo hacerlo · ¿dice tu grado?).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Tabla, Barra, enTabla, enBarra, Cam, Etiqueta, Crono, Regla, Cartel, colorTiempo, NORA, IKER, C, S, cl, type P } from "./comun";
import { Espalda, Frente } from "./Cuerpo";

/** Gotas de sudor (mundo) junto a la cabeza. */
export const Sudor: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => <g>{[0, 1, 2].map((i) => { const t = ((f + i * 9) % 27) / 27; return <path key={i} d={`M${x + (i - 1) * 70} ${y + t * 90} q-10 18 0 26 q10 -8 0 -26 Z`} fill={C.cian} stroke={C.tinta} strokeWidth={3} opacity={1 - t} />; })}</g>;

/** Vista del gancho: Nora colgada del canto de 2,5 cm, antebrazos en rojo, cronómetro en s; la regla aparece con `regla`. */
const Vista: React.FC<{ f: number; s: number; z: number; regla: number; media?: number }> = ({ f, s, z, regla, media = 0 }) => {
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
      <Etiqueta t="CANTO DE 2,5 cm" k={12} />
      <Crono s={s} k={12} color={colorTiempo(s)} />
      <Regla s={s} k={regla} media={media} />
    </>
  );
};
/** «Cuélgate de un canto de dos centímetros y medio.» El cronómetro corre desde 0:16. */
export const Gancho: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  return <Vista f={f} s={16 + (3 * f) / Math.max(1, d)} z={interpolate(f, [0, d], [1.0, 1.04], cl)} regla={0} />;
};
/** «En un estudio, escaladores de séptimo y octavo grado aguantaron unos sesenta segundos de media.»
 * Entra la regla del estudio en «escaladores»; el cronómetro sube hacia la media y aparece la marca en «sesenta». */
export const ReglaEsc: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fE = pal("escaladores") ?? 6, fS = pal("sesenta") ?? Math.round(d * 0.7);
  return (
    <>
      <Vista f={f + 60} s={interpolate(f, [0, fS, d], [19, 60, 62], cl)} z={interpolate(f, [0, d], [1.04, 1.1], cl)} regla={f - fE + 4} media={(f - fS + 4) / 6} />
      <Cartel t="UN ESTUDIO · 28 ESCALADORES" x={540} y={1280} k={f - fE + 6} fondo={C.cian} tam={40} />
    </>
  );
};
/** «Te digo cómo hacerlo, la segunda prueba y si dice tu grado.» El cronómetro se congela; CÓMO ✓ · PRUEBA 2 🔒 · ¿DICE TU GRADO? 🔒 */
export const Promesa: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fB = pal("hacerlo,") ?? 10, fP = pal("prueba") ?? 22, fG = pal("grado.") ?? 34;
  return (
    <>
      <Vista f={70} s={62} z={1.1} regla={12} media={1} />
      <Cartel t="CÓMO HACERLO ✓" x={540} y={700} k={f - fB + 4} fondo={C.cian} tam={60} />
      <Cartel t="PRUEBA 2 🔒" x={540} y={810} k={f - fP + 4} fondo={C.ambar} tam={60} />
      <Cartel t={"¿DICE TU GRADO? 🔒"} x={540} y={920} k={f - fG + 4} fondo={C.verde} tam={60} />
    </>
  );
};
