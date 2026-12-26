// E144 · el momento cero: el salto congelado y la cámara que lo rodea. Personajes de la cuenta (dibujo plano) sobre esqueleto en 3D (Altos/Cuerpo3).
import React from "react";
import { random } from "remotion";
import type { Gesto } from "../Giro/Espalda";
import { Agarre } from "../Altos/Pared3";
import { Cuerpo3 } from "../Altos/Cuerpo3";
import { camara, TALLA, type Pose } from "../Altos/esqueleto";
import { GS, NA } from "../Altos/muro";
import { Pared, META, SALE, PIE, SUELO } from "./sala";
const v3 = (x: number, y: number, n: number) => ({ x, y, n }), N = 82;
/** Los dos con la misma talla: en este vídeo solo cambia cuánto suben. */
export const Quien3: React.FC<{ q: "el" | "ella"; p: Pose; g?: Gesto; az?: number; x0?: number; sombra?: boolean; cae?: number; ropa?: string[] }> = ({ q, p, x0 = 540, ...o }) => {
  const k = TALLA[q], pp: any = { ...p }; for (const c of ["cadera", "hombros", "manoD", "manoI", "pieD", "pieI"]) { const a = (p as any)[c]; pp[c] = { x: a.x * k, y: a.y * k, n: a.n * k }; }
  return <g transform={`scale(${1 / k})`}><Cuerpo3 q={q} p={pp} x0={x0 * k} {...o} /></g>;
};
/** En el aire: dy = px por debajo del punto más alto; justo = brazos a tope, solo las yemas. */
export const vuela = (x: number, dy: number, o: Partial<Pose> = {}): Pose => ({ cadera: v3(x, 1000 + dy, 168), hombros: v3(x, 826 + dy, 128), giro: 0, mira: 90, nod: 24, manoD: v3(x + 56, META + 26 + dy, N), manoI: v3(x - 56, META + 26 + dy, N), agD: 0.1, agI: 0.1, pieD: v3(x + 58, 1318 + dy, 214), pieI: v3(x - 52, 1290 + dy, 236), pieGD: -24, pieGI: 24, talonD: 34, talonI: 34, codoD: v3(1, 0.4, 0.6), codoI: v3(-1, 0.4, 0.6), rodD: v3(0.5, -0.2, -1), rodI: v3(-0.5, -0.2, -1), ...o });
/** Ella pasando la presa: cuerpo más alto, codos doblados, manos sobre el canto. */
export const pasa = (x: number, sube = 0, cierra = 1): Pose => vuela(x, -96 - sube, { manoD: v3(x + 66, META + 4 - (cierra ? 0 : sube), N), manoI: v3(x - 66, META + 4 - (cierra ? 0 : sube), N), agD: cierra, agI: cierra });
/** Magnesio parado en el aire alrededor de las manos (posiciones en 3D). */
export const Motas: React.FC<{ x: number; az: number; x0: number; n?: number; y?: number }> = ({ x, az, x0, n = 46, y = META + 40 }) => { const C = camara(az, x0); return <g fill="#fff">{Array.from({ length: n }, (_, i) => { const a = random(`ma${i}`) * 6.28, r = 60 + random(`mr${i}`) * 230, p = { x: x + Math.cos(a) * r, n: N + 40 + Math.sin(a) * r * 0.8 }, s = 4 + random(`ms${i}`) * 11; return p.n < 8 ? null : <circle key={i} cx={C.x(p)} cy={y + (random(`my${i}`) - 0.42) * 420} r={s} opacity={0.5 + random(`mo${i}`) * 0.45} />; })}</g>; };
/** Pared, presas del salto y sala, desde cualquier ángulo. az 0 = de espaldas, 90 = de perfil. */
export const Esc: React.FC<{ az?: number; x0?: number; xs?: number[]; noche?: number; children?: React.ReactNode }> = ({ az = 0, x0 = 540, xs = [540], noche = 0, children }) => {
  const C = camara(az, x0), corte = 860, xc = C.x({ x: corte, n: 0 }), w = 64 * C.s, id = React.useId().replace(/:/g, ""), g = { az, x0 };
  return <g>
    {az > 0 && <g><defs><linearGradient id="ce-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A67A3" /><stop offset="1" stopColor="#8F8CC0" /></linearGradient></defs><rect x={-1600} y={-1400} width={4400} height={3100} fill="url(#ce-f)" />
      <g transform={`translate(${(90 - az) * 7} 0)`}><path d="M-900 420 H60 L190 1640 H-900 Z" fill="#7B78B2" /><path d="M60 420 L190 1640 H244 L104 420 Z" fill="#5E5B95" />{[[-300, 700, "#8E8BC4"], [-120, 560, "#C79A4A"], [-20, 900, "#8E8BC4"], [-220, 1050, "#C79A4A"], [20, 1300, "#8E8BC4"]].map(([x, y, c]) => <path key={`${x}${y}`} transform={`translate(${x} ${y}) scale(.6)`} d="M-60 -10 Q-52 -30 -10 -32 Q50 -30 58 -8 Q56 28 10 34 Q-50 30 -60 -10 Z" fill={c as string} />)}</g></g>}
    <g transform={`translate(${x0 * (1 - C.c)} 0) scale(${C.c} 1)`}>{az > 0 && <defs><clipPath id={id}><rect x={-3000} y={-1500} width={3000 + corte} height={6000} /></clipPath></defs>}<g clipPath={az > 0 ? `url(#${id})` : undefined}><Pared /></g></g>
    {az > 0 && <g><rect x={xc + w} y={-1200} width={1800} height={2900} fill="#2E2C52" />{[-120, 380, 880, 1380].map((y) => <g key={y}><path d={`M${xc + w} ${y} H${xc + w + 170 * C.s} M${xc + w + 6} ${y + 8} L${xc + w + 170 * C.s} ${y + 250}`} stroke="#4B4880" strokeWidth={20} /></g>)}<rect x={xc + w + 160 * C.s} y={-1200} width={34 * C.s} height={2840} fill="#5E5B95" /><rect x={xc} y={-1200} width={w} height={2840} fill="#DDBE90" />{[0.3, 0.52, 0.74].map((t) => <path key={t} d={`M${xc + w * t} -1200 V1640`} stroke="#BC9762" strokeWidth={4} />)}<rect x={xc} y={-1200} width={11 * C.s} height={2840} fill="#8683BD" />
      <rect x={-1600} y={SUELO} width={4400} height={1200} fill="#1F6E72" /><rect x={-1600} y={SUELO} width={4400} height={32} fill="#3C9A97" /></g>}
    {noche > 0 && <rect x={-1600} y={-1400} width={4400} height={4400} fill="#0E1026" opacity={noche} />}
    {xs.map((x) => <g key={x}>{[-82, 82].map((d) => <Agarre key={d} x={x + d} y={PIE + 12} col={GS} pie w={0.8} {...g} />)}{[-88, 88].map((d) => <Agarre key={d} x={x + d} y={SALE} col={GS} w={0.95} {...g} />)}<Agarre x={x} y={META} col={NA} w={1.5} {...g} /></g>)}
    {children}</g>;
};
