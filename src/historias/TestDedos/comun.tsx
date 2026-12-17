// E112 «Test de escalador: dos pruebas y un cronómetro». Ritmo de E108 (corte cada ~1,5 s, etiqueta y contador fijos),
// pero escenario, reparto y colores propios: zona de entreno con pared pizarra, tabla de dedos de madera y barra;
// Nora (camiseta frambuesa) en la prueba de dedos, de espalda a cámara mirando la tabla, e Iker (camiseta mostaza) en el bloqueo, de frente.
import React from "react";
import { interpolate } from "remotion";
import type { Look } from "./Cuerpo";
export { Svg, type P } from "../Pegue/comun";
export { cl, c01, sale, pop, F } from "../Miedo/comun";
import { pop, F, cl } from "../Miedo/comun";

export const C = { pared: "#2C3542", pared2: "#343F4E", suelo: "#1E242C", madera: "#D9A866", maderaOsc: "#A9773F", tinta: "#10161F", blanco: "#F6F7F9", rojo: "#F2545B", ambar: "#FFB627", verde: "#3DDC97", cian: "#4CC9F0", fresa: "#E0457B", mostaza: "#E3A42B" };
export const SUELO = 1700, TABLA = 640, S = 2.2;

export const NORA: Look = { camiseta: C.fresa, sombra: "#B1305E", pantalon: "#2A2F3A", piel: "#F0C5A0", pielS: "#CF9F7B", pelo: "#5A3420", peinado: "melena" };
export const IKER: Look = { camiseta: C.mostaza, sombra: "#B47F18", pantalon: "#3B3F2E", piel: "#9C6644", pielS: "#7A4B2E", pelo: "#14100C", peinado: "rizado" };
type Pt = { x: number; y: number };

/** Zona de entreno: pared pizarra con paneles, un trozo de muro con presas al fondo, suelo de caucho. */
export const Sala: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill={C.pared} />
    {[0, 270, 540, 810].map((x) => <rect key={x} x={x} y={0} width={270} height={SUELO} fill="none" stroke={C.pared2} strokeWidth={6} />)}
    <path d="M760 0 L1080 0 L1080 1300 L880 1300 Z" fill="#3A4657" />
    {[[900, 200, C.cian], [990, 420, C.verde], [940, 700, C.ambar], [1030, 960, C.fresa], [920, 1150, C.cian]].map(([x, y, c], i) => <ellipse key={i} cx={x as number} cy={y as number} rx={26} ry={18} fill={c as string} opacity={0.55} />)}
    <rect y={SUELO} width={1080} height={300} fill={C.suelo} />
    {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={i * 96} y={SUELO + 30 + (i % 3) * 70} width={40} height={6} fill="#2B323C" />)}
  </g>
);
/** Tabla de dedos (estilo multipresa): arriba dos cazos en las esquinas y romos en el centro; en medio, los cantos
 * (el central es el de 2,5 cm, a la altura TABLA, donde van las manos); abajo, agujeros de 3 y 2 dedos. */
export const Tabla: React.FC<{ x: number; marca?: number }> = ({ x, marca = 0 }) => {
  const W = 820, top = TABLA - 170, H = 300, lip = (x0: number, w: number, y: number, h: number) => <g><rect x={x0} y={y - h} width={w} height={h} rx={6} fill="#7A4E24" /><rect x={x0} y={y - 4} width={w} height={8} rx={4} fill="#F2CF98" /></g>;
  return (
    <g>
      <rect x={x - W / 2 - 30} y={top - 40} width={W + 60} height={H + 80} rx={10} fill="#4A5566" />
      <path d={`M${x - W / 2} ${top + 30} Q${x - W / 2} ${top} ${x - W / 2 + 40} ${top} H${x + W / 2 - 40} Q${x + W / 2} ${top} ${x + W / 2} ${top + 30} V${top + H} H${x - W / 2} Z`} fill={C.madera} stroke={C.tinta} strokeWidth={8} />
      {[-1, 1].map((l) => <path key={l} d={`M${x + l * (W / 2 - 20)} ${top + 70} Q${x + l * (W / 2 - 20)} ${top + 14} ${x + l * (W / 2 - 110)} ${top + 14} V${top + 70} Z`} fill="#7A4E24" />)}
      {[-150, 0, 150].map((dx) => <ellipse key={dx} cx={x + dx} cy={top + 46} rx={64} ry={26} fill="#C4914F" stroke="#7A4E24" strokeWidth={5} />)}
      {lip(x - 360, 170, TABLA, 22)}{lip(x - 165, 330, TABLA, 30)}{lip(x + 190, 170, TABLA, 16)}
      {[-300, -190, 190, 300].map((dx, i) => <rect key={dx} x={x + dx - 40} y={TABLA + 62} width={80} height={44} rx={22} fill="#5E3A18" stroke="#7A4E24" strokeWidth={4} opacity={i % 3 ? 0.9 : 1} />)}
      {[-60, 60].map((dx) => <rect key={dx} x={x + dx - 32} y={TABLA + 62} width={64} height={44} rx={22} fill="#5E3A18" />)}
      {marca > 0 && <rect x={x - 175} y={TABLA - 44} width={350} height={60} rx={12} fill="none" stroke={C.ambar} strokeWidth={10} opacity={Math.min(1, marca)} />}
    </g>
  );
};
/** Barra de bloqueo. */
export const Barra: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 320} y={TABLA - 300} width={22} height={300} fill="#5B6678" />
    <rect x={x + 298} y={TABLA - 300} width={22} height={300} fill="#5B6678" />
    <rect x={x - 340} y={TABLA - 10} width={680} height={22} rx={11} fill="#8A95A8" stroke={C.tinta} strokeWidth={5} />
  </g>
);

