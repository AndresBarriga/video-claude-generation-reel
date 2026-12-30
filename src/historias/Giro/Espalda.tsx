// E127 · la escaladora DE SIEMPRE (kit: plana, sin contorno, cabeza redonda, melena), pero DE ESPALDAS: de lado no se ven ni el lateral
// ni el gastón. Mejoras discretas sobre el kit: dedos, pies de gato, un tono de sombra, cara girada con gesto y sombra en la pared.
import React from "react";
import { REPARTO } from "../../piezas/kit";
export type Pt = { x: number; y: number };
/** manoD/I = punto de agarre; dirD/I = hacia dónde apuntan los dedos (grados, 0 = derecha, −90 = arriba). codoDP = codo a mano (escorzos). */
export type Postura = { cadera: Pt; incl: number; manoD: Pt; manoI: Pt; pieD: Pt; pieI: Pt; dirD?: number; dirI?: number; palmaD?: boolean; codoD?: 1 | -1; codoI?: 1 | -1; codoDP?: Pt; codoIP?: Pt; rodD?: 1 | -1; rodI?: 1 | -1; mira?: number; puntaD?: number; puntaI?: number };
// Otro personaje: variables CSS --e-top, --e-piel… en un <g style>, y `corto` para quitar la melena.
// Colores de la escaladora de siempre (REPARTO.ella); el resto, un tono de sombra.
export const A = REPARTO.ella, v = (n: string, d: string) => `var(--e-${n}, ${d})`, PIEL = v("piel", A.piel!), PIELS = v("pielS", A.pielSombra!), TOP = v("top", A.chaqueta!), TOPS = v("topS", A.chaquetaSombra!), MALLA = v("malla", A.pantalon!), MALLAS = v("mallaS", "#1F2937"), PELO = v("pelo", A.pelo!), PELOL = v("peloL", "#5A3B28"), GATO = v("gato", "#D9472F"), OJO = "#141B26";
export const ik = (a: Pt, b: Pt, l1: number, l2: number, s: number): Pt => {
  const dx = b.x - a.x, dy = b.y - a.y, D = Math.hypot(dx, dy) || 1, d = Math.min(l1 + l2 - 0.5, Math.max(Math.abs(l1 - l2) + 1, D)), k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), ux = dx / D, uy = dy / D;
  return { x: a.x + ux * k - uy * h * s, y: a.y + uy * k + ux * h * s };
};
export const L = (a: number, b: number, t: number) => a + (b - a) * t, LP = (a: Pt, b: Pt, t: number): Pt => ({ x: L(a.x, b.x, t), y: L(a.y, b.y, t) });
const rad = (q: [number, number][], t: number) => { for (let i = 1; i < q.length; i++) if (t <= q[i][0]) { const u = (t - q[i - 1][0]) / (q[i][0] - q[i - 1][0]); return L(q[i - 1][1], q[i][1], u * u * (3 - 2 * u)); } return q[q.length - 1][1]; };
/** Eje del miembro con la articulación redondeada. */
const eje = (a: Pt, j: Pt, b: Pt) => { const p1 = LP(a, j, 0.8), p2 = LP(j, b, 0.2), o: Pt[] = []; for (let i = 0; i < 12; i++) o.push(LP(a, p1, i / 12)); for (let i = 0; i < 9; i++) { const t = i / 9; o.push(LP(LP(p1, j, t), LP(j, p2, t), t)); } for (let i = 0; i <= 12; i++) o.push(LP(p2, b, i / 12)); return o; };
const franja = (e: Pt[], q: [number, number][], k0: number, k1: number, t0 = 0, t1 = 1) => {
  const n = e.length - 1, A: Pt[] = [], B: Pt[] = [];
  for (let i = Math.round(t0 * n); i <= Math.round(t1 * n); i++) { const p = e[Math.max(0, i - 1)], s = e[Math.min(n, i + 1)], d = Math.hypot(s.x - p.x, s.y - p.y) || 1, nx = -(s.y - p.y) / d, ny = (s.x - p.x) / d, r = rad(q, i / n); A.push({ x: e[i].x + nx * r * k0, y: e[i].y + ny * r * k0 }); B.push({ x: e[i].x + nx * r * k1, y: e[i].y + ny * r * k1 }); }
  return `M${[...A, ...B.reverse()].map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L")} Z`;
};
type Q = [number, number][];
export const BRAZO: Q = [[0, 29], [0.5, 25], [1, 20]], PIERNA: Q = [[0, 41], [0.5, 34], [1, 25]];
export type Gesto = "normal" | "esfuerzo" | "miedo" | "alivio";
/** Miembro plano del kit con un solo tono de sombra por el lado de abajo/derecha. */
export const Miembro: React.FC<{ a: Pt; j: Pt; b: Pt; q: Q; c: string; s: string }> = ({ a, j, b, q, c, s }) => {
  const e = eje(a, j, b), lado = (i: number) => { const p = e[Math.max(0, i - 1)], n = e[Math.min(e.length - 1, i + 1)]; return -(n.y - p.y) * 0.55 + (n.x - p.x) * 0.83 > 0 ? 1 : -1; }, s1 = lado(7), s2 = lado(26), R1 = q[q.length - 1][1];
  return (<g><circle cx={a.x} cy={a.y} r={q[0][1]} fill={c} /><path d={`M${e.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L")}`} stroke={c} strokeWidth={R1 * 1.7} strokeLinejoin="round" fill="none" /><path d={franja(e, q, -1, 1)} fill={c} /><circle cx={b.x} cy={b.y} r={R1} fill={c} /><path d={franja(e, q, 0.42 * s1, s1, 0, 0.5)} fill={s} opacity={0.55} /><path d={franja(e, q, 0.42 * s2, s2, 0.5, 1)} fill={s} opacity={0.55} /></g>);
};
/** Mano del kit (redonda), con cuatro dedos sobre el canto y pulgar. `palma`: vista por la palma. */
export const ManoG: React.FC<{ p: Pt; dir: number; esp?: boolean; palma?: boolean }> = ({ p, dir, esp, palma }) => (
  <g transform={`translate(${p.x} ${p.y}) rotate(${dir + 90}) scale(${esp ? -1 : 1} 1)`} strokeLinecap="round">
    <path d={palma ? "M12 14 L32 -6" : "M-12 14 L-32 -4"} stroke={PIEL} strokeWidth={17} /><circle cx={0} cy={14} r={27} fill={PIEL} />
    {[-19, -6.5, 6.5, 19].map((x, i) => <path key={x} d={`M${x} 6 V${[-16, -23, -22, -13][i]}`} stroke={PIEL} strokeWidth={14} />)}
    {[-12.7, 0, 12.7].map((x, i) => <path key={x} d={`M${x} 0 V${[-14, -20, -13][i]}`} stroke={PIELS} strokeWidth={3.5} />)}{palma && <path d="M-15 16 Q2 26 18 12" stroke={PIELS} strokeWidth={4} fill="none" />}
  </g>);
