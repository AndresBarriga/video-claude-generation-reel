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
export const VIA: Via = crearVia({ perfil, suelo: SUELO, metros: [2.7, 4.1, 5.5, 6.9, 8.4] });
const yA = SUELO - 10 * 170;
/** Reunión (por donde pasa la cuerda arriba). */
export const ANCLA: Pt = { x: perfil(yA) - 6, y: yA + 20 };
export const ASE_X = 900;
/** Bloque de piedra al pie de la pared, bajo la primera chapa (donde se pisa al acabar de bajar). */
export const PIEDRA = SUELO - 240;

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
/** La cueva: caliza naranja y gris (manchas, chorreras negras, agujeros con labio, fisuras), sombra bajo el techo, tufas pegadas a la pared,
 *  estalactitas, presas de la vía con magnesio; suelo de piedra que sube en un escalón al pie de la pared. */
export const Kalymnos: React.FC<{ cintas?: number }> = ({ cintas = 5 }) => {
  const ys = Array.from({ length: 70 }, (_, i) => SUELO - i * 40);
  const borde = ys.map((y) => `${perfil(y).toFixed(1)} ${y}`).join(" L");
  const pared = `M${borde} L-3000 ${ys[ys.length - 1]} L-3000 -1400 L3000 -1400 L3000 ${SUELO} Z`;
  const enCara = (i: number, dentro = 1) => { const y = SUELO - 120 - hs(i) * 2500; return { x: perfil(y) + 20 + hs(i + 7) * 380 * dentro, y }; };
  return (
    <g>
      <defs>
        <linearGradient id="tr-roca" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor={roca} /><stop offset="0.55" stopColor="#C77A41" /><stop offset="1" stopColor="#8A5A3A" /></linearGradient>
        <linearGradient id="tr-sombra" x1="1" y1="1" x2="0.2" y2="0"><stop offset="0.35" stopColor="#2A140A" stopOpacity={0} /><stop offset="1" stopColor="#2A140A" stopOpacity={0.55} /></linearGradient>
        <clipPath id="tr-clip"><path d={pared} /></clipPath>
      </defs>
      <path d={pared} fill="url(#tr-roca)" />
      <g clipPath="url(#tr-clip)">
        {Array.from({ length: 22 }, (_, i) => { const c = enCara(i + 40); return <ellipse key={`m${i}`} cx={c.x} cy={c.y} rx={90 + hs(i) * 160} ry={50 + hs(i + 1) * 90} transform={`rotate(${-30 + hs(i + 2) * 60} ${c.x} ${c.y})`} fill={i % 3 ? gris : "#B9662F"} opacity={0.3} />; })}
        {Array.from({ length: 30 }, (_, i) => { const y0 = SUELO - 150 - hs(i) * 2700, x0 = perfil(y0) + 25 + hs(i + 3) * 300; return <path key={`c${i}`} d={`M${x0} ${y0} q${-15 + hs(i + 5) * 30} ${250 + hs(i + 7) * 450} ${-8} ${600 + hs(i) * 600}`} stroke={i % 3 === 0 ? "#3E3631" : i % 3 === 1 ? gris : "#6C5A4C"} strokeWidth={14 + hs(i + 9) * 34} opacity={0.3 + 0.3 * hs(i + 11)} fill="none" strokeLinecap="round" />; })}
        {Array.from({ length: 12 }, (_, i) => { const c = enCara(i + 90, 0.8); let d = `M${c.x} ${c.y}`; for (let k = 1; k < 6; k++) d += ` l${-12 + hs(i * 7 + k) * 24} ${30 + hs(i + k) * 40}`; return <path key={`f${i}`} d={d} stroke="#3B2417" strokeWidth={4} fill="none" opacity={0.7} />; })}
        {Array.from({ length: 70 }, (_, i) => { const c = enCara(i + 200, 0.9), rx = 8 + hs(i) * 16, ry = 5 + hs(i + 1) * 9; return <g key={`a${i}`}><ellipse cx={c.x} cy={c.y} rx={rx} ry={ry} fill="#4A2A18" /><path d={`M${c.x - rx} ${c.y - 1} Q${c.x} ${c.y - ry * 1.6} ${c.x + rx} ${c.y - 1}`} stroke="#F2B27C" strokeWidth={3} fill="none" opacity={0.8} /></g>; })}
        <rect x={-3000} y={-1400} width={6000} height={SUELO + 1400} fill="url(#tr-sombra)" />
        <path d={`M${borde}`} stroke={rocaS} strokeWidth={60} fill="none" opacity={0.6} />
      </g>
      {[[230, 34, 300], [520, 40, 340], [820, 30, 260]].map(([h, w, l], i) => { const pts = Array.from({ length: 9 }, (_, k) => { const y = SUELO - h - (k / 8) * l, b = Math.sin((k / 8) * Math.PI) * w; return `${(perfil(y) - b * 0.8).toFixed(1)} ${y.toFixed(1)}`; }); const d = `M${pts.join(" L")}`; return <g key={`t${i}`}>
        <path d={d} stroke={PC.tinta} strokeWidth={w + 12} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={i % 2 ? "#B5AEA4" : "#E3A266"} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} stroke="#fff" strokeWidth={w * 0.16} fill="none" opacity={0.3} transform={`translate(${-w * 0.2} 0)`} strokeLinecap="round" />
      </g>; })}
      {Array.from({ length: 16 }, (_, i) => { const h = 260 + i * 150, y = SUELO - h, x = perfil(y); const largo = h < 900 ? 0 : 60 + hs(i) * 150, w = 18 + hs(i + 2) * 22; return largo > 0 && <g key={i}>
        <path d={`M${x - w} ${y - 6} Q${x - w * 0.3} ${y + largo * 0.6} ${x - 4} ${y + largo} Q${x + w * 0.2} ${y + largo * 0.5} ${x + w * 0.6} ${y - 8} Z`} fill={i % 2 ? gris : "#C98048"} stroke={PC.tinta} strokeWidth={5} />
        <path d={`M${x - w * 0.4} ${y + 10} q${w * 0.1} ${largo * 0.4} ${w * 0.25} ${largo * 0.7}`} stroke={i % 2 ? grisS : rocaS} strokeWidth={6} fill="none" />
        {[0.3, 0.55, 0.75].map((q, k) => <path key={k} d={`M${x - w * (1 - q) * 0.9} ${y + largo * q * 0.9} q${w * 0.3} 6 ${w * 0.6 * (1 - q)} 0`} stroke={PC.tinta} strokeWidth={3} fill="none" opacity={0.5} />)}
      </g>; })}
      {VIA.chapas.flatMap((y, i) => [y + 70, y - 60].map((yy, k) => { const x = perfil(yy); return <g key={`p${i}${k}`}><ellipse cx={x - 8} cy={yy} rx={16} ry={10} fill="#8F8A84" stroke={PC.tinta} strokeWidth={4} /><ellipse cx={x - 11} cy={yy - 3} rx={9} ry={5} fill="#fff" opacity={0.65} /></g>; }))}
      <path d={`M-3000 ${SUELO} H3000 V7000 H-3000 Z`} fill="#8C7B67" />
      <path d={`M-3000 ${SUELO} H3000`} stroke="#5F5142" strokeWidth={10} />
      <path d={`M955 ${SUELO + 4} Q945 ${PIEDRA + 70} 1005 ${PIEDRA} Q1075 ${PIEDRA - 12} 1135 ${PIEDRA + 45} Q1195 ${PIEDRA + 140} 1235 ${SUELO + 4} Z`} fill="#A08C74" stroke={PC.tinta} strokeWidth={6} />
      <path d={`M985 ${PIEDRA + 60} Q1040 ${PIEDRA + 40} 1090 ${PIEDRA + 75} M1000 ${PIEDRA + 150} Q1060 ${PIEDRA + 130} 1150 ${PIEDRA + 170}`} fill="none" stroke="rgba(40,30,20,.35)" strokeWidth={5} strokeLinecap="round" />
      <path d={`M1015 ${PIEDRA + 8} Q1070 ${PIEDRA - 2} 1120 ${PIEDRA + 40}`} fill="none" stroke="rgba(255,255,255,.25)" strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={-1200 + i * 150 + hs(i) * 60} cy={SUELO + 30 + hs(i + 1) * 60} rx={40 + hs(i + 2) * 50} ry={14 + hs(i + 3) * 12} fill={i % 3 ? "#A89782" : "#6F8A4E"} />)}
      {VIA.chapas.slice(0, cintas).map((y, i) => <g key={i}><circle cx={perfil(y) + 4} cy={y} r={11} fill="#B8C0C8" stroke={PC.tinta} strokeWidth={4} /></g>)}
    </g>
  );
};

