// Hoja de los 3 arranques de «La tocas y se te escapa» (E144, puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Pared, Paso, Quien, SeVa, Aire, T, AM, RO, VE, Curva } from "./sala";
type F = { t: string[]; col?: string; sub: string; z: [number, number, number]; m: React.ReactNode; pild?: string };
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 1130) scale(${f.z[2]}) translate(${-f.z[0]} ${-f.z[1]})`}><Pared />{f.m}</g></svg>
  <div style={{ position: "absolute", top: 215, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 118, lineHeight: 1, color: "#fff", WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col : undefined }}>{l}</div>)}</div>
  {f.pild && <div style={{ position: "absolute", top: 490, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 50, color: "#fff", background: T, borderRadius: 40, padding: "8px 34px" }}>{f.pild}</span></div>}
  <div style={{ position: "absolute", top: 1640, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 58, color: "#fff", background: "rgba(20,27,38,.86)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
</div>;
const L = 298, R = 782, W: [number, number, number] = [540, 1085, 1.09];
const Dos: React.FC<{ el: React.ComponentProps<typeof Quien>["m"]; ella: React.ComponentProps<typeof Quien>["m"]; ge?: any; ga?: any; x?: React.ReactNode }> = ({ el, ella, ge, ga, x }) => <><Paso x={L} /><Paso x={R} />{x}<Quien x={L} q="el" m={el} g={ge} /><Quien x={R} q="ella" m={ella} g={ga} mira={-1} /></>;
const C = 540;
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Los dos la tocan", d: "El calco del que funcionó: mismo salto, uno se cae", f: [
    { t: ["LA TOCAS", "Y SE TE VA"], col: RO, sub: "Los dos tocan la presa.", z: W, m: <Dos el="roza" ella="agachado" x={<SeVa x={L} />} /> },
    { t: ["LA TOCAS", "Y SE TE VA"], col: RO, sub: "A él se le va.", z: W, m: <Dos el="cae" ella="agachado" ge="miedo" x={<Aire x={L} y={760} s={-1} />} /> },
    { t: ["LA TOCAS", "Y SE TE VA"], col: RO, sub: "Ella…", z: W, m: <Dos el="suelo" ella="sube" ge="miedo" x={<Aire x={R} y={1330} />} /> },
    { t: ["ELLA", "SE QUEDA"], col: VE, sub: "se queda.", z: W, m: <Dos el="suelo" ella="cuelga" ge="miedo" ga="alivio" /> },
    { t: ["¿DÓNDE", "ESTÁ EL FALLO?"], col: AM, sub: "Otra vez, más despacio.", pild: "CÁMARA LENTA", z: [540, 900, 1.12], m: <><Paso x={C} /><Quien x={C} q="el" m="roza" /></> }] },
  { n: "B · Sí llegas", d: "La rabia de rozarla: cerca, y dos veces", f: [
    { t: ["SÍ", "LLEGAS"], col: VE, sub: "Sí llegas.", z: [C, 760, 1.75], m: <><Paso x={C} /><Quien x={C} q="el" m="roza" /></> },
    { t: ["Y TE CAES"], col: RO, sub: "Y te caes.", z: [C, 1130, 1.1], m: <><Paso x={C} /><Aire x={C} y={760} s={-1} /><Quien x={C} q="el" m="cae" g="miedo" /></> },
    { t: ["OTRA VEZ"], col: AM, sub: "Otra vez.", z: [C, 760, 1.75], m: <><Paso x={C} /><SeVa x={C} /><Quien x={C} q="el" m="roza" g="miedo" /></> },
    { t: ["Y OTRA"], col: RO, sub: "Y otra.", z: [C, 1130, 1.12], m: <><Paso x={C} /><Quien x={C} q="el" m="suelo" g="miedo" /></> },
    { t: ["ELLA,", "A LA PRIMERA"], col: VE, sub: "Ella, a la primera. ¿Qué cambia?", z: [C, 880, 1.15], m: <><Paso x={C} /><Quien x={C} q="ella" m="cuelga" g="alivio" /></> }] },
  { n: "C · Parada en el aire", d: "Empieza por el momento raro: ni sube ni baja", f: [
    { t: ["PARADA", "EN EL AIRE"], col: AM, sub: "Está parada en el aire.", z: [C, 860, 1.25], m: <><Paso x={C} /><Quien x={C} q="ella" m="flota" g="normal" /></> },
    { t: ["NI SUBE", "NI BAJA"], col: AM, sub: "Ni sube ni baja.", pild: "0 km/h", z: [C, 860, 1.5], m: <><Paso x={C} /><Quien x={C} q="ella" m="flota" g="normal" /></> },
    { t: ["UN", "INSTANTE"], col: AM, sub: "Dura un instante.", z: [C, 700, 2.1], m: <><Paso x={C} aro={1} /><Quien x={C} q="ella" m="flota" g="normal" /></> },
    { t: ["ÉL TAMBIÉN", "LLEGA"], col: AM, sub: "Él también llega…", z: W, m: <Dos el="roza" ella="flota" ge="miedo" ga="normal" x={<SeVa x={L} />} /> },
    { t: ["¿Y POR QUÉ", "SE CAE?"], col: RO, sub: "¿Y por qué se cae?", z: W, m: <Dos el="suelo" ella="cuelga" ge="miedo" ga="alivio" /> }] },
];
/** Apoyo para el guion: la pausa con las dos alturas de cadera. No es un arranque. */
const CLAVE: typeof FILAS = [{ n: "El momento cero", d: "la curva es el salto; la raya amarilla, el punto en que llega a la presa", f: [
  { t: ["SE PARA", "EN LA PRESA"], col: RO, sub: "Se para justo en la presa.", pild: "PAUSA", z: [620, 860, 1.15], m: <><Paso x={450} /><Quien x={450} q="el" m="roza" /><Curva x={830} c={RO} /></> },
  { t: ["YA ESTÁ", "CAYENDO"], col: RO, sub: "Una décima: cinco centímetros.", pild: "0,1 s", z: [600, 740, 2], m: <><Paso x={C} /><Quien x={C} q="el" m="baja" g="miedo" /><path d="M690 558 V578 M668 548 h44 M668 588 h44" stroke={RO} strokeWidth={9} strokeLinecap="round" /><text x={724} y={582} fontFamily={fuenteTitulo} fontWeight={800} fontSize={42} fill="#fff" stroke={T} strokeWidth={10} paintOrder="stroke">5 cm</text></> },
  { t: ["AÚN", "ESTÁ SUBIENDO"], col: VE, sub: "Llega todavía subiendo.", pild: "PAUSA", z: [620, 830, 1.15], m: <><Paso x={450} /><Quien x={450} q="ella" m="pasa" /><Curva x={830} alto={150} t={-0.48} c={VE} /></> },
  { t: ["LE DA", "TIEMPO"], col: VE, sub: "Y le da tiempo a cerrar la mano.", z: [620, 830, 1.15], m: <><Paso x={450} /><Quien x={450} q="ella" m="cuelga" g="alivio" /><Curva x={830} alto={150} t={0} c={VE} /></> },
  { t: ["ANTES DEL", "MOMENTO CERO"], col: AM, sub: "Agárrala antes del momento cero.", z: W, m: <Dos el="cuelga" ella="cuelga" ge="alivio" ga="alivio" /> }] }];
const Hoja: React.FC<{ filas: typeof FILAS; s?: string[] }> = ({ filas, s = ["0 s", "1 s", "2 s", "3 s", "5 s"] }) => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
  {filas.map((r, j) => <React.Fragment key={j}>
    <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
    {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>{s[i]}</div></div>)}
  </React.Fragment>)}
</AbsoluteFill>;
export const HojaToca: React.FC = () => <Hoja filas={FILAS} />;
export const HojaTocaClave: React.FC = () => <Hoja filas={CLAVE} s={["s 8", "s 12", "s 19", "s 22", "s 28"]} />;
