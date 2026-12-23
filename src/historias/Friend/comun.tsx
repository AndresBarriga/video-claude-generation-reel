// E130 · piezas del vídeo: valle, plano con la escaladora colgada del friend, titulares, flechas y etiquetas.
import React from "react";
import { fuenteTitulo } from "../../tema";
import { Espalda, type Gesto, type Postura, type Pt } from "../Giro/Espalda";
import { Escena, type Cam, type O } from "./Escena";
import { proy, TALLO } from "./escena3d";
export const T = "#141B26", NAR = "#FF6A1F", AMA = "#FFC83D", ML = 403;
export const cl = (v: number) => Math.max(0, Math.min(1, v));
export const tr = (f: number, a: number, b: number) => cl((f - a) / Math.max(1, b - a));
export const sv = (t: number) => { const x = cl(t); return x * x * (3 - 2 * x); };
export const rebote = (t: number) => { const x = cl(t); return x >= 1 ? 1 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };
export const L = (a: number, b: number, t: number) => a + (b - a) * t;
export const camL = (a: Cam, b: Cam, t: number): Cam => ({ pos: a.pos.map((v, i) => L(v, b.pos[i], t)), mira: a.mira.map((v, i) => L(v, b.mira[i], t)), fov: 30 });
export const Valle: React.FC<{ d: number }> = ({ d }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs><linearGradient id="ci" x2="0" y2="1"><stop stopColor="#4F9BD0" /><stop offset="1" stopColor="#D6ECF3" /></linearGradient><linearGradient id="va" x2="0" y2="1"><stop stopColor="#8FB59A" /><stop offset="1" stopColor="#4E8A5C" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#ci)" />
    <g transform={`translate(0 ${d})`}>
      <path d="M0 760 L120 640 L230 720 L380 560 L520 700 L640 610 L760 540 L850 650 L930 590 L1080 700 V1000 H0 Z" fill="#9DB9CC" /><path d="M760 540 L800 600 L770 640 L740 590 Z M380 560 L420 625 L385 650 L350 610 Z M930 590 L965 640 L930 665 L905 625 Z" fill="#F4F8FA" />
      <path d="M0 860 Q200 760 420 830 T800 770 T1080 830 V1100 H0 Z" fill="#7199A0" /><path d="M0 930 Q260 880 540 930 T1080 900 V2600 H0 Z" fill="url(#va)" />
      <path d="M1080 985 Q930 1010 880 1080 T960 1230 T840 1420 T980 1640 T860 1920 L1000 1920 Q1130 1680 960 1430 Q940 1400 1060 1250 Q1080 1120 960 1080 Q940 1040 1080 1020 Z" fill="#8CCBE0" />
      {Array.from({ length: 150 }, (_, i) => { const y = 960 + ((i * 137) % 900), k = 0.35 + (y - 960) / 900, x = (i * 271) % 1080, a = Math.abs(x - 930) < 95; return a ? null : <path key={i} d={`M${x - 11 * k} ${y} L${x} ${y - 36 * k} L${x + 11 * k} ${y} Z`} fill={i % 3 ? "#356E4B" : "#2C5D43"} />; })}
      <path d="M0 930 Q260 880 540 930 T1080 900 V1130 H0 Z" fill="#D6ECF3" opacity={0.35} />
    </g>
  </svg>);
