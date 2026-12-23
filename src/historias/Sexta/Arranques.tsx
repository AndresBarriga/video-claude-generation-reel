// Hoja de los 3 arranques de «La sexta chapa también es suelo» (E136, puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir.
// Todo a escala: 376 px = 1 m. Alturas de las chapas y caída, de videos/escalada/E136/cuentas.py.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import type { Gesto } from "../Giro/Espalda";
import { Cuerpo3 } from "../Altos/Cuerpo3";
import type { Pose } from "../Altos/esqueleto";
import { Agarre } from "../Altos/Pared3";
import { AZ, NA, RS, VD, SUELO } from "../Altos/muro";
const T = "#141B26", AM = "#FFC83D", RO = "#FF4D3D", VE = "#35C97A", AZU = "#4C8DDB", NAR = "#FF6A1F";
const PM = 376, X0 = 700, KA = 1.09;
const Y = (m: number) => SUELO - m * PM;
const CH = [3.1, 4.1, 5.2, 6.4, 7.7, 9.1, 10.6];
const NUDO = 9.1 - 1.05;
const w3 = (y: number, n: number) => ({ x: X0, y, n });
type P2 = [number, number];
/** Curva suave que pasa por los puntos. */
const curva = (p: P2[]) => p.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const a = p[Math.max(0, i - 2)], b = p[i - 1], d = p[Math.min(p.length - 1, i + 1)], k = 1 / 6; return `C${b[0] + (x - a[0]) * k} ${b[1] + (y - a[1]) * k} ${x - (d[0] - b[0]) * k} ${y - (d[1] - b[1]) * k} ${x} ${y}`; }).join(" ");
const Cuerda: React.FC<{ d: string; w?: number; luz?: string }> = ({ d, w = 11, luz }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round">{luz && <path d={d} stroke={luz} strokeWidth={w * 3.4} opacity={0.55} />}<path d={d} stroke="#8F3208" strokeWidth={w + 6} /><path d={d} stroke={NAR} strokeWidth={w} /><path d={d} stroke="#FFC39A" strokeWidth={w * 0.26} strokeDasharray="9 12" opacity={0.8} /></g>;
/** Cinta exprés de perfil: placa, mosquetón, cinta y mosquetón de la cuerda (morro hacia abajo). `y` = donde apoya la cuerda. */
const XC = X0 - 20;
const Cinta: React.FC<{ m: number; aro?: boolean }> = ({ m, aro }) => { const y = Y(m); return <g>{aro && <circle cx={XC} cy={y - 14} r={70} fill="none" stroke={AM} strokeWidth={10} />}
  <path d={`M${X0 + 2} ${y - 124} h-14 q-10 0 -10 10 v16 h24 Z`} fill="#8B97A6" stroke="#4A5668" strokeWidth={3} />
  <ellipse cx={XC} cy={y - 88} rx={9} ry={20} fill="none" stroke="#C9D2DC" strokeWidth={7} /><rect x={XC - 8} y={y - 76} width={16} height={44} rx={5} fill="#3D7FD0" /><rect x={XC - 8} y={y - 76} width={16} height={9} fill="#27598F" /><rect x={XC - 8} y={y - 41} width={16} height={9} fill="#27598F" />
  <ellipse cx={XC} cy={y - 14} rx={11} ry={23} fill="none" stroke="#C9D2DC" strokeWidth={8} /></g>; };
const COL = [AZ, NA, RS, VD];
/** Sala vista de perfil: pared a la derecha, a escala, con sus siete chapas. */
const Sala: React.FC<{ aro?: number }> = ({ aro }) => <g>
  <defs><linearGradient id="sx-f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8CA2B8" /><stop offset="1" stopColor="#BCCAD6" /></linearGradient></defs>
  <rect x={-4000} y={-4200} width={8000} height={5900} fill="url(#sx-f)" />
  {[-3300, -2000, -700].map((x) => <g key={x}>{[-3500, -2300].map((y) => <g key={y}><rect x={x - 200} y={y} width={760} height={760} rx={10} fill="#D6E3EC" stroke="#768CA3" strokeWidth={22} /><path d={`M${x + 180} ${y} v760 M${x - 200} ${y + 380} h760`} stroke="#8CA1B6" strokeWidth={14} /></g>)}</g>)}
  <path d="M-4000 -900 H-560 L-420 1640 H-4000 Z" fill="#9DB0C2" /><path d="M-560 -900 L-420 1640 H-350 L-500 -900 Z" fill="#7F94A9" /><path d="M-1500 -900 L-1440 1640 M-2500 -900 L-2470 1640 M-4000 380 H-440" stroke="#879CB1" strokeWidth={10} />
  {([[-760, -560, 0], [-980, -120, 1], [-640, 240, 2], [-1180, 620, 3], [-700, 900, 0], [-1700, -400, 1], [-1900, 300, 2], [-1640, 980, 3], [-940, 1300, 1]] as const).map(([x, y, i]) => <path key={`${x}${y}`} transform={`translate(${x} ${y})`} d="M-60 -10 Q-52 -30 -10 -32 Q50 -30 58 -8 Q56 28 10 34 Q-50 30 -60 -10 Z" fill={["#86A6CC", "#D3BD87", "#CF9C9C", "#93BDA5"][i]} />)}
  <rect x={X0 + 58} y={-4200} width={3000} height={5900} fill="#3E4F66" />{[-3700, -2900, -2100, -1300, -500, 300, 1100].map((y) => <g key={y}><path d={`M${X0 + 58} ${y} H${X0 + 260}`} stroke="#5F738B" strokeWidth={24} /><path d={`M${X0 + 62} ${y + 8} L${X0 + 260} ${y + 420}`} stroke="#52667E" strokeWidth={18} /></g>)}<rect x={X0 + 240} y={-4200} width={40} height={5840} fill="#6C8199" />
  <rect x={X0} y={-4200} width={58} height={5840} fill="#DDBE90" />{[18, 30, 43].map((d) => <path key={d} d={`M${X0 + d} -4200 V1640`} stroke="#BC9762" strokeWidth={4} />)}<rect x={X0} y={-4200} width={12} height={5840} fill="#CBD6E0" />
  <rect x={-4000} y={SUELO} width={8000} height={2600} fill="#2C4668" /><rect x={-4000} y={SUELO} width={8000} height={40} fill="#41648F" /><path d={`M-4000 ${SUELO + 62} H4000`} stroke="#1F3552" strokeWidth={6} strokeDasharray="30 16" />{[-2600, -1300, 100, 1300].map((x) => <path key={x} d={`M${x} ${SUELO + 4} v2600`} stroke="#1F3552" strokeWidth={8} />)}
  {Array.from({ length: 21 }, (_, i) => 0.55 + i * 0.52).filter((m) => (m < 6.75 || m > 9.3) && CH.every((c) => Math.abs(m - c + 0.12) > 0.17)).map((m, i) => <Agarre key={i} x={X0} y={Y(m)} col={COL[(i * 3) % 4]} az={90} x0={X0} pie={i % 3 === 1} />)}
  {CH.map((m, i) => <Cinta key={m} m={m} aro={aro === i + 1} />)}
</g>;
/* ---- él ---- */
const kn = (p: Pose): P2 => [X0 - p.cadera.n + 40, p.cadera.y - 50];
/** Chapando: mano izquierda en la presa, la derecha sube la cuerda. `sube` 0–1. */
const PRESAS = { mano: Y(NUDO) - 210, pd: Y(NUDO) + 312, pi: Y(NUDO) + 372 };
const chapa = (sube = 1): Pose => { const k = Y(NUDO), a = sube > 0.5; return { cadera: w3(k + 50, 204), hombros: w3(k - 120, 188), giro: 10, mira: 90, nod: a ? 20 : -6, manoI: w3(PRESAS.mano + 4, 82), manoD: a ? w3(k - 350, 70) : w3(k - 6, 104), dirD: a ? 0 : 40, agD: 1, agI: 1, alza: a ? 30 : 0, pieD: w3(PRESAS.pd - 20, 52), pieI: w3(PRESAS.pi - 20, 52), pieGD: 8, pieGI: -8, rodD: { x: 0.3, y: -0.5, n: 1 }, rodI: { x: -0.2, y: -0.1, n: 1 }, codoD: { x: 0.4, y: 0.7, n: 0.9 }, codoI: { x: -0.4, y: 1, n: 0.8 } }; };
/** Se le va el pie: la cadera cae y la mano de la cuerda no llega. */
const falla = (): Pose => { const p = chapa(1), k = Y(NUDO) + 46; return { ...p, cadera: w3(k + 50, 262), hombros: w3(k - 116, 250), nod: 10, manoI: w3(PRESAS.mano + 6, 96), agI: 0.6, manoD: w3(k - 322, 176), dirD: 6, pieD: w3(k + 366, 176), pieI: w3(PRESAS.pi + 6, 74), alza: 14, alzaI: 10 }; };
/** En el aire, nudo a `m` metros. */
const aire = (m: number): Pose => { const k = Y(m); return { cadera: w3(k + 50, 300), hombros: w3(k - 112, 348), giro: 6, mira: 90, nod: 4, manoD: w3(k - 250, 196), manoI: w3(k - 200, 160), dirD: 24, dirI: 34, agD: 0.2, agI: 0.2, pieD: w3(k + 214, 116), pieI: w3(k + 330, 168), pieGD: 0, pieGI: 0, rodD: { x: 0.2, y: -1, n: 0.2 }, rodI: { x: -0.2, y: -0.8, n: 0.2 }, codoD: { x: 0.4, y: 0.8, n: 0.4 }, codoI: { x: -0.4, y: 0.8, n: 0.4 } }; };
const El: React.FC<{ p: Pose; g?: Gesto }> = ({ p, g }) => { const [x, y] = kn(p); return <g><Cuerpo3 q="el" p={p} az={90} x0={X0} g={g} sombra={false} /><path d={`M${x - 14} ${y + 12} l12 -10`} stroke="#C99A16" strokeWidth={13} strokeLinecap="round" /><path d={`M${x - 2} ${y + 6} q12 -4 10 -22`} stroke="#8F3208" strokeWidth={24} strokeLinecap="round" fill="none" /><path d={`M${x - 2} ${y + 6} q12 -4 10 -22`} stroke={NAR} strokeWidth={17} strokeLinecap="round" fill="none" /><path d={`M${x - 8} ${y - 2} l18 6 M${x - 4} ${y - 12} l18 6`} stroke="#8F3208" strokeWidth={4} strokeLinecap="round" /></g>; };
/* ---- ella, asegurando: mano derecha siempre en el cabo de freno ---- */
const N1 = 330, esc = (x: number, y: number): P2 => [X0 + (x - X0) * KA, SUELO + (y - SUELO) * KA];
const ase = (sube = 0): Pose => ({ cadera: w3(1361 - sube, N1), hombros: w3(1219 - sube, N1 + 8 + sube * 0.1), giro: 0, mira: 90, nod: 26, manoD: w3(1418 - sube, N1 - 8), dirD: 150, agD: 1, manoI: w3(1236 - sube, N1 - 104), dirI: 40, agI: 1, pieD: w3(1632 - sube * 0.96, N1 + 34 - (sube ? 40 : 0)), pieI: w3(1632 - sube * 0.9, N1 - 20 - (sube ? 60 : 0)), pieGD: 0, pieGI: 0, rodD: { x: 0.3, y: 0, n: -1 }, rodI: { x: -0.3, y: 0, n: -1 }, codoD: { x: 0.5, y: 0.5, n: 1 }, codoI: { x: -0.4, y: 1, n: 0.4 } });
const freno = (sube = 0): P2 => esc(X0 - N1 + 50, 1322 - sube);
/** `comba`: 0 = sonrisa corta, 1 = toca el suelo (2 m de más). */
const GUIA = (sube = 0): P2[] => [esc(X0 - N1 + 104, 1240 - sube)];
const lado1 = (comba: number, sube = 0): P2[] => { const [x, y] = freno(sube), gx = GUIA(sube)[0][0], yb = y + (SUELO - 14 - y) * comba + 40 * (1 - comba); return comba <= 0 ? [[x + 8, y - 8], [XC, Y(CH[0])]] : [[x + 8, y - 8], ...GUIA(sube), [gx + 20, y + 70], [gx + 48, yb - 74], [gx + 112, yb], [XC - 46, yb - 74], [XC - 15, y - 30], [XC, Y(CH[0])]]; };
const Ella: React.FC<{ g?: Gesto; sube?: number }> = ({ g = "normal", sube = 0 }) => { const [x, y] = freno(sube), [mx, my] = esc(X0 - N1 + 8 + 4, 1420 - sube), p0 = X0 - 640;
  return <g>
    {/* cuerda plegada en el suelo, a su espalda */}
    <g transform={`translate(${p0} ${SUELO - 4})`}>{[0, 1, 2, 3].map((i) => <Cuerda key={i} w={10} d={`M${-96 + i * 5} ${-8 - i * 17} q-20 -9 0 -17 H${92 - i * 6} q22 8 2 17`} />)}<Cuerda w={10} d={`M-90 -6 H96`} /></g>
    <Cuerda d={curva([[p0 + 92, SUELO - 14], [p0 + 170, SUELO - 40], [mx - 46, my + 74], [mx, my]])} />
    <g transform={`translate(${X0} ${SUELO}) scale(${KA}) translate(${-X0} ${-SUELO})`}><Cuerpo3 q="ella" p={ase(sube)} az={90} x0={X0} g={g} sombra={false} /></g>
    <Cuerda d={curva([[mx + 14, my + 4], [x - 10, y + 40], [x + 2, y + 8]])} />
    <g transform={`translate(${x} ${y}) rotate(-8)`}><ellipse cx={-22} cy={4} rx={20} ry={10} fill="none" stroke="#C9D2DC" strokeWidth={7} /><rect x={-14} y={-22} width={36} height={46} rx={11} fill="#5B6B80" stroke={T} strokeWidth={5} /><circle cx={4} cy={2} r={7} fill="#C9D2DC" /></g>
  </g>; };
/* ---- la escena entera ---- */
type E = { m?: "chapa" | "sube" | "falla" | number; g?: Gesto; comba?: number; sube?: number; ella?: Gesto; aro?: number; luz?: boolean; encima?: React.ReactNode };
const Escena: React.FC<E> = ({ m = "chapa", g, comba = 1, sube = 0, ella, aro, luz, encima }) => {
  const p = typeof m === "number" ? aire(m) : m === "falla" ? falla() : chapa(m === "sube" ? 0.35 : 1), [nx, ny] = kn(p), y5 = Y(CH[4]), hx = X0 - p.manoD.n + 6, hy = p.manoD.y + 4;
  const abajo = lado1(comba, sube), via = `M${XC} ${Y(CH[0])} L${XC} ${y5}`;
  // cuerda por encima de la 5.ª: hasta la mano y de vuelta al nudo; en el aire, la que sobra cuelga por fuera
  const arriba = typeof m === "number"
    ? curva([[XC, y5], [XC - 60, y5 + 60], [XC - 92, y5 + (ny - y5) * 0.4], [nx - 40 > XC - 130 ? XC - 110 : nx + 60, y5 + (ny - y5) * 0.78], [nx + 46, ny - 40], [nx + 8, ny - 14]])
    : m === "falla" ? curva([[XC, y5], [XC - 34, y5 - 150], [hx + 40, hy + 70], [hx, hy]]) : m === "sube" ? curva([[XC, y5], [XC - 10, y5 - 70], [hx + 26, hy + 26], [hx, hy]]) : curva([[XC, y5], [XC - 2, y5 - 160], [hx + 34, hy + 110], [hx, hy]]);
  const vuelta = typeof m === "number" ? null : curva([[hx, hy], ...((m === "sube" ? [[(hx + nx) / 2 + 6, Math.max(hy, ny) + 58]] : m === "falla" ? [[hx - 6, hy + 90], [hx + 6, hy + 210], [nx + 74, ny - 50]] : [[hx - 16, hy + 80], [hx - 14, hy + 220], [nx + 66, ny - 34]]) as P2[]), [nx + 8, ny - 8]]);
  return <g><Sala aro={aro} /><Agarre x={X0} y={PRESAS.mano} col={NA} az={90} x0={X0} /><Agarre x={X0} y={PRESAS.pd} col={RS} az={90} x0={X0} pie /><Agarre x={X0} y={PRESAS.pi} col={AZ} az={90} x0={X0} pie />{comba > 0 && <Cuerda d={curva(abajo)} luz={luz ? AM : undefined} />}{comba <= 0 && <Cuerda d={`M${abajo[0].join(" ")} L${abajo[1].join(" ")}`} />}<Cuerda d={via} /><Cuerda d={arriba} /><Ella g={ella} sube={sube} />
    <El p={p} g={g} />{vuelta && <Cuerda d={vuelta} />}{encima}</g>;
};
/** Los tres tramos de la caída, de los pies al suelo: 3 + 2 + 2 = 7 m. */
const TR: [string, string, number, number][] = [["CHAPAR", AZU, 7.05, 4.2], ["COMBA", AM, 4.2, 2.1], ["ESTIRÓN", RO, 2.1, 0]];
const Tramos: React.FC<{ x: number; sin?: number; n?: number }> = ({ x, sin, n = 3 }) => <g>{TR.slice(0, n).map(([, c, a, b], i) => <g key={i} opacity={sin === i ? 0.25 : 1}><rect x={x - 44} y={Y(a) + 6} width={88} height={Y(b) - Y(a) - 12} rx={18} fill={c} stroke={T} strokeWidth={14} strokeDasharray={sin === i ? "40 26" : undefined} /></g>)}</g>;
type F = { t: string[]; col?: string; y?: number; x?: number; tam?: number; sub: string; z: [number, number, number]; e: E; mas?: React.ReactNode; solo?: React.ReactNode };
const Eti: React.FC<{ x: number; y: number; t: string; c: string; o?: string; tam?: number; r?: number }> = ({ x, y, t, c, o = T, tam = 58, r = 0 }) => <div style={{ position: "absolute", left: x - 400, top: y, width: 800, display: "flex", justifyContent: "center", transform: `rotate(${r}deg)` }}><span style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1.1, color: o, background: c, border: `6px solid ${T}`, borderRadius: 20, padding: "6px 24px 9px", whiteSpace: "nowrap" }}>{t}</span></div>;
const Cuadro: React.FC<{ f: F }> = ({ f }) => (
  <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden" }}>
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{f.solo ?? <g transform={`translate(540 960) scale(${f.z[2]}) translate(${-f.z[0]} ${-f.z[1]})`}><Escena {...f.e} /></g>}</svg>
    <div style={{ position: "absolute", top: f.y ?? 262, left: (f.x ?? 540) - 540, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: f.tam ?? 112, lineHeight: 1.02, color: "#fff", WebkitTextStroke: `20px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col : undefined }}>{l}</div>)}</div>
    {f.mas}
    <div style={{ position: "absolute", top: 1590, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 56, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
  </div>);
/** El F0 de A: él grande, a escala, y por debajo de sus pies la pared en perspectiva: el suelo, 7 m más abajo, pequeño. */
const Vertigo: React.FC<{ g?: Gesto; z?: number }> = ({ g = "esfuerzo", z = 1 }) => {
  const S = 0.87, D = 2.3 * PM, yp = 945, xw = 700, q = (h: number) => 1 / (1 + (Y(h) - PIES) / D), py = (h: number) => yp + S * D * (1 - q(h)), px = (n: number, h: number) => xw - n * S * q(h), H = CH.slice(0, 4), qf = q(0), yf = py(0), p = chapa(1);
  const [nx, ny] = kn(p), hx = X0 - p.manoD.n + 6, hy = p.manoD.y + 4, y5 = Y(CH[4]);
  const tira = (w0: number, col: string) => <path d={`M${xw - 18 * S - w0 / 2} ${yp - 260} V${yp} L${px(18, 0.4) - (w0 * qf) / 2} ${py(0.5)} h${w0 * qf} L${xw - 18 * S + w0 / 2} ${yp} V${yp - 260} Z`} fill={col} />;
  return <g transform={`translate(${620 * (1 - z) + 40 * (z > 1 ? 1 : 0)} ${225 * (1 - z)}) scale(${z})`}>
    <rect x={-300} width={1700} height={1920} fill="#A9BACA" /><path d={`M0 0 H${px(1150, 7.05)} V${yp} L${px(1150, 0)} ${yf} H0 Z`} fill="#8CA0B5" /><path d={`M${px(700, 7.05)} 0 V${yp} L${px(700, 0)} ${yf}`} stroke="#93A6B9" strokeWidth={8} fill="none" />
    {/* suelo: colchoneta que se abre hacia nosotros */}
    <rect x={-300} y={yf} width={1700} height={1920 - yf} fill="#2C4668" /><rect x={-300} y={yf} width={1700} height={12} fill="#41648F" />{[-900, -420, 60, 500, 900, 1400].map((x, i) => <path key={i} d={`M${xw - 700 + i * 260} ${yf} L${x * 1.5 - 300} 1920`} stroke="#1F3552" strokeWidth={6} />)}<path d={`M0 ${yf + 96} H1080 M0 ${yf + 270} H1080`} stroke="#1F3552" strokeWidth={6} />
    {/* pared: cara, canto de madera y estructura */}
    <path d={`M${xw} 0 H1080 V${yf + 8} H${xw} Z`} fill="#3E4F66" />{[8.9, 7.6, 6, 4.4, 2.8, 1.2].map((h) => <path key={h} d={h > 7.05 ? `M${xw + 50} ${yp - (h - 7.05) * PM * S} H1080` : `M${px(-58, h)} ${py(h)} H1080`} stroke="#5F738B" strokeWidth={h > 7.05 ? 22 : 22 * q(h)} />)}
    <path d={`M${xw} 0 h${58 * S} V${yp} L${px(-58, 0)} ${yf} H${xw} Z`} fill="#DDBE90" />{[20, 38].map((d) => <path key={d} d={`M${xw + d * S} 0 V${yp} L${px(-d, 0)} ${yf}`} stroke="#BC9762" strokeWidth={4} fill="none" />)}<path d={`M${xw} 0 h${12 * S} V${yp} L${px(-12, 0)} ${yf} H${xw} Z`} fill="#CBD6E0" />
    {[6.75, 6.1, 5.65, 4.75, 4.35, 3.7, 2.7, 2.2, 1.7, 1.2, 0.8].map((h, i) => <g key={h} transform={`translate(${xw} ${py(h)}) scale(${S * q(h)} ${S * q(h) * 0.8})`}><Agarre x={0} y={0} col={COL[(i * 3) % 4]} az={90} x0={0} pie={i % 3 === 1} /></g>)}
    {H.map((h) => <g key={h} transform={`translate(${xw} ${py(h)}) scale(${S * q(h)} ${S * q(h) * 0.85}) translate(${-X0} ${-Y(h)})`}><Cinta m={h} /></g>)}
    {tira(17 * S, "#8F3208")}{tira(11 * S, NAR)}
    <g transform={`translate(${xw} ${yf + 14}) scale(${S * qf} ${S * qf * 0.92}) translate(${-X0} ${-SUELO})`}><Cuerda d={curva(lado1(1).slice(0, -1))} w={16} /><Ella /></g>
    <g transform={`translate(${xw} ${yp}) scale(${S}) translate(${-X0} ${-PIES})`}><Agarre x={X0} y={PRESAS.mano} col={NA} az={90} x0={X0} /><Agarre x={X0} y={PRESAS.pd} col={RS} az={90} x0={X0} pie /><Agarre x={X0} y={PRESAS.pi} col={AZ} az={90} x0={X0} pie /><Cinta m={CH[4]} /><Cinta m={CH[5]} aro /><Cuerda d={curva([[XC, y5], [XC - 2, y5 - 160], [hx + 34, hy + 110], [hx, hy]])} /><El p={p} g={g} /><Cuerda d={curva([[hx, hy], [hx - 16, hy + 80], [hx - 14, hy + 220], [nx + 66, ny - 34], [nx + 8, ny - 8]])} /></g>
    {z === 1 && <g transform="translate(330 0)"><path d={`M0 ${yp + 20} V${yf - 8} M-40 ${yp + 20} h80 M-26 ${yf - 8} h52`} stroke={T} strokeWidth={26} strokeLinecap="round" /><path d={`M0 ${yp + 20} V${yf - 8} M-40 ${yp + 20} h80 M-26 ${yf - 8} h52`} stroke="#fff" strokeWidth={13} strokeLinecap="round" /></g>}
  </g>; };
const PIES = Y(7.05);
const TODO: [number, number, number] = [430, Y(4.75), 0.41], ALTO = Y(8.3);
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Del suelo ni te acuerdas", d: "choque · lo que creemos todos, y se cae", f: [
    { t: ["SEXTA", "CHAPA"], col: AM, x: 262, y: 420, tam: 104, sub: "Sexta chapa.", z: TODO, e: {}, solo: <Vertigo />, mas: <Eti x={330} y={1150} t="7 m" c="#fff" tam={84} /> },
    { t: ["DEL SUELO", "NI TE ACUERDAS"], col: VE, tam: 76, x: 345, y: 1080, sub: "Del suelo ya ni te acuerdas.", z: TODO, e: {}, solo: <Vertigo g="alivio" z={1.2} /> },
    { t: ["Y EL PIE", "SE TE VA"], col: RO, sub: "Y se te va un pie.", z: [500, ALTO + 90, 1.12], e: { m: "falla", g: "miedo" } },
    { t: ["¿HASTA", "DÓNDE?"], col: AM, x: 290, y: 420, sub: "¿Hasta dónde caes?", z: TODO, e: { m: 5.4, g: "miedo" } },
    { t: ["SUMA"], col: AM, x: 300, y: 330, tam: 130, sub: "Suma. Has sacado cuerda…", z: TODO, e: { m: 5.05, g: "miedo", encima: <Tramos x={-60} n={1} /> }, mas: <Eti x={190} y={960 + (Y(5.6) - TODO[1]) * TODO[2] - 40} t="3 m" c={AZU} o="#fff" tam={66} /> }] },
  { n: "B · Esta cuerda", d: "misterio · empieza por quien asegura", f: [
    { t: ["MIRA ESTA", "CUERDA"], col: AM, sub: "Mira esta cuerda.", z: [540, 1330, 1.42], e: { m: "chapa", luz: true } },
    { t: ["PARECE QUE", "NO HACE NADA"], col: "#fff", tam: 100, sub: "Parece que no hace nada.", z: [450, 1200, 0.98], e: { m: "chapa", ella: "alivio" } },
    { t: ["ÉL, EN LA", "SEXTA"], col: AM, sub: "Él está chapando la sexta.", z: [520, ALTO + 40, 1.05], e: { m: "chapa", g: "esfuerzo" } },
    { t: ["Y SE LE VA", "UN PIE"], col: RO, sub: "Y se le va un pie.", z: [500, ALTO + 90, 1.12], e: { m: "falla", g: "miedo" } },
    { t: ["¿CUÁNTO", "MÁS CAE?"], col: AM, x: 300, y: 420, sub: "¿Cuánto más cae por esa cuerda?", z: TODO, e: { m: 5.0, g: "miedo", luz: true, ella: "miedo" } }] },
  { n: "C · Quita una", d: "decision · el espectador elige", f: [
    { t: ["VA A LLEGAR", "AL SUELO"], col: RO, tam: 104, sub: "Va a llegar al suelo.", z: [370, Y(3.35), 0.62], e: { m: 3.9, g: "miedo" } },
    { t: ["7 METROS"], col: "#fff", x: 330, y: 400, tam: 100, sub: "Son siete metros de caída.", z: TODO, e: { m: 3.9, g: "miedo", encima: <Tramos x={-60} /> }, mas: <>{TR.map(([n, c, a, b], i) => <Eti key={n} x={190} y={960 + (Y((a + b) / 2) - TODO[1]) * TODO[2] - 40 - (i === 2 ? 60 : 0)} t={["3 m", "2 m", "2 m"][i]} c={c} o={i === 1 ? T : "#fff"} tam={62} />)}</> },
    { t: ["QUITA UNA"], col: AM, sub: "Puedes quitar una cosa.", z: [520, ALTO + 40, 1.05], e: { m: "chapa", g: "esfuerzo" }, mas: <Eti x={400} y={1440} t="¿LA CUERDA QUE SACA?" c={AZU} o="#fff" tam={52} /> },
    { t: ["QUITA UNA"], col: AM, sub: "¿La que cuelga abajo?", z: [500, 1290, 1.12], e: { m: "chapa", luz: true }, mas: <Eti x={540} y={1450} t="¿LA COMBA?" c={AM} /> },
    { t: ["¿CUÁL", "QUITAS?"], col: AM, x: 300, y: 330, sub: "¿O lo que estira? ¿Cuál quitas?", z: TODO, e: { m: 3.9, g: "miedo", encima: <Tramos x={-60} /> }, mas: <>{TR.map(([n, c, a, b], i) => <Eti key={n} x={160} y={960 + (Y((a + b) / 2) - TODO[1]) * TODO[2] - 36 - (i === 2 ? 60 : 0)} t={n} c={c} o={i === 1 ? T : "#fff"} tam={46} />)}</> }] },
];
export const HojaSexta: React.FC = () => (
  <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
    {FILAS.map((r, j) => <React.Fragment key={j}>
      <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
      {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 24, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
    </React.Fragment>)}
  </AbsoluteFill>);
