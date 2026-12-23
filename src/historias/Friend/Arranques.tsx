// E130 · hoja de los 3 arranques (puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Espalda, type Gesto, type Postura } from "../Giro/Espalda";
import { Escena, type Cam, type O } from "./Escena";
import { proy, TALLO } from "./escena3d";
import { Trazo, Valle } from "./comun";
const T = "#141B26", ML = 403, C0 = { x: 0, y: 0 }, NAR = "#FF6A1F";
const P: Record<string, Postura> = {
  cuelga: { cadera: C0, incl: 0, manoD: { x: 165, y: 10 }, dirD: 75, manoI: { x: -165, y: 5 }, dirI: 105, pieD: { x: 150, y: 205 }, pieI: { x: -135, y: 235 }, codoD: -1, codoI: 1, mira: -1 },
  sentada: { cadera: C0, incl: 30, manoD: { x: 205, y: 60 }, dirD: 80, manoI: { x: -95, y: 55 }, dirI: 120, pieD: { x: 95, y: 285 }, pieI: { x: -165, y: 215 }, codoD: 1, codoI: 1, mira: -1 },
  sube: { cadera: C0, incl: 3, manoD: { x: 22, y: -420 }, manoI: { x: -125, y: -315 }, pieD: { x: 120, y: 225 }, pieI: { x: -85, y: 330 }, codoD: 1, codoI: -1, mira: 1 },
  resbala: { cadera: C0, incl: -9, manoD: { x: 20, y: -405 }, manoI: { x: -190, y: -300 }, pieD: { x: 170, y: 280 }, pieI: { x: -60, y: 345 }, codoD: 1, codoI: -1, mira: 1 },
  cae: { cadera: C0, incl: -16, manoD: { x: 185, y: -330 }, manoI: { x: -235, y: -250 }, pieD: { x: 175, y: 205 }, pieI: { x: -40, y: 315 }, codoD: 1, codoI: -1, mira: 1 },
  duda: { cadera: C0, incl: 2, manoD: { x: 130, y: -350 }, manoI: { x: -150, y: -330 }, pieD: { x: 120, y: 265 }, pieI: { x: -115, y: 300 }, codoD: 1, codoI: -1, mira: 1 },
  suelta: { cadera: C0, incl: 0, manoD: { x: 8, y: -385 }, manoI: { x: -150, y: -330 }, pieD: { x: 135, y: 225 }, pieI: { x: -125, y: 265 }, codoD: 1, codoI: -1, mira: 1 },
};
/** Quien escala: cadera en (x, y) dm sobre la pared. `cinta`: unida al friend; `cuerda`: "abajo" (al asegurador) o "friend" (pasa por el friend). */
type E = { x: number; y: number; p: string; g: Gesto; cinta?: number; cuerda?: "abajo" | "friend"; comba?: number };
type F = { o: O; e?: E; fondo?: number; t: string[]; col?: string; sub: string; extra?: (c: Cam) => React.ReactNode };
const Cuadro: React.FC<{ f: F }> = ({ f }) => {
  const c = f.o.cam, e = f.e, q = e && proy([e.x, e.y, 1.6], c), s = q ? (q.m * 10) / ML : 1, l = proy(TALLO(1), c), k = l.m;
  const mos = proy([0, TALLO(1)[1] - 1.7, 0.5], c), pie = proy([-0.6, -60, 1.2], c);
  return (
    <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
      <Valle d={f.fondo ?? 0} /><Escena o={f.o} />
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {q && e!.cinta && <Trazo w={k * 0.17} c="#2F7DE0" d={`M${l.x} ${l.y + k * 0.15} Q${(l.x + q.x) / 2 - e!.cinta! * k} ${(l.y + q.y) / 2 + e!.cinta! * k} ${q.x} ${q.y - 20 * s}`} />}
        {q && e!.cuerda === "abajo" && <Trazo w={k * 0.12} c={NAR} d={`M${q.x} ${q.y} C${q.x - k * 1.5} ${q.y + k * 7} ${pie.x + k} ${q.y + k * 10} ${pie.x} ${pie.y}`} />}
        {q && e!.cuerda === "friend" && <><Trazo w={k * 0.17} c="#2F7DE0" d={`M${l.x} ${l.y + k * 0.15} L${mos.x} ${mos.y - k * 0.3}`} /><ellipse cx={mos.x} cy={mos.y} rx={k * 0.3} ry={k * 0.48} fill="none" stroke={T} strokeWidth={k * 0.2} /><ellipse cx={mos.x} cy={mos.y} rx={k * 0.3} ry={k * 0.48} fill="none" stroke="#DDE3EA" strokeWidth={k * 0.1} />
          <Trazo w={k * 0.12} c={NAR} d={`M${q.x} ${q.y} C${q.x - k * (e!.comba ?? 0) * 1.2} ${(q.y + mos.y) / 2 + k * (e!.comba ?? 0)} ${mos.x + k * (e!.comba ?? 0) * 1.4} ${mos.y + k * (e!.comba ?? 0) * 0.5} ${mos.x} ${mos.y + k * 0.36} Q${mos.x - k * 0.5} ${mos.y + k * 4} ${pie.x} ${pie.y}`} /></>}
        {f.extra?.(c)}
        {q && <g transform={`translate(${q.x} ${q.y}) scale(${s})`}><Espalda p={P[e!.p]} gesto={e!.g} sombra={e!.p !== "cae"} /><g transform={`rotate(${P[e!.p].incl})`} stroke="#C2338A" strokeLinecap="round" fill="none"><path d="M-60 -46 H-34 M34 -46 H60" strokeWidth={26} /><path d="M-44 -38 Q-40 4 -62 40 M44 -38 Q40 4 62 40" strokeWidth={11} /></g></g>}
      </svg>
      <div style={{ position: "absolute", top: 215, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 112, lineHeight: 1, color: "#fff", WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((x, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col ?? "#FFC83D" : "#fff" }}>{x}</div>)}</div>
      <div style={{ position: "absolute", top: 232 + f.t.length * 112, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 60, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
    </div>
  );
};
const F0: Cam = { pos: [5, -3, 38], mira: [1.4, -3.9, 0] }, MED: Cam = { pos: [8, -3, 50], mira: [1.3, -4.8, 0] }, GEN: Cam = { pos: [20, 6, 92], mira: [2.2, -9.4, 0] };
const CERCA: Cam = { pos: [1.4, -0.7, 9.6], mira: [0, -0.55, -0.3] }, TIRA = [[0, -4, 1.02], [0, -8, 1.06]], GAT: Cam = { pos: [1.9, -0.9, 10.4], mira: [0.15, -0.8, 0] };
const diana = (c: Cam) => { const p = proy([0, -0.75, -0.2], c); return <g fill="none"><circle cx={p.x} cy={p.y} r={p.m * 1.75} stroke={T} strokeWidth={20} /><circle cx={p.x} cy={p.y} r={p.m * 1.75} stroke="#FFC83D" strokeWidth={10} /></g>; };
const MOSQ = [0, -4.25, 1.0], TENSA = [[-0.25, -9, 1.2], [-0.12, -6, 1.12], [-0.08, -4.75, 1.02], [0, -4.62, 0.98], [0.08, -4.75, 1.02], [0.12, -6, 1.12], [0.3, -9, 1.3]];
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Ochenta kilos no. Dos dedos sí.", d: "comparación · «¿por qué?»", f: [
    { o: { cam: F0, lejos: true, friend: {} }, e: { x: 0.1, y: -7.2, p: "sentada", g: "normal", cinta: 0.001, cuerda: "abajo" }, t: ["80 KILOS", "Y NO SALE"], sub: "Ochenta kilos colgando", extra: diana },
    { o: { cam: CERCA, friend: { cinta: TIRA } }, t: ["80 KILOS", "Y NO SALE"], sub: "y no sale." },
    { o: { cam: GEN, lejos: true, friend: {} }, e: { x: 0.2, y: -11.6, p: "duda", g: "normal", cinta: 1.6, cuerda: "abajo" }, fondo: -60, t: ["SIN PESO…"], sub: "Le quitas el peso," },
    { o: { cam: GAT, friend: { cierra: 0.35 }, mano: true }, t: ["CON DOS", "DEDOS"], sub: "y con dos dedos…" },
    { o: { cam: GAT, friend: { cierra: 1, fuera: [0.7, -0.6, 1.5], rz: -14 }, mano: true }, t: ["SALE", "¿POR QUÉ?"], sub: "sale. ¿Por qué?" }] },
  { n: "B · ¿Aguanta?", d: "peligro · «¿se va a salir?»", f: [
    { o: { cam: { pos: [9, 10, 58], mira: [1.6, 9.6, 0] }, lejos: true, friend: {} }, e: { x: 0, y: 6.4, p: "sube", g: "esfuerzo", cuerda: "friend", comba: 0.4 }, t: ["NO HAY", "CHAPAS"], sub: "Aquí no hay chapas." },
    { o: { cam: CERCA, friend: { cinta: [[0, -3.8, 1]], mosq: MOSQ } }, t: ["SOLO", "ESTO"], sub: "Solo esto." },
    { o: { cam: { pos: [9, 10, 58], mira: [1.6, 9.6, 0] }, lejos: true, friend: {} }, e: { x: 0, y: 6.1, p: "resbala", g: "miedo", cuerda: "friend", comba: 0.7 }, t: ["SOLO", "ESTO"], sub: "Metido en una grieta." },
    { o: { cam: { pos: [8, 3, 50], mira: [1.7, 2.2, 0] }, lejos: true, friend: {} }, e: { x: 2.7, y: 0.8, p: "cae", g: "miedo", cuerda: "friend", comba: 2.2 }, t: ["¿AGUANTA?"], sub: "Y se acaba de caer." },
    { o: { cam: { pos: [-2.4, -2.6, 13], mira: [0, -1.35, -0.1] }, friend: { cinta: [[0, -3.8, 1]], mosq: MOSQ, cuerda: TENSA } }, t: ["¿AGUANTA?"], sub: "¿Aguanta?" }] },
  { n: "C · ¿Te colgarías de esto?", d: "decisión · «¿qué haría yo?»", f: [
    { o: { cam: MED, lejos: true, friend: {} }, e: { x: 0.2, y: -11.6, p: "duda", g: "miedo", cinta: 1.3, cuerda: "abajo" }, t: ["¿TE COLGARÍAS", "DE ESTO?"], sub: "¿Te colgarías de esto?" },
    { o: { cam: GAT, friend: { cierra: 0.8 }, mano: true }, t: ["¿TE COLGARÍAS", "DE ESTO?"], sub: "Lo metes en la grieta," },
    { o: { cam: CERCA, friend: {} }, t: ["SIN CLAVO", "NI TORNILLO"], sub: "lo sueltas, y ya está." },
    { o: { cam: MED, lejos: true, friend: {} }, e: { x: 0.2, y: -12.4, p: "suelta", g: "miedo", cinta: 0.5, cuerda: "abajo" }, t: ["SIN CLAVO", "NI TORNILLO"], sub: "Sin clavo ni tornillo." },
    { o: { cam: GEN, lejos: true, friend: {} }, e: { x: 0.2, y: -12.4, p: "suelta", g: "miedo", cinta: 0.5, cuerda: "abajo" }, fondo: -60, t: ["¿SUELTAS", "LAS MANOS?"], sub: "¿Sueltas las manos?" }] },
];
export const HojaFriend: React.FC = () => (
  <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
    {FILAS.map((r, j) => <React.Fragment key={j}>
      <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: "#FFC83D", fontSize: 34 }}>· {r.d}</span></div>
      {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
    </React.Fragment>)}
  </AbsoluteFill>
);
