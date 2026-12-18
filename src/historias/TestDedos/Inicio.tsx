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
/** «Los de séptimo y octavo aguantan un minuto colgados de este canto. ¿Y tú?» F0: titular completo ¿CUÁNTO AGUANTAS? y el
 * cronómetro corriendo; la regla del estudio entra en «séptimo» y la media en «minuto». */
export const Gancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fE = pal("séptimo") ?? 4, fM = pal("minuto") ?? Math.round(d * 0.5);
  return (
    <>
      <Vista f={f} s={interpolate(f, [0, fM, d], [17, 58, 62], cl)} z={interpolate(f, [0, d], [1.0, 1.08], cl)} regla={f - fE + 4} media={(f - fM + 4) / 6} />
      <Cartel t="¿CUÁNTO AGUANTAS?" x={540} y={1650} k={99} fondo={C.ambar} tam={78} />
    </>
  );
};
export const ReglaEsc = Gancho;
/** «Al final: ¿dice esto tu grado?» El cronómetro se congela; ¿DICE TU GRADO? 🔒 */
export const Promesa: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fG = pal("grado?") ?? 14;
  return (
    <>
      <Vista f={70} s={62} z={1.1} regla={12} media={1} />
      <Cartel t={"AL FINAL:\n¿DICE TU GRADO? 🔒"} x={540} y={820} k={f - fG + 10} fondo={C.verde} tam={70} />
    </>
  );
};
