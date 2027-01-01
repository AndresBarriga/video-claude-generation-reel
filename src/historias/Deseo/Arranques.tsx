// E154 · altos contra bajos, otro enfoque. Hoja de la puerta 1. Reutiliza pared y cuerpos de «Claro, eres alto». Solo para elegir.
import React from "react";
import { fuenteTitulo } from "../../tema";
import { AM, HojaFilas, RO, T, VE, type Fila } from "../../piezas/HojaFilas";
import { Espalda, type Gesto, type Postura, type Pt } from "../Giro/Espalda";
import { Alto, Largo } from "../Altos/Arranques";
import { AZ, Colchoneta, Muro, NA, Presa, RS, SUELO } from "../Altos/muro";
const TX: React.FC<{ x: number; y: number; t: string; s?: number; c?: string }> = ({ x, y, t, s = 90, c = "#fff" }) => <text x={x} y={y} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={s} fill={c} stroke={T} strokeWidth={s * 0.2} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
/** La misma escaladora a cualquier estatura: k 0,83 = 1,58 m · 1 = 1,90 m. */
const Una: React.FC<{ k: number; p: Postura; g?: Gesto; o?: number }> = ({ k, p, g = "esfuerzo", o = 1 }) => { const f = (a: Pt) => ({ x: a.x / k, y: a.y / k }); return <g transform={`scale(${k})`} opacity={o}><Espalda p={{ ...p, cadera: f(p.cadera), manoD: f(p.manoD), manoI: f(p.manoI), pieD: f(p.pieD), pieI: f(p.pieI) }} gesto={g} /></g>; };
const m = (k: number) => (k - 0.83) / 0.17, L = (a: number, b: number, t: number) => a + (b - a) * t;
const Lejos: React.FC<{ k: number; g?: Gesto; fantasma?: boolean }> = ({ k, g, fantasma }) => { const t = m(k), P = (u: number): Postura => ({ cadera: { x: 534, y: L(1052, 1012, u) }, incl: 3, manoD: { x: 602, y: L(696, 596, u) }, manoI: { x: 422, y: 800 }, pieD: { x: 632, y: 1330 }, pieI: { x: 444, y: 1330 }, codoD: 1, codoI: -1 }); return <g>
  <Presa x={422} y={812} c={AZ[0]} s={AZ[1]} /><Presa x={602} y={602} c={NA[0]} s={NA[1]} aro={1} /><Presa x={636} y={1346} c={RS[0]} s={RS[1]} pie /><Presa x={440} y={1346} c={RS[0]} s={RS[1]} pie />
  {fantasma && <Una k={0.83} p={P(0)} o={0.3} />}<Una k={k} p={P(t)} g={g} /></g>; };
/** Salida sentada: mismas presas para las dos estaturas. */
export const Sentada: React.FC<{ k: number; g?: Gesto; choca?: boolean; x?: number; sube?: number }> = ({ k, g, choca, x = 540, sube = 0 }) => { const alto = k > 0.9, cy = SUELO - (alto ? 84 : 128) - 210 * sube; return <g>
  <Presa x={x - 104} y={1150} c={AZ[0]} s={AZ[1]} /><Presa x={x + 106} y={1150} c={AZ[0]} s={AZ[1]} /><Presa x={x + 118} y={1500} c={NA[0]} s={NA[1]} pie aro={1} /><Presa x={x - 118} y={1516} c={RS[0]} s={RS[1]} pie /><Presa x={x + 20} y={912} c={AZ[0]} s={AZ[1]} />
  <Una k={k} g={g} p={{ cadera: { x: x - (alto ? 14 : 0), y: cy }, incl: alto ? -8 : 0, manoD: { x: x + (sube ? 20 : 102), y: sube ? 900 : 1138 }, manoI: { x: x - 100, y: 1138 }, pieD: { x: x + 114, y: 1484 }, pieI: { x: x - 114, y: 1500 }, codoD: 1, codoI: -1, rodD: -1, rodI: 1 }} />
  {choca && [[x + 250, 1370], [x - 262, 1390]].map(([a, b], i) => <path key={i} d={`M${a} ${b - 44} l${i ? -30 : 30} -26 M${a + (i ? -14 : 14)} ${b} h${i ? -42 : 42} M${a} ${b + 42} l${i ? -30 : 30} 24`} stroke={RO} strokeWidth={13} strokeLinecap="round" />)}</g>; };
