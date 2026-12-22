// E108 · el atleta DE FRENTE (como el original en la barra): dos brazos separados con codos hacia fuera, cara de frente,
// camiseta sin mangas y «rayos X»: los músculos que trabajan en rojo, latiendo.
import React from "react";
import { ATLETA, COL } from "./comun";

type Pt = { x: number; y: number };
export type Musculo = "dorsal" | "biceps" | "antebrazo" | "abdomen" | "pecho" | "hombro";
const L1 = 54, L2 = 52, PIEL = ATLETA.piel!, PIELS = ATLETA.pielSombra!, TINTA = "#141B26";

/** Codo para llevar la mano de h a t, doblando hacia fuera (lado = -1 izquierda, 1 derecha). */
const codo = (h: Pt, t: Pt, lado: number): Pt => {
  const dx = t.x - h.x, dy = t.y - h.y, d = Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy));
  const a = Math.atan2(dy, dx), b = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const e = (k: number) => ({ x: h.x + Math.cos(a + k * b) * L1, y: h.y + Math.sin(a + k * b) * L1 }), e1 = e(1), e2 = e(-1);
  return lado * e1.x + 0.3 * e1.y > lado * e2.x + 0.3 * e2.y ? e1 : e2;
};
const alcanza = (h: Pt, t: Pt): Pt => { const d = Math.hypot(t.x - h.x, t.y - h.y), m = Math.min(1, (L1 + L2 - 1) / d); return { x: h.x + (t.x - h.x) * m, y: h.y + (t.y - h.y) * m }; };
const capsula = (a: Pt, b: Pt, w: number, col: string, o = 1) => <path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={col} strokeWidth={w} strokeLinecap="round" opacity={o} />;

const Cara: React.FC<{ cara: string }> = ({ cara }) => {
  const st = { stroke: TINTA, strokeWidth: 4.5, strokeLinecap: "round" as const, fill: "none" };
  const ojos = cara === "risa" || cara === "alivio" ? <path d="M-17 -4 q6 -7 12 0 M5 -4 q6 -7 12 0" {...st} />
    : cara === "dolor" ? <path d="M-18 -8 l10 5 l-10 5 M18 -8 l-10 5 l10 5" {...st} />
    : <g><circle cx={-11} cy={-3} r={4} fill={TINTA} /><circle cx={11} cy={-3} r={4} fill={TINTA} /></g>;
  const cejas = cara === "esfuerzo" || cara === "dolor" ? <path d="M-20 -15 l12 5 M20 -15 l-12 5" {...st} /> : <path d="M-19 -14 h11 M8 -14 h11" {...st} />;
  const boca = cara === "esfuerzo" ? <rect x={-11} y={11} width={22} height={8} rx={2} fill="#fff" stroke={TINTA} strokeWidth={3} />
    : cara === "risa" ? <path d="M-12 9 Q0 9 12 9 Q10 22 0 22 Q-10 22 -12 9 Z" fill={TINTA} />
    : cara === "dolor" ? <path d="M-11 18 Q0 10 11 18" {...st} /> : <path d="M-9 13 Q0 18 9 13" {...st} />;
  return <g>{ojos}{cejas}{boca}</g>;
};

