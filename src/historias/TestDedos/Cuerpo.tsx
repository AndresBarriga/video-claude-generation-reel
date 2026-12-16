// E112 · cuerpos sin mezcla de vistas: ESPALDA (colgado de la tabla, mirando a la pared: se ven la nuca, la espalda y
// los dedos agarrando el canto) y FRENTE (bloqueo en la barra, de pie). Mismo esqueleto que el atleta de frente de E108,
// pero parametrizado por persona (pelo, camiseta con mangas, piel) para el reparto nuevo.
import React from "react";

type Pt = { x: number; y: number };
export type Look = { camiseta: string; sombra: string; pantalon: string; piel: string; pielS: string; pelo: string; peinado: "melena" | "rizado" };
const L1 = 54, L2 = 52, TINTA = "#141B26";

const codo = (h: Pt, t: Pt, lado: number): Pt => {
  const dx = t.x - h.x, dy = t.y - h.y, d = Math.max(8, Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy)));
  const a = Math.atan2(dy, dx), b = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const e = (k: number) => ({ x: h.x + Math.cos(a + k * b) * L1, y: h.y + Math.sin(a + k * b) * L1 }), e1 = e(1), e2 = e(-1);
  return lado * e1.x + 0.3 * e1.y > lado * e2.x + 0.3 * e2.y ? e1 : e2;
};
const alcanza = (h: Pt, t: Pt): Pt => { const d = Math.hypot(t.x - h.x, t.y - h.y), m = Math.min(1, (L1 + L2 - 1) / d); return { x: h.x + (t.x - h.x) * m, y: h.y + (t.y - h.y) * m }; };
const cap = (a: Pt, b: Pt, w: number, col: string, o = 1) => <path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={col} strokeWidth={w} strokeLinecap="round" opacity={o} />;
const ROJO = "#F2545B";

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
const Piernas: React.FC<{ l: Look; abiertas?: number }> = ({ l, abiertas = 0 }) => <>{[-1, 1].map((s) => {
  const r = { x: s * (22 + 4 * abiertas), y: 66 }, p = { x: s * (24 + 8 * abiertas), y: 130 };
  return <g key={s}>{cap({ x: s * 20, y: 10 }, r, 32, l.pantalon)}{cap(r, p, 28, l.pantalon)}<path d={`M${p.x - 18} ${p.y + 6} h36`} stroke="#2B2B2B" strokeWidth={22} strokeLinecap="round" /></g>;
})}</>;
const Torso: React.FC<{ l: Look }> = ({ l }) => <>
  <path d="M-62 -96 Q0 -110 62 -96 L46 -6 L-46 -6 Z" fill={l.camiseta} />
  <path d="M-30 -66 Q0 -58 30 -66 M-22 -38 Q0 -32 22 -38" stroke={l.sombra} strokeWidth={4} fill="none" strokeLinecap="round" />
  <rect x={-46} y={-16} width={92} height={44} rx={14} fill={l.pantalon} />
</>;
/** Brazo con manga corta: hombro→codo (manga hasta la mitad), codo→mano en piel. rojo = antebrazo ardiendo. */
const Brazo: React.FC<{ h: Pt; c: Pt; m: Pt; l: Look; rojo?: number; mano?: React.ReactNode }> = ({ h, c, m, l, rojo = 0, mano }) => {
  const mid = { x: (h.x + c.x) / 2, y: (h.y + c.y) / 2 };
  return <g>{cap(h, c, 30, l.piel)}{cap(h, mid, 34, l.camiseta)}{cap(c, m, 27, l.piel)}{rojo > 0 && cap(c, m, 21, ROJO, rojo)}{mano ?? <circle cx={m.x} cy={m.y} r={15} fill={l.piel} />}</g>;
};

