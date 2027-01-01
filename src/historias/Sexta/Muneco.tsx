// E136 · los personajes de siempre, de perfil, con mejores proporciones (algo más de 6 cabezas), músculo, manga remangada, arnés completo y pies de gato.
// Escala: 376 px = 1 m. Él mide 1,78 (k = 1) y ella 1,65. Todo sale del esqueleto: nada se coloca a ojo.
import React from "react";
import { REPARTO } from "../../piezas/kit";
import type { Gesto } from "../Giro/Espalda";
import { Cabeza3, MelenaAtras } from "../Altos/Cabeza3";
import { ManoLado } from "../Altos/Manos3";
export type P2 = { x: number; y: number };
/** Medidas de él en px: hombro–codo, codo–muñeca, cadera–rodilla, rodilla–tobillo, cadera–hombro, muñeca–nudillos. */
export const MED = { b1: 122, b2: 110, p1: 164, p2: 158, tronco: 196, mano: 25 };
export const TALLAS = { el: 1, ella: 1.65 / 1.78 };
export type Mano = P2 & { a?: number; ag?: number };
export type Pie = P2 & { a?: number };
/** cad = cadera · t = grados que se inclina el tronco hacia la pared (+) · mD/mI = nudillos · pD/pI = suela. D = lado de cámara. */
export type Pos = { cad: P2; t: number; mD: Mano; mI: Mano; pD: Pie; pI: Pie; mira?: number; nod?: number; codoD?: P2; codoI?: P2; rodD?: P2; rodI?: P2; alza?: number; alzaI?: number; gira?: number; /** E152: pierna en escorzo (rodilla hacia cámara): 1 = de perfil, 0,7 = acortada */ cD?: number; cI?: number };
const R = Math.PI / 180, L = (a: number, b: number, t: number) => a + (b - a) * t;
const rot = (x: number, y: number, a: number): P2 => ({ x: x * Math.cos(a * R) - y * Math.sin(a * R), y: x * Math.sin(a * R) + y * Math.cos(a * R) });
const mas = (a: P2, b: P2): P2 => ({ x: a.x + b.x, y: a.y + b.y }), LP = (a: P2, b: P2, t: number): P2 => ({ x: L(a.x, b.x, t), y: L(a.y, b.y, t) });
/** Codo o rodilla hacia `polo`; si no llega, el miembro queda casi recto y la punta donde alcance. */
export const ik2 = (a: P2, b: P2, l1: number, l2: number, polo: P2) => { const D = Math.hypot(b.x - a.x, b.y - a.y) || 1, u = { x: (b.x - a.x) / D, y: (b.y - a.y) / D }, d = Math.min(l1 + l2 - 1, Math.max(Math.abs(l1 - l2) + 1, D)), k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), s = -u.y * polo.x + u.x * polo.y >= 0 ? 1 : -1; return { j: { x: a.x + u.x * k - u.y * h * s, y: a.y + u.y * k + u.x * h * s }, b: { x: a.x + u.x * d, y: a.y + u.y * d }, falta: Math.max(0, D - l1 - l2 + 1) }; };
type Q = [number, number][];
const en = (q: Q, t: number) => { for (let i = 1; i < q.length; i++) if (t <= q[i][0]) { const u = (t - q[i - 1][0]) / (q[i][0] - q[i - 1][0]); return L(q[i - 1][1], q[i][1], u * u * (3 - 2 * u)); } return q[q.length - 1][1]; };
const eje = (a: P2, j: P2, b: P2) => { const p1 = LP(a, j, 0.82), p2 = LP(j, b, 0.18), o: P2[] = []; for (let i = 0; i < 14; i++) o.push(LP(a, p1, i / 14)); for (let i = 0; i < 8; i++) { const t = i / 8; o.push(LP(LP(p1, j, t), LP(j, p2, t), t)); } for (let i = 0; i <= 14; i++) o.push(LP(p2, b, i / 14)); return o; };
const tan = (e: P2[], i: number) => { const p = e[Math.max(0, i - 1)], s = e[Math.min(e.length - 1, i + 1)], d = Math.hypot(s.x - p.x, s.y - p.y) || 1; return { x: (s.x - p.x) / d, y: (s.y - p.y) / d }; };
/** Tira entre dos distancias al eje. + = lado de atrás (tríceps, gemelo); − = lado de delante. */
const tira = (e: P2[], fa: (t: number) => number, fb: (t: number) => number, t0 = 0, t1 = 1) => { const n = e.length - 1, A: string[] = [], B: string[] = []; for (let i = Math.round(t0 * n); i <= Math.round(t1 * n); i++) { const g = tan(e, i), t = i / n, p = (r: number) => `${(e[i].x - g.y * r).toFixed(1)} ${(e[i].y + g.x * r).toFixed(1)}`; A.push(p(fa(t))); B.push(p(fb(t))); } return `M${[...A, ...B.reverse()].join(" L")} Z`; };
/** Miembro con forma: perfil de atrás y de delante por separado, y una sombra por el lado de abajo y de la pared. */
const Forma: React.FC<{ e: P2[]; at: Q; de: Q; c: string; s: string; t0?: number; t1?: number; mas?: number; tapa?: boolean }> = ({ e, at, de, c, s, t0 = 0, t1 = 1, mas: m = 0, tapa = true }) => {
  const n = e.length - 1, a = (t: number) => en(at, t) + m, d = (t: number) => -en(de, t) - m, so = (x0: number, x1: number) => { if (x1 - x0 < 0.03) return null; const g = tan(e, Math.round(((x0 + x1) / 2) * n)), atras = -g.y * 0.8 + g.x * 0.6 > 0; const ram = (t: number) => { const u = Math.max(0, Math.min(1, Math.min((t - x0) / 0.16, (x1 - t) / 0.1 + (x1 > 0.95 || t1 < 0.95 ? 1 : 0)))); return 1 - 0.68 * u * u * (3 - 2 * u); }; return <path d={atras ? tira(e, a, (t) => a(t) * ram(t), x0, x1) : tira(e, d, (t) => d(t) * ram(t), x0, x1)} fill={s} opacity={0.6} />; };
  return <g>{tapa && t0 === 0 && <circle cx={e[0].x} cy={e[0].y} r={(en(at, 0) + en(de, 0)) / 2 + m} fill={c} />}<path d={tira(e, a, d, t0, t1)} fill={c} />{so(t0, Math.min(0.5, t1))}{so(Math.max(0.5, t0), t1)}</g>;
};
const PIERNA = { at: [[0, 44], [0.16, 41], [0.42, 27], [0.52, 25], [0.66, 33], [0.86, 20], [1, 17]] as Q, de: [[0, 38], [0.2, 41], [0.44, 31], [0.52, 29], [0.68, 22], [1, 16]] as Q };
const BRAZO = { at: [[0, 25], [0.14, 27], [0.4, 19], [0.5, 18], [0.64, 19], [0.88, 12], [1, 11]] as Q, de: [[0, 25], [0.2, 24], [0.42, 18], [0.5, 17], [0.64, 21], [0.88, 12], [1, 11]] as Q };
const flaco = (q: Q, f: number): Q => q.map(([t, r]) => [t, r * f]);
/** Curva cerrada y suave por los puntos. */
const cerrada = (p: P2[]) => { const n = p.length, g = (i: number) => p[(i + n) % n]; let d = `M${g(0).x.toFixed(1)} ${g(0).y.toFixed(1)}`; for (let i = 0; i < n; i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += ` C${(b.x + (c.x - a.x) / 6).toFixed(1)} ${(b.y + (c.y - a.y) / 6).toFixed(1)} ${(c.x - (e.x - b.x) / 6).toFixed(1)} ${(c.y - (e.y - b.y) / 6).toFixed(1)} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`; } return d + " Z"; };
const Pg: React.FC<{ p: Pie }> = ({ p }) => <g transform={`translate(${p.x} ${p.y}) rotate(${p.a ?? 0})`}>
  <path d="M-36 -50 Q-45 -22 -38 0 Q-34 7 -8 6 L30 9 Q56 9 58 -4 Q56 -18 32 -25 Q12 -33 6 -52 Q-14 -58 -36 -50 Z" fill="#D9472F" /><path d="M-38 -26 Q-45 -10 -38 0 Q-34 7 -8 6 L30 9 Q56 9 58 -4 Q40 -1 20 -4 Q-8 -8 -20 -14 Q-32 -18 -38 -26 Z" fill="#141B26" />
  <path d="M34 -24 Q54 -17 58 -4 Q46 -3 34 -5 Q28 -14 34 -24 Z" fill="#A83420" /><path d="M-4 -40 L15 -29 M-10 -31 L10 -19 M-14 -21 L4 -11" stroke="#fff" strokeWidth={4.6} strokeLinecap="round" /><path d="M-34 -50 q-10 -8 -5 -17" stroke="#141B26" strokeWidth={6} strokeLinecap="round" fill="none" /></g>;
