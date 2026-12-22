// E127 · la escaladora DE ESPALDAS (de lado no se ven ni el lateral ni el gastón: la oposición mano ↔ pies es izquierda/derecha).
// Miembros con perfil de músculo (radio variable a lo largo del hueso), sombra propia y sombra dura sobre la pared, como la mano 3D.
import React from "react";
export type Pt = { x: number; y: number };
/** manoD/I = punto de agarre; dirD/I = hacia dónde apuntan los dedos (grados, 0 = derecha, −90 = arriba). codoDP = codo a mano (escorzos). */
export type Postura = { cadera: Pt; incl: number; manoD: Pt; manoI: Pt; pieD: Pt; pieI: Pt; dirD?: number; dirI?: number; palmaD?: boolean; codoD?: 1 | -1; codoI?: 1 | -1; codoDP?: Pt; rodD?: 1 | -1; rodI?: 1 | -1; mira?: number; puntaD?: number; puntaI?: number };
const T = "#141B26", PIEL = "#D9A57C", PIELS = "#A9714C", PIELL = "#EDC09A", TOP = "#D0A63C", TOPS = "#94721F", TOPL = "#E9C563", MALLA = "#34446B", MALLAS = "#1E2943", MALLAL = "#4C6194", PELO = "#4A2C1B", PELOS = "#2C190F", PELOL = "#7A4E32", GATO = "#D9472F", GATOS = "#96291A";
const ik = (a: Pt, b: Pt, l1: number, l2: number, s: number): Pt => {
  const dx = b.x - a.x, dy = b.y - a.y, D = Math.hypot(dx, dy) || 1, d = Math.min(l1 + l2 - 0.5, Math.max(Math.abs(l1 - l2) + 1, D)), k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), ux = dx / D, uy = dy / D;
  return { x: a.x + ux * k - uy * h * s, y: a.y + uy * k + ux * h * s };
};
const L = (a: number, b: number, t: number) => a + (b - a) * t, LP = (a: Pt, b: Pt, t: number): Pt => ({ x: L(a.x, b.x, t), y: L(a.y, b.y, t) });
const rad = (q: [number, number][], t: number) => { for (let i = 1; i < q.length; i++) if (t <= q[i][0]) { const u = (t - q[i - 1][0]) / (q[i][0] - q[i - 1][0]); return L(q[i - 1][1], q[i][1], u * u * (3 - 2 * u)); } return q[q.length - 1][1]; };
/** Eje del miembro con la articulación redondeada. */
const eje = (a: Pt, j: Pt, b: Pt) => { const p1 = LP(a, j, 0.8), p2 = LP(j, b, 0.2), o: Pt[] = []; for (let i = 0; i < 12; i++) o.push(LP(a, p1, i / 12)); for (let i = 0; i < 9; i++) { const t = i / 9; o.push(LP(LP(p1, j, t), LP(j, p2, t), t)); } for (let i = 0; i <= 12; i++) o.push(LP(p2, b, i / 12)); return o; };
const franja = (e: Pt[], q: [number, number][], k0: number, k1: number, t0 = 0, t1 = 1) => {
  const n = e.length - 1, A: Pt[] = [], B: Pt[] = [];
  for (let i = Math.round(t0 * n); i <= Math.round(t1 * n); i++) { const p = e[Math.max(0, i - 1)], s = e[Math.min(n, i + 1)], d = Math.hypot(s.x - p.x, s.y - p.y) || 1, nx = -(s.y - p.y) / d, ny = (s.x - p.x) / d, r = rad(q, i / n); A.push({ x: e[i].x + nx * r * k0, y: e[i].y + ny * r * k0 }); B.push({ x: e[i].x + nx * r * k1, y: e[i].y + ny * r * k1 }); }
  return `M${[...A, ...B.reverse()].map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L")} Z`;
};
type Q = [number, number][];
const BRAZO: Q = [[0, 33], [0.16, 34], [0.34, 27], [0.5, 21], [0.62, 26], [0.8, 19], [1, 14]];
const PIERNA: Q = [[0, 52], [0.18, 49], [0.38, 35], [0.5, 27], [0.64, 34], [0.82, 22], [1, 16]];
/** `luz`: lado iluminado (la luz viene de arriba a la izquierda, como en las manos 3D). */
const Miembro: React.FC<{ a: Pt; j: Pt; b: Pt; q: Q; c: string[]; corte?: number; c2?: string[] }> = ({ a, j, b, q, c, corte = 1, c2 = c }) => {
  const e = eje(a, j, b), lado = (i: number) => { const p = e[Math.max(0, i - 1)], s = e[Math.min(e.length - 1, i + 1)]; return -(s.y - p.y) * 0.55 + (s.x - p.x) * 0.83 > 0 ? 1 : -1; }, s1 = lado(7), s2 = lado(26), m = 0.5;
  const capa = (col: string[], t0: number, t1: number) => (<g>
    <path d={franja(e, q, -1, 1, t0, t1)} fill={col[0]} />
    {t0 < m && <path d={franja(e, q, 0.28 * s1, 1 * s1, t0, Math.min(m, t1))} fill={col[1]} opacity={0.75} />}
    {t1 > m && <path d={franja(e, q, 0.28 * s2, 1 * s2, Math.max(m, t0), t1)} fill={col[1]} opacity={0.75} />}
    {t0 < 0.4 && <path d={franja(e, q, -0.72 * s1, -0.5 * s1, 0.1, Math.min(0.36, t1))} fill={col[2]} opacity={0.8} />}
    {t1 > 0.6 && <path d={franja(e, q, -0.7 * s2, -0.48 * s2, Math.max(0.58, t0), Math.min(0.8, t1))} fill={col[2]} opacity={0.8} />}
  </g>);
  return (<g>
    <path d={franja(e, q, -1, 1)} fill={c[0]} stroke={T} strokeWidth={13} strokeLinejoin="round" /><circle cx={a.x} cy={a.y} r={q[0][1]} fill={c[0]} />
    {capa(c, 0, corte)}{corte < 1 && capa(c2, corte, 1)}
    {corte < 1 && <path d={franja(e, q, -1.16, 1.16, corte - 0.035, corte + 0.035)} fill={c[0]} stroke={T} strokeWidth={5} strokeLinejoin="round" />}
  </g>);
};
/** Mano agarrada al canto, por el dorso: palma, cuatro dedos que doblan sobre el canto y pulgar. `palma`: vista por la palma (invertido). */
const ManoG: React.FC<{ p: Pt; dir: number; muneca: Pt; esp?: boolean; palma?: boolean }> = ({ p, dir, esp, palma }) => (
  <g transform={`translate(${p.x} ${p.y}) rotate(${dir + 90}) scale(${esp ? -1 : 1} 1)`}>
    <path d={palma ? "M20 22 Q44 10 42 -10 Q40 -22 30 -16 Q24 -4 14 6 Z" : "M-20 26 Q-44 16 -42 -6 Q-40 -18 -30 -12 Q-26 0 -14 8 Z"} fill={PIEL} stroke={T} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-25 -6 Q-28 26 -16 48 H16 Q28 26 25 -6 Z" fill={PIEL} stroke={T} strokeWidth={6} strokeLinejoin="round" /><path d="M8 -4 Q14 24 8 46 H16 Q28 26 25 -6 Z" fill={PIELS} opacity={0.6} />
    {[-19, -6.5, 6.5, 19].map((x, i) => <g key={x}><rect x={x - 7.5} y={[-30, -36, -35, -27][i]} width={15} height={[34, 40, 39, 31][i]} rx={7.5} fill={PIEL} stroke={T} strokeWidth={5} /><path d={`M${x + 2.5} ${[-24, -30, -29, -21][i]} V0`} stroke={PIELS} strokeWidth={5} strokeLinecap="round" opacity={0.6} /></g>)}
    {!palma && <path d="M-19 4 h1 M-6 1 h1 M7 1 h1 M19 4 h1" stroke={PIELS} strokeWidth={9} strokeLinecap="round" />}{palma && <path d="M-16 10 Q0 18 18 6" stroke={PIELS} strokeWidth={5} fill="none" strokeLinecap="round" />}
  </g>);