/** Exprés entre dos puntos (a = cinta cosida o anillo, b = mosquetón de la cuerda). */
export const CintaEntre: React.FC<{ a: Pt; b: Pt; color?: string; s?: number }> = ({ a, b, color = "#2F9E6A", s = 1 }) => {
  const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90, L = Math.hypot(b.x - a.x, b.y - a.y), h = Math.max(18 * s, Math.min(40 * s, (L + 4 * s) / 2));
  // mosquetón en D: lomo a la izquierda, gatillo a la derecha (hueco en el lado del gatillo)
  const mosq = (cy: number, alto: number, flip: number, gatilloAlambre: boolean) => {
    const w = 15 * s * (h / (40 * s)) ** 0.5 * (alto / 40), y0 = cy - h / 2, y1 = cy + h / 2;
    const D = `M${-w * 0.7} ${y0 + 6 * s} Q${-w} ${cy} ${-w * 0.7} ${y1 - 6 * s} Q${-w * 0.2} ${y1 + 5 * s} ${w * 0.55} ${y1 - 3 * s} Q${w} ${cy} ${w * 0.55} ${y0 + 3 * s} Q${-w * 0.2} ${y0 - 5 * s} ${-w * 0.7} ${y0 + 6 * s} Z`;
    return (
      <g transform={`scale(1 ${flip})`}>
        <path d={D} fill="none" stroke={PC.tinta} strokeWidth={9 * s} strokeLinejoin="round" />
        <path d={D} fill="none" stroke="#D3DAE1" strokeWidth={4.5 * s} strokeLinejoin="round" />
        <path d={`M${-w * 0.78} ${y0 + 9 * s} Q${-w * 1.02} ${cy} ${-w * 0.78} ${y1 - 9 * s}`} fill="none" stroke="#8C98A4" strokeWidth={2 * s} />
        {/* gatillo */}
        <path d={`M${w * 0.62} ${y0 + 6 * s} L${w * 0.82} ${y1 - 8 * s}`} stroke={PC.tinta} strokeWidth={gatilloAlambre ? 6 * s : 9 * s} strokeLinecap="round" />
        <path d={`M${w * 0.62} ${y0 + 6 * s} L${w * 0.82} ${y1 - 8 * s}`} stroke={gatilloAlambre ? "#E9EEF2" : "#B8C2CC"} strokeWidth={gatilloAlambre ? 2.5 * s : 4.5 * s} strokeLinecap="round" />
        <circle cx={w * 0.6} cy={y0 + 5 * s} r={2.6 * s} fill={PC.tinta} />
      </g>
    );
  };
  const mA = h / 2 - 7 * s, mB = L - h / 2 + 7 * s; // el de abajo pasa por el anillo del arnés (a en su fondo), la cuerda (b) apoya en el fondo del de arriba
  const c0 = mA + h * 0.32, c1 = Math.max(c0 + 6 * s, mB - h * 0.32); // cinta cosida
  return (
    <g transform={`translate(${a.x} ${a.y}) rotate(${ang})`}>
      {mosq(mA, 40, 1, false)}
      <rect x={-8 * s} y={c0 - 4 * s} width={16 * s} height={c1 - c0 + 8 * s} rx={7 * s} fill={PC.tinta} />
      <rect x={-5 * s} y={c0 - 1 * s} width={10 * s} height={c1 - c0 + 2 * s} rx={5 * s} fill={color} />
      <rect x={-2 * s} y={c0 + 2 * s} width={3 * s} height={c1 - c0 - 4 * s} rx={1.5 * s} fill="rgba(255,255,255,.35)" />
      {[0.32, 0.5, 0.68].map((t) => <path key={t} d={`M${-4 * s} ${c0 + (c1 - c0) * t} L${4 * s} ${c0 + (c1 - c0) * t}`} stroke="rgba(0,0,0,.45)" strokeWidth={1.6 * s} strokeDasharray={`${1.5 * s} ${1.2 * s}`} />)}
      <rect x={-7 * s} y={c1 - 9 * s} width={14 * s} height={10 * s} rx={3 * s} fill="#1B2430" />
      {mosq(mB, 44, 1, true)}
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
