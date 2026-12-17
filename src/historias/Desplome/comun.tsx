// E115 «Fermín, parte dos: el desplome» · común. Reutiliza pared, presas, rótulos y cámara de La puerta.
// Hilo visual: la DISTANCIA CADERA–PARED en la vista de lado (línea roja que se encoge y se vuelve verde).
// Las presas están en coordenadas de escena; las poses de Fermín se calculan desde ellas (poseDesde) para que
// el cuerpo se mueva y las manos/pies sigan en su sitio.
import React from "react";
import { POSES_FERMIN, type PoseFermin } from "../../piezas/Fermin";
import { MED, ik, type Pt } from "../../piezas/Novato";
import { fuenteTexto } from "../../tema";
import { COL, T, c01, mezcla, pop, sale } from "../LaPuerta/comun";
export { Svg, Cam, Pared, Titular, Etiqueta, Anillo, Polvo, COL, T, c01, cl, pop, sale, suave, mezcla, EscenaCtx, type P } from "../LaPuerta/comun";

export const S = 1.15;
/** Cadera colgando (H) y cadera con drop knee (H2: más arriba y más cerca de la presa). */
export const H: Pt = { x: 640, y: 1330 };
export const H2: Pt = { x: 650, y: 1270 };
const en = (q: Pt, h = H): Pt => ({ x: h.x + q.x * S, y: h.y + q.y * S });
/** Presas (escena): MD mano derecha · OBJ objetivo amarillo · pies bajos · FD pie alto del drop knee · FI pie de oposición. */
// Coreografía (Andrés, 17-dic): manos en dos presas a la misma altura (MI, MD); las dos piernas estiradas, pies bajos.
// Quiere llegar más alto: el objetivo está arriba a la IZQUIERDA y se coge con la mano DERECHA. Sube el pie derecho a la
// altura de la cadera (FD), drop knee derecho, la pierna izquierda empuja estirada y la derecha cruza hasta el objetivo.
const en2 = (q: Pt): Pt => ({ x: H2.x + q.x * S, y: H2.y + q.y * S });
export const MI = en({ x: -110, y: -400 }), MD = en({ x: 110, y: -400 }), OBJ = en2({ x: -50, y: -480 });
export const FI = en({ x: -95, y: 215 }), PDL = en({ x: 110, y: 230 }), FD = en2({ x: 150, y: 40 });
export const PIL = FI;
export const PRESAS = [
  { p: MI, r: 34, c: COL.verde }, { p: MD, r: 34, c: COL.verde }, { p: { x: PDL.x, y: PDL.y + 28 }, r: 26, c: COL.gris },
  { p: { x: FD.x + 4, y: FD.y + 30 }, r: 30, c: COL.verde }, { p: { x: FI.x - 6, y: FI.y + 30 }, r: 28, c: COL.verde },
  { p: { x: 240, y: 940 }, r: 22, c: COL.gris }, { p: { x: 930, y: 640 }, r: 24, c: COL.gris }, { p: { x: 860, y: 1680 }, r: 22, c: COL.gris },
  { p: { x: 330, y: 520 }, r: 22, c: COL.verde }, { p: { x: 780, y: 420 }, r: 26, c: COL.gris },
];

/** Pose de Fermín con la cadera en `h` y manos/pies en esos puntos de escena. */
export const poseDesde = (h: Pt, a: { manoI: Pt; manoD: Pt; pieI: Pt; pieD: Pt }, extra: Partial<PoseFermin> = {}): PoseFermin => {
  const r = (p: Pt): Pt => ({ x: (p.x - h.x) / S, y: (p.y - h.y) / S });
  return { ...POSES_FERMIN.agarre, manoI: r(a.manoI), manoD: r(a.manoD), pieI: r(a.pieI), pieD: r(a.pieD), inclina: 0, mira: 0, ...extra };
};
const lp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lpt = (a: Pt, b: Pt, t: number): Pt => ({ x: lp(a.x, b.x, t), y: lp(a.y, b.y, t) });

/** Estado del cuerpo según el avance del arreglo (0 = colgado, 1 = pie alto, 2 = rodilla abajo, 3 = oposición y cadera pegada).
 *  `llega` 0–1 lleva la mano izquierda hasta el objetivo. Devuelve cadera, pose y cercanía (0 lejos – 1 pegada). */
