// E137 · piezas comunes: cámaras, rótulos, cronómetro, rebobinado y cuánta cuerda ha pasado.
import React from "react";
import { fuenteTitulo } from "../../tema";
import type { Cam as Cam3 } from "./Manos";
import type { Cam, K, V } from "./sala";
export { cl, L, rebote, sv, Titular, tr } from "../Friend/comun";
import { cl, Flecha as Fl, L, rebote, sv } from "../Friend/comun";
/** La flecha, sin el puntito que deja cuando todavía no ha empezado a crecer. */
export const Flecha: typeof Fl = (p) => ((p as any).k ?? 1) < .08 ? null : <Fl {...(p as any)} />;
export type P = { e: any; d: number; dT?: number; pal: (w: string) => number | undefined };
export const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C", VE = "#35B06A";
/** Plano desde arriba (cerca de ella, con el suelo debajo) y plano general. */
export const alta = (h: number, z = 0): Cam => ({ pos: [1.35 + .2 * z, h + 1.45 + .1 * z, 2.05 + .3 * z], mira: [-.04, h - .16, .62], f: 960 });
export const gen = (y = 3.7, k = 0): Cam => ({ pos: [5.2, 4.6, 10.4], mira: [.1, y, .5], f: 1850 * (1 + k) });
const lv = (a: V, b: V, t: number): V => [L(a[0], b[0], t), L(a[1], b[1], t), L(a[2], b[2], t)];
export const mezCam = (a: Cam, b: Cam, t: number): Cam => ({ pos: lv(a.pos, b.pos, t), mira: lv(a.mira, b.mira, t), f: L(a.f, b.f, t) });
/** Primer plano de las manos (vista de los manuales). */
export const CM: Cam3 = { pos: [4.5, .75, 11.6], mira: [.6, -.95, 0] };
export const cam3 = (a: Cam3, b: Cam3, t: number): Cam3 => ({ pos: a.pos.map((v, i) => L(v, b.pos[i], t)), mira: a.mira.map((v, i) => L(v, b.mira[i], t)), fov: L(a.fov ?? 30, b.fov ?? 30, t) });
/** dm de cuerda que han pasado en el fotograma f: integra una velocidad (dm/s) dada por tramos [fotograma, velocidad]. */
export const pasa = (f: number, v: [number, number][]) => { let s = 0; for (let i = 0; i < f; i++) { let j = v.length - 1; while (j > 0 && v[j][0] > i) j--; const [a, va] = v[j], n = v[j + 1]; s += (n ? L(va, n[1], cl((i - a) / Math.max(1, n[0] - a))) : va) / 30; } return s; };
export const Capa: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg>;
/** Rótulo en placa. k = entrada (0–1, con rebote). */
export const Placa: React.FC<{ x: number; y: number; t: string; k?: number; col?: string; tam?: number; tinta?: string }> = ({ x, y, t, k = 1, col = AM, tam = 92, tinta = T }) => { const w = t.length * tam * (/\d/.test(t) ? .6 : .66) + 56; return k <= .01 ? null : <g transform={`translate(${x} ${y}) scale(${.5 + .5 * rebote(k)})`} opacity={cl(k * 3)}><rect x={-w / 2} y={-tam * .72} width={w} height={tam * 1.44} rx={tam * .34} fill={col} stroke={T} strokeWidth={12} /><text y={tam * .36} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={tam} fill={tinta}>{t}</text></g>; };
/** Metros que quedan, pegados a la regla. */
export const Metros: React.FC<{ c: K; m: number; k?: number; t?: string }> = ({ c, m, k = 1, t }) => { const p = c.p([-1.02, Math.max(.45, m), .02]); return <Placa x={Math.max(150, p.x - 130)} y={p.y} t={t ?? `${Math.max(0, Math.round(m))} m`} k={k} tam={80} />; };
/** Cronómetro de un segundo. */
export const Crono: React.FC<{ x: number; y: number; r: number; s: number; k?: number }> = ({ x, y, r, s, k = 1 }) => { const a = Math.min(1, s) * Math.PI * 2; return k <= .01 ? null : <g transform={`translate(${x} ${y}) scale(${rebote(k)})`} strokeLinejoin="round"><rect x={-r * .16} y={-r * 1.36} width={r * .32} height={r * .4} rx={r * .08} fill="#C9D2DB" stroke={T} strokeWidth={r * .07} /><circle r={r} fill="#F6F3EA" stroke={T} strokeWidth={r * .13} />
  <path d={s >= 1 ? `M0 ${-r * .86} A${r * .86} ${r * .86} 0 1 1 -.1 ${-r * .86} Z` : `M0 0 V${-r * .86} A${r * .86} ${r * .86} 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * r * .86} ${-Math.cos(a) * r * .86} Z`} fill={RO} opacity={.9} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0 ${-r * .86} V${-r * .74}`} transform={`rotate(${i * 36})`} stroke={T} strokeWidth={r * .045} />)}
  <path d={`M0 0 L${Math.sin(a) * r * .72} ${-Math.cos(a) * r * .72}`} stroke={T} strokeWidth={r * .08} strokeLinecap="round" /><circle r={r * .1} fill={T} /></g>; };
/** Rayas de velocidad que suben con la cuerda, a los lados de una vertical. */
export const Rayas: React.FC<{ f: number; k: number; x: number; y0: number; y1: number; an?: number }> = ({ f, k, x, y0, y1, an = 120 }) => k <= .02 ? null : <g strokeLinecap="round" stroke="#fff" strokeWidth={11} opacity={.9 * k}>{Array.from({ length: 6 }, (_, i) => { const t = ((f * .11 + i * .37) % 1), y = L(y1, y0, t), l = 130 * Math.sin(t * Math.PI), dx = (i % 2 ? 1 : -1) * (an + (i * 23) % 50); return l < 8 ? null : <path key={i} d={`M${x + dx} ${y} v${-l}`} />; })}</g>;
/** «◀◀» un instante: volvemos atrás. */
export const Rebobina: React.FC<{ f: number; dur?: number }> = ({ f, dur = 14 }) => f >= dur ? null : <Capa><rect width={1080} height={1920} fill={T} opacity={.35 * (1 - f / dur)} />{[0, 1, 2, 3].map((i) => <rect key={i} y={((i * 520 + f * 230) % 2100) - 100} width={1080} height={22} fill="#fff" opacity={.35} />)}<g transform={`translate(540 960) scale(${1 + .04 * f})`} fill="#fff" stroke={T} strokeWidth={16} strokeLinejoin="round" opacity={1 - sv((f - dur + 5) / 5)}><path d="M-10 -120 L-170 0 L-10 120 Z M160 -120 L0 0 L160 120 Z" /></g></Capa>;
export const Tacha: React.FC<{ x: number; y: number; r: number; k: number }> = ({ x, y, r, k }) => k <= 0 ? null : <g transform={`translate(${x} ${y})`} strokeLinecap="round" fill="none">{[[T, r * .42], [RO, r * .27]].map(([c, w]) => <g key={c as string} stroke={c as string} strokeWidth={w as number}><path d={`M${-r} ${-r} L${-r + 2 * r * cl(k * 2)} ${-r + 2 * r * cl(k * 2)}`} />{k > .5 && <path d={`M${r} ${-r} L${r - 2 * r * cl(k * 2 - 1)} ${-r + 2 * r * cl(k * 2 - 1)}`} />}</g>)}</g>;
