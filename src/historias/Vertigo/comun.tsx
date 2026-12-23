// E134 · piezas comunes de las escenas: cuadro con escaladora + quien asegura, cota, rótulos y tiempos.
import React from "react";
import type { Escena } from "../../tipos";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { ASE, camara, CaboFreno, Cuerda, ELLA, Figura, Muro, posar, SombraSuelo, sum, type Cam, type Contactos, type Gesto, type Pose, type V } from "./mundo";
export const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C";
export type P = { e: Escena; d: number; en: (w: string, n?: number) => number };
export const s01 = (x: number) => { const t = Math.max(0, Math.min(1, x)); return t * t * (3 - 2 * t); };
export const tr = (f: number, a: number, n: number) => s01((f - a) / n);
export const L = (a: number, b: number, t: number) => a + (b - a) * t;
export const LV = (a: V, b: V, t: number): V => [L(a[0], b[0], t), L(a[1], b[1], t), L(a[2], b[2], t)];
export const LC = (a: Cam, b: Cam, t: number): Cam => ({ pos: LV(a.pos, b.pos, t), mira: LV(a.mira, b.mira, t), f: L(a.f, b.f, t), up: LV(a.up ?? [0, 1, 0], b.up ?? [0, 1, 0], t) });
/** Aparece con rebote leve. */
export const pop = (f: number, a: number) => { const x = Math.max(0, (f - a) / 9); return x <= 0 ? 0 : x >= 1 ? 1 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };
export const ARR = (H: number, k = 0): Cam => ({ pos: [.25, H + 2.05 - k, 1.75 - k * .4], mira: [.02, H - .1, .2], f: 1120, up: [0, 0, -1] });
export const LAT = (H: number, k = 1): Cam => ({ pos: [6.2 * k, H - 3.2, 9.6 * k], mira: [-.25, H - 2.75, 0], f: 1500 });
/** Agarrada: contactos relativos a la cadera (z de la pared = −0,36). */
export const BASE: Contactos = { mD: [.3, .96, -.3], mI: [-.46, .7, -.3], pD: [.36, -.62, -.24], pI: [-.27, -.77, -.24], cara: [.3, .5, .7] };
export const AS0 = { x: .62, z: 1.25 }, APR: V = [.02, 0, -.16];
export const ASEG = (alza = 1): Pose => posar({ mD: [.2, -.14, -.12], mI: [-.13, .34, -.37], pD: [.16, -.83, 0], pI: [-.16, -.83, .02], cara: [0, .2 + .7 * alza, -.7], codoD: [.8, -.2, .6], codoI: [-.7, -.7, .2], rodD: [.2, 0, -1], rodI: [-.2, 0, -1] });
/** El cuadro de siempre: pared a altura H, escaladora con la cadera en `o`, cuerda y quien asegura. */
export const Via: React.FC<{ cam: Cam; H: number; k: Contactos; o?: V; g?: Gesto; lado?: boolean; ojos?: [number, number]; alza?: number; detras?: boolean; holds?: { v: V; r: number; i: number; o?: number }[]; base?: V; encima?: (c: ReturnType<typeof camara>) => React.ReactNode; bajo?: (c: ReturnType<typeof camara>) => React.ReactNode; vin?: number }> = ({ cam, H, k, o, g = "miedo", lado, ojos, alza = 1, detras, holds, base, encima, bajo, vin = .55 }) => {
  const c = camara(cam), O: V = o ?? [0, H, .36], B = base ?? O, p = posar(k), ase = ASEG(alza), ho: V = [AS0.x, .92, AS0.z], ap = sum(ho, APR);
  const ag = (v: V): V => [B[0] + v[0], B[1] + v[1], 0];
  const cabo = <CaboFreno c={c} ap={ap} mano={sum(ho, ase.mD)} x={AS0.x} z={AS0.z} solo="cabo" />, viva = <Cuerda c={c} H={H} ap={ap} nudo={[O[0], O[1] + .02, O[2] - .09]} />;
  const aseg = <><SombraSuelo c={c} x={AS0.x} z={AS0.z} /><CaboFreno c={c} ap={ap} mano={ap} x={AS0.x} z={AS0.z} solo="aros" />{detras && <>{viva}{cabo}</>}<Figura c={c} o={ho} p={ase} t={ASE} />{!detras && <>{cabo}{viva}</>}</>;
  return <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, background: lado ? "#A9BACB" : "#5B4A3E" }}>
    <defs><filter id="vt-b"><feGaussianBlur stdDeviation="9" /></filter><radialGradient id="vt-v" cx=".5" cy=".55" r=".75"><stop offset=".55" stopColor="#0A0F18" stopOpacity="0" /><stop offset="1" stopColor="#0A0F18" stopOpacity={vin} /></radialGradient></defs>
    <Muro c={c} H={H} lado={lado} agarres={holds ? [] : [ag(BASE.mD), ag(BASE.mI)]} pies={holds ? [] : [ag(BASE.pD), ag(BASE.pI)]} propias={holds} limpio={false} />
    {bajo?.(c)}{aseg}<Figura c={c} o={O} p={p} t={ELLA} g={g} pared ojos={ojos} />
    <rect width={1080} height={1920} fill="url(#vt-v)" />{encima?.(c)}
  </svg>;
};
/** Cota vertical con cifra. */
export const CotaV: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; t: string; o?: number; col?: string; yc?: number; k?: number }> = ({ a, b, t, o = 1, col = AM, yc, k = 1 }) => {
  if (o <= 0) return null; const y = yc ?? (a.y + b.y) / 2, u = Math.max(0, Math.min(1, (a.y - y) / ((a.y - b.y) || 1))), x = a.x + (b.x - a.x) * u, w = 90 + t.length * 44;
  return <g opacity={Math.min(1, o * 2)} strokeLinecap="round" fill="none">{[[T, 28], [col, 13]].map(([c, s]) => <path key={c} d={`M${a.x} ${a.y} L${L(a.x, b.x, o)} ${L(a.y, b.y, o)} M${a.x - 32} ${a.y} h64 M${L(a.x, b.x, o) - 32} ${L(a.y, b.y, o)} h64`} stroke={c as string} strokeWidth={s as number} />)}
    <g transform={`translate(${x} ${y}) scale(${o * k})`}><rect x={-w / 2} y={-66} width={w} height={132} rx={30} fill={col} stroke={T} strokeWidth={12} /><text y={35} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={98} fill={col === AM ? T : "#fff"}>{t}</text></g></g>;
};
export const Ficha: React.FC<{ t: string; o: number; y?: number; izq?: number }> = ({ t, o, y = 1500, izq }) => <div style={{ position: "absolute", top: y, left: izq ?? 0, width: 1080, textAlign: izq === undefined ? "center" : "left", opacity: o }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 36, color: "#fff", background: "rgba(20,27,38,.82)", borderRadius: 14, padding: "8px 24px" }}>{t}</span></div>;
/** Diana sobre la presa que importa. */
export const Diana: React.FC<{ x: number; y: number; r: number; o: number; f: number }> = ({ x, y, r, o, f }) => o <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${o * (1 + .05 * Math.sin(f / 4))})`} fill="none"><ellipse rx={r} ry={r * .72} stroke={T} strokeWidth={24} /><ellipse rx={r} ry={r * .72} stroke={AM} strokeWidth={12} /><ellipse rx={r * 1.45} ry={r * 1.04} stroke={AM} strokeWidth={7} opacity={.65} /></g>;
export const Sudor: React.FC<{ x: number; y: number; r: number; f: number }> = ({ x, y, r, f }) => <g>{[[-1.2, -.6, 0], [1.25, -.5, 7], [-.9, -1.15, 13], [1, -1.1, 4]].map(([a, b, d], i) => { const u = ((f + d) % 20) / 20; return <path key={i} transform={`translate(${x + a * r * (1 + u * .5)} ${y + b * r - Math.sin(u * 3.14) * r * .2 + u * u * r * .5}) rotate(${a * 25}) scale(${r / 60})`} d="M0 -14 Q11 4 0 9 Q-11 4 0 -14 Z" fill="#7CC7F2" stroke={T} strokeWidth={3} opacity={1 - u} />; })}</g>;
