// E150 · segunda vuelta al arranque (1-ene): tres entradas sin el escalador asustado. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Cerca } from "./Cerca";
import { C_AMB, C_COR, Foco, MANGA_ELLA, Suelta } from "./Esc1";
import { Duda, EL, ELLA, FR, Rapelador, Silueta } from "./gente";
import { HX, Lejos, Mundo, PARED, Reunion, T, YR, type Vista } from "./mundo";
import { Picado } from "./Picado";
const cam = { pos: [0, 0, 1], mira: [0, 0, 0], f: 1000 } as any, RO = "#FF5A3C", VE = "#4CC38A";
/** Bocadillo: pan, jamón y lechuga; un bocado ya dado. */
export const Bocata: React.FC<{ x: number; y: number; r?: number; s?: number }> = ({ x, y, r = -14, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} strokeLinejoin="round"><path d="M-52 4 Q-58 -34 -16 -36 H34 Q62 -34 58 4 Z" fill="#E2A55A" stroke={T} strokeWidth={6} /><path d="M-30 -24 l12 -3 M-4 -27 l12 -2 M22 -25 l12 0" stroke="#F8D9A4" strokeWidth={5} strokeLinecap="round" /><path d="M-56 4 Q-44 16 -32 5 Q-20 17 -6 5 Q8 17 22 5 Q36 17 60 4 L58 13 H-54 Z" fill="#6DBB5A" stroke={T} strokeWidth={5} /><rect x={-54} y={11} width={112} height={11} rx={5} fill="#D9576A" stroke={T} strokeWidth={5} /><path d="M-54 22 H58 Q60 42 36 42 H-34 Q-56 42 -54 22 Z" fill="#CF8F47" stroke={T} strokeWidth={6} /></g>;
const Come = ({ v, duda = 1, foco = 0 }: { v: Vista; duda?: number; foco?: number }) => <Mundo v={v}><Rapelador x={HX} quien={ELLA} cara="risa" cabeza={6} torso={-20} cordino={4} respaldo={1} arriba={YR} kLio={0} lio={600} mA={[30, -226]} mB={[-22, -206]} kA={0.1} kB={0.1}><Bocata x={4} y={-240} r={-20} s={0.95} /><circle cx={30} cy={-222} r={21} fill={ELLA.piel} stroke={ELLA.pielSombra} strokeWidth={3} /><circle cx={-24} cy={-204} r={21} fill={ELLA.piel} stroke={ELLA.pielSombra} strokeWidth={3} /><Duda k={duda} /></Rapelador><Foco x={HX + FR[0]} y={250} r={95} k={foco} /></Mundo>;
const Cae = () => <Mundo v={{ x: 30, y: 300, z: 0.95 }}><Rapelador x={0} quien={EL} cara="miedo" cabeza={38} kLio={0} lio={600} arriba={-2400} /><Silueta x={-70} y={520} rot={-16} o={0.85} /></Mundo>;
const Manos = () => <><Picado h={29.9} gira={0.05} /><Cerca o={{ cam: { pos: [0, 0, 11], mira: [0, 0, 0] }, libres: true, ...MANGA_ELLA }} /></>;
const Arriba = ({ z = 1.02 }: { z?: number }) => <Mundo v={{ x: HX + 60, y: YR + 400, z }}><path d={`M${HX + 16} ${YR + 544} C${HX - 70} ${YR + 370} ${HX + 20} ${YR + 80} ${HX + PARED - 62} ${YR + 14}`} fill="none" stroke={T} strokeWidth={24} /><path d={`M${HX + 16} ${YR + 544} C${HX - 70} ${YR + 370} ${HX + 20} ${YR + 80} ${HX + PARED - 62} ${YR + 14}`} fill="none" stroke="#F2B632" strokeWidth={14} /><Rapelador x={HX} y={YR + 560} quien={ELLA} cara="normal" cabeza={38} cordino={3} kLio={0} arriba={YR + 20} fin={4200} /><Reunion x={HX + PARED - 62} y={YR} s={1.15} /></Mundo>;
const Tres = ({ mano = true }: { mano?: boolean }) => <><Lejos x={HX} y={-900} /><Cerca o={{ cam: mano ? C_AMB : C_COR, n: 3, aprieta: 0.05, mano: mano ? { k: 0.3, y: -1.5 } : undefined, aparato: 2.5, fase: 0.4, ...MANGA_ELLA }} /></>;
const F = (t: string[], col: string | undefined, sub: string, m: () => React.ReactNode, tam?: number) => ({ cam, t, col, sub, m, tam });
const FILAS: any = [
  { n: "1 · El bocadillo", d: "Choque. «¿Quién la está sujetando?»", f: [
    F(["NADIE SUJETA", "SU CUERDA"], undefined, "Nadie está sujetando su cuerda.", () => <Come v={{ x: HX + 50, y: 30, z: 1.5 }} />, 108),
    F(["NI ELLA"], undefined, "Ni ella.", () => <Come v={{ x: HX + 10, y: -160, z: 2.5 }} />),
    F(["A 30", "METROS"], RO, "Y está a treinta metros.", () => <Picado h={27} gira={0.1} />),
    F(["SI LO HACES TÚ,", "TE CAES"], RO, "Si lo haces tú, te caes.", () => <Cae />, 104),
    F(["¿QUÉ LLEVA", "AHÍ?"], undefined, "¿Qué lleva ahí?", () => <Come v={{ x: HX + 50, y: -60, z: 2.2 }} />)] },
  { n: "2 · Tus dos manos", d: "Misterio, en primera persona. «¿Y quién me aguanta?»", f: [
    F(["SIN", "MANOS"], undefined, "Mira: sin manos.", () => <Manos />),
    F(["¿QUIÉN TE", "AGUANTA?"], undefined, "¿Quién te aguanta?", () => <Come v={{ x: HX + 50, y: 30, z: 1.5 }} />),
    F(["SIN ESTO,", "TE CAES"], RO, "Sin esto, te caes.", () => <Cae />),
    F(["¿QUÉ", "LLEVA?"], undefined, "¿Qué lleva ahí?", () => <Come v={{ x: HX + 50, y: -60, z: 2.2 }} />),
    F(["UN", "PRUSIK"], "#35C9C1", "Un prusik.", () => <><Lejos x={HX} y={-500} /><Cerca o={{ cam: C_COR, n: 4, aprieta: 0.8, aparato: 9, ...MANGA_ELLA }} /></>)] },
  { n: "3 · Menos mal que lo probó", d: "Misterio. «¿Qué le falta?»", f: [
    F(["MENOS MAL", "QUE LO PROBÓ"], undefined, "Menos mal que lo probó.", () => <Tres />, 112),
    F(["AÚN ESTÁ", "ATADA"], VE, "Aquí, aún está atada.", () => <Arriba />),
    F(["DIEZ METROS", "MÁS ABAJO, NO"], RO, "Diez metros más abajo, no.", () => <Picado h={27} gira={0.1} />, 104),
    F(["LE FALTA", "UNA COSA"], undefined, "A este nudo le falta una cosa.", () => <Tres mano={false} />),
    F(["¿QUÉ", "ES?"], undefined, "¿Qué es?", () => <Tres mano={false} />)] },
];
const Cuadro: React.FC<{ q: any }> = ({ q }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>{q.m()}<div style={{ position: "absolute", top: 225, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: q.tam ?? 124, lineHeight: 1, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{q.t.map((l: string, i: number) => <div key={i} style={{ color: i === q.t.length - 1 ? q.col ?? "#FFC83D" : "#fff" }}>{l}</div>)}</div><div style={{ position: "absolute", top: 1480, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 58, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "8px 28px" }}>{q.sub}</span></div></div>;
export const HojaPrusik2: React.FC = () => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r: any, j: number) => <React.Fragment key={j}><div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: "#FFC83D", fontSize: 34 }}>· {r.d}</span></div>{r.f.map((q: any, i: number) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro q={q} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}</React.Fragment>)}</AbsoluteFill>;

