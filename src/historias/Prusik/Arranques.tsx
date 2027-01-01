// E150 · Hoja de los 3 arranques (puerta 1). Solo para elegir.
import React from "react";
import { Hoja } from "../Etiqueta/Arranques";
import type { F } from "../Etiqueta/planos";
import type { Cam } from "../Vertigo/mundo";
import { AMA, Anclaje, Hueco, Sogas, N, ParedMedia, ROJ, T } from "../Navaja/dibujo";
import { ELLA, Lio, Puño, Rapelador, Vueltas } from "./dibujo";
import { Gorda } from "../Navaja/dibujo";
import { Mano } from "../Panic/cinta";
const cam: Cam = { pos: [0, 0, 1], mira: [0, 0, 0], f: 1000 };
const VE = "#4CC38A";
const El = ({ id, cara = "miedo" as const, s = 2.5 }: { id: string; cara?: "miedo" | "serio" | "esfuerzo"; s?: number }) => <ParedMedia x={790}><Rapelador id={id} v={[470, 1040]} pared={790} s={s} cara={cara} cabeza={40} lio={440} /></ParedMedia>;
const Ellas = ({ id, prusik = false }: { id: string; prusik?: boolean }) => <ParedMedia x={790}><Rapelador id={id} v={[470, 1080]} pared={790} s={2.3} cara="alivio" cabeza={20} quien={ELLA} lio={440} libres prusik={prusik} /></ParedMedia>;
const Lejos = ({ id }: { id: string }) => <ParedMedia x={700} suelo={1800}><Rapelador id={id} v={[560, 800]} pared={700} s={1.05} cara="miedo" cabeza={40} lio={230} fin={1770} /><Hueco x={330} a={860} b={1790} t="30 m" /></ParedMedia>;
const LioGrande = () => <ParedMedia x={900}><Gorda w={60} d="M520 -20 V1000" /><Gorda w={60} d="M520 1420 V1940" /><Lio v={[520, 1210]} s={3.2} /></ParedMedia>;
const Agarra = () => <ParedMedia x={930}><Puño v={[560, 1130]} /></ParedMedia>;
const Dos = ({ id, ella = true }: { id: string; ella?: boolean }) => <g>{[0, 1].map((i) => <g key={i}><clipPath id={`${id}c${i}`}><rect x={i * 540} width={540} height={1920} /></clipPath><g clipPath={`url(#${id}c${i})`}><g transform={`translate(${i * 540 - 190} 0)`}><ParedMedia x={630}>{i && ella ? <g><Rapelador id={`${id}${i}`} v={[420, 1060]} pared={630} s={1.7} quien={ELLA} cara="alivio" cabeza={20} lio={360} libres /><circle cx={463} cy={1040} r={50} fill={T} stroke={AMA} strokeWidth={9} /><text x={463} y={1065} textAnchor="middle" fontWeight={800} fontSize={72} fill={AMA}>?</text></g> : <Rapelador id={`${id}${i}`} v={[420, 1060]} pared={630} s={1.7} quien={i ? ELLA : undefined} cara="miedo" cabeza={40} lio={360} />}</ParedMedia></g></g></g>)}<rect x={532} width={16} height={1920} fill={T} /></g>;
const Num = ({ x, y, t }: { x: number; y: number; t: string }) => <g transform={`translate(${x} ${y})`}><circle r={66} fill={AMA} stroke={T} strokeWidth={12} /><text y={33} textAnchor="middle" fontWeight={800} fontSize={94} fill={T}>{t}</text></g>;
const Tapado = ({ id }: { id: string }) => <g><Ellas id={id} /><circle cx={528} cy={1052} r={74} fill={T} stroke={AMA} strokeWidth={12} /><text x={528} y={1088} textAnchor="middle" fontWeight={800} fontSize={104} fill={AMA}>?</text></g>;
export const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · No sueltes la mano de abajo", d: "Peligro. ¿Y entonces cómo lo deshago?", f: [
    { cam, t: ["NO SUELTES", "ESA MANO"], col: ROJ, sub: "No sueltes esa mano.", m: () => <ParedMedia x={930}><Rapelador id="a0" v={[440, 1200]} pared={930} s={3.4} cara="miedo" cabeza={44} lio={350} abre /></ParedMedia> },
    { cam, t: ["NO SUELTES", "ESA MANO"], col: ROJ, sub: "No sueltes esa mano.", m: () => <Agarra /> },
    { cam, t: ["TIENES UN", "NUDO DEBAJO"], sub: "Tienes un nudo debajo.", m: () => <Lejos id="a2" /> },
    { cam, t: ["¿Y CÓMO LO", "DESHACES?"], sub: "¿Y cómo deshaces esto?", m: () => <LioGrande /> },
    { cam, t: ["ELLA SUELTA", "LAS DOS"], col: VE, sub: "Ella suelta las dos.", m: () => <Tapado id="a5" /> },
  ] },
  { n: "B · Ella suelta las dos manos", d: "Comparación. ¿Qué lleva ella que él no?", f: [
    { cam, t: ["EL MISMO", "NUDO"], sub: "A los dos se les lía la cuerda.", m: () => <Dos id="b0" ella={false} /> },
    { cam, t: ["ELLA SUELTA", "LAS MANOS"], col: VE, sub: "Ella suelta las manos.", m: () => <Dos id="b1" /> },
    { cam, t: ["SI ÉL SUELTA,", "SE CAE"], tam: 104, col: ROJ, sub: "Si él suelta, se cae.", m: () => <El id="b2" /> },
    { cam, t: ["MISMO", "APARATO"], sub: "El mismo aparato.", m: () => <Dos id="b3" /> },
    { cam, t: ["¿QUÉ LLEVA", "ELLA?"], sub: "¿Qué lleva ella?", m: () => <Tapado id="b5" /> },
  ] },
  { n: "C · ¿Qué mano sueltas?", d: "Decisión. ¿Qué haría yo?", f: [
    { cam, t: ["¿QUÉ MANO", "SUELTAS?"], sub: "¿Qué mano sueltas?", m: () => <g><El id="c0" /><Num x={700} y={790} t="1" /><Num x={330} y={1120} t="2" /></g> },
    { cam, t: ["HAY UN", "NUDO"], sub: "Hay un nudo en tu cuerda.", m: () => <LioGrande /> },
    { cam, t: ["¿LA DE", "ARRIBA?"], sub: "¿La de arriba?", m: () => <g><El id="c2" /><Num x={700} y={790} t="1" /></g> },
    { cam, t: ["¿LA DE", "ABAJO?"], sub: "¿O la de abajo?", m: () => <Agarra /> },
    { cam, t: ["CON UNA", "TE CAES"], col: ROJ, sub: "Con una, te caes.", m: () => <Lejos id="c5" /> },
  ] },
  { n: "El giro (igual en los tres)", d: "prueba arriba · prusik · ahora sí", f: [
    { cam, t: ["ANTES", "DE BAJAR"], sub: "Lo probó antes de bajar.", m: () => <Tapado id="d0" /> },
    { cam, t: ["UN PRUSIK"], col: "#3FD0C9", sub: "Un cordino, debajo del aparato.", m: () => <g><Ellas id="d1" prusik /><N x={250} y={1250} t="PRUSIK" a={[528, 1052]} col="#3FD0C9" s={0.9} /></g> },
    { cam, t: ["SE APRIETA", "Y MUERDE"], col: VE, sub: "Sueltas, se aprieta y muerde.", m: () => <ParedMedia x={930}><Gorda w={78} d="M540 -20 V1940" /><Vueltas v={[540, 1140]} s={12} a={0} arnes={[60, 1010]} /></ParedMedia> },
    { cam, t: ["DESPACIO:", "¿MUERDE?"], sub: "Afloja despacio. ¿Ha mordido?", m: () => <Agarra /> },
    { cam, t: ["AHORA", "SÍ"], col: VE, sub: "Ahora sí: suelta.", m: () => <Ellas id="d5" prusik /> },
  ] },
];
export const HojaPrusik: React.FC<{ solo?: number }> = ({ solo }) => <Hoja filas={FILAS} solo={solo} />;

