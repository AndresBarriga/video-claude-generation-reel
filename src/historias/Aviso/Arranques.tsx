// E151 · hoja de los 3 arranques (puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir; no son escenas del vídeo.
// Reutiliza la roca, el tornillo y la chapa a escala de E141 (Tornillo), con otra persona y otro paisaje (cañón al atardecer).
import React from "react";
import { AbsoluteFill, getInputProps } from "remotion";
import { fuenteTitulo } from "../../tema";
import type { Aspecto } from "../../piezas/Rasgos";
import { Escena, type Cam, type O } from "../Tornillo/Escena";
import { cam, proy } from "../Tornillo/escena3d";
import { AMA, EnPared, Foco, Rotulo, SUBE, T, type Gesto3, type Pose } from "../Tornillo/comun";
export const IVO: Aspecto = { chaqueta: "#E3A32B", chaquetaSombra: "#A8741A", pantalon: "#3B3F55", casco: null, pelo: "#1E1512", peinado: "rizado", piel: "#8F5B3C", pielSombra: "#6E432B", manos: "piel" };
export const NOA: Aspecto = { chaqueta: "#5B7FC7", chaquetaSombra: "#3E5A96", pantalon: "#4A3B45", casco: null, pelo: "#B5532A", peinado: "coleta", piel: "#EBC09C", pielSombra: "#C79670", manos: "piel" };
/** Cañón al atardecer, con el río muy abajo. */
const Canon: React.FC<{ d?: number }> = ({ d = 0 }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
  <defs><linearGradient id="ca" x2="0" y2="1"><stop stopColor="#4B4E8C" /><stop offset=".55" stopColor="#E58A6B" /><stop offset="1" stopColor="#FFD79A" /></linearGradient></defs>
  <rect width={1080} height={1000} fill="url(#ca)" /><g transform={`translate(0 ${d})`}><circle cx={250} cy={720} r={78} fill="#FFF0C4" />
    <path d="M-20 800 H130 L160 730 H330 L360 790 H520 L560 700 H760 L800 780 H1100 V2600 H-20 Z" fill="#C4705E" /><path d="M-20 930 H90 L130 860 H270 L330 980 H620 L660 900 H860 L900 960 H1100 V2600 H-20 Z" fill="#9C5156" />
    <path d="M-20 1120 H180 L240 1040 H400 L470 1180 H740 L800 1090 H1100 V2600 H-20 Z" fill="#743F52" /><path d="M-20 1000 H120 M150 905 H280 M680 945 H850 M-20 1190 H210 M260 1100 H410 M810 1150 H1100" stroke="#fff" strokeOpacity={0.16} strokeWidth={12} />
    <path d="M-20 1420 L220 1350 L420 1480 L700 1400 L1100 1470 V2600 H-20 Z" fill="#4C3148" /><path d="M420 1480 Q520 1580 380 1680 T470 1900 T400 2600" stroke="#7E86B8" strokeWidth={26} fill="none" /></g></svg>;
/** Chorretones de óxido que bajan del tornillo por la roca. */
const Chorro: React.FC<{ c: Cam; k?: number }> = ({ c, k = 1 }) => { const q = proy([-0.01, -0.2, 0.1], c), m = q.m; return <><defs>{["#C98452", "#A95F34"].map((q2, i) => <linearGradient key={i} id={`ox${i}`} x2="0" y2="1"><stop stopColor={q2} stopOpacity=".2" /><stop offset=".12" stopColor={q2} stopOpacity=".9" /><stop offset="1" stopColor={q2} stopOpacity="0" /></linearGradient>)}</defs>
  <filter id="oxb" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation={Math.min(12, m * 0.02)} /></filter><g style={{ mixBlendMode: "multiply" }} filter="url(#oxb)">{[[-0.1, 0.7, 0.13, 0.1], [-0.03, 1.1, 0.14, 0.09], [0.035, 0.85, 0.13, 0.08], [0.09, 1.35, 0.12, 0.06], [0.145, 0.6, 0.1, 0.05]].map(([x, l, W, y0], i) => { const X = q.x + x * m, Y = q.y + (y0 - 0.075) * m, L = l * m * k, a = W * m, z = (i % 2 ? 1 : -1) * 0.035 * m; return <path key={i} d={`M${X} ${Y} C${X + a} ${Y + L * 0.08} ${X + a * 0.7 + z} ${Y + L * 0.5} ${X + z * 1.8} ${Y + L} C${X - a * 0.5 + z} ${Y + L * 0.5} ${X - a} ${Y + L * 0.08} ${X} ${Y} Z`} fill={`url(#ox${i % 2})`} />; })}</g></>; };
type F = { o: O; d?: number; chorro?: boolean; p?: { pose?: Pose; cara: Gesto3; mira?: [number, number]; ultima?: number; asp?: Aspecto; gatos?: string }; foco?: number[]; t: string[]; col?: string; sub: string; par?: [Sub, Sub]; };
type Sub = { o: O; p?: F["p"]; d?: number };
const Capa: React.FC<{ s: Sub & { chorro?: boolean; foco?: number[] } }> = ({ s }) => { const c = s.o.cam; return <><Canon d={s.d} /><Escena o={s.o} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{s.chorro && <Chorro c={c} />}{s.p && <EnPared c={c} p={s.p.pose ?? COGE} cara={s.p.cara} mira={s.p.mira} ultima={s.p.ultima} asp={s.p.asp ?? IVO} gatos={s.p.gatos ?? "#D8503C"} />}{s.foco && <Foco c={c} p={s.foco} r={s.foco[3] ?? 0.3} k={1} />}</svg></>; };
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
  {f.par ? f.par.map((s, i) => <div key={i} style={{ position: "absolute", left: i * 544, top: 0, width: 536, height: 1920, overflow: "hidden" }}><div style={{ position: "absolute", left: -272, width: 1080, height: 1920 }}><Capa s={s} /></div></div>) : <Capa s={f} />}
  {f.par && <div style={{ position: "absolute", left: 534, top: 0, width: 12, height: 1920, background: "#fff" }} />}<Rotulo t={f.t} col={f.col} sub={f.sub} /></div>;
// --- el seguro malo: óxido, rosca muy fuera y cinta puesta; y el sano
const ROSCA = { saca: 0.2, tuerca: -0.2 };
const MALO = { tornillo: { ...ROSCA, oxt: 1 }, chapa: { giro: 0, oxido: 0.9 } }, SANO = { tornillo: {}, chapa: { giro: 0, claro: 0.7 } }, FUERA = { tornillo: ROSCA, chapa: { giro: 0, claro: 0.7 } };
/** C: ni sana ni podrida, para que haya que decidir */
const DUDOSA = { tornillo: { saca: 0.11, tuerca: -0.11 }, chapa: { giro: 0, oxido: 0.28, claro: 0.5 } };
const COGE: Pose = { ...SUBE, dedo: undefined, A: [-0.62, -2.75], cierraA: 1 }, QUIETO: Pose = { ...SUBE, dedo: undefined, A: [-0.3, -4.2], cierraA: 1, B: [-0.15, -6.4] };
const MED = (alto = 9.6, y = -1.5): Cam => cam(24, alto, [-1.15, y, 0]), CER = (g: number, a: number, m: number[]) => cam(g, a, m);
const ROCA = { cerca: true };
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Esta chapa te está avisando", d: "misterio · «¿de qué me avisa?»", f: [
    { o: { cam: CER(30, 3.3, [-0.42, -0.5, 0]), roca: ROCA, ...MALO, cinta: true, mano: { pos: [-1.15, -1.75, -0.42], rot: [0, 180, -78], tipo: "puno", piel: "#8F5B3C", manga: "#E3A32B" } }, d: -60, chorro: true, t: ["TE ESTÁ", "AVISANDO"], sub: "Esta chapa" },
    { o: { cam: MED(7, -1.15), roca: {}, ...MALO, cinta: true }, chorro: true, p: { cara: "miedo" }, t: ["TE ESTÁ", "AVISANDO"], sub: "te está avisando." },
    { o: { cam: cam(17, 36, [-3.1, -7.4, 0]), roca: {}, ...MALO, cinta: true }, d: -170, p: { cara: "miedo", ultima: -17.1 }, t: ["Y TE VAS", "A COLGAR"], sub: "Y te vas a colgar." },
    { o: { cam: CER(48, 1.7, [-0.2, -0.05, 0]), roca: ROCA, ...MALO, cinta: true }, chorro: true, t: ["¿QUÉ TE ESTÁ", "DICIENDO?"], sub: "¿Qué te está diciendo?" },
    { o: { cam: MED(7, -1.0), roca: {}, ...MALO, cinta: true }, chorro: true, p: { cara: "duda", pose: QUIETO }, foco: [-0.1, -0.1, 0, 0.75], t: ["LÉELA", "ANTES"], sub: "Léela antes." }] },
  { n: "B · Dos chapas. Una te avisa", d: "comparacion · «¿cuál de las dos?»", f: [
    { o: { cam: MED() }, par: [{ o: { cam: MED(15, -2.4), roca: {}, ...SANO, cinta: true }, p: { cara: "chulo", asp: NOA, gatos: "#2FA7B8" } }, { o: { cam: MED(15, -2.4), roca: {}, ...FUERA, cinta: true }, p: { cara: "chulo" } }], t: ["DOS CHAPAS"], sub: "Dos chapas." },
    { o: { cam: MED() }, par: [{ o: { cam: CER(40, 3.2, [-0.15, -0.2, 0]), roca: ROCA, ...SANO, cinta: true } }, { o: { cam: CER(40, 3.2, [-0.15, -0.2, 0]), roca: ROCA, ...FUERA, cinta: true } }], t: ["UNA TE ESTÁ", "AVISANDO"], sub: "Una te está avisando." },
    { o: { cam: MED() }, par: [{ o: { cam: CER(40, 2.4, [-0.15, -0.1, 0]), roca: ROCA, ...SANO, cinta: true } }, { o: { cam: CER(40, 2.4, [-0.15, -0.1, 0]), roca: ROCA, ...FUERA, cinta: true } }], t: ["¿CUÁL?"], sub: "¿Cuál?" },
    { o: { cam: MED() }, par: [{ o: { cam: cam(17, 40, [-3.2, -7.4, 0]), roca: {}, ...SANO, cinta: true }, d: -170, p: { cara: "miedo", ultima: -17.1, asp: NOA, gatos: "#2FA7B8" } }, { o: { cam: cam(17, 40, [-3.2, -7.4, 0]), roca: {}, ...FUERA, cinta: true }, d: -170, p: { cara: "miedo", ultima: -17.1 } }], t: ["LOS DOS VAN", "A COLGARSE"], sub: "Los dos van a colgarse." },
    { o: { cam: MED() }, par: [{ o: { cam: MED(13, -2), roca: {}, ...SANO, cinta: true }, p: { cara: "duda", asp: NOA, gatos: "#2FA7B8", pose: QUIETO } }, { o: { cam: MED(13, -2), roca: {}, ...FUERA, cinta: true }, p: { cara: "duda", pose: QUIETO } }], t: ["MIRA EL", "TORNILLO"], sub: "Mira el tornillo." }] },
  { n: "C · ¿Te cuelgas o te bajas?", d: "decision · «¿qué haría yo?»", f: [
    { o: { cam: CER(30, 3.3, [-0.42, -0.5, 0]), roca: ROCA, ...DUDOSA, cinta: true, mano: { pos: [-1.15, -1.75, -0.42], rot: [0, 180, -78], tipo: "puno", piel: "#8F5B3C", manga: "#E3A32B" } }, d: -60, t: ["VAS", "CANSADO"], sub: "Vas cansado." },
    { o: { cam: MED(7, -1.15), roca: {}, ...DUDOSA, cinta: true }, p: { cara: "miedo" }, t: ["Y LA CHAPA", "ESTÁ ASÍ"], sub: "Y la chapa" },
    { o: { cam: CER(44, 1.9, [-0.2, -0.08, 0]), roca: ROCA, ...DUDOSA, cinta: true }, t: ["Y LA CHAPA", "ESTÁ ASÍ"], sub: "está así." },
    { o: { cam: cam(17, 36, [-3.1, -7.4, 0]), roca: {}, ...DUDOSA, cinta: true }, d: -170, p: { cara: "miedo", ultima: -17.1, mira: [-1.2, -17] }, t: ["¿TE CUELGAS", "O TE BAJAS?"], sub: "¿Te cuelgas," },
    { o: { cam: MED(7, -1.0), roca: {}, ...DUDOSA, cinta: true }, p: { cara: "duda", pose: QUIETO }, t: ["¿TE CUELGAS", "O TE BAJAS?"], sub: "o te bajas?" }] },
];
export const HojaAviso: React.FC = () => { const solo = (getInputProps() as any).solo as number[] | undefined;
  if (solo) return <AbsoluteFill><Cuadro f={FILAS[solo[0]].f[solo[1]]} /></AbsoluteFill>;
  return <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
    <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AMA, fontSize: 34 }}>· {r.d}</span></div>
    {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
  </React.Fragment>)}</AbsoluteFill>; };
