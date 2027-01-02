// E156 · cámara con capas (paralaje), gente, luz de la cadera y rótulos de información.
import React from "react";
import { random, useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import type { Gesto } from "../Giro/Espalda";
import { mix, pop, sv, tr } from "../Altos/piezas";
import { Muneco, type P2, type Pos } from "../Sexta/Muneco";
import type { Vista } from "../Sexta/comun";
import { T } from "../Sexta/mundo";
import { rojo } from "../Palanca/Mundo";
export const AM = "#FFC83D", RO = "#FF4D3D", VE = "#35C97A", LUZ = "#FFF3B0";
export const NINA = { top: "#F2C14E", topS: "#C08F22", piel: "#8A5A3C", pielS: "#673F28", malla: "#2C4A6E", mallaS: "#1C324D", pelo: "#1B1412", peloL: "#45332B" };
export const TIO = { top: "#2E9E8F", topS: "#1E7267", piel: "#E8B894", pielS: "#C48B66", malla: "#4A3A55", mallaS: "#33273C", pelo: "#8A3F22", peloL: "#B8623A" };
/** Lienzo de una escena: dentro van las `Capa`. `s` = sacudida. */
export const Lienzo: React.FC<{ s?: number; children: React.ReactNode }> = ({ s = 0, children }) => { const f = useCurrentFrame(); return <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}><g transform={`translate(${s * Math.sin(f * 2.1)} ${s * Math.cos(f * 2.7)})`}>{children}</g></svg>; };
/** Capa a una profundidad: q = 1 es el plano de la acción; < 1, lejos (se mueve menos); > 1, delante del todo. */
export const Capa: React.FC<{ v: Vista; q: number; children: React.ReactNode }> = ({ v, q, children }) => <g transform={`translate(540 960) scale(${Math.pow(v.z, q)}) translate(${-v.x * q} ${-v.y * q})`}>{children}</g>;
type Q = "ella" | "el";
/** Persona con ropa de calle o de escalar; `r` = brazos cargados. */
export const Gente: React.FC<{ q: Q; p: Pos; g?: Gesto; r?: number; cae?: number; entre?: React.ReactNode; negro?: boolean }> = ({ q, p, g = "normal", r = 0, cae, entre }) => <Muneco q={q} p={p} g={g} cae={cae} col={rojo((q === "ella" ? NINA : TIO) as any, r)} sinGorro calle entre={entre} />;
/** Sombra de quien escala, caída sobre la pared (recortada a ella). */
export const Sombra: React.FC<{ q: Q; p: Pos; clip: string; dx?: number; dy?: number; o?: number; calle?: boolean }> = ({ q, p, clip, dx = 120, dy = 70, o = 0.26, calle = true }) => <g clipPath={`url(#${clip})`} opacity={o}><g transform={`translate(${dx} ${dy})`} style={{ filter: "brightness(0)" }}><Muneco q={q} p={p} sinGorro calle={calle} /></g></g>;
/** La luz que lleva en la cadera: deja una estela fina por donde ha pasado. `pts` = camino ya recorrido (el último, ahora). */
export const Estela: React.FC<{ pts: P2[]; z: number; o?: number; c?: string; late?: number }> = ({ pts, z, o = 1, c = LUZ, late = 0 }) => { const a = pts[pts.length - 1]; if (!a || o <= 0) return null; const w = 1 / z; return <g opacity={o} strokeLinecap="round" fill="none">
  {([[T, 24, 24], [AM, 12, 22], [c, 3, 12]] as const).map(([col, a0, a1]) => pts.slice(1).map((p, i) => <path key={`${col}${i}`} d={`M${pts[i].x} ${pts[i].y} L${p.x} ${p.y}`} stroke={col} strokeWidth={(a0 + (a1 * (i + 1)) / pts.length) * w} />))}
  <circle cx={a.x} cy={a.y} r={(58 + 16 * late) * w} fill={AM} opacity={0.3} /><circle cx={a.x} cy={a.y} r={(34 + 6 * late) * w} fill={AM} stroke={T} strokeWidth={9 * w} /><circle cx={a.x} cy={a.y} r={15 * w} fill="#fff" /></g>; };
