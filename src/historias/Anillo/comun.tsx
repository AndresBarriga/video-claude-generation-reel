// E139 · piezas compartidas: cámaras, el pie que resbala, la escala de kilos, fuentes y golpes.
import React from "react";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { AMA, cl, L, rebote, sv, T, tr } from "../Friend/comun";
import type { Cam, M, O } from "./Escena";
import { COL, pAnillo, proy } from "./escena3d";
export { AMA, camL, cl, Flecha, L, Placa, rebote, sv, T, Titular, tr } from "../Friend/comun";
export const ROJO = "#FF5A4F", VERDE = "#3DD68C", L0 = { area: 6, luz: [0, 0, 0] };
export const POV: Cam = { pos: [-0.35, 2.4, 3.0], mira: [-0.4, 0.1, 1.3], fov: 72 };
export const PROF: Cam = { pos: [0.9, 3.45, 3.3], mira: [0.12, 0.4, 0.62], fov: 29 }, GOLPE: Cam = { pos: [0.9, 3.45, 3.3], mira: [0.14, 0.24, 0.72], fov: 19 };
export const FRENTE: Cam = { pos: [0.6, 1.6, 7.2], mira: [0.05, -0.35, 0.9], fov: 30 };
export const Sv: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg>;
/** Primera persona. `u`: 0 = pie bien puesto · 1 = ya resbalando (F0) · 2 = fuera del todo. */
export const primera = (u: number, mano: M = "agarra", cam: Cam = POV): O => {
  const a = Math.min(1, u), b = Math.max(0, u - 1), m = (p: number[], q: number[], r: number[]) => p.map((v, i) => L(L(v, q[i], a), r[i], b));
  return { cam, mano, brazo: [0.5, -0.75, 0.7], apoyo: [-1.35, -5.4], pie: { p: m([-1.35, -5.12, 0.42], [-1.7, -6.1, 0.6], [-2.1, -7.9, 1.0]), rx: L(L(4, 10, a), 26, b), ry: L(L(-12, -30, a), -42, b), rz: L(L(0, 12, a), 22, b), pierna: [m([-2.3, -3.2, 3.0], [-2.5, -3.9, 3.0], [-2.7, -5.2, 3.3]), m([-2.2, -1.2, 4.6], [-2.3, -1.4, 4.6], [-2.5, -2.2, 4.8])] } };
};
/** Mezcla de poses levantando la mano a mitad (`alto`, dm) para que ningún dedo cruce el reborde. */
export const pasa = (de: string, a: string, t: number, alto = 0.35): M => { const h = Math.sin(Math.PI * cl(t)) * alto; return { de, a, t, d: [0, h * 0.75, h] }; };
/** Magnesio y polvo de goma donde se va el pie. k 0–1. */
export const Polvo: React.FC<{ c: Cam; p: number[]; k: number; s?: number }> = ({ c, p: [x, y, z], k, s = 1 }) => k <= 0 || k >= 1 ? null : <g opacity={1 - k * k}>
  {Array.from({ length: 16 }, (_, i) => { const e = 0.35 + k * 0.9, q = proy([x + 0.75 * s * e * Math.sin(i * 2.4), y - 0.05 + s * e * 0.38 * Math.cos(i * 1.7) - k * 0.25, z + (i % 3) * 0.2], c); return <circle key={i} cx={q.x} cy={q.y} r={q.m * s * (0.1 + (i % 4) * 0.045) * (0.7 + k * 0.8)} fill="#F7F4EC" opacity={0.42} />; })}
  {Array.from({ length: 7 }, (_, i) => { const q = proy([x + s * (0.3 + k) * 0.85 * Math.sin(i * 2.1 + 1), y - 0.3 - 0.12 * (i % 4) - k * k * 2.2, z + 0.15], c), g = q.m * s; return <path key={i} d={`M${q.x} ${q.y} l${g * 0.07} ${g * 0.03} l${-g * 0.02} ${g * 0.07} l${-g * 0.07} ${-g * 0.03} Z`} fill="#F7F4EC" stroke={T} strokeWidth={3} />; })}</g>;
