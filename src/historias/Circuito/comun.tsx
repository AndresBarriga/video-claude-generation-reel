// E124 «Circuito de escalador» (copia de la plantilla Fisico de E108, mismo look). Añade regleta, caja para los pies y travesía.
// E108 «¿Tienes el físico de un escalador?» (réplica de estructura de @elprofefibra). Sala de entreno clara, un atleta
// grande de perfil, etiqueta del ejercicio arriba a la izquierda y contador arriba a la derecha todo el vídeo.
import React from "react";
import { interpolate } from "remotion";
import { Escalador, type Cara } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
import { conMano, conManoB, mix, type Angulos } from "../../piezas/kit";
export { Svg, type P } from "../Pegue/comun";
export { cl, c01, sale, pop, F } from "../Miedo/comun";
import { pop, F, cl } from "../Miedo/comun";

export const COL = { fondo: "#E6EEF0", pared: "#DCE6E9", suelo: "#C9D1DC", tinta: "#14213A", rojo: "#E5484D", verde: "#2FB36B", acero: "#3A4454", chip: "#6B4FD8", crema: "#FFFFFF" };
export const SUELO = 1500, BARRA = 640, S = 2.3;

/** El atleta: camiseta azul, piel morena, pies de zapatilla blanca. Sin casco ni arnés (gimnasio). */
/** E124: otra protagonista (no el atleta de E108): chica de coleta, camiseta verde, mallas moradas. */
export const ATLETA: Aspecto = { chaqueta: "#2FA88A", chaquetaSombra: "#1F7A64", pantalon: "#4A3560", casco: null, pelo: "#5A2E1A", peinado: "coleta", piel: "#D9A07A", pielSombra: "#B57E5A", manos: "piel", arnes: false };
const CUERPO = { torso: 62, grosor: 1.0, manos: 13, mangas: "#D9A07A", mangasSombra: "#B57E5A" };
type Pt = { x: number; y: number };

/** Dibuja al atleta con la cadera en p (mundo). */
export const Atleta: React.FC<{ p: Pt; a: Angulos; cara?: Cara; rot?: number; s?: number; tiembla?: number; detras?: boolean }> = ({ p, a, cara = "esfuerzo", rot = 0, s = S, tiembla = 0, detras }) =>
  <Escalador x={p.x + tiembla} y={p.y} quien="joe" angulos={a} cara={cara} aspecto={ATLETA} cuerpo={{ ...CUERPO, brazoDetras: detras }} pies="#D9472F" s={s} rot={rot} />;

/** Fondo de rocódromo (pálido para que el atleta destaque): paneles con juntas, presas y volúmenes, colchoneta azul. */
const PRESAS = Array.from({ length: 46 }, (_, i) => ({ x: (i * 197) % 1040 + 20, y: 260 + ((i * 331) % 1180), r: 14 + ((i * 7) % 4) * 6, c: ["#E5484D", "#2FB36B", "#F2C230", "#3D7BE0", "#8E7CC3", "#F08C3A"][i % 6], g: (i * 53) % 360 }));
const Roco: React.FC = () => (
  <g>
    <rect width={1080} height={1920} fill="#D9E4E8" />
    {[0, 360, 720].map((x) => <rect key={x} x={x} y={0} width={360} height={SUELO} fill="none" stroke="#C3D1D6" strokeWidth={4} />)}
    {[480, 960].map((y) => <line key={y} x1={0} y1={y} x2={1080} y2={y} stroke="#C3D1D6" strokeWidth={4} />)}
    {Array.from({ length: 60 }, (_, i) => <circle key={"t" + i} cx={40 + (i % 12) * 90} cy={300 + Math.floor(i / 12) * 240} r={4} fill="#CFC6B6" />)}
    <path d="M60 820 L240 700 L250 980 Z" fill="#C9D3DE" opacity={0.8} />
    <path d="M820 380 L1020 300 L980 560 Z" fill="#E8C9A8" opacity={0.8} />
    <g opacity={0.5}>{PRESAS.map((p, i) => <ellipse key={i} cx={p.x} cy={p.y} rx={p.r} ry={p.r * 0.72} transform={`rotate(${p.g} ${p.x} ${p.y})`} fill={p.c} />)}</g>
    <rect y={SUELO} width={1080} height={420} fill="#B9553A" />
    <rect y={SUELO} width={1080} height={16} fill="#D06A4C" />
    {[270, 540, 810].map((x) => <line key={x} x1={x} y1={SUELO + 16} x2={x} y2={1920} stroke="#94412B" strokeWidth={5} />)}
  </g>
);

