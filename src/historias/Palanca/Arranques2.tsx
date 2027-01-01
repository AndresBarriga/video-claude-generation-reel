// E152 · segunda ronda de arranques (1-ene, Andrés: «posibilidad de skip alto»), sin medidor en los primeros segundos, y el cierre sin grito. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import type { Gesto } from "../Giro/Espalda";
import type { Pos } from "../Sexta/Muneco";
import { Cam, type Vista } from "../Sexta/comun";
import { T } from "../Sexta/mundo";
import { agarrado, aire, colgado, mezclaPos, W, LAR } from "./fisica";
import { Medidor } from "./Hud";
import { AM, Cordada, Fondo, Hueco, Roca, RO, Suelo, VE } from "./Mundo";
type U = { p: Pos; g?: Gesto; r?: number; tensa?: number; azul?: boolean; hueco?: number; cae?: number; q?: "ella" };
type F = { u: U[]; v: Vista; t: string[]; c?: string; sub: string; kg?: number; rev?: boolean };
const AZUL = { top: "#3D86D6", topS: "#28609E" }, m = W(LAR), MANO: Vista = { x: m.x - 50, y: m.y + 95, z: 4.1 }, CARA: Vista = { x: -430, y: -400, z: 2.7 }, CUERPO: Vista = { x: -330, y: -230, z: 1.45 }, DOS: Vista = { x: -330, y: -250, z: 1.12 };
const lejos = (ag = 0.7, ab = 1): U => ({ p: agarrado(0.45, { ag, ab }), g: "esfuerzo", r: 0.9 }), cerca: U = { p: agarrado(0.2, { gi: 1 }), g: "normal", azul: true };
const suelta = (x: number, y: number, k = 1): U => ({ p: k < 1 ? mezclaPos(agarrado(0.5, { ag: 0.3 }), aire({ x, y }), k) : aire({ x, y }), g: "miedo", r: 0.8, cae: 0.7 });
const Uno: React.FC<{ u: U; v: Vista }> = ({ u, v }) => <Cam v={v}><Fondo /><Roca k={u.q ? 1.65 / 1.78 : 1} /><Suelo /><Cordada p={u.p} q={u.q} g={u.g} r={u.r} tensa={u.tensa} cae={u.cae} ropa={u.azul ? AZUL : undefined} />{u.hueco && <Hueco d={u.hueco} e={u.q ? 1.65 / 1.78 : 1} c={u.hueco > 0.36 ? RO : VE} z={v.z} />}</Cam>;
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
  {f.u.map((u, i) => <div key={i} style={{ position: "absolute", inset: 0, clipPath: f.u.length > 1 ? (i ? "inset(0 0 0 546px)" : "inset(0 546px 0 0)") : undefined }}><div style={{ position: "absolute", inset: 0, transform: f.u.length > 1 ? `translateX(${i ? 270 : -270}px)` : undefined }}><Uno u={u} v={f.v} /></div></div>)}
  {f.u.length > 1 && <div style={{ position: "absolute", left: 534, width: 12, height: 1920, background: T }} />}
  {f.rev && <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,.25) 0 5px, transparent 5px 36px)" }} />}
  {f.kg && <Medidor kg={f.kg} top={1290} lim={false} />}
  <div style={{ position: "absolute", top: 262, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 118, lineHeight: 1.03, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.c ?? AM : "#fff" }}>{l}</div>)}</div>
  <div style={{ position: "absolute", top: 1640, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 50, color: "#fff", background: "rgba(20,27,38,.9)", borderRadius: 18, padding: "8px 26px" }}>{f.sub}</span></div>
