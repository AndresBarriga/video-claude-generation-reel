// E156 · «Se va hacia atrás»: hoja de los 3 arranques (puerta 1) y el resto. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import type { Gesto } from "../Giro/Espalda";
import { Muneco, type Pos } from "../Sexta/Muneco";
import { Cam, Flecha, type Vista } from "../Sexta/comun";
import { T } from "../Sexta/mundo";
import { agarrado, aire, colgado, M, W } from "../Palanca/fisica";
import { AM, Cordada, Fondo, Roca, RO, Suelo, VE } from "../Palanca/Mundo";
const E2 = 1.65 / 1.78, META = 2.36;
const NINA = { top: "#F2C14E", topS: "#C08F22", piel: "#8A5A3C", pielS: "#673F28", malla: "#2C4A6E", mallaS: "#1C324D", pelo: "#1B1412", peloL: "#45332B" };
const TIO = { top: "#2E9E8F", topS: "#1E7267", piel: "#E8B894", pielS: "#C48B66", malla: "#4A3A55", mallaS: "#33273C", pelo: "#8A3F22", peloL: "#B8623A" };
/** Lanzado: cuerpo estirado junto a la pared. `m` = altura de la mano que sube (m, talla 1). */
const lanza = (k: number, m: number, sube = 1): Pos => { const e = (s: number, n: number) => { const p = W(s, n); return { x: p.x * k, y: p.y * k }; }; return {
  cad: e(0.98 + 0.16 * sube, 0.27), t: -27, mira: 90, nod: 26, mD: { ...e(m, 0.06), a: -10, ag: 0.35 }, mI: { ...e(1.66, 0.06), a: -4, ag: 1 }, pD: { ...e(0.24, 0.15), a: -28 }, pI: { ...e(0.3, 0.5), a: 20 }, codoD: { x: -0.5, y: 1 }, codoI: { x: -1, y: 0.4 }, rodD: { x: 1, y: -0.3 }, rodI: { x: 1, y: -0.3 } }; };