/** Aro discreto sobre la presa a la que va. */
export const Meta: React.FC<{ p: P2; o: number; z: number }> = ({ p, o, z }) => { const f = useCurrentFrame(), e = 1 + 0.06 * Math.sin(f / 4); return o <= 0 ? null : <g opacity={o} fill="none" strokeDasharray={`${34 / z} ${20 / z}`} transform={`rotate(${f * 1.5} ${p.x} ${p.y})`}><circle cx={p.x} cy={p.y} r={(92 * e) / z} stroke={T} strokeWidth={22 / z} /><circle cx={p.x} cy={p.y} r={(92 * e) / z} stroke="#fff" strokeWidth={11 / z} /></g>; };
/** Nube de magnesio. `v` < 1 = a cámara lenta. */
export const Tiza: React.FC<{ x: number; y: number; g: number; v?: number; n?: number; e?: number; c?: string }> = ({ x, y, g, v = 1, n = 22, e = 1, c = "#fff" }) => g <= 0 || g * v > 34 ? null : <g fill={c}>{Array.from({ length: n }, (_, i) => { const a = random(`tz${i}`) * 6.283, r = (30 + random(`tr${i}`) * 120) * (0.5 + 0.5 * (1 - Math.exp(-g * 0.14 * v))) * e; return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r * 0.75 + g * g * 0.05 * v * v} r={(4 + random(`ts${i}`) * 13) * e} opacity={Math.max(0, 0.85 - (g * v) / 36) * (0.5 + 0.5 * random(`to${i}`))} />; })}</g>;
/** Polvo al caer en la colchoneta. */
export const Polvo: React.FC<{ x: number; y: number; g: number }> = ({ x, y, g }) => g <= 0 || g > 22 ? null : <g opacity={0.9 * (1 - g / 22)}>{Array.from({ length: 14 }, (_, i) => { const d = i % 2 ? 1 : -1, w = 8 + random(`pv${i}`) * 13; return <ellipse key={i} cx={x + d * (30 + w * g * (1 - g / 50))} cy={y - 8 - g * random(`pu${i}`) * 4} rx={20 + g * 2.4} ry={12 + g * 1.5} fill={i % 3 ? "#F3E9D6" : "#D9CDB6"} />; })}</g>;
/** Paso numerado: disco con el número y la orden. Siempre en el mismo sitio; lo que va cambiando es el número. */
export const Paso: React.FC<{ n: number; t: string; k: number; y?: number; c?: string }> = ({ n, t, k, y = 1430, c = AM }) => k <= 0 ? null : <div style={{ position: "absolute", left: 70, top: y, display: "flex", alignItems: "center", opacity: Math.min(1, k * 3), transform: `translateX(${(1 - k) * -120}px)`, fontFamily: fuenteTitulo, fontWeight: 800 }}><div style={{ width: 138, height: 138, borderRadius: 80, background: c, border: `10px solid ${T}`, color: T, fontSize: 96, lineHeight: "134px", textAlign: "center", boxSizing: "border-box", zIndex: 1 }}>{n}</div><div style={{ marginLeft: -50, padding: "16px 40px 20px 78px", borderRadius: 26, background: T, color: "#fff", fontSize: 66, lineHeight: 1.02, whiteSpace: "pre" }}>{t}</div></div>;
/** Cuándo soltar la mano: la aguja recorre pronto → ahora → tarde. u 0–1. */
export const Momento: React.FC<{ u: number; k: number; y?: number; /** no enciende AHORA al pasar por el centro */ mudo?: boolean }> = ({ u, k, y = 1450, mudo }) => { if (k <= 0) return null; const z = u < 0.36 ? 0 : u < 0.64 ? 1 : 2, L = [["PRONTO", RO], ["AHORA", VE], ["TARDE", RO]] as const; return <div style={{ position: "absolute", left: 90, top: y, width: 860, opacity: Math.min(1, k * 3), transform: `scale(${0.85 + 0.15 * k})`, fontFamily: fuenteTitulo, fontWeight: 800 }}>
  <div style={{ display: "flex", gap: 10, padding: 10, borderRadius: 30, background: T }}>{L.map(([t, c], i) => <div key={t} style={{ flex: i === 1 ? 1.05 : 1.3, height: 96, borderRadius: 20, background: z === i && !(mudo && i === 1) ? c : "#3A4558", color: z === i && !(mudo && i === 1) ? (i === 1 ? T : "#fff") : "#AEB9CB", fontSize: 54, lineHeight: "92px", textAlign: "center" }}>{t}</div>)}</div>
  <div style={{ position: "absolute", left: `${2 + 96 * u}%`, top: -44, width: 0, height: 0, marginLeft: -30, borderLeft: "30px solid transparent", borderRight: "30px solid transparent", borderTop: `48px solid #fff`, filter: `drop-shadow(0 0 0 ${T})` }} /></div>; };
/** Pila de fuerza de los brazos. v 0–1. */
export const Pila: React.FC<{ v: number; k: number; y?: number }> = ({ v, k, y = 1430 }) => { const c = v > 0.6 ? VE : v > 0.3 ? AM : RO; return k <= 0 ? null : <div style={{ position: "absolute", left: 160, top: y, width: 700, opacity: Math.min(1, k * 3), fontFamily: fuenteTitulo, fontWeight: 800, color: "#fff", fontSize: 50, whiteSpace: "nowrap", background: T, borderRadius: 30, padding: "12px 34px 26px", boxSizing: "border-box" }}>FUERZA EN LOS BRAZOS<div style={{ marginTop: 8, height: 64, borderRadius: 16, background: "#3A4558", position: "relative" }}><div style={{ width: `${Math.max(3, v * 100)}%`, height: 64, borderRadius: 16, background: c }} /></div></div>; };
export { mix, pop, sv, tr };
