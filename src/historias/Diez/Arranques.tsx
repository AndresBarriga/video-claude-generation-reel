// E153 «Tu asegurador empieza con un diez» · hoja de la puerta 1. Reutiliza el mundo de La sexta chapa. Solo para elegir.
import React from "react";
import { fuenteTitulo } from "../../tema";
import { AM, Aro, HojaFilas, RO, T, VE, type Fila } from "../../piezas/HojaFilas";
import { Escena, Vertigo } from "../Sexta/mundo";
import { ASE, CHAPA, SUELO, X0, Y, chapando, mueve } from "../Sexta/poses";
const DY = (9.1 - 4.1) * 376; // la 6.ª postura, bajada a la segunda chapa
const nc = (n: number) => (n >= 8 ? VE : n >= 5 ? AM : RO);
/** La nota, en grande, encima de quien asegura. */
const Nota: React.FC<{ x: number; y: number; n: number; s?: number; menos?: string }> = ({ x, y, n, s = 1, menos }) => <g transform={`translate(${x} ${y}) scale(${s})`} fontFamily={fuenteTitulo} fontWeight={800} textAnchor="middle">
  <path d="M-26 108 L0 150 L26 108 Z" fill={T} /><rect x={-132} y={-112} width={264} height={228} rx={48} fill={T} /><rect x={-116} y={-96} width={232} height={196} rx={36} fill={nc(n)} /><text y={70} fontSize={196} fill={T} letterSpacing={-6}>{n}</text>
  {menos && <text x={232} y={34} fontSize={128} fill={RO} stroke={T} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">{menos}</text>}</g>;
/** Él chapa la segunda y ella asegura. lejos en px, c = cuerda floja. */
const Via: React.FC<{ lejos?: number; c?: number; r?: number; luz?: string; w?: number; ge?: "normal" | "alivio" | "miedo" | "esfuerzo"; children?: React.ReactNode }> = ({ lejos = 0, c = 0.05, r = 0.7, luz, w = 10, ge = "normal", children }) => <g><Escena p={mueve(chapando(r), DY)} g="esfuerzo" ult={0} larga={1.6} c={c} e={mueve(ASE, 0, -lejos)} ge={ge} luz={luz} kl={luz ? 0.9 : 0} w={w} sala={{ fuera: [99, 99], dy: DY }} />{children}</g>;
const XE = X0 - 345;
const FILAS: Fila[] = [
  { n: "A · Empieza con un diez", d: "Cuenta atrás (recomendado). ¿Con cuánto acaba el mío?", f: [
    { t: ["QUIEN TE", "ASEGURA"], sub: "Quien te asegura", z: [520, Y(1.95), 0.93], m: <Via><Nota x={XE - 50} y={Y(2.35)} n={10} s={1.25} /></Via> },
    { t: ["EMPIEZA", "CON UN 10"], col: VE, sub: "empieza con un diez.", z: [XE + 40, Y(1.2), 1.15], m: <Via ge="alivio"><Nota x={XE - 10} y={Y(2.3)} n={10} s={0.95} /></Via> },
    { t: ["¿CON CUÁNTO", "ACABA?"], tam: 104, sub: "A ver con cuánto acaba.", z: [XE + 60, Y(1.75), 1.35], m: <Via><Nota x={XE - 50} y={Y(2.35)} n={10} s={1.25} /></Via> },
    { t: ["SE ALEJA"], col: AM, sub: "Se aleja para verte mejor. Menos uno.", z: [300, Y(1.9), 0.68], m: <Via lejos={330} c={0.25}><Nota x={XE - 330} y={Y(2.35)} n={9} s={1.15} menos="−1" /></Via> },
    { t: ["CUERDA", "AL SUELO"], col: RO, sub: "Cuerda hasta el suelo. Menos cuatro.", z: [390, Y(1.25), 1.0], m: <Via lejos={130} c={1} luz={RO}><Nota x={XE - 130} y={Y(2.35)} n={5} s={0.95} menos="−4" /></Via> }] },
  { n: "B · ¿Te fías?", d: "Decisión. Miras abajo y le pones nota tú", f: [
    { t: ["¿TE FÍAS", "DE QUIEN TE", "ASEGURA?"], tam: 92, sub: "¿Te fías de quien te asegura?", z: [560, 1010, 1.22], m: <Vertigo p={CHAPA} marcas={false} km={0} /> },
    { t: ["MIRA", "ABAJO"], sub: "Mira abajo.", z: [660, 1240, 1.5], m: <Vertigo p={CHAPA} marcas={false} km={0} g="miedo" /> },
    { t: ["PONLE", "NOTA"], sub: "Ponle nota.", z: [XE - 40, Y(1.15), 1.05], m: <Via lejos={130} c={1}><g transform={`translate(${XE - 130} ${Y(2.35)})`} fontFamily={fuenteTitulo} fontWeight={800} textAnchor="middle"><rect x={-116} y={-96} width={232} height={196} rx={36} fill="#fff" stroke={T} strokeWidth={16} /><text y={64} fontSize={170} fill={T}>?</text></g></Via> },
    { t: ["¿DÓNDE", "ESTÁ?"], sub: "Primero: dónde está.", z: [300, Y(1.9), 0.68], m: <Via lejos={330} c={0.25}><path d={`M${XE - 300} ${SUELO + 70} H${X0 - 20} M${XE - 300} ${SUELO + 40} v60 M${X0 - 20} ${SUELO + 40} v60`} stroke={AM} strokeWidth={18} strokeLinecap="round" /></Via> },
    { t: ["¿Y LA", "CUERDA?"], col: RO, sub: "Segundo: la cuerda.", z: [420, Y(0.85), 1.3], m: <Via lejos={60} c={1} luz={RO} /> }] },
  { n: "C · Un cero", d: "Misterio. Todo parece bien. ¿Qué hace mal?", f: [
    { t: ["UN CERO"], col: RO, tam: 140, sub: "Este asegurador tiene un cero.", z: [XE + 40, Y(1.2), 1.15], m: <Via ge="alivio"><Nota x={XE - 10} y={Y(2.3)} n={0} s={0.95} /></Via> },
    { t: ["ESTÁ", "CERCA"], col: VE, sub: "Está cerca.", z: [440, Y(1.6), 0.8], m: <Via><path d={`M${XE + 30} ${SUELO + 60} H${X0 - 20}`} stroke={VE} strokeWidth={20} strokeLinecap="round" /></Via> },
    { t: ["CUERDA", "JUSTA"], col: VE, sub: "Cuerda justa.", z: [440, Y(2.15), 0.66], m: <Via luz={VE} w={12} /> },
    { t: ["TE MIRA"], col: VE, sub: "Y te mira.", z: [XE + 20, Y(1.62), 2.1], m: <Via /> },
    { t: ["¿ENTONCES?"], sub: "¿Entonces?", z: [XE + 10, Y(0.72), 2.3], m: <Via><circle cx={XE + 6} cy={SUELO - 240} r={70} fill={T} /><Aro x={XE + 6} y={SUELO - 240} r={74} c={RO} w={9} /><text x={XE + 6} y={SUELO - 206} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={100} fill="#fff">?</text></Via> }] },
];
export const HojaDiez: React.FC = () => <HojaFilas filas={FILAS} />;