/** Metro de pared: la marca sube con ella. */
const Talla: React.FC<{ x: number; y: number; t: string; c?: string }> = ({ x, y, t, c = AM }) => <g><path d={`M${x} ${y} V1352 M${x - 34} ${y} h68 M${x - 34} 1352 h68`} stroke={T} strokeWidth={26} strokeLinecap="round" /><path d={`M${x} ${y} V1352 M${x - 34} ${y} h68 M${x - 34} 1352 h68`} stroke={c} strokeWidth={13} strokeLinecap="round" /><TX x={x} y={y - 34} t={t} c={c} s={92} /></g>;
/** De pie en la colchoneta, creciendo; la silueta de 1,58 se queda al lado y la regla llega a la cabeza. */
const Pie: React.FC<{ k: number; g?: Gesto }> = ({ k, g }) => { const P = (x: number, q: number): Postura => ({ cadera: { x, y: SUELO - 356 * q }, incl: 0, manoD: { x: x + 92 * q, y: SUELO - 330 * q }, manoI: { x: x - 92 * q, y: SUELO - 330 * q }, pieD: { x: x + 46 * q, y: SUELO - 8 }, pieI: { x: x - 46 * q, y: SUELO - 8 }, codoD: 1, codoI: -1 }), top = SUELO - 708 * k; return <g><g style={{ filter: "brightness(.35) saturate(0)" }}><Una k={0.83} p={P(330, 0.83)} o={0.55} g="normal" /></g><path d={`M200 ${SUELO - 708 * 0.83} H860`} stroke="#fff" strokeWidth={8} strokeDasharray="24 16" /><Una k={k} p={P(600, k)} g={g} /><path d={`M800 ${SUELO} V${top} M760 ${top} h80 M500 ${top} H760`} stroke={T} strokeWidth={24} strokeLinecap="round" /><path d={`M800 ${SUELO} V${top} M760 ${top} h80 M500 ${top} H760`} stroke={VE} strokeWidth={12} strokeLinecap="round" /><TX x={830} y={top - 40} t={k > 0.99 ? "1,90" : "1,74"} s={110} c={VE} /></g>; };
const Pared: React.FC<{ children: React.ReactNode }> = ({ children }) => <g><Muro otras={false} /><Colchoneta />{children}</g>;
const Marca: React.FC<{ a: number; b: number; na: string; nb: string }> = ({ a, b, na, nb }) => <g fontFamily={fuenteTitulo} fontWeight={800} textAnchor="middle">{[[na, a, "#2A5A60", 300], [nb, b, "#94762A", 780]].map(([n, v, c, x]) => <g key={x} transform={`translate(${x} 560)`}><rect x={-190} y={-62} width={380} height={124} rx={30} fill={c as string} stroke="#fff" strokeWidth={8} /><text x={-44} y={26} fontSize={74} fill="#fff">{n}</text><text x={128} y={34} fontSize={100} fill={AM}>{v}</text></g>)}</g>;
const FILAS: Fila[] = [
  { n: "A · Deseo concedido", d: "Choque (recomendado). Crece a 1,90… y también pierde", f: [
    { t: ["TE FALTA", "UN PALMO"], col: RO, sub: "¿Y si midieras uno noventa?", z: [590, 960, 1.3], m: <Pared><Lejos k={0.83} /></Pared> },
    { t: ["DESEO", "CONCEDIDO"], tam: 104, sub: "Deseo concedido.", z: [560, 1230, 1.22], m: <Pared><Pie k={1} g="miedo" /></Pared> },
    { t: ["AHORA", "LLEGAS"], col: VE, sub: "Ahora llegas.", z: [590, 940, 1.3], m: <Pared><Lejos k={1} fantasma g="alivio" /></Pared> },
    { t: ["SIGUIENTE", "PASO"], sub: "Siguiente paso: siéntate.", z: [540, 1330, 1.3], m: <Pared><Sentada k={1} g="normal" /></Pared> },
    { t: ["HECHA", "UN OVILLO"], col: RO, sub: "Y vas hecha un ovillo.", z: [540, 1400, 1.7], m: <Pared><Sentada k={1} g="miedo" choca /></Pared> }] },
  { n: "B · Cuatro pasos", d: "Comparación. Marcador: ¿quién gana?", f: [
    { t: ["¿QUIÉN", "GANA?"], sub: "El alto contra la bajita.", z: [540, 960, 0.8], encima: <Marca a={0} b={0} na="1,90" nb="1,58" />, m: <Pared><Largo x={215} q="el" llega={0} g="normal" /><Largo x={865} q="ella" llega={0} g="normal" /></Pared> },
    { t: ["CUATRO", "PASOS"], sub: "Cuatro pasos.", z: [540, 960, 0.8], encima: <Marca a={0} b={0} na="1,90" nb="1,58" />, m: <Pared><Largo x={215} q="el" llega={0.5} /><Largo x={865} q="ella" llega={0.5} /></Pared> },
    { t: ["PASO", "LARGO"], sub: "Uno: llegar lejos.", z: [540, 960, 0.8], encima: <Marca a={1} b={0} na="1,90" nb="1,58" />, m: <Pared><Largo x={215} q="el" g="alivio" /><Largo x={865} q="ella" cota /></Pared> },
    { t: ["SALIDA", "SENTADA"], sub: "Dos: salir sentado.", z: [540, 1400, 1.5], m: <Pared><Sentada k={0.83} g="normal" /></Pared> },
    { t: ["UNO", "A UNO"], col: VE, sub: "Uno a uno.", z: [540, 1290, 1.25], encima: <Marca a={1} b={1} na="1,90" nb="1,58" />, m: <Pared><Sentada k={0.83} g="alivio" sube={1} /></Pared> }] },
  { n: "C · Elige cuerpo", d: "Decisión. Eliges antes de saber la vía", f: [
    { t: ["ELIGE", "CUERPO"], sub: "Elige: ¿uno noventa", z: [540, 960, 0.8], m: <Pared><Largo x={215} q="el" llega={0} g="normal" /><Largo x={865} q="ella" llega={0} g="normal" /><TX x={215} y={540} t="1,90" s={120} c={AM} /><TX x={865} y={600} t="1,58" s={120} c={AM} /></Pared> },
    { t: ["ELIGE", "CUERPO"], sub: "o uno cincuenta y ocho?", z: [865, 960, 1.15], m: <Pared><Largo x={865} q="ella" llega={0} g="normal" /><TX x={865} y={560} t="1,58" s={120} c={AM} /></Pared> },
    { t: ["ESTA ES", "TU VÍA"], sub: "Vale. Esta es tu vía.", z: [540, 940, 0.95], m: <Pared><Presa x={470} y={1150} c={AZ[0]} s={AZ[1]} /><Presa x={606} y={1150} c={AZ[0]} s={AZ[1]} /><Presa x={660} y={1500} c={NA[0]} s={NA[1]} pie aro={1} /><Presa x={560} y={912} c={AZ[0]} s={AZ[1]} /><Presa x={640} y={560} c={AZ[0]} s={AZ[1]} /><Presa x={440} y={800} c={RS[0]} s={RS[1]} pie /></Pared> },
    { t: ["SALES", "SENTADO"], sub: "Sales sentado.", z: [540, 1330, 1.3], m: <Pared><Sentada k={1} g="miedo" choca /></Pared> },
    { t: ["¿CAMBIAS?"], col: RO, sub: "¿Quieres cambiar?", z: [540, 1330, 1.3], m: <Pared><Sentada k={0.83} g="normal" /></Pared> }] },
];
export const HojaDeseo: React.FC = () => <HojaFilas filas={FILAS} />;
void Alto;
