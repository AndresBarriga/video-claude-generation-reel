// Hoja de los 3 arranques de «Repetir el lunes» (E123 v5, puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import type { Gesto } from "../Giro/Espalda";
import { Presa, Magnesio, NA, AZ, RS, VD } from "../Altos/muro";
import { Cuerpo3 } from "../Altos/Cuerpo3";
import { cayendo, cuelga, dePie, pieAlto, sentado } from "../Altos/poses";
import type { Pose } from "../Altos/esqueleto";
const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C", VE = "#4CC38A";
export const n3 = (x: number, y: number, n: number) => ({ x, y, n });
/** Camisetas de él: mismo personaje de siempre (gorro teja, barba), otro día. */
export const ROPA = [["#3F7F86", "#2A5A60"], ["#D9705C", "#A84C3C"], ["#7E6BB8", "#5B4B8E"], ["#5E8F56", "#42693C"]];
export const X = 540, SO = "drop-shadow(14px 20px 0 rgba(8,12,22,.34))";
// ——— Gestos de él (1,90). Sin cara de susto: esfuerzo, normal o risa.
export const estirado: Pose = { ...cuelga(X, "el"), cadera: n3(X + 8, 1000, 130), hombros: n3(X + 24, 832, 112), nod: 14, manoD: n3(X + 104, 578, 92), agD: 0, manoI: n3(X - 36, 641, 82), codoD: n3(1, 0.3, 0.5) };
export const pie = pieAlto(X, "el"), vuela = (y: number): Pose => ({ ...cayendo(X + 40, y), nod: 4 });
/** Zonas del roco: cambia la pared, los volúmenes y el color del bloque. */
export const ZONA = [
  { p: ["#4A678F", "#2D4164", "#22334F"], v: ["#D9AE78", "#C3945D", "#A97C4A"], b: AZ },
  { p: ["#E3D3B8", "#C6B08C", "#A8916C"], v: ["#4F7C84", "#3E656C", "#2D4C52"], b: RS },
  { p: ["#8FB3A6", "#658C80", "#4E7167"], v: ["#F0E3CB", "#D8C7A6", "#B6A27F"], b: NA },
  { p: ["#C9D3DE", "#A3B2C2", "#8697A9"], v: ["#E08A5B", "#C26F42", "#96522E"], b: VD },
];
export const Pared: React.FC<{ z?: number }> = ({ z = 0 }) => { const c = ZONA[z], id = `se-p${z}`; return <g>
  <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c.p[0]} /><stop offset="1" stopColor={c.p[1]} /></linearGradient><radialGradient id="se-l"><stop offset="0" stopColor="#fff" stopOpacity=".34" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient></defs>
  <rect x={-1600} y={-1200} width={4400} height={2900} fill={`url(#${id})`} /><ellipse cx={560} cy={640} rx={820} ry={900} fill="url(#se-l)" />
  {[-1240, -620, 0, 900, 1520].map((x) => <path key={x} d={`M${x} -1200 V1640`} stroke={c.p[2]} strokeWidth={7} />)}{[-520, 220, 1120].map((y) => <path key={y} d={`M-1600 ${y} H2800`} stroke={c.p[2]} strokeWidth={7} />)}
  {Array.from({ length: 24 * 16 }, (_, i) => <circle key={i} cx={-1500 + (i % 24) * 175 + 60} cy={-1050 + Math.floor(i / 24) * 168} r={5.5} fill={c.p[2]} />)}
  <g style={{ filter: SO }} transform={["", "translate(1080 60) scale(-1 1)", "translate(-90 -190)", "translate(1180 -120) scale(-1 1)"][z]}><path d="M-20 1080 L250 860 L-240 700 Z" fill={c.v[0]} /><path d="M-20 1080 L250 860 L30 880 Z" fill={c.v[2]} /><path d="M-240 700 L30 880 L-20 1080 Z" fill={c.v[1]} /><path d="M900 940 L1270 1120 L1160 720 Z" fill={c.v[0]} /><path d="M900 940 L1270 1120 L1120 930 Z" fill={c.v[2]} /></g>
  {([[200, 440], [150, 1310], [930, 520], [960, 1290], [330, 130], [880, 90]] as const).map(([x, y], i) => { const k = ZONA[(z + 1 + (i % 3)) % 4].b; return <g key={i} opacity={0.7}><Presa x={x} y={y} c={k[0]} s={k[1]} o={k[2]} w={0.75} pie={i % 2 === 1} /></g>; })}
