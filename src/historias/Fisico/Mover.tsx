// E108 · el atleta haciendo cada ejercicio con el vaivén v (0–1). Lo usan la apertura y las escenas de cada ejercicio.
import React from "react";
import { Atleta, barra, flexion, superman, enPie, DE_PIE, POSA, COL, S } from "./comun";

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

/** Dibuja el ejercicio. v = fase del movimiento; extra: balanceo (rodillas), ardor (colgado). */
export const Mover: React.FC<{ e: Ejer; v: number; f: number; x?: number; arde?: number; cara?: "esfuerzo" | "normal" | "dolor" | "risa" | "alivio" | "miedo" }> = ({ e, v, f, x = 540, arde = 0, cara }) => {
  if (e === "dominadas") { const b = barra(x, v); return <Atleta detras p={b.p} a={b.a} cara={cara ?? (v > 0.5 ? "esfuerzo" : "normal")} tiembla={v > 0.6 ? Math.sin(f * 2.2) * 2 : 0} />; }
  if (e === "rodillas") { const b = barra(x, 0.05, v); return <Atleta detras p={b.p} a={b.a} cara={cara ?? "esfuerzo"} />; }
  if (e === "colgado") {
    const b = barra(x, 0.02 * Math.sin(f * 0.3)), ab = { x: b.p.x + 10, y: 700 };
    return <g><Arde x={ab.x} y={ab.y} k={arde} f={f} /><Atleta detras p={b.p} a={b.a} cara={cara ?? (arde > 0.5 ? "dolor" : "esfuerzo")} tiembla={arde * Math.sin(f * 2.6) * 3} /></g>;
  }
  if (e === "flexiones") { const fl = flexion(x - 40, v); return <Atleta p={fl.p} a={fl.a} rot={fl.r} cara={cara ?? "esfuerzo"} />; }
  if (e === "superman") { const sm = superman(x - 100, v); return <Atleta detras p={sm.p} a={sm.a} rot={sm.r} cara={cara ?? (v > 0.5 ? "esfuerzo" : "normal")} />; }
  if (e === "posa") return <Atleta p={enPie(x)} a={POSA} cara={cara ?? "risa"} />;
  return <Atleta p={enPie(x)} a={DE_PIE} cara={cara ?? "alivio"} />;
};

/** Cámara: los ejercicios en el suelo se ven más grandes (zoom sobre el suelo). */
export const Camara: React.FC<{ e: Ejer; children: React.ReactNode }> = ({ e, children }) =>
  e === "flexiones" || e === "superman" ? <g transform="translate(540 1500) scale(1.32) translate(-540 -1500)">{children}</g> : <>{children}</>;