/** Pie de gato, canto interior sobre la presa: talón hacia nosotros, puntera hacia fuera. `p` = donde pisa. */
const Gato: React.FC<{ p: Pt; l: 1 | -1; ang?: number }> = ({ p, l, ang = 0 }) => (
  <g transform={`translate(${p.x} ${p.y}) scale(${l} 1) rotate(${ang})`}>
    <path d="M-34 -42 Q-40 -12 -34 2 Q-10 12 24 8 Q48 8 50 -4 Q48 -18 26 -22 Q6 -28 0 -44 Z" fill={GATO} stroke={T} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-36 -8 Q-10 0 22 -4 Q40 -6 50 -4 Q48 8 24 8 Q-10 12 -34 2 Z" fill="#20242C" /><path d="M-34 -40 Q-38 -20 -36 -10 Q-26 -8 -20 -10 Q-26 -24 -22 -42 Z" fill={GATOS} />
    <path d="M-6 -30 L14 -16 M-12 -22 L4 -10" stroke="#F4E9D8" strokeWidth={5} strokeLinecap="round" /><path d="M-35 -44 H2" stroke={T} strokeWidth={9} strokeLinecap="round" />
  </g>);
const B1 = 122, B2 = 116, P1 = 156, P2 = 150;
export const Espalda: React.FC<{ p: Postura; sombra?: boolean }> = ({ p, sombra = true }) => {
  const g = (p.incl * Math.PI) / 180, R = (x: number, y: number): Pt => ({ x: p.cadera.x + x * Math.cos(g) - y * Math.sin(g), y: p.cadera.y + x * Math.sin(g) + y * Math.cos(g) }), S = (x: number, y: number) => { const q = R(x, y); return `${q.x.toFixed(1)} ${q.y.toFixed(1)}`; };
  // la muñeca queda detrás del agarre, en contra de los dedos
  const mun = (m: Pt, d: number): Pt => ({ x: m.x - Math.cos((d * Math.PI) / 180) * 46, y: m.y - Math.sin((d * Math.PI) / 180) * 46 }), dD = p.dirD ?? -90, dI = p.dirI ?? -90, mD = mun(p.manoD, dD), mI = mun(p.manoI, dI);
  const hD = R(60, -174), hI = R(-60, -174), cD = R(34, 0), cI = R(-34, 0), tD = { x: p.pieD.x - 16, y: p.pieD.y - 40 }, tI = { x: p.pieI.x + 16, y: p.pieI.y - 40 };
  const eD = p.codoDP ?? ik(hD, mD, B1, B2, p.codoD ?? 1), eI = ik(hI, mI, B1, B2, p.codoI ?? -1), kD = ik(cD, tD, P1, P2, p.rodD ?? -1), kI = ik(cI, tI, P1, P2, p.rodI ?? 1), id = React.useId().replace(/:/g, "");
  const torso = `M${S(-30, -208)} Q${S(-70, -204)} ${S(-88, -176)} Q${S(-86, -118)} ${S(-60, -78)} Q${S(-48, -56)} ${S(-50, -28)} H0 M0 0 M${S(-30, -208)} L${S(30, -208)} Q${S(70, -204)} ${S(88, -176)} Q${S(86, -118)} ${S(60, -78)} Q${S(48, -56)} ${S(50, -28)} L${S(-50, -28)} Q${S(-48, -56)} ${S(-60, -78)} Q${S(-86, -118)} ${S(-88, -176)} Q${S(-70, -204)} ${S(-30, -208)} Z`.replace(/^.*?M0 0 /, "");
  const glut = `M${S(-52, -34)} L${S(52, -34)} Q${S(84, 4)} ${S(70, 42)} Q${S(40, 66)} ${S(0, 44)} Q${S(-40, 66)} ${S(-70, 42)} Q${S(-84, 4)} ${S(-52, -34)} Z`;
  const cab = R(0, -262), mm = p.mira ?? 1, malla = [MALLA, MALLAS, MALLAL], top = [TOP, TOPS, TOPL], piel = [PIEL, PIELS, PIELL];
  return (
    <g style={sombra ? { filter: "drop-shadow(44px 52px 0 rgba(70,74,98,.8))" } : undefined}>
      <Miembro a={cI} j={kI} b={tI} q={PIERNA} c={malla} corte={0.9} c2={piel} /><Miembro a={cD} j={kD} b={tD} q={PIERNA} c={malla} corte={0.9} c2={piel} />
      <Gato p={p.pieI} l={-1} ang={p.puntaI} /><Gato p={p.pieD} l={1} ang={p.puntaD} />
      <Miembro a={hI} j={eI} b={mI} q={BRAZO} c={top} corte={0.68} c2={piel} />{!p.codoDP && <Miembro a={hD} j={eD} b={mD} q={BRAZO} c={top} corte={0.68} c2={piel} />}
      <path d={glut} fill={MALLA} stroke={T} strokeWidth={7} strokeLinejoin="round" /><path d={`M${S(8, -30)} Q${S(14, 20)} ${S(4, 44)} Q${S(44, 60)} ${S(70, 40)} Q${S(82, 4)} ${S(54, -30)} Z`} fill={MALLAS} opacity={0.55} /><path d={`M${S(0, -14)} Q${S(5, 20)} ${S(0, 42)}`} stroke={T} strokeWidth={6} fill="none" strokeLinecap="round" /><path d={`M${S(-56, 4)} Q${S(-50, -14)} ${S(-32, -18)}`} stroke={MALLAL} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={torso} fill={TOP} stroke={T} strokeWidth={7} strokeLinejoin="round" />
      <clipPath id={`t${id}`}><path d={torso} /></clipPath>
      <g clipPath={`url(#t${id})`} fill="none" strokeLinecap="round">
        <path d={`M${S(30, -215)} Q${S(40, -120)} ${S(18, -20)} L${S(100, -20)} L${S(110, -215)} Z`} fill={TOPS} opacity={0.6} />
        <path d={`M${S(-50, -178)} Q${S(-18, -160)} ${S(-20, -118)} Q${S(-34, -104)} ${S(-52, -112)}`} stroke={TOPS} strokeWidth={8} /><path d={`M${S(50, -178)} Q${S(18, -160)} ${S(20, -118)} Q${S(34, -104)} ${S(52, -112)}`} stroke={TOPS} strokeWidth={8} />
        <path d={`M${S(0, -190)} Q${S(3, -110)} ${S(0, -34)}`} stroke={TOPS} strokeWidth={7} /><path d={`M${S(-72, -170)} Q${S(-66, -128)} ${S(-52, -92)}`} stroke={TOPL} strokeWidth={10} opacity={0.9} /><path d={`M${S(-48, -52)} Q${S(-24, -40)} ${S(-6, -50)} M${S(46, -60)} Q${S(26, -46)} ${S(10, -54)}`} stroke={TOPS} strokeWidth={6} />
      </g>
      {p.codoDP && <Miembro a={hD} j={eD} b={mD} q={BRAZO} c={top} corte={0.68} c2={piel} />}
      {/* bolsa de magnesio */}
      <path d={`M${S(-52, -34)} Q${S(0, -26)} ${S(52, -34)}`} stroke={T} strokeWidth={14} fill="none" /><path d={`M${S(-52, -34)} Q${S(0, -26)} ${S(52, -34)}`} stroke="#3FB58A" strokeWidth={7} fill="none" />
      <g transform={`translate(${S(0, -20)}) rotate(${p.incl})`}><path d="M-26 -14 Q0 -22 26 -14 L22 36 Q0 48 -22 36 Z" fill="#3FB58A" stroke={T} strokeWidth={6} strokeLinejoin="round" /><path d="M8 -16 L26 -14 L22 36 Q14 42 6 42 Z" fill="#1F6E54" opacity={0.7} /><ellipse cy={-14} rx={25} ry={8} fill="#F7F4EC" stroke={T} strokeWidth={5} /></g>
      <ManoG p={p.manoI} dir={dI} muneca={mI} esp /><ManoG p={p.manoD} dir={dD} muneca={mD} palma={p.palmaD} />
      {/* cabeza girada hacia la presa: oreja, mandíbula y coleta */}
      <g transform={`translate(${cab.x} ${cab.y}) rotate(${p.incl * 0.5}) scale(${mm >= 0 ? 1 : -1} 1)`}>
        <path d="M-19 26 L-24 70 H24 L20 26 Z" fill={PIELS} stroke={T} strokeWidth={6} />
        <path d="M10 -40 Q52 -34 54 6 Q52 22 46 26 Q48 44 24 48 L0 44 Z" fill={PIEL} stroke={T} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-52 2 Q-54 -58 4 -62 Q46 -60 50 -22 Q38 -26 34 -12 L32 4 Q24 40 0 46 Q-48 44 -52 2 Z" fill={PELO} stroke={T} strokeWidth={6} strokeLinejoin="round" />
        <path d="M-6 -4 Q26 20 6 44 Q28 38 32 4 L34 -12 Q14 -12 -6 -4 Z" fill={PELOS} opacity={0.75} /><path d="M-36 -14 Q-26 -42 4 -46 M-40 6 Q-36 -8 -22 -16 M-8 -30 Q10 -40 30 -34" stroke={PELOL} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M32 2 Q46 -4 44 10 Q42 22 32 18 Z" fill={PIEL} stroke={T} strokeWidth={5} /><circle cx={38} cy={22} r={4} fill="#F2C230" stroke={T} strokeWidth={2.5} />
        <path d="M-22 -2 Q-56 34 -34 88 Q-30 112 -44 130 Q-8 128 -2 92 Q8 44 2 4 Z" fill={PELO} stroke={T} strokeWidth={6} strokeLinejoin="round" /><path d="M-14 12 Q-32 50 -20 88 M-4 20 Q-10 56 -10 92" stroke={PELOL} strokeWidth={5} fill="none" strokeLinecap="round" /><rect x={-26} y={-12} width={32} height={17} rx={8} fill="#E8507F" stroke={T} strokeWidth={5} />
      </g>
    </g>
  );
};
/** Las cuatro posturas; la presa que gira está siempre en (540, 700). */
export const POSTURAS: Record<string, Postura> = {
  agarra: { cadera: { x: 505, y: 1118 }, incl: 0, manoD: { x: 540, y: 690 }, manoI: { x: 385, y: 800 }, pieD: { x: 625, y: 1385 }, pieI: { x: 390, y: 1365 }, codoD: 1, codoI: -1 },
  // cuerpo FUERA, brazo largo, todo inclinado a la izquierda; pies en contra, debajo de la presa
  lateral: { cadera: { x: 292, y: 1010 }, incl: -24, manoD: { x: 552, y: 705 }, dirD: 2, manoI: { x: 142, y: 905 }, dirI: -100, pieD: { x: 560, y: 1150 }, pieI: { x: 500, y: 1270 }, codoD: 1, codoI: -1, rodI: 1, mira: 1 },
  invertido: { cadera: { x: 392, y: 800 }, incl: 0, manoD: { x: 545, y: 748 }, dirD: -78, palmaD: true, manoI: { x: 350, y: 372 }, pieD: { x: 600, y: 1010 }, pieI: { x: 225, y: 1020 }, codoD: 1, codoI: -1, mira: -1 },
  // cuerpo EN la presa, codo alto y fuera; empuja a la derecha y el pie izquierdo empuja al lado contrario
  gaston: { cadera: { x: 440, y: 1030 }, incl: 5, manoD: { x: 512, y: 705 }, dirD: 176, codoDP: { x: 668, y: 762 }, manoI: { x: 225, y: 905 }, dirI: -95, pieD: { x: 560, y: 1320 }, pieI: { x: 185, y: 1200 }, codoI: -1, mira: 1 },
};
