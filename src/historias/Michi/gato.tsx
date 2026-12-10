// E103 · el gato andando de perfil, con «paso registrado»: cada pata de atrás cae justo donde pisó la de delante del mismo lado.
// Marcha lateral (atrás-izq, delante-izq, atrás-dch, delante-dch). Las pisadas de un lado salen cada S px; las del otro lado,
// desplazadas S/2 → una sola fila en zigzag («parece que anda con dos patas»).
import React from "react";

export type Pt = { x: number; y: number };
export const L = 250; // hombro–cadera
export const S = L / 1.75; // zancada corta de gato al acecho; L/S = 1,75 → la delantera aterriza 1/4 de ciclo después de la trasera
const STANCE = 0.62;
export const PELO = { base: "#8E9098", oscuro: "#5E6069", claro: "#C9CAD0", raya: "#4C4E57", lejos: "#6C6E77", nariz: "#D98A8E", ojo: "#9BC46A" };

/** Pisadas de cada lado: posición x de la k-ésima. Lado 0 = cerca (izq.), 1 = lejos (dcha.). */
export const pisada = (lado: 0 | 1, k: number) => k * S + (lado === 1 ? S / 2 : 0);

/** Posición de una pata (x de su anclaje en el cuerpo → x del pie y altura levantada). */
export const pata = (xAnclaje: number, lado: 0 | 1) => {
  const s = (xAnclaje - (lado === 1 ? S / 2 : 0)) / S + (1 - STANCE) / 2;
  const k = Math.floor(s), f = s - k;
  if (f < STANCE) return { x: pisada(lado, k), lift: 0, k, apoyo: true };
  const t = (f - STANCE) / (1 - STANCE), e = t * t * (3 - 2 * t);
  return { x: pisada(lado, k) + e * S, lift: Math.sin(Math.PI * t) * 24, k, apoyo: false };
};

/** IK de dos huesos: articulación entre a y b con largos l1, l2; dir = +1 dobla hacia delante (+x), −1 hacia atrás. */
const ik = (a: Pt, b: Pt, l1: number, l2: number, dir: number): Pt => {
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5);
  const ca = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), ang = Math.atan2(dy, dx), off = Math.acos(Math.max(-1, Math.min(1, ca)));
  const g = ang - dir * off;
  return { x: a.x + Math.cos(g) * l1, y: a.y + Math.sin(g) * l1 };
};
const seg = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");