/** Cadera pegada, brazos doblados: tira solo de brazos. */
const pegado = (k: number): Pos => { const p = agarrado(0.2, { k }), c = W(0.97, 0.24); return { ...p, cad: { x: c.x * k, y: c.y * k }, t: -27, nod: 24, codoD: { x: -1, y: 0.7 }, codoI: { x: -1, y: 0.6 } }; };
type Q = "ella" | "el";
const Pared: React.FC<{ q: Q; p: Pos; v: Vista; g?: Gesto; r?: number; tensa?: number; cae?: number; f?: React.ReactNode }> = ({ q, p, v, g = "normal", r, tensa, cae, f }) => { const k = q === "ella" ? E2 : 1; return <Cam v={v}><Fondo /><Roca k={k} meta={META * k} /><Suelo /><Cordada q={q} p={p} g={g} r={r} tensa={tensa} cae={cae} ropa={q === "ella" ? NINA : TIO} />{f}</Cam>; };
/** Columpio de parque. `a` = grados (− = atrás, a la izquierda). */
const Columpio: React.FC<{ a: number; g?: Gesto; v: Vista; flecha?: boolean }> = ({ a, g = "normal", v, flecha }) => {
  const Ln = 900, r = (a * Math.PI) / 180, A = { x: Math.sin(r) * Ln, y: -1180 + Math.cos(r) * Ln }, en = (u: number, w: number) => ({ x: A.x + u * Math.cos(r) + w * Math.sin(r), y: A.y - u * Math.sin(r) + w * Math.cos(r) });
  const m = en(14, -215), s = en(-6, -34), pi = a < -5 ? [en(165, 150), en(190, 130)] : [en(150, 262), en(178, 250)];
  const p: Pos = { cad: s, t: -a * 0.3 - 4, mira: 90, nod: a < -5 ? 8 : -10, mD: { ...m, a: -a }, mI: { ...m, y: m.y - 14, a: -a }, pD: { ...pi[0], a: a < -5 ? 10 : 0 }, pI: { ...pi[1], a: a < -5 ? 10 : 0 }, codoD: { x: -1, y: 0.6 }, codoI: { x: -1, y: 0.4 }, rodD: { x: 1, y: -1 }, rodI: { x: 1, y: -1 } };
  return <Cam v={v}><rect x={-4000} y={-4000} width={8000} height={4010} fill="#F6CF9A" /><circle cx={420} cy={-820} r={210} fill="#FFE7B0" /><path d="M-4000 -330 Q-900 -560 -200 -380 T1400 -420 T4000 -300 V20 H-4000 Z" fill="#9CC48C" /><path d="M-4000 -140 Q-700 -270 200 -170 T4000 -190 V20 H-4000 Z" fill="#6FA66E" /><rect x={-4000} y={0} width={8000} height={3000} fill="#4F8A59" /><ellipse cx={0} cy={60} rx={430} ry={46} fill="#C79A63" />
    <path d="M-560 40 L-450 -1190 L-340 40 M560 40 L450 -1190 L340 40" stroke="#2C5B73" strokeWidth={30} fill="none" strokeLinejoin="round" /><path d="M-490 -1184 H490" stroke="#3A7896" strokeWidth={36} strokeLinecap="round" />
    <path d={`M0 -1180 L${A.x} ${A.y}`} stroke="#5E4634" strokeWidth={15} /><g transform={`translate(${A.x} ${A.y}) rotate(${-a})`}><rect x={-78} y={-9} width={156} height={24} rx={8} fill="#D9574A" /></g>
    <Muneco q="el" p={p} g={g} col={TIO} sinGorro calle />
    {flecha && <Flecha a={[A.x + 330, A.y - 130]} b={[A.x + 130, A.y - 60]} k={1} c={AM} z={v.z} w={20} />}</Cam>;
};
const atras = (k: number, d = 0.56) => agarrado(d, { k, ag: 1 }), V: Vista = { x: -330, y: -430, z: 1.3 }, ALTO: Vista = { x: -340, y: -470, z: 1.24 }, LZ: Vista = { x: -390, y: -500, z: 1.3 };
const fl = (k: number, d0: number, d1: number, c: string, s = 0.72) => { const a = W(s, d0), b = W(s, d1); return <Flecha a={[a.x * k, a.y * k]} b={[b.x * k, b.y * k]} k={1} c={c} z={1.3} w={20} />; };
const aro = (k: number) => { const p = W(META * k); return <circle cx={p.x - 8} cy={p.y} r={62} fill="none" stroke={AM} strokeWidth={13} />; };
type F = { m: React.ReactNode; t: string[]; c?: string; sub: string; rev?: boolean };
const COL: Vista = { x: 0, y: -430, z: 1.15 };
const FILAS: { n: string; d: string; e?: string[]; f: F[] }[] = [
  { n: "A · Se va hacia atrás", d: "choque · «¿por qué se aleja si quiere subir?»", f: [
    { m: <Pared q="ella" p={agarrado(0.24, { k: E2, gi: 0.6 })} v={V} f={aro(E2)} />, t: ["LA PRESA", "ESTÁ ARRIBA"], sub: "La presa está arriba." },
    { m: <Pared q="ella" p={atras(E2)} v={V} f={<>{aro(E2)}{fl(E2, 0.78, 1.15, AM)}</>} />, t: ["Y SE VA", "HACIA ATRÁS"], sub: "Y ella se va hacia atrás." },
    { m: <Pared q="ella" p={atras(E2, 0.6)} v={{ ...V, x: -360, y: -400, z: 1.5 }} />, t: ["Y SE VA", "HACIA ATRÁS"], sub: "Y ella se va hacia atrás." },
    { m: <Pared q="el" p={pegado(1)} g="esfuerzo" r={0.8} v={ALTO} f={aro(1)} />, t: ["ÉL TIRA", "DE BRAZOS"], sub: "Él tira de brazos.", c: RO },
    { m: <Pared q="el" p={lanza(1, 2.17, 0.5)} g="esfuerzo" r={1} v={{ ...LZ, z: 1.4 }} f={aro(1)} />, t: ["A UN", "PALMO"], sub: "Y se queda a un palmo.", c: RO }] },
  { n: "B · Columpio parado", d: "misterio · «¿qué tiene que ver con escalar?»", f: [
    { m: <Columpio a={0} g="esfuerzo" v={COL} />, t: ["ASÍ NO", "ARRANCA"], sub: "Así no arranca.", c: RO },
    { m: <Columpio a={4} g="esfuerzo" v={{ ...COL, z: 1.3 }} />, t: ["ASÍ NO", "ARRANCA"], sub: "Por mucho que tire.", c: RO },
    { m: <Columpio a={-26} v={{ ...COL, x: -260 }} flecha />, t: ["PRIMERO,", "ATRÁS"], sub: "Primero, hacia atrás." },
    { m: <Pared q="el" p={pegado(1)} g="esfuerzo" r={0.8} v={ALTO} f={aro(1)} />, t: ["Y AQUÍ LO", "OLVIDAS"], sub: "Y en la pared se te olvida.", c: RO },
    { m: <Pared q="el" p={lanza(1, 2.17, 0.5)} g="esfuerzo" r={1} v={{ ...LZ, z: 1.4 }} f={aro(1)} />, t: ["A UN", "PALMO"], sub: "Por eso te quedas a un palmo.", c: RO }] },
  { n: "C · A un palmo", d: "peligro · «¿qué le falta?»", f: [
    { m: <Pared q="el" p={lanza(1, 2.2, 0.5)} g="miedo" r={1} v={{ x: -450, y: -720, z: 2 }} />, t: ["A UN", "PALMO"], sub: "A un palmo.", c: RO },
    { m: <Pared q="el" p={aire({ x: -380, y: -170 })} g="miedo" r={0.8} cae={0.7} v={{ x: -400, y: -230, z: 1.45 }} />, t: ["OTRA VEZ", "AL AIRE"], sub: "Otra vez al aire.", c: RO },
    { m: <Pared q="el" p={colgado({ x: -235, y: 205 })} g="normal" tensa={1} v={{ x: -290, y: 60, z: 1.5 }} />, t: ["NO LE FALTA", "FUERZA"], sub: "Y no le falta fuerza." },
    { m: <Pared q="el" p={pegado(1)} g="esfuerzo" r={0.5} v={V} />, t: ["MIRA", "SU CADERA"], sub: "Mira su cadera.", rev: true },
    { m: <Pared q="ella" p={atras(E2)} v={V} f={fl(E2, 0.78, 1.15, VE)} />, t: ["Y AHORA,", "LA DE ELLA"], sub: "Y ahora, la de ella.", c: VE }] },
  { n: "Después", d: "igual en los tres", e: ["8 s", "12 s", "16 s", "19 s", "24 s"], f: [
    { m: <Columpio a={-26} v={{ ...COL, x: -260 }} flecha />, t: ["COMO UN", "COLUMPIO"], sub: "Un columpio tampoco arranca hacia delante." },
    { m: <Pared q="ella" p={atras(E2)} v={V} f={fl(E2, 0.78, 1.15, AM)} />, t: ["1 · BRAZOS", "ESTIRADOS"], sub: "Brazos estirados, cadera fuera." },
    { m: <Pared q="ella" p={pegado(E2)} v={V} f={fl(E2, 0.85, 0.42, VE)} />, t: ["2 · CADERA", "ADENTRO"], sub: "De golpe, adentro. Y empujan las piernas.", c: VE },
    { m: <Pared q="ella" p={lanza(E2, META - 0.03)} v={LZ} g="alivio" />, t: ["CASI", "NO PESAS"], sub: "Arriba, un instante, casi no pesas.", c: VE },
    { m: <Pared q="el" p={lanza(1, META - 0.03)} v={LZ} g="alivio" />, t: ["AHORA", "ÉL"], sub: "Ahora él.", c: VE }] },
];
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>{f.m}
  {f.rev && <AbsoluteFill style={{ background: "repeating-linear-gradient(0deg, rgba(255,255,255,.25) 0 5px, transparent 5px 36px)" }} />}
  <div style={{ position: "absolute", top: 200, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 118, lineHeight: 1.03, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.c ?? AM : "#fff" }}>{l}</div>)}</div>
  <div style={{ position: "absolute", top: 1640, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 48, color: "#fff", background: "rgba(20,27,38,.9)", borderRadius: 18, padding: "8px 26px" }}>{f.sub}</span></div>
</div>;
export const HojaColumpio: React.FC = () => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
  <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
  {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{(r.e ?? ["0 s", "1 s", "2 s", "3 s", "5 s"])[i]}</div></div>)}
</React.Fragment>)}</AbsoluteFill>;
void M;
