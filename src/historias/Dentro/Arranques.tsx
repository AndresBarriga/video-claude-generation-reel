// E149 · hoja de los 3 arranques (puerta 1): 0, 1, 2, 3 y 5 s, y una tira con el aparato por dentro. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Fondo, Manos, type O } from "../Bajar/Manos";
import { Cam, Estela, en, type Vista } from "../Sexta/comun";
import { Escena, type Esc } from "../Sexta/mundo";
import { X0, Y, cuelga, quedaFloja, vuela } from "../Sexta/poses";
import { Abierto, CERCA, type A } from "./Abierto";
import { proy } from "./abierto3d";
const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C", VE = "#4CC38A";
type Dos = { v: Vista; e: Esc; m?: number };
type F = { s?: Dos[]; m?: O[]; d?: A; x?: React.ReactNode; t: string[]; col?: string; sub: string };
const Num: React.FC<{ x: number; y: number; t: string }> = ({ x, y, t }) => <g transform={`translate(${x} ${y})`}><circle r={74} fill={AM} stroke={T} strokeWidth={13} /><text y={36} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={104} fill={T}>{t}</text></g>;
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", background: "#3C4A63" }}>
  {f.s && f.s.map((s, i) => <div key={i} style={{ position: "absolute", inset: 0, ...(f.s!.length > 1 ? { clipPath: i ? "inset(0 0 0 540px)" : "inset(0 540px 0 0)" } : {}) }}><div style={{ position: "absolute", inset: 0, transform: f.s!.length > 1 ? `translateX(${i ? 270 : -270}px)` : undefined }}><Cam v={s.v} f={9}><Escena {...s.e} fondo={s.m ? <Estela x={X0 - 280} y={Y(s.m)} v={1} z={s.v.z} /> : undefined} /></Cam></div></div>)}
  {f.m && <><Fondo />{f.m.map((o, i) => <div key={i} style={{ position: "absolute", inset: 0, ...(f.m!.length > 1 ? { transform: `translateY(${i ? 395 : -185}px)`, clipPath: i ? "inset(575px 0 0 0)" : "inset(0 0 770px 0)" } : {}) }}><Manos o={o} /></div>)}</>}
  {f.d && <Abierto a={f.d} />}
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{f.s && f.s.length > 1 && <rect x={532} width={16} height={1920} fill={T} />}{f.m && f.m.length > 1 && <rect y={957} width={1080} height={16} fill={T} />}{f.x}</svg>
  <div style={{ position: "absolute", top: 225, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 112, lineHeight: 1, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col ?? AM : "#fff" }}>{l}</div>)}</div>
  <div style={{ position: "absolute", top: 245 + f.t.length * 112, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 56, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "8px 28px" }}>{f.sub}</span></div>
