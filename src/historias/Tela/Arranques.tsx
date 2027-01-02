// E155 · hoja de los 3 arranques (puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir. v3: la maniobra del maillón.
import React from "react";
import { AbsoluteFill, getInputProps } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Escena, type Cam, type O } from "../Tornillo/Escena";
import { cam, proy } from "../Tornillo/escena3d";
import { AMA, ExpresMini, ROJO, Rotulo, T, type Gesto3 } from "../Tornillo/comun";
import { Auto, CintaTela, Colgada, Corre, Humo, L, Maillon, OJAL, Ramal, Valle, ramales } from "./piezas";
type V = { c: Cam; cerca?: boolean; d?: number; que: "tela" | "maillon" | "expres" | "nada"; coche?: number; ella?: { y: number; cara: Gesto3; cabeza?: number; mira?: [number, number]; coge?: [number, number] }; calor?: number; roto?: number; humo?: number; flechas?: boolean; chapas?: number[]; cota?: [number, number, string]; mano?: any; /** sin seguro arriba: cuelga de la exprés de abajo */ cae?: number; sola?: boolean };
type F = { v?: V; par?: [V, V]; t: string[]; col?: string; sub: string };
const Vista: React.FC<{ v: V }> = ({ v }) => { const { c } = v, q = proy(OJAL, c), ap = v.que === "maillon" ? 0.68 : v.que === "expres" ? 2.66 : L - 0.14, Y = q.y + ap * q.m;
  const o: O = { cam: c, roca: v.cerca ? { cerca: true } : {}, tornillo: {}, chapa: { giro: 0, claro: 0.9 }, cinta: v.que === "expres", mano: v.mano }, r = v.coche || v.cae || v.sola ? null : ramales(c, ap, (x, y, m) => v.ella ? `M${x} ${y} L${x - 0.02 * m} ${y + 0.2 * m}` : `M${x} ${y} C${x - 0.06 * m} ${y + m * 0.6} ${x - 0.2 * m} ${y + m * 1.4} ${x - 0.3 * m} ${y + m * 4}`);
  return <><Valle d={v.d} /><Escena o={o} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    {v.ella && r && <Ramal d={r.b} w={q.m * 0.1} />}{v.ella && <Colgada c={c} {...v.ella} arriba={v.cae ? (() => { const b = proy([-0.3, v.cae - 2.6, 0], c); return [b.x, b.y] as [number, number]; })() : [q.x - 0.03 * q.m, Y]} />}
    {v.coche && <Auto x={q.x} y={Y + 0.16 * q.m} s={v.coche} />}
    {v.que === "expres" && !v.ella && r && <><Ramal d={r.b} w={q.m * 0.1} /><Ramal d={r.a} w={q.m * 0.1} /></>}
    {v.que === "tela" ? <CintaTela c={c} calor={v.calor} roto={v.roto} cuerda={v.ella || v.coche ? null : r} /> : v.que === "maillon" ? <Maillon c={c} cuerda={r ?? undefined} /> : null}
    {v.ella && v.que === "tela" && <Ramal d={`M${q.x - 0.03 * q.m} ${Y} l0 ${0.3 * q.m}`} w={q.m * 0.1} />}
    {v.chapas?.map((y) => { const b = proy([-0.05, y, 0], c); return <ExpresMini key={y} x={b.x} y={b.y} k={b.m} />; })}
    {v.cota && (() => { const [a, b, t] = v.cota, p = proy([0, a, 0], c), w = proy([0, b, 0], c), x = p.x + 4.5 * p.m, d = `M${x - 26} ${p.y} H${x + 26} M${x - 26} ${w.y} H${x + 26} M${x} ${p.y} V${w.y}`, y = (p.y + w.y) / 2; return <g strokeLinecap="round"><path d={d} stroke={T} strokeWidth={26} /><path d={d} stroke={AMA} strokeWidth={13} /><rect x={x - 92} y={y - 66} width={184} height={132} rx={26} fill={AMA} stroke={T} strokeWidth={10} /><text x={x} y={y + 32} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={90} fill={T}>{t}</text></g>; })()}
    {v.humo && <Humo x={q.x} y={Y - 0.1 * q.m} s={v.humo} />}{v.flechas && <><Corre x={q.x - 0.33 * q.m} y={Y + 0.5 * q.m} s={1.5} /><Corre x={q.x + 0.33 * q.m} y={Y + 0.5 * q.m} s={1.5} sube /></>}</svg></>; };
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
  {f.par ? <>{f.par.map((v, i) => <div key={i} style={{ position: "absolute", left: i * 544, top: 0, width: 536, height: 1920, overflow: "hidden" }}><div style={{ position: "absolute", left: -272, width: 1080, height: 1920 }}><Vista v={v} /></div></div>)}<div style={{ position: "absolute", left: 534, top: 0, width: 12, height: 1920, background: "#fff" }} /></> : <Vista v={f.v!} />}<Rotulo t={f.t} col={f.col} sub={f.sub} /></div>;
