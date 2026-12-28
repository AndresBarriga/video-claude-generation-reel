// E148 «Un hilo menos» · hoja de la puerta 1: 3 arranques y 5 escenas clave del cuerpo. Solo para elegir.
import React from "react";
import { fuenteTitulo } from "../../tema";
import { Cabo } from "../Rompe/comun";
import { AM, Flecha, HojaFilas, RO, T, VE, type Fila } from "../../piezas/HojaFilas";
import { LABIO, Labio, Techo, A, B, FA, FB, Cuerda } from "./pico";
import { POSE } from "../../piezas/kit";
import { Aro } from "../../piezas/HojaFilas";
import { Baja, Canto, DesdeArriba, EnCanto, Fina, Hebra, Mesa, Pelada, Punta, recta, type Rotura } from "./dibujo";
const Txt: React.FC<{ x: number; y: number; t: string; s?: number; c?: string }> = ({ x, y, t, s = 90, c = "#fff" }) => <text x={x} y={y} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={s} fill={c} stroke={T} strokeWidth={s * 0.2} paintOrder="stroke" strokeLinejoin="round">{t}</text>;
const CUATRO: [Rotura, number, number][] = [["filo", 290, 830], ["piedra", 790, 830], ["quimico", 290, 1400], ["calor", 790, 1400]];
const Cuatro: React.FC<{ n?: boolean }> = ({ n }) => <Mesa>{CUATRO.map(([t, x, y], i) => { const cy = i < 2 ? 850 : 1370; return <g key={t}><clipPath id={`q${t}${n ? 1 : 0}`}><rect x={x - 225} y={cy - 245} width={450} height={490} rx={34} /></clipPath><rect x={x - 225} y={cy - 245} width={450} height={490} rx={34} fill="#0E1C23" stroke="#8FC0C8" strokeWidth={6} /><g clipPath={`url(#q${t}${n ? 1 : 0})`}><Punta x={x} y={cy + 10} t={t} w={150} arriba={cy - 420} /></g><circle cx={x - 175} cy={cy - 195} r={34} fill={AM} stroke={T} strokeWidth={6} /><text x={x - 175} y={cy - 180} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={44} fill={T}>{i + 1}</text></g>; })}</Mesa>;
const UNA = (t: Rotura) => <Mesa><Punta x={540} y={1130} t={t} w={300} arriba={200} /></Mesa>;
const CUELGA = (a: number, c: number) => <Canto><EnCanto abre={a} corta={c} /></Canto>;
const BAJANDO = (id: string, y = 1330, s = 1.9) => <Canto><Fina hasta={1070} x={612 - 26 * s} w={8 * s} /><Baja id={id} y={y} s={s} desde={1060} /></Canto>;
/** Cuánta roca recorre la cuerda antes de cortarse. */
const Barra: React.FC<{ y: number; k: number; kg: string; c: string; que: string }> = ({ y, k, kg, c, que }) => <g><Txt x={210} y={y - 70} t={kg} s={96} /><rect x={80} y={y - 28} width={920} height={76} rx={38} fill="#0E1C23" stroke="#8FC0C8" strokeWidth={5} /><rect x={92} y={y - 16} width={896 * k} height={52} rx={26} fill={c} /><g transform={`translate(${92 + 896 * k} ${y + 10})`}><path d="M0 -64 V64" stroke={T} strokeWidth={26} strokeLinecap="round" /><path d="M0 -64 V64" stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g><Txt x={540} y={y + 150} t={que} s={56} c={c} /></g>;
const FILAS: Fila[] = [
  { n: "A · Un hilo menos", d: "Cuenta atrás (recomendado). ¿Llega abajo?", f: [
    { t: ["SE ESTÁ", "CORTANDO"], col: RO, sub: "Su cuerda se está cortando.", z: [500, 1290, 1.12], m: <DesdeArriba corta={1} id="a0" /> },
    { t: ["SE ESTÁ", "CORTANDO"], col: RO, sub: "Hilo a hilo.", z: [600, 1010, 1.8], m: CUELGA(1, 1) },
    { t: ["Y ÉL", "NO LO SABE"], col: "#fff", sub: "Y él no lo sabe.", z: [500, 1290, 1.5], m: BAJANDO("a2") },
    { t: ["LO NARANJA", "PROTEGE"], col: "#FF8A4A", sub: "Lo naranja protege.", m: <Mesa><Pelada x={540} y={1230} k={1} /></Mesa> },
    { t: ["LO BLANCO", "SUJETA"], col: "#F6F1E4", sub: "Lo blanco es casi todo lo que te sujeta.", z: [540, 940, 1.75], m: <Mesa><Pelada x={540} y={1230} k={1} /></Mesa> }] },
  { n: "B · Cuatro cuerdas rotas", d: "Misterio. Cada rotura delata al culpable", f: [
    { t: ["4 CUERDAS", "ROTAS"], col: RO, sub: "Cuatro cuerdas rotas.", z: [540, 1110, 1.06], m: <Cuatro /> },
    { t: ["NINGUNA", "IGUAL"], sub: "Ninguna se rompió igual.", m: UNA("filo") },
    { t: ["NINGUNA", "IGUAL"], sub: "Mira esta.", m: UNA("calor") },
    { t: ["Y ESTA…"], sub: "Y esta, por fuera,", z: [540, 1130, 1], m: <Mesa><Cabo pts={recta([540, -200], [540, 2200])} w={300} /></Mesa> },
    { t: ["PARECÍA", "NUEVA"], col: RO, sub: "parecía nueva.", m: UNA("quimico") }] },
  { n: "C · Lo que te sujeta no se ve", d: "Choque. Se pela la cuerda de la que cuelga", f: [
    { t: ["CUELGAS", "DE ESTO"], sub: "Cuelgas de esto.", z: [500, 1290, 1.5], m: BAJANDO("c0") },
    { t: ["¿O NO?"], col: RO, sub: "¿O no?", m: <Mesa><Pelada x={540} y={1230} k={0.35} /></Mesa> },
    { t: ["LO NARANJA", "PROTEGE"], col: "#FF8A4A", sub: "Lo naranja protege.", m: <Mesa><Pelada x={540} y={1230} k={1} /></Mesa> },
    { t: ["LO BLANCO", "SUJETA"], col: "#F6F1E4", sub: "Lo blanco es casi todo lo que te sujeta.", z: [540, 940, 1.75], m: <Mesa><Pelada x={540} y={1230} k={1} /></Mesa> },
    { t: ["¿Y QUÉ LO", "ROMPE?"], col: RO, sub: "¿Y qué puede con ello?", z: [600, 1010, 1.4], m: CUELGA(1, 1) }] },
  { n: "Las escenas del cuerpo", d: "una causa, una forma de romperse, su cifra", s: ["s 10", "s 19", "s 21", "s 23", "s 27"], f: [
    { t: ["EL FILO", "48 %"], col: RO, sub: "La cuerda se desliza, y es un cuchillo.", z: [600, 1010, 1.5], m: CUELGA(1, 3) },
    { t: ["LA PIEDRA", "12 %"], col: RO, sub: "La aplasta contra la roca. De golpe.", z: [600, 1010, 1.3], m: <Canto><EnCanto abre={0.75} corta={5} /><g stroke={T} strokeWidth={10} strokeLinejoin="round"><path d="M470 850 L400 700 L470 560 L640 500 L800 560 L850 720 L770 860 L620 905 Z" fill="#8A7E75" /><path d="M470 560 L640 500 L800 560 L690 640 L540 650 Z" fill="#C9BEB2" /></g><path d="M330 940 l-90 40 M350 830 l-100 -14 M900 830 l90 -30" stroke="#fff" strokeWidth={14} strokeLinecap="round" /></Canto> },
    { t: ["EL ÁCIDO", "9 %"], col: RO, sub: "Por fuera, casi nada.", m: <Mesa><Cabo pts={recta([540, -200], [540, 2200])} w={300} /><circle cx={540} cy={1130} r={262} fill="#0E2A3D" stroke="#7FE3FF" strokeWidth={14} /><clipPath id="lup"><circle cx={540} cy={1130} r={254} /></clipPath><g clipPath="url(#lup)">{[-2, -1, 0, 1, 2].map((k) => k % 2 ? <Hebra key={k} p={recta([540 + k * 52, 860], [540 + k * 52, 1400], 40)} w={24} c="#D8B45E" s="#8A6420" /> : <g key={k}><Hebra p={recta([540 + k * 52, 860], [540 + k * 52, 1076 + k * 9], 30)} w={40} c="#D8B45E" s="#8A6420" /><Hebra p={recta([540 + k * 52, 1186 + k * 7], [540 + k * 52, 1400], 30)} w={40} c="#D8B45E" s="#8A6420" /></g>)}{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={420 + (i * 83) % 240} cy={1095 + (i * 47) % 90} r={5 + (i % 4) * 3} fill={i % 2 ? "#C99B3E" : "#8A6420"} />)}</g></Mesa> },
    { t: ["EL CALOR", "3 %"], col: RO, sub: "El roce la funde.", m: UNA("calor") },
    { t: ["DOBLE DE PESO", "¼ DE ROCE"], tam: 98, col: AM, sub: "Con el doble, cuatro veces menos.", m: <Mesa><Barra y={860} k={0.92} kg="80 kg" c={VE} que="se corta aquí" /><Barra y={1270} k={0.23} kg="160 kg" c={RO} que="se corta aquí" /></Mesa> }] },
];
export const HojaInterior: React.FC = () => <HojaFilas filas={FILAS} />;