/** Desde los ojos del que rapela: la cuerda cae 30 m hasta el suelo. */
const Picado = () => <g><rect width={1080} height={1920} fill="#5E9C6B" />
  {Array.from({ length: 70 }, (_, i) => { const a = i * 2.4, r = 90 + i * 13, x = 500 + Math.cos(a) * r, y = 1080 + Math.sin(a) * r * 1.2, k = 9 + i * 0.5; return <g key={i}><circle cx={x + 5} cy={y + 6} r={k} fill="#2F5C43" /><circle cx={x} cy={y} r={k} fill={i % 3 ? "#3F7256" : "#4F8562"} /></g>; })}
  <path d="M1080 -20 H700 L560 1010 L574 1120 L1080 1500 Z" fill="#CDD3DE" /><path d="M700 -20 L560 1010 L574 1120 L1080 1500" fill="none" stroke="#69728A" strokeWidth={9} />{["M820 -20 L596 980", "M980 -20 L640 960", "M1080 420 L640 1040", "M1080 900 L610 1090"].map((d) => <path key={d} d={d} stroke="#69728A" strokeWidth={5} opacity={0.45} />)}
  <path d="M250 1940 L440 1940 L512 1085 L504 1085 Z" fill="#B8460E" /><path d="M270 1940 L420 1940 L511 1085 L505 1085 Z" fill="#FF6A1F" />
  <Lio v={[446, 1440]} s={0.95} /><g transform="translate(345 1800) rotate(7)"><Mano detras brazo={[-420, 420]} /><Mano /></g></g>;
