// Hoja de los 3 arranques de «Este mosquetón se abre solo» (E129, puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Plano, Persona, REPARTO, Soga, crearVia, conMano, type Angulos, type Cara } from "../../piezas/kit";
import { ikPierna } from "../Presas/comun";
import { dibujaRosca } from "./pieza";
const T = "#141B26";
type Cam = { pos: number[]; mira: number[]; fov?: number; gira?: number };
type Pieza = { x?: number; giro?: number; abre?: number; lado?: number; tras?: boolean; corre?: number };
const Rosca: React.FC<{ piezas: Pieza[]; cam: Cam }> = (p) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext("2d", { willReadFrequently: true })!; c.clearRect(0, 0, 1080, 1920); c.drawImage(dibujaRosca(p as any) as any, 0, 0); }); return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0 }} />; };
/** El vacío: la pared cae, el bosque está muy abajo. */
const Vacio: React.FC<{ dy?: number }> = ({ dy = 0 }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3C6E8C" /><stop offset=".55" stopColor="#8FBFC6" /><stop offset="1" stopColor="#CFE3D6" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#vg)" />
    <g transform={`translate(0 ${dy})`}>
      <path d="M0 1240 L190 1040 L330 1150 L520 960 L760 1180 L900 1080 L1080 1230 V1920 H0 Z" fill="#7FAAB0" /><path d="M0 1420 Q260 1330 520 1400 T1080 1360 V1920 H0 Z" fill="#5E8F83" />
      {Array.from({ length: 60 }, (_, i) => { const x = (i * 97) % 1080, y = 1420 + ((i * 53) % 420), k = 0.35 + (y - 1420) / 700; return <path key={i} d={`M${x} ${y - 60 * k} l${22 * k} ${60 * k} h${-44 * k} Z`} fill={i % 3 ? "#3E7466" : "#4B8474"} />; })}
      <path d="M1080 0 V1920 H820 L850 1700 L800 1480 L870 1220 L830 960 L900 700 L860 430 L930 200 L900 0 Z" fill="#8E7F70" /><path d="M1080 0 V1920 H960 L985 1600 L940 1320 L1000 1010 L960 640 L1010 300 L985 0 Z" fill="#75685C" />
      <path d="M850 1700 l70 -40 M870 1220 l80 30 M900 700 l70 -30" stroke="#5B5047" strokeWidth={8} strokeLinecap="round" />
    </g>
  </svg>);
