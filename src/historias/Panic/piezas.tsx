// E140 «¿Esto es trampa?» · piezas: chapa de cerca, cinta normal y cinta larga rígida en la mano, puño, bocadillo y la gente que opina.
import React from "react";
import { fuenteTitulo } from "../../tema";
import { formaMosq } from "../../piezas/kit/Cuerda";
import { Cap, ELLA, norm, posar, sub, sum, type Cam, type Contactos, type Pose, type Traje, type V } from "../Vertigo/mundo";
import { camara } from "../Vertigo/mundo";
import { Gente, type K, sube, T } from "../Etiqueta/piezas";
export const AMA = "#FFC83D";
export const GRITON: Traje = { top: "#7A5BB0", topS: "#553C82", malla: "#4A5240", mallaS: "#33392C", pelo: "#2A1B14", peloL: "#5A3F30", piel: "#C98F68", pielS: "#9F6B49", arnes: "#D9527E", corto: true };
export const AMIGA: Traje = { top: "#35A08F", topS: "#22705F", malla: "#3A3350", mallaS: "#272138", pelo: "#C4622F", peloL: "#E08A55", piel: "#EBC09C", pielS: "#C4966F", arnes: "#F2C230" };
export const AMIGO: Traje = { top: "#3D6FB0", topS: "#274C80", malla: "#2F3B4C", mallaS: "#1F2937", pelo: "#15100D", peloL: "#40332C", piel: "#7A4E35", pielS: "#583523", arnes: "#E8E3D6", corto: true };
/** Chapa con su tornillo. `v` = tornillo; el agujero queda 4 cm por debajo. */
export const Placa: React.FC<{ c: K; v: V }> = ({ c, v }) => { const q = c.p(v), s = (q.k * 0.095) / 200; return <g transform={`translate(${q.x} ${q.y}) scale(${s})`}>
  <path d="M-70 -78 H62 Q82 -78 82 -56 V40 Q82 122 6 122 Q-72 122 -72 40 V-56 Q-72 -78 -50 -78 Z" fill="#0A0F18" opacity={0.35} transform="translate(26 30)" /><path d="M-60 -78 H60 Q80 -78 80 -56 V40 Q80 122 4 122 Q-72 122 -72 40 V-56 Q-72 -78 -50 -78 Z" fill="#CBD3DC" stroke={T} strokeWidth={16} strokeLinejoin="round" /><path d="M40 -68 H60 Q70 -68 70 -56 V40 Q70 92 30 108 Q48 60 40 -68 Z" fill="#8793A2" opacity={0.7} />
  <path d="M0 -58 L34 -38 V2 L0 22 L-34 2 V-38 Z" fill="#8793A2" stroke={T} strokeWidth={12} strokeLinejoin="round" /><circle cy={-18} r={13} fill="#5B6470" /><ellipse cx={2} cy={74} rx={34} ry={27} fill={T} /></g>; };
