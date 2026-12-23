// Hoja de los 3 arranques de «Altos contra bajos» (E131, puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { REPARTO } from "../../piezas/kit";
import { Espalda, type Postura, type Pt, type Gesto } from "../Giro/Espalda";
const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C", VE = "#4CC38A", SB = "drop-shadow(14px 18px 0 rgba(60,74,96,.45))";
const EL = { "--e-top": REPARTO.el.chaqueta, "--e-topS": REPARTO.el.chaquetaSombra, "--e-piel": REPARTO.el.piel, "--e-pielS": REPARTO.el.pielSombra, "--e-malla": "#4A3B34", "--e-mallaS": "#33271F", "--e-pelo": "#2A1D15", "--e-peloL": "#4B3527" } as React.CSSProperties;
/** Mismas proporciones, distinta talla: 1,90 y 1,58 m. Las posturas van en coordenadas de la pared. */
const TALLA = { el: 1, ella: 0.83 };
const Quien: React.FC<{ q: "el" | "ella"; p: Postura; g?: Gesto }> = ({ q, p, g }) => { const k = TALLA[q], f = (a: Pt) => ({ x: a.x / k, y: a.y / k }); return <g style={q === "el" ? EL : undefined} transform={`scale(${k})`}><Espalda p={{ ...p, cadera: f(p.cadera), manoD: f(p.manoD), manoI: f(p.manoI), pieD: f(p.pieD), pieI: f(p.pieI), codoDP: p.codoDP && f(p.codoDP) }} gesto={g} corto={q === "el"} /></g>; };
/** Presas con volumen: canto, luz y tornillo. */
const Presa: React.FC<{ x: number; y: number; c: string; s: string; w?: number; pie?: boolean; aro?: boolean }> = ({ x, y, c, s, w = 1, pie, aro }) => (
  <g transform={`translate(${x} ${y})`}>{aro && <><circle r={92} fill="none" stroke={AM} strokeWidth={9} opacity={0.95} /><circle r={118} fill="none" stroke={AM} strokeWidth={5} opacity={0.5} /></>}
    <g style={{ filter: SB }} transform={`scale(${w} 1)`}>{pie
      ? <><path d="M-58 -8 Q-52 -26 -20 -28 H22 Q54 -26 60 -8 Q56 26 18 34 H-20 Q-54 26 -58 -8 Z" fill={s} /><path d="M-58 -8 Q-52 -26 -20 -28 H22 Q54 -26 60 -8 Q30 4 0 4 T-58 -8 Z" fill={c} /></>
      : <><path d="M-76 -14 Q-70 -36 -30 -38 H32 Q72 -36 78 -14 Q80 34 34 54 Q0 64 -36 52 Q-80 32 -76 -14 Z" fill={s} /><path d="M-76 -14 Q-70 -36 -30 -38 H32 Q72 -36 78 -14 Q74 6 30 10 H-32 Q-72 6 -76 -14 Z" fill={c} /><path d="M-52 -22 Q-20 -30 20 -28" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.55} fill="none" /><circle cy={30} r={8} fill={T} opacity={0.65} /></>}</g></g>);
const Muro: React.FC = () => <g>
  <rect x={-1600} y={-1200} width={4400} height={4400} fill="#C4D0DA" />
  {[-1240, -620, 0, 620, 1240, 1860].map((x) => <path key={x} d={`M${x} -1200 V1640`} stroke="#A9B8C6" strokeWidth={7} />)}{[-520, 300, 1120].map((y) => <path key={y} d={`M-1600 ${y} H2800`} stroke="#A9B8C6" strokeWidth={7} />)}
  {Array.from({ length: 24 * 16 }, (_, i) => <circle key={i} cx={-1500 + (i % 24) * 175 + 60} cy={-1050 + Math.floor(i / 24) * 168} r={6} fill="#8FA1B2" />)}
  <g style={{ filter: SB }}><path d="M-150 1010 L40 720 L-330 760 Z" fill="#8E9FB3" /><path d="M-150 1010 L40 720 L-130 830 Z" fill="#7788A0" /><path d="M1010 330 L1330 420 L1180 90 Z" fill="#8E9FB3" /><path d="M1010 330 L1330 420 L1180 270 Z" fill="#7788A0" /></g>
  <rect x={-1600} y={1640} width={4400} height={900} fill="#2C4668" /><rect x={-1600} y={1640} width={4400} height={34} fill="#3D5F8C" />{[-900, 200, 1300].map((x) => <path key={x} d={`M${x} 1674 V2500`} stroke="#22385400" strokeWidth={8} />)}
