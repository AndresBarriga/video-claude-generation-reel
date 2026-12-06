// E94 v5: piezas comunes — roca, chapa a cualquier escala y cinta exprés (mosquetón de chapa + cinta + mosquetón de cuerda).
import React from "react";
import { Mosqueton, T, F } from "./Banco";

export const VERDE = "#3FA66B", ROJO = "#E5483B";
type Pt = { x: number; y: number };
const rotar = (p: Pt, deg: number) => { const t = (deg * Math.PI) / 180; return { x: p.x * Math.cos(t) - p.y * Math.sin(t), y: p.x * Math.sin(t) + p.y * Math.cos(t) }; };

/** Puntos locales del mosquetón: SENTADO = fondo de la curva de arriba (apoyado por el lomo); NARIZ = la punta. */
export const SENTADO = { x: -18, y: -150 }, PUNTA = { x: 64, y: -126 }, FONDO = { x: 6, y: 160 };
/** Coloca el mosquetón para que el punto local `a` caiga en (hx, hy). */
export const situa = (hx: number, hy: number, s: number, rot: number, a: Pt) => { const r = rotar({ x: a.x * s, y: a.y * s }, rot); return { x: hx - r.x, y: hy - r.y }; };
export const enMundo = (p: Pt, s: number, rot: number, a: Pt) => { const r = rotar({ x: a.x * s, y: a.y * s }, rot); return { x: p.x + r.x, y: p.y + r.y }; };

/** Fondo de roca caliza a pantalla completa (desplazable). */
export const Roca: React.FC<{ dx?: number; dy?: number; z?: number }> = ({ dx = 0, dy = 0, z = 1 }) => (
  <g transform={`translate(${540 + dx} ${960 + dy}) scale(${z}) translate(-540 -960)`}>
    <rect x={-1200} y={-1600} width={3480} height={5200} fill="#C2AE90" />
    {Array.from({ length: 40 }).map((_, i) => { const x = ((i * 397) % 2400) - 600, y = ((i * 613) % 4000) - 1200, r = 30 + ((i * 37) % 90); return <ellipse key={i} cx={x} cy={y} rx={r * 1.6} ry={r} fill={i % 3 ? "#B49F80" : "#CDBA9D"} opacity={0.8} />; })}
    {[[-200, -900, 200, 300], [700, -300, 900, 600], [100, 900, 380, 1500], [820, 1300, 600, 2200]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} Q${(a + c) / 2 + 60} ${(b + d) / 2} ${c} ${d}`} stroke="#8F7B5E" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />)}
  </g>
);

/** Chapa de acero: tornillo arriba, agujero de chapar con centro en (hx, hy). */
export const Chapa: React.FC<{ hx: number; hy: number; s?: number }> = ({ hx, hy, s = 1 }) => (
  <g transform={`translate(${hx} ${hy}) scale(${s})`}>
    <ellipse cx={8} cy={-90} rx={170} ry={250} fill="#000" opacity={0.12} />
    <path d="M-70 -330 L70 -330 Q130 -330 130 -270 L130 20 Q130 110 40 110 L-40 110 Q-130 110 -130 20 L-130 -270 Q-130 -330 -70 -330 Z" fill="#C9D1D8" stroke={T} strokeWidth={10} />
    <path d="M-96 -300 L-96 40" stroke="#EEF2F5" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    <circle cx={0} cy={-230} r={42} fill="#8A96A3" stroke={T} strokeWidth={8} /><path d="M-24 -230 L24 -230" stroke={T} strokeWidth={8} />
    <ellipse cx={0} cy={0} rx={56} ry={50} fill="#3A3F48" stroke={T} strokeWidth={8} />
  </g>
);

/** Cinta exprés colgando de la chapa. `rot` = giro del mosquetón de arriba; `nariz` true = enganchado por la punta.
 *  `tira` = punto hacia el que tira la cuerda (orienta la cinta). Devuelve el dibujo; el punto de la cuerda con `cuerdaEn`. */
export const geoCinta = (hx: number, hy: number, s: number, rot: number, nariz: boolean | number, largo = 300) => {
  const m = typeof nariz === "number" ? nariz : nariz ? 1 : 0, an = { x: SENTADO.x + (PUNTA.x - SENTADO.x) * m, y: SENTADO.y + (PUNTA.y - SENTADO.y) * m };
  const p = situa(hx, hy, s, rot, an), b = enMundo(p, s, rot, FONDO);
  const ang = rot * 0.3 * (1 - m), c = { x: b.x + Math.sin((-ang * Math.PI) / 180) * largo * s, y: b.y + Math.cos((ang * Math.PI) / 180) * largo * s };
  const q = situa(c.x, c.y, s, ang, SENTADO), r = enMundo(q, s, ang, { x: 6, y: 140 });
  return { p, b, c, q, r, ang };
};
export const Cinta: React.FC<{ hx: number; hy: number; s: number; rot?: number; nariz?: boolean | number; roto?: number; goma?: "abajo" | "dos" | null; color?: string; abre?: number; largo?: number }> = ({ hx, hy, s, rot = 0, nariz = false, roto = 0, goma = "abajo", color = "#3D7FD0", abre = 0, largo = 300 }) => {
  const g = geoCinta(hx, hy, s, rot, nariz, largo);
  return (
    <g>
      <Mosqueton x={g.p.x} y={g.p.y} s={s} rot={rot} roto={roto} marcas={false} abre={Math.max(abre, 0.3 * Number(nariz))} />
      <path d={`M${g.b.x} ${g.b.y} L${g.c.x} ${g.c.y}`} stroke={T} strokeWidth={70 * s} strokeLinecap="round" />
      <path d={`M${g.b.x} ${g.b.y} L${g.c.x} ${g.c.y}`} stroke={color} strokeWidth={52 * s} strokeLinecap="round" />
      <path d={`M${g.b.x - 10 * s} ${g.b.y + 30 * s} L${g.c.x - 10 * s} ${g.c.y - 30 * s}`} stroke="#fff" strokeWidth={8 * s} strokeLinecap="round" opacity={0.35} />
      <Mosqueton x={g.q.x} y={g.q.y} s={s} rot={g.ang} color="#9AA6B4" marcas={false} />
      {goma && <rect x={g.c.x - 34 * s} y={g.c.y + 10 * s} width={68 * s} height={34 * s} rx={12 * s} fill="#2B2F36" stroke={T} strokeWidth={6 * s} />}
      {goma === "dos" && <rect x={g.b.x - 34 * s} y={g.b.y - 44 * s} width={68 * s} height={34 * s} rx={12 * s} fill="#2B2F36" stroke={T} strokeWidth={6 * s} />}
    </g>
  );
};

/** Etiqueta con línea guía hacia un punto. */
export const Etiqueta: React.FC<{ x: number; y: number; tx: number; ty: number; t: string; k: number; color?: string; tam?: number }> = ({ x, y, tx, ty, t, k, color = "#fff", tam = 56 }) => k <= 0 ? null : (
  <g opacity={Math.min(1, k / 5)}>
    <path d={`M${x} ${y} L${tx} ${ty}`} stroke={T} strokeWidth={14} strokeLinecap="round" /><path d={`M${x} ${y} L${tx} ${ty}`} stroke={color} strokeWidth={6} strokeLinecap="round" />
    <circle cx={x} cy={y} r={12} fill={color} stroke={T} strokeWidth={5} />
    <text x={tx} y={ty + (ty < y ? -14 : 50)} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={tam} fill={color} stroke={T} strokeWidth={10} paintOrder="stroke">{t}</text>
  </g>
);
