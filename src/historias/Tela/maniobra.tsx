// E155 · la maniobra: chapa en 3D con exprés, maillón y cuerda en 2D encima (todo en dm, mismo sitio en todos los planos).
import React from "react";
import { Escena, type Cam } from "../Tornillo/Escena";
import { cam, proy } from "../Tornillo/escena3d";
import { AMA, ExpresMini, T } from "../Tornillo/comun";
import { rebote } from "../Friend/comun";
import { fuenteTitulo } from "../../tema";
import { OJAL, Ramal, Valle } from "./piezas";
export type Q = [number, number];
export const px = (c: Cam, p: Q): Q => { const q = proy([p[0], p[1], OJAL[2]], c); return [q.x, q.y]; };
export const mez = (a: Q, b: Q, t: number): Q => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const OJ: Q = [OJAL[0], OJAL[1]], ABAJO: Q = [OJAL[0], -2.9], ARRIBA: Q = [OJAL[0], -1.14], DX = 0.13, MA: Q = [OJAL[0] + DX, OJAL[1] - 0.68];
export const ARNES: Q = [-2.35, -2.75]; // anillo del arnés cuando está pegada a la chapa
/** Camino de la cuerda entre puntos (dm) con comba (dm) por tramo. */
export const camino = (c: Cam, pts: Q[], comba: number[] = []) => { const P = pts.map((p) => px(c, p)), m = proy(OJAL, c).m; return P.reduce((d, p, i) => { if (!i) return `M${p[0]} ${p[1]}`; const a = P[i - 1], k = (comba[i - 1] ?? 0) * m; return k ? `${d} Q${(a[0] + p[0]) / 2} ${Math.max(a[1], p[1]) * 0.5 + (a[1] + p[1]) * 0.25 + k * 1.6} ${p[0]} ${p[1]}` : `${d} L${p[0]} ${p[1]}`; }, ""); };
/** Exprés de a hacia b (dm). */
export const Expres2: React.FC<{ c: Cam; a: Q; b: Q; col?: string; osc?: string; largo?: number }> = ({ c, a, b, col = "#12A594", osc = "#0B7F72", largo }) => { const A = px(c, a), B = px(c, b), m = proy(OJAL, c).m, an = (Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / Math.PI - 90, l = largo ?? Math.hypot(B[0] - A[0], B[1] - A[1]) / m, mos = (y: number, v = 1) => <g transform={`translate(0 ${y}) scale(1 ${v})`}><rect x={-0.19} y={0} width={0.38} height={0.95} rx={0.19} stroke={T} strokeWidth={0.135} /><rect x={-0.19} y={0} width={0.38} height={0.95} rx={0.19} stroke="#E3E8EE" strokeWidth={0.088} /><path d="M0.19 0.26 V0.7" stroke="#AEBBCB" strokeWidth={0.05} /></g>;
  return <g transform={`translate(${A[0]} ${A[1]}) rotate(${an}) scale(${m})`} fill="none" strokeLinecap="round">{mos(-0.04)}{mos(l + 0.04, -1)}<path d={`M0 0.9 V${l - 0.9}`} stroke={T} strokeWidth={0.235} strokeLinecap="butt" /><path d={`M0 0.86 V${l - 0.86}`} stroke={col} strokeWidth={0.17} strokeLinecap="butt" />{[0.84, l - 1.02].map((y) => <rect key={y} x={-0.105} y={y} width={0.21} height={0.18} rx={0.03} fill={osc} stroke={T} strokeWidth={0.03} />)}</g>; };
/** Maillón con tuerca: `cierra` 0 = abierto (tuerca arriba), 1 = cerrado. Origen = punto de apoyo en el ojo. */
export const Maillon2: React.FC<{ x: number; y: number; m: number; cierra: number; rot?: number }> = ({ x, y, m, cierra, rot = 0 }) => { const izq = "M0.2 0.3 V0.24 C0.2 0.1 0.15 -0.02 0 -0.02 C-0.15 -0.02 -0.2 0.1 -0.2 0.24 V0.56 C-0.2 0.72 -0.13 0.82 0 0.82 C0.13 0.82 0.2 0.72 0.2 0.56 V0.5", g = 0.06 + 0.2 * cierra, r = (cierra * 6) % 1;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${m})`} fill="none" strokeLinejoin="round"><path d={izq} stroke={T} strokeWidth={0.125} /><path d={izq} stroke="#AEBBCB" strokeWidth={0.085} /><path d={izq} stroke="#F3F7FB" strokeWidth={0.022} transform="translate(-0.012 -0.012)" />{[0.31, 0.345, 0.38].map((v) => <path key={v} d={`M0.162 ${v - 0.05} h0.076`} stroke={T} strokeWidth={0.01} />)}
    <rect x={0.118} y={g} width={0.164} height={0.27} rx={0.02} fill="#8D9DB1" stroke={T} strokeWidth={0.022} />{[0, 0.34, 0.68].map((o) => { const u = (o + r) % 1; return <path key={o} d={`M${0.13 + 0.14 * u} ${g + 0.012} V${g + 0.258}`} stroke={T} strokeWidth={0.012} />; })}<path d={`M0.142 ${g + 0.02} V${g + 0.25}`} stroke="#E9F0F6" strokeWidth={0.018} /></g>; };
/** Plano cercano fijo de la maniobra. */
export const CERCA = cam(34, 5.2, [-0.4, -1.3, 0]);
export type Est = { /** exprés de la que colgaba: b = extremo de abajo; a = de arriba */ e1?: { a: Q; b: Q } | null; e2?: { a: Q; b: Q } | null; ma?: { p: Q; cierra: number; s?: number; rot?: number } | null; /** cuerda: [ella o tramo de arriba, punto 1, punto 2, asegurador] */ soga: [Q, Q, Q, Q]; comba?: number[] };
export const Banco: React.FC<{ c?: Cam; s: Est; d?: number; roca?: boolean; children?: React.ReactNode; antes?: React.ReactNode }> = ({ c = CERCA, s, d, roca = true, children, antes }) => { const m = proy(OJAL, c).m, w = m * 0.1, [h, p1, p2, as] = s.soga, k = s.comba ?? [0, 0, 0], M = s.ma ? px(c, s.ma.p) : [0, 0];
  return <><Valle d={d} /><Escena o={{ cam: c, roca: roca ? { cerca: true } : {}, tornillo: {}, chapa: { giro: 0, claro: 0.9 } }} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{antes}
    {s.e1 && <Expres2 c={c} a={s.e1.a} b={s.e1.b} largo={2.7} />}{s.e2 && <Expres2 c={c} a={s.e2.a} b={s.e2.b} col="#3F7BE0" osc="#2A57A8" largo={2.66} />}
    <Ramal d={camino(c, [p1, p2, as], [k[1], k[2]])} w={w} />{s.ma && <Maillon2 x={M[0]} y={M[1]} m={m * (s.ma.s ?? 1)} cierra={s.ma.cierra} rot={s.ma.rot} />}<Ramal d={camino(c, [p1, h], [k[0]])} w={w} />{children}</svg></>; };
/** Etiqueta de precio colgada de un cordel. */
export const Precio: React.FC<{ x: number; y: number; t: string; k: number; col?: string; f?: number; s?: number }> = ({ x, y, t, k, col = AMA, f = 0, s = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${-8 + 7 * Math.sin(f / 7) * Math.exp(-f / 40)}) scale(${rebote(k) * s})`} strokeLinejoin="round"><path d="M0 0 Q14 40 0 78" stroke={T} strokeWidth={9} fill="none" /><path d="M0 62 L150 118 V300 H-150 V118 Z" fill={col} stroke={T} strokeWidth={13} /><circle cy={104} r={17} fill="#fff" stroke={T} strokeWidth={9} /><text y={252} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={128} fill={T}>{t}</text></g>;
export const Letrero: React.FC<{ y: number; t: string; k: number; col?: string; tam?: number; x?: number }> = ({ y, t, k, col = "#fff", tam = 76, x = 540 }) => { const w = t.length * tam * 0.6 + 70; return k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${rebote(k)})`}><rect x={-w / 2} y={-tam * 0.72} width={w} height={tam * 1.44} rx={28} fill={col} stroke={T} strokeWidth={10} /><text y={tam * 0.35} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={tam} fill={T}>{t}</text></g>; };
export const Mini: React.FC<{ c: Cam; y: number }> = ({ c, y }) => { const b = proy([-0.05, y, 0], c); return <ExpresMini x={b.x} y={b.y} k={b.m * 1.25} />; };