/** Pie de gato pisando: talón hacia nosotros, puntera hacia fuera. */
export const Gato: React.FC<{ p: Pt; l: 1 | -1; ang?: number }> = ({ p, l, ang = 0 }) => (
  <g transform={`translate(${p.x} ${p.y}) scale(${l} 1) rotate(${ang})`}><path d="M-38 -46 Q-44 -12 -36 2 Q-10 10 28 8 Q54 8 56 -6 Q54 -22 28 -26 Q8 -32 4 -48 Z" fill={GATO} /><path d="M-39 -8 Q-10 0 24 -4 Q44 -8 56 -6 Q54 8 28 8 Q-10 12 -36 2 Z" fill="#141B26" /><path d="M-2 -32 L18 -18 M-10 -24 L6 -11" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.85} /></g>);
const Cara: React.FC<{ g: Gesto; k: number }> = ({ g, k }) => (
  <g strokeLinecap="round" fill="none" stroke={OJO}>
    {g === "alivio" ? <path d="M30 4 q8 -9 16 0" strokeWidth={6} /> : <ellipse cx={39} cy={2} rx={g === "miedo" ? 8 : 6.5} ry={g === "miedo" ? 11 : 8} fill={OJO} stroke="none" />}
    <path d={g === "esfuerzo" ? "M27 -20 L50 -10" : g === "miedo" ? "M28 -22 Q38 -32 50 -26" : "M28 -20 Q38 -26 49 -20"} strokeWidth={7} />
    {g === "esfuerzo" ? <path d="M38 28 h14" stroke="#fff" strokeWidth={9} /> : <path d={g === "miedo" ? "M44 30 a5 6 0 1 0 .1 0" : "M34 26 q8 8 17 2"} strokeWidth={5} />}<path d={`M${k} 0`} />
  </g>);
