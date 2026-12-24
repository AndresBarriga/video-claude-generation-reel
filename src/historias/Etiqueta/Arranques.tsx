// E140 · Hoja de los 3 arranques (puerta 1): 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { camara } from "../Vertigo/mundo";
import { Paisaje } from "./Paisaje";
import { AM, T } from "./piezas";
import { FILAS, type F } from "./planos";
export const Cuadro: React.FC<{ f: F }> = ({ f }) => {
  const c = camara(f.cam);
  return <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", background: T }}>
    {f.sitio && <Paisaje cam={f.cam} sitio={f.sitio} blur={f.blur} />}
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><defs><filter id="vt-b"><feGaussianBlur stdDeviation="9" /></filter><filter id="et-b"><feGaussianBlur stdDeviation="7" /></filter><linearGradient id="et-t" x2="0" y2="1"><stop stopColor={T} stopOpacity=".5" /><stop offset="1" stopColor={T} stopOpacity="0" /></linearGradient></defs>
      {f.m(c, f.cam)}<rect width={1080} height={620} fill="url(#et-t)" /></svg>
    <div style={{ position: "absolute", top: 225, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: f.tam ?? 112, lineHeight: 1, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col ?? AM : "#fff" }}>{l}</div>)}</div>
    <div style={{ position: "absolute", top: 246 + f.t.length * (f.tam ?? 112), width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 58, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
  </div>;
};
/** Hoja de arranques: tres filas de cinco planos, o uno solo. La usan «Siete caídas» (aparcada) y «¿Esto es trampa?». */
export const Hoja: React.FC<{ filas: typeof FILAS; solo?: number }> = ({ filas: FILAS, solo }) => solo !== undefined ? <Cuadro f={FILAS[Math.floor(solo / 5)].f[solo % 5]} /> : (
  <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
    <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
    {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
  </React.Fragment>)}</AbsoluteFill>
);
export const HojaEtiqueta: React.FC<{ solo?: number }> = ({ solo }) => <Hoja filas={FILAS} solo={solo} />;