/** Sala: rocódromo y (opcional) la barra de dominadas con sus postes. */
export const Sala: React.FC<{ barra?: boolean; x?: number; regleta?: boolean; caja?: number }> = ({ barra = true, x = 540, regleta, caja = 0 }) => (
  <g>
    <Roco />
    {regleta && <g>
      <rect x={x - 330} y={BARRA - 70} width={660} height={120} rx={18} fill="#B98A5A" stroke="#14213A" strokeWidth={6} />
      <rect x={x - 330} y={BARRA - 70} width={660} height={26} rx={12} fill="#D2A673" />
      {[-1, 1].map((l) => <rect key={l} x={x + l * 253 - 70} y={BARRA - 6} width={140} height={22} rx={6} fill="#7E5A36" />)}
      <rect x={x - 6} y={BARRA - 260} width={12} height={190} fill="#8A95A6" />
    </g>}
    {caja > 0 && <g transform={`translate(0 ${(1 - caja) * 400})`} opacity={Math.min(1, caja * 2)}>
      <rect x={x - 190} y={1300} width={380} height={SUELO - 1300} rx={10} fill="#3A4454" stroke="#14213A" strokeWidth={6} />
      <rect x={x - 190} y={1300} width={380} height={18} rx={8} fill="#5A6578" />
    </g>}
    {barra && !regleta && <g>
      <rect x={x - 330} y={BARRA - 20} width={26} height={SUELO - BARRA + 20} rx={8} fill={COL.acero} />
      <rect x={x + 304} y={BARRA - 20} width={26} height={SUELO - BARRA + 20} rx={8} fill={COL.acero} />
      <rect x={x - 340} y={BARRA - 10} width={680} height={22} rx={11} fill="#5A6578" />
      <rect x={x - 340} y={BARRA - 8} width={680} height={6} rx={3} fill="#fff" opacity={0.3} />
    </g>}
  </g>
);

const HANG: Angulos = { torso: 0, cabeza: -8, brazoA: [178, 180], brazoB: [176, 180], piernaA: [8, -6], piernaB: [-4, -10] };
/** Colgado de la barra (x del agarre = bx). sube 0 = brazos estirados, 1 = barbilla por encima. rod 0–1 = rodillas al pecho. */
export const barra = (bx: number, sube: number, rod = 0, bal = 0) => {
  const dy = interpolate(sube, [0, 1], [-188, -112]), hy = BARRA + 4;
  const p = { x: bx + 12 * S + bal, y: hy - dy * S };
  let a = mix(HANG, { ...HANG, torso: -10, cabeza: -4, piernaA: [118, 26], piernaB: [106, 16] }, rod);
  a = conManoB(conMano(a, (bx + 8 - p.x) / S, (hy - p.y) / S, true), (bx - 4 - p.x) / S, (hy - p.y) / S, true);
  return { p, a };
};

