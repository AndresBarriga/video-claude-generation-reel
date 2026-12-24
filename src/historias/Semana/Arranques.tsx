// Hoja de los 3 arranques de «Repetir el lunes» (E123 v5, puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import type { Gesto } from "../Giro/Espalda";
import { Presa, Magnesio, NA, AZ, RS, VD } from "../Altos/muro";
import { Cuerpo3 } from "../Altos/Cuerpo3";
import { cayendo, cuelga, deFrente } from "../Altos/poses";
import type { Pose } from "../Altos/esqueleto";
const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C", VE = "#4CC38A";
const n3 = (x: number, y: number, n: number) => ({ x, y, n });
/** Ropa de cada día: es la misma persona, cambia la camiseta. */
const ROPA = [["#E8604C", "#B5402F"], ["#3FA7A0", "#2A7772"], ["#9A7FD6", "#6F58A8"], ["#E3A33B", "#AD7720"], ["#5C93DD", "#3C69A6"]];
const Ella: React.FC<{ p: Pose; g?: Gesto; r?: number; sombra?: boolean; cae?: number }> = ({ r = 0, ...q }) => <g style={{ "--e-top": ROPA[r % 5][0], "--e-topS": ROPA[r % 5][1], "--e-piel": "#A66E48", "--e-pielS": "#7F5032", "--e-pelo": "#1E1512", "--e-peloL": "#46322A", "--e-malla": "#252C3B", "--e-mallaS": "#171C27" } as React.CSSProperties}><Cuerpo3 q="ella" {...q} /></g>;
const X = 540, SIG = { x: 660, y: 420 };
/** El paso: cuelga de la azul e intenta la amarilla. */
const intenta: Pose = { ...cuelga(X, "ella"), cadera: n3(X + 6, 948, 118), hombros: n3(X + 26, 800, 104), nod: 16, manoD: n3(SIG.x - 14, 486, 90), agD: 0, manoI: n3(X - 30, 641, 82), codoD: n3(1, 0.3, 0.5), pieI: n3(X - 66, 1276, 52), pieD: n3(X + 66, 1276, 52) };
const resbala: Pose = { ...intenta, cadera: n3(X + 4, 1020, 178), hombros: n3(X + 22, 868, 170), manoD: n3(SIG.x + 34, 596, 170), manoI: n3(X - 32, 656, 96), agI: 0.25, dirD: 24, pieD: n3(X + 150, 1296, 130), pieGD: -70 };
const vuela = (y: number): Pose => cayendo(X + 40, y);
const SO = "drop-shadow(14px 20px 0 rgba(8,12,22,.4))";
/** Roco de noche: panel azul oscuro, volúmenes de madera y una franja de luz. Distinto del de «Claro, eres alto». */
const Pared: React.FC = () => <g>
  <defs><linearGradient id="se-p" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#46618A" /><stop offset="1" stopColor="#2A3D5E" /></linearGradient><radialGradient id="se-l"><stop offset="0" stopColor="#A9C8F0" stopOpacity=".5" /><stop offset="1" stopColor="#A9C8F0" stopOpacity="0" /></radialGradient></defs>
  <rect x={-1600} y={-1200} width={4400} height={2900} fill="url(#se-p)" /><ellipse cx={560} cy={640} rx={820} ry={900} fill="url(#se-l)" />
  {[-1240, -620, 0, 900, 1520].map((x) => <path key={x} d={`M${x} -1200 V1640`} stroke="#22334F" strokeWidth={7} />)}{[-520, 220, 1120].map((y) => <path key={y} d={`M-1600 ${y} H2800`} stroke="#22334F" strokeWidth={7} />)}
  {Array.from({ length: 24 * 16 }, (_, i) => <circle key={i} cx={-1500 + (i % 24) * 175 + 60} cy={-1050 + Math.floor(i / 24) * 168} r={5.5} fill="#1D2C46" />)}
  <g style={{ filter: SO }}><path d="M-20 1080 L250 860 L-240 700 Z" fill="#D9AE78" /><path d="M-20 1080 L250 860 L30 880 Z" fill="#A97C4A" /><path d="M-240 700 L30 880 L-20 1080 Z" fill="#C3945D" /><path d="M900 940 L1270 1120 L1160 720 Z" fill="#D9AE78" /><path d="M900 940 L1270 1120 L1120 930 Z" fill="#A97C4A" /><path d="M80 210 L330 60 L70 -90 Z" fill="#D9AE78" /><path d="M80 210 L330 60 L150 60 Z" fill="#A97C4A" /></g>
  {([[230, 470, VD], [150, 1310, VD], [900, 560, RS], [960, 1280, RS], [330, 160, RS], [880, 120, VD]] as const).map(([x, y, c], i) => <g key={i} opacity={0.75}><Presa x={x} y={y} c={c[0]} s={c[1]} o={c[2]} w={0.75} pie={i % 2 === 1} /></g>)}