</g>; };
export type Tipo = "estira" | "pie" | "vuela" | "ella";
/** Las presas de cada bloque, del color de su zona. */
export const Bloque: React.FC<{ t: Tipo; z: number; aro?: number }> = ({ t, z, aro = 0 }) => { const c = ZONA[z].b, q = { c: c[0], s: c[1], o: c[2] }; return <g><Magnesio x={X} y={636} /><Presa x={X} y={636} {...q} w={1.12} />{t === "estira" || t === "vuela" ? <Presa x={X + 130} y={446} {...q} aro={aro} /> : <Presa x={X - 96} y={452} {...q} w={0.9} />}{t !== "estira" && <Presa x={X + 178} y={1000} {...q} pie w={1.1} />}<Presa x={X - 66} y={1296} {...q} pie /><Presa x={X + 66} y={1296} {...q} pie /></g>; };
export const El: React.FC<{ t: Exclude<Tipo, "ella">; g?: Gesto; r?: number; y?: number; sombra?: boolean }> = ({ t, g = "esfuerzo", r = 0, y = 1130, sombra }) => <Cuerpo3 q="el" p={t === "estira" ? estirado : t === "pie" ? pie : vuela(y)} g={g} ropa={ROPA[r]} sombra={sombra} />;
export const Ella: React.FC<{ g?: Gesto; mira?: number }> = ({ g = "alivio", mira }) => <Cuerpo3 q="ella" p={{ ...dePie(X), ...(mira ? { mira, nod: 0 } : {}) }} g={g} />;
/** Una escena entera; `esp` la refleja para que no parezca el mismo bloque. */
export const Esc: React.FC<{ z: number; esp?: boolean; children: React.ReactNode }> = ({ z, esp, children }) => <g transform={esp ? "translate(1080 0) scale(-1 1)" : undefined}><Pared z={z} /><Suelo />{children}</g>;
export const Suelo: React.FC = () => <g><rect x={-1600} y={1640} width={4400} height={1100} fill="#8E3B37" /><rect x={-1600} y={1640} width={4400} height={34} fill="#C25A52" /><path d="M-1600 1700 H2800" stroke="#6C2A28" strokeWidth={5} strokeDasharray="26 14" />{[-300, 500, 1300].map((x) => <path key={x} d={`M${x} 1644 V2700`} stroke="#6C2A28" strokeWidth={7} />)}</g>;
export const Estela: React.FC<{ y: number }> = ({ y }) => <g stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6}>{[-190, -90, 70, 180].map((d, i) => <path key={d} d={`M${X + d} ${y - 400 - i * 24} v-${130 + 30 * (i % 2)}`} />)}</g>;
type Dia = { d: string; t?: string; r?: number };
/** L · X · V: el único medidor. Se llena de lunes. */
const Tira: React.FC<{ v: Dia[]; y?: number }> = ({ v, y = 1390 }) => <div style={{ position: "absolute", top: y, left: 60, width: 960, display: "flex", gap: 20 }}>{v.map((x, i) => <div key={i} style={{ flex: 1, height: 210, borderRadius: 26, overflow: "hidden", border: `7px solid ${T}`, background: x.t ? "#fff" : "rgba(255,255,255,.28)", textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800 }}><div style={{ background: x.t ? ROPA[x.r ?? 0][0] : "#5B6B83", color: "#fff", fontSize: 40, lineHeight: "62px", height: 62 }}>{x.d}</div><div style={{ fontSize: (x.t ?? "").length > 6 ? 50 : 76, lineHeight: (x.t ?? "").length > 6 ? "56px" : "134px", paddingTop: (x.t ?? "").length > 6 ? 11 : 0, color: T }}>{x.t ?? ""}</div></div>)}</div>;
/** El nivel no se mueve: el único medidor de la fila A. */
const Grado: React.FC<{ c?: string }> = ({ c = "#fff" }) => <div style={{ position: "absolute", top: 1440, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800 }}><span style={{ display: "inline-block", background: c, color: T, border: `8px solid ${T}`, borderRadius: 30, padding: "6px 44px 12px", fontSize: 92 }}>GRADO: 6A</span></div>;
const Boca: React.FC<{ t: string; x: number; y: number; w: number; cola: number; c?: string }> = ({ t, x, y, w, cola, c = "#fff" }) => <g><path d={`M${x + cola - 34} ${y + 120} L${x + cola + (cola > w / 2 ? 46 : -46)} ${y + 236} L${x + cola + 44} ${y + 120} Z`} fill={c} stroke={T} strokeWidth={10} strokeLinejoin="round" /><rect x={x} y={y} width={w} height={150} rx={52} fill={c} stroke={T} strokeWidth={10} /><rect x={x + cola - 28} y={y + 126} width={64} height={18} fill={c} /><text x={x + w / 2} y={y + 101} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={78} fill={T}>{t}</text></g>;
type F = { t: string[]; col?: string; tam?: number; sub: string; z?: [number, number, number, number?]; m?: React.ReactNode; todo?: React.ReactNode; tira?: Dia[]; grado?: string };
export const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", background: "#2A3D5E" }}>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{f.todo ?? <g transform={`translate(540 1010) scale(${f.z![2]}) rotate(${f.z![3] ?? 0}) translate(${-f.z![0]} ${-f.z![1]})`}>{f.m}</g>}</svg>
  <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: f.tam ?? 136, lineHeight: 0.98, color: "#fff", WebkitTextStroke: `24px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col : undefined }}>{l}</div>)}</div>
  {f.tira && <Tira v={f.tira} />}{f.grado && <Grado c={f.grado} />}
  <div style={{ position: "absolute", top: 1650, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 58, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
</div>;
/** El año entero: bloques distintos, mismo grado. */
const Ano: React.FC = () => <g>{Array.from({ length: 15 }, (_, i) => { const w = 360, h = 384, x = (i % 3) * w, y = Math.floor(i / 3) * h, t = (["estira", "pie", "vuela"] as const)[(i * 2 + Math.floor(i / 3)) % 3], z = (i * 3 + Math.floor(i / 3)) % 4; return <svg key={i} x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`}><g transform={`translate(${w / 2} ${h / 2}) scale(.42) translate(-560 -900)`}><Esc z={z} esp={i % 2 === 1}><Bloque t={t} z={z} /><El t={t} y={1060} g={t === "vuela" ? "alivio" : "esfuerzo"} r={(i * 3 + 1) % 4} sombra={false} /></Esc></g><rect width={w} height={h} fill="none" stroke={T} strokeWidth={10} /></svg>; })}</g>;
const LS = (n: number): Dia[] => ["LUN", "MIÉ", "VIE"].map((d, i) => ({ d, t: i < n ? "LO QUE SALGA" : undefined, r: i }));
export const Sentado: React.FC<{ x: number; g?: Gesto; r?: number; nod?: number; mira?: number }> = ({ x, g = "normal", r = 0, nod = 20, mira = 82 }) => <Cuerpo3 q="el" p={{ ...sentado(x), nod, mira }} g={g} ropa={ROPA[r]} />;
export const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · 150 días, el mismo grado", d: "choque · «¿cómo que el mismo?»", f: [
    { t: ["DÍA 1"], col: AM, tam: 200, sub: "Ciento cincuenta días de roco.", z: [610, 640, 1.75, -3], grado: "#fff", m: <Esc z={0}><Bloque t="estira" z={0} aro={1} /><El t="estira" /></Esc> },
    { t: ["DÍA 58"], col: AM, tam: 200, sub: "Bloques nuevos,", z: [500, 800, 1.45, 3], grado: "#fff", m: <Esc z={1} esp><Bloque t="pie" z={1} /><El t="pie" r={1} /></Esc> },
    { t: ["DÍA 112"], col: AM, tam: 200, sub: "risas,", z: [570, 1000, 1.25, -4], grado: "#fff", m: <Esc z={2}><Bloque t="vuela" z={2} /><Estela y={1100} /><El t="vuela" y={1100} g="alivio" r={2} /></Esc> },
    { t: ["DÍA 150"], col: AM, tam: 200, sub: "un año genial.", z: [540, 1330, 1.5], grado: "#fff", m: <Esc z={3}><Sentado x={530} g="alivio" r={3} nod={4} /></Esc> },
    { t: ["150 DÍAS", "MISMO GRADO"], col: RO, tam: 140, sub: "Y sigues en el mismo grado.", grado: "#FF8A70", todo: <Ano /> }] },
  { n: "B · Empezó después que tú", d: "comparación · «¿qué hace ella?»", f: [
    { t: ["EMPEZÓ", "DESPUÉS"], col: AM, sub: "Tu amiga empezó después", z: [560, 520, 1.6, -3], m: <Esc z={0}><Bloque t="ella" z={0} /><Ella /></Esc> },
    { t: ["QUE TÚ"], col: AM, tam: 170, sub: "que tú.", z: [540, 1380, 1.7], m: <Esc z={0}><Sentado x={530} nod={34} /></Esc> },
    { t: ["Y YA TE HA", "PASADO"], col: RO, sub: "Y ya te ha pasado.", z: [600, 940, 0.98], m: <Esc z={0}><Bloque t="ella" z={0} /><Ella mira={128} /><Sentado x={850} mira={-82} nod={34} /></Esc> },
    { t: ["MISMO ROCO,", "MISMOS DÍAS"], col: AM, tam: 124, sub: "Mismo roco. Mismos días.", z: [580, 800, 1.4, 3], tira: [{ d: "LUN", t: "ROCO", r: 0 }, { d: "MIÉ", t: "ROCO", r: 0 }, { d: "VIE", t: "ROCO", r: 0 }], m: <Esc z={1} esp><Bloque t="pie" z={1} /><El t="pie" /></Esc> },
    { t: ["TÚ, A LO", "QUE SALGA"], col: RO, sub: "Tú, a lo que salga. Ella, no.", z: [570, 1020, 1.3, -4], m: <Esc z={2}><Bloque t="vuela" z={2} /><Estela y={1100} /><El t="vuela" y={1100} g="alivio" /></Esc> }] },
  { n: "C · Lo que salga", d: "misterio · «¿y por qué no mejoro?»", f: [
    { t: [], sub: "—¿Qué toca hoy?", z: [600, 720, 1.4, -4], m: <Esc z={2}><Bloque t="estira" z={2} aro={1} /><El t="estira" g="normal" /><Boca t="¿Qué toca hoy?" x={330} y={190} w={620} cola={90} /></Esc> },
    { t: ["LO QUE", "SALGA"], col: AM, tam: 160, sub: "—Lo que salga.", z: [570, 1000, 1.3, 4], m: <Esc z={2}><Bloque t="vuela" z={2} /><Estela y={1100} /><El t="vuela" y={1100} g="alivio" /></Esc> },
    { t: ["LUNES"], col: AM, tam: 170, sub: "El lunes, ese.", z: [500, 760, 1.45, 3], tira: LS(1), m: <Esc z={1} esp><Bloque t="pie" z={1} /><El t="pie" r={0} /></Esc> },
    { t: ["MIÉRCOLES"], col: AM, tam: 150, sub: "El miércoles, ese otro.", z: [620, 700, 1.5, -3], tira: LS(2), m: <Esc z={3}><Bloque t="estira" z={3} /><El t="estira" r={1} /></Esc> },
    { t: ["¿Y POR QUÉ", "NO MEJORO?"], col: RO, tam: 130, sub: "¿Y por qué no mejoro?", z: [540, 1210, 1.6], tira: LS(3), m: <Esc z={0}><Sentado x={530} r={2} nod={6} /></Esc> }] },
];
const Hoja: React.FC<{ filas: typeof FILAS }> = ({ filas }) => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
  {filas.map((r, j) => <React.Fragment key={j}>
    <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
    {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
  </React.Fragment>)}
</AbsoluteFill>;

export const HojaSemana: React.FC = () => <Hoja filas={FILAS} />;
/** Fila B elegida por Andrés (24-dic 09:46), con el F0 corregido: los dos grandes en el mismo encuadre. */
const Dos: React.FC<{ dy?: number; g?: Gesto }> = ({ dy = 330, g = "alivio" }) => <Esc z={0}><g transform={`translate(-40 ${dy})`}><Bloque t="ella" z={0} /><Ella g={g} /></g><Sentado x={850} mira={-82} nod={34} /></Esc>;
const ELEGIDA: typeof FILAS = [{ n: "Empezó después que tú", d: "los dos desde el primer fotograma", f: [
  { t: ["EMPEZÓ DESPUÉS", "QUE TÚ"], col: AM, tam: 124, sub: "Tu amiga empezó después", z: [690, 1085, 1.32], m: <Dos /> },
  { t: ["EMPEZÓ DESPUÉS", "QUE TÚ"], col: AM, tam: 124, sub: "que tú.", z: [800, 1390, 1.75, 3], m: <Dos /> },
  { t: ["Y YA TE HA", "ADELANTADO"], col: RO, tam: 132, sub: "Y ya te ha adelantado.", z: [520, 790, 1.75, -3], m: <Dos /> },
  { ...FILAS[1].f[3], t: ["MISMO SITIO,", "MISMOS DÍAS"], sub: "Mismo rocódromo. Mismos días." },
  { ...FILAS[1].f[4], sub: "Tú vas a lo que salga." }] }];
export const HojaSemanaElegida: React.FC = () => <Hoja filas={ELEGIDA} />;
