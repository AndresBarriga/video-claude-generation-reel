// «La sexta chapa también es suelo» (E136): el arranque elegido (A) y cinco momentos del desarrollo, con los muñecos nuevos. Antes de animar.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { AM, AZU, Barras, Escena, RO, T, TRAMOS, Tramo, VE, Vertigo, type Esc } from "./mundo";
import { CH, CHAPA, FALLA, NUDO, SUELO, TOCA, X0, XC, Y, aire, aseSube, cuelga } from "./poses";
type F = { s: string; t: string[]; col?: string; x?: number; y?: number; tam?: number; sub: string; z?: [number, number, number]; e?: Esc; solo?: React.ReactNode; mas?: React.ReactNode };
const Eti: React.FC<{ x: number; y: number; t: string; c: string; o?: string; tam?: number }> = ({ x, y, t, c, o = T, tam = 58 }) => <div style={{ position: "absolute", left: x - 500, top: y, width: 1000, display: "flex", justifyContent: "center" }}><span style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1.1, color: o, background: c, border: `6px solid ${T}`, borderRadius: 20, padding: "6px 24px 9px", whiteSpace: "nowrap" }}>{t}</span></div>;
const TODO: [number, number, number] = [400, Y(4.72), 0.43], enY = (y: number, z = TODO) => 960 + (y - z[1]) * z[2], enX = (x: number, z = TODO) => 540 + (x - z[0]) * z[2];
const Marca: React.FC<{ a: [number, number]; b: [number, number]; c?: string; w?: number }> = ({ a, b, c = "#fff", w = 9 }) => <g fill="none" strokeLinecap="round">{[T, c].map((k, i) => <path key={k} d={`M${a[0]} ${a[1]} L${b[0]} ${b[1]} M${a[0] - 20} ${a[1]} h40 M${b[0] - 20} ${b[1]} h40`} stroke={k} strokeWidth={w + (i ? 0 : 10)} />)}</g>;
const num = (i: number, x = 175, dy = 0) => <Eti key={i} x={x} y={enY((Y(TRAMOS[i].a) + Y(TRAMOS[i].b)) / 2) - 44 + dy} t={TRAMOS[i].m} c={TRAMOS[i].c} o={TRAMOS[i].o} tam={64} />;
const ZC: [number, number, number] = [430, SUELO - 330, 1.42], ZM: [number, number, number] = [430, SUELO - 370, 1.3];
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "Arranque", d: "segundos 0 a 5", f: [
    { s: "0 s", t: ["SEXTA", "CHAPA"], col: AM, x: 285, y: 330, tam: 108, sub: "Sexta chapa.", solo: <Vertigo p={CHAPA} />, mas: <Eti x={150} y={1090} t="7 m" c="#fff" tam={84} /> },
    { s: "1 s", t: ["DEL SUELO", "NI TE ACUERDAS"], col: VE, x: 372, y: 1050, tam: 78, sub: "Del suelo ya ni te acuerdas.", solo: <g transform="translate(-196 -70) scale(1.26)"><Vertigo p={CHAPA} g="alivio" marcas={false} /></g> },
    { s: "2 s", t: ["Y EL PIE", "SE TE VA"], col: RO, x: 330, y: 270, sub: "Y se te va un pie.", z: [470, Y(7.82), 1.12], e: { p: FALLA, g: "miedo", lazo: [X0 - 88, Y(NUDO) - 214] } },
    { s: "3 s", t: ["¿HASTA", "DÓNDE?"], col: AM, x: 290, y: 330, sub: "¿Hasta dónde caes?", z: TODO, e: { p: aire(6.0), g: "miedo", mano: false, w: 13 } },
    { s: "5 s", t: ["SUMA"], col: AM, x: 290, y: 330, tam: 130, sub: "Suma. Has sacado cuerda…", z: TODO, e: { p: aire(5.05), g: "miedo", mano: false, w: 13, fondo: <Barras x={-150} v={[1, 0, 0]} /> }, mas: num(0) }] },
  { n: "Desarrollo", d: "con el zoom a la cuerda floja", f: [
    { s: "10 s", t: ["BAJA 1 m", "Y SUBE 1 m"], col: AM, x: 540, y: 270, tam: 100, sub: "Cuerda floja hasta el suelo: dos más.", z: ZC, e: { p: CHAPA, luz: AM, fondo: <><Marca a={[565, SUELO - 376]} b={[565, SUELO - 6]} c={AM} /></> }, mas: <Eti x={enX(565, ZC) } y={enY(SUELO - 215, ZC)} t="+2 m" c={AM} tam={70} /> },
    { s: "14 s", t: ["ESTIRA", "Y ELLA SUBE"], col: RO, x: 400, y: 300, tam: 96, sub: "Lo que estira y lo que sube.", z: [330, Y(2.35), 0.72], e: { p: aire(2.5, 520), g: "miedo", e: aseSube(150), ge: "miedo", c: 0, mano: false, w: 11 } },
    { s: "18 s", t: ["PUEDES", "LLEGAR"], col: RO, x: 320, y: 330, sub: "Siete. Y estás a siete.", z: TODO, e: { p: TOCA, g: "miedo", e: aseSube(240), ge: "miedo", c: 0, mano: false, w: 13, fondo: <Barras x={-150} /> }, mas: <>{[0, 1, 2].map((i) => num(i, 175, 0))}</> },
    { s: "36 s", t: ["SIN CUERDA", "FLOJA"], col: VE, x: 330, y: 300, tam: 100, sub: "Sin la cuerda floja, tampoco llegas.", z: TODO, e: { p: cuelga(2.62), g: "alivio", e: aseSube(110), c: 0, mano: false, w: 13, fondo: <><Tramo x={-150} a={7.05} b={4.05} c={AZU} /><Tramo x={-150} a={4.05} b={2.05} c={RO} /><Tramo x={-150} a={2.05} b={0} c={VE} hueco /></> }, mas: <><Eti x={175} y={enY(Y(5.55)) - 44} t="3 m" c={AZU} o="#fff" tam={64} /><Eti x={175} y={enY(Y(3.05)) - 44} t="2 m" c={RO} o="#fff" tam={64} /><Eti x={175} y={enY(Y(1.05)) - 44} t="2 m" c={VE} tam={64} /></> },
    { s: "43 s", t: ["QUE NO BAJE", "DEL ARNÉS"], col: VE, x: 440, y: 280, tam: 98, sub: "Luego, que no te baje del arnés.", z: ZM, e: { p: CHAPA, c: 0.04, luz: VE, fondo: <path d={`M${X0 - 470} ${SUELO - 340} H${X0 - 6}`} stroke={VE} strokeWidth={9} strokeDasharray="26 18" /> } }] },
];
const Cuadro: React.FC<{ f: F }> = ({ f }) => (
  <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{f.solo ?? <g transform={`translate(540 960) scale(${f.z![2]}) translate(${-f.z![0]} ${-f.z![1]})`}><Escena {...f.e!} /></g>}</svg>
    <div style={{ position: "absolute", top: f.y ?? 262, left: (f.x ?? 540) - 540, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: f.tam ?? 112, lineHeight: 1.02, color: "#fff", WebkitTextStroke: `20px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col : undefined }}>{l}</div>)}</div>
    {f.mas}
    <div style={{ position: "absolute", top: 1790, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 54, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "10px 28px" }}>{f.sub}</span></div>
  </div>);
export const HojaSexta: React.FC = () => { void AZU; void CH; void XC; return (
  <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
    {FILAS.map((r, j) => <React.Fragment key={j}>
      <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
      {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>{f.s}</div></div>)}
    </React.Fragment>)}
  </AbsoluteFill>); };
