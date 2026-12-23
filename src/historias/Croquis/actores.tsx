// Lo que va encima de la pared 3D, colocado con `proy`: escaladora (con sus agarres), quien asegura, cuerda, chapas y árboles.
import React from "react";
import { fuenteTitulo } from "../../tema";
import { Escalador } from "../../piezas/Escalador";
import { REPARTO, ikBrazo } from "../../piezas/kit";
import { Espalda, type Gesto, type Postura } from "../Giro/Espalda";
import type { Cam, Ola } from "./Pared";
import { ARBOL, CHAPAS, D, proy, sube, via } from "./malla";
export const T = "#141B26", AMBAR = "#FFC83D", ROJO = "#FF5A3C", VERDE = "#3FD07F", ML = 403;
export type V = { cam: Cam; o: Ola };
type XY = { x: number; y: number };
const mez = (a: XY, b: XY, t: number): XY => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }), suave = (t: number) => t * t * (3 - 2 * t);
/** Atascada: la mano derecha busca más arriba (`busca` 0–1), no llega a nada y vuelve; el pie izquierdo resbala (`resbala` 0–1). */
export const atascada = (busca: number, resbala = 0): Postura => ({ cadera: { x: 8 * busca, y: -34 * busca + 14 * resbala }, incl: -5 + 8 * busca, manoD: mez({ x: 118, y: -338 }, { x: 150, y: -462 }, busca), manoI: { x: -118, y: -318 }, pieD: { x: 118, y: 232 }, pieI: { x: -112 - 12 * resbala, y: 262 + 62 * resbala }, codoD: 1, codoI: -1, mira: 1 });
const AGARRES: [number, number, number, number][] = [[118, -322, 74, 0], [-118, -302, 82, 1], [118, 252, 66, 2], [-112, 282, 60, 0]];
/** Repisa de roca donde se agarra o pisa: volumen, canto claro, sombra debajo y magnesio en las de mano. */
const Agarre: React.FC<{ x: number; y: number; w: number; v: number; mano?: boolean }> = ({ x, y, w, v, mano }) => <g transform={`translate(${x} ${y}) scale(${v % 2 ? -1 : 1} 1)`} strokeLinejoin="round"><path d={`M${-w * .8} 22 Q0 74 ${w * 1.25} 56 L${w} 12 Z`} fill="#2A2434" opacity={.4} /><path d={`M${-w} -2 L${-w * .62} -17 L${w * .35} -20 L${w} -5 L${w * .7} 20 L${w * .05} 35 L${-w * .7} 21 Z`} fill="#A9785A" stroke={T} strokeWidth={6} /><path d={`M${-w} -2 L${-w * .62} -17 L${w * .35} -20 L${w} -5 L${w * .3} 3 L${-w * .45} 4 Z`} fill="#EBC394" />{mano && <path d={`M${-w * .5} -9 Q0 -18 ${w * .5} -9`} stroke="#FFFDF6" strokeWidth={11} strokeLinecap="round" fill="none" opacity={.8} />}</g>;
/** Subiendo: cada mano y cada pie salta a su siguiente agarre (h = altura de la cadera en metros del dibujo). */
export const subiendo = (h: number): Postura => {
  const paso = (fase: number, base: number, ancho: number) => { const s = (h - fase) / .96, i = Math.floor(s), t = suave(Math.min(1, (s - i) / .34)); return { x: ancho + 14 * Math.sin(t * Math.PI) * Math.sign(ancho), y: -((i + t) * .96 + fase + base - h) * ML }; };
  return { cadera: { x: 12 * Math.sin((h / .96) * Math.PI * 2), y: 0 }, incl: 5 * Math.sin((h / .96) * Math.PI * 2), manoD: paso(0, .62, 105), manoI: paso(.48, .62, -105), pieD: paso(.24, -.9, 105), pieI: paso(.72, -.9, -105), codoD: 1, codoI: -1, mira: 1 };
};
export const DE_PIE: Postura = { cadera: { x: 0, y: 0 }, incl: 0, manoD: { x: 118, y: -418 }, manoI: { x: -92, y: 40 }, dirI: 100, pieD: { x: 62, y: 338 }, pieI: { x: -62, y: 338 }, codoD: 1, codoI: 1, mira: 1 };
/** Tamaño exagerado de las personas según la distancia, para que se lean de lejos. */
const KP = (m: number) => Math.min(2, Math.max(1.22, 1.22 + (150 - m) / 95));
/** Escaladora con la cadera a `y` metros en la vía `v`. */
export const lugar = (v: number, y: number, c: V, dx = 0) => { const q = proy(via(v, y) + dx, y, .32, c.cam, c.o), s = (q.m / ML) * KP(q.m); return { x: q.x, y: q.y, s }; };
export const Ella: React.FC<{ v: number; y: number; c: V; p: Postura; g: Gesto; agarres?: boolean; suelo?: boolean; op?: number; tiembla?: number }> = ({ v, y, c, p, g, agarres, suelo, op = 1, tiembla = 0 }) => {
  if (op <= 0) return null; const q = lugar(v, suelo ? -.5 : y, c); return <g opacity={op} transform={`translate(${q.x + tiembla} ${q.y - (suelo ? 338 * q.s : 0)}) scale(${q.s})`}>{agarres && AGARRES.map(([x, yy, w, k], i) => <Agarre key={i} x={x} y={yy} w={w} v={k} mano={i < 2} />)}<Espalda p={p} gesto={g} /></g>;
};
/** Quien asegura, a la izquierda del pie de vía: aparato en el arnés, una mano guía y la de freno siempre en la cuerda. */
export const AS = -1.35;
const asegura = (v: number, c: V) => { const q = proy(via(v, 0) + AS, -.75, .5, c.cam, c.o), s = (q.m / 182) * KP(q.m); return { x: q.x, y: q.y, s, ap: { x: q.x + 24 * s, y: q.y - 158 * s } }; };
export const El: React.FC<{ v: number; c: V; op?: number }> = ({ v, c, op = 1 }) => {
  if (op <= 0) return null; const a = asegura(v, c), hip = { x: 0, y: -141 }, ap = { x: 24, y: -158 }, fr = { x: 40, y: -122 }, gu = { x: 52, y: -214 }, b1 = ikBrazo(-6, fr.x - hip.x, fr.y - hip.y, 1), b2 = ikBrazo(-6, gu.x - hip.x, gu.y - hip.y, -1);
  const cu = (d: string) => <><path d={d} stroke={T} strokeWidth={11} fill="none" strokeLinecap="round" /><path d={d} stroke="#35B6A2" strokeWidth={6} fill="none" strokeLinecap="round" /></>;
  return <g opacity={op} transform={`translate(${a.x} ${a.y}) scale(${a.s})`}><ellipse cx={78} cy={2} rx={46} ry={11} fill={T} opacity={.35} />{[0, 1, 2, 3].map((i) => <g key={i}><ellipse cx={78 + (i % 2) * 5} cy={-3 - i * 5} rx={38 - i * 3} ry={10} fill="none" stroke={T} strokeWidth={10} /><ellipse cx={78 + (i % 2) * 5} cy={-3 - i * 5} rx={38 - i * 3} ry={10} fill="none" stroke="#35B6A2" strokeWidth={6} /></g>)}
    <Escalador x={0} y={hip.y} quien="simon" angulos={{ torso: -6, cabeza: -42, brazoA: b1, brazoB: b2, piernaA: [12, -4], piernaB: [-10, -14] }} aspecto={REPARTO.el} mira={1} sombra={2} />
    {cu(`M${ap.x} ${ap.y} L${fr.x} ${fr.y} Q60 -70 76 -18`)}<rect x={ap.x - 10} y={ap.y - 10} width={20} height={24} rx={6} fill="#B8C0C8" stroke={T} strokeWidth={4} /><circle cx={fr.x} cy={fr.y} r={11} fill={REPARTO.el.piel} stroke={T} strokeWidth={3.5} /></g>;
};
/** Cuerda: del aparato, por las cintas chapadas (`n`), al arnés de ella. */
export const Cuerda: React.FC<{ v: number; n: number; y: number; dy?: number; c: V; op?: number; marca?: number }> = ({ v, n, y, dy = 0, c, op = 1, marca = 0 }) => {
  if (op <= 0) return null; const a = asegura(v, c), h = lugar(v, y, c), ch = CHAPAS.slice(0, n).map((yy) => proy(via(v, yy), yy, .12, c.cam, c.o)), P = [a.ap, ...ch.map((q) => ({ x: q.x, y: q.y + q.m * .37 })), { x: h.x, y: h.y + (dy - 18) * h.s }];
  const d = P.map((p, i) => { if (!i) return `M${p.x} ${p.y}`; const b = P[i - 1], u = i === P.length - 1; return `Q${(b.x + p.x) / 2 - (u ? 34 * h.s : -3)} ${(b.y + p.y) / 2 + (u ? 44 * h.s : 5)} ${p.x} ${p.y}`; }).join(" "), w = Math.max(3.4, 12 * h.s);
  return <g opacity={op}><path d={d} fill="none" stroke={T} strokeWidth={w * 1.75} strokeLinecap="round" /><path d={d} fill="none" stroke="#35B6A2" strokeWidth={w} strokeLinecap="round" />{ch.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) scale(${Math.max(q.m / 330, .24)})`} strokeLinecap="round">{marca > 0 && i === n - 1 && <circle cy={62} r={150 + 16 * Math.sin(marca * 6)} fill="none" stroke={AMBAR} strokeWidth={26} opacity={Math.min(1, marca * 3)} />}<path d="M0 22 V96" stroke={T} strokeWidth={38} /><path d="M0 24 V92" stroke="#2F7DE0" strokeWidth={24} /><ellipse cy={122} rx={18} ry={30} fill="none" stroke={T} strokeWidth={18} /><ellipse cy={122} rx={18} ry={30} fill="none" stroke="#E3E8EE" strokeWidth={8} /></g>)}</g>;
};
/** Plaquetas de todas las vías que ya son roca. `luz(v)` 0–1 las enciende de abajo arriba. */
export const Plaquetas: React.FC<{ c: V; luz?: (v: number) => number; pop?: (v: number, i: number) => number }> = ({ c, luz, pop }) => <>{[0, 1, 2, 3, 4, 5].map((v) => CHAPAS.map((y, i) => {
  if (sube(via(v, y), y, c.o) < .75) return null; const q = proy(via(v, y), y, .1, c.cam, c.o); if (q.x < -40 || q.x > 1120 || q.y < -40 || q.y > 1960) return null;
  const l = Math.max(0, Math.min(1, (luz?.(v) ?? 0) * CHAPAS.length - i)), s = Math.max(.24, q.m / 330) * (1 + .9 * (pop?.(v, i) ?? 0) + .75 * l);
  return <g key={v + "-" + i} transform={`translate(${q.x} ${q.y}) scale(${s})`}>{l > 0 && <circle r={74} fill={AMBAR} opacity={.45 * l} />}<path d="M-28 -34 H28 V14 L11 40 H-11 L-28 14 Z" fill={l > .5 ? AMBAR : "#E3E8EE"} stroke={T} strokeWidth={11} strokeLinejoin="round" /><circle cy={18} r={9} fill={T} /><circle cy={-12} r={10} fill="#5B6572" /></g>; }))}</>;
/** Los dos árboles, distintos a propósito: 0 = el equivocado (verde, copa redonda, tronco recto); 1 = el bueno (almendro en flor, ancho y bajo, tronco doble).
 *  Crecen con la ola; `mueve` = grados de vaivén, `halo` 0–1. */
const COPA = ["M-150 -290 Q-215 -350 -165 -420 Q-190 -510 -100 -530 Q-60 -620 30 -590 Q130 -600 140 -510 Q215 -470 175 -390 Q200 -300 110 -280 Q40 -230 -30 -270 Q-100 -240 -150 -290 Z", "M-196 -262 Q-262 -300 -226 -360 Q-236 -436 -156 -436 Q-122 -506 -44 -474 Q14 -530 74 -474 Q152 -500 176 -430 Q258 -420 236 -346 Q270 -284 196 -256 Q150 -214 96 -246 Q40 -206 -14 -244 Q-70 -206 -118 -244 Q-164 -220 -196 -262 Z"];
const FONDO = ["M-150 -290 Q-60 -330 20 -300 Q110 -300 172 -390 Q200 -300 110 -280 Q40 -230 -30 -270 Q-100 -240 -150 -290 Z", "M-196 -262 Q-110 -306 -20 -282 Q90 -270 158 -304 Q214 -324 236 -346 Q270 -284 196 -256 Q150 -214 96 -246 Q40 -206 -14 -244 Q-70 -206 -118 -244 Q-164 -220 -196 -262 Z"];
const FLOR: [number, number, number][] = [[-170, -340, 17], [-120, -400, 20], [-60, -350, 15], [-20, -430, 19], [40, -370, 21], [96, -430, 16], [140, -360, 20], [200, -380, 14], [-100, -300, 14], [60, -300, 16], [-196, -300, 12], [176, -300, 13]];
export const Arbol: React.FC<{ n: 0 | 1; c: V; mueve?: number; halo?: number; tono?: string }> = ({ n, c, mueve = 0, halo = 0, tono = AMBAR }) => {
  const x = ARBOL + n * D, h = sube(x, 2, c.o); if (h < .1) return null; const p = proy(x, -.25, .8, c.cam, c.o), s = p.m / 108;
  return <g transform={`translate(${p.x} ${p.y}) scale(${s} ${s * h})`} stroke={T} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round"><ellipse cx={24} cy={4} rx={n ? 190 : 150} ry={20} fill={T} stroke="none" opacity={.3} />
    {n ? <><path d="M-6 0 Q-14 -90 -78 -270 M0 -20 Q26 -120 96 -268 M30 -110 Q10 -190 4 -280" fill="none" strokeWidth={58} /><path d="M-6 0 Q-14 -90 -78 -270 M0 -20 Q26 -120 96 -268 M30 -110 Q10 -190 4 -280" fill="none" stroke="#6B4A44" strokeWidth={40} /><path d="M10 -6 Q30 -110 104 -262" fill="none" stroke="#4B3231" strokeWidth={13} /></>
      : <><path d="M-34 8 Q-16 -120 -28 -300 H28 Q16 -120 44 8 Q10 -6 -34 8 Z" fill="#7A4E35" /><path d="M10 -6 Q4 -140 12 -290 H28 Q16 -120 44 8 Z" fill="#5A3626" stroke="none" /></>}
    <g transform={`rotate(${mueve} 0 -260)`}>{!n && <><path d="M0 -180 L70 -290" strokeWidth={26} /><path d="M0 -180 L70 -290" stroke="#7A4E35" strokeWidth={13} /></>}{halo > 0 && <path d={COPA[n]} fill="none" stroke={tono} strokeWidth={46} opacity={halo} />}
      <path d={COPA[n]} fill={n ? "#F2A9BC" : "#6E9A48"} /><path d={FONDO[n]} fill={n ? "#CF7793" : "#47702F"} stroke="none" />
      {n ? FLOR.map(([a, b, r], i) => <g key={i} stroke="none"><circle cx={a} cy={b} r={r} fill="#FFE3E8" /><circle cx={a} cy={b} r={r * .32} fill="#D45B7C" /></g>) : <path d="M-110 -450 Q-70 -510 -10 -500 M40 -520 Q90 -520 105 -470 M-90 -360 Q-50 -390 -10 -370" fill="none" stroke="#9CC16C" strokeWidth={14} />}</g></g>;
};
/** Rótulo grande con contorno. */
export const Titulo: React.FC<{ t: string[]; y: number; k?: number; col?: string; tam?: number }> = ({ t, y, k = 1, col = AMBAR, tam = 112 }) => k <= 0 ? null : <div style={{ position: "absolute", top: y, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1, color: "#fff", WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill", opacity: Math.min(1, k * 2), transform: `scale(${.86 + .14 * k})` }}>{t.map((l, i) => <div key={i} style={{ color: i === t.length - 1 ? col : "#fff" }}>{l}</div>)}</div>;
/** Pastilla de texto en coordenadas de pantalla. */
export const Ficha: React.FC<{ x: number; y: number; t: string; k?: number; c?: string; tam?: number }> = ({ x, y, t, k = 1, c = AMBAR, tam = 84 }) => { if (k <= 0) return null; const w = Math.max(tam * 1.5, t.length * tam * .7 + 60), h = tam * 1.36; return <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26} fill={c} stroke={T} strokeWidth={10} /><text y={tam * .35} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={tam} fill={c === AMBAR || c === VERDE || c === "#fff" ? T : "#fff"}>{t}</text></g>; };
