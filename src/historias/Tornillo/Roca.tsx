// E141 · y falta la roca: el cono se arranca con el tornillo → los diez peores de la prueba del DAV: 5 por la roca, 3 se salen, 2 se parten.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import type { P } from "../../piezas/kit";
import { Flecha, Mota, rebote, sv, tr } from "../Friend/comun";
import { cam, proy } from "./escena3d";
import { mezclaCam, ROJO, T, Toma } from "./comun";
type Tipo = "roca" | "sale" | "parte";
const TIPOS: Tipo[] = ["roca", "sale", "roca", "roca", "parte", "sale", "roca", "parte", "sale", "roca"];
const CONO = "M-2 -13 L-2 -92 L30 -84 L62 -50 L128 -15 L128 15 L58 56 L26 78 L-2 88 L-2 13 Z";
/** Un seguro en su trozo de roca (corte). k = cuánto ha salido (0–1). */
const Caso: React.FC<{ x: number; y: number; i: number; e: number; tira: number; k: number; apaga: number }> = ({ x, y, i, e, tira, k, apaga }) => {
  const t = TIPOS[i], roca = t === "roca", dx = -tira * 4 - k * (roca ? 128 : t === "sale" ? 120 : 96), rz = roca ? -9 * k : t === "parte" ? -16 * k : 0, id = `cs${i}`;
  const varilla = (a: number, b: number) => <><rect x={a} y={-13} width={b - a} height={26} rx={5} fill="#CBD3DC" stroke={T} strokeWidth={6} />{b > 90 && <rect x={78} y={-16} width={26} height={32} rx={6} fill="#FFC02E" stroke={T} strokeWidth={6} />}</>;
  return <g transform={`translate(${x} ${y}) scale(${rebote(e) * 0.84})`} opacity={(roca ? 1 : 1 - 0.55 * apaga) * Math.min(1, e * 3)} strokeLinejoin="round">
    <clipPath id={id}><rect x={0} y={-112} width={262} height={224} rx={22} /></clipPath>
    <rect x={0} y={-112} width={262} height={224} rx={22} fill="#E3CFAC" stroke={roca && k > 0.05 ? ROJO : T} strokeWidth={roca && k > 0.05 ? 13 : 9} /><g clipPath={`url(#${id})`}><path d={`M-10 ${-60 + (i % 3) * 22} q90 26 150 4 t150 12`} stroke="#B99A6C" strokeWidth={6} fill="none" /><path d={`M-10 ${50 + (i % 4) * 9} q80 -24 160 -4 t140 -10`} stroke="#B99A6C" strokeWidth={6} fill="none" />{[0, 1, 2, 3, 4].map((j) => <ellipse key={j} cx={40 + ((j * 97 + i * 31) % 200)} cy={-80 + ((j * 61 + i * 43) % 165)} rx={8} ry={6} fill={j % 2 ? "#FFF6E2" : "#A98A5C"} opacity={0.8} />)}<rect x={0} y={-112} width={12} height={224} fill="#8E9BAD" />
      {roca && k > 0.02 ? <path d={CONO} fill="#7B6547" stroke={T} strokeWidth={6} /> : <rect x={0} y={-17} width={134} height={34} fill="#5B4A36" />}{t === "parte" && varilla(44, 126)}</g>
    <g transform={`translate(${dx} ${k * k * 26}) rotate(${rz})`}>{roca && k > 0.02 && <path d={CONO} fill="#EAD9BA" stroke={T} strokeWidth={8} />}{roca && k <= 0.02 && tira > 0.6 && <path d={CONO} fill="none" stroke="#7B6547" strokeWidth={5} strokeDasharray="12 9" clipPath={`url(#${id})`} />}{varilla(-34, t === "parte" ? 44 : 126)}<path d="M-12 -40 V38 Q-12 62 -46 60 Q-74 54 -66 30 Q-52 12 -12 6" fill="#9FB0C4" stroke={T} strokeWidth={7} /><circle cx={-42} cy={38} r={11} fill="#16233A" /><path d="M-28 -20 H-10 V20 H-28 Z" fill="#DDE3EA" stroke={T} strokeWidth={6} /></g>
  </g>;
};
export const RocaFalla: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, ro = w("roca.", 25), pr = w("Probaron", 34) - 2, di = w("diez", 101), mi = w("mitad", 135), fa = w("falló", 143);
  if (f < pr) { const c = mezclaCam(cam(14, 3.0, [0.05, 0, 0]), cam(12, 4.4, [0.35, 0, 0]), sv(tr(f, 0, pr))), k = sv(tr(f, ro - 12, pr - 2)), P = (x: number, y: number) => { const q = proy([x, y, 0.01], c); return `${q.x} ${q.y}`; }; return <Toma o={{ cam: c, roca: { cerca: true, dentro: true, zc: 0 }, tornillo: { sin: true } }}>{[1, -1].map((s) => <g key={s} fill="none" strokeLinecap="round" strokeLinejoin="round">{[[T, 20], [ROJO, 11]].map(([q, W]) => <path key={q} d={`M${P(0.55, 0.05 * s)} L${P(0.42, 0.16 * s)} L${P(0.33, 0.2 * s)} L${P(0.2, 0.42 * s)} L${P(0.1, 0.47 * s)} L${P(0.02, 0.68 * s)}`} stroke={q as string} strokeWidth={W as number} pathLength={1} strokeDasharray={`${k} 2`} opacity={k > 0.02 ? 1 : 0} />)}</g>)}</Toma>; }
  // primero uno, grande, del que tiran cada vez más; luego se abre a los diez peores
  const g = f - pr, zo = di - 13, z = 1 - sv(tr(f, zo, zo + 13)), S = 1 + 1.7 * z, ten = tr(f, pr + 8, zo), tiraDe = (i: number) => (i ? tr(f, zo + 6, di + 6) : Math.min(1, 0.15 + ten * 0.95)) + (f > pr + 8 && f < fa ? 0.3 * Math.sin(f * 1.9 + i) * (i ? 1 : 0.4 + ten) : 0), sale = (i: number) => { const j = TIPOS.slice(0, i).filter((t) => t === TIPOS[i]).length; return sv(tr(f, (TIPOS[i] === "roca" ? mi : di) + j * 4, (TIPOS[i] === "roca" ? mi : di) + j * 4 + 11)); };
  const cx = 540 + 105 * z, cy = 952 - 40 * z, ox = 540 + (372 - 540) * z, oy = 952 + (540 - 952) * z, tw = sv(tr(f, pr + 8, pr + 18)) * (1 - tr(f, zo - 2, zo + 5));
  return <AbsoluteFill style={{ background: "linear-gradient(#35507A, #1D2C47)" }}><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <g transform={`translate(${cx - S * ox} ${cy - S * oy}) scale(${S})`}>{TIPOS.map((_, i) => { const x = 262 + (i % 2) * 400, y = 540 + Math.floor(i / 2) * 206, e = i ? tr(f, zo + 1 + i, zo + 8 + i) : Math.max(0.6, tr(g, 0, 7)); return e <= 0 ? null : <React.Fragment key={i}><Caso x={x} y={y} i={i} e={e} tira={Math.max(0, tiraDe(i))} k={sale(i)} apaga={sv(tr(f, mi - 4, mi + 4))} />{TIPOS[i] === "roca" && <Mota x={x} y={y} d={-1} t={f - mi - 2 - TIPOS.slice(0, i).filter((t) => t === "roca").length * 4} n={8} />}</React.Fragment>; })}</g>
    {tw > 0 && <Flecha x={352 + 5 * Math.sin(f * 1.9) * ten} y={650} a={180} largo={110 + 120 * ten} k={tw} c={ROJO} />}
    <g opacity={tr(g, 6, 14)}><rect x={170} y={1488} width={740} height={68} rx={22} fill="#fff" opacity={0.94} /><text x={540} y={1535} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={36} fill={T}>DAV, 2020 · 148 seguros dudosos</text></g>
  </svg></AbsoluteFill>;
};
