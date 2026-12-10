// E98 · el estudio (Testa y Debû 1997) enseñado como el experimento: de espaldas a una pared con 4 presas que se iluminan
// según la fuerza. Tarea: levantar el pie derecho y subirlo a otra presa.
// ÉL: antes de mover el pie se cuelga de los brazos (manos en rojo intenso, cuerpo hacia la pared, tiembla).
// ELLA: antes de mover el pie lleva la cadera de lado sobre el otro pie (estrategia lateral): manos casi apagadas, pie de apoyo verde.
// En «expertos»: silueta transparente de un experto que hace el mismo gesto y encaja con ella.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Partida } from "../../piezas/kit/Montaje";
import { DeEspaldas, PresaF, type Postura, type Pt, type Aspecto } from "../Michi/Espalda";
import { Camara, Txt, COL, type P } from "./comun";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const lerp = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/** Mismos personajes que de lado: él camiseta roja, ancho; ella verde azulado, delgada, coleta. */
const EL_E: Aspecto = { camiseta: "#C8402E", camisetaS: "#8E2A1F", mallas: "#2B3442", piel: "#E3AD86", pielS: "#C08A63", pelo: "#2A1E16", gato: "#3A3F4B" };
const ELLA_E: Aspecto = { camiseta: "#2FB3A0", camisetaS: "#1F8273", mallas: "#2B3442", piel: "#B9825A", pielS: "#94613E", pelo: "#1E140E", gato: "#3A3F4B" };
const FANT: Aspecto = { camiseta: "#FFFFFF", camisetaS: "#DDE6EE", mallas: "#FFFFFF", piel: "#FFFFFF", pielS: "#DDE6EE", pelo: "#FFFFFF", gato: "#FFFFFF" };

// Las 4 presas + la de destino del pie derecho
const MI = { x: 440, y: 620 }, MD = { x: 650, y: 640 }, PI = { x: 455, y: 1230 }, PD = { x: 630, y: 1210 }, DEST = { x: 680, y: 1090 };
const BASE: Postura = { cad: { x: 545, y: 1000 }, MI, MD, PI, PD };

/** Él: tira de brazos (cadera arriba y a la pared, tiembla) y sube el pie; luego se queda colgado de las manos. u 0–1. */
const movEl = (u: number, f: number): { p: Postura; manos: number; pi: number; pd: number } => {
  const tira = ease(u / 0.35), pie = ease((u - 0.3) / 0.4), afloja = ease((u - 0.8) / 0.2) * 0.3;
  const k = tira * (1 - afloja), arco = Math.sin(Math.PI * pie);
  const p: Postura = { ...BASE, cad: { x: 545, y: 1000 - 48 * k }, PD: { x: PD.x + (DEST.x - PD.x) * pie + 30 * arco, y: PD.y + (DEST.y - PD.y) * pie - 20 * arco }, tiembla: k * Math.sin(f * 2.3) * 3 };
  return { p, manos: 0.35 + 0.65 * k, pi: 0.4 - 0.15 * k, pd: pie > 0.02 && pie < 0.98 ? 0 : pie >= 0.98 ? 0.25 : 0.35 - 0.2 * k };
};
/** Ella: la cadera va de lado sobre el pie izquierdo, sube el pie derecho y la cadera vuelve encima de los dos. u 0–1. */
const movElla = (u: number): { p: Postura; manos: number; pi: number; pd: number } => {
  const lado = ease(u / 0.3), pie = ease((u - 0.3) / 0.35), vuelve = ease((u - 0.7) / 0.3), arco = Math.sin(Math.PI * pie);
  const cad = lerp(lerp({ x: 545, y: 1000 }, { x: 470, y: 990 }, lado), { x: 560, y: 965 }, vuelve);
  const p: Postura = { ...BASE, cad, PD: { x: PD.x + (DEST.x - PD.x) * pie + 30 * arco, y: PD.y + (DEST.y - PD.y) * pie - 20 * arco } };
  const sobreI = lado * (1 - vuelve);
  return { p, manos: 0.25, pi: 0.4 + 0.6 * sobreI, pd: pie > 0.02 && pie < 0.98 ? 0 : pie >= 0.98 ? 0.5 * vuelve + 0.2 : 0.4 * (1 - lado) };
};

