// E140 · la cinta larga de cerca: larga, rígida, punta abierta, se engancha, se tira y se cierra sola.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import { AMA, Chapa, Normal, T, VER } from "./cinta";
import { type Cam2, L, LC, N, pop, type Pr, pt, tr, Vista, Quien, BIEN } from "./comun";
import { EnMano, FondoMacro, Protesta, TRAMPA } from "./Arranque";
export const Macro: React.FC<{ cam?: Cam2; children: React.ReactNode; encima?: React.ReactNode }> = ({ cam = [540, 960, 1], children, encima }) => <AbsoluteFill style={{ overflow: "hidden" }}><AbsoluteFill style={{ transform: `scale(${1 + (cam[2] - 1) * 0.25})` }}><FondoMacro /></AbsoluteFill><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960) scale(${cam[2]}) translate(${-cam[0]} ${-cam[1]})`}>{children}</g>{encima}</svg></AbsoluteFill>;
export const Flecha: React.FC<{ x: number; y: number; l: number; k: number; col?: string }> = ({ x, y, l, k, col = AMA }) => k <= 0 ? null : <g transform={`translate(${x} ${y})`} strokeLinecap="round" strokeLinejoin="round"><path d={`M0 0 V${l * k}`} stroke={T} strokeWidth={44} /><path d={`M-48 ${l * k - 30} L0 ${l * k + 44} L48 ${l * k - 30} Z`} fill={col} stroke={T} strokeWidth={26} /><path d={`M0 0 V${l * k}`} stroke={col} strokeWidth={24} /><path d={`M-48 ${l * k - 30} L0 ${l * k + 44} L48 ${l * k - 30} Z`} fill={col} /></g>;
export const Estallido: React.FC<{ x: number; y: number; t: string; k: number; s?: number }> = ({ x, y, t, k, s = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(-10) scale(${k * s})`}><path d="M-150 -40 L-176 -84 L-110 -66 L-84 -112 L-46 -68 L4 -110 L24 -64 L88 -84 L72 -40 L124 -8 L74 22 L96 72 L32 54 L8 96 L-32 56 L-80 86 L-84 40 L-148 46 L-116 4 Z" fill={AMA} stroke={T} strokeWidth={12} strokeLinejoin="round" /><text x={-24} y={16} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={60} fill={T}>{t}</text></g>;
/** Medida al lado de una cinta. */
const Medida: React.FC<{ x: number; y0: number; y1: number; k: number; col: string }> = ({ x, y0, y1, k, col }) => k <= 0 ? null : <g strokeLinecap="round">{[[T, 30], [col, 15]].map(([c, w]) => <path key={c} d={`M${x - 26} ${y0} h52 M${x} ${y0} V${L(y0, y1, k)} M${x - 26} ${L(y0, y1, k)} h52`} stroke={c as string} strokeWidth={w as number} fill="none" />)}</g>;
/** La chapa con la larga entrando: `e` 0–1 acercarse, `t` 0–1 tirar, `cierra` 0–1. */
export const Enganche: React.FC<{ e: number; t: number; cierra: number; mano?: boolean }> = ({ e, t, cierra, mano = true }) => { const x = L(L(840, 634, e), 566, t), y = L(L(1760, 1098, e), 1246, t), r = L(L(16, 5, e), 0, t); return <g><g transform="translate(540 890)"><Chapa /></g><g transform={`translate(${x} ${y}) rotate(${r}) scale(1.02)`}>{mano ? <EnMano abre={1 - cierra} l={620} y={400} brazo={[760, 968]} /> : null}</g>{e > 0.86 && <g transform="translate(540 890)"><Chapa labio /></g>}</g>; };
export const Clic: React.FC<Pr> = ({ en }) => {
  const f = useCurrentFrame(), a = en("larga"), ri = en("rígida.") - 2, pu = en("punta") - 4, ab = en("abierta:") - 3, eg = en("la", 2) - 6, ti = en("tiras…"), ci = en("cierra") - 1;
  if (f < a) { const u = tr(f, 0, a + 3), cam = LC(TRAMPA, [330, 800, 2.5], u); return <Vista cam={cam} encima={<g transform={`translate(${-500 * u} ${300 * u})`}><Protesta f={f + 40} /></g>}><Quien id="t2" p={{ ...BIEN, cabeza: -10, mB: [344, 962] }} cara="alivio" f={f} enMano={{ h: [322, 716], larga: true, abre: 1 }} /></Vista>; }
  if (f < eg) {
    const cam = LC([540, 960, 1.02], [590, 640, 1.85], tr(f, pu, 18)), g = f - ri, wag = g < 0 ? 0 : 15 * Math.exp(-g / 13) * Math.sin(g / 2.3), r = -9 + wag + 1.2 * Math.sin(f / 7), v = (t: string, w: [number, number], x: number, y: number, k: number, col?: string) => <N x={x} y={y} t={t} col={col} a={pt(cam, w)} s={0.92} k={k} />;
    return <Macro cam={cam} encima={<>{v("LA NORMAL", [236, 1110], 300, 1480, pop(f, a + 10) * (1 - tr(f, pu - 4, 5)))}{v("RÍGIDA", [632, 900], 846, 700, pop(f, ri) * (1 - tr(f, pu - 4, 5)))}{v("ABIERTA", [528, 588], 300, 1050, pop(f, ab), AMA)}</>}>
      <g transform="translate(210 770) scale(.9)"><Chapa /></g><g transform={`translate(212 ${770 + 18 + 186}) rotate(${2.5 * Math.sin(f / 8)}) scale(.9)`}><Normal /></g><g transform="translate(210 770) scale(.9)"><Chapa labio /></g>
      <Medida x={338} y0={805} y1={1300} k={tr(f, a + 5, 9) * (1 - tr(f, pu - 5, 6))} col="#fff" /><g transform={`translate(650 ${1180 + 26 * Math.exp(-(f - a) / 4)}) rotate(${r}) translate(0 -420) scale(.98)`}><Medidor k={tr(f, a + 1, 14) * (1 - tr(f, pu - 5, 6))} /><EnMano abre={1} /></g>
      {f > pu + 8 && <circle cx={536} cy={600} r={64 + 9 * Math.sin(f / 2.6)} fill="none" stroke={AMA} strokeWidth={9} opacity={tr(f, pu + 8, 6)} />}</Macro>;
  }
  const e = tr(f, eg - 2, 17), t = tr(f, ti, 11), c = tr(f, ci, 3), sh = f >= ci && f < ci + 8 ? 7 * Math.sin((f - ci) * 2.6) * (1 - (f - ci) / 8) : 0, cam = LC([540, 960, 1], [540, 1000, 1.14], tr(f, ti - 2, 16));
  return <Macro cam={[cam[0] + sh, cam[1] - sh, cam[2]]} encima={<><Flecha x={852} y={1080} l={210} k={tr(f, ti, 10) * (1 - tr(f, ci + 4, 6))} /><Estallido x={272} y={1020} t="¡CLIC!" k={pop(f, ci)} s={1.12} /><N x={262} y={1300} t="CERRADA" col={VER} a={pt(cam, [482, 1130])} s={0.95} k={pop(f, en("sola.") - 1)} /></>}>
    <Enganche e={e} t={t} cierra={c} />{f >= ci && f < ci + 9 && <circle cx={478} cy={1080} r={40 + (f - ci) * 16} fill="none" stroke="#fff" strokeWidth={14 * (1 - (f - ci) / 9)} />}</Macro>;
};
const Medidor: React.FC<{ k: number }> = ({ k }) => <Medida x={-158} y0={-320} y1={850} k={k} col={AMA} />;