/** Pierna delantera: hombro → codo (hacia atrás) → muñeca → pata. */
const Delantera: React.FC<{ h: Pt; pie: Pt; c: string; borde: string; w: number }> = ({ h, pie, c, borde, w }) => {
  const mu = { x: pie.x - 4, y: pie.y - 20 }, co = ik(h, mu, 70, 64, -1);
  const a = seg([h, co]), b = seg([co, mu, { x: pie.x + 4, y: pie.y - 6 }]);
  return (
    <g>
      <path d={a} stroke={borde} strokeWidth={w + 16} fill="none" strokeLinecap="round" />
      <path d={b} stroke={borde} strokeWidth={w + 6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={a} stroke={c} strokeWidth={w + 10} fill="none" strokeLinecap="round" />
      <path d={b} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={pie.x + 8} cy={pie.y - 8} rx={20} ry={11} fill={c} stroke={borde} strokeWidth={3.5} />
    </g>
  );
};
/** Pierna trasera: cadera → rodilla (delante) → corvejón (atrás, alto) → pata. Muslo ancho. */
const Trasera: React.FC<{ h: Pt; pie: Pt; c: string; borde: string; w: number; alza: number }> = ({ h, pie, c, borde, w, alza }) => {
  const cv = { x: pie.x - 26 + alza * 0.2, y: pie.y - 42 + alza * 0.1 }, ro = ik(h, cv, 66, 60, 1);
  const d = seg([ro, cv, { x: pie.x + 2, y: pie.y - 6 }]);
  const muslo = `M${h.x - 52} ${h.y - 30} C${h.x + 30} ${h.y - 40} ${ro.x + 34} ${ro.y - 10} ${ro.x + 10} ${ro.y + 8} C${ro.x - 10} ${ro.y + 20} ${h.x - 30} ${h.y + 40} ${h.x - 58} ${h.y + 10} Z`;
  return (
    <g>
      <path d={d} stroke={borde} strokeWidth={w + 6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={muslo} fill={c} />
      <path d={`M${ro.x + 10} ${ro.y + 8} C${ro.x - 10} ${ro.y + 20} ${h.x - 30} ${h.y + 40} ${h.x - 58} ${h.y + 10}`} fill="none" stroke={borde} strokeWidth={4.5} strokeLinecap="round" />
      <ellipse cx={pie.x + 7} cy={pie.y - 8} rx={21} ry={11} fill={c} stroke={borde} strokeWidth={3.5} />
    </g>
  );
};

/** El gato completo. `xc` = centro del cuerpo (mundo), `suelo` = y de las patas del lado cercano. `t` en s (para cola/respiración). */
/** `aire` 0–1: en pleno salto (patas estiradas: delanteras adelante, traseras atrás); `rot` inclinación del cuerpo (grados);
 *  `agacha` 0–1: se encoge (antes de saltar o al aterrizar); `zarpa` 0–1: la delantera cercana sube a dar un zarpazo. */
export const Gato: React.FC<{ xc: number; suelo: number; t: number; mira?: number; aire?: number; rot?: number; agacha?: number; zarpa?: number }> = ({ xc, suelo, t, mira = 0, aire = 0, rot = 0, agacha = 0, zarpa = 0 }) => {
  const xh = xc - L / 2, xs = xc + L / 2;
  const fase = ((xc / S) % 1 + 1) % 1, bob = Math.sin(fase * Math.PI * 4) * 2.5;
  const baja = agacha * 34, cadera = { x: xh, y: suelo - 138 + bob * (1 - aire) + baja }, hombro = { x: xs, y: suelo - 142 + bob * 0.7 * (1 - aire) + baja * 1.1 };
  const lejos = 14; // las patas del lado lejano apoyan un poco más arriba (perspectiva)
  const p = (xa: number, lado: 0 | 1, sy: number) => { const q = pata(xa, lado); return { pie: { x: q.x, y: sy - q.lift }, alza: q.lift }; };
  const TC = p(xh, 0, suelo), DC = p(xs, 0, suelo), TL = p(xh, 1, suelo - lejos), DL = p(xs, 1, suelo - lejos);
  const mezcla = (q: { pie: Pt; alza: number }, o: Pt, k: number) => ({ pie: { x: q.pie.x + (o.x - q.pie.x) * k, y: q.pie.y + (o.y - q.pie.y) * k }, alza: q.alza * (1 - k) + 30 * k });
  // en el aire: delanteras estiradas hacia delante, traseras hacia atrás (el cuerpo se alarga)
  const AT = mezcla(TC, { x: cadera.x - 110, y: cadera.y + 62 }, aire), ATL = mezcla(TL, { x: cadera.x - 96, y: cadera.y + 50 }, aire);
  const AD = mezcla(DC, { x: hombro.x + 112, y: hombro.y + 70 }, aire), ADL = mezcla(DL, { x: hombro.x + 96, y: hombro.y + 60 }, aire);
  const ZD = mezcla(AD, { x: hombro.x + 215, y: hombro.y - 95 }, zarpa);
  const borde = "#2A2B31", B = PELO;
  const cuerpo = `M${cadera.x - 62} ${cadera.y - 6}
    C${cadera.x - 60} ${cadera.y - 58} ${hombro.x - 70} ${hombro.y - 70} ${hombro.x + 6} ${hombro.y - 52}
    C${hombro.x + 48} ${hombro.y - 40} ${hombro.x + 52} ${hombro.y + 16} ${hombro.x + 22} ${hombro.y + 40}
    C${hombro.x - 20} ${hombro.y + 70} ${cadera.x + 40} ${cadera.y + 70} ${cadera.x - 10} ${cadera.y + 52}
    C${cadera.x - 52} ${cadera.y + 44} ${cadera.x - 70} ${cadera.y + 26} ${cadera.x - 62} ${cadera.y - 6} Z`;
  const cola0 = { x: cadera.x - 56, y: cadera.y - 18 }, sw = Math.sin(t * 2.1) * 22, sw2 = Math.sin(t * 2.1 - 1) * 30;
  const cola = `M${cola0.x} ${cola0.y} C${cola0.x - 70} ${cola0.y - 10 + sw * 0.3} ${cola0.x - 110} ${cola0.y - 90 + sw} ${cola0.x - 92 + sw2 * 0.4} ${cola0.y - 170 + sw}`;
  const cab = { x: hombro.x + 70, y: hombro.y - 52 + bob * 0.4 - mira * 6 };
  return (
    <g transform={`rotate(${rot} ${xc} ${suelo - 140})`}>
      {/* sombra (en el aire la dibuja la escena, en el suelo) */}
      {aire < 0.05 && <ellipse cx={xc + 10} cy={suelo + 4} rx={200} ry={18} fill="#000" opacity={0.3} />}
      {/* patas del lado lejano (más oscuras, detrás) */}
      <Trasera h={{ x: cadera.x + 6, y: cadera.y + 8 }} pie={ATL.pie} c={B.lejos} borde={borde} w={18} alza={ATL.alza} />
      <Delantera h={{ x: hombro.x + 4, y: hombro.y + 14 }} pie={ADL.pie} c={B.lejos} borde={borde} w={18} />
      {/* cola */}
      <path d={cola} stroke={borde} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={cola} stroke={B.base} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={cola} stroke={B.raya} strokeWidth={22} fill="none" strokeLinecap="butt" strokeDasharray="10 26" opacity={0.75} />
      {/* cuerpo */}
      <path d={cuerpo} fill={B.base} stroke={borde} strokeWidth={5} />
      <path d={`M${cadera.x - 30} ${cadera.y + 50} C${cadera.x + 40} ${cadera.y + 66} ${hombro.x - 30} ${hombro.y + 66} ${hombro.x + 16} ${hombro.y + 40}`} stroke={B.claro} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.85} />
      {[0, 1, 2, 3, 4].map((i) => { const x = cadera.x - 30 + i * 52; return <path key={i} d={`M${x} ${cadera.y - 46 - (i > 2 ? 6 : 0)} q12 26 -4 52`} stroke={B.raya} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />; })}
      {/* patas del lado cercano */}
      <Trasera h={cadera} pie={AT.pie} c={B.base} borde={borde} w={20} alza={AT.alza} />
      <Delantera h={{ x: hombro.x - 4, y: hombro.y + 10 }} pie={ZD.pie} c={B.base} borde={borde} w={20} />
      {/* cabeza */}
      <g transform={`translate(${cab.x} ${cab.y}) scale(1.12)`}>
        <path d="M-58 -34 L-46 -98 L-14 -56 Z" fill={B.base} stroke={borde} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-50 -46 L-44 -84 L-24 -58 Z" fill={B.nariz} opacity={0.6} />
        <path d="M6 -52 L30 -104 L44 -44 Z" fill={B.base} stroke={borde} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={-4} cy={0} rx={66} ry={58} fill={B.base} stroke={borde} strokeWidth={5} />
        <path d="M-40 -46 q10 12 0 24 M-14 -54 q8 14 0 28" stroke={B.raya} strokeWidth={7} fill="none" strokeLinecap="round" />
        <ellipse cx={36} cy={24} rx={30} ry={22} fill={B.claro} />
        <path d="M10 -10 q16 -14 30 0 q-14 12 -30 0 Z" fill={B.ojo} stroke={borde} strokeWidth={4} />
        <ellipse cx={26} cy={-10} rx={3.5} ry={9} fill="#111" />
        <path d="M56 12 l10 -2 l-4 9 Z" fill={B.nariz} stroke={borde} strokeWidth={3} strokeLinejoin="round" />
        <path d="M58 22 q-6 10 -16 8" stroke={borde} strokeWidth={3.5} fill="none" strokeLinecap="round" />
        {[-6, 4, 14].map((dy, i) => <path key={i} d={`M48 ${20 + dy * 0.4} L${112 + i * 4} ${8 + dy * 1.4}`} stroke="#F2F2F2" strokeWidth={2.6} opacity={0.9} />)}
      </g>
    </g>
  );
};

/** Huella de gato en el suelo (vista rasante: aplastada). */
export const Huella: React.FC<{ x: number; y: number; op: number; s?: number; c?: string }> = ({ x, y, op, s = 1, c = "#F4F1EA" }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * 0.42})`} opacity={op}>
    {/* almohadilla detrás, dedos delante (hacia donde anda: +x) */}
    <ellipse cx={-6} cy={0} rx={15} ry={17} fill={c} />
    {[[14, -17], [20, -6], [20, 6], [14, 17]].map(([dx, dy], i) => <ellipse key={i} cx={dx} cy={dy} rx={7.5} ry={6.5} fill={c} />)}
  </g>
);
