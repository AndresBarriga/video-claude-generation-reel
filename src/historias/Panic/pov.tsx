// E140 · los dos planos en 3D, los únicos: ella vista desde la chapa (cuerpo en 3D, cabeza del muñeco) y lo que ve ella al mirar abajo.
import React from "react";
import { formaMosq } from "../../piezas/kit/Cuerda";
import { chapa, curva, Expres3, Gente, type K, mosDe, Soga3, sube, T } from "../Etiqueta/piezas";
import type { Sitio } from "../Etiqueta/roca";
import { Cap, ELLA, MisPies, norm, sub, sum, type Cam, type Contactos, type Pose, type Traje, type V } from "../Vertigo/mundo";
import { CabezaKit, Sudor } from "./muneco";
export const ALTO: Sitio = { arista: 1.75, abajo: "bosque", base: -14 }, Y = 21;
const NUDO: V = [0, 0.03, -0.13];
/** Chapa con su tornillo. `v` = tornillo; el agujero queda 4 cm por debajo. */
const Placa: React.FC<{ c: K; v: V }> = ({ c, v }) => { const q = c.p(v), s = (q.k * 0.095) / 200; return <g transform={`translate(${q.x} ${q.y}) scale(${s})`}>
  <path d="M-70 -78 H62 Q82 -78 82 -56 V40 Q82 122 6 122 Q-72 122 -72 40 V-56 Q-72 -78 -50 -78 Z" fill="#0A0F18" opacity={0.35} transform="translate(26 30)" /><path d="M-60 -78 H60 Q80 -78 80 -56 V40 Q80 122 4 122 Q-72 122 -72 40 V-56 Q-72 -78 -50 -78 Z" fill="#CBD3DC" stroke={T} strokeWidth={16} strokeLinejoin="round" /><path d="M40 -68 H60 Q70 -68 70 -56 V40 Q70 92 30 108 Q48 60 40 -68 Z" fill="#8793A2" opacity={0.7} />
  <path d="M0 -58 L34 -38 V2 L0 22 L-34 2 V-38 Z" fill="#8793A2" stroke={T} strokeWidth={12} strokeLinejoin="round" /><circle cy={-18} r={13} fill="#5B6470" /><ellipse cx={2} cy={74} rx={34} ry={27} fill={T} /></g>; };
