// E138 · el escalador de hoy y el de 1926, de espaldas, con las piezas de la figura de la cuenta (Giro/Espalda). Se le puede cambiar cada cosa.
import React from "react";
import { BRAZO, Gato, ik, LP, ManoG, Miembro, PIERNA, type Gesto, type Postura, type Pt } from "../Giro/Espalda";
import { Bulin, Cabo, CAN, CANS, T, type V } from "./Cabo";
export type Ropa = { viejo?: boolean; suela?: boolean; atado?: boolean; /** quien asegura: otra persona */ otra?: boolean };
const HOY = { top: "#3E6FB0", topS: "#294E80", pan: "#4A5262", panS: "#2C3340", piel: "#D9A57C", pielS: "#B6835C", pelo: "#2B1C14" }, ANT = { top: "#3F6650", topS: "#2A4637", pan: "#7A5B41", panS: "#543C2A", piel: "#E3B08A", pielS: "#BC8460", pelo: "#6B4326" };
const HOY2 = { top: "#8A5BB0", topS: "#643F85", pan: "#2F4A52", panS: "#1F333A", piel: "#C98F66", pielS: "#A26E4A", pelo: "#A8492A" }, ANT2 = { top: "#5A6478", topS: "#3D4557", pan: "#6B6152", panS: "#4A4236", piel: "#D9A57C", pielS: "#B27F58", pelo: "#3B3431" };
/** Zapatilla de lona con cordones y suela de cáñamo trenzado, pisando (talón hacia nosotros). */
const Alpargata: React.FC<{ p: Pt; l: 1 | -1; ang?: number }> = ({ p, l, ang = 0 }) => (
  <g transform={`translate(${p.x} ${p.y}) scale(${l} 1) rotate(${ang})`} strokeLinecap="round"><path d="M-40 -50 Q-48 -14 -40 0 Q-10 8 30 6 Q58 6 60 -8 Q56 -26 30 -30 Q10 -36 6 -52 Z" fill="#E9DDBF" /><path d="M10 -30 Q34 -28 46 -20 L40 -8 Q20 -14 0 -14 Z" fill="#CDBB92" />
    <path d="M-43 -9 Q-10 -1 28 -5 Q48 -8 61 -8 Q62 12 30 13 Q-10 17 -41 7 Z" fill={CAN} />{[-34, -21, -8, 5, 18, 31, 44].map((x) => <path key={x} d={`M${x} 9 l9 -12`} stroke={CANS} strokeWidth={4} />)}<path d="M-6 -38 L14 -24 M-16 -30 L4 -17" stroke="#7B4A2A" strokeWidth={5} /></g>);
const Cara: React.FC<{ g: Gesto; viejo?: boolean }> = ({ g, viejo }) => (<g strokeLinecap="round" fill="none" stroke={T}>
  {g === "alivio" ? <path d="M30 4 q8 -9 16 0" strokeWidth={6} /> : <><ellipse cx={39} cy={2} rx={g === "miedo" ? 11 : 7} ry={g === "miedo" ? 14 : 8} fill={g === "miedo" ? "#fff" : T} strokeWidth={g === "miedo" ? 4 : 0} />{g === "miedo" && <circle cx={42} cy={6} r={5} fill={T} stroke="none" />}</>}
  <path d={g === "esfuerzo" ? "M27 -20 L50 -10" : g === "miedo" ? "M26 -24 Q38 -36 52 -30" : "M28 -20 Q38 -26 49 -20"} strokeWidth={7} />
  {g === "alivio" ? <path d="M34 25 q9 10 19 1" strokeWidth={6} /> : g === "miedo" ? <ellipse cx={46} cy={36} rx={7} ry={9} fill={T} stroke="none" /> : <path d="M37 30 h14" stroke="#fff" strokeWidth={9} />}
  {viejo && <path d="M31 22 Q46 14 60 21 Q48 28 31 22 Z" fill="#6B4326" stroke="none" />}</g>);
