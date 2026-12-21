// E119 «Esta cinta» (limpiar un desplome bajando con tram). Escenario nuevo: cueva de caliza tipo Kalymnos (naranja y gris, chorreras,
// tufas y estalactitas colgando del techo), mar y la isla de enfrente al fondo. Geometría siempre desde crearVia.
import React from "react";
import { fuenteTitulo } from "../../tema";
import { crearVia, nudo, type Via } from "../../piezas/kit";
import { PC } from "../../piezas/kit/base";

type Pt = { x: number; y: number; sag?: number; sx?: number };
export type { Pt };
export const SUELO = 2650;
/** Desplome que se curva hacia un techo: abajo ~25°, arriba casi horizontal. h = altura en px desde el suelo. */
export const perfil = (y: number) => { const h = SUELO - y; return 1200 - 0.1 * h - 0.0007 * h * h + 9 * Math.sin(y / 83) + 5 * Math.sin(y / 29); };
export const VIA: Via = crearVia({ perfil, suelo: SUELO, metros: [2.0, 3.6, 5.2, 6.8, 8.4] });
const yA = SUELO - 10 * 170;
/** Reunión (por donde pasa la cuerda arriba). */
export const ANCLA: Pt = { x: perfil(yA) - 6, y: yA + 20 };
export const ASE_X = 980;

export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const tramo = (f: number, a: number, b: number) => cl01((f - a) / Math.max(1, b - a));
export const sv = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
export const lerp = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
export const rotar = (v: { x: number; y: number }, grados: number) => { const r = (grados * Math.PI) / 180; return { x: v.x * Math.cos(r) - v.y * Math.sin(r), y: v.x * Math.sin(r) + v.y * Math.cos(r) }; };
/** Anillo del arnés (donde va la exprés del tram) para cadera p y cuerpo girado rot. */
export const anillo = (p: Pt, rot: number) => { const n = nudo({ x: 0, y: 0 }), v = rotar({ x: n.x - 4, y: n.y + 8 }, rot); return { x: p.x + v.x, y: p.y + v.y }; };
/** Pasa un objetivo de mundo al sistema local del cuerpo (para conMano con el cuerpo girado). */
export const local = (p: Pt, rot: number, t: Pt) => rotar({ x: t.x - p.x, y: t.y - p.y }, -rot);
/** Mundo → pantalla con la cámara de Plano. */
export const aPantalla = (w: Pt, cx: number, cy: number, z: number) => ({ x: 540 + (w.x - cx) * z, y: 960 + (w.y - cy) * z });