const B1 = 122, B2 = 116, P1 = 156, P2 = 150;
export const Espalda: React.FC<{ p: Postura; gesto?: Gesto; sombra?: boolean; corto?: boolean }> = ({ p, gesto = "normal", sombra = true, corto }) => {
  const g = (p.incl * Math.PI) / 180, R = (x: number, y: number): Pt => ({ x: p.cadera.x + x * Math.cos(g) - y * Math.sin(g), y: p.cadera.y + x * Math.sin(g) + y * Math.cos(g) });
  const mun = (m: Pt, d: number): Pt => ({ x: m.x - Math.cos((d * Math.PI) / 180) * 30, y: m.y - Math.sin((d * Math.PI) / 180) * 30 }), dD = p.dirD ?? -90, dI = p.dirI ?? -90, mD = mun(p.manoD, dD), mI = mun(p.manoI, dI);
  const hD = R(46, -172), hI = R(-46, -172), cD = R(24, 0), cI = R(-24, 0), tD = { x: p.pieD.x - 16, y: p.pieD.y - 44 }, tI = { x: p.pieI.x + 16, y: p.pieI.y - 44 };
  const eD = p.codoDP ?? ik(hD, mD, B1, B2, p.codoD ?? 1), eI = p.codoIP ?? ik(hI, mI, B1, B2, p.codoI ?? -1), kD = ik(cD, tD, P1, P2, p.rodD ?? -1), kI = ik(cI, tI, P1, P2, p.rodI ?? 1);
  const cab = R(0, -270), m = (p.mira ?? 1) >= 0 ? 1 : -1;
  return (
    <g style={sombra ? { filter: "drop-shadow(40px 48px 0 rgba(70,74,98,.55))" } : undefined}>
      <Miembro a={cI} j={kI} b={tI} q={PIERNA} c={MALLA} s={MALLAS} /><Miembro a={cD} j={kD} b={tD} q={PIERNA} c={MALLA} s={MALLAS} />
      <Gato p={p.pieI} l={-1} ang={p.puntaI} /><Gato p={p.pieD} l={1} ang={p.puntaD} />
      <Miembro a={hI} j={eI} b={mI} q={BRAZO} c={TOP} s={TOPS} /><Miembro a={hD} j={eD} b={mD} q={BRAZO} c={TOP} s={TOPS} />
      <g transform={`translate(${p.cadera.x} ${p.cadera.y}) rotate(${p.incl})`}>
        <rect x={-66} y={-206} width={132} height={216} rx={54} fill={TOP} /><path d="M28 -206 Q66 -200 66 -152 V-40 H34 Q46 -120 28 -206 Z" fill={TOPS} opacity={0.5} />
        <path d="M-34 -150 Q-14 -132 -22 -104 M34 -150 Q14 -132 22 -104" stroke={TOPS} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />
        <rect x={-64} y={-54} width={128} height={98} rx={44} fill={MALLA} /><path d="M0 -10 V36" stroke={MALLAS} strokeWidth={6} strokeLinecap="round" />
        <rect x={-66} y={-58} width={132} height={17} rx={8} fill="#F2C230" /><path d="M-24 -46 H24 L20 6 Q0 16 -20 6 Z" fill="#E8E3D6" /><path d="M8 -46 H24 L20 6 Q14 10 6 11 Z" fill="#B9B3A3" /><ellipse cy={-46} rx={24} ry={7} fill="#fff" />
      </g>
      <g transform={`translate(${cab.x} ${cab.y}) rotate(${p.incl * 0.5}) scale(${m} 1)`}>
        <circle r={66} fill={PIEL} /><path d="M20 63 A66 66 0 0 0 62 22 Q44 40 14 44 Z" fill={PIELS} opacity={0.6} /><Cara g={gesto} k={0} />
        <path d="M34 -57 A66 66 0 1 0 -8 65 Q16 52 14 16 Q12 -10 28 -34 Q32 -44 34 -57 Z" fill={PELO} /><path d="M28 -59 Q50 -46 60 -28 Q42 -36 24 -28 Z" fill={PELO} />
        {!corto && <><path d="M-64 0 Q-84 70 -62 142 Q-22 164 6 128 Q20 70 14 14 Z" fill={PELO} /><path d="M-46 -26 Q-34 -46 -10 -50 M-52 30 Q-60 82 -48 122 M-18 40 Q-22 88 -20 126" stroke={PELOL} strokeWidth={6} strokeLinecap="round" fill="none" /></>}
      </g>
      <ManoG p={p.manoI} dir={dI} esp /><ManoG p={p.manoD} dir={dD} palma={p.palmaD} />
    </g>
  );
};
/** Las cuatro posturas; la presa que gira está siempre en (540, 700). */
export const POSTURAS: Record<string, Postura> = {
  agarra: { cadera: { x: 470, y: 1112 }, incl: 0, manoD: { x: 540, y: 690 }, manoI: { x: 385, y: 800 }, pieD: { x: 625, y: 1385 }, pieI: { x: 390, y: 1365 }, codoD: 1, codoI: -1 },
  // cuerpo FUERA, brazo largo, todo inclinado a la izquierda; pies en contra, debajo de la presa
  lateral: { cadera: { x: 292, y: 1010 }, incl: -24, manoD: { x: 552, y: 705 }, dirD: 2, manoI: { x: 142, y: 905 }, dirI: -100, pieD: { x: 560, y: 1150 }, pieI: { x: 500, y: 1270 }, codoD: 1, codoI: -1, rodI: 1, mira: 1 },
  invertido: { cadera: { x: 392, y: 800 }, incl: 0, manoD: { x: 545, y: 748 }, dirD: -78, palmaD: true, manoI: { x: 350, y: 372 }, pieD: { x: 600, y: 1010 }, pieI: { x: 225, y: 1020 }, codoD: 1, codoI: -1, mira: -1 },
  // cuerpo EN la presa, codo alto y fuera; empuja a la derecha y el pie izquierdo empuja al lado contrario
  gaston: { cadera: { x: 428, y: 1064 }, incl: 5, manoD: { x: 512, y: 705 }, dirD: 176, codoDP: { x: 668, y: 778 }, manoI: { x: 225, y: 905 }, dirI: -95, pieD: { x: 560, y: 1320 }, pieI: { x: 185, y: 1200 }, codoI: -1, mira: 1 },
};
