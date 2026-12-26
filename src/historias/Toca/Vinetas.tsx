// Viñetas del momento cero (E144): cómo se va a ver. Solo para acordarlo con Andrés antes de animar.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Esc, Quien3, Motas, vuela, pasa } from "./Cero";
import { META, T, AM, RO, VE } from "./sala";
type V = { t: string; d: string; z: [number, number, number]; m: React.ReactNode; km?: string; c?: string };
/** Marcas de magnesio: una cada misma fracción de segundo; arriba se juntan porque frena. */
const Marcas: React.FC<{ x: number; n: number; y?: number; c?: string }> = ({ x, n, y = META + 20, c = "#fff" }) => <g stroke={c} strokeLinecap="round">{[330, 229, 147, 82, 37, 9, 0].slice(0, n).map((d, i) => <path key={d} d={`M${x - 190 - 44} ${y + d} h70 M${x + 164} ${y + d} h70`} strokeWidth={13} opacity={0.35 + 0.1 * i} />)}</g>;
const Cuadro: React.FC<{ f: V }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 1080) scale(${f.z[2]}) translate(${-f.z[0]} ${-f.z[1]})`}>{f.m}</g></svg>
  {f.km && <div style={{ position: "absolute", top: 230, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, color: f.c ?? "#fff", WebkitTextStroke: `26px ${T}`, paintOrder: "stroke fill", fontSize: f.km === "0" ? 330 : 220, lineHeight: 0.95 }}>{f.km}<span style={{ fontSize: 80 }}> km/h</span></div>}
</div>;
const X = 540;
const Cero: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => <g transform={`translate(${x} ${y})`}><circle r={36} fill={T} stroke={c} strokeWidth={9} /><text y={17} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={48} fill="#fff">0</text></g>;
const Fila: V[] = [
  { t: "1 · Sube y frena", d: "marcas cada vez más juntas", km: "10", z: [X, 860, 1.2], m: <Esc><Marcas x={X} n={3} y={META + 20} /><Quien3 q="el" p={vuela(X, 147)} g="esfuerzo" /></Esc> },
  { t: "2 · Casi parado", d: "el contador se desploma", km: "2", z: [X, 850, 1.25], m: <Esc><Marcas x={X} n={6} /><Quien3 q="el" p={vuela(X, 9)} g="esfuerzo" /></Esc> },
  { t: "3 · CERO", d: "todo se congela, silencio", km: "0", c: AM, z: [X + 10, 830, 1.3], m: <Esc az={36} noche={0.45}><Quien3 q="el" p={vuela(X, 0)} az={36} /><Motas x={X} az={36} x0={540} /></Esc> },
  { t: "4 · La cámara gira", d: "solo le tocan las yemas", km: "0", c: AM, z: [500, 800, 1.45], m: <Esc az={76} noche={0.45}><Quien3 q="el" p={vuela(X, 0)} az={76} /><Motas x={X} az={76} x0={540} /></Esc> },
  { t: "5 · Ella: aún sube", d: "misma presa, misma altura", km: "7", c: VE, z: [500, 770, 1.45], m: <Esc az={76} noche={0.45}><Quien3 q="ella" p={pasa(X)} az={76} /><Motas x={X} az={76} x0={540} n={30} /></Esc> },
  { t: "6 · Los dos ceros", d: "rojo, el de él; verde, el de ella", z: [500, 620, 1.75], m: <Esc az={76} noche={0.45}><Quien3 q="ella" p={pasa(X)} az={76} />
    <path d={`M150 ${META - 14} H600`} stroke={RO} strokeWidth={8} strokeDasharray="24 14" /><path d={`M150 ${META - 94} H600`} stroke={VE} strokeWidth={8} strokeDasharray="24 14" />
    <g fill="none" stroke={VE} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="2 14"><path d={`M448 ${META - 22} q-16 -54 26 -72 q34 -6 34 22 q0 30 -22 50`} /></g>
    <Cero x={246} y={META - 6} c={RO} /><Cero x={246} y={META - 102} c={VE} /><path d={`M330 ${META - 26} V${META - 82} M312 ${META - 66} L330 ${META - 84} L348 ${META - 66}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none" /></Esc> },
];
export const VinetasCero: React.FC = () => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
  {Fila.map((f, i) => { const x = 24 + (i % 3) * 560, y = 20 + Math.floor(i / 3) * 1080; return <div key={i} style={{ position: "absolute", left: x, top: y, width: 536 }}>
    <div style={{ color: "#fff", fontSize: 42, fontWeight: 800 }}>{f.t}</div><div style={{ color: AM, fontSize: 29, fontWeight: 800, marginBottom: 12 }}>{f.d}</div>
    <div style={{ width: 536, height: 930, overflow: "hidden", borderRadius: 18 }}><div style={{ transform: "scale(.4963)", transformOrigin: "0 0" }}><Cuadro f={f} /></div></div></div>; })}
</AbsoluteFill>;