export const Trazo: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <><path d={d} stroke={T} strokeWidth={w + 7} fill="none" strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" /></>;
/* ---- posturas (de espaldas; en px del dibujo, cadera en 0,0) ---- */
const C0 = { x: 0, y: 0 };
export const POS: Record<string, Postura> = {
  agarra: { cadera: C0, incl: 4, manoD: { x: 118, y: -355 }, dirD: -90, manoI: { x: -165, y: -195 }, dirI: -90, pieD: { x: 125, y: 265 }, pieI: { x: -105, y: 305 }, codoD: 1, codoI: -1, mira: -1 },
  unaMano: { cadera: C0, incl: 10, manoD: { x: 235, y: -120 }, dirD: -40, manoI: { x: -165, y: -195 }, dirI: -90, pieD: { x: 125, y: 255 }, pieI: { x: -115, y: 290 }, codoD: 1, codoI: -1, mira: -1 },
  sentada: { cadera: C0, incl: 30, manoD: { x: 205, y: 60 }, dirD: 80, manoI: { x: -95, y: 55 }, dirI: 120, pieD: { x: 95, y: 285 }, pieI: { x: -165, y: 215 }, codoD: 1, codoI: 1, mira: -1 },
  cuelgaMini: { cadera: C0, incl: 0, manoD: { x: 165, y: 10 }, dirD: 75, manoI: { x: -165, y: 5 }, dirI: 105, pieD: { x: 150, y: 205 }, pieI: { x: -135, y: 235 }, codoD: -1, codoI: 1, mira: -1 },
  piensa: { cadera: C0, incl: 24, manoD: { x: 225, y: -290 }, dirD: -110, manoI: { x: -95, y: 55 }, dirI: 120, pieD: { x: 95, y: 285 }, pieI: { x: -165, y: 215 }, codoD: 1, codoI: 1, mira: -1 },
  pie: { cadera: C0, incl: 0, manoD: { x: 95, y: 40 }, dirD: 80, manoI: { x: -95, y: 40 }, dirI: 100, pieD: { x: 62, y: 338 }, pieI: { x: -62, y: 338 }, codoD: -1, codoI: 1, mira: 1 },
  salta: { cadera: C0, incl: 8, manoD: { x: 175, y: -300 }, dirD: -60, manoI: { x: -175, y: -290 }, dirI: -120, pieD: { x: 90, y: 230 }, pieI: { x: -60, y: 260 }, codoD: -1, codoI: 1, mira: 1 },
  equilibrio: { cadera: C0, incl: 0, manoD: { x: 215, y: -160 }, dirD: -10, manoI: { x: -215, y: -160 }, dirI: 190, pieD: { x: 62, y: 338 }, pieI: { x: -62, y: 338 }, codoD: -1, codoI: 1, mira: 1 },
};
const pt = (a: Pt, b: Pt, t: number) => ({ x: L(a.x, b.x, t), y: L(a.y, b.y, t) });
/** Mezcla de posturas (el codo pasa por el centro, sin saltos). */
export const mez = (a: Postura, b: Postura, t: number): Postura => t <= 0 ? a : t >= 1 ? b : ({ ...(t < 0.5 ? a : b), incl: L(a.incl, b.incl, t), manoD: pt(a.manoD, b.manoD, t), manoI: pt(a.manoI, b.manoI, t), pieD: pt(a.pieD, b.pieD, t), pieI: pt(a.pieI, b.pieI, t), dirD: L(a.dirD ?? -90, b.dirD ?? -90, t), dirI: L(a.dirI ?? -90, b.dirI ?? -90, t), codoD: L(a.codoD ?? 1, b.codoD ?? 1, t) as any, codoI: L(a.codoI ?? -1, b.codoI ?? -1, t) as any });
/** La escaladora con arnés. */
export const Ella: React.FC<{ x: number; y: number; s: number; p: Postura; g: Gesto; sombra?: boolean }> = ({ x, y, s, p, g, sombra = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Espalda p={p} gesto={g} sombra={sombra} /><g transform={`rotate(${p.incl})`} stroke="#C2338A" strokeLinecap="round" fill="none"><path d="M-60 -46 H-34 M34 -46 H60" strokeWidth={26} /><path d="M-44 -38 Q-40 4 -62 40 M44 -38 Q40 4 62 40" strokeWidth={11} /></g></g>);
/** Plano general: pared, friend y ella. (x, y) = cadera en dm; `comba` = cinta floja (0 = tensa). */
export const Plano: React.FC<{ cam: Cam; x: number; y: number; p: Postura; g: Gesto; comba: number; fondo?: number; friend?: O["friend"]; children?: React.ReactNode }> = ({ cam, x, y, p, g, comba, fondo = 0, friend = {}, children }) => {
  const q = proy([x, y, 1.6], cam), s = (q.m * 10) / ML, l = proy(TALLO(1), cam), k = l.m, pie = proy([-0.6, -60, 1.2], cam);
  return (<><Valle d={fondo} /><Escena o={{ cam, lejos: true, friend }} />
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Trazo w={k * 0.17} c="#2F7DE0" d={`M${l.x} ${l.y + k * 0.15} Q${(l.x + q.x) / 2 - comba * k * 0.6} ${(l.y + q.y) / 2 + comba * k * 1.5} ${q.x} ${q.y - 20 * s}`} />
      <Trazo w={k * 0.12} c={NAR} d={`M${q.x} ${q.y} C${q.x - k * 1.5} ${q.y + k * 7} ${pie.x + k} ${q.y + k * 10} ${pie.x} ${pie.y}`} />
      {children}<Ella x={q.x} y={q.y} s={s} p={p} g={g} />
    </svg></>);
};
export const Diana: React.FC<{ cam: Cam; k?: number; f?: number; r?: number }> = ({ cam, k = 1, f = 0, r = 1.75 }) => { const p = proy([0, -0.75, -0.2], cam), R = p.m * r * (1 + 0.05 * Math.sin(f / 4)) * (1.5 - 0.5 * k); return k <= 0 ? null : <g fill="none" opacity={k}><circle cx={p.x} cy={p.y} r={R} stroke={T} strokeWidth={20} /><circle cx={p.x} cy={p.y} r={R} stroke={AMA} strokeWidth={10} /></g>; };
/** Titular grande (hace de subtítulo en el gancho y el cierre). */
export const Titular: React.FC<{ l: string[]; k?: number; col?: string; tam?: number }> = ({ l, k = 1, col = AMA, tam = 118 }) => (
  <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill", transform: `scale(${0.86 + 0.14 * rebote(k)})`, opacity: Math.max(0.55, cl(k * 3)) }}>{l.map((x, i) => <div key={i} style={{ color: i === l.length - 1 ? col : "#fff" }}>{x}</div>)}</div>);
/** Flecha gorda con tinta: de (x, y) en dirección `a` (grados), largo × k. */
export const Flecha: React.FC<{ x: number; y: number; a: number; largo: number; k: number; c?: string; w?: number }> = ({ x, y, a, largo, k, c = AMA, w: W = 60 }) => { const l = largo * k, w = W * Math.min(1, l / (W * 2.4)), h = w * 1.35; return k <= 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${a})`} strokeLinejoin="round"><path d={`M0 ${-w / 2} H${l - h} V${-w * 1.05} L${l} 0 L${l - h} ${w * 1.05} V${w / 2} H0 Z`} fill={c} stroke={T} strokeWidth={12} /><path d={`M6 ${-w / 4} H${Math.max(7, l - h - 4)}`} stroke="#fff" strokeWidth={w * 0.16} opacity={0.6} strokeLinecap="round" /></g>; };
export const Placa: React.FC<{ x: number; y: number; t: string; k: number; tam?: number; c?: string; tinta?: string; w?: number }> = ({ x, y, t, k, tam = 84, c = T, tinta = "#fff", w }) => { const W = w ?? t.length * tam * 0.56 + 54, e = rebote(k); return k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${e})`} opacity={cl(k * 3)}><rect x={-W / 2} y={-tam * 0.72} width={W} height={tam * 1.44} rx={tam * 0.36} fill={c} stroke={c === T ? "#fff" : T} strokeWidth={8} /><text y={tam * 0.35} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={tam} fill={tinta}>{t}</text></g>; };
/** Polvo de roca que salta de un punto. t en fotogramas. */
export const Mota: React.FC<{ x: number; y: number; d: number; t: number; n?: number; s?: number }> = ({ x, y, d, t, n = 12, s = 1 }) => t < 0 || t > 26 ? null : <g>{Array.from({ length: n }, (_, i) => { const v = 5 + ((i * 37) % 9), a = (((i * 53) % 100) / 100 - 0.5) * 1.9, k = t / 26; return <circle key={i} cx={x + d * Math.cos(a) * v * t * 0.9 * s} cy={y + (Math.sin(a) * v * t * 0.9 + 0.22 * t * t) * s} r={(5 + (i % 4) * 4) * (1 - k * 0.7) * s} fill={i % 3 ? "#D9CDBE" : "#8E8379"} stroke={T} strokeWidth={3} opacity={1 - k * k} />; })}</g>;