/** Atleta de frente. (x, y) = cadera; manos en coordenadas de mundo. `rodillas` 0–1 sube las rodillas (vistas de frente). */
export const Frontal: React.FC<{ x: number; y: number; s: number; mi: Pt; md: Pt; cara?: string; rojo?: Musculo[]; f: number; rodillas?: number; tiembla?: number; abre?: number }> = ({ x, y, s, mi, md, cara = "esfuerzo", rojo = [], f, rodillas = 0, tiembla = 0, abre = 0 }) => {
  const loc = (p: Pt) => ({ x: (p.x - x - tiembla) / s, y: (p.y - y) / s });
  const hi = { x: -56, y: -92 }, hd = { x: 56, y: -92 }, Mi = alcanza(hi, loc(mi)), Md = alcanza(hd, loc(md));
  const ci = codo(hi, Mi, -1), cd = codo(hd, Md, 1);
  const lat = 0.45 + 0.3 * (0.5 + 0.5 * Math.sin(f * 0.32)), R = (m: Musculo) => rojo.includes(m);
  const rod = (lado: number) => ({ x: lado * (22 + 10 * rodillas + 50 * abre), y: 66 - 70 * rodillas - 6 * abre }), pie = (lado: number) => ({ x: lado * (24 + 74 * abre), y: 130 - 64 * rodillas });
  const brazo = (h: Pt, c: Pt, m: Pt) => <g>{capsula(h, c, 30, PIEL)}{capsula(c, m, 27, PIEL)}<circle cx={m.x} cy={m.y} r={15} fill={PIEL} /></g>;
  return (
    <g transform={`translate(${x + tiembla} ${y}) scale(${s})`}>
      {[-1, 1].map((l) => <g key={l}>{capsula({ x: l * 20, y: 10 }, rod(l), 32, ATLETA.pantalon!)}{capsula(rod(l), pie(l), 28, ATLETA.pantalon!)}<path d={`M${pie(l).x - 18} ${pie(l).y + 6} h36`} stroke="#D9472F" strokeWidth={22} strokeLinecap="round" /></g>)}
      {/* torso en V (piel) + camiseta de tirantes */}
      <path d="M-66 -96 Q0 -112 66 -96 L44 -6 L-44 -6 Z" fill={PIEL} />
      <path d="M-40 -98 Q0 -84 40 -98 L50 -60 L40 -6 L-40 -6 L-50 -60 Z" fill={ATLETA.chaqueta} />
      <path d="M-30 -70 Q0 -60 30 -70 M-20 -40 Q0 -34 20 -40" stroke={ATLETA.chaquetaSombra} strokeWidth={4} fill="none" strokeLinecap="round" />
      <rect x={-46} y={-16} width={92} height={44} rx={14} fill={ATLETA.pantalon} />
      {R("dorsal") && <g opacity={lat} fill={COL.rojo}><path d="M-66 -94 L-44 -8 L-34 -56 L-44 -90 Z" /><path d="M66 -94 L44 -8 L34 -56 L44 -90 Z" /></g>}
      {R("pecho") && <g opacity={lat} fill={COL.rojo}><ellipse cx={-20} cy={-78} rx={18} ry={11} /><ellipse cx={20} cy={-78} rx={18} ry={11} /></g>}
      {R("abdomen") && <g opacity={lat} fill={COL.rojo}>{[-54, -38, -22].map((yy) => <g key={yy}><rect x={-15} y={yy} width={13} height={12} rx={4} /><rect x={2} y={yy} width={13} height={12} rx={4} /></g>)}</g>}
      {brazo(hi, ci, Mi)}{brazo(hd, cd, Md)}
      {R("hombro") && <g opacity={lat}><circle cx={-60} cy={-92} r={17} fill={COL.rojo} /><circle cx={60} cy={-92} r={17} fill={COL.rojo} /></g>}
      {R("biceps") && <g>{capsula(hi, ci, 22, COL.rojo, lat)}{capsula(hd, cd, 22, COL.rojo, lat)}</g>}
      {R("antebrazo") && <g>{capsula(ci, Mi, 20, COL.rojo, lat)}{capsula(cd, Md, 20, COL.rojo, lat)}</g>}
      <rect x={-12} y={-112} width={24} height={20} fill={PIELS} />
      <g transform="translate(0 -138)">
        {ATLETA.peinado === "coleta" && <path d="M-31 -4 Q-34 26 -22 34 L-14 6 Z M31 -4 Q34 26 22 34 L14 6 Z" fill={ATLETA.pelo} />}
        <circle r={31} fill={PIEL} />
        {ATLETA.barba && <path d="M-30 4 Q-28 34 0 36 Q28 34 30 4 Q20 18 0 18 Q-20 18 -30 4 Z" fill={ATLETA.barba} />}
        {ATLETA.peinado === "coleta" && <g><circle cx={0} cy={-40} r={17} fill={ATLETA.pelo} /><rect x={-14} y={-30} width={28} height={7} rx={3} fill="#E5484D" /></g>}
        <path d="M-30 -6 Q-30 -32 0 -33 Q30 -32 30 -6 Q24 -22 0 -24 Q-24 -22 -30 -6 Z" fill={ATLETA.pelo} />
        <g transform="translate(0 4)"><Cara cara={cara} /></g>
      </g>
    </g>
  );
};