</g>;
const AZ = ["#4C8DDB", "#2E63A6"], NA = ["#FFC83D", "#D9971B"], RS = ["#E86A6A", "#B84848"];
/** Paso largo: mismos pies, misma mano de abajo; la amarilla queda lejos. */
const Largo: React.FC<{ x: number; q: "el" | "ella"; llega?: number; g?: Gesto; cota?: boolean }> = ({ x, q, llega = 1, g = "esfuerzo", cota }) => {
  const el = q === "el", m = el ? { x: x + 62, y: 700 - 104 * llega } : { x: x + 62, y: 760 - 64 * llega };
  const p: Postura = { cadera: { x: x - 6, y: el ? 1052 - 40 * llega : 1072 - 20 * llega }, incl: el ? 2 : 3, manoD: m, manoI: { x: x - 118, y: 800 }, pieD: { x: x + 92, y: 1330 }, pieI: { x: x - 96, y: 1330 }, codoD: 1, codoI: -1 };
  return <g><Presa x={x - 118} y={812} c={AZ[0]} s={AZ[1]} /><Presa x={x + 62} y={602} c={NA[0]} s={NA[1]} aro /><Presa x={x + 96} y={1346} c={RS[0]} s={RS[1]} pie /><Presa x={x - 100} y={1346} c={RS[0]} s={RS[1]} pie /><Quien q={q} p={p} g={g} />
    {cota && <g stroke={RO} strokeWidth={11} strokeLinecap="round"><path d={`M${x + 186} 596 V${m.y - 26} M${x + 162} 596 h48 M${x + 162} ${m.y - 26} h48`} /></g>}</g>;
};
/** Pie alto: colgados de la misma presa, el pie va a la amarilla. t 0 = lo intenta, 1 = se pone de pie. */
const Alto: React.FC<{ x: number; q: "el" | "ella"; t?: number; cae?: number; g?: Gesto }> = ({ x, q, t = 0, cae = 0, g = "esfuerzo" }) => {
  const el = q === "el", cad = el ? { x: x - 34 - 30 * cae, y: 1048 + 22 * cae } : { x: x - 14 - 26 * t, y: 966 - 66 * t };
  const p: Postura = { cadera: cad, incl: el ? -7 - 6 * cae : 2, manoD: { x: x + 38 + 24 * t, y: 624 }, manoI: t ? { x: x - 104, y: 506 } : { x: x - 38, y: 624 }, pieD: { x: x + 138 + 62 * cae, y: 974 + 74 * cae }, puntaD: 30 * cae, pieI: el ? { x: x - 108 - 20 * cae, y: 1352 } : { x: x - 88, y: 1208 - 60 * t }, puntaI: 24, codoD: 1, codoI: -1 };
  return <g><Presa x={x} y={636} c={AZ[0]} s={AZ[1]} w={1.25} />{t > 0 && <Presa x={x - 104} y={516} c={AZ[0]} s={AZ[1]} />}<Presa x={x + 142} y={992} c={NA[0]} s={NA[1]} aro pie /><Quien q={q} p={p} g={g} />{cae > 0 && <path d={`M${x + 226} 962 l34 -20 M${x + 236} 1000 h40 M${x + 222} 1034 l30 22`} stroke={RO} strokeWidth={11} strokeLinecap="round" />}</g>;
};
type F = { t: string[]; col?: string; sub: string; z: [number, number, number]; m: React.ReactNode; marc?: [number, number]; h?: boolean };
const Marcador: React.FC<{ v: [number, number] }> = ({ v }) => <div style={{ position: "absolute", top: 520, width: 1080, display: "flex", justifyContent: "center", gap: 26, fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 66, color: "#fff" }}>{(["1,90", "1,58"] as const).map((n, i) => <span key={n} style={{ background: i ? "#94762A" : "#2A5A60", border: "6px solid #fff", borderRadius: 20, padding: "2px 28px" }}>{n} <b style={{ color: AM }}>{v[i]}</b></span>)}</div>;
const Cuadro: React.FC<{ f: F }> = ({ f }) => (
  <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 1060) scale(${f.z[2]}) translate(${-f.z[0]} ${-f.z[1]})`}><Muro />{f.m}</g></svg>
    <div style={{ position: "absolute", top: 260, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 116, lineHeight: 1.02, color: "#fff", WebkitTextStroke: `20px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col : undefined }}>{l}</div>)}</div>
    {f.marc && <Marcador v={f.marc} />}
    <div style={{ position: "absolute", top: 1640, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 58, color: "#fff", background: "rgba(20,27,38,.86)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
  </div>);
const L = 215, R = 865;
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Mide 1,90 y no puede", d: "El alto falla y la bajita sale a la primera. ¿Por qué?", f: [
    { t: ["MIDE 1,90", "Y NO PUEDE"], col: RO, sub: "Mide uno noventa", z: [560, 960, 1.25], m: <Alto x={540} q="el" cae={0.45} /> },
    { t: ["MIDE 1,90", "Y NO PUEDE"], col: RO, sub: "y este paso no le sale.", z: [600, 970, 1.5], m: <Alto x={540} q="el" cae={1} g="miedo" /> },
    { t: ["ELLA, 1,58"], col: AM, sub: "Ella, uno cincuenta y ocho.", z: [540, 880, 1.3], m: <Alto x={540} q="ella" g="normal" /> },
    { t: ["A LA", "PRIMERA"], col: VE, sub: "A la primera.", z: [540, 830, 1.25], m: <Alto x={540} q="ella" t={1} g="alivio" /> },
    { t: ["¿POR QUÉ?"], col: AM, sub: "¿Qué tiene ella que él no?", z: [540, 960, 0.8], m: <><Alto x={L} q="el" /><Alto x={R} q="ella" g="normal" /></> }] },
  { n: "B · Alto contra baja", d: "Mismos pasos, marcador en pantalla. ¿Quién gana?", f: [
    { t: ["¿QUIÉN", "LLEGA?"], col: AM, sub: "¿Quién llega?", z: [540, 960, 0.8], marc: [0, 0], m: <><Largo x={L} q="el" llega={0} /><Largo x={R} q="ella" llega={0} /></> },
    { t: ["EL ALTO"], col: AM, sub: "El alto. Claro.", z: [540, 960, 0.8], marc: [1, 0], m: <><Largo x={L} q="el" g="alivio" /><Largo x={R} q="ella" cota /></> },
    { t: ["UN PALMO"], col: RO, sub: "A ella le falta un palmo.", z: [580, 830, 1.45], m: <Largo x={540} q="ella" cota /> },
    { t: ["¿Y AHORA?"], col: AM, sub: "Pero cambia el paso.", z: [540, 960, 0.8], marc: [1, 0], m: <><Alto x={L} q="el" /><Alto x={R} q="ella" g="normal" /></> },
    { t: ["¿QUIÉN", "GANA?"], col: AM, sub: "¿Quién gana ahora?", z: [600, 890, 1.25], marc: [1, 0], m: <Alto x={540} q="el" cae={0.7} g="miedo" /> }] },
  { n: "C · Te falta un palmo", d: "La más parecida al vídeo de betaclimblab", f: [
    { t: ["TE FALTA", "UN PALMO"], col: RO, sub: "Te falta un palmo.", z: [570, 900, 1.3], m: <Largo x={540} q="ella" cota /> },
    { t: ["TE FALTA", "UN PALMO"], col: RO, sub: "Siempre un palmo.", z: [620, 730, 2], m: <Largo x={540} q="ella" llega={1} cota g="miedo" /> },
    { t: ["ÉL NI", "SE ESTIRA"], col: AM, sub: "Y tu amigo el alto", z: [560, 920, 1.15], m: <Largo x={540} q="el" g="alivio" /> },
    { t: ["ÉL NI", "SE ESTIRA"], col: AM, sub: "ni se estira.", z: [540, 960, 0.8], m: <><Largo x={L} q="el" g="alivio" /><Largo x={R} q="ella" cota /></> },
    { t: ["¿ES TU", "ALTURA?"], col: AM, sub: "¿De verdad es la altura?", z: [570, 880, 1.45], m: <Largo x={540} q="ella" llega={0.6} g="normal" cota /> }] },
];
/** Arranque elegido (Andrés, 23-dic 11:26): partir de lo que todos creen, «los altos lo tienen más fácil», y darle la vuelta. */
const M1 = 300, M2 = 790;
/** Gancho del s 0: ella estirada, a un palmo; él, de pie en la colchoneta y con la mano en el bolsillo, toca la presa. `el` 0 = fuera, 1 = tocando. */
const Suelo: React.FC<{ el?: number; g?: Gesto }> = ({ el = 0, g = "esfuerzo" }) => (
  <g><Presa x={560} y={878} c={NA[0]} s={NA[1]} aro /><Presa x={380} y={1080} c={AZ[0]} s={AZ[1]} /><Presa x={590} y={1606} c={RS[0]} s={RS[1]} pie /><Presa x={400} y={1606} c={RS[0]} s={RS[1]} pie />
    <Quien q="ella" g={g} p={{ cadera: { x: 492, y: 1326 }, incl: 3, manoD: { x: 552, y: 972 }, manoI: { x: 380, y: 1068 }, pieD: { x: 586, y: 1590 }, pieI: { x: 404, y: 1590 }, codoD: 1, codoI: -1 }} />
    {el > 0 && <Quien q="el" g="alivio" p={{ cadera: { x: 772, y: 1292 }, incl: -2, manoI: { x: 612, y: 872 + 260 * (1 - el) }, dirI: -104, manoD: { x: 838, y: 1300 }, dirD: 118, pieD: { x: 826, y: 1634 }, pieI: { x: 734, y: 1634 }, codoI: -1, codoD: 1, mira: -1 }} />}
  </g>);