export const cuerpo = (paso: number, llega = 0, tiembla = 0) => {
  const p1 = c01(paso), p2 = c01(paso - 1), p3 = c01(paso - 2);
  const h0 = lpt(H, H2, 0.4 * p2 + 0.6 * p3), h = { x: h0.x - 15 * llega, y: h0.y - 45 * llega }; // al cruzar, se estira
  const pieD = lpt(PDL, FD, sale(p1));
  // la mano derecha: en F0 intenta llegar (se queda corta); en los pasos vuelve a su presa; al final cruza hasta el objetivo
  const intenta = { x: MD.x - 30, y: MD.y - 45 + tiembla };
  const manoD = paso < 0.05 && llega === 0 ? intenta : lpt(MD, OBJ, llega);
  const dk = p2 >= 0.5 ? 1 : 0; // el drop knee es un CORTE: un fundido dobla la rodilla al revés
  const pose = poseDesde(h, { manoI: MI, manoD, pieI: FI, pieD }, { dropD: dk, inclina: -10 * dk - 15 * llega, mira: 0 });
  const loc = { x: (pieD.x - h.x) / S, y: (pieD.y - h.y) / S }, cD = { x: MED.caderaX, y: 4 };
  const j = ik(cD, loc, MED.pierna1, MED.pierna2, dk ? 1 : -1).j;
  const rodilla = { x: h.x + j.x * S, y: h.y + j.y * S };
  return { h, pose, cerca: 0.45 * p2 + 0.55 * p3, rodilla, corte: Math.max(0, 1 - Math.abs(p2 - 0.5) * 6) };
};