/** DE ESPALDA, colgado con las manos en mi/md (mundo) sobre un canto: nudillos y dedos por encima del borde. */
export const Espalda: React.FC<{ x: number; y: number; s: number; mi: Pt; md: Pt; l: Look; arde?: number; tiembla?: number }> = ({ x, y, s, mi, md, l, arde = 0, tiembla = 0 }) => {
  const loc = (p: Pt) => ({ x: (p.x - x - tiembla) / s, y: (p.y - y) / s });
  const hi = { x: -54, y: -92 }, hd = { x: 54, y: -92 }, Mi = alcanza(hi, loc(mi)), Md = alcanza(hd, loc(md));
  const ci = codo(hi, Mi, -1), cd = codo(hd, Md, 1);
  const dorso = (m: Pt) => <g><ellipse cx={m.x} cy={m.y + 6} rx={15} ry={17} fill={l.piel} />{[-9, -3, 3, 9].map((dx) => <ellipse key={dx} cx={m.x + dx} cy={m.y - 8} rx={3.6} ry={6} fill={l.pielS} />)}</g>;
  return (
    <g transform={`translate(${x + tiembla} ${y}) scale(${s})`}>
      <Piernas l={l} />
      <Torso l={l} />
      <path d="M0 -92 V-14" stroke={l.sombra} strokeWidth={3} opacity={0.5} />
      <Brazo h={hi} c={ci} m={Mi} l={l} rojo={arde} mano={dorso(Mi)} />
      <Brazo h={hd} c={cd} m={Md} l={l} rojo={arde} mano={dorso(Md)} />
      <rect x={-12} y={-112} width={24} height={20} fill={l.pielS} />
      <g transform="translate(0 -136)">
        <circle r={31} fill={l.piel} />
        {l.peinado === "melena" ? <path d="M-33 -4 Q-34 -34 0 -35 Q34 -34 33 -4 Q36 30 26 62 Q0 70 -26 62 Q-36 30 -33 -4 Z" fill={l.pelo} />
          : <g fill={l.pelo}>{[[-20, -18], [0, -26], [20, -18], [-26, 2], [26, 2], [-14, 10], [14, 10], [0, 6]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={15} />)}</g>}
        <ellipse cx={-31} cy={2} rx={6} ry={9} fill={l.piel} /><ellipse cx={31} cy={2} rx={6} ry={9} fill={l.piel} />
      </g>
    </g>
  );
};
/** DE FRENTE. (x, y) = cadera; manos mi/md en mundo. */
export const Frente: React.FC<{ x: number; y: number; s: number; mi: Pt; md: Pt; l: Look; cara?: string; arde?: number; tiembla?: number }> = ({ x, y, s, mi, md, l, cara = "esfuerzo", arde = 0, tiembla = 0 }) => {
  const loc = (p: Pt) => ({ x: (p.x - x - tiembla) / s, y: (p.y - y) / s });
  const hi = { x: -54, y: -92 }, hd = { x: 54, y: -92 }, Mi = alcanza(hi, loc(mi)), Md = alcanza(hd, loc(md));
  const ci = codo(hi, Mi, -1), cd = codo(hd, Md, 1);
  return (
    <g transform={`translate(${x + tiembla} ${y}) scale(${s})`}>
      {l.peinado === "melena" && <path d="M-33 -150 Q-38 -96 -28 -78 L28 -78 Q38 -96 33 -150 Z" fill={l.pelo} />}
      <Piernas l={l} />
      <Torso l={l} />
      <Brazo h={hi} c={ci} m={Mi} l={l} rojo={arde} />
      <Brazo h={hd} c={cd} m={Md} l={l} rojo={arde} />
      <rect x={-12} y={-112} width={24} height={20} fill={l.pielS} />
      <g transform="translate(0 -138)">
        <circle r={31} fill={l.piel} />
        {l.peinado === "melena" ? <path d="M-31 -2 Q-32 -33 0 -34 Q32 -33 31 -2 Q22 -24 0 -24 Q-14 -24 -24 -12 Z" fill={l.pelo} />
          : <g fill={l.pelo}>{[[-20, -22], [0, -30], [20, -22], [-28, -6], [28, -6]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={14} />)}</g>}
        <g transform="translate(0 4)"><Cara cara={cara} /></g>
      </g>
    </g>
  );
};
