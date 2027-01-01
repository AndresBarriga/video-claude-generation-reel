// E153 · arranques v2 (1-ene, Andrés: «muy rápido y dinámico», «cambiar escenario»): en la roca, quien asegura de frente y mirándote a ti (tú escalas). Un fallo por segundo.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Cuerpo3 } from "../Altos/Cuerpo3";
import type { Pose, V3 } from "../Altos/esqueleto";
import type { Gesto } from "../Giro/Espalda";
import { Cuadro } from "../Etiqueta/Arranques";
import type { F } from "../Etiqueta/planos";
import { T } from "../Etiqueta/piezas";
import { Paisaje } from "../Etiqueta/Paisaje";
import type { Sitio } from "../Etiqueta/roca";
import type { Cam } from "../Vertigo/mundo";
const PIE: Sitio = { abajo: "suelo", base: 0 }, CAM: Cam = { pos: [0.9, 1.5, 4.3], mira: [0.35, 1.32, 1.1], f: 2050 }, VE = "#45C08A", AM = "#FFC83D", RO = "#FF4B3A";
const col = (n: number) => (n >= 8 ? VE : n >= 5 ? AM : RO), v3 = (x: number, y: number, n: number): V3 => ({ x, y, n }), Y0 = 1632, y = (d: number) => Y0 - d;
export const Nota: React.FC<{ x: number; y: number; n: number | string; s?: number; menos?: string }> = ({ x, y: b, n, s = 1, menos }) => <g transform={`translate(${x} ${b}) scale(${s})`} fontFamily={fuenteTitulo} fontWeight={800} textAnchor="middle"><path d="M-30 110 L0 166 L30 110 Z" fill={T} /><rect x={-142} y={-122} width={284} height={244} rx={54} fill={T} /><rect x={-122} y={-102} width={244} height={204} rx={38} fill={typeof n === "number" ? col(n) : "#fff"} /><text y={72} fontSize={204} fill={T} letterSpacing={-6}>{n}</text>{menos && <text x={262} y={44} fontSize={150} fill={RO} stroke={T} strokeWidth={26} paintOrder="stroke" strokeLinejoin="round">{menos}</text>}</g>;
const Soga: React.FC<{ d: string; w?: number }> = ({ d, w = 15 }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={T} strokeWidth={w * 1.75} /><path d={d} stroke="#B8460E" strokeWidth={w * 1.25} /><path d={d} stroke="#FF6A1F" strokeWidth={w * 0.85} /><path d={d} stroke="#FFC29A" strokeWidth={w * 0.2} strokeDasharray="9 12" /></g>;
/** Quien asegura, de frente. D = su derecha (izquierda de pantalla): la mano de freno, abajo. */
const X = 540, BASE: Pose = { cadera: v3(X, y(336), 120), hombros: v3(X, y(508), 120), giro: 180, mira: 180, nod: 0, manoD: v3(X - 84, y(262), 210), manoI: v3(X + 70, y(520), 230), dirD: 190, dirI: 10, agD: 1, agI: 1, pieD: v3(X - 58, Y0, 130), pieI: v3(X + 58, Y0, 130), pieGD: 140, pieGI: -140, codoD: v3(-1, 0.3, 0.2), codoI: v3(1, 0.5, 0.2) };
const MOVIL: Pose = { ...BASE, mira: 148, manoI: v3(X + 118, y(470), 240), dirI: 6 }, CHARLA: Pose = { ...BASE, mira: 92, manoI: v3(X + 168, y(560), 200), dirI: 40, agI: 0 }, SUELTA: Pose = { ...BASE, mira: 180, manoD: v3(X - 190, y(620), 200), dirD: -14, agD: 0, codoD: v3(-1, 0.6, 0.2) };
type A = { p?: Pose; g?: Gesto; k?: number; dx?: number; py?: number; modo?: "justa" | "floja" | "suelta"; movil?: boolean; n?: number | string; menos?: string; s?: number; tapa?: boolean };
const Aseg: React.FC<{ a: A }> = ({ a }) => { const p = a.p ?? BASE, k = a.k ?? 1.18, ap = [X + 6, y(322)], gu = [p.manoI.x, p.manoI.y], fr = [p.manoD.x, p.manoD.y], modo = a.modo ?? "justa", guia = p === MOVIL || p === CHARLA;
  const sube = modo === "floja" ? `M${ap[0]} ${ap[1]} C${X + 130} ${y(200)} ${X + 60} ${y(-40)} ${X + 190} ${y(-44)} C${X + 330} ${y(-50)} ${X + 300} ${y(36)} ${X + 200} ${y(20)} C${X + 90} ${y(0)} ${X + 160} ${y(-80)} ${X + 300} ${y(-60)} C${X + 410} ${y(-40)} ${X + 300} ${y(500)} ${X + 250} -900` : guia ? `M${ap[0]} ${ap[1]} C${X + 60} ${y(480)} ${X + 150} ${y(800)} ${X + 200} -900` : `M${ap[0]} ${ap[1]} L${gu[0]} ${gu[1]} L${X + 200} -900`;
  const freno = modo === "suelta" ? `M${ap[0] - 12} ${ap[1] + 12} C${X - 20} ${y(200)} ${X - 60} ${y(40)} ${X - 190} ${y(-20)}` : `M${ap[0] - 12} ${ap[1] + 8} L${fr[0]} ${fr[1]} C${fr[0] - 20} ${fr[1] + 110} ${X - 120} ${y(20)} ${X - 210} ${y(-14)}`;
  return <g transform={`translate(${X + (a.dx ?? 0)} ${a.py ?? 1830}) scale(${k}) translate(${-X} ${-Y0})`}>
    <ellipse cx={X} cy={Y0 + 4} rx={170} ry={26} fill={T} opacity={0.35} /><g transform={`translate(${X - 250} ${Y0 + 2})`}>{[0, 1, 2, 3].map((i) => <Soga key={i} d={`M-74 ${-i * 15} q74 26 148 0 q-74 -26 -148 0`} w={12} />)}</g>
    <Cuerpo3 q="el" p={p} g={a.g ?? "normal"} az={0} sombra={false} />
    {/* arnés y aparato, por delante */}<rect x={ap[0] - 24} y={ap[1] - 22} width={48} height={50} rx={13} fill="#2F6FD0" stroke={T} strokeWidth={7} /><circle cx={ap[0]} cy={ap[1] - 30} r={13} fill="none" stroke="#DDE5EC" strokeWidth={8} />
    <Soga d={sube} /><Soga d={freno} />
    {/* los nudillos, encima de la cuerda */}{modo !== "suelta" && <rect x={fr[0] - 24} y={fr[1] - 20} width={48} height={38} rx={17} fill="#B97E55" stroke={T} strokeWidth={5} />}{!guia && <rect x={gu[0] - 24} y={gu[1] - 20} width={48} height={38} rx={17} fill="#B97E55" stroke={T} strokeWidth={5} />}
    {a.movil && <g transform={`translate(${gu[0] + 2} ${gu[1] - 52}) rotate(8)`}><rect x={-44} y={-78} width={88} height={156} rx={15} fill={T} /><rect x={-36} y={-68} width={72} height={136} rx={9} fill="#9BE3FF" /></g>}{a.movil && <rect x={gu[0] - 46} y={gu[1] - 20} width={60} height={40} rx={18} fill="#B97E55" stroke={T} strokeWidth={5} />}
    {a.tapa && <g><circle cx={fr[0]} cy={fr[1]} r={74} fill={T} stroke={RO} strokeWidth={12} /><text x={fr[0]} y={fr[1] + 36} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={104} fill="#fff">?</text></g>}
    {a.n !== undefined && <Nota x={X - 20} y={y(708) - 176} n={a.n} s={a.s ?? 0.82} menos={a.menos} />}</g>; };
const Q = (t: string[], sub: string, a: A, c?: string, tam?: number): F => ({ cam: CAM, sitio: PIE, t, sub, col: c, tam, m: () => <Aseg a={a} /> });
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Empieza con un diez", d: "Cuenta atrás (recomendado). Un fallo por segundo", f: [
    Q(["ESTE TIENE", "TU VIDA"], "Este tiene tu vida en la mano.", { n: 10 }, RO), Q(["¿CHARLA?"], "¿Charla? Menos dos.", { p: CHARLA, n: 8, menos: "−2" }, AM, 140), Q(["¿EL MÓVIL?"], "¿El móvil? Menos dos.", { p: MOVIL, movil: true, n: 6, menos: "−2" }, AM, 130), Q(["¿CUERDA AL", "SUELO?"], "¿Cuerda al suelo? Menos cuatro.", { modo: "floja", g: "alivio", n: 2, menos: "−4" }, RO), Q(["Y FALTA", "LO PEOR"], "Y falta lo peor.", { n: 2, k: 1.5, py: 2120, tapa: true, s: 0.66 }, RO)] },
  { n: "B · ¿Te fías de este?", d: "Decisión. La nota la pones tú", f: [
    Q(["¿TE FÍAS", "DE ESTE?"], "¿Te fías de este?", { n: "?" }), Q(["¿Y DE", "ESTE?"], "¿Y de este?", { p: MOVIL, movil: true, n: "?" }), Q(["¿Y DE", "ESTE?"], "¿Y de este?", { modo: "floja", g: "alivio", n: "?" }), Q(["¿Y DE", "ESTE?"], "¿Y de este?", { p: SUELTA, modo: "suelta", g: "alivio", n: "?" }, RO), Q(["SOLO UNO", "SACA UN 10"], "Solo uno saca un diez.", { n: "?" }, VE, 104)] },
  { n: "C · Un cero", d: "Misterio. Todo parece bien. ¿Qué hace mal?", f: [
    Q(["UN CERO"], "Este asegurador tiene un cero.", { n: 0 }, RO, 150), Q(["ESTÁ CERCA"], "Está cerca.", { n: 0, k: 1.3 }, VE, 124), Q(["TE MIRA"], "Te mira.", { n: 0, k: 1.3 }, VE, 140), Q(["CUERDA", "JUSTA"], "Cuerda justa.", { n: 0 }, VE), Q(["¿ENTONCES?"], "¿Entonces?", { n: 0, tapa: true }, AM, 130)] },
];
export const HojaDiezRoca: React.FC = () => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
  <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
  {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 4][i]} s</div></div>)}</React.Fragment>)}</AbsoluteFill>;
/** El fondo, pintado una sola vez: public/piezas/diez/roca.jpg. */
export const FondoDiez: React.FC = () => <AbsoluteFill><Paisaje cam={CAM} sitio={PIE} /></AbsoluteFill>;
