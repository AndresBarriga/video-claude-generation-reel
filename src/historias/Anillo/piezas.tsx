// E139 «El anillo» · piezas comunes: titular, fuente en pantalla, sello, sacudida y encuadre.
import React from "react";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { AMA, cl, rebote, T } from "../Friend/comun";
export { AMA, cl, L, Placa, rebote, sv, T, tr } from "../Friend/comun";
export const ROJO = "#FF5A4F", VERDE = "#3DD68C", CIAN = "#27E0C8", CREMA = "#EFE0C8";
/** Titular del gancho y del cierre: hace de subtítulo. */
export const Tit: React.FC<{ l: string[]; k?: number; col?: string; tam?: number }> = ({ l, k = 1, col = AMA, tam = 116 }) => <div style={{ position: "absolute", top: 225, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill", transform: `scale(${0.88 + 0.12 * rebote(k)})`, opacity: Math.max(0.5, cl(k * 3)) }}>{l.map((x, i) => <div key={i} style={{ color: i === l.length - 1 ? col : "#fff" }}>{x}</div>)}</div>;
export const Fuente: React.FC<{ l: string[]; k?: number; y?: number }> = ({ l, k = 1, y = 1500 }) => k <= 0 ? null : <div style={{ position: "absolute", top: y, left: 90, right: 90, textAlign: "center", opacity: cl(k * 2) }}><span style={{ display: "inline-block", fontFamily: fuenteTexto, fontWeight: 700, fontSize: 34, lineHeight: 1.25, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 16, padding: "8px 24px" }}>{l.map((x, i) => <div key={i}>{x}</div>)}</span></div>;
export const Sello: React.FC<{ x: number; y: number; k: number; ok: boolean; r?: number }> = ({ x, y, k, ok, r = 78 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${(rebote(k) * r) / 78})`} strokeLinecap="round" strokeLinejoin="round"><circle r={78} fill={ok ? VERDE : ROJO} stroke={T} strokeWidth={12} /><path d={ok ? "M-34 4 L-8 30 L38 -26" : "M-28 -28 L28 28 M28 -28 L-28 28"} fill="none" stroke="#fff" strokeWidth={20} /></g>;
/** Sacudida que se apaga. */
export const sac = (f: number, f0: number, a: number, d = 14) => (f < f0 || f > f0 + d ? 0 : Math.sin((f - f0) * 2.2) * a * (1 - (f - f0) / d));
export const Mueve: React.FC<{ x?: number; y?: number; s?: number; ox?: number; oy?: number; children: React.ReactNode }> = ({ x = 0, y = 0, s = 1, ox = 540, oy = 900, children }) => <div style={{ position: "absolute", inset: 0, transform: `translate(${x}px, ${y}px) scale(${s})`, transformOrigin: `${ox}px ${oy}px` }}>{children}</div>;

