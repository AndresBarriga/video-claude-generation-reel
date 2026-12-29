// E149 · hoja de los 3 arranques (puerta 1): 0, 1, 2, 3 y 5 s, y una tira con el aparato por dentro. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Fondo, Manos, type O } from "../Bajar/Manos";
import { ROJA, Sala, type Baja, type Cam, type Gesto } from "../Bajar/sala";
import { Curva, Dentro } from "./Leva";
const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C", VE = "#4CC38A";
type F = { s?: { cam: Cam; q: Baja[]; ca?: Gesto[] }; m?: O[]; d?: { giro: number; fase?: number; freno?: boolean; mano?: number }; x?: React.ReactNode; t: string[]; col?: string; sub: string };
const Num: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <g transform={`translate(${x} ${y})`}><circle r={74} fill={AM} stroke={T} strokeWidth={13} /><text y={36} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={104} fill={T}>{t}</text></g>;
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", background: "#3C4A63" }}>
  {f.s && <Sala cam={f.s.cam} q={f.s.q} carasAseg={f.s.ca} />}
  {f.m && <><Fondo />{f.m.map((o, i) => <div key={i} style={{ position: "absolute", inset: 0, ...(f.m!.length > 1 ? { transform: `translateY(${i ? 395 : -185}px)`, clipPath: i ? "inset(575px 0 0 0)" : "inset(0 0 770px 0)" } : {}) }}><Manos o={o} /></div>)}</>}
  {f.d && <Dentro {...f.d} />}
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{f.m && f.m.length > 1 && <rect y={957} width={1080} height={16} fill={T} />}{f.x}</svg>
  <div style={{ position: "absolute", top: 225, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 112, lineHeight: 1, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col ?? AM : "#fff" }}>{l}</div>)}</div>
  <div style={{ position: "absolute", top: 245 + f.t.length * 112, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 56, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "8px 28px" }}>{f.sub}</span></div>