const agujero = (v: V): V => sum(v, [0.001, -0.036, 0.02]);
const CH = chapa(0.4, Y + 1.33), OJO = agujero(CH);
const mosq = (c: K, v: V, dir: V, m: number, abre: number, lado: "izq" | "der") => { const a = c.p(v), b = c.p(sum(v, dir, 0.05)), an = (Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI; return <g transform={`translate(${a.x} ${a.y}) rotate(${an}) scale(${(a.k * m) / 200})`}>{formaMosq(abre, lado)}</g>; };
/** Exprés normal de 12 cm en la mano `m`, apuntando a `d`. */
const Cinta: React.FC<{ c: K; m: V; d: V }> = ({ c, m, d }) => <g>{mosq(c, sum(m, d, -0.085), d, 0.1, 0, "der")}<Cap c={c} a={sum(m, d, -0.02)} b={sum(m, d, 0.115)} ra={0.024} rb={0.024} col={T} /><Cap c={c} a={sum(m, d, -0.02)} b={sum(m, d, 0.115)} ra={0.017} rb={0.017} col="#E2533F" som="#A93527" />{mosq(c, sum(m, d, 0.16), d, 0.11, 0, "izq")}</g>;
/** Puño cerrado sobre la cinta, con sus cuatro dedos. */
const Puno: React.FC<{ c: K; m: V; d: V; t?: Traje; esp?: boolean }> = ({ c, m, d, t = ELLA, esp }) => { const a = c.p(m), b = c.p(sum(m, d, 0.05)), an = (Math.atan2(b.x - a.x, a.y - b.y) * 180) / Math.PI, s = (a.k * 0.098) / 100; return <g transform={`translate(${a.x} ${a.y}) rotate(${an}) scale(${esp ? -s : s} ${s})`}>
  <rect x={-50} y={-44} width={84} height={92} rx={36} fill={t.piel} stroke={T} strokeWidth={5} /><path d="M-44 20 Q-20 52 26 42 L26 20 Q-10 30 -44 20 Z" fill={t.pielS} opacity={0.55} />{[-33, -11, 11, 32].map((y, i) => <g key={y}><path d={`M-20 ${y} H${38 - Math.abs(i - 1) * 3}`} stroke={t.pielS} strokeWidth={26} strokeLinecap="round" /><path d={`M-20 ${y - 1.5} H${38 - Math.abs(i - 1) * 3}`} stroke={t.piel} strokeWidth={21} strokeLinecap="round" /><path d={`M${33 - Math.abs(i - 1) * 3} ${y - 6} q9 5 0 11`} stroke="#F3D3BC" strokeWidth={5} fill="none" strokeLinecap="round" /></g>)}
  <path d="M-34 -30 Q-14 -58 14 -50" stroke={t.pielS} strokeWidth={27} fill="none" strokeLinecap="round" /><path d="M-34 -31 Q-14 -58 14 -51" stroke={t.piel} strokeWidth={22} fill="none" strokeLinecap="round" /></g>; };
/** Escaladora con la mano derecha llevada a un punto del mundo (si no llega, se queda donde da el brazo). */
const alcanza = (x: number, y: number, k: Parameters<typeof sube>[2], mano: V, mas: Partial<Contactos> = {}): { o: V; p: Pose; m: V } => { const a = sube(x, y, k, { mD: [0.3, 1, -0.2], ...mas }), b = sube(x, y, k, { mD: sub(mano, a.o), ...mas }); return { o: b.o, p: b.p, m: sum(b.o, b.p.mD) }; };
/** Lo ya chapado: la última queda muy por debajo de los pies. */
const abajo = (y: number) => [0, 1, 2, 3].map((i) => chapa(0.1 + (i % 2 ? -0.14 : 0.1), y - i * 1.8));
const Abajo: React.FC<{ c: K; y: number; o: V; seno?: V }> = ({ c, y, o, seno }) => { const v = abajo(y), m = v.map((p) => mosDe(p)), n = sum(o, NUDO); return <g><Soga3 c={c} pts={[...m, [m[3][0] - 0.3, -13.5, 2.4] as V]} />{v.map((p, i) => <Expres3 key={i} c={c} v={p} />)}<Soga3 c={c} pts={curva(m[0], n, seno ?? [m[0][0] + 0.16, (m[0][1] + n[1]) / 2, n[2] + 0.02])} /></g>; };
/** Presa buena: canto grande con magnesio, bajo la mano. */
const Canto: React.FC<{ c: K; v: V }> = ({ c, v }) => { const q = c.p(v), s = (q.k * 0.2) / 100; return <g transform={`translate(${q.x} ${q.y}) scale(${s})`}><path d="M-66 6 C-62 -34 -20 -46 24 -40 C62 -36 82 -14 74 14 C62 44 10 52 -30 46 C-58 42 -70 28 -66 6 Z" fill="#0A0F18" opacity={0.28} transform="translate(12 16)" /><path d="M-66 0 C-62 -40 -20 -52 24 -46 C62 -42 82 -20 74 8 C62 38 10 46 -30 40 C-58 36 -70 22 -66 0 Z" fill="#C9CEDA" stroke="#5B637A" strokeWidth={5} /><path d="M-44 -22 C-14 -38 26 -36 56 -18" stroke="#fff" strokeWidth={17} strokeLinecap="round" fill="none" /></g>; };
export const CERCA: Cam = { pos: [0.86, Y + 1.86, 0.96], mira: [0.2, Y + 0.86, 0.3], f: 1000 };
/** 0 s: desde la chapa. No llega ni estirada; la otra mano está en una buena. */
export const DesdeLaChapa: React.FC<{ c: K; cam: Cam; /** fotograma */ f?: number }> = ({ c, cam, f = 6 }) => {
  const e = Math.max(0, Math.sin(f / 4.2)), y = Y - 0.34 + 0.09 * e + 0.006 * Math.sin(f * 2.1), s = alcanza(0.06, y, { mD: [0.3, 1], mI: [-0.3, 0.62], pD: [0.16, -0.84], pI: [-0.36, -0.66], cara: [0.62, 0.62, 0.35] }, sum(OJO, [-0.03, -0.262, 0.07])), d = norm(sub(OJO, s.m)), cab = c.p(sum(s.o, s.p.cab)), a = c.p(sum(s.m, d, 0.3)), b = c.p(sum(CH, [0, -0.12, 0.02]));
  return <g><Canto c={c} v={sum(s.o, [s.p.mI[0], s.p.mI[1] - 0.05, s.p.mI[2]])} /><Abajo c={c} y={y - 1.5} o={s.o} /><Placa c={c} v={CH} />{[["#141B26", 26], ["#FFC83D", 14]].map(([k, w]) => <path key={k} d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={k as string} strokeWidth={w as number} strokeDasharray="1 36" strokeDashoffset={-f * 1.6} strokeLinecap="round" />)}
    <Gente cam={cam} o={s.o} p={s.p} g="miedo" pared /><g transform={`translate(${cab.x} ${cab.y}) rotate(${-14 - 6 * e}) scale(${(0.18 * cab.k) / 30})`}><CabezaKit cara="miedo" melena={0.66} /><Sudor f={f} /></g><Cinta c={c} m={s.m} d={d} /><Puno c={c} m={s.m} d={d} /></g>; };
export const ABAJO: Cam = { pos: [0.1, Y + 0.75, 0.62], mira: [0.12, Y - 2.2, 0.42], f: 900, up: [0, 0.25, -1] };
/** 3 s: en primera persona, sus pies y la última chapa muy por debajo. */
export const MiraAbajo: React.FC<{ c: K; f?: number }> = ({ c, f = 0 }) => <g><Abajo c={c} y={Y - 1.9} o={[0.1, Y + 0.28, 1.2]} seno={[0.14, Y - 0.7, 0.72]} /><MisPies c={c} ojo={ABAJO.pos} pies={[[-0.14 + 0.004 * Math.sin(f * 2.3), Y - 0.8, 0.22], [0.3 + 0.012 * Math.sin(f * 1.9), Y - 0.74 + 0.008 * Math.sin(f * 2.7), 0.22]]} /></g>;
export const ultima = (c: K) => c.p(abajo(Y - 1.9)[0]);