/* ---- 2.ª hoja (28-dic, idea de Andrés): una caída con la cuerda contra un pico ---- */
const SUELTO: [number, number] = [330, 520], CAE: [number, number] = [320, 900], CUELGA2: [number, number] = [400, 1120];
const Gemelas: React.FC<{ y: [number, number]; pose?: typeof POSE.cae; tapa?: boolean; marca?: boolean }> = ({ y, pose = POSE.cae, tapa, marca }) => <g>{[false, true].map((l, i) => <g key={i}><clipPath id={`gm${i}`}><rect x={i * 540} y={0} width={540} height={1920} /></clipPath><g clipPath={`url(#gm${i})`}><g transform={`translate(${i * 540 - 60} 330) scale(.86)`}><Techo larga={l} quien={y} pose={pose} tapa={tapa} cara={pose === POSE.cae ? "miedo" : "normal"} ella={l}>{marca && !l && <Aro x={LABIO[0]} y={LABIO[1]} r={62} c={RO} />}{marca && l && <Aro x={LABIO[0]} y={LABIO[1]} r={62} c={VE} />}</Techo></g></g></g>)}<path d="M540 0 V1920" stroke="#fff" strokeWidth={12} /></g>;
const Z = (x: number, y: number, z: number): [number, number, number] => [x, y, z];
const PICO: Fila[] = [
  { n: "A · Mira su cuerda, no a él", d: "Peligro (recomendado). La caída se congela justo antes", f: [
    { t: ["SE CAE"], col: RO, sub: "Se cae.", z: Z(430, 760, 1.25), m: <Techo quien={SUELTO} floja /> },
    { t: ["NO LE MIRES", "A ÉL"], col: "#fff", sub: "Pero no le mires a él.", z: Z(430, 930, 1.2), m: <Techo quien={CAE} floja /> },
    { t: ["MIRA", "SU CUERDA"], sub: "Mira su cuerda.", z: Z(480, 1010, 2.1), m: <Techo quien={[330, 1010]}><Aro x={LABIO[0]} y={LABIO[1]} r={58} w={8} /></Techo> },
    { t: ["VA TENSA", "Y RESBALA"], col: RO, sub: "Va tensa, y resbala por el pico.", z: Z(640, 1000, 1.35), m: <Labio corta={1} /> },
    { t: ["¿AGUANTA?"], sub: "¿Aguanta?", z: Z(640, 1000, 1.7), m: <Labio corta={3} /> }] },
  { n: "B · Misma caída", d: "Comparación. Una cuerda se corta y la otra no", f: [
    { t: ["MISMA", "CAÍDA"], sub: "La misma caída.", m: <Gemelas y={[330, 640]} /> },
    { t: ["UNA", "SE CORTA"], col: RO, sub: "Una de las dos cuerdas se corta.", m: <Gemelas y={CUELGA2} pose={POSE.colgado} /> },
    { t: ["¿CUÁL?"], sub: "¿Cuál?", m: <Gemelas y={CUELGA2} pose={POSE.colgado} tapa /> },
    { t: ["AQUÍ", "ROZA"], col: RO, sub: "En una, la cuerda dobla en el pico.", m: <Gemelas y={CUELGA2} pose={POSE.colgado} tapa marca /> },
    { t: ["CAMBIA", "UNA COSA"], sub: "Y solo cambia una cosa.", z: Z(540, 1300, 1.7), m: <Gemelas y={CUELGA2} pose={POSE.colgado} tapa /> }] },
  { n: "C · Aguanta tu caída. Esto no", d: "Choque. Lo que la prueba de la cuerda no mira", f: [
    { t: ["TU CUERDA", "AGUANTA ESTO"], col: VE, sub: "Tu cuerda aguanta esto.", z: Z(430, 900, 1.2), m: <Techo quien={CAE} floja /> },
    { t: ["Y ESTO"], col: VE, sub: "Y esto.", z: Z(430, 980, 1.3), m: <Techo quien={CUELGA2} pose={POSE.colgado} cara="normal" /> },
    { t: ["ESTO,", "LA NORMA NO"], col: RO, sub: "Un canto, la norma no lo pide.", z: Z(640, 1000, 1.35), m: <Labio abre={0} corta={0} /> },
    { t: ["LO NARANJA", "SE ABRE"], col: RO, sub: "La funda se abre.", z: Z(640, 1000, 1.45), m: <Labio abre={0.6} corta={0} /> },
    { t: ["Y DENTRO…"], sub: "Y dentro, hilo a hilo…", z: Z(640, 1000, 1.7), m: <Labio corta={2} /> }] },
  { n: "Las escenas del cuerpo", d: "el arreglo es una cinta", s: ["s 20", "s 24", "s 28", "s 32", "s 36"], f: [
    { t: ["CINTA", "CORTA"], col: RO, sub: "Con cinta corta, dobla en el pico.", z: Z(500, 1010, 1.95), m: <Techo quien={[330, 1010]} pose={POSE.colgado} cara="normal"><Aro x={LABIO[0]} y={LABIO[1]} r={56} w={8} c={RO} /></Techo> },
    { t: ["CINTA", "LARGA"], col: VE, sub: "Con una larga, pasa por fuera.", z: Z(500, 1010, 1.95), m: <Techo larga quien={[330, 1010]} pose={POSE.colgado} cara="normal" ella><Aro x={LABIO[0]} y={LABIO[1]} r={56} w={8} c={VE} /></Techo> },
    { t: ["MISMA CAÍDA", "NO LA TOCA"], col: VE, sub: "Misma caída. Ya no la toca.", z: Z(430, 960, 1.2), m: <Techo larga quien={CUELGA2} pose={POSE.colgado} cara="normal" ella /> },
    { t: ["PERO CAES", "ALGO MÁS"], sub: "Si caes antes de la siguiente, caes algo más.", z: Z(430, 1330, 1.2), m: <Techo larga soloA quien={[420, 1500]} pose={POSE.colgado} cara="normal" ella><g fill="none" strokeLinecap="round"><path d="M180 1430 H280 M180 1530 H280 M230 1448 V1512" stroke={T} strokeWidth={22} /><path d="M180 1430 H280 M180 1530 H280 M230 1448 V1512" stroke={AM} strokeWidth={11} /></g></Techo> },
    { t: ["MIRA QUÉ HAY", "DEBAJO"], tam: 100, sub: "Mira que no haya una repisa.", z: Z(430, 1470, 1.1), m: <Techo larga soloA quien={[420, 1450]} pose={POSE.cae} cara="miedo" ella><path d="M630 1790 L340 1800 L300 1826 L400 1890 L640 1930 Z" fill="#A79A90" stroke="#4A3F44" strokeWidth={9} strokeLinejoin="round" /><path d="M630 1790 L340 1800 L300 1826 L640 1822 Z" fill="#E3DACF" /><Aro x={410} y={1806} r={118} c={RO} /></Techo> }] },
];
void A; void B; void FA; void FB; void Cuerda;
export const HojaPico: React.FC = () => <HojaFilas filas={PICO} />;
