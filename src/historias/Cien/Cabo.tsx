// E138 · cuerda torcida de cáñamo, bulín, clavo con mosquetón de acero y cinta exprés. Solo para la hoja de arranques (puerta 1).
import React from "react";
export const T = "#141B26", NAR = "#FF6A1F", CAN = "#D9B679", CANS = "#8C6A38";
export type V = [number, number];
/** Curva suave (Catmull-Rom) muestreada por unos puntos. */
export const curva = (p: V[], n = 16): V[] => {
  const o: V[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)];
    for (let k = 0; k < n; k++) { const t = k / n, f = (q: 0 | 1) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t ** 3); o.push([f(0), f(1)]); }
  }
  return [...o, p[p.length - 1]];
};
const D = (p: V[]) => "M" + p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" L");
/** Cuerda de tres cabos torcidos: marcas en diagonal a distancia constante. `moderna` = la naranja de hoy (funda lisa). */
export const Cabo: React.FC<{ p: V[]; w: number; moderna?: boolean; tapa?: "butt" | "round" }> = ({ p, w, moderna, tapa = "round" }) => {
  const c = curva(p), m: React.ReactNode[] = []; let ac = 0;
  for (let i = 1; i < c.length; i++) {
    const dx = c[i][0] - c[i - 1][0], dy = c[i][1] - c[i - 1][1], l = Math.hypot(dx, dy) || 1; ac += l;
    if (ac >= w * 0.62) { ac = 0; const u = [dx / l, dy / l], n = [-u[1], u[0]], a = w * 0.42, b = w * 0.36; m.push(<path key={i} d={`M${c[i][0] - n[0] * a - u[0] * b} ${c[i][1] - n[1] * a - u[1] * b} Q${c[i][0]} ${c[i][1]} ${c[i][0] + n[0] * a + u[0] * b} ${c[i][1] + n[1] * a + u[1] * b}`} stroke={moderna ? "#FFB27F" : CANS} strokeWidth={w * (moderna ? 0.1 : 0.16)} fill="none" strokeLinecap="round" opacity={moderna ? 0.7 : 1} />); }
  }
  const s = { fill: "none", strokeLinecap: tapa, strokeLinejoin: "round" as const };
  return <g><path d={D(c)} stroke={T} strokeWidth={w * 1.36 + 2} {...s} /><path d={D(c)} stroke={moderna ? NAR : CAN} strokeWidth={w} {...s} />{m}</g>;
};
/** Bulín atado a la espalda: la vuelta de la barriga entra por los lados y la cuerda baja al compañero. */
export const Bulin: React.FC<{ w: number; ancho: number; baja: V[] }> = ({ w, ancho: A, baja }) => {
  const k = w / 22;
  return (<g>
    <Cabo w={w} p={[[-24 * k, 74 * k], [-20 * k, 104 * k], [6 * k, 114 * k], [30 * k, 102 * k], [32 * k, 74 * k]]} />
    <Cabo w={w} p={[[4 * k, 40 * k], [4 * k, 90 * k], ...baja]} />
    <Cabo w={w} p={[[-44 * k, 22 * k], [-34 * k, -10 * k], [8 * k, -20 * k], [44 * k, -6 * k], [48 * k, 22 * k]]} />
    <clipPath id="cintura"><rect x={-A - 3} y={-200} width={A * 2 + 6} height={400} /></clipPath><g clipPath="url(#cintura)"><Cabo w={w} p={[[-A - 26, -13 * k], [-A, -9 * k], [-A * 0.6, 3 * k], [-46 * k, 0], [-25 * k, 34 * k], [-24 * k, 78 * k]]} /></g>
    <Cabo w={w} p={[[32 * k, 78 * k], [28 * k, 30 * k], [22 * k, -14 * k], [30 * k, -56 * k]]} />
    <g clipPath="url(#cintura)"><Cabo w={w} p={[[-46 * k, 14 * k], [-34 * k, 42 * k], [6 * k, 50 * k], [46 * k, 34 * k], [58 * k, 8 * k], [A * 0.72, 1 * k], [A, -9 * k], [A + 26, -13 * k]]} /></g>
  </g>);
};
const PERA = "M0 0 C-30 4 -40 60 -34 108 C-30 142 30 142 34 108 C40 60 30 4 0 0 Z", BARRA = "M-35 96 C-33 142 33 142 35 96";
/** Mosquetón de acero en pera. `frente` = solo la barra de abajo, para que la cuerda pase por dentro. */
export const Pera: React.FC<{ frente?: boolean }> = ({ frente }) => { const d = frente ? BARRA : PERA; return <g fill="none"><path d={d} stroke={T} strokeWidth={24} /><path d={d} stroke="#9AA3AD" strokeWidth={13} />{!frente && <><path d="M-31 44 L-34 100" stroke="#DDE3E9" strokeWidth={6} strokeLinecap="round" /><path d="M29 38 h9 M31 98 h9" stroke={T} strokeWidth={5} /></>}</g>; };
/** Clavo de hierro metido a martillo en la grieta: solo asoman la cabeza y el ojo. Origen = la grieta. */
export const Clavo: React.FC<{ s?: number; grieta?: boolean; frente?: boolean }> = ({ s = 1, grieta, frente }) => (
  <g transform={`scale(${s})`} strokeLinejoin="round">{frente ? <g transform="translate(46 12)"><Pera frente /></g> : <>
    {grieta && <><path d="M-4 -190 L10 -120 L6 -50 L16 30 L4 120 L8 200 L-6 130 L-12 40 L-16 -40 L-10 -120 Z" fill="#33262B" /><path d="M12 -120 L9 -50 L19 30 L8 116" stroke="#FFF4DE" strokeWidth={5} fill="none" opacity={0.8} /></>}
    <path d="M10 -34 L44 -32 Q76 -26 76 6 Q76 40 44 42 L10 40 Z" fill="#8F98A2" stroke={T} strokeWidth={7} /><circle cx={46} cy={6} r={13} fill="#2A2E36" stroke={T} strokeWidth={5} />
    <path d="M-11 -42 L-4 -50 L9 -46 L14 -40 L12 44 L2 50 L-10 45 Z" fill="#59616B" stroke={T} strokeWidth={6} /><path d="M-5 -40 L-4 38" stroke="#C4CBD2" strokeWidth={5} strokeLinecap="round" /><path d="M-12 -40 L-2 -36 L15 -40" stroke={T} strokeWidth={3} fill="none" />
    <path d="M-20 58 q-4 30 2 58 M14 60 q4 20 0 36" stroke="#9A5230" strokeWidth={7} opacity={0.55} fill="none" strokeLinecap="round" />
    <g transform="translate(46 12)"><Pera /></g><path d="M36 -31 Q74 -28 76 6 L60 6 Q58 -12 38 -12 Z" fill="#A9B1BA" stroke={T} strokeWidth={5} /></>}
  </g>);
