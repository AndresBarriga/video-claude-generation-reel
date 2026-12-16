// E112 «Test de escalador: dos pruebas y un cronómetro». Ritmo de E108 (corte cada ~1,5 s, etiqueta y contador fijos),
// pero escenario, reparto y colores propios: zona de entreno con pared pizarra, tabla de dedos de madera y barra;
// Nora (camiseta frambuesa) en la prueba de dedos e Iker (camiseta mostaza) en el bloqueo. Vista de perfil (E108 era de frente).
import React from "react";
import { interpolate } from "remotion";
import { Escalador, type Cara } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
import { conMano, conManoB, type Angulos } from "../../piezas/kit";
export { Svg, type P } from "../Pegue/comun";
export { cl, c01, sale, pop, F } from "../Miedo/comun";
import { pop, F, cl } from "../Miedo/comun";

export const C = { pared: "#2C3542", pared2: "#343F4E", suelo: "#1E242C", madera: "#D9A866", maderaOsc: "#A9773F", tinta: "#10161F", blanco: "#F6F7F9", rojo: "#F2545B", ambar: "#FFB627", verde: "#3DDC97", cian: "#4CC9F0", fresa: "#E0457B", mostaza: "#E3A42B" };
export const SUELO = 1640, TABLA = 640, S = 2.3;

export const NORA: Aspecto = { chaqueta: C.fresa, chaquetaSombra: "#B1305E", pantalon: "#2A2F3A", casco: null, pelo: "#5A3420", peinado: "melena", piel: "#F0C5A0", pielSombra: "#CF9F7B", manos: "piel", arnes: false } as Aspecto;
export const IKER: Aspecto = { chaqueta: C.mostaza, chaquetaSombra: "#B47F18", pantalon: "#3B3F2E", casco: null, pelo: "#14100C", peinado: "rizado", piel: "#9C6644", pielSombra: "#7A4B2E", manos: "piel", arnes: false } as Aspecto;
const CUERPO = { torso: 58, grosor: 1.1, manos: 14 };
type Pt = { x: number; y: number };

export const Persona: React.FC<{ p: Pt; a: Angulos; quien: Aspecto; cara?: Cara; rot?: number; tiembla?: number; detras?: boolean }> = ({ p, a, quien, cara = "esfuerzo", rot = 0, tiembla = 0, detras }) =>
  <Escalador x={p.x + tiembla} y={p.y} quien="joe" angulos={a} cara={cara} aspecto={quien} cuerpo={{ ...CUERPO, mangas: quien.chaqueta, mangasSombra: quien.chaquetaSombra, brazoDetras: detras }} pies="#2B2B2B" s={S} rot={rot} />;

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
/** Tabla de dedos de madera: el canto central (3 cm) queda a la altura de las manos (TABLA). */
export const Tabla: React.FC<{ x: number; marca?: number }> = ({ x, marca = 0 }) => (
  <g>
    <rect x={x - 300} y={TABLA - 110} width={600} height={210} rx={22} fill={C.madera} stroke={C.tinta} strokeWidth={8} />
    {[-70, 0, 60].map((dy, i) => <rect key={i} x={x - 260} y={TABLA + dy - 10} width={520} height={i === 1 ? 16 : 12} rx={6} fill={C.maderaOsc} />)}
    <rect x={x - 340} y={TABLA - 150} width={680} height={30} rx={10} fill="#5B6678" />
    {marca > 0 && <g opacity={Math.min(1, marca)}><rect x={x - 262} y={TABLA - 14} width={524} height={24} rx={8} fill="none" stroke={C.ambar} strokeWidth={8} /></g>}
  </g>
);
/** Barra de bloqueo. */
export const Barra: React.FC<{ x: number }> = ({ x }) => (
  <g>
    <rect x={x - 320} y={TABLA - 300} width={22} height={300} fill="#5B6678" />
    <rect x={x + 298} y={TABLA - 300} width={22} height={300} fill="#5B6678" />
    <rect x={x - 340} y={TABLA - 10} width={680} height={22} rx={11} fill="#8A95A8" stroke={C.tinta} strokeWidth={5} />
  </g>
);

const HANG: Angulos = { torso: 0, cabeza: -6, brazoA: [178, 180], brazoB: [176, 180], piernaA: [6, -4], piernaB: [-4, -8] };
/** Colgado (x del agarre = bx). sube 0 = brazos estirados, 1 = bloqueo con la barbilla por encima. */
export const colgado = (bx: number, sube: number, bal = 0) => {
  const dy = interpolate(sube, [0, 1], [-188, -112]), hy = TABLA + 4;
  const p = { x: bx + 12 * S + bal, y: hy - dy * S };
  const a = conManoB(conMano(HANG, (bx + 20 - p.x) / S, (hy - p.y) / S, true), (bx - 16 - p.x) / S, (hy - p.y) / S, true);
  return { p, a };
};
export const DE_PIE: Angulos = { torso: 0, cabeza: 0, brazoA: [24, -30], brazoB: [-24, 30], piernaA: [8, 0], piernaB: [-8, 0] };
export const enPie = (x: number) => ({ x, y: SUELO - 140 * S });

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
export const colorTiempo = (s: number) => (s < 20 ? C.rojo : s < 90 ? C.ambar : C.verde);
/** Regla de 0 a 120 s con los tramos INTERMEDIO (20–40) y ÉLITE (90–110) y un marcador en s. */
export const Regla: React.FC<{ s: number; k: number; y?: number; elite?: number }> = ({ s, k, y = 1380, elite = 1 }) => {
  if (k <= 0) return null;
  const X = (v: number) => 90 + (v / 120) * 900, e = pop(k);
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: Math.min(1, e) }}>
      <rect x={60} y={y - 40} width={960} height={200} rx={18} fill={C.blanco} stroke={C.tinta} strokeWidth={6} />
      <rect x={X(0)} y={y + 30} width={900} height={34} rx={8} fill="#DADFE6" />
      <rect x={X(20)} y={y + 30} width={X(40) - X(20)} height={34} fill={C.ambar} stroke={C.tinta} strokeWidth={4} />
      <rect x={X(90)} y={y + 30} width={X(110) - X(90)} height={34} fill={C.verde} stroke={C.tinta} strokeWidth={4} opacity={elite} />
      <text x={(X(20) + X(40)) / 2} y={y + 12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill={C.tinta}>INTERMEDIO</text>
      <text x={(X(90) + X(110)) / 2} y={y + 12} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill={C.tinta} opacity={elite}>ÉLITE</text>
      {[0, 20, 40, 90, 110].map((v) => <text key={v} x={X(v)} y={y + 110} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={36} fill={C.tinta} opacity={v >= 90 ? elite : 1}>{v} s</text>)}
      <g transform={`translate(${X(Math.min(120, s))} ${y + 47})`}><path d="M0 -40 L-18 -64 H18 Z" fill={colorTiempo(s)} stroke={C.tinta} strokeWidth={5} /><rect x={-5} y={-40} width={10} height={56} fill={C.tinta} /></g>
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
