// Hoja de los 3 arranques de «Cincuenta segundos» (E142, puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Fondo, Tabla, Cuelga, Sentado, T, AM, RO, VE } from "./sala";
type F = { t: string[]; col?: string; sub: string; z: [number, number, number]; m: React.ReactNode; crono?: [string, number, string]; marca?: number; falta?: boolean };
/** Reloj redondo con arco: [texto, fracción, color]. */
const Crono: React.FC<{ v: [string, number, string] }> = ({ v: [t, k, c] }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform="translate(880 1130)">
  <circle r={150} fill={T} stroke="#fff" strokeWidth={10} /><circle r={122} fill="none" stroke="#33404F" strokeWidth={22} /><circle r={122} fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${k * 766} 800`} transform="rotate(-90)" />
  <text textAnchor="middle" y={28} fontFamily={fuenteTitulo} fontWeight={800} fontSize={86} fill="#fff">{t}</text></g></svg>;
/** Cinco colgadas: n = la que va ahora (la 5.ª, en rojo). */
const Marca: React.FC<{ n: number }> = ({ n }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{[1, 2, 3, 4, 5].map((i) => { const on = i <= n, act = i === n, c = i === 5 && on ? RO : on ? VE : "#33404F"; return <g key={i} transform={`translate(985 ${960 + i * 92}) scale(.72)`}><circle r={act ? 60 : 46} fill={c} stroke="#fff" strokeWidth={act ? 10 : 5} /><text textAnchor="middle" y={act ? 22 : 17} fontFamily={fuenteTitulo} fontWeight={800} fontSize={act ? 62 : 48} fill="#fff">{i}</text></g>; })}</svg>;
/** Reloj de 3 minutos: uno hecho (verde) y los dos que faltan (rojo). */
const Falta: React.FC = () => { const a = (k: number) => `${190 * Math.sin(k * 2 * Math.PI)} ${-190 * Math.cos(k * 2 * Math.PI)}`; return <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform="translate(790 820)"><circle r={222} fill={T} stroke="#fff" strokeWidth={12} /><path d={`M0 0 L${a(0)} A190 190 0 0 1 ${a(1 / 3)} Z`} fill={VE} /><path d={`M0 0 L${a(1 / 3)} A190 190 0 0 1 ${a(2 / 3)} Z M0 0 L${a(2 / 3)} A190 190 0 0 1 ${a(1)} Z`} fill={RO} stroke={T} strokeWidth={10} />{["1", "2", "3"].map((n, i) => <text key={n} x={112 * Math.sin((i * 2 + 1) * Math.PI / 3)} y={-112 * Math.cos((i * 2 + 1) * Math.PI / 3) + 28} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={84} fill="#fff">{i ? "?" : "1"}</text>)}</g></svg>; };
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 1130) scale(${f.z[2]}) translate(${-f.z[0]} ${-f.z[1]})`}><Fondo />{f.m}</g></svg>
  <div style={{ position: "absolute", top: 215, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 118, lineHeight: 1.0, color: "#fff", WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col : undefined }}>{l}</div>)}</div>
  {f.crono && <Crono v={f.crono} />}{f.marca && <Marca n={f.marca} />}{f.falta && <Falta />}
  <div style={{ position: "absolute", top: 1640, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 58, color: "#fff", background: "rgba(20,27,38,.86)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
</div>;
const L = 280, R = 800, Dos: React.FC<{ g?: "esfuerzo" | "miedo"; resb?: number }> = ({ g = "esfuerzo", resb = 0 }) => <><Tabla x={L} /><Tabla x={R} /><Cuelga x={L} q="el" g={g} resb={resb} arde={1} /><Sentado x={R - 40} /></>;
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Cincuenta segundos", d: "Una cifra que parece mentira. ¿Cómo va a bastar?", f: [
    { t: ["50", "SEGUNDOS"], col: AM, sub: "Cincuenta segundos.", z: [560, 830, 1.45], crono: ["0:50", 1, RO], m: <><Tabla x={540} /><Cuelga x={540} /></> },
    { t: ["Y YA ESTÁ"], col: AM, sub: "Es todo lo que te cuelgas.", z: [545, 660, 2.1], crono: ["0:31", 0.62, RO], m: <><Tabla x={540} /><Cuelga x={540} arde={1} bal={14} /></> },
    { t: ["¿Y EL RESTO?"], col: AM, sub: "¿Y el resto?", z: [560, 830, 1.35], crono: ["0:00", 0, RO], m: <><Tabla x={540} /><Cuelga x={540} resb={1} g="miedo" /></> },
    { t: ["SENTADO"], col: VE, sub: "Sentado.", z: [640, 1300, 1.35], crono: ["12:00", 1, VE], m: <><Tabla x={540} /><Sentado x={480} /></> },
    { t: ["ASÍ GANAS", "FUERZA"], col: VE, sub: "Y así se gana fuerza.", z: [540, 1010, 0.98], crono: ["11:20", 0.94, VE], m: <><Tabla x={540} /><Sentado x={300} /></> }] },
  { n: "B · Sales reventado", d: "Lo que todos creen que es buena señal", f: [
    { t: ["SALES", "REVENTADO"], col: RO, sub: "Sales del roco reventado.", z: [560, 830, 1.45], m: <><Tabla x={540} /><Cuelga x={540} q="el" resb={1} g="miedo" /></> },
    { t: ["SALES", "REVENTADO"], col: RO, sub: "Los brazos no te cierran.", z: [600, 1290, 1.4], m: <><Tabla x={540} /><Sentado x={480} q="el" cara="dolor" /></> },
    { t: ["¿BUENA", "SEÑAL?"], col: AM, sub: "Parece buena señal.", z: [560, 830, 1.35], m: <><Tabla x={540} /><Cuelga x={540} q="el" arde={1} /></> },
    { t: ["PARA FUERZA,", "NO"], col: RO, sub: "Para ganar fuerza, no.", z: [545, 660, 2.1], m: <><Tabla x={540} /><Cuelga x={540} q="el" arde={1} bal={16} /></> },
    { t: ["3 EJERCICIOS", "1 REGLA"], col: AM, sub: "Tres ejercicios, una regla.", z: [540, 1040, 0.98], m: <><Tabla x={540} /><Cuelga x={540} /></> }] },
  { n: "C · Él no para, ella se sienta", d: "¿Quién gana más fuerza?", f: [
    { t: ["ÉL", "NO PARA"], col: RO, sub: "Él no para.", z: [540, 1030, 1], m: <Dos /> },
    { t: ["ELLA SE", "SIENTA"], col: VE, sub: "Ella se sienta", z: [880, 1290, 1.4], m: <Dos /> },
    { t: ["3 MINUTOS"], col: VE, sub: "tres minutos.", z: [880, 1290, 1.4], crono: ["3:00", 1, VE], m: <Dos /> },
    { t: ["CADA VEZ"], col: AM, sub: "Cada vez que se cuelga.", z: [800, 830, 1.45], m: <><Tabla x={L} /><Tabla x={R} /><Cuelga x={R} /></> },
    { t: ["¿QUIÉN GANA", "FUERZA?"], col: AM, sub: "¿Quién gana más fuerza?", z: [540, 1030, 1], m: <Dos g="miedo" resb={1} /> }] },
];
/** Elegido (Andrés, 24-dic 09:30): tres frases enlazadas; cada una responde a la anterior y abre otra. */
const ELEGIDO: typeof FILAS = [{ n: "Te faltan dos minutos", d: "Tres frases: cada una responde a la anterior y abre otra duda", f: [
  { t: ["QUINTA", "COLGADA"], col: RO, sub: "Quinta colgada:", z: [570, 830, 1.45], marca: 5, m: <><Tabla x={540} /><Cuelga x={540} q="el" resb={1} g="miedo" /></> },
  { t: ["SE TE ABREN", "LOS DEDOS"], col: RO, sub: "se te abren los dedos.", z: [600, 670, 2.2], marca: 5, m: <><Tabla x={540} /><Cuelga x={540} q="el" resb={1} g="miedo" /></> },
  { t: ["LA PRIMERA,", "PERFECTA"], col: VE, sub: "Y la primera, perfecta.", z: [570, 830, 1.45], marca: 1, m: <><Tabla x={540} /><Cuelga x={540} q="el" g="alivio" /></> },
  { t: ["NO TE FALTA", "FUERZA"], col: AM, sub: "No te falta fuerza.", z: [580, 1290, 1.4], m: <><Tabla x={540} /><Sentado x={480} q="el" cara="dolor" /></> },
  { t: ["TE FALTAN", "2 MINUTOS"], col: RO, sub: "Te faltan dos minutos.", z: [640, 1240, 1.2], falta: true, m: <Sentado x={440} q="el" cara="normal" /> }] }];
const Hoja: React.FC<{ filas: typeof FILAS }> = ({ filas }) => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
  {filas.map((r, j) => <React.Fragment key={j}>
    <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
    {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
  </React.Fragment>)}
</AbsoluteFill>;
export const HojaCincuenta: React.FC = () => <Hoja filas={FILAS} />;
export const HojaCincuentaElegido: React.FC = () => <Hoja filas={ELEGIDO} />;
