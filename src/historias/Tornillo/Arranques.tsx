// E141 · hoja de los 3 arranques (puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir; no son escenas del vídeo.
import React from "react";
import { AbsoluteFill, getInputProps } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Escena, type Cam, type O, type Ventana } from "./Escena";
import { cam, ENGANCHE, proy } from "./escena3d";
import { AMA, Cota, Diana, ExpresMini, Gira, Repisa, NAR, Trazo, Lara, Nubes, POSES, ROJO, Rotulo, T, type Pose } from "./comun";
type F = { o: O; v?: (c: Cam) => Ventana; ella?: { x: number; y: number; p: Pose; cara: any; mira?: [number, number]; ultima?: number }; d?: number; t: string[]; col?: string; sub: string; extra?: (c: Cam) => React.ReactNode };
const Cuadro: React.FC<{ f: F }> = ({ f }) => {
  const c = f.o.cam, e = f.ella;
  const lara = e && <Lara cam={c} x={e.x} y={e.y} pose={e.p} cara={e.cara} mira={e.mira} cuerda={(n, m) => { if (e.ultima) { const u = proy([-0.45, e.ultima - 2.75, 0], c); return `M${n.x} ${n.y} C${n.x + m * 0.5} ${n.y + m * 2} ${u.x - m * 1.7} ${u.y - m * 3} ${u.x} ${u.y}`; } return `M${n.x} ${n.y} C${n.x + m * 0.4} ${n.y + m * 1.6} ${n.x - m * 0.9} ${n.y + m * 3} ${n.x - m * 0.5} ${n.y + m * 12}`; }} debajo={e.p.pA && e.p.pB ? <>{[e.p.pA, e.p.pB].map((q, i) => { const w = proy([q[0] + 0.85, q[1] - 0.62, 0], c); return <Repisa key={i} x={w.x} y={w.y} k={w.m} />; })}{ultima()}</> : ultima()} />;
  function ultima() { return e?.ultima ? (() => { const u = proy([-0.45, e.ultima - 2.75, 0], c), b = proy([-0.05, e.ultima, 0], c); return <><Trazo d={`M${u.x} ${u.y} C${u.x + 4} ${u.y + 60} ${u.x - 26} ${u.y + 200} ${u.x - 20} 2000`} w={u.m * 0.115} c={NAR} /><ExpresMini x={b.x} y={b.y} k={b.m} /></>; })() : null; }
  return <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
    <Nubes d={f.d} /><Escena o={f.o} ventana={f.v?.(c)} />
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{lara}{f.extra?.(c)}</svg>
    <Rotulo t={f.t} col={f.col} sub={f.sub} />
  </div>;
};
const PZ = { tornillo: {}, chapa: {} };
const F0 = cam(17, 14.6, [-1.75, 1.35, 0]), LEJ = cam(17, 23, [-2.5, -0.6, 0]);
const HIP = { x: ENGANCHE[0] - 1.2, y: ENGANCHE[1] - 1.35 };
const COL: Pose = { a: POSES.colgada, A: [-0.5, -2.75], altaA: false, cierraB: 0 };
const SUB = { x: -2.45, y: -11.4 }, SUBE: Pose = { a: POSES.sube, dedo: [-0.52, -0.34], ang: 48, B: [-0.15, -5.7], altaA: true, altaB: true, pA: [-0.95, -13.8], pB: [-0.9, -16.3] };
const cerca = (g: number, alto: number, m: number[], p = 6) => cam(g, alto, m, p);
const W0 = (r: number, x = 0.2, y = 0) => (c: Cam): Ventana => { const p = proy([x, y, 0], c); return { x: p.x, y: p.y, r: r * p.m, fantasma: 0.1 }; };
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · ¿Qué hay detrás?", d: "misterio · «¿y eso me aguanta?»", f: [
    { o: { cam: F0, roca: { labio: true }, ...PZ, cinta: true }, ella: { ...HIP, p: COL, cara: "miedo" }, t: ["CUELGAS", "DE ESTO"], sub: "Cuelgas de esto.", extra: (c) => <Diana cam={c} /> },
    { o: { cam: cerca(34, 3.5, [-0.1, -0.05, 0]), roca: { cerca: true }, ...PZ, cinta: true }, t: ["¿QUÉ HAY", "DETRÁS?"], sub: "¿Y qué hay detrás?" },
    { o: { cam: cerca(22, 3.1, [0.02, 0.02, 0]), roca: { cerca: true }, ...PZ, cinta: true }, v: W0(0.36, 0.1), t: ["¿QUÉ HAY", "DETRÁS?"], sub: "En esta," },
    { o: { cam: cerca(13, 2.5, [0.13, 0.1, 0]), roca: { cerca: true }, ...PZ, cinta: true }, v: W0(1.0, 0.2), t: ["SIETE", "CENTÍMETROS"], sub: "siete centímetros de tornillo.", extra: (c) => <Cota cam={c} a={[-0.17, 0, 0]} b={[0.53, 0, 0]} dy={-215} t="7 cm" /> },
    { o: { cam: cerca(15, 16.6, [-2.0, 0.75, 0]), roca: { labio: true }, ...PZ, cinta: true }, v: W0(1.35, 0.5, 0.1), ella: { ...HIP, p: COL, cara: "miedo" }, d: -40, t: ["¿Y ESO", "TE AGUANTA?"], sub: "¿Y eso te aguanta?" }] },
  { n: "B · Esto te tiene que parar. Y gira.", d: "peligro · «¿se va a salir?»", f: [
    { o: { cam: cerca(20, 3.0, [-0.42, 0.02, 0]), roca: { cerca: true }, tornillo: { tuerca: 0.06 }, chapa: { giro: -30, hueco: 0.035 }, mano: { pos: [-2.14, -0.7, 0.12], rot: [0, 0, -80], tipo: "empuja" } }, t: ["ESTO TE TIENE", "QUE PARAR"], sub: "Esto te tiene", extra: (c) => { const p = proy([-0.12, 0, 0], c); return <Gira x={p.x} y={p.y} r={p.m * 0.57} w={20} />; } },
    { o: { cam: cam(17, 38, [-3.2, -7.4, 0]), roca: {}, tornillo: { tuerca: 0.05 }, chapa: { giro: 25, hueco: 0.03 } }, ella: { ...SUB, p: SUBE, cara: "miedo", mira: [-1.2, -17], ultima: -17.1 }, d: -190, t: ["ESTO TE TIENE", "QUE PARAR"], sub: "que parar." },
    { o: { cam: cam(24, 9, [-1.05, -0.95, 0]), roca: {}, tornillo: { tuerca: 0.05 }, chapa: { giro: 30, hueco: 0.03 } }, ella: { ...SUB, p: { ...SUBE, dedo: [-0.44, -0.36], ang: 56 }, cara: "miedo" }, t: ["Y GIRA"], col: ROJO, sub: "Y gira.", extra: (c) => { const p = proy([-0.12, 0, 0], c); return <Gira x={p.x} y={p.y} r={p.m * 0.8} />; } },
    { o: { cam: cerca(25, 3.0, [0, 0, 0]), roca: { cerca: true }, tornillo: { tuerca: 0.06, abre: 0.6 }, chapa: { giro: 24, hueco: 0.035 } }, v: W0(0.36, 0.12), t: ["¿SE VA", "A SALIR?"], sub: "¿Se va a salir?" },
    { o: { cam: cerca(14, 2.4, [0.12, 0.08, 0]), roca: { cerca: true }, tornillo: { tuerca: 0.06, abre: 0.6 }, chapa: { giro: -14, hueco: 0.035 } }, v: W0(0.95, 0.2), t: ["HAY QUE MIRAR", "DENTRO"], sub: "Hay que mirar dentro." }] },
  { n: "C · Mide como tu dedo", d: "choque · «¿cómo que me aguanta eso?»", f: [
    { o: { cam: cerca(10, 2.9, [-0.2, 0.0, 0]), roca: { zc: 0, dentro: true, cerca: true }, ...PZ, mano: { pos: [-1.32, -0.62, 0.2], rot: [0, 0, -85], tipo: "sujeta" } }, d: -60, t: ["MIDE COMO", "TU DEDO"], sub: "Mide como tu dedo." },
    { o: { cam: cerca(10, 2.2, [0.05, 0.02, 0]), roca: { zc: 0, dentro: true, cerca: true }, ...PZ, mano: { pos: [-1.32, -0.62, 0.2], rot: [0, 0, -85], tipo: "sujeta" } }, d: -60, t: ["SIETE", "CENTÍMETROS"], sub: "Siete centímetros.", extra: (c) => <Cota cam={c} a={[-0.17, 0, 0]} b={[0.53, 0, 0]} dy={-265} t="7 cm" /> },
    { o: { cam: cam(17, 15.4, [-1.8, 1.15, 0]), roca: { labio: true }, ...PZ, cinta: true }, ella: { ...HIP, p: COL, cara: "duda" }, t: ["Y CUELGAS", "DE ÉL"], sub: "Y ahora cuelgas de él." },
    { o: { cam: cerca(15, 2.9, [0.12, 0.05, 0]), roca: { cerca: true }, ...PZ, cinta: true }, v: W0(1.0, 0.2), t: ["AQUÍ", "DENTRO"], sub: "Está aquí dentro." },
    { o: { cam: LEJ, roca: { labio: true }, ...PZ, cinta: true }, v: W0(1.35, 0.5, 0.1), ella: { ...HIP, p: COL, cara: "miedo" }, d: -120, t: ["¿CÓMO", "TE AGUANTA?"], sub: "¿Cómo te aguanta?" }] },
];
export const HojaTornillo: React.FC = () => { const solo = (getInputProps() as any).solo as number[] | undefined;
  if (solo) return <AbsoluteFill><Cuadro f={FILAS[solo[0]].f[solo[1]]} /></AbsoluteFill>;
  return <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
    {FILAS.map((r, j) => <React.Fragment key={j}>
      <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AMA, fontSize: 34 }}>· {r.d}</span></div>
      {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
    </React.Fragment>)}
  </AbsoluteFill>; };
