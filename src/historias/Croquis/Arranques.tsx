// Hoja de los 3 arranques (puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir. Enfoque: encontrar tu vía por referencias.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Espalda, type Gesto, type Postura } from "../Giro/Espalda";
import { Pared, type Cam, type Ola } from "./Pared";
import { ARBOL, CHAPAS, proy, sube, via, VIAS } from "./malla";
const ML = 403, C0 = { x: 0, y: 0 }, T = "#141B26"; // ML: píxeles por metro del dibujo de la escaladora
const P: Record<string, Postura> = {
  sube: { cadera: C0, incl: 3, manoD: { x: 105, y: -430 }, manoI: { x: -110, y: -300 }, pieD: { x: 120, y: 215 }, pieI: { x: -85, y: 330 }, codoD: 1, codoI: -1, mira: 1 },
  apura: { cadera: C0, incl: -7, manoD: { x: 95, y: -440 }, manoI: { x: -125, y: -330 }, pieD: { x: 95, y: 285 }, pieI: { x: -120, y: 215 }, codoD: 1, codoI: -1, mira: 1 },
  pie: { cadera: C0, incl: 0, manoD: { x: 178, y: -262 }, dirD: -60, manoI: { x: -92, y: 40 }, dirI: 100, pieD: { x: 62, y: 338 }, pieI: { x: -62, y: 338 }, codoD: -1, codoI: 1, mira: 1 },
  senala: { cadera: C0, incl: 0, manoD: { x: 120, y: -420 }, manoI: { x: -92, y: 40 }, dirI: 100, pieD: { x: 62, y: 338 }, pieI: { x: -62, y: 338 }, codoD: 1, codoI: 1, mira: 1 },
};
type F = { cam: Cam; o: Ola; e?: { v?: number; x?: number; y?: number; p: string; g: Gesto; k?: number; suelo?: boolean; papel?: boolean }; cuerda?: number; t: string[]; col?: string; sub: string; extra?: (f: F) => React.ReactNode };
const Arbol: React.FC<{ f: F }> = ({ f }) => {
  const h = sube(ARBOL, 2, f.o); if (h < .15) return null; const p = proy(ARBOL, -.2, .9, f.cam, f.o), s = p.m / 100;
  return <g transform={`translate(${p.x} ${p.y}) scale(${s} ${s * h})`} stroke={T} strokeWidth={9} strokeLinejoin="round"><ellipse cx={20} cy={4} rx={150} ry={22} fill={T} stroke="none" opacity={.28} /><path d="M-30 6 Q-16 -120 -28 -300 H28 Q16 -120 38 6 Z" fill="#7A4E35" /><path d="M0 -180 L70 -290" strokeWidth={26} /><path d="M0 -180 L70 -290" stroke="#7A4E35" strokeWidth={13} />
    <path d="M-150 -290 Q-215 -350 -165 -420 Q-190 -510 -100 -530 Q-60 -620 30 -590 Q130 -600 140 -510 Q215 -470 175 -390 Q200 -300 110 -280 Q40 -230 -30 -270 Q-100 -240 -150 -290 Z" fill="#6E9A48" /><path d="M-150 -290 Q-60 -330 20 -300 Q110 -300 172 -390 Q200 -300 110 -280 Q40 -230 -30 -270 Q-100 -240 -150 -290 Z" fill="#47702F" stroke="none" /><path d="M-110 -450 Q-70 -510 -10 -500 M40 -520 Q90 -520 105 -470" fill="none" stroke="#9CC16C" strokeWidth={14} strokeLinecap="round" /></g>;
};
const Chapas: React.FC<{ f: F }> = ({ f }) => <>{VIAS.map((_, v) => [...CHAPAS].map((y) => { if (sube(via(v, y), y, f.o) < .7) return null; const p = proy(via(v, y), y, .1, f.cam, f.o), s = p.m / 330; return <g key={v + "-" + y} transform={`translate(${p.x} ${p.y}) scale(${Math.max(.2, s)})`}><path d="M-28 -32 H28 V14 L10 40 H-10 L-28 14 Z" fill="#E3E8EE" stroke={T} strokeWidth={10} strokeLinejoin="round" /><circle cy={18} r={9} fill={T} /><circle cy={-12} r={10} fill="#5B6572" /></g>; }))}</>;
const Cinta: React.FC<{ x: number; y: number; m: number }> = ({ x, y, m }) => <g transform={`translate(${x} ${y}) scale(${m / 330})`} strokeLinecap="round"><path d="M0 22 V96" stroke={T} strokeWidth={36} /><path d="M0 24 V92" stroke="#2F7DE0" strokeWidth={24} /><ellipse cy={122} rx={18} ry={30} fill="none" stroke={T} strokeWidth={17} /><ellipse cy={122} rx={18} ry={30} fill="none" stroke="#DDE3EA" strokeWidth={8} /></g>;
/** El croquis en la mano: las mismas cuatro líneas, el árbol y la barriguita. */
const Hojita: React.FC = () => <g transform="translate(196 -400) rotate(7)" stroke={T} strokeLinejoin="round" strokeLinecap="round"><path d="M-92 -124 H92 V124 H-92 Z" fill="#F6ECD6" strokeWidth={8} /><path d="M-72 86 H74" strokeWidth={5} /><path d="M-66 80 V-92 M-6 80 V-92 M66 80 V-92" strokeWidth={4} strokeDasharray="10 8" opacity={.75} /><path d="M30 80 V-92" stroke="#D8432B" strokeWidth={8} strokeDasharray="12 9" /><path d="M8 -26 Q30 -2 54 -26" fill="none" strokeWidth={6} /><circle cx={-36} cy={42} r={16} fill="#F6ECD6" strokeWidth={5} /><path d="M-36 58 V84" strokeWidth={6} /></g>;
const Cuadro: React.FC<{ f: F }> = ({ f }) => {
  const e = f.e, v = e?.v ?? 1, n = f.cuerda ?? 0, ex = e ? e.x ?? via(v, e.y!) : 0;
  let q = e && proy(ex, e.suelo ? -.45 : e.y!, .35, f.cam, f.o); const s = q ? (q.m / ML) * (e!.k ?? 1) : 1; if (q && e!.suelo) q = { ...q, y: q.y - 338 * s };
  const ch = CHAPAS.slice(0, n).map((y) => proy(via(v, y), y, .12, f.cam, f.o)), R = ch.map((c) => ({ x: c.x, y: c.y + c.m * .37 }));
  if (n) { R.unshift(proy(via(v, 0), -.2, .4, f.cam, f.o)); if (q) R.push({ x: q.x, y: q.y - 20 * s }); }
  const d = R.map((p, i) => { if (!i) return `M${p.x} ${p.y}`; const a = R[i - 1], u = i === R.length - 1; return `Q${(a.x + p.x) / 2 + (u ? -34 : 6)} ${(a.y + p.y) / 2 + (u ? 40 : 0)} ${p.x} ${p.y}`; }).join(" ");
  return (
    <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
      <Pared cam={f.cam} o={f.o} />
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <Chapas f={f} />
        {n > 0 && <><path d={d} fill="none" stroke={T} strokeWidth={Math.max(7, 17 * s)} /><path d={d} fill="none" stroke="#35B6A2" strokeWidth={Math.max(4, 10 * s)} /></>}
        {ch.map((c, i) => <Cinta key={i} {...c} />)}
        <Arbol f={f} />
        {f.extra?.(f)}
        {q && <g transform={`translate(${q.x} ${q.y}) scale(${s})`}>{e!.papel && <Hojita />}<Espalda p={P[e!.p]} gesto={e!.g} /></g>}
      </svg>
      <div style={{ position: "absolute", top: 215, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 104, lineHeight: 1, color: "#fff", WebkitTextStroke: `20px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col ?? "#FFC83D" : "#fff" }}>{l}</div>)}</div>
      <div style={{ position: "absolute", top: 1735, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 56, color: "#fff", background: "rgba(20,27,38,.86)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
    </div>
  );
};
/** Cartel de grado o interrogante a pie de vía (y = altura en metros). */
const Cartel: React.FC<{ f: F; v: number; y: number; t: string; c?: string; k?: number }> = ({ f, v, y, t, c = "#FFC83D", k = 1 }) => { const p = proy(via(v, y), y, .3, f.cam, f.o); return <g transform={`translate(${p.x} ${p.y}) scale(${k})`}><rect x={-78} y={-54} width={156} height={108} rx={26} fill={c} stroke={T} strokeWidth={10} /><text y={30} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={84} fill={c === "#FFC83D" ? T : "#fff"}>{t}</text></g>; };
const dudas = (f: F) => <>{[0, 1, 2, 3].map((v) => <Cartel key={v} f={f} v={v} y={3.4} t="?" k={.8} />)}</>;
const N = { x: -1.7, y: 8.5 }, B = { x: 1.8, y: 10 }, O = { x: 0, y: 1 }, YO = { x: 0, suelo: true };
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Te has metido en la que no es", d: "¿Y dónde estaba su 6a?", f: [
    { cam: { pos: [.2, 5.6, 12.4], mira: [-1.9, 8.5, .5] }, o: { ...N, r: 90 }, e: { v: 1, y: 8.3, p: "apura", g: "esfuerzo", k: 1.25 }, cuerda: 3, t: ["¿ESTO ES", "UN 6a?"], sub: "¿Esto es un 6a?" },
    { cam: { pos: [.2, 5.7, 11.6], mira: [-1.9, 8.5, .5] }, o: { ...N, r: 90 }, e: { v: 1, y: 8.35, p: "apura", g: "miedo", k: 1.25 }, cuerda: 3, t: ["¿ESTO ES", "UN 6a?"], sub: "No." },
    { cam: { pos: [-.4, 6, 22], mira: [-.4, 7.6, .5] }, o: { ...N, r: 90 }, e: { v: 1, y: 8.3, p: "apura", g: "miedo", k: 1.4 }, cuerda: 3, t: ["ESTÁS EN", "EL 7a"], col: "#FF5A3C", sub: "Te has metido", extra: (f) => <Cartel f={f} v={1} y={4} t="7a" c="#D8432B" k={1.2} /> },
    { cam: { pos: [0, 6, 34], mira: [0, 6, 0] }, o: { ...N, r: 7.5 }, e: { v: 1, y: 8.3, p: "apura", g: "miedo", k: 1.7 }, t: ["ESTÁS EN", "EL 7a"], col: "#FF5A3C", sub: "en la de al lado." },
    { cam: { pos: [0, 6, 39], mira: [0, 6, 0] }, o: { ...N, r: 0 }, e: { v: 1, y: 8.3, p: "apura", g: "miedo", k: 1.9 }, t: ["Y EL CROQUIS", "LO DECÍA"], sub: "Y el croquis te lo decía." }] },
  { n: "B · Encuentra tu 6a", d: "En la pared no hay líneas pintadas", f: [
    { cam: { pos: [0, 6, 39], mira: [0, 6, 0] }, o: { ...O, r: 0 }, e: { ...YO, p: "senala", g: "normal", k: 2.2 }, t: ["ENCUENTRA", "TU 6a"], sub: "En el croquis" },
    { cam: { pos: [0, 6, 38.4], mira: [0, 6, 0] }, o: { ...O, r: 0 }, e: { ...YO, p: "senala", g: "alivio", k: 2.2 }, t: ["ENCUENTRA", "TU 6a"], sub: "está clarísimo." },
    { cam: { pos: [.6, 4.2, 37], mira: [0, 6.1, 0] }, o: { ...O, r: 12 }, e: { ...YO, p: "pie", g: "normal", k: 2.1 }, t: ["ENCUENTRA", "TU 6a"], sub: "Pero en la pared" },
    { cam: { pos: [1.6, 3.4, 36], mira: [0, 6.2, .6] }, o: { ...O, r: 80 }, e: { ...YO, p: "pie", g: "miedo", k: 2, papel: true }, t: ["¿CUÁL ES", "TU 6a?"], sub: "no hay líneas." },
    { cam: { pos: [2, 3.2, 35], mira: [0, 6.2, .6] }, o: { ...O, r: 80 }, e: { ...YO, p: "pie", g: "miedo", k: 2, papel: true }, t: ["¿CUÁL ES", "TU 6a?"], sub: "¿Cuál es la tuya?", extra: dudas }] },
  { n: "C · La sonrisa", d: "La marca rara que te dice cuál es tu vía", f: [
    { cam: { pos: [1.8, 9.4, 13.2], mira: [1.8, 9.4, 0] }, o: { ...B, r: 0 }, e: { v: 2, y: 8.1, p: "sube", g: "normal", k: 1.2 }, t: ["¿QUÉ ES ESTA", "SONRISA?"], sub: "¿Qué es esta sonrisa" },
    { cam: { pos: [1.8, 9.3, 12.6], mira: [1.8, 9.3, 0] }, o: { ...B, r: 0 }, e: { v: 2, y: 8.15, p: "sube", g: "normal", k: 1.2 }, t: ["¿QUÉ ES ESTA", "SONRISA?"], sub: "del croquis?" },
    { cam: { pos: [3.8, 7, 13.6], mira: [1.8, 9.2, .4] }, o: { ...B, r: 4.6 }, e: { v: 2, y: 8.1, p: "sube", g: "normal", k: 1.2 }, t: ["¿QUÉ ES ESTA", "SONRISA?"], sub: "Una barriga" },
    { cam: { pos: [7, 5, 15], mira: [1.6, 9.2, .9] }, o: { ...B, r: 30 }, e: { v: 2, y: 7.6, p: "sube", g: "alivio", k: 1.2 }, cuerda: 2, t: ["UNA", "BARRIGA"], sub: "en la roca." },
    { cam: { pos: [2, 3.2, 35], mira: [0, 6.2, .6] }, o: { ...B, r: 90 }, e: { ...YO, p: "pie", g: "alivio", k: 2, papel: true }, t: ["Y DEBAJO,", "TU VÍA"], sub: "Y justo debajo, tu vía.", extra: (f) => <Cartel f={f} v={2} y={6} t="6a" k={1.1} /> }] },
];
export const HojaCroquis: React.FC = () => (
  <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
    {FILAS.map((r, j) => <React.Fragment key={j}>
      <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: "#FFC83D", fontSize: 34 }}>· {r.d}</span></div>
      {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
    </React.Fragment>)}
  </AbsoluteFill>
);
