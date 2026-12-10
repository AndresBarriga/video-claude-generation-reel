// E103 · escalador visto DE ESPALDAS sobre una pared de frente (para ver pie–pie–mano–mano y la precisión).
// Rig 2D con IK de dos huesos por extremidad. Coordenadas de mundo = píxeles de la pared (1080 de ancho).
// Chico: pelo oscuro corto, camiseta morada, mallas oscuras, pies de gato rojos, arnés amarillo y bolsa de magnesio.
import React from "react";

export type Pt = { x: number; y: number };
export const K = { torso: 210, hombros: 86, cadera: 50, brazo: 118, ante: 112, muslo: 150, pierna: 140 };
const T = "#0E1116";

/** IK de dos huesos: articulación intermedia entre a y b; `lado` +1 dobla hacia +x, −1 hacia −x. */
export const ik2 = (a: Pt, b: Pt, l1: number, l2: number, lado: number): Pt => {
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const c = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d)))), g = Math.atan2(dy, dx) + lado * c;
  return { x: a.x + Math.cos(g) * l1, y: a.y + Math.sin(g) * l1 };
};
/** Punto a la distancia máxima en dirección a b si b no se alcanza (nada se estira de más). */
const alcanza = (a: Pt, b: Pt, L: number): Pt => { const d = Math.hypot(b.x - a.x, b.y - a.y); return d <= L ? b : { x: a.x + (b.x - a.x) * L / d, y: a.y + (b.y - a.y) * L / d }; };

export type Postura = { cad: Pt; MI: Pt; MD: Pt; PI: Pt; PD: Pt; tiembla?: number };
export type Aspecto = { camiseta: string; camisetaS: string; mallas: string; piel: string; pielS: string; pelo: string; gato: string };
export const CHICO: Aspecto = { camiseta: "#5B3F86", camisetaS: "#432E64", mallas: "#2B3340", piel: "#D6A27A", pielS: "#B07D57", pelo: "#2A1C14", gato: "#C8472E" };
export const TU_E: Aspecto = { camiseta: "#7A8190", camisetaS: "#5A606C", mallas: "#2B2F3A", piel: "#F0C9A8", pielS: "#D2A684", pelo: "#B5532A", gato: "#3D6FB8" };

const miembro = (pts: Pt[], w1: number, w2: number, c: string) => {
  const [a, b, e] = pts;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={T} strokeWidth={w1 + 9} />
      <path d={`M${b.x} ${b.y} L${e.x} ${e.y}`} stroke={T} strokeWidth={w2 + 9} />
      <path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={c} strokeWidth={w1} />
      <path d={`M${b.x} ${b.y} L${e.x} ${e.y}`} stroke={c} strokeWidth={w2} />
      <circle cx={b.x} cy={b.y} r={(w1 + w2) / 4} fill={c} />
    </g>
  );
};

