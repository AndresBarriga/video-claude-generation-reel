// E135 · capa de pantalla: número de grados gigante, barra ESFUERZO DE BRAZOS (sin cifra) y fichas de los tres gestos.
import React from "react";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { c01, pop } from "./comun";
import { colEsf } from "./comun";

const borde = (w: number) => ({ WebkitTextStroke: `${w}px #0D1226`, paintOrder: "stroke fill" as const });
export const Grados: React.FC<{ g: number; k?: number; top?: number; tam?: number; c?: string; left?: number; ancho?: number }> = ({ g, k = 20, top = 360, tam = 300, c, left = 0, ancho = 1080 }) => {
  const v = Math.max(0, Math.round(g)), e = 1 + 0.28 * Math.max(0, 1 - k / 7);
  return <div style={{ position: "absolute", top, left, width: ancho, textAlign: "center", transform: `scale(${e})`, fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1, letterSpacing: -6, color: c ?? (v >= 38 ? "#FF5B45" : v >= 24 ? "#FF9D3D" : v >= 10 ? "#FFD23F" : "#fff"), ...borde(tam / 13) }}>{v}°</div>;
};
export const Barra: React.FC<{ v: number; late?: number; o?: number; top?: number }> = ({ v, late = 0, o = 1, top = 1395 }) => (
  <div style={{ position: "absolute", top, left: 140, width: 800, boxSizing: "border-box", opacity: o, background: "rgba(13,18,38,.93)", borderRadius: 30, padding: "20px 34px 28px", transform: `scale(${1 + 0.03 * late})`, boxShadow: `0 0 0 ${5 + 5 * late}px ${colEsf(v)}` }}>
    <div style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 40, letterSpacing: 2, color: "#fff", marginBottom: 14 }}>ESFUERZO DE BRAZOS</div>
    <div style={{ height: 44, borderRadius: 22, background: "#2C3555", overflow: "hidden" }}><div style={{ width: `${c01(v) * 100}%`, height: "100%", borderRadius: 22, background: colEsf(v) }} /></div>
  </div>
);
/** Ficha con candado-número. */
export const Ficha: React.FC<{ n: number; t: string; k: number; top?: number }> = ({ n, t, k, top = 1215 }) => { const e = pop(k); return e <= 0 ? null : (
  <div style={{ position: "absolute", top, width: "100%", display: "flex", justifyContent: "center", transform: `scale(${e})` }}><div style={{ display: "flex", alignItems: "center", gap: 24, background: "#0D1226", borderRadius: 60, padding: "12px 44px 12px 14px", boxShadow: "0 0 0 6px #35B871" }}>
    <div style={{ width: 92, height: 92, borderRadius: 46, background: "#35B871", color: "#fff", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 64, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
    <div style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 72, color: "#fff", whiteSpace: "nowrap" }}>{t}</div></div></div>); };
/** Progreso 1 · 2 · 3 (columna pequeña a la izquierda). */
export const Progreso: React.FC<{ n: number; k?: number }> = ({ n, k = 20 }) => (
  <div style={{ position: "absolute", top: 640, left: 74, display: "flex", flexDirection: "column", gap: 18 }}>{[1, 2, 3].map((i) => { const si = i <= n, e = i === n && k >= 0 ? pop(k) || 0.6 : 1; return <div key={i} style={{ width: 84, height: 84, borderRadius: 42, transform: `scale(${e})`, background: si ? "#35B871" : "rgba(13,18,38,.8)", boxShadow: "0 0 0 5px #0D1226", color: si ? "#fff" : "#8D97BA", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>{si ? "✓" : i}</div>; })}</div>
);
export const Rotulo: React.FC<{ t: string; k: number; top?: number; tam?: number; c?: string }> = ({ t, k, top = 430, tam = 130, c = "#fff" }) => { const e = pop(k); return e <= 0 ? null : <div style={{ position: "absolute", top, width: "100%", textAlign: "center", transform: `scale(${e})`, fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1.02, color: c, whiteSpace: "pre-line", ...borde(tam / 9) }}>{t}</div>; };
