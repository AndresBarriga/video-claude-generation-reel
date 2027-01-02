// E155 · hoja de los 3 arranques (puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill, getInputProps } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Escena, type Cam, type O } from "../Tornillo/Escena";
import { cam, proy } from "../Tornillo/escena3d";
import { AMA, ExpresMini, ROJO, Rotulo, T, type Gesto3 } from "../Tornillo/comun";
import { Auto, CintaTela, Colgada, Corre, Humo, L, Maillon, OJAL, Ramal, Valle, ramales } from "./piezas";
type V = { c: Cam; cerca?: boolean; d?: number; que: "tela" | "maillon" | "expres"; coche?: number; ella?: { y: number; cara: Gesto3; cabeza?: number; mira?: [number, number] }; calor?: number; roto?: number; humo?: number; flechas?: boolean; chapas?: number[]; cota?: [number, number, string] };
type F = { v?: V; par?: [V, V]; t: string[]; col?: string; sub: string };
const Vista: React.FC<{ v: V }> = ({ v }) => { const { c } = v, q = proy(OJAL, c), ap = v.que === "maillon" ? 0.68 : v.que === "expres" ? 2.66 : L - 0.14, Y = q.y + ap * q.m;
  const o: O = { cam: c, roca: v.cerca ? { cerca: true } : {}, tornillo: {}, chapa: { giro: 0, claro: 0.9 }, cinta: v.que === "expres" }, r = v.coche ? null : ramales(c, ap, (x, y, m) => v.ella ? `M${x} ${y} L${x - 0.02 * m} ${y + 0.2 * m}` : `M${x} ${y} C${x - 0.06 * m} ${y + m * 0.6} ${x - 0.2 * m} ${y + m * 1.4} ${x - 0.3 * m} ${y + m * 4}`);
  return <><Valle d={v.d} /><Escena o={o} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    {v.chapas?.map((y) => { const b = proy([-0.05, y, 0], c); return <ExpresMini key={y} x={b.x} y={b.y} k={b.m} />; })}
    {v.ella && r && <Ramal d={r.b} w={q.m * 0.1} />}{v.ella && <Colgada c={c} {...v.ella} arriba={[q.x - 0.03 * q.m, Y]} />}
    {v.coche && <Auto x={q.x} y={Y + 0.16 * q.m} s={v.coche} />}
    {v.que === "tela" ? <CintaTela c={c} calor={v.calor} roto={v.roto} cuerda={v.ella || v.coche ? null : r} /> : v.que === "maillon" ? <Maillon c={c} cuerda={r ?? undefined} /> : null}
    {v.ella && v.que === "tela" && <Ramal d={`M${q.x - 0.03 * q.m} ${Y} l0 ${0.3 * q.m}`} w={q.m * 0.1} />}
    {v.cota && (() => { const [a, b, t] = v.cota, p = proy([0, a, 0], c), w = proy([0, b, 0], c), x = p.x + 4.5 * p.m, d = `M${x - 26} ${p.y} H${x + 26} M${x - 26} ${w.y} H${x + 26} M${x} ${p.y} V${w.y}`, y = (p.y + w.y) / 2; return <g strokeLinecap="round"><path d={d} stroke={T} strokeWidth={26} /><path d={d} stroke={AMA} strokeWidth={13} /><rect x={x - 92} y={y - 66} width={184} height={132} rx={26} fill={AMA} stroke={T} strokeWidth={10} /><text x={x} y={y + 32} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={90} fill={T}>{t}</text></g>; })()}
    {v.humo && <Humo x={q.x} y={Y - 0.1 * q.m} s={v.humo} />}{v.flechas && <><Corre x={q.x - 0.33 * q.m} y={Y + 0.5 * q.m} s={1.5} /><Corre x={q.x + 0.33 * q.m} y={Y + 0.5 * q.m} s={1.5} sube /></>}</svg></>; };
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
  {f.par ? <>{f.par.map((v, i) => <div key={i} style={{ position: "absolute", left: i * 544, top: 0, width: 536, height: 1920, overflow: "hidden" }}><div style={{ position: "absolute", left: -272, width: 1080, height: 1920 }}><Vista v={v} /></div></div>)}<div style={{ position: "absolute", left: 534, top: 0, width: 12, height: 1920, background: "#fff" }} /></> : <Vista v={f.v!} />}<Rotulo t={f.t} col={f.col} sub={f.sub} /></div>;