/** Móvil visto de tres cuartos, con ella en la pantalla y el valle detrás. */
export const Movil: React.FC<{ x: number; y: number; r?: number; s?: number; flash?: number }> = ({ x, y, r = 10, s = 1, flash = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-27} y={-52} width={64} height={104} rx={12} fill="#0E1420" /><rect x={-34} y={-52} width={64} height={104} rx={12} fill="#2A3346" stroke={T} strokeWidth={5} /><rect x={-27} y={-44} width={50} height={88} rx={7} fill="#A9BCE6" /><path d="M-27 18 L-12 -2 L2 14 L12 2 L23 16 V37 Q23 44 16 44 H-20 Q-27 44 -27 37 Z" fill="#6C7BB0" /><path d="M-18 44 Q-18 20 0 20 Q17 20 17 44 Z" fill={ELLA.chaqueta} /><circle cy={6} r={14} fill={ELLA.piel} /><path d="M-16 4 Q-15 -14 0 -14 Q15 -14 16 4 Z" fill={ELLA.casco as string} /><path d="M-6 8 Q0 15 6 8" fill="none" stroke={T} strokeWidth={3} strokeLinecap="round" />{flash > 0 && <circle r={150} fill="#fff" opacity={0.35 * flash} />}</g>;
const Selfie = ({ v }: { v: Vista }) => <Mundo v={v}><Rapelador x={HX} quien={ELLA} cara="risa" cabeza={-2} cordino={4} respaldo={1} arriba={YR} mA={[112, -268]} mB={[-206, -236]} kB={1} aB={205}><Movil x={108} y={-322} r={12} s={1.25} /><circle cx={112} cy={-268} r={21} fill={ELLA.piel} stroke={ELLA.pielSombra} strokeWidth={3} /><Duda k={1} /></Rapelador></Mundo>;
const Deshace = ({ v }: { v: Vista }) => <Mundo v={v}><Rapelador x={HX} quien={ELLA} cara="normal" cabeza={56} cordino={4} respaldo={1} arriba={YR} recoge={1} kLio={1} mA={[-62, 26]} mB={[-132, 58]} kA={0.3} kB={0.3} aA={150} aB={30}><Duda k={1} /></Rapelador></Mundo>;
const Saluda = ({ v }: { v: Vista }) => <Mundo v={v}><Suelta f={0} b={1} a={1} duda={1} cara="risa" cabeza={0} kLio={1} /></Mundo>;
const TRES = [
  { n: "1 · Un selfi", q: F(["NADIE SUJETA", "SU CUERDA"], undefined, "Nadie está sujetando su cuerda.", () => <Selfie v={{ x: HX + 34, y: -6, z: 1.42 }} />, 108) },
  { n: "2 · Deshace el lío", q: F(["¿Y QUIÉN LA", "SUJETA A ELLA?"], undefined, "Las dos manos ocupadas. ¿Quién la sujeta?", () => <Deshace v={{ x: HX + 34, y: 14, z: 1.42 }} />, 108) },
  { n: "3 · Saluda a su compañero", q: F(["NADIE SUJETA", "SU CUERDA"], undefined, "Nadie está sujetando su cuerda.", () => <Saluda v={{ x: HX + 10, y: -6, z: 1.42 }} />, 108) },
];
export const HojaPrusik3: React.FC = () => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{TRES.map((r, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 640, top: 18 }}><div style={{ color: "#fff", fontSize: 42, fontWeight: 800, height: 66 }}>{r.n}</div><div style={{ width: 616, height: 1095, overflow: "hidden", borderRadius: 18 }}><div style={{ transform: "scale(.5704)", transformOrigin: "0 0" }}><Cuadro q={r.q} /></div></div></div>)}</AbsoluteFill>;