/** Colgado de la tabla, de espalda, brazos estirados: manos sobre el canto central (bx, TABLA). */
export const enTabla = (bx: number, bal = 0) => ({ x: bx + bal, y: TABLA + 4 + 197 * S, mi: { x: bx - 50 * S, y: TABLA + 2 }, md: { x: bx + 50 * S, y: TABLA + 2 } });
/** Bloqueo de frente en la barra (bx, TABLA): sube 1 = barbilla por encima, 0 = brazos estirados. */
export const enBarra = (bx: number, sube: number) => ({ x: bx, y: TABLA + (197 - 102 * sube) * S, mi: { x: bx - 82 * S, y: TABLA + 1 }, md: { x: bx + 82 * S, y: TABLA + 1 } });
/** De pie, de frente; manos con un vaivén (sacudir). */
export const dePie = (x: number, sac = 0) => { const y = SUELO - 136 * S; return { x, y, mi: { x: x - 70 * S, y: y - (20 + sac) * S }, md: { x: x + 70 * S, y: y - (20 - sac) * S } }; };

/** Cámara: zoom z centrado en (cx, cy) del mundo. */
export const Cam: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) =>
  <g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;

/* ---------------- interfaz ---------------- */
const sombra = `6px 6px 0 ${C.tinta}`;
/** Etiqueta de la prueba (arriba a la izquierda). */
export const Etiqueta: React.FC<{ t: string; k: number; color?: string }> = ({ t, k, color = C.cian }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: 50, top: 470, transform: `scale(${pop(k)})`, transformOrigin: "left center", fontFamily: F, fontWeight: 800, fontSize: 46, color: C.tinta, background: color, border: `5px solid ${C.tinta}`, borderRadius: 12, padding: "4px 24px 8px", boxShadow: sombra }}>{t}</div>
);
/** Cronómetro (arriba a la derecha), segundos s; color según el tramo. */
export const Crono: React.FC<{ s: number; k: number; color?: string }> = ({ s, k, color = C.blanco }) => k <= 0 ? null : (
  <div style={{ position: "absolute", right: 50, top: 440, transform: `scale(${pop(k)})`, transformOrigin: "right center", fontFamily: F, fontWeight: 800, fontSize: 110, lineHeight: 1, color: C.tinta, background: color, border: `6px solid ${C.tinta}`, borderRadius: 18, padding: "6px 26px 14px", boxShadow: sombra, fontVariantNumeric: "tabular-nums" }}>{`${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`}</div>
);
export const colorTiempo = (s: number) => (s < 33 ? C.rojo : s < 62 ? C.ambar : C.verde);
/** Regla de 0 a 120 s con el tramo del estudio (Draga et al. 2024: 28 escaladores de 7a a 8b, canto de 2,5 cm):
 * de 33 a 103 s, media 62 s; `media` (0–1) hace aparecer la marca de la media. Marcador en s. */
export const Regla: React.FC<{ s: number; k: number; y?: number; media?: number; lo?: number; hi?: number; med?: number; max?: number; u?: string }> = ({ s, k, y = 1380, media = 1, lo = 33, hi = 103, med = 62, max = 120, u = " s" }) => {
  if (k <= 0) return null;
  const X = (v: number) => 90 + (v / max) * 900, e = pop(k);
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: Math.min(1, e) }}>
      <rect x={60} y={y - 40} width={960} height={200} rx={18} fill={C.blanco} stroke={C.tinta} strokeWidth={6} />
      <rect x={X(0)} y={y + 30} width={900} height={34} rx={8} fill="#DADFE6" />
      <rect x={X(lo)} y={y + 30} width={X(hi) - X(lo)} height={34} fill={C.ambar} stroke={C.tinta} strokeWidth={4} />
      <text x={(X(lo) + X(hi)) / 2} y={y + 12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={38} fill={C.tinta}>ESCALADORES DE 7a A 8b</text>
      <rect x={X(med) - 6} y={y + 18} width={12} height={58} fill={C.verde} stroke={C.tinta} strokeWidth={4} opacity={media} />
      {[0, lo, med, hi].map((v) => <text key={v} x={X(v)} y={y + 110} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={36} fill={v === med ? "#1E8A4E" : C.tinta} opacity={v === med ? media : 1}>{v === med ? `media ${med}${u}` : `${v}${u}`}</text>)}
      <g transform={`translate(${X(Math.min(max, s))} ${y + 47})`}><path d="M0 -40 L-18 -64 H18 Z" fill={colorTiempo(s)} stroke={C.tinta} strokeWidth={5} /><rect x={-5} y={-40} width={10} height={56} fill={C.tinta} /></g>
    </svg>
  );
};
/** Cartel (pantalla) centrado en (x, y). */
export const Cartel: React.FC<{ t: string; x: number; y: number; k: number; fondo?: string; color?: string; tam?: number }> = ({ t, x, y, k, fondo = C.blanco, color = C.tinta, tam = 52 }) => {
  const e = pop(k);
  if (e <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${e})`, fontFamily: F, fontWeight: 800, fontSize: tam, lineHeight: 1.08, color, background: fondo, border: `6px solid ${C.tinta}`, borderRadius: 14, padding: "6px 24px 10px", whiteSpace: "pre", textAlign: "center", boxShadow: sombra }}>{t}</div>;
};
export const segundos = (f: number, desde: number, vel = 1) => desde + (f / 30) * vel;
export { cl as CL };
