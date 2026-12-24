// E138 · cuerda torcida de cáñamo, bulín, clavo con mosquetón de acero y cinta exprés. Solo para la hoja de arranques (puerta 1).
import React, { useId } from "react";
import { staticFile } from "remotion";
export const T = "#141B26", NAR = "#FF6A1F", CAN = "#D9B679", CANS = "#8C6A38";
export type V = [number, number];
/** Curva suave (Catmull-Rom) muestreada por unos puntos. */
export const curva = (p: V[], n = 16): V[] => {
  const o: V[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)];
    for (let k = 0; k < n; k++) { const t = k / n, f = (q: 0 | 1) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3); o.push([f(0), f(1)]); }
  }
  return [...o, p[p.length - 1]];
};
const D = (p: V[]) => "M" + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" L");
/** Cuerda de tres cabos torcidos: marcas en diagonal a distancia constante. `moderna` = la naranja de hoy (funda lisa). */
export const Cabo: React.FC<{ p: V[]; w: number; moderna?: boolean; tapa?: "butt" | "round" }> = ({ p, w, moderna, tapa = "round" }) => {
  const c = curva(p), m: React.ReactNode[] = []; let ac = 0;
  for (let i = 1; i < c.length; i++) {
    const dx = c[i][0] - c[i - 1][0], dy = c[i][1] - c[i - 1][1], l = Math.hypot(dx, dy) || 1; ac += l;
    if (ac >= w * 0.62) { ac = 0; const u = [dx / l, dy / l], n = [-u[1], u[0]], a = w * 0.42, b = w * 0.36; m.push(<path key={i} d={`M${c[i][0] - n[0] * a - u[0] * b} ${c[i][1] - n[1] * a - u[1] * b} Q${c[i][0]} ${c[i][1]} ${c[i][0] + n[0] * a + u[0] * b} ${c[i][1] + n[1] * a + u[1] * b}`} stroke={moderna ? "#FFB27F" : CANS} strokeWidth={w * (moderna ? 0.1 : 0.16)} fill="none" strokeLinecap="round" opacity={moderna ? 0.7 : 1} />); }
  }
  const s = { fill: "none", strokeLinecap: tapa, strokeLinejoin: "round" as const };
  return <g><path d={D(c)} stroke={T} strokeWidth={w * 1.36 + 2} {...s} /><path d={D(c)} stroke={moderna ? NAR : CAN} strokeWidth={w} {...s} />{m}</g>;
};
/** Bulín atado a la espalda: la vuelta de la barriga entra por los lados y la cuerda baja al compañero. */
export const Bulin: React.FC<{ w: number; ancho: number; baja: V[] }> = ({ w, ancho: A, baja }) => {
  const k = w / 22;
  return (<g>
    <Cabo w={w} p={[[-24 * k, 74 * k], [-20 * k, 104 * k], [6 * k, 114 * k], [30 * k, 102 * k], [32 * k, 74 * k]]} />
    <Cabo w={w} p={[[4 * k, 40 * k], [4 * k, 90 * k], ...baja]} />
    <Cabo w={w} p={[[-44 * k, 22 * k], [-34 * k, -10 * k], [8 * k, -20 * k], [44 * k, -6 * k], [48 * k, 22 * k]]} />
    <clipPath id="cintura"><rect x={-A - 3} y={-200} width={A * 2 + 6} height={400} /></clipPath><g clipPath="url(#cintura)"><Cabo w={w} p={[[-A - 26, -13 * k], [-A, -9 * k], [-A * 0.6, 3 * k], [-46 * k, 0], [-25 * k, 34 * k], [-24 * k, 78 * k]]} /></g>
    <Cabo w={w} p={[[32 * k, 78 * k], [28 * k, 30 * k], [22 * k, -14 * k], [30 * k, -56 * k]]} />
    <g clipPath="url(#cintura)"><Cabo w={w} p={[[-46 * k, 14 * k], [-34 * k, 42 * k], [6 * k, 50 * k], [46 * k, 34 * k], [58 * k, 8 * k], [A * 0.72, 1 * k], [A, -9 * k], [A + 26, -13 * k]]} /></g>
  </g>);
};
/** Seguros ya pintados (Piezas3D.tsx). El origen es la boca de la grieta / el tornillo; 100 px de la imagen = 1 cm.
 *  `frente` repite solo la barra de abajo del mosquetón, para que la cuerda pase por dentro. */
export const Pieza: React.FC<{ n: "clavo" | "chapa"; s: number; frente?: boolean }> = ({ n, s, frente }) => { const id = "pz" + useId().replace(/[^a-zA-Z0-9]/g, ""), im = <image href={staticFile(`piezas/cien-${n}.png`)} x={-750} y={-600} width={1500} height={3400} />; return <g transform={`scale(${s})`}>{frente ? <><clipPath id={id}>{n === "clavo" ? <path d="M20 960 H420 V1190 H60 Z" /> : <path d="M130 2440 H440 V2760 H130 Z" />}</clipPath><g clipPath={`url(#${id})`}>{im}</g></> : im}</g>; };
const GRIETA = <><path d="M-4 -190 L10 -120 L6 -50 L16 30 L4 120 L8 200 L-6 130 L-12 40 L-16 -40 L-10 -120 Z" fill="#33262B" /><path d="M12 -120 L9 -50 L19 30 L8 116" stroke="#FFF4DE" strokeWidth={5} fill="none" opacity={0.8} /></>;
/** Clavo pequeño, para los planos de cuerpo entero. */
export const Clavo: React.FC<{ s?: number; grieta?: boolean; frente?: boolean }> = ({ s = 1, grieta, frente }) => <g transform={`scale(${s})`}>{grieta && GRIETA}<Pieza n="clavo" s={0.19} frente={frente} /></g>;
/** Chapa y cinta exprés de hoy, pequeñas. */
export const Expres: React.FC<{ s?: number; frente?: boolean }> = ({ s = 1, frente }) => <g transform={`scale(${s}) translate(-46 0)`}><Pieza n="chapa" s={0.088} frente={frente} /></g>;
