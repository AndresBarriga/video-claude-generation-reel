// Hoja de los 3 arranques (puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Espalda, type Gesto, type Postura } from "../Giro/Espalda";
import { Pared, type Cam, type Ola } from "./Pared";
import { CHAPAS, proy, via } from "./malla";
const ML = 403; // píxeles por metro del dibujo de la escaladora
const C0 = { x: 0, y: 0 };
export const P: Record<string, Postura> = {
  sube: { cadera: C0, incl: 3, manoD: { x: 105, y: -430 }, manoI: { x: -110, y: -300 }, pieD: { x: 120, y: 215 }, pieI: { x: -85, y: 330 }, codoD: 1, codoI: -1, mira: 1 },
  alarga: { cadera: C0, incl: 8, manoD: { x: 130, y: -455 }, manoI: { x: -120, y: -270 }, pieD: { x: 130, y: 190 }, pieI: { x: -100, y: 310 }, codoD: 1, codoI: -1, mira: 1 },
  techo: { cadera: C0, incl: -10, manoD: { x: 95, y: -420 }, manoI: { x: -65, y: -425 }, pieD: { x: 175, y: 150 }, pieI: { x: -150, y: 235 }, codoD: 1, codoI: -1, mira: 1 },
  suelta: { cadera: C0, incl: -16, manoD: { x: 95, y: -420 }, manoI: { x: -190, y: -60 }, dirI: 110, pieD: { x: 90, y: 330 }, pieI: { x: -95, y: 345 }, codoD: 1, codoI: 1, mira: 1, puntaD: 30, puntaI: 25 },
};
type F = { cam: Cam; o: Ola; e?: { y: number; dx?: number; dz?: number; p: string; g: Gesto; k?: number }; cuerda?: number; t: string[]; col?: string; sub: string; extra?: React.ReactNode | ((f: F) => React.ReactNode) };
const Cinta: React.FC<{ x: number; y: number; m: number }> = ({ x, y, m }) => <g transform={`translate(${x} ${y}) scale(${m / 330})`} strokeLinecap="round"><path d="M-26 -30 H26 V16 H-26 Z" fill="#C9D0D8" stroke="#141B26" strokeWidth={7} strokeLinejoin="round" /><circle r={11} cy={-10} fill="#5B6572" stroke="#141B26" strokeWidth={5} /><path d="M0 14 V96" stroke="#141B26" strokeWidth={36} /><path d="M0 18 V92" stroke="#2F7DE0" strokeWidth={24} /><ellipse cy={122} rx={18} ry={30} fill="none" stroke="#141B26" strokeWidth={17} /><ellipse cy={122} rx={18} ry={30} fill="none" stroke="#DDE3EA" strokeWidth={8} /></g>;
const Cuadro: React.FC<{ f: F }> = ({ f }) => {
  const q = f.e && proy(via(f.e.y) + (f.e.dx ?? 0), f.e.y, f.e.dz ?? .35, f.cam, f.o), n = f.cuerda ?? 0, s = q ? (q.m / ML) * (f.e!.k ?? 1) : 1;
  const ch = CHAPAS.slice(0, n).map((y) => proy(via(y), y, .12, f.cam, f.o)), R = [...ch.map((c) => ({ x: c.x, y: c.y + c.m * .37 }))];
  if (n) { const b = proy(via(0), -.2, .4, f.cam, f.o); R.unshift(b); if (q) R.push({ x: q.x, y: q.y - 20 * s }); }
  const d = R.map((p, i) => { if (!i) return `M${p.x} ${p.y}`; const a = R[i - 1]; return `Q${(a.x + p.x) / 2 + (i === R.length - 1 ? -34 : 8)} ${(a.y + p.y) / 2 + (i === R.length - 1 ? 40 : 0)} ${p.x} ${p.y}`; }).join(" ");
  return (
    <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
      <Pared cam={f.cam} o={f.o} />
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {n > 0 && <><path d={d} fill="none" stroke="#141B26" strokeWidth={Math.max(7, 17 * s)} /><path d={d} fill="none" stroke="#35B6A2" strokeWidth={Math.max(4, 10 * s)} /></>}
        {ch.map((c, i) => <Cinta key={i} {...c} />)}
        {q && <g transform={`translate(${q.x} ${q.y}) scale(${s})`}><Espalda p={P[f.e!.p]} gesto={f.e!.g} /></g>}
        {typeof f.extra === "function" ? f.extra(f) : f.extra}
      </svg>
      <div style={{ position: "absolute", top: 215, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 104, lineHeight: 1.0, color: "#fff", WebkitTextStroke: "20px #141B26", paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col ?? "#FFC83D" : "#fff" }}>{l}</div>)}</div>
      <div style={{ position: "absolute", top: 1500, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 56, color: "#fff", background: "rgba(20,27,38,.86)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
    </div>
  );
};
const S = { x: .5, y: 11 };
const Marca: React.FC<{ y: number; n: string; f: F; dx?: number }> = ({ y, n, f, dx = 1.9 }) => { const p = proy(via(y), y, .2, f.cam, f.o), r = 62; const x = p.x + dx * p.m; return <g><circle cx={x} cy={p.y} r={r} fill="#FFC83D" stroke="#141B26" strokeWidth={10} /><text x={x} y={p.y + 30} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={86} fill="#141B26">{n}</text></g>; };
const Cota: React.FC<{ a: number; b: number; f: F; t?: string }> = ({ a, b, f, t }) => { const p = proy(via(a) + 1.5, a, .3, f.cam, f.o), q = proy(via(b) + 1.5, b, .3, f.cam, f.o); return <g strokeLinecap="round"><path d={`M${p.x - 34} ${p.y} H${p.x + 34} M${q.x - 34} ${q.y} H${q.x + 34} M${p.x} ${p.y} L${q.x} ${q.y}`} stroke="#141B26" strokeWidth={26} /><path d={`M${p.x - 34} ${p.y} H${p.x + 34} M${q.x - 34} ${q.y} H${q.x + 34} M${p.x} ${p.y} L${q.x} ${q.y}`} stroke="#FFC83D" strokeWidth={13} />{t && <text x={(p.x + q.x) / 2 + 40} y={(p.y + q.y) / 2 + 36} fontFamily={fuenteTitulo} fontWeight={800} fontSize={120} fill="#FFC83D" stroke="#141B26" strokeWidth={22} paintOrder="stroke">{t}</text>}</g>; };
const tres = (f: F) => <><Marca y={6} n="1" f={f} /><Marca y={11} n="2" f={f} dx={-3.9} /><Marca y={14.4} n="3" f={f} /></>;
export const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · La sonrisa", d: "Parece una sonrisa y es donde te caes", f: [
    { cam: { pos: [.5, 10.75, 14.6], mira: [.5, 10.75, 0] }, o: { ...S, r: 0 }, e: { y: 9.3, dx: -.1, p: "sube", g: "normal", k: 1.25 }, t: ["¿VES ESTA", "SONRISA?"], sub: "¿Ves esta sonrisa" },
    { cam: { pos: [.5, 10.6, 13.4], mira: [.5, 10.6, 0] }, o: { ...S, r: 0 }, e: { y: 9.42, dx: -.1, p: "alarga", g: "normal", k: 1.25 }, t: ["¿VES ESTA", "SONRISA?"], sub: "en el croquis?" },
    { cam: { pos: [1.6, 8.8, 13.6], mira: [.5, 10.5, .4] }, o: { ...S, r: 4.2 }, e: { y: 9.4, dx: -.1, p: "alarga", g: "miedo", k: 1.25 }, t: ["AQUÍ", "TE CAES"], col: "#FF5A3C", sub: "Es donde" },
    { cam: { pos: [4.4, 5.4, 13.6], mira: [.4, 10.6, 1.2] }, o: { ...S, r: 14 }, e: { y: 9.55, dx: .25, dz: 2.1, p: "techo", g: "esfuerzo", k: 1.2 }, cuerda: 4, t: ["AQUÍ", "TE CAES"], col: "#FF5A3C", sub: "te vas a caer." },
    { cam: { pos: [7.2, 3.2, 13.2], mira: [-.55, 10.15, 1.6] }, o: { ...S, r: 60 }, e: { y: 9.6, dx: .3, dz: 2.95, p: "suelta", g: "miedo", k: 1.2 }, cuerda: 4, t: ["ESTABA", "DIBUJADO"], sub: "Y estaba dibujado." }] },
  { n: "B · Las dos equis", d: "¿Le llega hasta la siguiente chapa?", f: [
    { cam: { pos: [.4, 15.45, 19.5], mira: [.4, 15.45, 0] }, o: { x: .4, y: 15, r: 0 }, e: { y: 15, p: "sube", g: "normal", k: 1.3 }, t: ["¿QUÉ HAY ENTRE", "ESTAS DOS X?"], sub: "¿Qué hay entre" },
    { cam: { pos: [.4, 15.4, 18.8], mira: [.4, 15.4, 0] }, o: { x: .4, y: 15, r: 0 }, e: { y: 15.05, p: "alarga", g: "normal", k: 1.3 }, t: ["¿QUÉ HAY ENTRE", "ESTAS DOS X?"], sub: "estas dos equis?", extra: (f) => <Cota a={12.9} b={17.9} f={f} /> },
    { cam: { pos: [1.4, 16.6, 18.8], mira: [.7, 15.4, .5] }, o: { x: .4, y: 15, r: 6 }, e: { y: 15.2, p: "alarga", g: "miedo", k: 1.3 }, t: ["¿QUÉ HAY ENTRE", "ESTAS DOS X?"], sub: "Nada.", extra: (f) => <Cota a={12.9} b={17.9} f={f} t="5 m" /> },
    { cam: { pos: [4.6, 19, 15], mira: [.5, 14.6, 1] }, o: { x: .4, y: 15, r: 16 }, e: { y: 15.5, p: "alarga", g: "miedo", k: 1.25 }, cuerda: 5, t: ["CINCO METROS", "SIN CHAPA"], col: "#FF5A3C", sub: "Cinco metros sin chapa." },
    { cam: { pos: [3.2, 22, 9.5], mira: [.3, 12.6, .6], fov: 40 }, o: { x: .4, y: 15, r: 60 }, e: { y: 15.7, p: "sube", g: "miedo", k: 1.2 }, cuerda: 5, t: ["¿LE LLEGA?"], sub: "Y ella está a la mitad." }] },
  { n: "C · Las tres marcas", d: "¿En cuál te caerías tú?", f: [
    { cam: { pos: [.3, 9.6, 40], mira: [.3, 9.6, 0] }, o: { x: 0, y: 0, r: 0 }, e: { y: 1.9, p: "sube", g: "normal", k: 1.7 }, t: ["¿EN CUÁL", "TE CAES?"], sub: "Tres marcas.", extra: tres },
    { cam: { pos: [.3, 9.5, 38], mira: [.3, 9.5, 0] }, o: { x: 0, y: 0, r: 0 }, e: { y: 2.1, p: "alarga", g: "normal", k: 1.7 }, t: ["¿EN CUÁL", "TE CAES?"], sub: "¿En cuál te caes?", extra: tres },
    { cam: { pos: [3, 7, 37], mira: [.3, 9.8, 0] }, o: { x: 0, y: 0, r: 13 }, e: { y: 2.3, p: "sube", g: "normal", k: 1.7 }, t: ["¿EN CUÁL", "TE CAES?"], sub: "El dibujo", extra: tres },
    { cam: { pos: [8, 4.5, 35], mira: [.3, 10, .6] }, o: { x: 0, y: 0, r: 70 }, e: { y: 2.6, p: "alarga", g: "normal", k: 1.7 }, cuerda: 1, t: ["¿EN CUÁL", "TE CAES?"], sub: "ya te lo dice.", extra: tres },
    { cam: { pos: [4.4, 2.6, 14], mira: [.2, 5.4, .6] }, o: { x: 0, y: 0, r: 70 }, e: { y: 4.6, p: "sube", g: "esfuerzo", k: 1.2 }, cuerda: 2, t: ["LA PRIMERA"], sub: "Empezamos por la primera.", extra: (f) => <Marca y={6.2} n="1" f={f} dx={1.2} /> }] },
];
export const HojaCroquis: React.FC = () => (
  <AbsoluteFill style={{ background: "#141B26", fontFamily: fuenteTitulo }}>
    {FILAS.map((r, j) => <React.Fragment key={j}>
      <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: "#FFC83D", fontSize: 34 }}>· {r.d}</span></div>
      {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: "#141B26", color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
    </React.Fragment>)}
  </AbsoluteFill>
);
