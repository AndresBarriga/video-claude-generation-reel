// E138 · hoja de los 3 arranques (puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir; no son escenas.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import type { Postura } from "../Giro/Espalda";
import { Cabo, Clavo, Expres, T, type V } from "./Cabo";
import { Cuerpo } from "./Cuerpo";
import { Canto, Lado, Muro, PieGrande, type Cam } from "./Muro";
const C0 = { x: 0, y: 0 };
const P: Record<string, Postura> = {
  sube: { cadera: C0, incl: 3, manoD: { x: 96, y: -408 }, manoI: { x: -138, y: -318 }, pieD: { x: 128, y: 232 }, pieI: { x: -98, y: 322 }, codoD: 1, codoI: -1, mira: 1 },
  resbala: { cadera: { x: 0, y: 0 }, incl: -7, manoD: { x: 96, y: -408 }, manoI: { x: -138, y: -318 }, pieD: { x: 214, y: 306 }, pieI: { x: -98, y: 322 }, codoD: 1, codoI: -1, mira: 1, puntaD: 34 },
  unaMano: { cadera: C0, incl: 13, manoD: { x: 96, y: -408 }, manoI: { x: -262, y: -190 }, dirI: -150, pieD: { x: 176, y: 262 }, pieI: { x: -96, y: 366 }, codoD: 1, codoI: 1, mira: -1, puntaD: 62, puntaI: 58 },
};
const F: React.FC<{ x: number; y: number; s: number; children: React.ReactNode }> = ({ x, y, s, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
const Presas: React.FC = () => <><Canto x={96} y={-398} a={56} /><Canto x={-138} y={-308} a={52} s={-3} /><Canto x={134} y={238} a={52} s={2} /><Canto x={-104} y={328} a={52} /></>;
const suelta: V[] = [[26, 190], [-60, 470], [-28, 760], [-34, 1500]];
const SEG = (v?: boolean) => v ? "translate(-79 560)" : "translate(-44 545)";
/** Quien escala en su sitio, con las mismas presas, su seguro debajo y la cuerda pasando por él. */
const Via: React.FC<{ viejo?: boolean; seg?: boolean; children: React.ReactNode }> = ({ viejo, seg = true, children }) => <><Presas />{seg && <g transform={SEG(viejo)}>{viejo ? <Clavo s={0.72} grieta /> : <Expres s={0.72} />}</g>}{children}{seg && <g transform={SEG(viejo)}>{viejo ? <Clavo s={0.72} frente /> : <Expres s={0.72} frente />}</g>}</>;
/** Mitad hoy, mitad 1926: el mismo cuerpo partido por la línea. */
const Mitad: React.FC<{ x: number }> = ({ x }) => (<><clipPath id="cm-i"><rect x={-900} y={-1200} width={900 + x} height={3400} /></clipPath><clipPath id="cm-d"><rect x={x} y={-1200} width={1500} height={3400} /></clipPath>
  <g clipPath="url(#cm-i)"><Cuerpo p={P.sube} g="alivio" baja={suelta} /></g><g clipPath="url(#cm-d)"><Cuerpo p={P.sube} g="miedo" r={{ viejo: true }} baja={suelta} sudor /></g><path d={`M${x} -900 V1500`} stroke={T} strokeWidth={13} /><path d={`M${x} -900 V1500`} stroke="#fff" strokeWidth={7} /></>);
type Q = { t: string[]; col?: string; sub: string; e: React.ReactNode };
const M = (cam: Cam, h: React.ReactNode, o: { borde?: number; grieta?: number; cielo?: number } = {}) => <Muro cam={cam} {...o}>{h}</Muro>;
const dos = (z: number, cx: number, cy: number, r2: string) => M({ x: cx, y: cy, z }, <><F x={-265} y={0} s={1.18}><Via><Cuerpo p={P.sube} g="alivio" baja={suelta} /></Via></F><F x={265} y={0} s={1.18}><Via viejo><Cuerpo p={P[r2]} g="miedo" r={{ viejo: true }} baja={suelta} sudor /></Via></F></>);
const FILAS: { n: string; d: string; f: Q[] }[] = [
  { n: "A · Tú calientas. Él, al límite.", d: "comparación · «¿la misma vía?»", f: [
    { t: ["TÚ CALIENTAS", "ÉL, AL LÍMITE"], sub: "Tú, aquí, calientas.", e: dos(0.98, 0, -110, "sube") },
    { t: ["TÚ CALIENTAS", "ÉL, AL LÍMITE"], sub: "Él, aquí, está al límite.", e: dos(1.28, 160, -120, "resbala") },
    { t: ["MISMA VÍA", "CIEN AÑOS"], sub: "Y es la misma vía.", e: M({ x: 0, y: -130, z: 1.52 }, <><Presas /><Mitad x={3} /></>) },
    { t: ["¿LA SUBES", "CON LO SUYO?"], sub: "¿La subes con lo que llevaba él?", e: M({ x: 40, y: -60, z: 1.32 }, <Via viejo><Cuerpo p={P.sube} g="miedo" r={{ suela: true, atado: true }} baja={suelta} /></Via>, { borde: 330 }) },
    { t: ["FUERA LOS", "PIES DE GATO"], sub: "Fuera los pies de gato.", e: <Lado><PieGrande nuevo ang={-3} /></Lado> }] },
  { n: "B · ¿Tu 6a con esto?", d: "reto · «¿yo podría?»", f: [
    { t: ["¿TU 6a", "CON ESTO?"], sub: "¿Subirías tu 6a con esto?", e: <Lado><PieGrande ang={-2} /></Lado> },
    { t: ["¿TU 6a", "CON ESTO?"], sub: "Suela de cáñamo.", e: <Lado marcas={1}><g transform="translate(-70 96)"><PieGrande ang={-13} /></g></Lado> },
    { t: ["¿TU 6a", "CON ESTO?"], sub: "Como unas alpargatas.", e: M({ x: 50, y: -60, z: 1.3 }, <Via><Cuerpo p={P.resbala} g="miedo" r={{ suela: true }} baja={suelta} /></Via>, { borde: 340 }) },
    { t: ["Y SIN", "ARNÉS"], sub: "La cuerda, a la barriga.", e: M({ x: 0, y: -196, z: 2.02 }, <><Presas /><Cuerpo p={P.sube} g="miedo" r={{ suela: true, atado: true }} baja={suelta} /></>) },
    { t: ["ASÍ, HACE", "CIEN AÑOS"], sub: "Así se subía hace cien años.", e: M({ x: 40, y: 40, z: 1.12 }, <Via viejo><Cuerpo p={P.sube} g="esfuerzo" r={{ viejo: true }} baja={suelta} /></Via>, { borde: 380, grieta: -72 }) }] },
  { n: "C · Esto era un arnés", d: "peligro · «¿y si se cae?»", f: [
    { t: ["EN 1926, ESTO", "ERA UN ARNÉS"], sub: "En 1926, esto era un arnés.", e: M({ x: 70, y: -150, z: 1.75 }, <><Presas /><Cuerpo p={P.resbala} g="miedo" r={{ viejo: true }} baja={suelta} sudor /><g transform="translate(-218 -40)" strokeLinejoin="round"><path d="M0 -15 H78 V-38 L134 0 L78 38 V15 H0 Z" fill="#FFC83D" stroke={T} strokeWidth={8} /></g></>, { borde: 232, cielo: 260 }) },
    { t: ["EN 1926, ESTO", "ERA UN ARNÉS"], sub: "Una cuerda a la barriga.", e: M({ x: 130, y: 60, z: 1.06 }, <Via viejo><Cuerpo p={P.resbala} g="miedo" r={{ viejo: true }} baja={suelta} sudor /></Via>, { borde: 262, cielo: 420 }) },
    { t: ["Y ESTO,", "UNA CHAPA"], sub: "Un clavo en una grieta.", e: M({ x: 40, y: 0, z: 1 }, <g transform="translate(-10 -170)"><Clavo s={3.3} /><Cabo w={52} p={[[520, -1000], [430, -420], [270, 60], [176, 300], [150, 480], [120, 760], [150, 1100], [110, 1600]]} /><Clavo s={3.3} frente /></g>, { grieta: -10 }) },
    { t: ["¿Y SI", "SE CAE?"], sub: "¿Y si se cae?", e: M({ x: 60, y: -20, z: 1.26 }, <Via viejo><Cuerpo p={P.unaMano} g="miedo" r={{ viejo: true }} baja={suelta} sudor /></Via>, { borde: 262, cielo: 340 }) },
    { t: ["AQUÍ, TÚ", "CALIENTAS"], col: "#5AD08C", sub: "Pues aquí, tú, calientas.", e: M({ x: 60, y: -20, z: 1.26 }, <Via><Cuerpo p={P.sube} g="alivio" baja={suelta} /></Via>, { borde: 262, cielo: 340 }) }] },
];
const Cuadro: React.FC<{ q: Q }> = ({ q }) => (<div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", background: "#CFAE8C" }}>{q.e}
  <div style={{ position: "absolute", top: 215, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 112, lineHeight: 1, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{q.t.map((x, i) => <div key={i} style={{ color: i ? q.col ?? "#FFC83D" : "#fff" }}>{x}</div>)}</div>
  <div style={{ position: "absolute", top: 1480, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 58, color: "#fff", background: "rgba(20,27,38,.9)", borderRadius: 18, padding: "12px 30px" }}>{q.sub}</span></div></div>);
export const HojaCien: React.FC = () => (<AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
  <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: "#FFC83D", fontSize: 34 }}>· {r.d}</span></div>
  {r.f.map((q, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro q={q} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}</React.Fragment>)}</AbsoluteFill>);
/** Un fotograma a tamaño real, para revisar el dibujo. */
export const CuadroCien: React.FC<{ j: number; i: number }> = ({ j, i }) => <Cuadro q={FILAS[j].f[i]} />;
