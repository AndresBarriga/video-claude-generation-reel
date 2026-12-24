// E138 · utilidades de las escenas: tiempos, mezcla de posturas, cuerpo que se mueve con manos y pies fijos, barrido antes/ahora, titulares.
import React from "react";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import type { Escena } from "../../tipos";
import type { Gesto, Postura, Pt } from "../Giro/Espalda";
import { Clavo, Expres, T, type V } from "./Cabo";
import { Cuerpo, type Ropa } from "./Cuerpo";
import type { Cam } from "./Muro";
export type P = { e: Escena; d: number; en: (w: string, k?: number) => number };
export const cl = (v: number) => Math.max(0, Math.min(1, v));
/** 0→1 desde el fotograma a, en n fotogramas, con entrada y salida suaves. */
export const tr = (f: number, a: number, n: number) => { const x = cl((f - a) / Math.max(1, n)); return x * x * (3 - 2 * x); };
export const sale = (f: number, a: number, n: number) => 1 - (1 - cl((f - a) / Math.max(1, n))) ** 3;
export const pop = (f: number, a: number, n = 11) => { const x = cl((f - a) / n); return x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2; };
/** Muelle amortiguado que arranca en a (1 → 0 oscilando). */
export const muelle = (f: number, a: number, per = 9, am = 14) => f < a ? 0 : Math.exp(-(f - a) / am) * Math.cos(((f - a) / per) * Math.PI);
export const L = (a: number, b: number, t: number) => a + (b - a) * t;
export const camL = (a: Cam, b: Cam, t: number): Cam => ({ x: L(a.x, b.x, t), y: L(a.y, b.y, t), z: a.z * (b.z / a.z) ** t });
const pt = (a: Pt, b: Pt, t: number) => ({ x: L(a.x, b.x, t), y: L(a.y, b.y, t) });
export const mez = (a: Postura, b: Postura, t: number): Postura => t <= 0 ? a : t >= 1 ? b : ({ ...(t < 0.5 ? a : b), incl: L(a.incl, b.incl, t), manoD: pt(a.manoD, b.manoD, t), manoI: pt(a.manoI, b.manoI, t), pieD: pt(a.pieD, b.pieD, t), pieI: pt(a.pieI, b.pieI, t), dirD: L(a.dirD ?? -90, b.dirD ?? -90, t), dirI: L(a.dirI ?? -90, b.dirI ?? -90, t), puntaD: L(a.puntaD ?? 0, b.puntaD ?? 0, t), puntaI: L(a.puntaI ?? 0, b.puntaI ?? 0, t), codoD: L(a.codoD ?? 1, b.codoD ?? 1, t) as 1, codoI: L(a.codoI ?? -1, b.codoI ?? -1, t) as 1 });
/** El cuerpo se desplaza (dx, dy) y manos, pies y cuerda siguen en su sitio del mundo. */
export const Vivo: React.FC<{ p: Postura; dx?: number; dy?: number; g?: Gesto; r?: Ropa; baja: V[]; sudor?: boolean; w?: number }> = ({ p, dx = 0, dy = 0, baja, ...o }) => {
  const m = (q: Pt) => ({ x: q.x - dx, y: q.y - dy });
  return <g transform={`translate(${dx} ${dy})`}><Cuerpo {...o} p={{ ...p, manoD: m(p.manoD), manoI: m(p.manoI), pieD: m(p.pieD), pieI: m(p.pieI) }} baja={baja.map(([x, y]) => [x - dx, y - dy] as V)} /></g>;
};
/** Seguro de cada época con la cuerda pasando por dentro (el hijo va en medio). Origen del dibujo: la cadera de quien escala. */
export const Seguro: React.FC<{ viejo?: boolean; y?: number; gira?: number; children: React.ReactNode }> = ({ viejo, y = 0, gira = 0, children }) => { const t = viejo ? `translate(-79 ${560 + y}) rotate(${gira})` : `translate(-44 ${545 + y}) rotate(${gira})`; return <><g transform={t}>{viejo ? <Clavo s={0.72} grieta /> : <Expres s={0.72} />}</g>{children}<g transform={t}>{viejo ? <Clavo s={0.72} frente /> : <Expres s={0.72} frente />}</g></>; };
/** La línea que barre: a la izquierda de la línea, AHORA; a la derecha, ANTES. k 0 → 1. */
export const Barrido: React.FC<{ k: number; antes: React.ReactNode; ahora: React.ReactNode }> = ({ k, antes, ahora }) => { const x = -30 + 1140 * k; return k <= 0 ? <>{antes}</> : k >= 1 ? <>{ahora}</> : <><div style={{ position: "absolute", inset: 0 }}>{antes}</div><div style={{ position: "absolute", left: 0, top: 0, width: Math.max(0, x), height: 1920, overflow: "hidden" }}>{ahora}</div><div style={{ position: "absolute", left: x - 8, top: 0, width: 16, height: 1920, background: "#fff", boxShadow: `0 0 0 6px ${T}` }} /></>; };
/** Titular grande del gancho (hace de subtítulo). */
export const Titular: React.FC<{ l: string[]; k?: number; col?: string }> = ({ l, k = 1, col = "#FFC83D" }) => (<div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 112, lineHeight: 1, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill", transform: `scale(${0.86 + 0.14 * k})`, opacity: Math.max(0.5, cl(k * 3)) }}>{l.map((x, i) => <div key={i} style={{ color: i === l.length - 1 ? col : "#fff" }}>{x}</div>)}</div>);
export const Ficha: React.FC<{ t: string; o: number; y?: number }> = ({ t, o, y = 1500 }) => o <= 0 ? null : <div style={{ position: "absolute", top: y, width: 1080, textAlign: "center", opacity: o }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 38, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 14, padding: "10px 24px" }}>{t}</span></div>;
export const Flecha: React.FC<{ x: number; y: number; a?: number; k?: number; f?: number }> = ({ x, y, a = 0, k = 1, f = 0 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${a}) translate(${7 * Math.sin(f / 3.2)} 0) scale(${k})`} strokeLinejoin="round"><path d="M-134 -15 H-56 V-38 L0 0 L-56 38 V15 H-134 Z" fill="#FFC83D" stroke={T} strokeWidth={8} /></g>;
/** Gravilla que cae desde (x, y); u = fotogramas desde que se suelta. */
export const Grava: React.FC<{ x: number; y: number; u: number; n?: number; s?: number }> = ({ x, y, u, n = 11, s = 1 }) => u < 0 || u > 34 ? null : <g>{Array.from({ length: n }, (_, i) => { const a = ((i * 37) % 17) / 17 - 0.5; return <circle key={i} cx={x + a * (90 + u * 7) * s} cy={y + (((i * 29) % 13) * 2.4 - 14) * s + (0.9 * u * u * (0.7 + ((i * 53) % 10) / 16) - u * 3) * s} r={(4 + (i % 4) * 3) * s} fill={i % 3 ? "#E3D3BE" : "#8E7A72"} stroke={T} strokeWidth={2.5 * s} opacity={1 - (u / 34) ** 3} />; })}</g>;
export const Aro: React.FC<{ x: number; y: number; r?: number; k: number }> = ({ x, y, r = 90, k }) => k <= 0 ? null : <g fill="none" opacity={cl(k * 2)}><circle cx={x} cy={y} r={r * (1.35 - 0.35 * k)} stroke={T} strokeWidth={20} /><circle cx={x} cy={y} r={r * (1.35 - 0.35 * k)} stroke="#FFC83D" strokeWidth={10} /></g>;