</g>;
const Paso: React.FC<{ aro?: number }> = ({ aro = 0 }) => <g><Magnesio x={X - 6} y={636} /><Presa x={X - 6} y={636} c={AZ[0]} s={AZ[1]} o={AZ[2]} w={1.1} /><Presa x={SIG.x} y={SIG.y} c={NA[0]} s={NA[1]} o={NA[2]} aro={aro} />{[[-40, 1020], [130, 1006]].map(([d, y]) => <Presa key={y} x={X + d} y={y} c={AZ[0]} s={AZ[1]} o={AZ[2]} pie w={0.8} />)}{[-66, 66].map((d) => <Presa key={d} x={X + d} y={1296} c={AZ[0]} s={AZ[1]} o={AZ[2]} pie />)}</g>;
const Suelo: React.FC = () => <g><rect x={-1600} y={1640} width={4400} height={1100} fill="#8E3B37" /><rect x={-1600} y={1640} width={4400} height={34} fill="#C25A52" /><path d="M-1600 1700 H2800" stroke="#6C2A28" strokeWidth={5} strokeDasharray="26 14" />{[-300, 500, 1300].map((x) => <path key={x} d={`M${x} 1644 V2700`} stroke="#6C2A28" strokeWidth={7} />)}</g>;
const Estela: React.FC<{ y: number }> = ({ y }) => <g stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.6}>{[-190, -90, 70, 180].map((d, i) => <path key={d} d={`M${X + d} ${y - 400 - i * 24} v-${130 + 30 * (i % 2)}`} />)}</g>;
const Patina: React.FC = () => <g stroke={RO} strokeWidth={11} strokeLinecap="round"><path d={`M${X + 206} 1268 l36 -18 M${X + 214} 1302 h42 M${X + 202} 1336 l34 20`} /></g>;
type Dia = { d: string; t?: string; r?: number };
/** L · X · V: el único medidor. Se llena de lunes. */
const Tira: React.FC<{ v: Dia[]; y?: number }> = ({ v, y = 1390 }) => <div style={{ position: "absolute", top: y, left: 60, width: 960, display: "flex", gap: 20 }}>{v.map((x, i) => <div key={i} style={{ flex: 1, height: 210, borderRadius: 26, overflow: "hidden", border: `7px solid ${T}`, background: x.t ? "#fff" : "rgba(255,255,255,.28)", textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800 }}><div style={{ background: x.t ? ROPA[x.r ?? 0][0] : "#5B6B83", color: "#fff", fontSize: 40, lineHeight: "62px", height: 62 }}>{x.d}</div><div style={{ fontSize: (x.t ?? "").length > 6 ? 58 : 76, lineHeight: "134px", color: T }}>{x.t ?? ""}</div></div>)}</div>;
const Boca: React.FC<{ t: string; x: number; y: number; w: number; cola: number; c?: string }> = ({ t, x, y, w, cola, c = "#fff" }) => <g><path d={`M${x + cola - 34} ${y + 120} L${x + cola + (cola > w / 2 ? 46 : -46)} ${y + 236} L${x + cola + 44} ${y + 120} Z`} fill={c} stroke={T} strokeWidth={10} strokeLinejoin="round" /><rect x={x} y={y} width={w} height={150} rx={52} fill={c} stroke={T} strokeWidth={10} /><rect x={x + cola - 28} y={y + 126} width={64} height={18} fill={c} /><text x={x + w / 2} y={y + 101} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={78} fill={T}>{t}</text></g>;
type F = { t: string[]; col?: string; tam?: number; sub: string; z?: [number, number, number, number?]; m?: React.ReactNode; todo?: React.ReactNode; tira?: Dia[]; esq?: string };
export const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", background: "#2A3D5E" }}>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{f.todo ?? <g transform={`translate(540 1010) scale(${f.z![2]}) rotate(${f.z![3] ?? 0}) translate(${-f.z![0]} ${-f.z![1]})`}><Pared /><Suelo />{f.m}</g>}</svg>
  <div style={{ position: "absolute", top: 255, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: f.tam ?? 136, lineHeight: 0.98, color: "#fff", WebkitTextStroke: `24px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col : undefined }}>{l}</div>)}</div>
  {f.tira && <Tira v={f.tira} />}
  <div style={{ position: "absolute", top: 1650, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 58, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
</div>;
/** 150 días = 10 × 15: la misma persona, el mismo paso. `n` = cuántos se ven. */
const Dias: React.FC<{ cols: number; filas: number }> = ({ cols, filas }) => { const w = 1080 / cols, h = 1920 / filas, k = Math.max(w / 620, h / 1100) * 0.98; return <g>{Array.from({ length: cols * filas }, (_, i) => { const x = (i % cols) * w, y = Math.floor(i / cols) * h; return <svg key={i} x={x} y={y} width={w} height={h} viewBox={`0 0 ${w} ${h}`}><rect width={w} height={h} fill={(i + Math.floor(i / cols)) % 2 ? "#3A5480" : "#324A72"} /><g transform={`translate(${w / 2} ${h / 2}) scale(${k}) translate(${-X - 20} -830)`}><Paso /><Ella p={i % 3 === 2 ? resbala : intenta} g={i % 3 === 2 ? "miedo" : "esfuerzo"} r={(i * 7) % 5} sombra={false} /></g></svg>; })}</g>; };
const LU = (n: number): Dia[] => ["LUN", "MIÉ", "VIE"].map((d, i) => ({ d, t: i < n ? "LUNES" : undefined, r: i }));
const AMIGA = { "--e-piel": "#E3B48E", "--e-pielS": "#C08F69" } as React.CSSProperties;
export const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Repetir el lunes", d: "choque · «¿cómo que repito el lunes?»", f: [
    { t: ["PAGAS", "50 € AL MES"], col: AM, sub: "Pagas cincuenta euros", z: [620, 590, 2, -3], m: <><Paso aro={1} /><Ella p={intenta} g="esfuerzo" /></> },
    { t: ["PAGAS", "50 € AL MES"], col: AM, sub: "al mes", z: [600, 740, 1.3, -5], m: <><Paso /><Ella p={resbala} g="miedo" /><Patina /></> },
    { t: ["POR REPETIR", "EL LUNES"], col: RO, sub: "por repetir el lunes.", z: [580, 1090, 1.3, 4], tira: LU(1), m: <><Paso /><Estela y={1220} /><Ella p={vuela(1220)} g="miedo" cae={-14} /></> },
    { t: ["MIÉRCOLES:", "OTRO LUNES"], col: RO, tam: 128, sub: "El miércoles, otro lunes.", z: [640, 640, 1.65, 3], tira: LU(2), m: <><Paso /><Ella p={resbala} g="miedo" r={1} /></> },
    { t: ["VIERNES:", "OTRO LUNES"], col: RO, tam: 128, sub: "El viernes, otro lunes.", z: [580, 960, 1.08], tira: LU(3), m: <><Paso /><Estela y={1090} /><Ella p={vuela(1090)} g="miedo" r={2} cae={-14} /></> }] },
  { n: "B · ¿Qué toca hoy?", d: "misterio · «¿qué hace la otra?»", f: [
    { t: [], sub: "—¿Qué toca hoy?", z: [600, 740, 1.3, -4], m: <><Paso /><Ella p={{ ...resbala, mira: -130, nod: 0 }} g="miedo" /><Patina /><Boca t="¿Qué toca hoy?" x={290} y={300} w={620} cola={90} /></> },
    { t: ["PUES…", "ESCALAR"], col: AM, sub: "—Pues… escalar.", z: [560, 1130, 2.3], m: <Ella p={deFrente(560, "ella", 180)} g="miedo" /> },
    { t: ["LUNES"], col: RO, sub: "El lunes, escalar.", z: [580, 1010, 1.3, 4], tira: [{ d: "LUN", t: "ESCALAR", r: 0 }, { d: "MIÉ" }, { d: "VIE" }], m: <><Paso /><Estela y={1130} /><Ella p={vuela(1130)} g="miedo" cae={-14} /></> },
    { t: ["MIÉRCOLES"], col: RO, sub: "El miércoles, escalar.", z: [640, 640, 1.65, 3], tira: [{ d: "LUN", t: "ESCALAR", r: 0 }, { d: "MIÉ", t: "ESCALAR", r: 1 }, { d: "VIE" }], m: <><Paso /><Ella p={resbala} g="miedo" r={1} /></> },
    { t: ["ELLA, LOS", "MISMOS DÍAS"], col: VE, tam: 122, sub: "Ella viene los mismos días.", z: [600, 700, 1.45], m: <><Paso /><g style={AMIGA}><Cuerpo3 q="ella" p={{ ...intenta, manoD: n3(SIG.x, 425, 82), agD: 1, cadera: n3(X + 52, 772, 96), hombros: n3(X + 62, 626, 92), pieD: n3(X + 130, 986, 52), pieI: n3(X - 40, 1000, 52), nod: 8 }} g="alivio" /></g></> }] },
  { n: "C · Ciento cincuenta días", d: "cuenta atrás · «¿le saldrá algún día?»", f: [
    { t: ["DÍA 1"], col: AM, tam: 210, sub: "Ciento cincuenta días", z: [620, 590, 2, -3], m: <><Paso aro={1} /><Ella p={intenta} g="esfuerzo" /></> },
    { t: ["DÍA 58"], col: AM, tam: 210, sub: "de rocódromo", z: [640, 650, 1.6, 4], m: <><Paso /><Ella p={resbala} g="miedo" r={1} /><Patina /></> },
    { t: ["DÍA 112"], col: AM, tam: 210, sub: "este año.", z: [580, 960, 1.25, -4], m: <><Paso /><Estela y={1110} /><Ella p={vuela(1110)} g="miedo" r={2} cae={-14} /></> },
    { t: ["DÍA 150"], col: AM, tam: 210, sub: "Y todos,", todo: <Dias cols={3} filas={4} /> },
    { t: ["150 DÍAS", "EL MISMO"], col: RO, tam: 150, sub: "el mismo.", todo: <Dias cols={10} filas={15} /> }] },
];
export const HojaSemana: React.FC = () => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
  {FILAS.map((r, j) => <React.Fragment key={j}>
    <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
    {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
  </React.Fragment>)}
</AbsoluteFill>;
