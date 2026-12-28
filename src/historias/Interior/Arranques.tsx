// E148 «Un hilo menos» · hoja de la puerta 1: 3 arranques y 5 escenas clave del cuerpo. Solo para elegir.
import React from "react";
import { fuenteTitulo } from "../../tema";
import { Cabo } from "../Rompe/comun";
import { AM, Flecha, HojaFilas, RO, T, VE, type Fila } from "../../piezas/HojaFilas";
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