const C = { el: { top: REPARTO.el.chaqueta!, topS: REPARTO.el.chaquetaSombra!, piel: REPARTO.el.piel!, pielS: REPARTO.el.pielSombra!, malla: "#5A463C", mallaS: "#3A2C25" }, ella: { top: REPARTO.ella.chaqueta!, topS: REPARTO.ella.chaquetaSombra!, piel: REPARTO.ella.piel!, pielS: REPARTO.ella.pielSombra!, malla: "#35425A", mallaS: "#222C40" } };
const ARN = "#F2C230", ARNS = "#B98A12", T = "#141B26";
/** Puntos útiles del cuerpo en el mundo: anillo ventral (donde va el nudo o el freno), hombro y bolsa. */
export const punto = (q: "el" | "ella", p: Pos, u: number, v: number): P2 => { const k = TALLAS[q], a = rot(u * k, -v * k, p.t); return mas(p.cad, a); };
export const anillo = (q: "el" | "ella", p: Pos) => punto(q, p, 45, 30);
export const Muneco: React.FC<{ q: "el" | "ella"; p: Pos; g?: Gesto; cae?: number; entre?: React.ReactNode; detras?: React.ReactNode; /** E152: otros colores para no repetir reparto */ col?: Partial<typeof C.el> & { pelo?: string; peloL?: string }; sinGorro?: boolean; /** ropa de calle: sin arnés ni bolsa */ calle?: boolean }> = ({ q, p, g = "normal", cae = 0, entre, detras, col, sinGorro, calle }) => {
  const k = TALLAS[q], c = { ...C[q], ...col }, ella = q === "ella", f = ella ? 0.86 : 1, e = (a: P2): P2 => ({ x: a.x / k, y: a.y / k }), H = e(p.cad), loc = (u: number, v: number) => mas(H, rot(u, -v, p.t));
  const sD = loc(-2, MED.tronco + (p.alza ?? 0)), sI = loc(6, MED.tronco + (p.alzaI ?? 0)), mun = (m: Mano) => mas(e(m), rot(0, MED.mano, m.a ?? 0)), tob = (m: Pie) => mas(e(m), rot(-16, -46, m.a ?? 0));
  const aD = ik2(sD, mun(p.mD), MED.b1, MED.b2, p.codoD ?? { x: -0.6, y: 1 }), aI = ik2(sI, mun(p.mI), MED.b1, MED.b2, p.codoI ?? { x: -0.2, y: 1 });
  const hD = loc(-2, 0), hI = loc(4, 0), lD = ik2(hD, tob(p.pD), MED.p1 * (p.cD ?? 1), MED.p2 * (p.cD ?? 1), p.rodD ?? { x: 1, y: -0.3 }), lI = ik2(hI, tob(p.pI), MED.p1 * (p.cI ?? 1), MED.p2 * (p.cI ?? 1), p.rodI ?? { x: 1, y: -0.3 });
  const brazo = (s: P2, i: { j: P2; b: P2 }, m: Mano, izq: boolean) => { const x = eje(s, i.j, i.b), w = { x: i.b.x, y: i.b.y }, pn = mas(w, rot(0, -MED.mano, m.a ?? 0)), at = flaco(BRAZO.at, f), de = flaco(BRAZO.de, f), n = x.length - 1, jc = Math.round(0.36 * n), cu = tan(x, jc), cp = x[jc], ra = en(at, 0.36) + 1, rd = en(de, 0.36) + 1; return { manga: <g><Forma e={x} at={at} de={de} c={c.piel} s={c.pielS} t0={0.24} /><Forma e={x} at={at} de={de} c={c.top} s={c.topS} t1={0.36} mas={3} /><path d={`M${cp.x - cu.y * ra} ${cp.y + cu.x * ra} L${cp.x + cu.y * rd} ${cp.y - cu.x * rd}`} stroke={c.topS} strokeWidth={8} strokeLinecap="round" /></g>, mano: <g transform={`translate(${pn.x} ${pn.y}) scale(${0.84 * (ella ? 0.94 : 1)}) translate(${-pn.x} ${-pn.y})`}><ManoLado p={pn} ang={m.a ?? 0} agarra={m.ag ?? 1} pulgar={izq} tiza={0.5} /></g> }; };
  const pierna = (h: P2, i: { j: P2; b: P2 }, m: Pie, cerca: boolean) => { const x = eje(h, i.j, i.b), at = flaco(PIERNA.at, ella ? 0.95 : 1), de = flaco(PIERNA.de, ella ? 0.93 : 1), n = x.length - 1, pun = (t: number, r: number) => { const j = Math.round(t * n), z = tan(x, j); return `${(x[j].x - z.y * r).toFixed(1)} ${(x[j].y + z.x * r).toFixed(1)}`; }; const zap = mas(i.b, rot(16, 46, m.a ?? 0));
    return <g><Forma e={x} at={flaco(at, 0.78)} de={flaco(de, 0.78)} c={c.piel} s={c.pielS} t0={0.85} /><Pg p={{ ...zap, a: m.a }} /><Forma e={x} at={at} de={de} c={c.malla} s={c.mallaS} t1={0.91} /><path d={`M${pun(0.91, en(at, 0.91) + 1)} L${pun(0.91, -en(de, 0.91) - 1)}`} stroke={c.mallaS} strokeWidth={7} strokeLinecap="round" /><path d={`M${pun(0.46, -18)} Q${pun(0.5, -4)} ${pun(0.53, 14)} M${pun(0.42, -20)} Q${pun(0.45, -10)} ${pun(0.46, 4)}`} stroke={c.mallaS} strokeWidth={4.5} strokeLinecap="round" fill="none" opacity={0.75} />
      {cerca && !calle && <g fill="none" strokeLinecap="round"><path d={`M${pun(0.19, en(at, 0.19) - 1)} Q${pun(0.22, 0)} ${pun(0.16, -en(de, 0.16) + 1)}`} stroke={ARNS} strokeWidth={19} strokeLinecap="butt" /><path d={`M${pun(0.185, en(at, 0.185) - 1)} Q${pun(0.215, 0)} ${pun(0.155, -en(de, 0.155) + 1)}`} stroke={ARN} strokeWidth={13} strokeLinecap="butt" /></g>}</g>; };
  const A = brazo(sD, aD, p.mD, false), B = brazo(sI, aI, p.mI, true), lejos = { filter: "brightness(.82)" };
  const cab = loc(16, MED.tronco + 86), nod = p.nod ?? 0, mira = p.mira ?? 90, rc = p.t * 0.4 - nod, esc = ella ? 0.86 : 0.84;
  const P = (l: [number, number][]) => cerrada(l.map(([u, v]) => loc(u, v))), S = (l: [number, number][]) => l.map(([u, v], i) => { const z = loc(u, v); return `${i ? "L" : "M"}${z.x.toFixed(1)} ${z.y.toFixed(1)}`; }).join(" "), Qd = (a: [number, number], b: [number, number], d: [number, number]) => { const [x, y, z] = [loc(...a), loc(...b), loc(...d)]; return `M${x.x} ${x.y} Q${y.x} ${y.y} ${z.x} ${z.y}`; };
  const cuerpo: [number, number][] = ella ? [[-37, 34], [-29, 74], [-36, 122], [-39, 166], [-22, 203], [15, 203], [33, 178], [47, 146], [36, 112], [29, 78], [33, 36]] : [[-41, 34], [-38, 76], [-47, 124], [-50, 168], [-28, 206], [18, 206], [41, 182], [51, 148], [45, 106], [38, 72], [37, 36]];
  const bolsa = loc(-44, 30);
  return <g transform={`scale(${k})`} style={col?.piel ? ({ "--e-piel": c.piel, "--e-pielS": c.pielS } as React.CSSProperties) : undefined}>
    <g transform={`scale(${1 / k})`}>{detras}</g>
    <g style={lejos}>{B.manga}{B.mano}</g>
    <g style={lejos}>{pierna(hI, lI, p.pI, false)}</g>
    <g transform={`translate(${cab.x} ${cab.y}) rotate(${rc}) scale(${esc})`}><g style={col?.pelo ? ({ "--e-pelo": col.pelo, "--e-peloL": col.peloL } as React.CSSProperties) : undefined}><MelenaAtras phi={mira} corto={!ella} cae={cae} /></g></g>
    {/* cuello */}
    <path d={P([[-20, 190], [-14, 232], [18, 240], [22, 214], [18, 192]])} fill={c.piel} /><path d={P([[-2, 198], [8, 226], [22, 224], [20, 196]])} fill={c.pielS} opacity={0.7} />
    {/* cadera y pierna de cámara */}
    <path d={P([[-46, 2], [-42, 40], [-10, 48], [32, 42], [40, 8], [18, -22], [-24, -26]])} fill={c.malla} />{pierna(hD, lD, p.pD, true)}
    {/* camiseta */}
    <path d={P(cuerpo)} fill={c.top} /><path d={P(ella ? [[2, 40], [10, 80], [14, 116], [16, 160], [14, 198], [33, 178], [47, 146], [36, 112], [29, 78], [33, 36]] : [[6, 40], [16, 76], [22, 112], [27, 156], [18, 200], [41, 182], [51, 148], [45, 106], [38, 72], [37, 36]])} fill={c.topS} opacity={0.5} />
    <path d={`${Qd([-30, 62], [-8, 56], [10, 66])} ${Qd([-29, 80], [-14, 74], [0, 80])} ${Qd([28, 88], [14, 82], [4, 90])}`} stroke={c.topS} strokeWidth={4.5} strokeLinecap="round" fill="none" opacity={0.8} /><path d={Qd([-22, 203], [-2, 192], [17, 203])} stroke={c.topS} strokeWidth={8} strokeLinecap="round" fill="none" />
    {/* arnés: cinturón, hebilla, portamaterial, tirante de la pernera y anillo ventral */}
    {!calle && <><path d={Qd([-40, 8], [-50, 26], [-39, 42])} stroke={T} strokeWidth={5} fill="none" /><path d={S([[-42, 41], [0, 36], [37, 42]])} stroke={ARNS} strokeWidth={24} strokeLinejoin="round" fill="none" /><path d={S([[-42, 44], [0, 39], [37, 45]])} stroke={ARN} strokeWidth={16} strokeLinejoin="round" fill="none" /><path d={S([[-41, 44], [0, 39], [36, 45]])} stroke="#FFE08A" strokeWidth={3.5} fill="none" />
    <path d={Qd([-24, 32], [-8, 8], [12, 32])} stroke={T} strokeWidth={5} strokeLinecap="round" fill="none" /><path d={S([[16, 47], [27, 48]])} stroke="#C9D2DC" strokeWidth={13} /><path d={Qd([37, 44], [54, 26], [33, 4])} stroke="#C8453A" strokeWidth={9} strokeLinecap="round" fill="none" />
    <g transform={`translate(${bolsa.x} ${bolsa.y}) rotate(${p.t * 0.4})`}><path d="M-19 -16 H19 L17 28 Q0 37 -17 28 Z" fill="#E8E3D6" /><path d="M6 -16 H19 L17 28 Q12 32 5 33 Z" fill="#B9B3A3" /><path d="M-18 5 H18" stroke="#B4553C" strokeWidth={5} /><ellipse cy={-16} rx={19} ry={6} fill="#fff" /><ellipse cy={-16} rx={13} ry={3.4} fill="#D9DDE3" /></g></>}
    <g transform={`translate(${cab.x} ${cab.y}) rotate(${rc}) scale(${esc})`} style={ella && !col ? undefined : ({ "--e-piel": c.piel, "--e-pielS": c.pielS, "--e-pelo": col?.pelo ?? REPARTO[q].pelo, "--e-peloL": col?.peloL ?? "#5A4232" } as React.CSSProperties)}><Cabeza3 phi={mira} g={g} corto={!ella} cae={cae} sinGorro={sinGorro} /></g>
    <g transform={`scale(${1 / k})`}>{entre}</g>
    {A.manga}{A.mano}
  </g>;
};
/** Lo que le falta a cada mano y pie para llegar (px). 0 = llega. */
export const faltan = (q: "el" | "ella", p: Pos) => { const k = TALLAS[q], e = (a: P2) => ({ x: a.x / k, y: a.y / k }), H = e(p.cad), loc = (u: number, v: number) => mas(H, rot(u, -v, p.t)), f = (a: P2, b: P2, l: number) => Math.round(Math.max(0, Math.hypot(a.x - b.x, a.y - b.y) - l)); const mu = (m: Mano) => mas(e(m), rot(0, MED.mano, m.a ?? 0)), to = (m: Pie) => mas(e(m), rot(-16, -46, m.a ?? 0)); return { mD: f(loc(-2, MED.tronco + (p.alza ?? 0)), mu(p.mD), MED.b1 + MED.b2), mI: f(loc(6, MED.tronco + (p.alzaI ?? 0)), mu(p.mI), MED.b1 + MED.b2), pD: f(loc(-2, 0), to(p.pD), MED.p1 + MED.p2), pI: f(loc(4, 0), to(p.pI), MED.p1 + MED.p2) }; };