</div>;
const alta = (h: number): Cam => ({ pos: [1.35, h + 1.45, 2.05], mira: [-0.04, h - 0.16, 0.62], f: 960 }), gen = (y = 3.7): Cam => ({ pos: [5.2, 4.6, 10.4], mira: [0.1, y, 0.5], f: 1850 });
const VUELO: Cam = { pos: [3.3, 6.6, 4.7], mira: [0.25, 4.75, 1], f: 1750 }, CAE = (h: number, z = 1.35): Baja => ({ x: 0, h, z, cae: 1, g: "miedo", chapa: 5.9, xa: 0.35 });
const RAYAS = <g strokeLinecap="round" stroke="#fff" strokeWidth={13} opacity={0.9}><path d="M300 860 V700 M760 830 V650 M860 960 V820" /></g>;
const G1 = { pos: [4.7, 1.6, 15], mira: [0.45, 0.35, 0] }, G2 = { pos: [3.4, 1.2, 8.6], mira: [0.4, 0.5, 0] }, GM = { pos: [4.7, 1.6, 24], mira: [0.4, -0.05, 0] };
const gri = (o: Partial<O> = {}): O => ({ cam: G1, tipo: "grigri", palanca: 0, guia: false, freno: 1, yF: -1.3, ...o });
const DOS = (h1: number, h2: number, k1 = 0, k2 = 0): Baja[] => [{ x: -1, h: h1, cae: k1, g: k1 ? "miedo" : "normal" }, { x: 0.9, h: h2, t: ROJA, cae: k2, g: k2 ? "miedo" : "normal" }], LEJOS: Cam = { pos: [3.4, 5.2, 10], mira: [0.15, 4.5, 0.5], f: 1700 };
const GIRA = <Curva c={AM} d="M300 960 A200 200 0 0 1 610 930" p="M600 880 L668 962 L570 978 Z" />, TIRON = <Curva c="#fff" d="M130 1010 V760" p="M130 690 L84 780 H176 Z" />, SIGUE = <Curva c={RO} d="M980 1500 V1220" p="M980 1140 L930 1236 H1030 Z" />;
const FILAS: { n: string; d: string; e: string[]; f: F[] }[] = [
  { n: "A · ¿Cómo la para?", d: "misterio · «¿qué tiene dentro?»", e: ["0 s", "1 s", "2 s", "3 s", "5 s"], f: [
    { s: { cam: VUELO, q: [CAE(4.9)], ca: ["miedo"] }, x: RAYAS, t: ["SE HA", "CAÍDO"], sub: "Se ha caído." },
    { s: { cam: { pos: [4.4, 5.4, 6.4], mira: [0.2, 3.1, 1], f: 1750 }, q: [CAE(3.7, 1.25)], ca: ["miedo"] }, x: RAYAS, t: ["¿QUÉ LA", "PARA?"], sub: "Y la tiene que parar" },
    { m: [gri()], t: ["¿QUÉ LA", "PARA?"], sub: "esto." },
    { m: [gri({ cam: G2 })], t: ["¿CÓMO?"], sub: "¿Cómo lo hace?" },
    { d: { giro: 0, freno: true }, t: ["POR", "DENTRO"], sub: "Dentro no hay motor." }] },
  { n: "B · Una para. La otra no.", d: "comparación · «¿qué cambia?»", e: ["0 s", "1 s", "2 s", "3 s", "5 s"], f: [
    { s: { cam: LEJOS, q: DOS(5.4, 5.4, 1, 1), ca: ["miedo", "miedo"] }, t: ["MISMA", "CAÍDA"], sub: "Las dos se caen." },
    { m: [gri({ cam: GM, freno: undefined }), gri({ cam: GM, freno: undefined })], t: ["MISMO", "GRIGRI"], sub: "Mismo grigri." },
    { s: { cam: { pos: [3.1, 5, 9], mira: [0.1, 3.6, 0.5], f: 1700 }, q: DOS(4.7, 4.2, 0, 1), ca: ["normal", "miedo"] }, t: ["ESTA", "PARA"], col: VE, sub: "Una para." },
    { s: { cam: { pos: [3.1, 4.2, 9], mira: [0.3, 2.9, 0.5], f: 1700 }, q: DOS(4.7, 2.9, 0, 1), ca: ["normal", "miedo"] }, t: ["ESTA", "NO"], col: RO, sub: "La otra, no." },
    { d: { giro: 0 }, t: ["¿QUÉ", "CAMBIA?"], sub: "¿Qué ha cambiado dentro?" }] },
  { n: "C · ¿Qué agarras?", d: "decisión · «¿qué haría yo?»", e: ["0 s", "1 s", "2 s", "3 s", "5 s"], f: [
    { s: { cam: VUELO, q: [CAE(4.9)], ca: ["miedo"] }, x: RAYAS, t: ["LA ASEGURAS", "TÚ"], sub: "Se cae. Y la aseguras tú." },
    { m: [gri({ freno: undefined })], x: <><Num x={250} y={1010} t="1" /><Num x={900} y={1330} t="2" /></>, t: ["¿QUÉ", "AGARRAS?"], sub: "¿Qué agarras?" },
    { m: [gri({ agarra: true, freno: undefined })], x: <Num x={900} y={1330} t="2" />, t: ["¿EL", "APARATO?"], sub: "¿El aparato," },
    { m: [gri()], x: <Num x={250} y={1010} t="1" />, t: ["¿O LA", "CUERDA?"], sub: "o la cuerda?" },
    { s: { cam: gen(3.4), q: [{ x: 0, h: 4.4, cae: 1, g: "miedo" }], ca: ["miedo"] }, t: ["UNA NO", "FRENA"], col: RO, sub: "Con una, no para." }] },
  { n: "Por dentro, sea cual sea el arranque", d: "la misma caída, dos veces", e: ["dar cuerda", "cae", "muerde", "otra vez", "y no gira"], f: [
    { d: { giro: 0, freno: true }, t: ["SIN", "TIRONES"], sub: "Si le das cuerda, pasa." },
    { d: { giro: 0.5, fase: 30, freno: true }, x: <>{TIRON}{GIRA}</>, t: ["TIRÓN"], sub: "Con el tirón, la leva gira" },
    { d: { giro: 1, fase: 45, freno: true }, x: <path d="M660 850 l-26 -46 M800 960 l60 -30 M806 1050 l66 4" stroke={AM} strokeWidth={16} strokeLinecap="round" />, t: ["LA", "MUERDE"], col: VE, sub: "y muerde la cuerda." },
    { d: { giro: 0, fase: 10, mano: 1 }, t: ["AHORA LO", "AGARRAS"], sub: "Ahora agarras el aparato." },
    { d: { giro: 0.12, fase: 50, mano: 0.42 }, x: <>{TIRON}{SIGUE}</>, t: ["LA CUERDA", "SIGUE"], col: RO, sub: "La leva no gira." }] },
];
export const HojaDentro: React.FC = () => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
  <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
  {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{r.e[i]}</div></div>)}
</React.Fragment>)}</AbsoluteFill>;
