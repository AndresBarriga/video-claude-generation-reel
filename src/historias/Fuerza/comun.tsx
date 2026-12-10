// E98 «Catorce dominadas… y al suelo». Rocódromo de bloque visto de lado: pared a la derecha (desplome suave),
// colchoneta abajo. ÉL (fuerte, tira a pulso) y ELLA (brazos estirados, peso en los pies). Piezas para que
// «brazos estirados», «peso en los pies» y «compensar con los brazos» se lean sin voz.
import React from "react";
import { random } from "remotion";
import { Escalador, type Cara } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
import { fuenteTitulo } from "../../tema";
export { Camara, Svg, golpe, type P } from "../Pegue/comun";

export const COL = { suelo: "#232B38", rojo: "#EE4B4B", verde: "#2FB36B", amarillo: "#FFC93C", tinta: "#0B1624", crema: "#FFFDF8" };
export const SUELO = 1560, PAD = SUELO - 70;
/** x de la cara de la pared a la altura y (desplome suave: arriba más a la izquierda). */
export const pared = (y: number) => 820 - (SUELO - y) * 0.12;
export const S = 1.35;
const rad = (g: number) => (g * Math.PI) / 180, deg = (r: number) => (r * 180) / Math.PI;

export const EL: Aspecto = { chaqueta: "#C8402E", chaquetaSombra: "#8E2A1F", pantalon: "#2B3442", piel: "#E3AD86", pielSombra: "#C08A63", casco: null, pelo: "#2A1E16", peinado: "corto", barba: "#2A1E16", arnes: false, manos: "piel" } as Aspecto;
export const ELLA: Aspecto = { chaqueta: "#2FB3A0", chaquetaSombra: "#1F8273", pantalon: "#2B3442", piel: "#B9825A", pielSombra: "#94613E", casco: null, pelo: "#1E140E", peinado: "coleta", arnes: false, manos: "piel" } as Aspecto;
/** Contraste de complexión que se ve sin explicarlo: él ancho y mazado; ella delgada, hombros estrechos, brazos finos. */
export const CUERPO_EL = { torso: 70, grosor: 1.32, manos: 14 }, CUERPO_ELLA = { torso: 36, grosor: 0.68, manos: 11 };

/** IK de dos segmentos (sistema de Escalador: 0 = abajo, 90 = hacia la pared). codo = +1 dobla hacia la pared, −1 hacia fuera. */
export const ik2 = (ox: number, oy: number, tx: number, ty: number, l1: number, l2: number, s: number, codo: 1 | -1): [number, number] => {
  const dx = (tx - ox) / s, dy = (ty - oy) / s, D = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const th = Math.atan2(dx, dy), al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D))));
  const a1 = th + codo * al, kx = Math.sin(a1) * l1, ky = Math.cos(a1) * l1;
  return [deg(a1), deg(Math.atan2(dx - kx, dy - ky))];
};
/** Hombro en coordenadas de escena (cadera hx,hy; torso en grados). */
export const hombro = (hx: number, hy: number, torso: number, s = S) => ({ x: hx + Math.sin(rad(torso)) * 88 * s, y: hy - Math.cos(rad(torso)) * 88 * s });

export type Postura = { hx: number; hy: number; torso: number; manoA: [number, number]; manoB: [number, number]; pieA?: [number, number]; pieB?: [number, number]; cuelga?: number };
/** Escalador en la pared: manos y pies a puntos concretos (IK). Sin pies → piernas colgando (cuelga = balanceo). */
export const EnPared: React.FC<{ quien: "el" | "ella"; p: Postura; cara?: Cara; rot?: number }> = ({ quien, p, cara = "esfuerzo", rot = 0 }) => {
  const h = hombro(p.hx, p.hy, p.torso), k = quien === "el" ? 1 : 0.94;
  const brazoA = ik2(h.x, h.y, p.manoA[0], p.manoA[1], 52 * k, 50 * k, S, -1), brazoB = ik2(h.x, h.y, p.manoB[0], p.manoB[1], 52 * k, 50 * k, S, -1);
  const sw = p.cuelga ?? 0;
  const piernaA = p.pieA ? ik2(p.hx, p.hy, p.pieA[0], p.pieA[1], 66, 64, S, 1) : [8 + sw, -4 + sw * 0.5] as [number, number];
  const piernaB = p.pieB ? ik2(p.hx, p.hy, p.pieB[0], p.pieB[1], 66, 64, S, 1) : [-6 + sw * 0.8, -10 + sw * 0.3] as [number, number];
  return <Escalador quien={quien === "el" ? "joe" : "simon"} aspecto={quien === "el" ? EL : ELLA} cuerpo={{ ...(quien === "el" ? CUERPO_EL : CUERPO_ELLA), brazos: k }} mira={1} x={p.hx} y={p.hy} s={S} rot={rot} cara={cara} pies="#3A3F4B" bolsa="#E0A526"
    angulos={{ torso: p.torso, cabeza: -24, brazoA, brazoB, piernaA, piernaB }} />;
};