const roca = "#D98B4E", rocaS = "#B86A35", gris = "#A39C93", grisS = "#7E776F";
/** Fondo: cielo de tarde, mar y la isla de enfrente (no se mueve con la cámara salvo un poco). */
export const FondoMar: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const hz = 1180 - (cy - 1900) * 0.12 * z;
  return (
    <g>
      <defs>
        <linearGradient id="tr-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5C8FC2" /><stop offset="0.7" stopColor="#B9D2E3" /><stop offset="1" stopColor="#F2D7B8" /></linearGradient>
        <linearGradient id="tr-mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2F79A6" /><stop offset="1" stopColor="#1C4F78" /></linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#tr-cielo)" />
      <path d={`M-40 ${hz} L120 ${hz - 70} L260 ${hz - 150} L360 ${hz - 120} L470 ${hz - 40} L620 ${hz} Z`} fill="#8E8AA0" opacity={0.8} />
      <rect y={hz} width={1080} height={1920 - hz} fill="url(#tr-mar)" />
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${(i * 190 + (cx * 0.05) % 190) % 1180 - 60} ${hz + 40 + i * 36} h70`} stroke="#9FD0EA" strokeWidth={4} opacity={0.5} />)}
    </g>
  );
};

const hs = (n: number) => Math.abs(Math.sin(n * 127.1) * 43758.5) % 1;
/** La cueva: roca a la derecha y arriba del perfil, con chorreras, tufas y estalactitas; suelo de piedra con matas. */
export const Kalymnos: React.FC<{ cintas?: number }> = ({ cintas = 5 }) => {
  const ys = Array.from({ length: 70 }, (_, i) => SUELO - i * 40);
  const borde = ys.map((y) => `${perfil(y).toFixed(1)} ${y}`).join(" L");
  const pared = `M${borde} L-3000 ${ys[ys.length - 1]} L-3000 -1400 L3000 -1400 L3000 ${SUELO} Z`;
  return (
    <g>
      <defs>
        <linearGradient id="tr-roca" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor={roca} /><stop offset="0.55" stopColor="#C77A41" /><stop offset="1" stopColor="#8A5A3A" /></linearGradient>
        <clipPath id="tr-clip"><path d={pared} /></clipPath>
      </defs>
      <path d={pared} fill="url(#tr-roca)" />
      <g clipPath="url(#tr-clip)">
        {Array.from({ length: 26 }, (_, i) => { const y0 = SUELO - 200 - hs(i) * 2600, x0 = perfil(y0) + 30 + hs(i + 3) * 260; return <path key={i} d={`M${x0} ${y0} q${-20 + hs(i + 5) * 40} ${300 + hs(i + 7) * 500} ${-10} ${700 + hs(i) * 500}`} stroke={i % 3 ? gris : "#5E5550"} strokeWidth={22 + hs(i + 9) * 40} opacity={0.35 + 0.25 * hs(i + 11)} fill="none" strokeLinecap="round" />; })}
        <path d={`M${borde}`} stroke={rocaS} strokeWidth={60} fill="none" opacity={0.6} />
      </g>
      {Array.from({ length: 16 }, (_, i) => { const h = 260 + i * 150, y = SUELO - h, x = perfil(y); const largo = h < 900 ? 0 : 90 + hs(i) * 240, w = 26 + hs(i + 2) * 30; return largo > 0 && <g key={i}>
        <path d={`M${x - w} ${y - 6} Q${x - w * 0.3} ${y + largo * 0.6} ${x - 4} ${y + largo} Q${x + w * 0.2} ${y + largo * 0.5} ${x + w * 0.6} ${y - 8} Z`} fill={i % 2 ? gris : "#C98048"} stroke={PC.tinta} strokeWidth={5} />
        <path d={`M${x - w * 0.4} ${y + 10} q${w * 0.1} ${largo * 0.4} ${w * 0.25} ${largo * 0.7}`} stroke={i % 2 ? grisS : rocaS} strokeWidth={6} fill="none" />
      </g>; })}
      {[[260, 34, 220], [470, 28, 170], [700, 38, 250]].map(([h, w, l], i) => { const y = SUELO - h, x = perfil(y); return <g key={i}>
        <path d={`M${x + 6} ${y - l * 0.6} Q${x - w * 0.7} ${y} ${x - 2} ${y + l * 0.5}`} stroke={PC.tinta} strokeWidth={w + 10} fill="none" strokeLinecap="round" />
        <path d={`M${x + 6} ${y - l * 0.6} Q${x - w * 0.7} ${y} ${x - 2} ${y + l * 0.5}`} stroke={i % 2 ? "#B5AEA4" : "#E09A5C"} strokeWidth={w} fill="none" strokeLinecap="round" />
      </g>; })}
      <path d={`M-3000 ${SUELO} H3000 V7000 H-3000 Z`} fill="#8C7B67" />
      <path d={`M-1600 ${SUELO} H2400`} stroke="#5F5142" strokeWidth={10} />
      {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={-1200 + i * 260 + hs(i) * 90} cy={SUELO + 30 + hs(i + 1) * 60} rx={50 + hs(i + 2) * 60} ry={18 + hs(i + 3) * 14} fill={i % 3 ? "#A89782" : "#6F8A4E"} />)}
      {VIA.chapas.slice(0, cintas).map((y, i) => <g key={i}><circle cx={perfil(y) + 4} cy={y} r={11} fill="#B8C0C8" stroke={PC.tinta} strokeWidth={4} /></g>)}
    </g>
  );
};

/** Exprés entre dos puntos (a = cinta cosida o anillo, b = mosquetón de la cuerda). */
export const CintaEntre: React.FC<{ a: Pt; b: Pt; color?: string; s?: number }> = ({ a, b, color = "#2F9E6A", s = 1 }) => {
  const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90, L = Math.hypot(b.x - a.x, b.y - a.y);
  return (
    <g transform={`translate(${a.x} ${a.y}) rotate(${ang})`}>
      <ellipse cx={0} cy={8 * s} rx={8 * s} ry={13 * s} fill="none" stroke={PC.tinta} strokeWidth={8 * s} /><ellipse cx={0} cy={8 * s} rx={8 * s} ry={13 * s} fill="none" stroke="#C9D1D8" strokeWidth={4 * s} />
      <path d={`M0 ${18 * s} L0 ${L - 18 * s}`} stroke={PC.tinta} strokeWidth={15 * s} strokeLinecap="round" /><path d={`M0 ${18 * s} L0 ${L - 18 * s}`} stroke={color} strokeWidth={9 * s} strokeLinecap="round" />
      <ellipse cx={0} cy={L - 6 * s} rx={9 * s} ry={14 * s} fill="none" stroke={PC.tinta} strokeWidth={8 * s} /><ellipse cx={0} cy={L - 6 * s} rx={9 * s} ry={14 * s} fill="none" stroke="#C9D1D8" strokeWidth={4 * s} />
    </g>
  );
};

/** Rótulo en píldora con flecha opcional hacia un punto de pantalla. */
export const Rotulo: React.FC<{ texto: string; x: number; y: number; k?: number; color?: string; tam?: number; fondo?: string; flecha?: { x: number; y: number } }> = ({ texto, x, y, k = 1, color = "#fff", tam = 50, fondo = "rgba(5,11,20,.88)", flecha }) => k <= 0 ? null : (
  <>
    {flecha && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: cl01(k * 2) }}><defs><marker id={`tr-f${Math.round(x)}${Math.round(y)}`} viewBox="0 0 10 10" refX={6} refY={5} markerWidth={5} markerHeight={5} orient="auto"><path d="M0 0 L10 5 L0 10 z" fill={color} /></marker></defs><path d={`M${x} ${y + tam * 0.6} L${flecha.x} ${flecha.y}`} stroke="#050B14" strokeWidth={14} /><path d={`M${x} ${y + tam * 0.6} L${flecha.x} ${flecha.y}`} stroke={color} strokeWidth={7} markerEnd={`url(#tr-f${Math.round(x)}${Math.round(y)})`} /></svg>}
    <div style={{ position: "absolute", left: x - 540, top: y - tam * 0.1, width: 1080, display: "flex", justifyContent: "center", opacity: cl01(k * 2.5), transform: `scale(${0.85 + 0.15 * cl01(k * 1.5)})` }}>
      <div style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, color, background: fondo, borderRadius: 22, padding: "8px 26px", whiteSpace: "nowrap" }}>{texto}</div>
    </div>
  </>
);
