// E106 · apertura nueva (palanca de alcance, informe 13-dic): fondo oscuro liso, UN sujeto grande (la mano aplastando la regleta
// en una lupa de media pantalla), dos palabras grandes con lo que está en juego y el indicador fijo (barra del antebrazo) desde el s 0.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Lupa, Barra } from "../../piezas/kit";
import { ManoRegleta } from "../Aprietas/Gancho";
import { COL, F, cl, type P } from "../Aprietas/comun";

export const OSCURO = "#121822";

export const Apertura: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame();
  const lleno = interpolate(f, [0, d], [0.72, 0.96], cl), latido = 1 + 0.025 * Math.sin(f * 0.7);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: OSCURO }} />
      <div style={{ position: "absolute", left: 610 - 430, top: 880 - 430, width: 860, height: 860, borderRadius: "50%", background: `radial-gradient(${COL.rojo}55, transparent 65%)`, transform: `scale(${latido})` }} />
      <Lupa x={610} y={880} r={360} k={1} fondo="#FFFDF8"><ManoRegleta cierra={1} ap={1} f={f} s={1.7} /></Lupa>
      <div style={{ position: "absolute", left: 40, width: 200, top: 600, textAlign: "center", fontFamily: "Figtree", fontWeight: 800, fontSize: 28, letterSpacing: 2, color: "#fff" }}>ANTEBRAZO</div>
      <Barra valor={lleno} x={140} y={650} alto={460} k={1} color={COL.rojo} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 150, lineHeight: 1, color: "#fff", WebkitTextStroke: `8px ${OSCURO}`, paintOrder: "stroke fill" }}>
NO ES FUERZA
      </div>
    </>
  );
};

import { Guardar, Chip, bucle } from "../../piezas/kit";
import { JoeMuro, CAM } from "../Aprietas/Gancho";
import { Gym } from "../Aprietas/comun";
/** Cierre E106: igual que el de E82 pero con el envío nuevo; la barra del antebrazo acaba en verde (cierra el bucle del s 0). */
export const CtaV2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), v = bucle(f, d, 12), r = 1 - v, ap = v;
  const c = CAM(r);
  const nada = f < 14 ? interpolate(f, [0, 14], [0.75, 0.25], cl) : 0.25 + 0.65 * v;
  return (
    <>
      <Gym cx={c.cx} cy={c.cy} z={c.z}><JoeMuro r={r} ap={ap} f={f} tiembla={v * Math.sin(f * 2.2) * 3} /></Gym>
      <Lupa x={790} y={1320} r={230} k={1} fondo="#FFFDF8"><ManoRegleta cierra={1 - 0.45 * r} ap={ap} f={f} /></Lupa>
      <Barra valor={nada} x={140} y={790} alto={420} k={1} color={v > 0.5 ? COL.rojo : COL.verde} />
      {v < 0.2 && <Chip texto="Mándaselo a quien se queda sin antebrazos" tam={40} top={1500} k={(f - 4) / 8} />}
    </>
  );
};
