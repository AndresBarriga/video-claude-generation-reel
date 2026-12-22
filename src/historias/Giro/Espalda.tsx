// E127 · la escaladora DE ESPALDAS (lo que ves cuando miras a alguien escalar). El kit la dibuja de lado, y de lado no se ven
// ni el lateral ni el gastón: la oposición mano ↔ pies es izquierda/derecha. Origen = pantalla; todo en px.
import React from "react";
export type Pt = { x: number; y: number };
export type Postura = { cadera: Pt; incl: number; manoD: Pt; manoI: Pt; pieD: Pt; pieI: Pt; codoD?: 1 | -1; codoI?: 1 | -1; rodD?: 1 | -1; rodI?: 1 | -1; mira?: number };
const T = "#141B26", PIEL = "#D9A57C", PIELS = "#B9835B", TOP = "#C9A23C", TOPS = "#A17F28", MALLA = "#2E3A55", MALLAS = "#212B42", PELO = "#3A2418", PIE = "#D9472F";
const ik = (a: Pt, b: Pt, l1: number, l2: number, s: number): Pt => {
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.min(l1 + l2 - 0.5, Math.max(Math.abs(l1 - l2) + 1, Math.hypot(dx, dy))), k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u = { x: dx / Math.hypot(dx, dy), y: dy / Math.hypot(dx, dy) };
  return { x: a.x + u.x * k - u.y * h * s, y: a.y + u.y * k + u.x * h * s };
};
/** Miembro que se afina: de radio r1 a r2. */
const Tramo: React.FC<{ a: Pt; b: Pt; r1: number; r2: number; c: string }> = ({ a, b, r1, r2, c }) => {
  const an = Math.atan2(b.y - a.y, b.x - a.x), n = { x: -Math.sin(an), y: Math.cos(an) };
  const d = `M${a.x + n.x * r1} ${a.y + n.y * r1} L${b.x + n.x * r2} ${b.y + n.y * r2} A${r2} ${r2} 0 0 0 ${b.x - n.x * r2} ${b.y - n.y * r2} L${a.x - n.x * r1} ${a.y - n.y * r1} A${r1} ${r1} 0 0 0 ${a.x + n.x * r1} ${a.y + n.y * r1} Z`;
  return <path d={d} fill={c} />;
};
const Borde: React.FC<{ children: React.ReactNode }> = ({ children }) => <g stroke={T} strokeWidth={12} strokeLinejoin="round">{children}</g>;
/** Dibuja borde y relleno en dos pasadas: las articulaciones quedan sin raya. */
const Miembro: React.FC<{ p: Pt[]; r: number[]; c: string[] }> = ({ p, r, c }) => { const t = [0, 1].map((i) => <Tramo key={i} a={p[i]} b={p[i + 1]} r1={r[i]} r2={r[i + 1]} c={c[i]} />); return <g><Borde>{t}</Borde>{t}</g>; };
const B1 = 118, B2 = 112, P1 = 150, P2 = 148;
export const Espalda: React.FC<{ p: Postura }> = ({ p }) => {
  const g = (p.incl * Math.PI) / 180, R = (x: number, y: number): Pt => ({ x: p.cadera.x + x * Math.cos(g) - y * Math.sin(g), y: p.cadera.y + x * Math.sin(g) + y * Math.cos(g) });
  const hD = R(62, -178), hI = R(-62, -178), cD = R(34, 6), cI = R(-34, 6);
  const eD = ik(hD, p.manoD, B1, B2, p.codoD ?? 1), eI = ik(hI, p.manoI, B1, B2, p.codoI ?? -1), kD = ik(cD, p.pieD, P1, P2, p.rodD ?? -1), kI = ik(cI, p.pieI, P1, P2, p.rodI ?? 1);
  const cab = R(p.mira ?? 0, -262), pt = (q: Pt) => `${q.x} ${q.y}`;
  const torso = `M${pt(R(-74, -186))} Q${pt(R(-40, -214))} ${pt(R(0, -212))} Q${pt(R(40, -214))} ${pt(R(74, -186))} Q${pt(R(66, -110))} ${pt(R(46, -46))} L${pt(R(-46, -46))} Q${pt(R(-66, -110))} ${pt(R(-74, -186))} Z`;
  const cad = `M${pt(R(-46, -54))} L${pt(R(46, -54))} Q${pt(R(70, -4))} ${pt(R(60, 26))} Q${pt(R(0, 58))} ${pt(R(-60, 26))} Q${pt(R(-70, -4))} ${pt(R(-46, -54))} Z`;
  const pie = (q: Pt, k: Pt, l: number) => <g transform={`translate(${q.x} ${q.y}) rotate(${l * 24})`}><path d="M-19 -24 L19 -24 Q26 10 16 30 Q0 40 -16 30 Q-26 10 -19 -24 Z" fill={PIE} stroke={T} strokeWidth={6} strokeLinejoin="round" /><path d="M-15 -10 H15" stroke={T} strokeWidth={4} opacity={0.5} /></g>;
  const mano = (q: Pt, e: Pt) => <g transform={`translate(${q.x} ${q.y}) rotate(${(Math.atan2(q.y - e.y, q.x - e.x) * 180) / Math.PI})`}><rect x={-14} y={-20} width={46} height={40} rx={17} fill={PIEL} stroke={T} strokeWidth={6} />{[-9, 1, 11].map((y) => <path key={y} d={`M14 ${y} H29`} stroke={T} strokeWidth={3} opacity={0.55} />)}</g>;
  return (
    <g>
      <Miembro p={[cI, kI, p.pieI]} r={[37, 27, 17]} c={[MALLA, MALLA]} /><Miembro p={[cD, kD, p.pieD]} r={[37, 27, 17]} c={[MALLA, MALLA]} />
      {pie(p.pieI, kI, 1)}{pie(p.pieD, kD, -1)}
      <path d={cad} fill={MALLA} stroke={T} strokeWidth={6} strokeLinejoin="round" /><path d={`M${pt(R(0, -20))} Q${pt(R(3, 12))} ${pt(R(0, 38))}`} stroke={MALLAS} strokeWidth={6} fill="none" strokeLinecap="round" />
      <Miembro p={[hI, eI, p.manoI]} r={[25, 19, 14]} c={[PIEL, PIEL]} /><Miembro p={[hD, eD, p.manoD]} r={[25, 19, 14]} c={[PIEL, PIEL]} />
      <path d={torso} fill={TOP} stroke={T} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${pt(R(-38, -160))} Q${pt(R(-16, -130))} ${pt(R(-30, -96))} M${pt(R(38, -160))} Q${pt(R(16, -130))} ${pt(R(30, -96))} M${pt(R(0, -150))} L${pt(R(0, -70))}`} stroke={TOPS} strokeWidth={6} fill="none" strokeLinecap="round" />
      {/* bolsa de magnesio */}
      <path d={`M${pt(R(-46, -54))} L${pt(R(46, -54))}`} stroke="#E8E3D6" strokeWidth={9} /><g transform={`translate(${pt(R(0, -36))}) rotate(${p.incl})`}><path d="M-22 -16 H22 L18 30 Q0 38 -18 30 Z" fill="#E8E3D6" stroke={T} strokeWidth={6} strokeLinejoin="round" /><path d="M-21 -8 H21" stroke={T} strokeWidth={4} /></g>
      {mano(p.manoI, eI)}{mano(p.manoD, eD)}
      <g transform={`translate(${cab.x} ${cab.y}) rotate(${p.incl * 0.6})`}><rect x={-15} y={32} width={30} height={34} fill={PIELS} /><path d="M-46 0 Q-46 -54 0 -54 Q46 -54 46 0 Q46 44 0 48 Q-46 44 -46 0 Z" fill={PELO} stroke={T} strokeWidth={6} /><path d="M-14 6 Q-34 60 -8 112 Q6 122 12 104 Q30 54 14 6 Z" fill={PELO} stroke={T} strokeWidth={6} strokeLinejoin="round" /><rect x={-17} y={4} width={34} height={13} rx={6} fill="#3FD07F" stroke={T} strokeWidth={4} /><path d="M-28 -24 Q-10 -42 12 -40" stroke="#6B4A34" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
    </g>
  );
};
/** Las cuatro posturas; la presa que gira está siempre en (540, 700). */
export const POSTURAS: Record<string, Postura> = {
  agarra: { cadera: { x: 500, y: 1090 }, incl: 0, manoD: { x: 540, y: 690 }, manoI: { x: 392, y: 770 }, pieD: { x: 590, y: 1340 }, pieI: { x: 405, y: 1330 }, codoD: 1, codoI: -1 },
  lateral: { cadera: { x: 318, y: 985 }, incl: -20, manoD: { x: 556, y: 705 }, manoI: { x: 150, y: 960 }, pieD: { x: 575, y: 1110 }, pieI: { x: 500, y: 1210 }, codoD: 1, codoI: -1, rodD: -1, rodI: 1, mira: 6 },
  invertido: { cadera: { x: 400, y: 780 }, incl: 0, manoD: { x: 545, y: 742 }, manoI: { x: 370, y: 375 }, pieD: { x: 575, y: 960 }, pieI: { x: 265, y: 975 }, codoD: 1, codoI: -1 },
  gaston: { cadera: { x: 452, y: 950 }, incl: 5, manoD: { x: 552, y: 700 }, manoI: { x: 330, y: 830 }, pieD: { x: 540, y: 1215 }, pieI: { x: 255, y: 1105 }, codoD: 1, codoI: -1, mira: 4 },
};