const MACRO = cam(34, 2.1, [-0.3, -2.2, 0]), MEDIO = cam(22, 21, [-3.1, -7.1, 0]), LEJOS = cam(20, 62, [-7, -14, 0]), CARA = cam(22, 15, [-2.9, -4.5, 0]), OJOS = cam(34, 4.6, [-0.35, -0.75, 0]);
const ELLA = (cara: Gesto3, mas = {}) => ({ y: -14, cara, mira: [-0.3, -2] as [number, number], ...mas });
const MANO = { pos: [-1.15, -2.0, -0.42], rot: [0, 180, -78], tipo: "puno", piel: "#DDA27A", manga: "#6C55B8" };
const TIRA: V = { c: cam(22, 15.5, [-3.6, -2.4, 0]), que: "expres", ella: { y: -8, cara: "miedo", cabeza: -2, mira: [-0.3, -1.3], coge: [-0.34, -1.55] } };
const AGARRA = cam(30, 4.3, [-0.45, -1.15, 0]), AB = [-25, -38];
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Cuelgas de esta. Y te la quieres llevar", d: "misterio · «¿cómo la quita sin caerse?»", f: [
    { v: TIRA, t: ["CUELGAS", "DE ESTA"], sub: "No llegas arriba." },
    { v: { c: AGARRA, cerca: true, que: "expres", mano: MANO }, t: ["CUELGAS", "DE ESTA"], sub: "Cuelgas de tu exprés." },
    { v: { c: LEJOS, d: -160, que: "expres", ella: { y: -14, cara: "miedo", mira: [-8, -45] }, chapas: AB }, t: ["Y TE LA", "QUIERES LLEVAR"], sub: "Y te la quieres llevar." },
    { par: [{ c: cam(20, 62, [-3.4, -18, 0]), d: -160, que: "nada", cae: -25, ella: { y: -38, cara: "miedo", mira: [-0.3, -10] }, chapas: AB }, { c: cam(34, 5.4, [-0.3, -1.05, 0]), cerca: true, que: "expres", sola: true }], t: ["¿CAES", "O LA PIERDES?"], col: ROJO, sub: "La quitas: caes. La dejas: la pierdes." },
    { v: TIRA, t: ["¿CÓMO", "LA SACAS?"], sub: "¿Cómo la sacas?" }] },
  { n: "B · No llegas arriba. ¿Cuál se queda?", d: "decision · «¿y cómo las cambio?»", f: [
    { v: { c: CARA, que: "expres", ella: { y: -12.6, cara: "miedo", cabeza: -4, mira: [-0.3, 8] } }, t: ["NO LLEGAS", "ARRIBA"], sub: "No llegas arriba." },
    { v: { c: LEJOS, d: -160, que: "expres", ella: { y: -14, cara: "duda", mira: [-8, -45] }, chapas: AB }, t: ["ALGO SE", "QUEDA AQUÍ"], sub: "Para bajar, algo se queda." },
    { par: [{ c: cam(34, 5.4, [-0.3, -1.05, 0]), cerca: true, que: "expres" }, { c: cam(34, 3.6, [-0.3, -0.35, 0]), cerca: true, que: "maillon" }], t: ["¿ESTA", "O ESTE?"], sub: "¿Tu exprés o un maillón?" },
    { v: { c: cam(34, 3.2, [-0.3, -0.35, 0]), cerca: true, que: "maillon" }, t: ["ESTE"], sub: "El maillón." },
    { v: { c: CARA, que: "expres", ella: { y: -12.6, cara: "duda", cabeza: -4, mira: [-0.3, -1.5] } }, t: ["PERO CUELGAS", "DE LA OTRA"], sub: "Pero cuelgas de la otra." }] },
  { n: "C · Todo tu peso cuelga de esto", d: "choque · «¿de algo tan pequeño?»", f: [
    { v: { c: cam(34, 2.5, [-0.3, -0.38, 0]), cerca: true, que: "maillon" }, t: ["TODO", "TU PESO"], sub: "Todo tu peso" },
    { v: { c: cam(22, 19, [-3.1, -4.6, 0]), que: "maillon", ella: { y: -12.4, cara: "duda", mira: [-0.3, -1] } }, t: ["CUELGA", "DE ESTO"], sub: "cuelga de esto." },
    { v: { c: LEJOS, d: -160, que: "maillon", ella: { y: -13, cara: "miedo", mira: [-8, -45] }, chapas: AB }, t: ["Y LO HAS", "PUESTO TÚ"], col: ROJO, sub: "Y lo has puesto tú." },
    { v: { c: cam(44, 1.7, [-0.3, -0.45, 0]), cerca: true, que: "maillon" }, t: ["¿ESTÁ", "BIEN PUESTO?"], sub: "¿Está bien puesto?" },
    { v: { c: cam(22, 15, [-2.9, -3.2, 0]), que: "maillon", ella: { y: -11, cara: "miedo", cabeza: -4, mira: [-0.3, -1] } }, t: ["ANTES DE", "QUITAR NADA"], sub: "Compruébalo antes de quitar nada." }] },
];
export const HojaTela: React.FC = () => { const solo = (getInputProps() as any).solo as number[] | undefined;
  if (solo) return <AbsoluteFill><Cuadro f={FILAS[solo[0]].f[solo[1]]} /></AbsoluteFill>;
  return <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
    <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AMA, fontSize: 34 }}>· {r.d}</span></div>
    {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
  </React.Fragment>)}</AbsoluteFill>; };
