// E144 · 4) Primer plano 3D: en una décima, cinco centímetros; los dedos lo frenan. Y su espejo: ella cierra la mano antes del cero.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { Mano3D, type Cam as Cam3D } from "../../piezas/mano3d/Mano3D";
import { proyecta3 } from "../Presas/comun";
import { Cota, Fuente } from "../Altos/piezas";
import { Contador, cl, mix, pop, sv, tr, AM, RO, T, VE } from "./piezas";
import { kmh } from "./salto";
const COL = { presa: "#FFC02E", pared: "#5A5792", tuerca: "#2F2D55" }, EL = { ...COL, manga: "#D8543F", piel: "#D9A57C" }, ELLA = { ...COL, manga: "#E9B23C", piel: "#E3B08C" };
export const LEJOS: Cam3D = { pos: [1.75, 2.5, 9.8], mira: [-0.62, -0.72, 0.55] }, CERCA: Cam3D = { pos: [1.8, 1.5, 6.9], mira: [-0.1, -0.42, 0.7] };
const mezclaCam = (a: Cam3D, b: Cam3D, k: number): Cam3D => ({ pos: a.pos.map((v, i) => mix(v, b.pos[i], k)), mira: a.mira.map((v, i) => mix(v, b.mira[i], k)) });
const Capa: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg>;
/** Dónde caen las yemas (dm) en el estado «yemas». */
const YEMA = -0.02, X4 = [-0.36, -0.1, 0.16, 0.36];
/** Cronómetro: la aguja recorre una décima de segundo. */
const Crono: React.FC<{ k: number; e: number }> = ({ k, e }) => <g transform={`translate(212 1290) scale(${e})`}><rect x={-26} y={-168} width={52} height={34} rx={10} fill={T} stroke="#fff" strokeWidth={8} /><circle r={136} fill={T} stroke="#fff" strokeWidth={12} /><path d={`M0 0 V-108 A108 108 0 ${k > 0.5 ? 1 : 0} 1 ${108 * Math.sin(k * 6.283 * 0.999)} ${-108 * Math.cos(k * 6.283 * 0.999)} Z`} fill={RO} opacity={0.9} /><circle r={70} fill={T} /><text y={24} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={66} fill="#fff">{`0,${k >= 1 ? 1 : "0" + Math.floor(k * 10)}`}</text></g>;
export const EscCae5: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f1 = (pal("décima") ?? 14) - 2, f2 = (pal("cinco") ?? 54) + 6, fy = pal("Y") ?? 92, fd = pal("dedos.") ?? 132, k = tr(f, f1, f2), baja = 0.5 * k * k;
  // frenan: la mano tiembla y sigue resbalando; al final se va
  const fr = tr(f, fy, fd), fuera = tr(f, fd + 4, d), tem = Math.sin(f * 2.6) * 0.012 * (fr > 0 ? 1 : 0), dy = -baja - 0.05 * fr - 2.4 * fuera * fuera, cam = mezclaCam(mezclaCam(LEJOS, CERCA, 0.1 * tr(f, 0, fy)), CERCA, sv(tr(f, fy - 4, fy + 14)));
  const a = proyecta3([-1.12, YEMA, 0.6], cam), b = proyecta3([-1.12, YEMA - baja, 0.6], cam);
  return <AbsoluteFill><Mano3D tipo="cazo" de="yemas" a="fuera" t={0.5 * fuera} dy={dy} dx={tem} cam={cam} colores={EL} />
    <Capa>{X4.map((x, i) => { const p = proyecta3([x, YEMA - 0.03 * (i === 3 ? 2 : 0), 0.96], cam), q = proyecta3([x, YEMA - 0.03 * (i === 3 ? 2 : 0) + dy * (fuera > 0 ? 0 : 1) - 0.1 - (fuera > 0 ? 0.55 : 0), 0.96], cam); return baja > 0.02 ? <path key={x} d={`M${p.x} ${p.y} L${q.x} ${q.y}`} stroke="#fff" strokeWidth={30} strokeLinecap="round" opacity={0.34} /> : null; })}<Crono k={k} e={pop(f, 3, 8) * (1 - sv(tr(f, fy - 6, fy)))} />
      <g opacity={1 - tr(f, fy + 2, fy + 10)}><Cota a={[a.x, a.y]} b={[b.x, b.y]} c={RO} w={13} t={30} /></g></Capa>
    {f > f2 - 8 && <div style={{ position: "absolute", left: a.x - 316, top: (a.y + b.y) / 2 - 62, width: 280, textAlign: "right", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 92, lineHeight: 1.25, color: "#fff", WebkitTextStroke: `18px ${T}`, paintOrder: "stroke fill", transform: `scale(${0.6 + 0.4 * pop(f, f2 - 7, 8)})`, transformOrigin: "100% 50%", opacity: 1 - tr(f, fy + 2, fy + 10) }}>5 cm</div>}
    <Dedos cam={cam} dy={dy} k={sv(tr(f, fy + 6, fy + 20)) * (1 - tr(f, fd + 6, fd + 11))} f={f} />
    <Fuente t="Fuss y Niegl, 2006 · fuerza en los dedos al saltar" k={tr(f, fy + 4, fy + 12)} y={1476} /></AbsoluteFill>;
};
/** Yemas al rojo y flechas de lo que tiran hacia abajo. */
const Dedos: React.FC<{ cam: Cam3D; dy: number; k: number; f: number }> = ({ cam, dy, k, f }) => k <= 0 ? null : <Capa>{X4.map((x, i) => { const p = proyecta3([x, YEMA - 0.1 - (i === 3 ? 0.08 : 0) + dy, 0.98], cam), q = 0.5 + 0.5 * Math.sin(f * 0.55 + i * 0.7); return <g key={x} opacity={k}><circle cx={p.x} cy={p.y} r={52 + 22 * q} fill={RO} opacity={0.3} /><circle cx={p.x} cy={p.y} r={38} fill={RO} opacity={0.42} /><circle cx={p.x} cy={p.y} r={38} fill="none" stroke={RO} strokeWidth={11} />{[-1, 1].map((l) => <path key={l} d={`M${p.x + l * 0} ${p.y + 62} v${34 + 26 * q}`} stroke={RO} strokeWidth={l > 0 ? 13 : 0} strokeLinecap="round" />)}</g>; })}</Capa>;
export const EscCierra: React.FC<{ f: number; f1: number; f2: number; d: number }> = ({ f, f1, f2, d }) => {
  const k = sv(tr(f, f1, f2)), // empieza lejos, para que se vea la manga amarilla: es la mano de ella
    cam = mezclaCam({ pos: [1.9, 2.7, 13.6], mira: [-0.12, -0.62, 0.55] }, { pos: [1.8, 2.3, 10.2], mira: [-0.1, -0.28, 0.6] }, sv(tr(f, f1 - 6, d))), c = proyecta3([0, 0.05, 0.9], cam), v = kmh(80) * (1 - 0.86 * tr(f, 0, f2 + 4)), ok = pop(f, f2, 9);
  return <AbsoluteFill><Mano3D tipo="cazo" de="yemas" a="agarra" t={k} cam={cam} colores={ELLA} />
    <Capa>{ok > 0 && <g transform={`translate(${c.x + 330} ${c.y - 40}) scale(${ok})`}><circle r={72} fill={VE} stroke="#fff" strokeWidth={12} /><path d="M-32 2 L-9 27 L34 -24" fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></g>}</Capa>
    <Contador v={v} c={VE} /></AbsoluteFill>;
};
void cl; void AM;