/** Vista DE LADO (recuadro): pared desplomada, Fermín en perfil y la distancia cadera–pared. `cerca` 0–1. `ang` desplome en grados. */
export const Lateral: React.FC<{ x: number; y: number; s?: number; cerca: number; ang?: number; k?: number; titulo?: string }> = ({ x, y, s = 1, cerca, ang = 25, k = 99, titulo = "DE LADO" }) => {
  const e = pop(k);
  if (e <= 0) return null;
  const a = (ang * Math.PI) / 180;
  // pared: pasa por (250, 380) y sube inclinada hacia la izquierda
  const base = { x: 250, y: 380 }, dir = { x: -Math.sin(a), y: -Math.cos(a) }, nor = { x: -Math.cos(a), y: Math.sin(a) };
  const sobre = (t: number, d = 0) => ({ x: base.x + dir.x * t + nor.x * d, y: base.y + dir.y * t + nor.y * d });
  const mano = sobre(330, 6), pie = sobre(70, 6);
  const dist = 120 - 85 * c01(cerca);
  const cad = sobre(170, dist), hombro = sobre(275, 40 + dist * 0.35), cab = sobre(305, 70 + dist * 0.2);
  const rod = sobre(115 + 15 * c01(cerca), dist * 0.9 + 18);
  const pegada = sobre(170, 0), col = mezcla(COL.rojo, COL.verde, c01(cerca * 1.15 - 0.1));
  const L = (...p: Pt[]) => "M" + p.map((q) => `${q.x} ${q.y}`).join(" L");
  const st = (w: number, c: string) => ({ stroke: c, strokeWidth: w, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none" });
  return (
    <g transform={`translate(${x} ${y}) scale(${s * e})`}>
      <clipPath id="lat-clip"><rect x={-10} y={-10} width={360} height={430} rx={28} /></clipPath>
      <rect x={-10} y={-10} width={360} height={430} rx={28} fill="#fff" />
      <g clipPath="url(#lat-clip)">
      <path d={`${L(sobre(-30), sobre(420))} L${sobre(420, -200).x} ${sobre(420, -200).y} L${sobre(-30, -200).x} ${sobre(-30, -200).y} Z`} fill="#CFC6B8" />
      <path d={L(sobre(-30), sobre(420))} {...st(8, T)} />
      {/* Fermín de perfil: mismos colores que el grande */}
      <path d={L(cad, rod)} {...st(30, "#4B4F57")} /><path d={L(rod, pie)} {...st(26, "#4B4F57")} />
      <ellipse cx={pie.x - 6} cy={pie.y + 4} rx={22} ry={12} fill="#2B2F36" transform={`rotate(${-ang} ${pie.x} ${pie.y})`} />
      <ellipse cx={pie.x - 8} cy={pie.y + 10} rx={20} ry={5} fill="#E2533F" transform={`rotate(${-ang} ${pie.x} ${pie.y})`} />
      <path d={L(hombro, cad)} {...st(44, "#3E6FB0")} />
      <path d={L(lpt(hombro, cad, 0.15), lpt(hombro, cad, 0.75))} stroke="#2C5288" strokeWidth={12} strokeLinecap="round" opacity={0.6} />
      <path d={L(lpt(cad, hombro, -0.05), lpt(cad, hombro, 0.12))} {...st(46, "#F2C230")} />
      {(() => { const codo = { x: (hombro.x + mano.x) / 2 - 18, y: (hombro.y + mano.y) / 2 + 6 }; const c = cerca < 0.5 ? mezcla(COL.rojo, "#E9B990", c01(cerca * 2)) : "#E9B990";
        return <><path d={L(hombro, codo)} {...st(20, "#3E6FB0")} /><path d={L(codo, mano)} {...st(17, c)} /><circle cx={mano.x} cy={mano.y} r={11} fill="#E9B990" /></>; })()}
      <circle cx={cab.x} cy={cab.y} r={28} fill="#E9B990" />
      <path d={`M${cab.x - 28} ${cab.y + 2} Q${cab.x - 30} ${cab.y - 34} ${cab.x + 4} ${cab.y - 32} L${cab.x + 10} ${cab.y - 44} L${cab.x + 16} ${cab.y - 30} Q${cab.x + 30} ${cab.y - 22} ${cab.x + 26} ${cab.y - 6} Q${cab.x + 8} ${cab.y - 12} ${cab.x - 6} ${cab.y + 4} Z`} fill="#5A3A22" />
      <circle cx={cab.x - 4} cy={cab.y + 4} r={6} fill="#C9926A" />
      <circle cx={cab.x + 16} cy={cab.y - 2} r={8} fill="none" stroke="#141B26" strokeWidth={3} />
      <path d={L(cad, pegada)} stroke={col} strokeWidth={8} strokeDasharray="14 9" strokeLinecap="round" />
      </g>
      <rect x={-10} y={-10} width={360} height={430} rx={28} fill="none" stroke={T} strokeWidth={6} />
      <text x={170} y={30} textAnchor="middle" fontFamily={fuenteTexto} fontWeight={800} fontSize={30} letterSpacing={3} fill={T}>{titulo}</text>
    </g>
  );
};

/** Barras PIES / MANOS (sin cifra): `v` = parte del peso en las manos (0–1). */
export const Barras: React.FC<{ x: number; y: number; v: number; k?: number }> = ({ x, y, v, k = 99 }) => {
  const e = pop(k), alto = 300;
  if (e <= 0) return null;
  const barra = (bx: number, val: number, txt: string, c: string) => (
    <g key={txt}>
      <rect x={bx} y={y - alto} width={70} height={alto} rx={18} fill="#2A3140" />
      <rect x={bx} y={y - alto * val} width={70} height={alto * val} rx={18} fill={c} />
      <text x={bx + 35} y={y + 46} textAnchor="middle" fontFamily={fuenteTexto} fontWeight={800} fontSize={32} letterSpacing={2} fill={T}>{txt}</text>
    </g>
  );
  return <g opacity={e}>{barra(x, 1 - v, "PIES", COL.verde)}{barra(x + 120, v, "MANOS", COL.rojo)}</g>;
};

/** Flecha recta (empuje). */
export const Empuje: React.FC<{ a: Pt; b: Pt; k: number; col?: string }> = ({ a, b, k, col = COL.verde }) => {
  const e = sale(k);
  if (e <= 0) return null;
  const fin = lpt(a, b, e), ang = Math.atan2(b.y - a.y, b.x - a.x);
  const p1 = { x: fin.x - 34 * Math.cos(ang - 0.5), y: fin.y - 34 * Math.sin(ang - 0.5) }, p2 = { x: fin.x - 34 * Math.cos(ang + 0.5), y: fin.y - 34 * Math.sin(ang + 0.5) };
  return <g stroke={col} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M${a.x} ${a.y} L${fin.x} ${fin.y}`} /><path d={`M${p1.x} ${p1.y} L${fin.x} ${fin.y} L${p2.x} ${p2.y}`} /></g>;
};

/** Contador 1/3–3/3 (HTML). */
export const Contador: React.FC<{ n: number; txt: string; k: number }> = ({ n, txt, k }) => {
  const e = pop(k);
  return e <= 0 ? null : <div style={{ position: "absolute", top: 440, width: "100%", textAlign: "center", transform: `scale(${e})` }}>
    <span style={{ fontFamily: fuenteTexto, fontWeight: 800, fontSize: 46, color: "#fff", background: T, padding: "8px 24px", borderRadius: 14, letterSpacing: 2 }}>{n}/3 · {txt}</span>
  </div>;
};

/** Presa objetivo amarilla (brilla). */
export const Objetivo: React.FC<{ f: number; brillo?: number }> = ({ f, brillo = 1 }) => (
  <g>
    <circle cx={OBJ.x} cy={OBJ.y} r={70 + 6 * Math.sin(f / 5)} fill="#FFE3A0" opacity={0.6 * brillo} />
    <ellipse cx={OBJ.x + 6} cy={OBJ.y + 8} rx={36} ry={28} fill="#000" opacity={0.12} />
    <ellipse cx={OBJ.x} cy={OBJ.y} rx={36} ry={28} fill={COL.amarillo} />
  </g>
);
