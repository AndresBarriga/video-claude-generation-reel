// E108 · el atleta haciendo cada ejercicio con el vaivén v (0–1). Lo usan la apertura y las escenas de cada ejercicio.
import React from "react";
import { Atleta, barra, flexion, superman, COL, S, BARRA, SUELO } from "./comun";
import { Frontal, type Musculo } from "./Frontal";
import { Rayos } from "./Rayos";

export type Ejer = "dominadas" | "rodillas" | "flexiones" | "superman" | "colgado" | "descanso" | "posa" | "colgadas" | "travesia";
export const ETIQUETA: Record<Ejer, string> = { dominadas: "DOMINADAS", rodillas: "ELEVACIONES", flexiones: "FLEXIONES", superman: "SUPERMANS", colgado: "COLGADO", descanso: "DESCANSO", posa: "ESCALADOR", colgadas: "COLGADAS 7:3", travesia: "TRAVESÍA" };
export const conBarra = (e: Ejer) => e === "dominadas" || e === "rodillas" || e === "colgado";
export const conRegleta = (e: Ejer) => e === "colgadas";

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
export const Mover: React.FC<{ e: Ejer; v: number; f: number; x?: number; arde?: number; apoya?: number; cara?: "esfuerzo" | "normal" | "dolor" | "risa" | "alivio" | "miedo" }> = ({ e, v, f, x = 540, arde = 0, apoya = 0, cara }) => {
  if (e === "dominadas") return <FrenteBarra x={x} sube={v} f={f} cara={cara ?? (v > 0.5 ? "esfuerzo" : "normal")} rojo={["dorsal", "biceps"]} tiembla={v > 0.6 ? Math.sin(f * 2.2) * 2 : 0} />;
  if (e === "colgado") return <g>
    <FrenteBarra x={x} sube={0.02 * Math.sin(f * 0.3)} f={f} cara={cara ?? (arde > 0.5 ? "dolor" : "esfuerzo")} rojo={["antebrazo"]} tiembla={arde * Math.sin(f * 2.6) * 3} />
    {[-1, 1].map((l) => <Arde key={l} x={x + l * 96 * S} y={BARRA + 60} k={arde} f={f + l * 7} />)}
  </g>;
  if (e === "colgadas") {
    // v < 0,7 colgado (7 s) · v ≥ 0,7 suelta y sacude las manos (3 s)
    if (apoya > 0.5) { const y = BARRA + 178 * S, by = BARRA + 4; return <Frontal x={x} y={y} s={S} mi={{ x: x - 110 * S, y: by }} md={{ x: x + 110 * S, y: by }} rodillas={0.35} cara={cara ?? "esfuerzo"} rojo={["antebrazo"]} f={f} />; }
    if (v < 0.7) return <g>
      <FrenteBarra x={x} sube={0.02 * Math.sin(f * 0.3)} f={f} cara={cara ?? (arde > 0.5 ? "dolor" : "esfuerzo")} rojo={["antebrazo"]} tiembla={(0.3 + arde) * Math.sin(f * 2.6) * 2} />
      {[-1, 1].map((l) => <Arde key={l} x={x + l * 96 * S} y={BARRA + 60} k={arde} f={f + l * 7} />)}
    </g>;
    const y = SUELO - 140 * S, sac = Math.sin(f * 1.6) * 14;
    return <Frontal x={x} y={y} s={S} mi={{ x: x - 70 * S, y: y - 20 * S + sac }} md={{ x: x + 70 * S, y: y - 20 * S - sac }} cara={cara ?? "alivio"} f={f} />;
  }
  if (e === "travesia") {
    // De frente, colgada de la pared con los pies en presas y el suelo lejos; se desplaza de lado: primero cruza la cadera,
    // luego la mano de delante va a la siguiente presa en arco, la otra la sigue; la cadera baja y sube con cada paso.
    const H = (i: number) => ({ x: 120 + i * 170, y: 770 + ((i * 37) % 3) * 22 });
    const u = v, m = Math.floor(u), r = u - m, ez = (q: number) => { const z = Math.max(0, Math.min(1, q)); return z * z * (3 - 2 * z); };
    const lp = (a: { x: number; y: number }, b: { x: number; y: number }, q: number) => ({ x: a.x + (b.x - a.x) * q, y: a.y + (b.y - a.y) * q - 55 * Math.sin(Math.PI * q) });
    const md = r < 0.5 ? lp(H(m + 1), H(m + 2), ez(r * 2)) : H(m + 2), mi = r < 0.5 ? H(m) : lp(H(m), H(m + 1), ez((r - 0.5) * 2));
    const hx = (mi.x + md.x) / 2 + 26 * Math.sin(r * Math.PI * 2), hy = Math.max(mi.y, md.y) + 430 - 26 * Math.sin(r * Math.PI), dx = 540 - hx;
    const COLS = ["#E5484D", "#2FB36B", "#F2C230", "#3D7BE0", "#8E7CC3"];
    return <g transform={`translate(${dx} 0)`}>
      <rect x={-600} y={0} width={9000} height={1760} fill="#D9E4E8" />
      {Array.from({ length: 26 }, (_, i) => <line key={"p" + i} x1={-600 + i * 360} y1={0} x2={-600 + i * 360} y2={SUELO} stroke="#C3D1D6" strokeWidth={5} />)}
      {[480, 960].map((y) => <line key={y} x1={-600} y1={y} x2={8400} y2={y} stroke="#C3D1D6" strokeWidth={5} />)}
      {Array.from({ length: 220 }, (_, i) => <circle key={"t" + i} cx={-560 + (i % 55) * 160} cy={260 + Math.floor(i / 55) * 300} r={5} fill="#B3C3C9" />)}
      <rect x={-600} y={1760} width={9000} height={300} fill="#B9553A" /><rect x={-600} y={1760} width={9000} height={16} fill="#D06A4C" />
      {Array.from({ length: 60 }, (_, i) => <ellipse key={"d" + i} cx={-500 + i * 140 + (i % 3) * 30} cy={1500 + ((i * 41) % 5) * 45} rx={20 + (i % 3) * 6} ry={13} fill={COLS[(i + 1) % 5]} opacity={0.45} />)}
      {Array.from({ length: 50 }, (_, i) => { const q = H(i); return <g key={i}>
        <ellipse cx={q.x} cy={q.y - 6} rx={40} ry={26} fill={COLS[i % 5]} stroke="#14213A" strokeWidth={5} />
        <ellipse cx={q.x - 8} cy={q.y - 14} rx={14} ry={6} fill="#fff" opacity={0.45} />
        <ellipse cx={120 + i * 85} cy={1420 + (i % 2) * 14} rx={26} ry={15} fill={COLS[(i + 2) % 5]} stroke="#14213A" strokeWidth={4} />
      </g>; })}
      <Frontal x={hx} y={hy} s={S} mi={mi} md={md} rodillas={0.5} abre={0.85} cara={cara ?? (arde > 0.5 ? "esfuerzo" : "normal")} f={f} rojo={arde > 0.4 ? ["antebrazo"] : []} tiembla={arde > 0.6 ? Math.sin(f * 2.4) * 2 : 0} />
      {[-1, 1].map((l) => <Arde key={l} x={hx + l * 80 * S} y={hy - 300} k={Math.max(0, arde - 0.5) * 2} f={f + l * 7} />)}
    </g>;
  }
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