const ELEGIDO: { n: string; d: string; f: F[] }[] = [{ n: "Claro, eres alto", d: "Él la toca desde el suelo. El giro llega en el s 2", f: [
  { t: ["UN PALMO"], col: RO, sub: "Claro,", z: [545, 1010, 1.95], m: <Suelo /> },
  { t: ["CLARO,", "ERES ALTO"], col: AM, sub: "eres alto.", z: [610, 1215, 1.12], m: <Suelo el={1} g="miedo" /> },
  { t: ["¿Y ESTE", "PASO?"], col: AM, sub: "Vale. ¿Y este paso?", z: [560, 900, 1.02], m: <><Alto x={M1 - 10} q="el" /><Alto x={M2} q="ella" g="normal" /></> },
  { t: ["PIE", "ARRIBA"], col: AM, sub: "Pie arriba.", z: [600, 890, 1.35], m: <Alto x={540} q="el" cae={0.4} g="miedo" /> },
  { t: ["ELLA, A LA", "PRIMERA"], col: VE, sub: "Ella, a la primera.", z: [540, 830, 1.35], m: <Alto x={540} q="ella" t={1} g="alivio" /> }] }];
const Hoja: React.FC<{ filas: typeof FILAS }> = ({ filas }) => (
  <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
    {filas.map((r, j) => <React.Fragment key={j}>
      <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
      {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
    </React.Fragment>)}
  </AbsoluteFill>);
export const HojaAltos: React.FC = () => <Hoja filas={FILAS} />;
export const HojaAltosElegido: React.FC = () => <Hoja filas={ELEGIDO} />;