/** Chapa y cinta exprés de hoy. */
export const Expres: React.FC<{ s?: number; frente?: boolean }> = ({ s = 1, frente }) => frente ? <g transform={`scale(${s})`} fill="none"><path d="M-18 150 V160 Q-18 178 0 178 Q18 178 18 160 V150" stroke={T} strokeWidth={19} /><path d="M-18 150 V160 Q-18 178 0 178 Q18 178 18 160 V150" stroke="#DDE3E9" strokeWidth={9} /></g> : (
  <g transform={`scale(${s})`} strokeLinejoin="round"><path d="M-24 -30 H24 V6 Q24 34 0 34 Q-24 34 -24 6 Z" fill="#C4CBD2" stroke={T} strokeWidth={7} /><circle cy={-12} r={10} fill="#7E8791" stroke={T} strokeWidth={5} />
    <rect x={-17} y={16} width={34} height={54} rx={17} fill="none" stroke={T} strokeWidth={19} /><rect x={-17} y={16} width={34} height={54} rx={17} fill="none" stroke="#DDE3E9" strokeWidth={9} />
    <rect x={-13} y={62} width={26} height={62} rx={7} fill="#2F7DE0" stroke={T} strokeWidth={6} /><rect x={-18} y={116} width={36} height={62} rx={18} fill="none" stroke={T} strokeWidth={19} /><rect x={-18} y={116} width={36} height={62} rx={18} fill="none" stroke="#DDE3E9" strokeWidth={9} /></g>);
