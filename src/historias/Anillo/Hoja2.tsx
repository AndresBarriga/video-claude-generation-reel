// E139 · hoja del gancho nuevo (24-dic): 0, 1, 2, 3 y 5 s. 2D trabajado; 3D solo en el enganche de cerca.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Escena } from "./Escena";
import { Clic, Diana as Diana3, GOLPE, L0, ORO as ORO3, PROF, camL } from "./comun";
import { AMIGA, Canto, camara, CO, Cuerpo, NOVATO, Roco, SombraPared, T, type V } from "./mundo2d";
type Cam = Parameters<typeof camara>[0];
export const Lienzo: React.FC<{ children: React.ReactNode; fondo?: string }> = ({ children, fondo = CO.lado }) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0, background: fondo }}>{children}</svg>;
const P0: V = [0, 3.55, 0.1];
const DEDOS = [24, 20, 30, 36, 10];
/** 0 s · desde arriba: la mano del anillo, enorme; él mira la mano; debajo, el vacío. */
export const DesdeArriba: React.FC<{ cam?: Partial<Cam> }> = ({ cam }) => {
  const C: Cam = { pos: [0.12, 4.42, 0.92], mira: [-0.07, 3.12, 0.29], f: 1270, ...cam }, c = camara(C), hip: V = [-0.17, 2.43, 0.4], k = { mD: [0.19, 1.04, -0.2] as V, mI: [-0.52, 0.72, 0.28] as V, pD: [0.36, -0.68, 0.32] as V, pI: [-0.26, -0.78, 0.1] as V, cara: [0.24, 0.86, 0.42] as V, rodD: [0.3, 0.2, 1] as V, rodI: [-0.5, 0.1, 0.8] as V };
  return <Lienzo><Roco c={c} ojo={C.pos} /><SombraPared c={c} o={hip} k={k} /><Canto c={c} p={P0} s={1.12} />
    <Cuerpo c={c} o={hip} k={k} t={NOVATO} g="miedo" sudor={3} ojos={[0.4, 0.8]} mD={{ u: [-0.04, 0.62, -0.78], s: [-1, 0, 0], dob: DEDOS, abre: 15, k: 1.75, anillo: true }} mI={{ u: [-0.55, 0.75, 0.35], s: [0.7, 0.6, 0], abre: 15, k: 1.4, iz: true }} /></Lienzo>;
};
/** 1 s · de lado: el tirón, entero, con la sala y su amiga debajo. */
export const DeLado: React.FC<{ cam?: Partial<Cam> }> = ({ cam }) => {
  const C: Cam = { pos: [2.3, 1.7, 4.5], mira: [-0.12, 2.5, 0.35], f: 2020, ...cam }, c = camara(C), hip: V = [-0.17, 2.42, 0.42], k = { mD: [0.19, 1.05, -0.2] as V, mI: [-0.6, 0.34, 0.3] as V, pD: [0.4, -0.7, 0.34] as V, pI: [-0.24, -0.8, 0.16] as V, cara: [0.5, 0.5, 0.65] as V, rodD: [0.3, 0.2, 1] as V, rodI: [-0.5, 0.1, 0.8] as V };
  return <Lienzo fondo="#EFE0C8"><Roco c={c} ojo={C.pos} sala /><SombraPared c={c} o={hip} k={k} /><Canto c={c} p={P0} />
    <Cuerpo c={c} o={hip} k={k} t={NOVATO} g="miedo" sudor={2} ojos={[0, 1]} incl={-7} mD={{ u: [-0.04, 0.72, -0.66], s: [-1, 0, 0], dob: DEDOS, abre: 13, k: 1.45, anillo: true }} mI={{ u: [-0.8, 0.2, 0.4], s: [0.3, 0.9, 0], abre: 13, iz: true }} />
    <Cuerpo c={c} o={[-1.02, 1.22, 1.15]} giro={-168} k={{ mD: [0.17, 0.72, 0.17], mI: [-0.17, 0.72, 0.17], pD: [0.14, -0.84, 0], pI: [-0.14, -0.84, 0], cara: [0.15, 0.5, 0.85], codoD: [1, -0.1, 0.2], codoI: [-1, -0.1, 0.2] }} t={AMIGA} g="miedo" ojos={[0, 1]} mD={{ u: [-0.5, 0.6, 0], s: [0, 0, 1] }} mI={{ u: [0.5, 0.6, 0], s: [0, 0, 1], iz: true }} /></Lienzo>;
};
/** 3 s · de frente: colgado, se mira el dedo y no lo ve claro. */
export const DeFrente: React.FC<{ cam?: Partial<Cam> }> = ({ cam }) => {
  const C: Cam = { pos: [0.32, 3.45, 2.5], mira: [0.17, 3.2, 0.3], f: 1800, ...cam }, c = camara(C), hip: V = [0.19, 2.42, 0.42], k = { mD: [0.42, 0.42, 0.26] as V, mI: [-0.19, 1.04, -0.2] as V, pD: [0.12, -0.84, 0.05] as V, pI: [-0.12, -0.84, 0.05] as V, cara: [-0.32, 0.42, 0.85] as V, codoD: [0.7, -0.9, 0.1] as V, codoI: [-0.4, 0, 0.5] as V };
  return <Lienzo><Roco c={c} ojo={C.pos} /><SombraPared c={c} o={hip} k={k} /><Canto c={c} p={[0, 3.62, 0.1]} s={1.15} />
    <Cuerpo c={c} o={hip} k={k} t={NOVATO} g="duda" ojos={[-0.7, 0.9]} incl={3} mD={{ u: [0.85, 0.42, 0.3], s: [0, 0.35, -0.9], dob: [4, 4, 6, 10, 10], abre: 16, k: 1.4, iz: true }} mI={{ u: [0.03, 0.93, -0.36], s: [-1, 0, 0], dob: [16, 12, 18, 24, 10], abre: 14, k: 1.6, anillo: true }} /></Lienzo>;
};
/** 5 s · la mano, entera, delante de la cara. */
export const DeCerca: React.FC<{ cam?: Partial<Cam>; children?: React.ReactNode }> = ({ cam, children }) => {
  const C: Cam = { pos: [0.02, 1.98, 3.45], mira: [0.02, 1.9, 1.6], f: 2350, ...cam }, c = camara(C), hip: V = [0.1, 1.2, 1.6], k = { mD: [0.36, -0.1, 0.1] as V, mI: [-0.17, 0.5, 0.56] as V, pD: [0.12, -0.84, 0.05] as V, pI: [-0.12, -0.84, 0.05] as V, cara: [-0.12, -0.06, 1] as V, codoI: [-0.8, -0.8, 0] as V };
  return <Lienzo><Roco c={c} ojo={C.pos} /><rect width={1080} height={1920} fill="#0A1018" opacity={0.42} />
    <Cuerpo c={c} o={hip} k={k} t={NOVATO} g="miedo" sudor={3} ojos={[-0.6, -0.4]} mD={{ u: [0.2, -1, 0], s: [0, 0, 1], iz: true }} mI={{ u: [-0.03, 1, 0.05], s: [-1, 0, 0], dob: [3, 2, 3, 5, 6], abre: 10, k: 1.6, anillo: true }} />{children}</Lienzo>;
};
const Marca: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = "#FFC83D" }) => <g fill="none"><circle cx={x} cy={y} r={r} stroke={T} strokeWidth={24} /><circle cx={x} cy={y} r={r} stroke={c} strokeWidth={12} /></g>;
const Rayas: React.FC<{ x: number; y: number; a: number[]; r0?: number; r1?: number }> = ({ x, y, a, r0 = 120, r1 = 190 }) => <g strokeLinecap="round">{[[T, 30], ["#FFC83D", 15]].map(([c, w]) => a.map((g, i) => { const q = (g * Math.PI) / 180; return <path key={`${c}${i}`} d={`M${x + Math.cos(q) * r0} ${y + Math.sin(q) * r0} L${x + Math.cos(q) * r1} ${y + Math.sin(q) * r1}`} stroke={c as string} strokeWidth={w as number} />; }))}</g>;
const Tit: React.FC<{ t: string[]; col?: string; sub: string; tam?: number }> = ({ t, col = "#FFC83D", sub, tam = 116 }) => <><div style={{ position: "absolute", top: 205, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1, WebkitTextStroke: `24px ${T}`, paintOrder: "stroke fill" }}>{t.map((x, i) => <div key={i} style={{ color: i === t.length - 1 ? col : "#fff" }}>{x}</div>)}</div><div style={{ position: "absolute", top: 1770, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 52, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "10px 30px" }}>{sub}</span></div></>;
const c3 = camL(PROF, GOLPE, 0.45);
const CUADROS: { s: string; e: React.ReactNode }[] = [
  { s: "0 s", e: <><DesdeArriba /><Lienzo fondo="none"><Rayas x={725} y={640} a={[-28, -4, 20]} r0={185} r1={262} /></Lienzo><Tit t={["SE TE ENGANCHA", "EL ANILLO"]} sub="Se te engancha" /></> },
  { s: "1 s", e: <><DeLado /><Tit t={["SE TE ENGANCHA", "EL ANILLO"]} sub="el anillo" /></> },
  { s: "2 s", e: <><Escena o={{ cam: c3, mano: "engancha", anillo: ORO3, tinta: 0.28, ...L0 }}>{() => <><Clic c={c3} k={0.45} z={1.2} /><Diana3 c={c3} m="engancha" /></>}</Escena><Tit t={["SE TE ENGANCHA", "EL ANILLO"]} sub="al caer." /></> },
  { s: "3 s", e: <><DeFrente /><Tit t={["¿TE QUEDAS", "COLGADO…"]} sub="¿Te quedas colgado…" /></> },
  { s: "5 s", e: <><DeCerca /><Tit t={["…O PIERDES", "EL DEDO?"]} col="#FF5A4F" sub="…o pierdes el dedo?" /></> },
];
const TEXTO: [string, string][] = [["0–5", "Se te engancha el anillo al caer. ¿Te quedas colgado… o pierdes el dedo?"], ["5–12", "En un laboratorio, de media, el dedo se perdió con dieciséis kilos. En otro, aguantó cincuenta. Tú pesas más."], ["12–18", "Colgado no te quedas: o se sale el anillo, o se rompe la piel, o pierdes el dedo."], ["18–22", "Y eso que, colgado de una mano, ese dedo ya carga unos diecisiete."], ["22–26", "Pero ahí tiran los tendones. El anillo solo tira de la piel."], ["26–28", "Así que fuera antes de escalar."], ["28–32", "O de silicona: el anillo bueno es el que se rompe."], ["32–36", "Mándaselo a quien acaba de empezar y aún lleva anillo."]];
export const HojaAnillo2: React.FC = () => <AbsoluteFill style={{ background: "#0E1420" }}>{CUADROS.map(({ s, e }, i) => <div key={i} style={{ position: "absolute", left: 20 + (i % 3) * 640, top: 20 + Math.floor(i / 3) * 1122, width: 620, height: 1102, overflow: "hidden", borderRadius: 22 }}><div style={{ transform: "scale(.5741)", transformOrigin: "0 0", width: 1080, height: 1920, position: "relative" }}>{e}</div><div style={{ position: "absolute", left: 16, top: 16, background: T, color: "#fff", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 38, padding: "4px 18px", borderRadius: 14 }}>{s}</div></div>)}
  <div style={{ position: "absolute", left: 1300, top: 1142, width: 620, height: 1102, background: "#18202E", borderRadius: 22, padding: "34px 32px", boxSizing: "border-box", color: "#fff", fontFamily: fuenteTexto }}><div style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 44, color: "#FFC83D", marginBottom: 20 }}>El texto entero (~36 s)</div>{TEXTO.map(([t, x], i) => <div key={i} style={{ display: "flex", gap: 18, marginBottom: 19 }}><div style={{ width: 86, flex: "none", fontWeight: 700, fontSize: 25, color: "#8FA3BD", paddingTop: 4 }}>{t}</div><div style={{ fontSize: 30.5, lineHeight: 1.25, fontWeight: i === 0 || i === 2 ? 700 : 500, color: i === 0 || i === 2 ? "#FFE3A0" : "#fff" }}>{x}</div></div>)}</div>
</AbsoluteFill>;