export const agujero = (v: V): V => sum(v, [0.001, -0.036, 0.02]);
const mosq = (c: K, v: V, dir: V, m: number, abre: number, lado: "izq" | "der") => { const a = c.p(v), b = c.p(sum(v, dir, 0.05)), an = (Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI; return <g transform={`translate(${a.x} ${a.y}) rotate(${an}) scale(${(a.k * m) / 200})`}>{formaMosq(abre, lado)}</g>; };
/** Cinta de la mano `m` hacia `h` (hasta dónde llega la punta). `larga`: barra rígida amarilla; si no, exprés normal de 12 cm. `chapada`: la punta está en el agujero y cerrada. */
export const Cinta: React.FC<{ c: K; m: V; h: V; larga?: boolean; chapada?: boolean }> = ({ c, m, h, larga, chapada }) => {
  const d = norm(sub(h, m)), D = Math.hypot(...sub(h, m)), top = sum(m, d, D - 0.05), fin = sum(m, d, D - 0.095), ini = sum(m, d, larga ? -0.05 : -0.02), col = larga ? AMA : "#3D7FD0", som = larga ? "#C98A12" : "#234E86", r = larga ? 0.021 : 0.017, bajo = sum(m, d, larga ? -0.1 : -0.085), q = c.p(m);
  return <g>{mosq(c, bajo, d, 0.1, 0, "der")}{chapada && mosq(c, top, d, 0.11, 0, "izq")}<Cap c={c} a={ini} b={fin} ra={r + 0.007} rb={r + 0.007} col={T} /><Cap c={c} a={ini} b={fin} ra={r} rb={r} col={col} som={som} />
    {larga && [0.34, 0.86].map((t) => { const a = c.p(sum(m, d, (D - 0.1) * t)), b = c.p(sum(m, d, (D - 0.1) * t + 0.01)), u = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = (-(b.y - a.y) / u) * r * a.k * 0.92, ny = ((b.x - a.x) / u) * r * a.k * 0.92; return <path key={t} d={`M${a.x + nx} ${a.y + ny} L${a.x - nx} ${a.y - ny}`} stroke={T} strokeWidth={Math.max(3, 0.011 * a.k)} />; })}{!chapada && mosq(c, top, d, 0.11, larga ? 1 : 0, "izq")}{q.k < 0 && null}</g>;
};
/** Puño cerrado sobre la cinta, con sus cuatro dedos. */
export const Puno: React.FC<{ c: K; m: V; d: V; t?: Traje; esp?: boolean }> = ({ c, m, d, t = ELLA, esp }) => { const a = c.p(m), b = c.p(sum(m, d, 0.05)), an = (Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI, s = (a.k * 0.098) / 100; return <g transform={`translate(${a.x} ${a.y}) rotate(${an}) scale(${esp ? -s : s} ${s})`}>
  <rect x={-50} y={-44} width={84} height={92} rx={36} fill={t.piel} stroke={T} strokeWidth={5} /><path d="M-44 20 Q-20 52 26 42 L26 20 Q-10 30 -44 20 Z" fill={t.pielS} opacity={0.55} />{[-33, -11, 11, 32].map((y, i) => <g key={y}><path d={`M-20 ${y} H${38 - Math.abs(i - 1) * 3}`} stroke={t.pielS} strokeWidth={26} strokeLinecap="round" /><path d={`M-20 ${y - 1.5} H${38 - Math.abs(i - 1) * 3}`} stroke={t.piel} strokeWidth={21} strokeLinecap="round" /><path d={`M${33 - Math.abs(i - 1) * 3} ${y - 6} q9 5 0 11`} stroke="#F3D3BC" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
  <path d="M-34 -30 Q-14 -58 14 -50" stroke={t.pielS} strokeWidth={27} fill="none" strokeLinecap="round" /><path d="M-34 -31 Q-14 -58 14 -51" stroke={t.piel} strokeWidth={22} fill="none" strokeLinecap="round" /></g>; };
/** Escaladora con la mano derecha llevada a un punto del mundo (si no llega, se queda donde da el brazo). */
export const alcanza = (x: number, y: number, k: Parameters<typeof sube>[2], mano: V, mas: Partial<Contactos> = {}): { o: V; p: Pose; m: V } => { const a = sube(x, y, k, { mD: [0.3, 1, -0.2], ...mas }), b = sube(x, y, k, { mD: sub(mano, a.o), ...mas }); return { o: b.o, p: b.p, m: sum(b.o, b.p.mD) }; };
/** Temblor: arcos a los lados de una rodilla. */
export const Tiembla: React.FC<{ c: K; v: V; s?: number }> = ({ c, v, s = 1 }) => { const q = c.p(v), u = q.k * 0.1 * s; return <g fill="none" stroke="#fff" strokeWidth={Math.max(7, u * 0.16)} strokeLinecap="round">{[-1, 1].map((k) => [1.25, 1.75].map((r) => <path key={k * r} d={`M${q.x + k * u * r} ${q.y - u * 0.7} q${k * u * 0.3} ${u * 0.7} 0 ${u * 1.4}`} />))}</g>; };
export const Globo: React.FC<{ x: number; y: number; t: string; s?: number; rot?: number; cola?: [number, number]; col?: string }> = ({ x, y, t, s = 1, rot = 0, cola = [40, 120], col = "#fff" }) => { const w = t.length * 62 + 90; return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
  <path d={`M-38 40 L${cola[0]} ${cola[1]} L38 40 Z`} fill={col} stroke={T} strokeWidth={13} strokeLinejoin="round" /><rect x={-w / 2} y={-78} width={w} height={140} rx={62} fill={col} stroke={T} strokeWidth={13} /><path d={`M-31 46 L${cola[0] * 0.86} ${cola[1] * 0.84} L31 46 Z`} fill={col} /><text y={26} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={98} fill={T}>{t}</text></g>; };
/** Quien protesta: cejas en V y boca abierta encima de la figura de la cuenta. */
export const Protesta: React.FC<{ cam: Cam; o: V; p: Pose; t: Traje }> = ({ cam, o, p, t }) => {
  const c = camara(cam), cab = sum(o, p.cab), cd = norm(p.cara), x = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], l = norm(x([0, 1, 0.01], cd)), u = x(cd, l), ce = (a: number, b: number) => c.p(sum(sum(sum(cab, cd, 0.147), l, a), u, b)), r = 0.155 * c.p(cab).k, m = ce(0, -0.066);
  return <g><Gente cam={cam} o={o} p={p} t={t} fondo={0} />{[-1, 1].map((s) => <path key={s} d={`M${ce(0.1 * s, 0.092).x} ${ce(0.1 * s, 0.092).y} L${ce(0.024 * s, 0.05).x} ${ce(0.024 * s, 0.05).y}`} stroke={t.pelo} strokeWidth={r * 0.17} strokeLinecap="round" />)}<ellipse cx={m.x} cy={m.y} rx={r * 0.25} ry={r * 0.24} fill="#5B1F1A" stroke={t.pielS} strokeWidth={r * 0.05} /><path d={`M${m.x - r * 0.17} ${m.y - r * 0.12} h${r * 0.34}`} stroke="#fff" strokeWidth={r * 0.1} strokeLinecap="round" /></g>;
};
export const DEPIE = (mas: Partial<Contactos> = {}) => posar({ mD: [0.25, 0.02, 0.1], mI: [-0.25, 0.02, 0.1], pD: [0.17, -0.88, 0], pI: [-0.17, -0.88, 0], cara: [0, 0, 1], codoD: [0.9, -0.1, -0.2], codoI: [-0.9, -0.1, -0.2], rodD: [0.2, 0, -1], rodI: [-0.2, 0, -1], ...mas });