/** Presa de mano (en la cara de la pared, a la altura y). */
export const Presa: React.FC<{ y: number; c?: string; r?: number; dx?: number }> = ({ y, c = COL.amarillo, r = 26, dx = 0 }) => {
  const x = pared(y) + dx;
  return <g><path d={`M${x + 4} ${y - r} q${-r * 1.5} ${r * 0.4} ${-r * 1.2} ${r * 1.6} q${r * 0.8} ${r * 0.3} ${r * 1.2} ${-r * 0.2} Z`} fill={c} stroke={COL.tinta} strokeWidth={4} /></g>;
};
/** Rocódromo de bloque CÁLIDO (distinto de los últimos vídeos, que eran pared azul oscura): pared de contrachapado,
 *  volúmenes, presas de colores con cinta y magnesio, ventanal con luz de tarde, lámparas, otra pared al fondo y colchoneta gris
 *  con ribete naranja. `presas` = alturas de presas de mano usadas (grandes, con magnesio); `pies` = presas de pie. */
const RES = ["#FF6A1F", "#FFC93C", "#3CC9B0", "#8E5BD9", "#EE4B4B", "#2F6FD6", "#F2F2F2"];
export const Sala: React.FC<{ presas?: number[]; pies?: number[]; hundido?: number; r?: number }> = ({ presas = [], pies = [], hundido = 0, r = 26 }) => (
  <g>
    {/* nave: pared del fondo clara, ventanal con luz de tarde, lámparas */}
    <rect x={-300} y={-300} width={1680} height={2500} fill="#EADBC4" />
    <rect x={-300} y={-300} width={1680} height={2500} fill="#C98B4E" opacity={0.08} />
    <rect x={-120} y={60} width={520} height={760} rx={10} fill="#FFE7B8" stroke="#B48A5C" strokeWidth={14} />
    {[200, 330].map((y) => <path key={y} d={`M-120 ${y} H400`} stroke="#B48A5C" strokeWidth={8} />)}
    <path d="M140 60 V820" stroke="#B48A5C" strokeWidth={8} />
    <path d="M-120 820 L400 820 L640 1560 L-300 1560 Z" fill="#FFE2A8" opacity={0.35} />
    {[260, 620].map((x) => <g key={x}><path d={`M${x} -300 V-40`} stroke="#4A4038" strokeWidth={4} /><path d={`M${x - 46} -40 Q${x} -96 ${x + 46} -40 Z`} fill="#2F3A48" /><ellipse cx={x} cy={-36} rx={28} ry={8} fill="#FFF1C9" /></g>)}
    {/* otra pared al fondo (inclinada, gris claro) con presas pequeñas */}
    <path d="M-300 520 L240 380 L240 1560 L-300 1560 Z" fill="#D8D2C8" />
    {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={-260 + random(`fx${i}`) * 480} cy={560 + random(`fy${i}`) * 900} r={9 + random(`fr${i}`) * 7} fill={RES[i % RES.length]} opacity={0.6} />)}
    {/* pared principal: contrachapado con vetas, paneles y rejilla de tuercas */}
    <path d={`M${pared(-300)} -300 L1400 -300 L1400 ${SUELO} L${pared(SUELO)} ${SUELO} Z`} fill="#D9B07A" />
    {Array.from({ length: 22 }).map((_, i) => <path key={i} d={`M${pared(-300 + i * 85) + 30} ${-300 + i * 85} q160 ${random(`v${i}`) * 30 - 15} 600 ${random(`w${i}`) * 20}`} stroke="#C29760" strokeWidth={3} fill="none" opacity={0.7} />)}
    {[-200, 220, 640, 1060, 1480].map((y) => <path key={y} d={`M${pared(y)} ${y} L1400 ${y}`} stroke="#A97E4B" strokeWidth={6} />)}
    {Array.from({ length: 15 }).flatMap((_, i) => [0, 1, 2, 3].map((j) => <circle key={`${i}-${j}`} cx={pared(-120 + i * 110) + 70 + j * 110} cy={-120 + i * 110} r={5} fill="#7C5A33" />))}
    {/* volúmenes y presas de otros bloques, con su cinta */}
    <path d={`M${pared(260) + 220} 260 l150 -60 l40 170 Z`} fill="#3CC9B0" stroke="#0B1624" strokeWidth={5} />
    <path d={`M${pared(1180) + 300} 1180 l130 40 l-40 120 Z`} fill="#8E5BD9" stroke="#0B1624" strokeWidth={5} />
    {Array.from({ length: 18 }).map((_, i) => { const y = -150 + random(`hy${i}`) * 1600, x = pared(y) + 90 + random(`hx${i}`) * 260, c = RES[i % RES.length];
      return <g key={i}><ellipse cx={x} cy={y} rx={16 + random(`hr${i}`) * 10} ry={11 + random(`hs${i}`) * 6} fill={c} stroke="#0B1624" strokeWidth={3} /><path d={`M${x - 14} ${y + 26} h28`} stroke={c} strokeWidth={6} /></g>; })}
    <path d={`M${pared(-300)} -300 L${pared(SUELO)} ${SUELO}`} stroke="#8F6A3E" strokeWidth={12} />
    {pies.map((y, i) => <Presa key={`p${i}`} y={y} r={15} c="#6E6670" />)}
    {presas.map((y, i) => <g key={`m${i}`}><Presa y={y} r={r} c={["#FFC93C", "#FF6A1F", "#3CC9B0"][i % 3]} /><ellipse cx={pared(y) - 6} cy={y - 18} rx={20} ry={9} fill="#fff" opacity={0.55} /></g>)}
    {/* suelo y colchoneta */}
    <rect x={-300} y={SUELO} width={1700} height={700} fill="#6B6F78" />
    <rect x={-60} y={PAD + hundido} width={1100} height={SUELO - PAD - hundido + 10} rx={20} fill="#5B6676" stroke="#FF6A1F" strokeWidth={10} />
    {[200, 480, 760].map((x) => <path key={x} d={`M${x} ${PAD + hundido + 6} V${SUELO + 6}`} stroke="#48525F" strokeWidth={5} />)}
    <ellipse cx={420} cy={PAD + hundido + 6} rx={90} ry={8} fill="#fff" opacity={0.25} />
  </g>
);

