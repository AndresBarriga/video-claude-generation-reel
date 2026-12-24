// Hoja de los 3 arranques de «Cinco, cuatro, tres» (E143, puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir. Reutiliza la sala de E142.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Espalda, type Gesto } from "../Giro/Espalda";
import { Fondo, Tabla, Tono } from "../Cincuenta/sala";
import { Cam, Colgado, EnCajon, SUELO, T, AM, RO, VE } from "../Cincuenta/comun";
import { Lance, Muro } from "../Cincuenta/Plafon";
const BY = 540;
/** Barra de dominadas anclada a la pared. */
const Barra: React.FC = () => <g>{[-300, 300].map((x) => <g key={x}><rect x={540 + x - 26} y={BY - 90} width={52} height={120} rx={10} fill="#39424F" /><rect x={540 + x - 9} y={BY - 40} width={18} height={50} fill="#8A95A8" /></g>)}<rect x={225} y={BY - 2} width={660} height={26} rx={13} fill="#0B1A23" opacity={0.4} /><rect x={225} y={BY - 14} width={630} height={26} rx={13} fill="#C6D0DA" /><rect x={235} y={BY - 11} width={610} height={7} rx={3} fill="#fff" opacity={0.7} /></g>;
/** Dominada: t 0 = colgada, 1 = barbilla por encima. */
const Dominada: React.FC<{ t: number; q?: "el" | "ella"; g?: Gesto }> = ({ t, q = "ella", g = "esfuerzo" }) => { const y = BY + 424 - 236 * t; return <Tono q={q}><Espalda gesto={g} corto={q === "el"} p={{ cadera: { x: 540, y }, incl: 0, manoD: { x: 540 + 118, y: BY - 4 }, manoI: { x: 540 - 118, y: BY - 4 }, codoD: 1, codoI: -1, pieD: { x: 590, y: y + 326 }, pieI: { x: 490, y: y + 332 }, puntaD: 48, puntaI: 48 }} /></Tono>; };
const Vel: React.FC = () => <g stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.65}>{[[330, 1010, 150], [750, 1040, 130], [430, 1130, 110], [660, 1150, 120]].map(([x, y, h], i) => <path key={i} d={`M${x} ${y} v${h}`} />)}</g>;
type F = { t: string[]; col?: string; sub: string; z: [number, number, number]; m: React.ReactNode; n?: string; nc?: string; crono?: [string, number, string]; fila?: number };
const Num: React.FC<{ n: string; c: string }> = ({ n, c }) => <div style={{ position: "absolute", right: 34, top: 1010, fontFamily: fuenteTitulo, fontWeight: 800, fontSize: n.length > 1 ? 330 : 470, lineHeight: 0.9, color: c, WebkitTextStroke: `34px ${T}`, paintOrder: "stroke fill" }}>{n}</div>;
const Crono: React.FC<{ v: [string, number, string] }> = ({ v: [t, k, c] }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform="translate(850 1150)"><circle r={185} fill={T} stroke="#fff" strokeWidth={12} /><circle r={152} fill="none" stroke="#33404F" strokeWidth={26} /><circle r={152} fill="none" stroke={c} strokeWidth={26} strokeDasharray={`${k * 955} 1000`} transform="rotate(-90)" /><text textAnchor="middle" y={34} fontFamily={fuenteTitulo} fontWeight={800} fontSize={104} fill="#fff">{t}</text></g></svg>;
/** 5 · 4 · 3 apilados: los tres trabajos de la sesión. */
const Fila: React.FC<{ n: number }> = ({ n }) => <div style={{ position: "absolute", left: 90, right: 90, top: 780, display: "flex", flexDirection: "column", gap: 26 }}>{[["5", "COLGADAS", RO], ["4", "× 3 DOMINADAS", AM], ["3", "BLOQUES A TOPE", VE]].slice(0, n).map(([a, b, c]) => <div key={a} style={{ display: "flex", alignItems: "center", gap: 34, background: "rgba(20,27,38,.88)", borderRadius: 30, padding: "8px 40px 16px", fontFamily: fuenteTitulo, fontWeight: 800, color: "#fff", fontSize: 78 }}><span style={{ color: c, fontSize: 190, lineHeight: 1 }}>{a}</span>{b}</div>)}</div>;
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><Cam cx={f.z[0]} cy={f.z[1]} z={f.z[2]}>{f.m}</Cam></svg>
  {f.n && <Num n={f.n} c={f.nc ?? AM} />}{f.crono && <Crono v={f.crono} />}{f.fila && <Fila n={f.fila} />}
  <div style={{ position: "absolute", top: 258, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 118, lineHeight: 1, color: "#fff", WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col : undefined }}>{l}</div>)}</div>
  <div style={{ position: "absolute", top: 1640, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 58, color: "#fff", background: "rgba(20,27,38,.86)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div></div>;
const Cuelga = <><Fondo /><Tabla x={540} /><Colgado x={540} f={6} q="ella" /></>, Tira = <><Fondo /><Barra /><Vel /><Dominada t={1} /></>, Bloque = <><Muro /><Lance q="ella" t={1} /></>;
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Cinco, cuatro, tres", d: "La rutina entera en 3 segundos y un reto", f: [
    { t: ["CINCO", "COLGADAS"], col: RO, sub: "Cinco colgadas.", z: [620, 830, 1.4], n: "5", nc: RO, m: Cuelga },
    { t: ["CUATRO", "SERIES"], col: AM, sub: "Cuatro series de dominadas.", z: [620, 830, 1.4], n: "4", m: Tira },
    { t: ["TRES", "BLOQUES"], col: VE, sub: "Tres bloques a tope.", z: [640, 800, 1.25], n: "3", nc: VE, m: Bloque },
    { t: ["LA ÚLTIMA", "¿IGUAL?"], col: AM, sub: "¿La última te sale como la primera?", z: [560, 830, 1.35], m: <><Fondo /><Tabla x={540} /><Colgado x={540} f={9} q="ella" suelta={0.85} g="miedo" /></> },
    { t: ["SESIÓN", "DE FUERZA"], col: VE, sub: "Esta es tu sesión de fuerza.", z: [540, 1040, 0.95], fila: 3, m: Cuelga }] },
  { n: "B · Una hora en el roco", d: "El reloj corre. ¿En qué la gastas?", f: [
    { t: ["UNA HORA", "EN EL ROCO"], col: AM, sub: "Tienes una hora en el roco.", z: [620, 830, 1.4], crono: ["60:00", 1, AM], m: Bloque },
    { t: ["SE TE VA"], col: RO, sub: "Y se te va", z: [610, 1290, 1.4], crono: ["41:00", 0.68, RO], m: <><Fondo /><EnCajon x={440} f={5} q="ella" cara="normal" /></> },
    { t: ["SIN PLAN"], col: RO, sub: "sin plan.", z: [610, 1290, 1.4], crono: ["12:00", 0.2, RO], m: <><Fondo /><EnCajon x={440} f={5} q="ella" cara="dolor" /></> },
    { t: ["HAZ ESTO"], col: VE, sub: "La próxima, haz esto.", z: [620, 830, 1.4], crono: ["60:00", 1, VE], m: Cuelga },
    { t: ["CINCO,", "CUATRO, TRES"], col: AM, sub: "Cinco, cuatro, tres.", z: [540, 1040, 0.95], fila: 3, m: Cuelga }] },
  { n: "C · Doce dominadas", d: "Una cifra ridícula. ¿Solo doce?", f: [
    { t: ["DOCE", "DOMINADAS"], col: AM, sub: "Doce dominadas.", z: [620, 830, 1.4], n: "12", m: Tira },
    { t: ["NI UNA MÁS"], col: RO, sub: "Ni una más.", z: [560, 790, 1.6], n: "12", nc: RO, m: <><Fondo /><Barra /><Dominada t={0.1} g="alivio" /></> },
    { t: ["¿SOLO DOCE?"], col: AM, sub: "¿Solo doce?", z: [620, 1290, 1.45], m: <><Fondo /><EnCajon x={500} f={5} q="ella" cara="alivio" /></> },
    { t: ["EN TODA", "LA SESIÓN"], col: AM, sub: "En toda la sesión.", z: [600, 1240, 1.15], m: <><Fondo /><EnCajon x={440} f={5} q="ella" cara="alivio" /></> },
    { t: ["PORQUE HAY", "MÁS"], col: VE, sub: "Porque no van solas.", z: [540, 1040, 0.95], fila: 2, m: Cuelga }] },
];
/** v2 (24-dic): el problema antes que la rutina. Modelo propio: «Catorce dominadas… y al suelo» (skip 30 %). */
const Cae = <><Muro /><Lance q="ella" t={1} falta={120} cae={150} g="miedo" /></>, Corto = <><Muro /><Lance q="ella" t={1} falta={104} g="miedo" /></>;
const SESION: F = { t: ["CINCO,", "CUATRO, TRES"], col: VE, sub: "Cinco, cuatro, tres.", z: [540, 1040, 0.95], fila: 3, m: Cuelga };
const FILAS2: typeof FILAS = [
  { n: "A · Veinte dominadas… y ni un bloque", d: "Contradicción en 6 palabras; la rutina es la respuesta", f: [
    { t: ["VEINTE", "DOMINADAS"], col: AM, sub: "Veinte dominadas…", z: [620, 830, 1.4], n: "20", m: Tira },
    { t: ["Y NI", "UN BLOQUE"], col: RO, sub: "y ni un bloque.", z: [600, 830, 1.3], n: "0", nc: RO, m: Cae },
    { t: ["ENTRENAS", "AGUANTE"], col: AM, sub: "Entrenas aguante,", z: [620, 830, 1.4], n: "20", m: <><Fondo /><Barra /><Dominada t={0.1} /></> },
    { t: ["NO FUERZA"], col: RO, sub: "no fuerza.", z: [600, 790, 1.55], m: Corto }, SESION] },
  { n: "B · Deja de hacerlas", d: "Prohíbe justo lo que hace todo el mundo", f: [
    { t: ["¿TE SALEN", "VEINTE?"], col: AM, sub: "Si te salen veinte dominadas,", z: [620, 830, 1.4], n: "20", m: Tira },
    { t: ["¿TE SALEN", "VEINTE?"], col: AM, sub: "Si te salen veinte dominadas,", z: [540, 700, 1.9], m: <><Fondo /><Barra /><Dominada t={0.9} /></> },
    { t: ["DEJA DE", "HACERLAS"], col: RO, sub: "deja de hacerlas.", z: [620, 830, 1.4], n: "✕", nc: RO, m: <><Fondo /><Barra /><Dominada t={0.1} g="miedo" /></> },
    { t: ["HAZ DOCE"], col: VE, sub: "Haz doce.", z: [620, 830, 1.4], n: "12", nc: VE, m: Tira }, SESION] },
  { n: "C · Cuarenta intentos, el mismo bloque", d: "Lo ha vivido todo el mundo; menos sorpresa", f: [
    { t: ["INTENTO", "CUARENTA"], col: RO, sub: "Cuarenta intentos.", z: [600, 830, 1.3], n: "40", nc: RO, m: Corto },
    { t: ["EL MISMO", "BLOQUE"], col: RO, sub: "El mismo bloque.", z: [600, 830, 1.3], n: "40", nc: RO, m: Cae },
    { t: ["¿MÁS", "INTENTOS?"], col: AM, sub: "¿Más intentos?", z: [610, 1290, 1.4], m: <><Fondo /><EnCajon x={440} f={5} q="ella" cara="dolor" cansa={1} /></> },
    { t: ["MÁS FUERZA"], col: VE, sub: "Más fuerza.", z: [620, 830, 1.4], m: Tira }, SESION] }];
const Hoja: React.FC<{ filas: typeof FILAS }> = ({ filas }) => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
  {filas.map((r, j) => <React.Fragment key={j}>
    <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
    {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
  </React.Fragment>)}
</AbsoluteFill>;
export const HojaRutina: React.FC = () => <Hoja filas={FILAS} />;
export const HojaRutina2: React.FC = () => <Hoja filas={FILAS2} />;
