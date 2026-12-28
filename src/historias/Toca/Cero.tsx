// E144 · el momento cero: el salto congelado y la cámara que lo rodea. Personajes de la cuenta (dibujo plano) sobre esqueleto en 3D (Altos/Cuerpo3).
import React from "react";
import { useCurrentFrame } from "remotion";
import type { Gesto } from "../Giro/Espalda";
import { Agarre } from "../Altos/Pared3";
import { Cuerpo3 } from "../Altos/Cuerpo3";
import { camara, TALLA, type Pose } from "../Altos/esqueleto";
import { GS, NA } from "../Altos/muro";
import { Pared, META, SALE, PIE, SUELO } from "./sala";
const ROPA = { el: { "--e-top": "#D8543F", "--e-topS": "#A53A2A", "--e-malla": "#39424F", "--e-mallaS": "#262D37", "--e-pelo": "#2A1D15", "--e-peloL": "#4B3527" }, ella: { "--e-top": "#E9B23C", "--e-topS": "#B98420", "--e-malla": "#2E5E63", "--e-mallaS": "#1E4347" } } as Record<string, React.CSSProperties>;
/** Los dos con la misma talla: en este vídeo solo cambia cuánto suben. */
export const Quien3: React.FC<{ q: "el" | "ella"; p: Pose; g?: Gesto; az?: number; x0?: number; sombra?: boolean; cae?: number; /** el amigo del gorro */ amigo?: boolean }> = ({ q, p, x0 = 540, amigo, ...o }) => {
  const k = TALLA[q], pp: any = { ...p }; for (const c of ["cadera", "hombros", "manoD", "manoI", "pieD", "pieI"]) { const a = (p as any)[c]; pp[c] = { x: a.x * k, y: a.y * k, n: a.n * k }; }
  return <g transform={`scale(${1 / k})`}><Cuerpo3 q={q} p={pp} x0={x0 * k} estilo={amigo ? undefined : ROPA[q]} sinGorro={!amigo} {...o} /></g>;
};
/** Pared, presas del salto y sala, desde cualquier ángulo. az 0 = de espaldas, 90 = de perfil. */
/** La presa que no existe: contorno verde a trazos, 40 px (10 cm) por encima de la de verdad. */
const Fantasma: React.FC<{ x: number; az: number; x0: number; k: number }> = ({ x, az, x0, k }) => { const f = useCurrentFrame(), C = camara(az, x0), px = C.x({ x, n: 0 }), e = { strokeDashoffset: -f * 0.9, fill: "#4CC38A", fillOpacity: 0.5, stroke: "#8DF5C0", strokeWidth: 8, strokeDasharray: "18 12", strokeLinejoin: "round" as const, vectorEffect: "non-scaling-stroke" as const }, q = (v: number) => { const t = Math.max(0, Math.min(1, (v - 0.35) / 0.4)); return t * t * (3 - 2 * t); };
  return <g opacity={Math.min(1, k * 1.6)} transform={`translate(0 ${META - 40 * k + 2.2 * Math.sin(f * 0.16)})`}>{q(C.c) > 0 && <path opacity={q(C.c)} transform={`translate(${px - 58 * C.s} 0) scale(${C.c} 1)`} d="M-114 -14 Q-90 -30 0 -31 Q90 -30 115 -14 Q120 12 60 24 Q0 31 -60 23 Q-120 12 -114 -14 Z" {...e} />}{q(C.s) > 0 && <path opacity={q(C.s)} transform={`translate(${px + 93 * C.c} 0) scale(${C.s} 1)`} d="M-118 -10 Q-88 -22 -66 -8 Q-34 -6 0 -26 V26 Q-48 24 -84 20 Q-122 14 -118 -10 Z" {...e} />}</g>; };
export const Esc: React.FC<{ az?: number; x0?: number; xs?: number[]; noche?: number; /** presa imaginaria, 10 cm por encima (0–1) */ fantasma?: number; children?: React.ReactNode }> = ({ az = 0, x0 = 540, xs = [540], noche = 0, fantasma = 0, children }) => {
  // el canto se acerca al girar: de perfil, la base de las presas queda pegada a la pared
  const C = camara(az, x0), k = Math.max(0, Math.min(1, (az - 6) / 60)), corte = 860 - 220 * k * k * (3 - 2 * k), xc = C.x({ x: corte, n: 0 }), w = 64 * C.s, id = React.useId().replace(/:/g, ""), g = { az, x0 };
  return <g>
    {az > 0 && <g><defs><linearGradient id="ce-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6A67A3" /><stop offset="1" stopColor="#8F8CC0" /></linearGradient></defs><rect x={-1600} y={-1400} width={4400} height={3100} fill="url(#ce-f)" />
      <g transform={`translate(${(90 - az) * 7} 0)`}><path d="M-900 420 H60 L190 1640 H-900 Z" fill="#7B78B2" /><path d="M60 420 L190 1640 H244 L104 420 Z" fill="#5E5B95" />{[[-300, 700, "#8E8BC4"], [-120, 560, "#C79A4A"], [-20, 900, "#8E8BC4"], [-220, 1050, "#C79A4A"], [20, 1300, "#8E8BC4"]].map(([x, y, c]) => <path key={`${x}${y}`} transform={`translate(${x} ${y}) scale(.6)`} d="M-60 -10 Q-52 -30 -10 -32 Q50 -30 58 -8 Q56 28 10 34 Q-50 30 -60 -10 Z" fill={c as string} />)}</g></g>}
    <g transform={`translate(${x0 * (1 - C.c)} 0) scale(${C.c} 1)`}>{az > 0 && <defs><clipPath id={id}><rect x={-3000} y={-1500} width={3000 + corte} height={6000} /></clipPath></defs>}<g clipPath={az > 0 ? `url(#${id})` : undefined}><Pared /></g></g>
    {az > 0 && <g><rect x={xc + w} y={-1200} width={1800} height={2900} fill="#2E2C52" />{[-120, 380, 880, 1380].map((y) => <g key={y}><path d={`M${xc + w} ${y} H${xc + w + 170 * C.s} M${xc + w + 6} ${y + 8} L${xc + w + 170 * C.s} ${y + 250}`} stroke="#4B4880" strokeWidth={20} /></g>)}<rect x={xc + w + 160 * C.s} y={-1200} width={34 * C.s} height={2840} fill="#5E5B95" /><rect x={xc} y={-1200} width={w} height={2840} fill="#DDBE90" />{[0.3, 0.52, 0.74].map((t) => <path key={t} d={`M${xc + w * t} -1200 V1640`} stroke="#BC9762" strokeWidth={4} />)}<rect x={xc} y={-1200} width={11 * C.s} height={2840} fill="#8683BD" />
      <rect x={-1600} y={SUELO} width={4400} height={1200} fill="#1F6E72" /><rect x={-1600} y={SUELO} width={4400} height={32} fill="#3C9A97" /></g>}
    {noche > 0 && <rect x={-1600} y={-1400} width={4400} height={4400} fill="#0E1026" opacity={noche} />}
    {xs.map((x) => <g key={x}>{[-82, 82].map((d) => <Agarre key={d} x={x + d} y={PIE + 12} col={GS} pie w={0.8} {...g} />)}{[-88, 88].map((d) => <Agarre key={d} x={x + d} y={SALE} col={GS} w={0.95} {...g} />)}{fantasma > 0 && <Fantasma x={x} az={az} x0={x0} k={fantasma} />}<Agarre x={x} y={META} col={NA} w={1.5} {...g} /></g>)}
    {children}</g>;
};