/** El escalador de espaldas en la postura dada. Manos y pies van exactamente a MI/MD/PI/PD (si se alcanzan). */
/** `fino` escala hombros, cadera y grosor de brazos y piernas (1 = normal; <1 delgado; >1 ancho). `coleta` = pelo recogido. */
export const DeEspaldas: React.FC<{ p: Postura; a: Aspecto; fino?: number; coleta?: boolean }> = ({ p, a, fino = 1, coleta }) => {
  const tb = p.tiembla ?? 0, cad = { x: p.cad.x + tb, y: p.cad.y }, G = fino, KH = K.hombros * (0.75 + 0.25 * fino), KC = K.cadera * (0.8 + 0.2 * fino);
  // el tronco se inclina hacia el lado de la mano más alta y hacia donde está la cadera respecto a las manos
  const medioM = { x: (p.MI.x + p.MD.x) / 2, y: (p.MI.y + p.MD.y) / 2 };
  const ang = Math.atan2(medioM.x - cad.x, cad.y - medioM.y) * 0.55;
  const cue = { x: cad.x + Math.sin(ang) * K.torso, y: cad.y - Math.cos(ang) * K.torso };
  const perp = { x: Math.cos(ang), y: Math.sin(ang) };
  const hI = { x: cue.x - perp.x * KH, y: cue.y - perp.y * KH + 18 }, hD = { x: cue.x + perp.x * KH, y: cue.y + perp.y * KH + 18 };
  const cI = { x: cad.x - perp.x * KC, y: cad.y - perp.y * KC }, cD = { x: cad.x + perp.x * KC, y: cad.y + perp.y * KC };
  const MI = alcanza(hI, p.MI, K.brazo + K.ante - 1), MD = alcanza(hD, p.MD, K.brazo + K.ante - 1);
  const PI = alcanza(cI, p.PI, K.muslo + K.pierna - 1), PD = alcanza(cD, p.PD, K.muslo + K.pierna - 1);
  const coI = ik2(hI, MI, K.brazo, K.ante, -1), coD = ik2(hD, MD, K.brazo, K.ante, 1);
  const roI = ik2(cI, PI, K.muslo, K.pierna, 1), roD = ik2(cD, PD, K.muslo, K.pierna, -1);
  const espalda = `M${hI.x - 14} ${hI.y - 8} Q${cue.x} ${cue.y - 26} ${hD.x + 14} ${hD.y - 8} L${cD.x + 16} ${cD.y - 30} Q${cad.x} ${cad.y - 14} ${cI.x - 16} ${cI.y - 30} Z`;
  return (
    <g>
      {/* piernas */}
      {miembro([cI, roI, PI], 46 * G, 36 * G, a.mallas)}
      {miembro([cD, roD, PD], 46 * G, 36 * G, a.mallas)}
      {[PI, PD].map((q, i) => <g key={i}><ellipse cx={q.x} cy={q.y + 4} rx={30} ry={17} fill={a.gato} stroke={T} strokeWidth={5} /><path d={`M${q.x - 22} ${q.y + 12} H${q.x + 22}`} stroke="#1A1A1A" strokeWidth={6} /></g>)}
      {/* brazos (detrás de la espalda en los hombros) */}
      {miembro([hI, coI, MI], 30 * G, 26 * G, a.piel)}
      {miembro([hD, coD, MD], 30 * G, 26 * G, a.piel)}
      {[[hI, coI], [hD, coD]].map(([h, c], i) => { const m = { x: h.x + (c.x - h.x) * 0.4, y: h.y + (c.y - h.y) * 0.4 }; return <path key={i} d={`M${h.x} ${h.y} L${m.x} ${m.y}`} stroke={a.camiseta} strokeWidth={40 * G} strokeLinecap="round" />; })}
      {[MI, MD].map((q, i) => <g key={i}><circle cx={q.x} cy={q.y} r={19} fill={a.piel} stroke={T} strokeWidth={5} /><circle cx={q.x} cy={q.y - 4} r={9} fill="#FFFFFF" opacity={0.55} /></g>)}
      {/* espalda */}
      <path d={espalda} fill={a.camiseta} stroke={T} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${cue.x} ${cue.y + 10} Q${(cue.x + cad.x) / 2 + 6} ${(cue.y + cad.y) / 2} ${cad.x} ${cad.y - 40}`} stroke={a.camisetaS} strokeWidth={7} fill="none" strokeLinecap="round" />
      <path d={`M${hI.x + 20} ${hI.y + 30} Q${cue.x - 30} ${cue.y + 60} ${cI.x + 6} ${cI.y - 60}`} stroke={a.camisetaS} strokeWidth={5} fill="none" opacity={0.6} />
      {/* arnés + bolsa de magnesio */}
      <path d={`M${cI.x - 18} ${cI.y - 24} Q${cad.x} ${cad.y - 4} ${cD.x + 18} ${cD.y - 24} L${cD.x + 18} ${cD.y - 4} Q${cad.x} ${cad.y + 16} ${cI.x - 18} ${cI.y - 4} Z`} fill="#E8B828" stroke={T} strokeWidth={5} />
      <path d={`M${cad.x - 18} ${cad.y - 8} h36 v34 q-18 12 -36 0 Z`} fill="#B23A48" stroke={T} strokeWidth={5} />
      <path d={`M${cad.x - 20} ${cad.y - 10} h40`} stroke="#F2F2F2" strokeWidth={6} />
      {/* cuello y cabeza (de espaldas, pelo corto) */}
      <path d={`M${cue.x - 18} ${cue.y - 6} L${cue.x - 16} ${cue.y - 34} L${cue.x + 16} ${cue.y - 34} L${cue.x + 18} ${cue.y - 6} Z`} fill={a.pielS} stroke={T} strokeWidth={5} />
      <ellipse cx={cue.x - 50} cy={cue.y - 70} rx={11} ry={16} fill={a.piel} stroke={T} strokeWidth={4} />
      <ellipse cx={cue.x + 50} cy={cue.y - 70} rx={11} ry={16} fill={a.piel} stroke={T} strokeWidth={4} />
      {coleta && <path d={`M${cue.x - 10} ${cue.y - 60} q-14 50 6 92 q16 -40 10 -92 Z`} fill={a.pelo} stroke={T} strokeWidth={5} />}
      <circle cx={cue.x} cy={cue.y - 78} r={50} fill={a.pelo} stroke={T} strokeWidth={6} />
      <path d={`M${cue.x - 34} ${cue.y - 40} Q${cue.x} ${cue.y - 26} ${cue.x + 34} ${cue.y - 40}`} stroke={a.pielS} strokeWidth={8} fill="none" />
    </g>
  );
};

/** Presa con volumen (tono de la vía). `forma` varía el dibujo. */
export const PresaF: React.FC<{ x: number; y: number; c: string; forma?: number; s?: number; o?: number }> = ({ x, y, c, forma = 0, s = 1, o = 1 }) => {
  const d = [
    "M-34 6 Q-30 -20 0 -22 Q30 -20 34 6 Q0 18 -34 6 Z",
    "M-26 10 Q-34 -10 -10 -18 Q20 -24 30 -4 Q32 14 -26 10 Z",
    "M-40 4 Q-36 -10 0 -12 Q36 -10 40 4 Q0 12 -40 4 Z",
  ][forma % 3];
  return (
    <g transform={`translate(${x} ${y + 8}) scale(${s})`} opacity={o}>
      <path d={d} fill={c} stroke={T} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-18 -10 Q0 -16 18 -10" stroke="#FFFFFF" strokeWidth={5} opacity={0.35} fill="none" strokeLinecap="round" />
      <circle cx={0} cy={0} r={4} fill={T} opacity={0.5} />
    </g>
  );
};