/** Presa instrumentada: halo de luz según la fuerza (k 0–1). */
const Luz: React.FC<{ q: Pt; k: number; col: string; r?: number }> = ({ q, k, col, r = 50 }) => k <= 0.03 ? null : (
  <g>
    <circle cx={q.x} cy={q.y + 8} r={r * (1.2 + k)} fill={col} opacity={0.2 * k} />
    <circle cx={q.x} cy={q.y + 8} r={r * (0.7 + 0.5 * k)} fill={col} opacity={0.4 * k} />
  </g>
);
/** Pared de laboratorio: contrachapado claro, rejilla de tuercas, cables de los sensores. */
const Lab: React.FC<{ luces: { q: Pt; k: number }[]; col: string }> = ({ luces, col }) => (
  <g>
    <rect x={-800} y={-400} width={2700} height={2800} fill="#E2CFAE" />
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M${-800 + i * 300} -400 V2400`} stroke="#C7B08B" strokeWidth={4} />)}
    {Array.from({ length: 10 }, (_, i) => <path key={"h" + i} d={`M-800 ${-400 + i * 300} H1900`} stroke="#C7B08B" strokeWidth={4} />)}
    <g fill="#A58E6A">{Array.from({ length: 24 * 30 }, (_, k) => <circle key={k} cx={-300 + (k % 24) * 75} cy={-200 + Math.floor(k / 24) * 75} r={3.5} />)}</g>
    {[MI, MD, PI, PD, DEST].map((q, i) => <path key={i} d={`M${q.x + 20} ${q.y + 26} q${30 + i * 6} 80 ${10 + i * 20} 260`} stroke="#3A3F4B" strokeWidth={5} fill="none" opacity={0.6} />)}
    {luces.map((l, i) => <Luz key={i} q={l.q} k={l.k} col={col} />)}
    <PresaF x={MI.x} y={MI.y} c="#F2F2F2" forma={0} /><PresaF x={MD.x} y={MD.y} c="#F2F2F2" forma={1} />
    {[PI, PD, DEST].map((q, i) => <PresaF key={i} x={q.x} y={q.y + 18} c="#F2F2F2" forma={i % 3} s={0.62} />)}
  </g>
);
const Vista: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <g transform="translate(540 960) scale(1.22) translate(-555 -935)">{children}</g>
  </svg>
);

/** «En un estudio con chicos y chicas que empezaban a escalar, midieron la fuerza que aplicaban en cada presa.
 *  Ellos tiraban más de las manos. Ellas usaban una estrategia más parecida a la de los expertos.» */
export const Experimento: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame();
  const tF = pal("fuerza") ?? Math.round(d * 0.25), tE = pal("ellos") ?? Math.round(d * 0.5), tA = pal("ellas") ?? Math.round(d * 0.72), tX = pal("expertos.") ?? Math.round(d * 0.9);
  const luz = interpolate(f, [tF - 2, tF + 10], [0, 1], cl);
  const uE = interpolate(f, [tE - 4, tE + 40], [0, 1], cl);
  // ella: el gesto al decir «Ellas…» y otra vez, con la silueta del experto, en «expertos»
  const fR = Math.max(tA + 44, tX - 16), uA = f < fR ? interpolate(f, [tA - 4, tA + 40], [0, 1], cl) : interpolate(f, [fR, fR + 40], [0, 1], cl);
  const kX = interpolate(f, [tX - 18, tX - 8], [0, 1], cl);
  const el = movEl(uE, f), ella = movElla(uA), fant = movElla(Math.min(1, uA + 0.06 * (1 - kX)));
  const lucesEl = [{ q: MI, k: el.manos }, { q: MD, k: el.manos }, { q: PI, k: el.pi }, { q: uE > 0.6 ? DEST : PD, k: el.pd }].map((l) => ({ ...l, k: l.k * luz }));
  const lucesElla = [{ q: MI, k: ella.manos }, { q: MD, k: ella.manos }, { q: PI, k: ella.pi }, { q: uA > 0.6 ? DEST : PD, k: ella.pd }].map((l) => ({ ...l, k: l.k * luz }));
  const izq = <Vista><Lab luces={lucesEl} col={COL.rojo} /><DeEspaldas p={el.p} a={EL_E} fino={1.35} /></Vista>;
  const der = (
    <Vista>
      <Lab luces={lucesElla} col={COL.verde} />
      {kX > 0 && <g opacity={0.6 * kX} style={{ filter: "drop-shadow(0 0 10px #fff)" }}><DeEspaldas p={fant.p} a={FANT} fino={1.1} /></g>}
      <DeEspaldas p={ella.p} a={ELLA_E} fino={0.6} coleta />
    </Vista>
  );
  return (
    <Camara d={d} entrada={false} empuje={0.02}>
      <Partida izq={izq} der={der} rotulos={["ELLOS", "ELLAS"]} sellos={false} top={1660} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g opacity={interpolate(f, [2, 10], [0, 1], cl)}><rect x={200} y={410} width={680} height={96} rx={48} fill="#0B1624" opacity={0.85} /><Txt x={540} y={476} t="PRINCIPIANTES · 10–15 AÑOS" tam={44} col="#fff" /></g>
        <Txt x={270} y={1600} t="TIRA DE BRAZOS" tam={44} col={COL.rojo} o={interpolate(f, [tE + 6, tE + 12], [0, 1], cl)} />
        <Txt x={810} y={1600} t="CADERA SOBRE EL PIE" tam={40} col={COL.verde} o={interpolate(f, [tA + 6, tA + 12], [0, 1], cl) * (1 - kX)} />
        <g opacity={kX}><rect x={570} y={1520} width={480} height={110} rx={24} fill="#fff" stroke={COL.verde} strokeWidth={8} /><Txt x={810} y={1568} t="PARECIDO A" tam={38} col={COL.verde} /><Txt x={810} y={1612} t="LOS EXPERTOS" tam={38} col={COL.verde} /></g>
      </svg>
    </Camara>
  );
};
void AbsoluteFill;
