// E136 · cámara, títulos y las tres causas ya colocadas. La cámara general deja el suelo en y = 1545 (por encima de los botones de Instagram).
import React from "react";
import { T, type Trozo } from "./mundo";
import { SUELO, Y } from "./poses";
import { fuenteTitulo } from "../../tema";
import { cl, mix, sv, tr } from "../Altos/piezas";
export { cl, mix, pop, sv, tr, Pill, Polvo, Titulo } from "../Altos/piezas";
export type Vista = { x: number; y: number; z: number };
/** General: del suelo a la séptima. */
export const TODO: Vista = { x: 300, y: SUELO - 585 / 0.365, z: 0.365 };
/** Cámara a la altura `m` metros. */
export const en = (x: number, m: number, z: number): Vista => ({ x, y: Y(m), z });
/** Con el suelo siempre a la misma altura de pantalla. */
export const conSuelo = (x: number, z: number, ys = 1545): Vista => ({ x, y: SUELO - (ys - 960) / z, z });
export const entre = (a: Vista, b: Vista, t: number): Vista => { const k = cl(t), z = Math.exp(mix(Math.log(a.z), Math.log(b.z), k)), u = Math.abs(a.z - b.z) < 1e-4 ? k : (1 / z - 1 / a.z) / (1 / b.z - 1 / a.z); return { x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), z }; };
export const Cam: React.FC<{ v: Vista; s?: number; f?: number; children: React.ReactNode }> = ({ v, s = 0, f = 0, children }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}><g transform={`translate(${540 + s * Math.sin(f * 2.1)} ${960 + s * Math.cos(f * 2.7)}) scale(${v.z}) translate(${-v.x} ${-v.y})`}>{children}</g></svg>;
/** Grosor de cuerda que se lee igual a cualquier zoom. */
export const gr = (z: number) => Math.max(8, Math.min(16, 5.2 / z));
/** Dónde va la columna de barras en la vista general. */
/** Más cerca del suelo, con las barras aún dentro. */
export const BAJO: Vista = conSuelo(95, 0.47);
export const XB = TODO.x + (190 - 540) / TODO.z;
export const TRES: Trozo[] = [{ i: 0, a: 7.05, b: 4.05 }, { i: 1, a: 4.05, b: 2.05 }, { i: 2, a: 2.05, b: 0.02 }];
/** Los 7 m que hay de sus pies al suelo: columna vacía que se va llenando. `k` = cuánto se ha dibujado; `lleno` = pasa a rojo. */
export const Columna: React.FC<{ z: number; k?: number; o?: number; rot?: number; lleno?: number }> = ({ z, k = 1, o = 1, rot = 1, lleno = 0 }) => { if (k <= 0.01 || o <= 0) return null; const w = 150 / z, y = Y(7.05), h = (Y(0.02) - y) * k; return <g opacity={o}><rect x={XB - w / 2} y={y} width={w} height={h} rx={24 / z} fill="#fff" fillOpacity={0.24} stroke={T} strokeWidth={15 / z} strokeOpacity={0.55} /><rect x={XB - w / 2} y={y} width={w} height={h} rx={24 / z} fill="none" stroke="#fff" strokeWidth={7 / z} strokeDasharray={`${22 / z} ${14 / z}`} /><g transform={`translate(${XB} ${y - 64 / z}) scale(${1 + 0.22 * lleno}) translate(${-XB} ${-(y - 64 / z)})`}><Rot x={XB} y={y - 64 / z} t="7 m" z={z} k={rot} tam={lleno > 0.02 ? 64 : 64} c={lleno > 0.5 ? "#fff" : T} f={lleno > 0.5 ? "#FF4D3D" : "#fff"} /></g></g>; };
/** Texto suelto dentro del mundo. */
export const Rot: React.FC<{ x: number; y: number; t: string; z: number; k?: number; tam?: number; c?: string; f?: string }> = ({ x, y, t, z, k = 1, tam = 50, c = "#fff", f = T }) => { if (k <= 0) return null; const w = t.length * tam * 0.62 + 44, h = tam * 1.45; return <g opacity={cl(k * 3)} transform={`translate(${x} ${y}) scale(${(0.7 + 0.3 * k) / z})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={f} stroke={T} strokeWidth={6} /><text y={tam * 0.35} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={tam} fill={c}>{t}</text></g>; };
/** Flecha dentro del mundo. */
export const Flecha: React.FC<{ a: [number, number]; b: [number, number]; k?: number; c?: string; z: number; w?: number }> = ({ a, b, k = 1, c = "#fff", z, w = 11 }) => { if (k <= 0.02) return null; const x = mix(a[0], b[0], k), y = mix(a[1], b[1], k), g = Math.atan2(b[1] - a[1], b[0] - a[0]), h = (3 * w) / z, p = (o: number) => `${x + Math.cos(g + o) * h} ${y + Math.sin(g + o) * h}`, d = `M${a[0]} ${a[1]} L${x} ${y} M${p(2.5)} L${x} ${y} L${p(-2.5)}`; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={T} strokeWidth={(w + 12) / z} /><path d={d} stroke={c} strokeWidth={w / z} /></g>; };
/** Estrella de golpe. */
export const Impacto: React.FC<{ x: number; y: number; g: number; r?: number; c?: string; z: number }> = ({ x, y, g, r = 90, c = "#FF4D3D", z }) => g < 0 || g > 12 ? null : <g stroke={c} strokeWidth={(12 * (1 - g / 13)) / z} strokeLinecap="round">{Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 6.283 + 0.3, r0 = (r * (0.5 + 0.09 * g)) / z, r1 = (r * (0.75 + 0.12 * g)) / z; return <path key={i} d={`M${x + Math.cos(a) * r0} ${y + Math.sin(a) * r0} L${x + Math.cos(a) * r1} ${y + Math.sin(a) * r1}`} />; })}</g>;
/** Líneas de velocidad por encima de quien cae. */
export const Estela: React.FC<{ x: number; y: number; v: number; z: number }> = ({ x, y, v, z }) => v < 0.05 ? null : <g stroke="#fff" strokeWidth={6 / z} strokeLinecap="round" opacity={0.6 * Math.min(1, v * 2)}>{[-90, -30, 40, 100].map((d, i) => <path key={d} d={`M${x + d} ${y - 300 - i * 34} v${-(120 + 260 * v)}`} />)}</g>;
/** Caída: baja de `a` a `b` metros entre dos fotogramas, acelerando como una caída de verdad. */
export const cae = (f: number, f0: number, f1: number, a: number, b: number) => { const t = tr(f, f0, f1); return mix(a, b, t * t); };
export { sv as suave };