const MACRO = cam(34, 2.1, [-0.3, -2.2, 0]), MEDIO = cam(22, 21, [-3.1, -7.1, 0]), LEJOS = cam(20, 62, [-7, -14, 0]), CARA = cam(22, 15, [-2.9, -4.5, 0]), OJOS = cam(34, 4.6, [-0.35, -0.75, 0]);
const ELLA = (cara: Gesto3, mas = {}) => ({ y: -14, cara, mira: [-0.3, -2] as [number, number], ...mas });
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Aguanta un coche. Si te bajan, tres metros", d: "choque · «¿cómo que tres metros?»", f: [
    { v: { c: cam(24, 12.5, [-0.6, -3.5, 0]), que: "tela", coche: 5.7 }, t: ["AGUANTA", "UN COCHE"], sub: "Esta cinta de tela" },
    { v: { c: cam(20, 74, [-8, -14, 0]), d: -140, que: "tela", coche: 2.5 }, t: ["AGUANTA", "UN COCHE"], sub: "aguanta un coche." },
    { v: { c: MEDIO, que: "tela", ella: ELLA("duda") }, t: ["SI TE BAJAN", "CON ELLA"], sub: "Pero si te bajan con ella," },
    { v: { c: LEJOS, d: -160, que: "tela", ella: { y: -21, cara: "miedo", mira: [-0.3, -2] }, chapas: [-25, -38], cota: [-2.5, -32.5, "3 m"] }, t: ["PUEDE ROMPERSE", "EN 3 METROS"], col: ROJO, sub: "puede romperse en tres metros." },
    { v: { c: MACRO, cerca: true, que: "tela", flechas: true }, t: ["¿POR QUÉ?"], sub: "¿Por qué?" }] },
  { n: "B · La están bajando. Y algo se funde", d: "peligro · «¿aguantará hasta el suelo?»", f: [
    { v: { c: CARA, que: "tela", ella: { y: -12.6, cara: "chulo", mira: [-8, -9] }, calor: 0.9, humo: 0.9 }, t: ["LA ESTÁN", "BAJANDO"], sub: "La están bajando." },
    { v: { c: MACRO, cerca: true, que: "tela", calor: 1, humo: 2, flechas: true }, t: ["Y ESTO", "SE FUNDE"], col: ROJO, sub: "Y esto se está fundiendo." },
    { v: { c: LEJOS, d: -160, que: "tela", ella: { y: -18, cara: "chulo", mira: [-9, -20] }, calor: 1, humo: 0.35, chapas: [-29] }, t: ["Y FALTA", "MUCHO"], sub: "Y le falta media pared." },
    { v: { c: MACRO, cerca: true, que: "tela", calor: 0.8, roto: 0.75, humo: 1.6 }, t: ["QUEDAN", "UNOS HILOS"], col: ROJO, sub: "Quedan unos hilos." },
    { v: { c: CARA, que: "tela", ella: { y: -12.6, cara: "miedo", cabeza: -4, mira: [-0.3, -1.5] }, calor: 0.9, roto: 0.6, humo: 0.7 }, t: ["¿QUÉ HA", "HECHO MAL?"], sub: "¿Qué ha hecho mal?" }] },
  { n: "C · No llegas arriba. ¿Qué dejas?", d: "decision · «¿qué dejaría yo?»", f: [
    { v: { c: CARA, que: "expres", ella: { y: -12.6, cara: "duda", cabeza: -4, mira: [-0.3, -0.5] } }, t: ["NO LLEGAS", "ARRIBA"], sub: "No llegas arriba." },
    { v: { c: LEJOS, d: -160, que: "expres", ella: { y: -12, cara: "duda", mira: [-5, -40] }, chapas: [-22, -34] }, t: ["¿QUÉ DEJAS?"], sub: "Para bajar, algo dejas." },
    { par: [{ c: cam(34, 5, [-0.3, -0.85, 0]), cerca: true, que: "tela" }, { c: cam(34, 5, [-0.3, -0.85, 0]), cerca: true, que: "maillon" }], t: ["¿TELA", "O METAL?"], sub: "¿Una cinta o un maillón?" },
    { v: { c: OJOS, cerca: true, que: "tela" }, t: ["UNA PUEDE", "ROMPERSE"], col: ROJO, sub: "Una puede romperse en tres metros." },
    { v: { c: cam(34, 3.2, [-0.3, -0.7, 0]), cerca: true, que: "maillon" }, t: ["ELIGE"], sub: "Elige." }] },
];
export const HojaTela: React.FC = () => { const solo = (getInputProps() as any).solo as number[] | undefined;
  if (solo) return <AbsoluteFill><Cuadro f={FILAS[solo[0]].f[solo[1]]} /></AbsoluteFill>;
  return <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
    <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AMA, fontSize: 34 }}>· {r.d}</span></div>
    {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
  </React.Fragment>)}</AbsoluteFill>; };
