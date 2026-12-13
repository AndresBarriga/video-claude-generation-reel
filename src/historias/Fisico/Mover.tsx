// E108 · el atleta haciendo cada ejercicio con el vaivén v (0–1). Lo usan la apertura y las escenas de cada ejercicio.
import React from "react";
import { Atleta, barra, flexion, superman, COL, S, BARRA, SUELO } from "./comun";
import { Frontal, type Musculo } from "./Frontal";
import { Rayos } from "./Rayos";

export type Ejer = "dominadas" | "rodillas" | "flexiones" | "superman" | "colgado" | "descanso" | "posa";
export const ETIQUETA: Record<Ejer, string> = { dominadas: "DOMINADAS", rodillas: "ELEVACIONES", flexiones: "FLEXIONES", superman: "SUPERMANS", colgado: "COLGADO", descanso: "DESCANSO", posa: "ESCALADOR" };
export const conBarra = (e: Ejer) => e === "dominadas" || e === "rodillas" || e === "colgado";

/** Antebrazos que arden: halo rojo en los antebrazos (colgado). */
const Arde: React.FC<{ x: number; y: number; k: number; f: number }> = ({ x, y, k, f }) => k <= 0 ? null : (
  <g opacity={Math.min(1, k)}>
    <ellipse cx={x} cy={y} rx={60 + 4 * Math.sin(f * 0.8)} ry={80} fill={COL.rojo} opacity={0.3} />
    {[0, 1, 2].map((i) => { const t = ((f * 0.04 + i / 3) % 1); return <path key={i} d={`M${x - 30 + i * 30} ${y + 60 - t * 150} q-10 -20 0 -40 q10 -20 0 -40`} stroke="#FF8A3D" strokeWidth={8} fill="none" strokeLinecap="round" opacity={1 - t} />; })}
  </g>
);

/** Atleta de frente colgado de la barra: sube 0 = brazos estirados, 1 = barbilla por encima. */
const FrenteBarra: React.FC<{ x: number; sube: number; f: number; cara: string; rojo: Musculo[]; tiembla?: number }> = ({ x, sube, f, cara, rojo, tiembla = 0 }) => {
  const y = BARRA + (178 - 76 * sube) * S, by = BARRA + 4;
  return <Frontal x={x} y={y} s={S} mi={{ x: x - 110 * S, y: by }} md={{ x: x + 110 * S, y: by }} cara={cara} rojo={rojo} f={f} tiembla={tiembla} />;
};

/** Dibuja el ejercicio. v = fase del movimiento; arde = antebrazos que queman (colgado). Rojo latiendo = músculo que trabaja. */
export const Mover: React.FC<{ e: Ejer; v: number; f: number; x?: number; arde?: number; cara?: "esfuerzo" | "normal" | "dolor" | "risa" | "alivio" | "miedo" }> = ({ e, v, f, x = 540, arde = 0, cara }) => {
  if (e === "dominadas") return <FrenteBarra x={x} sube={v} f={f} cara={cara ?? (v > 0.5 ? "esfuerzo" : "normal")} rojo={["dorsal", "biceps"]} tiembla={v > 0.6 ? Math.sin(f * 2.2) * 2 : 0} />;
  if (e === "colgado") return <g>
    <FrenteBarra x={x} sube={0.02 * Math.sin(f * 0.3)} f={f} cara={cara ?? (arde > 0.5 ? "dolor" : "esfuerzo")} rojo={["antebrazo"]} tiembla={arde * Math.sin(f * 2.6) * 3} />
    {[-1, 1].map((l) => <Arde key={l} x={x + l * 96 * S} y={BARRA + 60} k={arde} f={f + l * 7} />)}
  </g>;
  if (e === "rodillas") { const b = barra(x, 0.05, v); return <g><Atleta detras p={b.p} a={b.a} cara={cara ?? "esfuerzo"} /><Rayos p={b.p} a={b.a} zonas={["abdomen", "muslo"]} f={f} /></g>; }
  if (e === "flexiones") { const fl = flexion(x - 40, v); return <g><Atleta p={fl.p} a={fl.a} rot={fl.r} cara={cara ?? "esfuerzo"} /><Rayos p={fl.p} a={fl.a} rot={fl.r} zonas={["pecho", "brazo"]} f={f} /></g>; }
  if (e === "superman") { const sm = superman(x - 100, v); return <g><Atleta detras p={sm.p} a={sm.a} rot={sm.r} cara={cara ?? (v > 0.5 ? "esfuerzo" : "normal")} /><Rayos p={sm.p} a={sm.a} rot={sm.r} zonas={["espalda", "muslo"]} f={f} /></g>; }
  const y = SUELO - 140 * S;
  if (e === "posa") return <Frontal x={x} y={y} s={S} mi={{ x: x - 96 * S, y: y - 158 * S }} md={{ x: x + 96 * S, y: y - 158 * S }} cara={cara ?? "risa"} rojo={["biceps", "hombro", "dorsal", "abdomen", "pecho"]} f={f} />;
  return <Frontal x={x} y={y} s={S} mi={{ x: x - 62 * S, y: y - 8 * S }} md={{ x: x + 62 * S, y: y - 8 * S }} cara={cara ?? "alivio"} f={f} />;
};

/** Cámara: los ejercicios en el suelo se ven más grandes (zoom sobre el suelo). */
export const Camara: React.FC<{ e: Ejer; children: React.ReactNode }> = ({ e, children }) =>
  e === "flexiones" || e === "superman" ? <g transform="translate(540 1500) scale(1.32) translate(-540 -1500)">{children}</g> : <>{children}</>;