const VIA = crearVia({ perfil: (y) => 600 + 9 * Math.sin(y / 70) + 5 * Math.sin(y / 23), suelo: 2650 });
const TU = { ...REPARTO.tu };
/** Rapelando con el kit: sentada en el arnés, pies en la pared, mano de freno abajo. */
const Rapel: React.FC<{ y: number; cam: { cx: number; cy: number; z: number }; cara?: Cara; asp?: any }> = ({ y, cam, cara = "normal", asp = TU }) => {
  const h = { x: VIA.xF(y) - 104, y }, pa = { x: VIA.xF(y + 12) - 8, y: y + 12 }, pb = { x: VIA.xF(y + 52) - 8, y: y + 52 }, m = { x: h.x - 34, y: h.y + 34 }, n = { x: h.x + 14, y: h.y - 14 };
  const a: Angulos = conMano({ torso: -24, cabeza: 26, brazoA: [20, 40], brazoB: [150, 158], piernaA: ikPierna(pa.x - h.x, pa.y - h.y), piernaB: ikPierna(pb.x - h.x, pb.y - h.y) }, m.x - h.x, m.y - h.y, false);
  return <Plano via={VIA} {...cam} decorado="roca" cintas={false}><Soga pts={[{ x: VIA.xF(1100) - 26, y: 900 }, { x: n.x + 6, y: n.y - 60 }, n]} /><Persona p={h} ang={a} aspecto={asp} cara={cara} /><Soga pts={[n, { x: h.x - 8, y: h.y + 18 }, m, { x: m.x - 10, y: m.y + 200 }, { x: m.x - 4, y: 2640 }]} /></Plano>;
};
type F = { t: string[]; col?: string; sub: string; d: React.ReactNode };
const Cuadro: React.FC<{ f: F }> = ({ f }) => (
  <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>{f.d}
    <div style={{ position: "absolute", top: 260, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 112, lineHeight: 1.02, color: "#fff", WebkitTextStroke: `20px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col : undefined }}>{l}</div>)}</div>
    <div style={{ position: "absolute", top: 1660, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 58, color: "#fff", background: "rgba(20,27,38,.86)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
  </div>);
const G1 = (p: Pieza, cam: Cam, dy = 0) => <><Vacio dy={dy} /><Rosca piezas={[p]} cam={cam} /></>;
const lejos: Cam = { pos: [1.6, 0.9, 11.2], mira: [0.2, 0.55, 0] }, cerca: Cam = { pos: [2.6, 1.1, 5.6], mira: [0.72, 0.42, 0] }, dos: Cam = { pos: [0, 0.7, 20], mira: [0, 0.5, 0] };
const DOS = (g: number, c: number) => <><Vacio /><Rosca piezas={[{ x: -1.32, lado: -1, corre: c }, { x: 1.32, lado: 1, corre: c, giro: g }]} cam={dos} /></>;
const Medidor: React.FC<{ k: number }> = ({ k }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><rect x={70} y={640} width={56} height={860} rx={28} fill="rgba(20,27,38,.86)" stroke="#fff" strokeWidth={5} /><rect x={82} y={652 + 836 * k} width={32} height={836 * (1 - k)} rx={16} fill="#FFC83D" /><circle cx={98} cy={652 + 836 * k} r={30} fill="#fff" stroke={T} strokeWidth={8} /><path d="M52 1512 H148" stroke="#3FA66B" strokeWidth={18} strokeLinecap="round" /></svg>;
const AM = "#FFC83D", RO = "#FF5A3C";
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Nadie lo toca", d: "Lo has cerrado y la rosca gira sola. ¿Quién la mueve?", f: [
    { t: ["LO CERRASTE", "Y SE ABRE"], col: RO, sub: "Lo cerraste, y se abre.", d: G1({ tras: true, giro: 0.22 }, { pos: [2.4, 0.5, 8.2], mira: [0.4, 0.05, 0] }) },
    { t: ["NADIE", "LO TOCA"], col: AM, sub: "Nadie lo toca.", d: G1({ tras: true, giro: 0.3, corre: 0.4 }, { ...cerca, pos: [2.3, 1.0, 5.0] }) },
    { t: ["¿QUIÉN", "LO GIRA?"], col: AM, sub: "¿Quién lo gira?", d: <Rapel y={1900} cam={{ cx: 470, cy: 1890, z: 2.5 }} /> },
    { t: ["¿QUIÉN", "LO GIRA?"], col: AM, sub: "¿Quién lo gira?", d: G1({ tras: true, giro: 0.72, corre: 0.8 }, { ...cerca, pos: [2.0, 0.9, 4.8] }) },
    { t: ["CUELGAS", "DE ÉL"], col: RO, sub: "Y tú cuelgas de él.", d: G1({ tras: true, giro: 1, corre: 1.3 }, lejos) }] },
  { n: "B · ¿Llega abajo antes?", d: "La rosca se afloja y a ella le queda media pared", f: [
    { t: ["¿LLEGA", "ABAJO?"], sub: "Le queda media pared.", d: <><Rapel y={1500} cam={{ cx: 470, cy: 1560, z: 1.9 }} cara="normal" asp={REPARTO.ella} /><Medidor k={0.08} /></> },
    { t: ["Y SE ESTÁ", "ABRIENDO"], col: RO, sub: "Y esto", d: <>{G1({ tras: true, giro: 0.35 }, cerca)}<Medidor k={0.2} /></> },
    { t: ["Y SE ESTÁ", "ABRIENDO"], col: RO, sub: "se está abriendo.", d: <>{G1({ tras: true, giro: 0.6, corre: 0.5 }, { ...cerca, pos: [2.2, 1, 5] })}<Medidor k={0.3} /></> },
    { t: ["¿LLEGA", "ANTES?"], col: AM, sub: "¿Llega al suelo", d: <><Rapel y={1840} cam={{ cx: 460, cy: 1920, z: 1.7 }} cara="miedo" asp={REPARTO.ella} /><Medidor k={0.42} /></> },
    { t: ["¿LLEGA", "ANTES?"], col: AM, sub: "antes que la rosca?", d: <>{G1({ tras: true, giro: 0.92, corre: 1 }, lejos)}<Medidor k={0.58} /></> }] },
  { n: "C · Dos iguales, uno se abre", d: "Mismo mosquetón, mismo nudo. Cambia una sola cosa", f: [
    { t: ["DOS", "IGUALES"], sub: "Dos mosquetones iguales.", d: DOS(0, 0) },
    { t: ["UNO SE", "ABRE SOLO"], col: RO, sub: "Uno se va a abrir.", d: DOS(0, 0.4) },
    { t: ["UNO SE", "ABRE SOLO"], col: RO, sub: "Los dos bien cerrados.", d: G1({ lado: 1 }, { pos: [1.2, 0.8, 11.5], mira: [0.2, 0.5, 0] }) },
    { t: ["¿CUÁL?"], col: AM, sub: "¿Cuál?", d: G1({ lado: -1 }, { pos: [-1.2, 0.8, 11.5], mira: [0, 0.5, 0] }) },
    { t: ["¿EN CUÁL", "BAJAS TÚ?"], col: AM, sub: "¿En cuál te cuelgas tú?", d: DOS(0, 1) }] },
];
export const HojaRosca: React.FC = () => (
  <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
    {FILAS.map((r, j) => <React.Fragment key={j}>
      <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
      {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
    </React.Fragment>)}
  </AbsoluteFill>);