/** Texto con contorno (SVG). */
export const Txt: React.FC<{ x: number; y: number; t: string; tam?: number; col?: string; ancla?: "start" | "middle" | "end"; o?: number }> = ({ x, y, t, tam = 58, col = "#fff", ancla = "middle", o = 1 }) => (
  <text x={x} y={y} textAnchor={ancla} opacity={o} fontFamily={fuenteTitulo} fontWeight={800} fontSize={tam} fill={col} stroke="#050B14" strokeWidth={tam * 0.2} paintOrder="stroke">{t}</text>
);
/** Barra de esfuerzo pegada al cuerpo (v 0–1). Roja = brazos que se queman; verde = piernas que trabajan. */
export const Barra: React.FC<{ x: number; y: number; v: number; col: string; t?: string; w?: number; o?: number }> = ({ x, y, v, col, t, w = 170, o = 1 }) => (
  <g opacity={o}>
    <rect x={x - w / 2} y={y} width={w} height={34} rx={17} fill="#0B1624" stroke="#fff" strokeWidth={5} />
    <rect x={x - w / 2 + 6} y={y + 6} width={Math.max(0, (w - 12) * Math.min(1, v))} height={22} rx={11} fill={col} />
    {t && <Txt x={x} y={y - 16} t={t} tam={40} col={col} />}
  </g>
);
/** Diana sobre un punto (pies). */
export const Diana: React.FC<{ x: number; y: number; k: number; col?: string }> = ({ x, y, k, col = COL.verde }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${Math.min(1, k)})`} fill="none" stroke={col} strokeWidth={8}><circle r={70} /><circle r={40} /><circle r={8} fill={col} /></g>
);
/** Línea recta resaltada a lo largo de un brazo (de hombro a mano). */
export const Recta: React.FC<{ a: { x: number; y: number }; b: [number, number]; col: string; k: number }> = ({ a, b, col, k }) => k <= 0 ? null : (
  <path d={`M${a.x} ${a.y} L${a.x + (b[0] - a.x) * Math.min(1, k)} ${a.y + (b[1] - a.y) * Math.min(1, k)}`} stroke={col} strokeWidth={14} strokeDasharray="26 16" strokeLinecap="round" opacity={0.9} />
);
/** Flecha vertical de peso (de la cadera a los pies). */
export const FlechaPeso: React.FC<{ x: number; y0: number; y1: number; k: number; col?: string }> = ({ x, y0, y1, k, col = COL.verde }) => {
  if (k <= 0) return null;
  const y = y0 + (y1 - y0) * Math.min(1, k);
  return <g><path d={`M${x} ${y0} L${x} ${y}`} stroke={col} strokeWidth={18} strokeLinecap="round" /><path d={`M${x - 34} ${y - 30} L${x} ${y + 8} L${x + 34} ${y - 30} Z`} fill={col} /></g>;
};
export const Cruz: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${Math.min(1, k)})`} stroke={COL.rojo} strokeWidth={16} strokeLinecap="round"><path d="M-40 -40 L40 40 M40 -40 L-40 40" /></g>
);
/** Acerca la escena: (cx, cy) del mundo queda en (tx, ty) de pantalla, con escala z. */
export const Z: React.FC<{ z: number; cx: number; cy: number; tx?: number; ty?: number; children: React.ReactNode }> = ({ z, cx, cy, tx = 540, ty = 960, children }) => (
  <g transform={`translate(${tx} ${ty}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