</div>;
const FILAS: { n: string; d: string; e?: string[]; f: F[] }[] = [
  { n: "1 · ¿Cuál se cae?", d: "decisión · el espectador apuesta", f: [
    { u: [lejos(0.9, 0), cerca], v: DOS, t: ["UNO SE VA", "A CAER"], sub: "Uno de los dos se va a caer." },
    { u: [lejos(0.8, 0.5), cerca], v: { ...DOS, z: 1.2 }, t: ["UNO SE VA", "A CAER"], sub: "Uno de los dos se va a caer." },
    { u: [lejos(0.7, 1), cerca], v: { ...DOS, z: 1.28 }, t: ["¿CUÁL?"], sub: "¿Cuál?" },
    { u: [lejos(0.45, 2), cerca], v: { ...DOS, z: 1.35 }, t: ["¿CUÁL?"], sub: "(un segundo para apostar)" },
    { u: [suelta(-300, -40), cerca], v: DOS, t: ["EL MORADO"], c: RO, sub: "El morado. ¿Y por qué él?" }] },
  { n: "2 · Se le abren los dedos", d: "misterio · «¿qué le pasa?»", f: [
    { u: [lejos(0.75, 1)], v: MANO, t: ["SE LE ABREN", "LOS DEDOS"], sub: "Se le abren los dedos." },
    { u: [lejos(0.4, 3)], v: { ...MANO, z: 4.5 }, t: ["SE LE ABREN", "LOS DEDOS"], sub: "Se le abren los dedos." },
    { u: [lejos(0.6, 2)], v: CARA, t: ["Y ACABA", "DE EMPEZAR"], sub: "Y acaba de empezar." },
    { u: [lejos(0.5, 2)], v: { ...CARA, z: 2.9 }, t: ["LA PRESA", "ES BUENA"], sub: "La presa es buena." },
    { u: [lejos(0.6, 1)], v: CUERPO, t: ["¿QUÉ", "FALLA?"], sub: "¿Qué está fallando?" }] },
  { n: "3 · Se cae", d: "choque · «¿entonces por qué?»", f: [
    { u: [suelta(-350, -250, 0.5)], v: { x: -370, y: -330, z: 1.9 }, t: ["SE CAE"], c: RO, sub: "Se cae." },
    { u: [suelta(-310, -40)], v: { x: -350, y: -130, z: 1.8 }, t: ["SE CAE"], c: RO, sub: "Se cae." },
    { u: [{ p: colgado({ x: -235, y: 205 }), g: "normal", tensa: 1 }], v: { x: -290, y: 60, z: 1.6 }, t: ["Y LE SOBRABA", "FUERZA"], sub: "Y le sobraba fuerza." },
    { u: [suelta(-310, -60, 0.6)], v: { x: -350, y: -150, z: 1.5 }, t: ["OTRA VEZ"], sub: "Míralo otra vez.", rev: true },
    { u: [{ p: agarrado(0.26), g: "normal" }], v: CUERPO, t: ["¿QUÉ VA A", "CAMBIAR?"], sub: "¿Qué va a cambiar?" }] },
  { n: "Nuevo cierre, sin grito", d: "una prueba que haces tú solo", e: ["31 s", "33 s", "34 s", "36 s", "cierre"], f: [
    { u: [{ p: agarrado(0.45, { k: 1.65 / 1.78 }), g: "normal", q: "ella" }], v: CUERPO, t: ["PRUÉBALO", "CALENTANDO"], sub: "Pruébalo calentando." },
    { u: [{ p: agarrado(0.45, { k: 1.65 / 1.78 }), g: "esfuerzo", r: 0.6, q: "ella", hueco: 0.45 }], v: CUERPO, t: ["1 · CUÉLGATE", "DE FRENTE"], c: RO, sub: "Cuélgate de frente." },
    { u: [{ p: agarrado(0.2, { k: 1.65 / 1.78, gi: 1 }), g: "normal", q: "ella", hueco: 0.2 }], v: CUERPO, t: ["2 · GIRA", "LA CADERA"], c: VE, sub: "Ahora gira la cadera." },
    { u: [{ p: agarrado(0.2, { k: 1.65 / 1.78, gi: 1 }), g: "alivio", q: "ella" }], v: { ...MANO, y: MANO.y + 50, z: 3.4 }, t: ["¿LO NOTAS EN", "LOS DEDOS?"], sub: "¿Lo notas en los dedos?" },
    { u: [lejos(0.7, 1)], v: CARA, t: ["A QUIEN CULPA", "A SUS DEDOS"], sub: "Mándaselo a quien le echa la culpa a los dedos." }] },
];
export const HojaPalanca2: React.FC = () => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
  <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
  {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{(r.e ?? ["0 s", "1 s", "2 s", "3 s", "4–5 s"])[i]}</div></div>)}
</React.Fragment>)}</AbsoluteFill>;