const Arriba = ({ id }: { id: string }) => <ParedMedia x={790}><path d="M484 1290 C400 1080 560 800 716 772" fill="none" stroke={T} strokeWidth={26} strokeLinecap="round" /><path d="M484 1290 C400 1080 560 800 716 772" fill="none" stroke="#3D7FD0" strokeWidth={14} strokeLinecap="round" /><Rapelador id={id} v={[470, 1310]} pared={790} s={2.3} cara="serio" cabeza={36} quien={ELLA} lio={2000} arriba={790} /><Vueltas v={[527, 1282]} s={2.2} a={32} arnes={[484, 1292]} n={3} /><Anclaje v={[721, 760]} s={1.1} /></ParedMedia>;
const Macro = ({ n, mal }: { n: number; mal?: boolean }) => <ParedMedia x={930}><Gorda w={mal ? 84 : 78} d="M540 -20 V1940" /><Vueltas v={[540, 1140]} s={n > 3 ? 13 : 12} a={0} arnes={[40, mal ? 1060 : 1000]} n={n} />{mal ? <g fill="none" stroke={ROJ} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round"><path d="M760 1300 V960 M700 1030 L760 956 L820 1030" /></g> : <g fill="none" stroke={VE} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round"><path d="M840 1140 H730 M776 1094 L726 1140 L776 1186" /></g>}</ParedMedia>;
const CLAVE: typeof FILAS = [{ n: "Lo nuevo", d: "0: la caída por la cuerda · 1–3: la prueba que falla · 5: ahora sí", f: [
  { cam, t: ["30 METROS", "DE AIRE"], col: ROJ, sub: "Tienes un nudo debajo.", m: () => <Picado /> },
  { cam, t: ["LO PROBÓ", "ARRIBA"], sub: "Atada a la pared, aflojó la mano.", m: () => <Arriba id="k1" /> },
  { cam, t: ["Y NO", "MORDIÓ"], col: ROJ, sub: "Y no mordió.", m: () => <Macro n={3} mal /> },
  { cam, t: ["UNA VUELTA", "MÁS"], col: VE, sub: "Le faltaba una vuelta.", m: () => <Macro n={4} /> },
  { cam, t: ["AHORA", "SÍ"], col: VE, sub: "Ahora sí: suelta.", m: () => <Ellas id="k5" prusik /> },
] }];
export const HojaPrusikClave: React.FC<{ solo?: number }> = ({ solo }) => <Hoja filas={CLAVE} solo={solo} />;
