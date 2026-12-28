// Hoja de arranques (puerta 1): filas de 5 fotogramas a tamaño de móvil. Compartida por E147 y E148.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../tema";
export const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C", VE = "#3FD07F";
/** z = [centro x, centro y, zoom] del mundo; el centro cae en (540, 1130). */
export type F = { t: string[]; col?: string; sub: string; z?: [number, number, number]; m: React.ReactNode; encima?: React.ReactNode; tam?: number };
export type Fila = { n: string; d: string; f: F[]; s?: string[] };
const Cuadro: React.FC<{ f: F }> = ({ f }) => { const z = f.z ?? [540, 1130, 1]; return <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 1130) scale(${z[2]}) translate(${-z[0]} ${-z[1]})`}>{f.m}</g>{f.encima}</svg>
  <div style={{ position: "absolute", top: 215, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: f.tam ?? 112, lineHeight: 1, color: "#fff", WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col ?? AM : undefined }}>{l}</div>)}</div>
  <div style={{ position: "absolute", top: 1640, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 56, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
</div>; };
export const HojaFilas: React.FC<{ filas: Fila[] }> = ({ filas }) => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
  {filas.map((r, j) => <React.Fragment key={j}>
    <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
    {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>{(r.s ?? ["0 s", "1 s", "2 s", "3 s", "5 s"])[i]}</div></div>)}
  </React.Fragment>)}
</AbsoluteFill>;
/** Flecha dibujada a mano, de a hacia b. */
export const Flecha: React.FC<{ a: [number, number]; b: [number, number]; c?: string; w?: number; curva?: number }> = ({ a, b, c = AM, w = 16, curva = 0.25 }) => {
  const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * curva, my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * curva, an = Math.atan2(b[1] - my, b[0] - mx), p = (q: number) => `${b[0] - Math.cos(an + q) * w * 3.2} ${b[1] - Math.sin(an + q) * w * 3.2}`;
  const d = `M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]} M${p(0.6)} L${b[0]} ${b[1]} L${p(-0.6)}`;
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={T} strokeWidth={w * 2.1} /><path d={d} stroke={c} strokeWidth={w} /></g>;
};
export const Aro: React.FC<{ x: number; y: number; r: number; c?: string; n?: string; w?: number }> = ({ x, y, r, c = AM, n, w = 11 }) => <g><circle cx={x} cy={y} r={r} fill="none" stroke={T} strokeWidth={w * 2} /><circle cx={x} cy={y} r={r} fill="none" stroke={c} strokeWidth={w} />{n && <g transform={`translate(${x + r * 0.8} ${y - r * 0.8})`}><circle r={w * 3} fill={c} stroke={T} strokeWidth={w * 0.6} /><text y={w * 1.3} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={w * 3.8} fill={T}>{n}</text></g>}</g>;
