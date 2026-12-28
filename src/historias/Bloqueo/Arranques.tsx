// E146 · Hoja de los 3 arranques (puerta 1). Solo para elegir.
import React from "react";
import { Hoja, type F } from "../Rutina/Arranques";
import { Lance, Muro } from "../Cincuenta/Plafon";
import { Desplome } from "./Pared";
import { AM, BarraL, Bloqueo, Reloj, RO, Sala, VE, type Q } from "./piezas";
const CERCA: [number, number, number] = [540, 850, 1.24], CARA: [number, number, number] = [540, 640, 2.1], DOS: [number, number, number] = [540, 880, 1.02];
const Uno = (p: { s?: number; c?: string; q?: Q; t?: number; tb?: number; g?: "esfuerzo" | "miedo" | "alivio"; k?: number; ry?: number; rx?: number; marcas?: boolean }) => <><Sala /><BarraL /><Bloqueo q={p.q ?? "ella"} t={p.t} tb={p.tb} g={p.g} />{p.s !== undefined && <Reloj s={p.s} c={p.c} x={p.rx ?? 815} y={p.ry ?? 1035} k={p.k ?? 0.66} marcas={p.marcas} />}</>;
const Pareja = (p: { a: number; b: number; ta?: number; ga?: "esfuerzo" | "miedo"; ca?: string; solo?: boolean }) => <><Sala /><BarraL /><Bloqueo q="el" x={270} t={p.ta} g={p.ga} tb={p.ta !== undefined ? 6 : 0} /><Bloqueo q="ella" x={810} />{!p.solo && <><Reloj s={p.a} c={p.ca ?? AM} x={270} y={1225} k={0.62} /><Reloj s={p.b} x={810} y={1225} k={0.62} /></>}</>;
const Pared = ({ f, c }: { f: number; c?: number }) => <><Muro w={["#6A5A7C", "#372E48"]} /><Lance q="ella" t={1} falta={f} cae={c} g="miedo" /></>;
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Este vídeo es tu cronómetro", d: "Reto. ¿Hasta dónde llego yo?", f: [
    { t: ["NO BAJES"], col: RO, sub: "Barbilla arriba. Y no bajes.", z: CERCA, crono: ["0", 0.000, AM], m: <Uno  /> },
    { t: ["NO BAJES"], col: RO, sub: "Barbilla arriba. Y no bajes.", z: CARA, crono: ["1", 0.017, AM], m: <Uno  /> },
    { t: ["ESTE VÍDEO ES", "TU CRONÓMETRO"], col: AM, sub: "Calienta y guárdalo: es tu cronómetro.", z: DOS, m: <Pareja a={2} b={2} /> },
    { t: ["ESTE VÍDEO ES", "TU CRONÓMETRO"], col: AM, sub: "Calienta y guárdalo: es tu cronómetro.", z: [815, 1035, 2.6], m: <Uno s={3} k={0.8} marcas /> },
    { t: ["¿HASTA DÓNDE", "LLEGAS?"], col: VE, sub: "A ver hasta dónde llegas.", z: CERCA, crono: ["5", 0.083, AM], m: <Uno q="el" tb={5} /> }] },
  { n: "B · Se te abre el brazo", d: "Misterio. Si no son los dedos, ¿qué es?", f: [
    { t: ["A UN PALMO"], col: RO, sub: "Te quedas a un palmo.", z: [600, 760, 1.5], m: <Pared f={110} /> },
    { t: ["OTRA VEZ"], col: RO, sub: "Otra vez.", z: [600, 830, 1.3], m: <Pared f={130} c={150} /> },
    { t: ["¿Y SI NO SON", "LOS DEDOS?"], col: AM, sub: "¿Y si no son los dedos?", z: [430, 830, 2.1], m: <Pared f={110} /> },
    { t: ["HAZ ESTO"], col: VE, sub: "Haz esta prueba.", z: CERCA, crono: ["0", 0.000, AM], m: <Uno  /> },
    { t: ["BARBILLA", "ARRIBA"], col: AM, sub: "Barbilla por encima de la barra.", z: CARA, crono: ["2", 0.033, AM], m: <Uno  /> }] },
  { n: "C · Uno de los dos baja ya", d: "Comparación. ¿Quién aguanta más?", f: [
    { t: ["UNO DE LOS DOS", "BAJA YA"], col: RO, sub: "Uno de los dos baja ya.", z: DOS, m: <Pareja a={29} b={29} /> },
    { t: ["¿QUIÉN?"], col: AM, sub: "¿Quién?", z: [270, 800, 1.6], crono: ["30", 0.500, RO], m: <Pareja solo a={30} b={30} ta={0.9} ca={RO} /> },
    { t: ["¿QUIÉN?"], col: AM, sub: "¿Quién?", z: [810, 800, 1.6], crono: ["31", 0.517, AM], m: <Pareja solo a={31} b={31} ta={0.9} /> },
    { t: ["ÉL: 32"], col: RO, sub: "Él, a los treinta y dos.", z: DOS, m: <Pareja a={32} b={32} ta={0.2} ga="miedo" ca={RO} /> },
    { t: ["¿Y TÚ?"], col: VE, sub: "¿Y tú, cuánto aguantas?", z: [810, 800, 1.5], crono: ["34", 0.567, AM], m: <Pareja solo a={32} b={34} ta={0} ga="miedo" ca={RO} /> }] },
];
export const HojaBloqueo: React.FC = () => <Hoja filas={FILAS} />;
/** v2 (28-dic): síntoma en la pared y prueba. */
const FILAS2: typeof FILAS = [{ n: "Se te abre el brazo", d: "Misterio. Si no son los dedos, ¿qué es?", f: [
  { t: ["SE TE ABRE", "EL BRAZO"], col: RO, sub: "Sueltas una mano…", z: [560, 1090, 1.22], m: <Desplome abre={0.25} /> },
  { t: ["SE TE ABRE", "EL BRAZO"], col: RO, sub: "…y el otro brazo se te abre.", z: [560, 1090, 1.3], m: <Desplome abre={1} marca /> },
  { t: ["¿DEDOS?"], col: AM, sub: "Quizá no te faltan dedos.", z: [600, 1010, 2.5], m: <Desplome abre={1} cerca /> },
  { t: ["¿O BRAZO?"], col: RO, sub: "Quizá te falta brazo.", z: [530, 1040, 1.9], m: <Desplome abre={0.6} cerca /> },
  { t: ["HAZ ESTA", "PRUEBA"], col: VE, sub: "Haz esta prueba.", z: CERCA, crono: ["0", 0, AM], m: <Uno /> }] }];
export const HojaBloqueo2: React.FC = () => <Hoja filas={FILAS2} />;