</div>;
const Curva: React.FC<{ d: string; p: string; c: string }> = ({ d, p, c }) => <g strokeLinejoin="round" strokeLinecap="round"><path d={d} fill="none" stroke={T} strokeWidth={40} /><path d={p} fill={T} stroke={T} strokeWidth={24} /><path d={d} fill="none" stroke={c} strokeWidth={20} /><path d={p} fill={c} /></g>;
/** Flecha entre dos puntos del aparato (dm). */
const Fl: React.FC<{ a: number[]; b: number[]; m?: number[]; c: string }> = ({ a, b, m, c }) => { const [A0, B, M] = [a, b, m ?? [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]].map(([x, y]) => proy([x, y, 0.2], CERCA)), h = Math.atan2(B.y - M.y, B.x - M.x), q = (r: number, k: number) => `${B.x + Math.cos(h + r) * k} ${B.y + Math.sin(h + r) * k}`; return <Curva c={c} d={`M${A0.x} ${A0.y} Q${M.x} ${M.y} ${B.x} ${B.y}`} p={`M${q(0, 62)} L${q(1.75, 44)} L${q(-1.75, 44)} Z`} />; };
const cae = (m: number, z = 0.95, o: Partial<Esc> = {}, dx = 0): Dos => ({ v: en(395 + dx, m - 0.15, z), m, e: { p: vuela(m, 7), g: "miedo", mano: false, c: quedaFloja(m), w: 10, ...o } });
const para = (m: number, z = 0.95, dx = 0): Dos => ({ v: en(395 + dx, m - 0.15, z), e: { p: cuelga(m), g: "alivio", mano: false, c: 0, w: 10 } });
const ABAJO: Dos = { v: en(330, 1.05, 1.75), e: { p: vuela(5.4, 3), g: "miedo", ge: "miedo", mano: false, c: 0.02, w: 9 } };
const G1 = { pos: [4.7, 1.6, 15], mira: [0.45, 0.35, 0] }, G2 = { pos: [3.4, 1.2, 8.6], mira: [0.4, 0.5, 0] }, GM = { pos: [4.7, 1.6, 24], mira: [0.4, -0.05, 0] };
const gri = (o: Partial<O> = {}): O => ({ cam: G1, tipo: "grigri", ella: true, palanca: 0, guia: false, freno: 1, yF: -1.3, ...o });
const TIRON = <Fl a={[-0.32, 0.8]} b={[-0.14, 1.35]} c="#fff" />, GIRA = <Fl a={[0.12, 0.46]} m={[0.36, 0.72]} b={[0.5, 0.42]} c={AM} />, SIGUE = <Fl a={[1.36, -0.75]} b={[1.36, 0.1]} c={RO} />;
const FILAS: { n: string; d: string; e: string[]; f: F[] }[] = [
  { n: "A · ¿Cómo lo para?", d: "misterio · «¿qué tiene dentro?»", e: ["0 s", "1 s", "2 s", "3 s", "5 s"], f: [
    { s: [cae(6.9, 1.05)], t: ["SE HA", "CAÍDO"], sub: "Se ha caído." },
    { s: [ABAJO], t: ["¿QUIÉN", "LO PARA?"], sub: "Y lo tiene que parar" },
    { m: [gri()], t: ["ESTO"], sub: "esto." },
    { m: [gri({ cam: G2 })], t: ["¿CÓMO?"], sub: "¿Cómo lo hace?" },
    { d: { giro: 0, freno: 1 }, t: ["ÁBRELO"], sub: "Dentro no hay motor." }] },
  { n: "B · Uno para. El otro no.", d: "comparación · «¿qué cambia?»", e: ["0 s", "1 s", "2 s", "3 s", "5 s"], f: [
    { s: [cae(6.9, 0.8), cae(6.9, 0.8)], t: ["MISMA", "CAÍDA"], sub: "Los dos se caen." },
    { m: [gri({ cam: GM, freno: undefined }), gri({ cam: GM, freno: undefined })], t: ["MISMO", "GRIGRI"], sub: "Mismo grigri." },
    { s: [para(5.4, 0.8), cae(4.9, 0.8)], t: ["ESTE", "PARA"], col: VE, sub: "Uno para." },
    { s: [para(5.4, 0.8), cae(3.4, 0.8)], t: ["ESTE", "NO"], col: RO, sub: "El otro, no." },
    { d: { giro: 0 }, t: ["¿QUÉ", "CAMBIA?"], sub: "¿Qué ha cambiado dentro?" }] },
  { n: "C · ¿Qué agarras?", d: "decisión · «¿qué haría yo?»", e: ["0 s", "1 s", "2 s", "3 s", "5 s"], f: [
    { s: [cae(6.9, 1.05)], t: ["LO ASEGURAS", "TÚ"], sub: "Se cae. Y lo aseguras tú." },
    { m: [gri({ freno: undefined })], x: <><Num x={250} y={1010} t="1" /><Num x={900} y={1330} t="2" /></>, t: ["¿QUÉ", "AGARRAS?"], sub: "¿Qué agarras?" },
    { m: [gri({ agarra: true, freno: undefined })], x: <Num x={900} y={1330} t="2" />, t: ["¿EL", "APARATO?"], sub: "¿El aparato," },
    { m: [gri()], x: <Num x={250} y={1010} t="1" />, t: ["¿O LA", "CUERDA?"], sub: "o la cuerda?" },
    { s: [cae(3.6, 0.6)], t: ["CON UNA", "NO PARA"], col: RO, sub: "Con una, no para." }] },
  { n: "Las tres caídas, por dentro", d: "1.ª: frena · da igual el arranque", e: ["dar cuerda", "tirón", "muerde", "se para", "otra vez"], f: [
    { d: { giro: 0, freno: 1 }, t: ["SIN", "TIRONES"], sub: "Si la sacas sin tirones, pasa." },
    { d: { giro: 0.5, fase: 0.3, freno: 1 }, x: <>{TIRON}{GIRA}</>, t: ["TIRÓN"], sub: "La cuerda arrastra la leva" },
    { d: { giro: 1, fase: 0.45, freno: 1, foco: 0.5 }, t: ["LA", "APLASTA"], col: VE, sub: "y la aplasta contra la placa." },
    { s: [para(5.4)], t: ["QUIETO"], col: VE, sub: "Quieto." },
    { s: [cae(4.2, 0.6)], t: ["Y AHORA", "NO PARA"], col: RO, sub: "La misma caída. Y no para." }] },
  { n: "2.ª y 3.ª", d: "agarras el aparato · sueltas la cuerda", e: ["2.ª, por fuera", "2.ª, por dentro", "3.ª, suelta", "¿frena?", "la regla"], f: [
    { m: [gri({ agarra: true, freno: undefined })], t: ["MIRA", "LA MANO"], col: RO, sub: "Ha agarrado el aparato." },
    { d: { giro: 0.08, fase: 0.5, fantasma: 0.5 }, x: <>{TIRON}{SIGUE}</>, t: ["LA LEVA", "NO GIRA"], col: RO, sub: "Y la cuerda sigue." },
    { m: [gri({ freno: undefined })], t: ["¿Y SI", "SUELTAS?"], sub: "Nadie sujeta la de abajo." },
    { d: { giro: 0.35, fase: 0.7 }, x: SIGUE, t: ["PUEDE QUE SÍ", "PUEDE QUE NO"], col: RO, sub: "El tirón puede no bastar." },
    { m: [gri()], t: ["GRIGRI LIBRE", "MANO ABAJO"], col: VE, sub: "Siempre." }] },
];
export const HojaDentro: React.FC = () => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
  <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
  {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{r.e[i]}</div></div>)}
</React.Fragment>)}</AbsoluteFill>;