/** Gira (dx, dy) de mundo al marco del cuerpo girado r grados. */
const aLocal = (dx: number, dy: number, r: number) => { const t = (-r * Math.PI) / 180; return [(dx * Math.cos(t) - dy * Math.sin(t)) / S, (dx * Math.sin(t) + dy * Math.cos(t)) / S]; };
const RECTO: Angulos = { torso: 0, cabeza: -22, brazoA: [90, 90], brazoB: [90, 90], piernaA: [2, 0], piernaB: [-2, 0] };
/** Flexión: b 0 = arriba (brazos estirados), 1 = abajo (pecho casi en el suelo). Cabeza a la derecha. */
export const flexion = (x: number, b: number) => {
  const r = interpolate(b, [0, 1], [66, 85]), rr = (r * Math.PI) / 180;
  const p = { x, y: SUELO - 136 * Math.cos(rr) * S - 12 * S };
  const hom = { x: p.x + 88 * Math.sin(rr) * S, y: p.y - 88 * Math.cos(rr) * S };
  const [lx, ly] = aLocal(hom.x + 8 - p.x, SUELO - 14 * S - p.y, r), [mx, my] = aLocal(hom.x - 6 - p.x, SUELO - 14 * S - p.y, r);
  return { p, r, a: conManoB(conMano(RECTO, lx, ly, false), mx, my, false) };
};
/** Superman: boca abajo, l 0 = en el suelo, 1 = brazos y piernas despegados. */
export const superman = (x: number, l: number) => {
  const up = 30 * l;
  return { p: { x, y: SUELO - (30 + 10 * l) * S }, r: 90 - 9 * l, a: { torso: 0, cabeza: -18 - 10 * l, brazoA: [196 + up, 192 + up], brazoB: [194 + up, 190 + up], piernaA: [-up, -up], piernaB: [2 - up, 2 - up] } as Angulos };
};
/** De pie (descanso, posar). */
export const DE_PIE: Angulos = { torso: 0, cabeza: 0, brazoA: [24, -30], brazoB: [-24, 30], piernaA: [8, 0], piernaB: [-8, 0] };
export const POSA: Angulos = { torso: 0, cabeza: -6, brazoA: [96, 172], brazoB: [-96, -172], piernaA: [8, 0], piernaB: [-8, 0] };
export const enPie = (x: number) => ({ x, y: SUELO - 140 * S });

/** Movimiento de vaivén 0→1→0 por repetición, con n repeticiones en [f0, f1]. */
export const rep = (f: number, f0: number, f1: number, n: number) => {
  const u = interpolate(f, [f0, f1], [0, n], cl), t = u - Math.floor(u);
  return { v: 0.5 - 0.5 * Math.cos(t * 2 * Math.PI), n: Math.floor(u) };
};

/* ---------------- interfaz (HTML encima del SVG) ---------------- */
const sombra = "0 8px 24px rgba(20,33,58,.18)";
/** Etiqueta del ejercicio (arriba a la izquierda). */
export const Chip: React.FC<{ texto: string; k: number; color?: string }> = ({ texto, k, color = COL.chip }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: 60, top: 560, transform: `scale(${pop(k)})`, transformOrigin: "left center", fontFamily: F, fontWeight: 800, fontSize: 52, color: "#fff", background: color, borderRadius: 40, padding: "6px 34px 10px", boxShadow: sombra, letterSpacing: 1 }}>{texto}</div>
);
/** Contador «×N» (arriba a la derecha) que late cuando cambia. */
export const Contador: React.FC<{ n: number; k: number; dk?: number; color?: string; texto?: string }> = ({ n, k, dk = 99, color = COL.tinta, texto }) => k <= 0 ? null : (
  <div style={{ position: "absolute", right: 60, top: 530, transform: `scale(${pop(k) * (1 + 0.14 * Math.max(0, 1 - dk / 5))})`, transformOrigin: "right center", fontFamily: F, fontWeight: 800, fontSize: 104, lineHeight: 1, color, background: COL.crema, borderRadius: 30, padding: "8px 30px 16px", boxShadow: sombra }}>{texto ?? `×${n}`}</div>
);
/** Insignia verde con ✓ (abajo, sobre la figura). */
export const Check: React.FC<{ texto: string; k: number; top?: number; color?: string; icono?: string }> = ({ texto, k, top = 1360, color = COL.verde, icono = "✓" }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: 0, right: 0, top, display: "flex", justifyContent: "center", transform: `scale(${pop(k)})` }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: F, fontWeight: 800, fontSize: 60, color: "#fff", background: color, borderRadius: 50, padding: "8px 40px 12px 14px", boxShadow: sombra }}>
      <span style={{ width: 78, height: 78, borderRadius: 40, background: "#fff", color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 54 }}>{icono}</span>{texto}
    </div>
  </div>
);
/** «0:59» en el contador. */
export const reloj = (s: number) => `⏱ ${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