/** Golpe seco donde el anillo topa con el reborde. En amarillo: en rojo parece sangre. k 0–1. */
export const Clic: React.FC<{ c: Cam; k: number; z?: number }> = ({ c, k, z = 1 }) => { const p = proy([0.235, 0.13, 0.8], c), a = 30 + 40 * k, b = a + 68 * (1 - k * 0.6); return k <= 0 || k >= 1 ? null : <g transform={`translate(${p.x} ${p.y}) scale(${z})`} opacity={1 - k ** 4}>{[-62, -18, 26].map((r) => <g key={r} transform={`rotate(${r})`} strokeLinecap="round"><path d={`M${a} 0 H${b}`} stroke={T} strokeWidth={34} /><path d={`M${a} 0 H${b}`} stroke={AMA} strokeWidth={17} /></g>)}</g>; };
export const Diana: React.FC<{ c: Cam; m: M; k?: number; col?: string; r?: number; sube?: number }> = ({ c, m, k = 1, col = AMA, r = 0.29, sube = 0.05 }) => { const p = proy(pAnillo(m, sube), c), R = p.m * r * (1.6 - 0.6 * rebote(k)); return k <= 0 ? null : <g fill="none" opacity={cl(k * 2)}><circle cx={p.x} cy={p.y} r={R} stroke={T} strokeWidth={24} /><circle cx={p.x} cy={p.y} r={R} stroke={col} strokeWidth={12} /></g>; };
/** Todo se apaga menos el anillo. */
export const Foco: React.FC<{ c: Cam; m: M; k: number; r?: number }> = ({ c, m, k, r = 0.3 }) => { const p = proy(pAnillo(m, 0.05), c), R = p.m * r + (1 - sv(k)) * 1500; return <><defs><mask id="foco"><rect width={1080} height={1920} fill="#fff" /><circle cx={p.x} cy={p.y} r={R} fill="#000" /></mask></defs><rect width={1080} height={1920} fill="#0A1018" opacity={0.76 * cl(k * 1.5)} mask="url(#foco)" />{k > 0.5 && <Diana c={c} m={m} k={(k - 0.5) * 2} r={r} />}</>; };
/** Escala vertical de 0 a 80 kg. `v` = nivel; `marcas` fijas; `tu` = marcador «TÚ» (0–1). null = aún no se sabe. */
const Y0 = 1470, PX = 10.6;
export const yKg = (kg: number) => Y0 - kg * PX;
export const Escala: React.FC<{ v: number | null; marcas?: { kg: number; k: number; t?: string; c?: string }[]; tu?: number; k?: number; f?: number }> = ({ v, marcas = [], tu = 0, k = 1, f = 0 }) => {
  const n = v ?? 9 + 5 * Math.sin(f / 3.1) + 3 * Math.sin(f / 1.7);
  return <g transform={`translate(${-260 * (1 - rebote(k))} 0)`}>
    <rect x={96} y={yKg(80) - 34} width={92} height={80 * PX + 68} rx={46} fill={T} stroke="#fff" strokeWidth={8} />
    <clipPath id="tubo"><rect x={112} y={yKg(80) - 18} width={60} height={80 * PX + 36} rx={30} /></clipPath>
    <g clipPath="url(#tubo)"><rect x={112} y={yKg(n)} width={60} height={n * PX + 40} fill={v === null ? "#7F8A97" : AMA} /><rect x={120} y={yKg(n) + 14} width={12} height={Math.max(0, n * PX - 10)} rx={6} fill="#fff" opacity={0.45} /></g>
    {[0, 20, 40, 60, 80].map((q) => <path key={q} d={`M152 ${yKg(q)} h20`} stroke="#fff" strokeWidth={5} opacity={0.55} />)}
    {v === null && <text x={142} y={yKg(48)} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={96} fill="#fff">?</text>}
    {marcas.map(({ kg, k: q, t, c = AMA }) => q <= 0 ? null : <g key={kg} transform={`translate(196 ${yKg(kg)}) scale(${rebote(q)})`}><path d="M0 0 L30 -34 H236 Q254 -34 254 -16 V16 Q254 34 236 34 H30 Z" fill={c} stroke={T} strokeWidth={9} strokeLinejoin="round" /><text x={140} y={20} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={54} fill={T}>{t ?? `${kg} kg`}</text></g>)}
    {tu > 0 && <g transform={`translate(196 ${yKg(70)}) scale(${rebote(tu)})`}><path d="M0 0 L34 -46 H232 Q254 -46 254 -24 V24 Q254 46 232 46 H34 Z" fill={VERDE} stroke={T} strokeWidth={9} strokeLinejoin="round" /><g transform="translate(74 0)" fill={T}><circle cy={-20} r={13} /><path d="M-20 34 V12 Q-20 -4 0 -4 Q20 -4 20 12 V34 Z" /></g><text x={170} y={26} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={74} fill={T}>TÚ</text></g>}
  </g>;
};
/** Fuente en pantalla: desde que se nombra el estudio. */
export const Fuente: React.FC<{ l: string[]; k?: number; y?: number }> = ({ l, k = 1, y = 1500 }) => k <= 0 ? null : <div style={{ position: "absolute", top: y, left: 90, right: 90, textAlign: "center", opacity: cl(k * 2) }}><span style={{ display: "inline-block", fontFamily: fuenteTexto, fontWeight: 700, fontSize: 34, lineHeight: 1.25, color: "#fff", background: "rgba(20,27,38,.86)", borderRadius: 16, padding: "8px 24px" }}>{l.map((x, i) => <div key={i}>{x}</div>)}</span></div>;
export const Sello: React.FC<{ x: number; y: number; k: number; ok: boolean; r?: number }> = ({ x, y, k, ok, r = 78 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${(rebote(k) * r) / 78})`} strokeLinecap="round" strokeLinejoin="round"><circle r={78} fill={ok ? VERDE : ROJO} stroke={T} strokeWidth={12} /><path d={ok ? "M-34 4 L-8 30 L38 -26" : "M-28 -28 L28 28 M28 -28 L-28 28"} fill="none" stroke="#fff" strokeWidth={20} /></g>;
export const tembl = (f: number, f0: number, a = 0.05, d = 9) => f < f0 || f > f0 + d ? 0 : Math.sin((f - f0) * 2.3) * a * (1 - (f - f0) / d);
export const ORO = { sube: 0.05, ladea: 14 }, SIL = { ...ORO, col: COL.silicona };
export const cl01 = (f: number, a: number, b: number) => tr(f, a, b);