const B1 = 122, B2 = 116, P1 = 156, P2 = 150;
/** `baja` = por dónde sigue la cuerda desde la cintura (puntos relativos a la cadera). `sudor` = gotas. */
export const Cuerpo: React.FC<{ p: Postura; g?: Gesto; r?: Ropa; baja?: V[]; sudor?: boolean; w?: number; sombra?: boolean; /** se dibuja encima del torso y debajo de la cabeza */ espalda?: React.ReactNode; /** detrás del cuerpo */ detras?: React.ReactNode; sinCuerda?: boolean }> = ({ p, g = "normal", r = {}, baja, sudor, w = 20, sombra = true, espalda, detras, sinCuerda }) => {
  const v = r.viejo, otra = r.otra, C = v ? (otra ? ANT2 : ANT) : otra ? HOY2 : HOY, suela = r.suela ?? v, atado = r.atado ?? v;
  const a = (p.incl * Math.PI) / 180, R = (x: number, y: number): Pt => ({ x: x * Math.cos(a) - y * Math.sin(a), y: x * Math.sin(a) + y * Math.cos(a) });
  const mun = (m: Pt, d: number): Pt => ({ x: m.x - Math.cos((d * Math.PI) / 180) * 30, y: m.y - Math.sin((d * Math.PI) / 180) * 30 }), dD = p.dirD ?? -90, dI = p.dirI ?? -90, mD = mun(p.manoD, dD), mI = mun(p.manoI, dI);
  const hD = R(46, -172), hI = R(-46, -172), cD = R(24, 0), cI = R(-24, 0), tD = { x: p.pieD.x - 16, y: p.pieD.y - 44 }, tI = { x: p.pieI.x + 16, y: p.pieI.y - 44 };
  const eD = p.codoDP ?? ik(hD, mD, B1, B2, p.codoD ?? 1), eI = ik(hI, mI, B1, B2, p.codoI ?? -1), kD = ik(cD, tD, P1, P2, p.rodD ?? -1), kI = ik(cI, tI, P1, P2, p.rodI ?? 1), cab = R(0, -270), m = (p.mira ?? 1) >= 0 ? 1 : -1;
  const pierna = (c: Pt, k: Pt, t: Pt) => <><Miembro a={c} j={k} b={t} q={v ? [[0, 45], [0.5, 42], [1, 25]] : PIERNA} c={C.pan} s={C.panS} />{v && (() => { const q = LP(k, t, 0.2), d = `M${q.x} ${q.y} L${t.x} ${t.y}`, n = Math.atan2(t.y - k.y, t.x - k.x) * 180 / Math.PI; return <g><path d={d} stroke="#C9BFA6" strokeWidth={54} strokeLinecap="round" /><path d={d} stroke="#9D9378" strokeWidth={48} strokeDasharray="4 9" opacity={0.6} /><g transform={`translate(${q.x} ${q.y}) rotate(${n})`}><rect x={-16} y={-35} width={24} height={70} rx={11} fill="#B9463A" /></g></g>; })()}</>;
  const manga = (h: Pt, e: Pt, b: Pt) => v ? <Miembro a={h} j={e} b={b} q={[[0, 33], [0.5, 29], [1, 24]]} c={C.top} s={C.topS} /> : <><Miembro a={h} j={e} b={b} q={BRAZO} c={C.piel} s={C.pielS} /><path d={`M${h.x} ${h.y} L${LP(h, e, 0.62).x} ${LP(h, e, 0.62).y}`} stroke={C.top} strokeWidth={62} strokeLinecap="butt" /><circle cx={h.x} cy={h.y} r={31} fill={C.top} /></>;
  const Pie = suela ? Alpargata : Gato, st = { "--e-piel": C.piel, "--e-pielS": C.pielS } as React.CSSProperties;
  const baj = baja ?? [[20, 420], [-10, 900], [10, 1500]] as V[];
  return (<g style={{ ...st, ...(sombra ? { filter: "drop-shadow(38px 46px 0 rgba(74,58,70,.45))" } : {}) }}>
    {detras}{!atado && !sinCuerda && <Cabo w={w} moderna p={[[0, -20], ...baj]} />}
    {pierna(cI, kI, tI)}{pierna(cD, kD, tD)}<Pie p={p.pieI} l={-1} ang={p.puntaI} /><Pie p={p.pieD} l={1} ang={p.puntaD} />
    {manga(hI, eI, mI)}{manga(hD, eD, mD)}
    <g transform={`rotate(${p.incl})`}>
      <rect x={-68} y={-206} width={136} height={v ? 232 : 216} rx={v ? 46 : 54} fill={C.top} /><path d="M28 -206 Q68 -200 68 -152 V-30 H36 Q48 -120 28 -206 Z" fill={C.topS} opacity={0.55} />
      <path d="M-34 -150 Q-14 -132 -22 -104 M34 -150 Q14 -132 22 -104" stroke={C.topS} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />
      {v ? <><path d="M0 -196 V-66" stroke={C.topS} strokeWidth={5} opacity={0.7} /><path d="M-66 -6 Q0 20 66 -6 V14 Q66 30 40 34 H-40 Q-66 30 -66 14 Z" fill={C.topS} opacity={0.5} /><path d="M-30 -206 Q0 -186 30 -206 L34 -190 Q0 -168 -34 -190 Z" fill="#E8E0CC" /></> : <><rect x={-64} y={-54} width={128} height={98} rx={44} fill={C.pan} /><path d="M0 -10 V36" stroke={C.panS} strokeWidth={6} strokeLinecap="round" /></>}
      {!atado && <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-46 -30 Q-44 6 -66 42 M46 -30 Q44 6 66 42" stroke="#17202E" strokeWidth={17} /><path d="M-46 -26 Q-44 6 -65 40 M46 -26 Q44 6 65 40" stroke="#37B5A6" strokeWidth={4} /><path d="M-30 -30 Q-26 4 -38 26 M30 -30 Q26 4 38 26" stroke="#17202E" strokeWidth={5} />
        <path d="M-68 -52 Q-40 -66 0 -66 Q40 -66 68 -52 L66 -34 Q36 -26 0 -26 Q-36 -26 -66 -34 Z" fill="#17202E" /><path d="M-60 -50 Q0 -64 60 -50" stroke="#37B5A6" strokeWidth={4.5} /><path d="M-60 -37 Q0 -28 60 -37" stroke="#4A5872" strokeWidth={3} strokeDasharray="4 4" />
        <path d="M22 -34 Q42 -4 62 -36 M-62 -36 Q-50 -10 -40 -34" stroke="#37B5A6" strokeWidth={5} />{[[34, -17], [48, -17]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y})`}><rect x={-4.5} y={-3} width={9} height={16} rx={4.5} stroke="#DDE3E9" strokeWidth={4} /><rect x={-3.5} y={12} width={7} height={20} rx={2} fill="#2F7DE0" /><rect x={-4.5} y={31} width={9} height={16} rx={4.5} stroke="#DDE3E9" strokeWidth={4} /></g>)}</g>}
      {!v && <g transform="translate(-26 0)"><path d="M-20 -40 H20 L17 8 Q0 18 -17 8 Z" fill="#E8E3D6" /><path d="M7 -40 H20 L17 8 Q12 12 5 13 Z" fill="#B9B3A3" /><ellipse cy={-40} rx={20} ry={6} fill="#fff" /></g>}
      {atado && <g><path d="M-70 -62 Q0 -40 70 -62 M-68 -26 Q0 -2 68 -26" stroke={T} strokeWidth={5} opacity={0.35} fill="none" strokeLinecap="round" /><g transform="translate(0 -42)"><Bulin w={w} ancho={66} baja={baj.map(([x, y]) => { const q = Math.cos(-a), s = Math.sin(-a), Y = y + 42 * Math.cos(a), X = x - 42 * Math.sin(a); return [X * q - Y * s, X * s + Y * q] as V; })} /></g></g>}
      {espalda}
    </g>
    <g transform={`translate(${cab.x} ${cab.y}) rotate(${p.incl * 0.5}) scale(${m} 1)`}>
      <circle r={66} fill={C.piel} /><path d="M20 63 A66 66 0 0 0 62 22 Q44 40 14 44 Z" fill={C.pielS} opacity={0.6} />
      {!v && !otra && <path d="M18 63 A66 66 0 0 0 64 14 Q56 18 50 20 Q36 14 26 24 Q14 40 14 63 Z" fill={C.pelo} />}<Cara g={g} viejo={v && !otra} />{v && otra && <path d="M20 63 A66 66 0 0 0 62 26 Q50 34 44 44 Q30 40 22 46 Z" fill={C.pelo} />}
      <path d="M34 -57 A66 66 0 1 0 -8 65 Q16 52 14 16 Q12 -10 28 -34 Q32 -44 34 -57 Z" fill={C.pelo} /><ellipse cx={14} cy={8} rx={10} ry={14} fill={C.piel} /><path d="M12 2 q7 5 2 12" stroke={C.pielS} strokeWidth={4} fill="none" />
      {v && otra ? <><path d="M-94 -20 Q-30 2 90 -34 Q100 -30 96 -22 Q30 22 -90 -4 Q-104 -12 -94 -20 Z" fill="#4A3527" /><path d="M-62 -16 Q-66 -92 -24 -98 Q0 -84 22 -100 Q58 -92 60 -34 Q0 -6 -62 -16 Z" fill="#6B4E38" /><path d="M-62 -24 Q0 -12 60 -42" stroke="#2E211A" strokeWidth={13} fill="none" /><path d="M50 -44 q14 -34 34 -34 q-4 26 -26 40" fill="#E8E0CC" stroke="#8C8470" strokeWidth={3} /></> : v ? <><path d="M-72 -14 Q-82 -84 -6 -88 Q66 -88 66 -26 Q30 -34 -72 -14 Z" fill="#6A6558" /><path d="M52 -44 Q92 -36 96 -18 Q70 -22 48 -26 Z" fill="#47433A" /><path d="M-70 -18 Q0 -42 66 -28" stroke="#47433A" strokeWidth={9} fill="none" /><path d="M-40 -74 Q-30 -46 -44 -26 M0 -84 Q8 -56 0 -34" stroke="#565144" strokeWidth={5} fill="none" /></> : otra ? <><path d="M-58 -20 Q-112 0 -104 70 Q-100 112 -78 126 Q-84 84 -66 54 Q-52 26 -48 -6 Z" fill={C.pelo} /><path d="M-92 20 Q-96 60 -84 100" stroke="#D0714A" strokeWidth={5} fill="none" strokeLinecap="round" /><path d="M-62 -26 Q-54 -14 -48 0" stroke="#F2C230" strokeWidth={11} fill="none" strokeLinecap="round" /></> : <><circle cx={-34} cy={-66} r={27} fill={C.pelo} /><path d="M-52 -56 Q-34 -44 -16 -54" stroke="#37B5A6" strokeWidth={8} fill="none" strokeLinecap="round" /></>}
      {sudor && [[74, -40, 20], [92, -6, 14], [80, 26, 11]].map(([x, y, s], i) => <path key={i} d={`M${x} ${y - s} Q${x + s * 0.8} ${y + s * 0.4} ${x} ${y + s * 0.7} Q${x - s * 0.8} ${y + s * 0.4} ${x} ${y - s} Z`} fill="#CDEFFF" stroke={T} strokeWidth={3.5} />)}
    </g>
    <ManoG p={p.manoI} dir={dI} esp /><ManoG p={p.manoD} dir={dD} />
  </g>);
};
