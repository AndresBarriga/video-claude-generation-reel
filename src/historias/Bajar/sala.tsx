// E137 · rocódromo de madera (3D proyectado): pared de contrachapado con volúmenes, regla de metros, quien baja sentada en el arnés y quien asegura.
import React from "react";
import { random } from "remotion";
import { ASEGURA, CaboFreno, camara, Cap, Figura, posar, Presa, SombraSuelo, type Cam, type Contactos, type Gesto, type Traje, type V } from "../Vertigo/mundo";
export type { Cam, V, Gesto };
const T = "#141B26", AM = "#FFC83D";
export const LILA: Traje = { top: "#8E7CC3", topS: "#6A5A9A", malla: "#2E3440", mallaS: "#1D222C", pelo: "#201713", peloL: "#4B3A30", piel: "#E3B48E", pielS: "#C08F69", arnes: "#C2338A" };
export const VERDE: Traje = { top: "#3F7F86", topS: "#2A5A60", malla: "#4A4038", mallaS: "#332B25", pelo: "#3B2A20", peloL: "#5E4636", piel: "#C99068", pielS: "#A46F4C", arnes: "#C2338A", corto: true };
export const ROJA: Traje = { ...LILA, top: "#D9644A", topS: "#A5452F", pelo: "#7A3B1E", peloL: "#A05A34" };
export const SENTADA: Contactos = { mD: [.07, .5, -.27], mI: [-.36, .02, .02], pD: [.2, -.12, -.58], pI: [-.19, -.3, -.58], cara: [.75, .05, .35], codoD: [.8, -.8, .2], codoI: [-.6, -.3, .8], rodD: [.5, .8, .1], rodI: [-.5, .8, .1] };
export const SUSTO: Contactos = { mD: [.42, .72, -.12], mI: [-.46, .7, .05], pD: [.26, -.55, -.3], pI: [-.24, -.7, -.1], cara: [.7, -.25, .5], codoD: [.9, -.3, .3], codoI: [-.9, -.3, .3], rodD: [.6, .5, -.4], rodI: [-.6, .5, -.4] };
/** De pie en la colchoneta (cadera a 0,93 m). */
export const PIE: Contactos = { mD: [.08, .34, -.3], mI: [-.28, .0, .06], pD: [.13, -.87, .02], pI: [-.13, -.87, -.02], cara: [.75, .1, .4], codoD: [.9, -.5, .2], codoI: [-.9, -.3, .4], rodD: [.3, 0, -1], rodI: [-.3, 0, -1] };
const lv = (a: V, b: V, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const mezC = (a: Contactos, b: Contactos, t: number): Contactos => Object.fromEntries(Object.keys(a).map((k) => [k, lv((a as any)[k], (b as any)[k], Math.max(0, Math.min(1, t)))])) as any;
/** h = altura de la cadera · cae 0–1 (susto y cuerda suelta) · floja 0–1: cuerda sin tensión (ya en el suelo). */
export type Baja = { x: number; h: number; cae?: number; floja?: number; t?: Traje; g?: Gesto; cara?: V; pose?: Contactos; z?: number; poseA?: Partial<typeof ASEGURA>; ga?: Gesto; xa?: number; /** de primero: altura de la última chapa (sin ella, cuerda por arriba) */ chapa?: number };
const W = 2.7, ALTO = 11;
const Pared: React.FC<{ c: ReturnType<typeof camara> }> = ({ c }) => <g>
  <path d={c.poli([[-40, 0, -9], [40, 0, -9], [40, 30, -9], [-40, 30, -9]])} fill="#3C4A63" />{[-24, -17, -10, 6, 13, 20].map((x) => <path key={x} d={c.poli([[x, 4, -8.9], [x + 4.6, 4, -8.9], [x + 4.6, 13, -8.9], [x, 13, -8.9]])} fill="#F6C98B" opacity={.85} />)}
  <path d={c.poli([[-40, 0, -9], [40, 0, -9], [40, 0, 30], [-40, 0, 30]])} fill="#59616E" /><path d={c.poli([[-3.6, .01, 0], [3.6, .01, 0], [3.6, .01, 3.6], [-3.6, .01, 3.6]])} fill="#2C7A72" />{[-1.2, 1.2].map((x) => <path key={x} d={c.poli([[x - .02, .02, 0], [x + .02, .02, 0], [x + .02, .02, 3.6], [x - .02, .02, 3.6]])} fill="#1D564F" />)}
  <path d={c.poli([[W, 0, 0], [W, ALTO, 0], [W, ALTO, -1.4], [W, 0, -1.4]])} fill="#8D6238" /><path d={c.poli([[-W, 0, 0], [W, 0, 0], [W, ALTO, 0], [-W, ALTO, 0]])} fill="#E2B67C" />
  {Array.from({ length: 27 }, (_, i) => { const y = (i % 9) * 1.24, x = -W + Math.floor(i / 9) * 1.8; return <path key={i} d={c.poli([[x + .02, y + .02, .001], [x + 1.78, y + .02, .001], [x + 1.78, y + 1.22, .001], [x + .02, y + 1.22, .001]])} fill={["#E8BF88", "#DDAF73", "#E5B97F"][(i * 7 + (i >> 2)) % 3]} />; })}
  {Array.from({ length: 60 }, (_, i) => { const x = -W + .2 + random(`ve${i}`) * 5, y = random(`vy${i}`) * ALTO, l = .3 + random(`vl${i}`) * .5; return <path key={i} d={c.poli([[x, y, .002], [x + l, y + .015, .002], [x + l, y + .03, .002], [x, y + .02, .002]])} fill="#B98348" opacity={.5} />; })}
  {[[-1.5, 2.1, 1], [1.7, 3.6, 1.1], [-1.6, 5.4, .9], [1.75, 6.6, .85], [1.5, .9, .8], [-1.4, 8, 1]].map(([x, y, r], i) => { const p: V = [x + .1 * r, y, .42 * r], a: V[] = [[x - .55 * r, y - .4 * r, .01], [x + .6 * r, y - .3 * r, .01], [x + .05 * r, y + .6 * r, .01]], q = ["#7B5BB5", "#2F8FA8", "#D9644A"][i % 3], qs = [1, .72, .5]; return <g key={i} strokeLinejoin="round"><path d={c.poli(a.map((z) => [z[0] + .14, z[1] - .18, .005] as V))} fill={T} opacity={.28} />{[0, 1, 2].map((j) => <g key={j}><path d={c.poli([a[j], a[(j + 1) % 3], p])} fill={q} /><path d={c.poli([a[j], a[(j + 1) % 3], p])} fill={T} opacity={1 - qs[(j + 2) % 3]} /></g>)}</g>; })}
  {Array.from({ length: 34 }, (_, i) => ({ x: -2.3 + random(`qx${i}`) * 4.6, y: .5 + i * .3, r: .07 + random(`qr${i}`) * .07, i })).filter((h) => Math.abs(h.x + 1.02) > .32).map((h) => <Presa key={h.i} c={c} x={h.x} y={h.y} r={h.r} i={h.i} ky={.75} />)}
</g>;
/** Regla de metros en la pared: los bloques por encima de los pies se apagan. */
const Regla: React.FC<{ c: ReturnType<typeof camara>; x: number; m: number }> = ({ c, x, m }) => <g strokeLinejoin="round">{[0, 1, 2, 3, 4].map((i) => { const lleno = Math.max(0, Math.min(1, m - i)); return <g key={i}><path d={c.poli([[x - .13, i, .02], [x + .13, i, .02], [x + .13, i + 1, .02], [x - .13, i + 1, .02]])} fill={T} stroke={T} strokeWidth={9} />{lleno > .02 && <path d={c.poli([[x - .13, i + .03, .03], [x + .13, i + .03, .03], [x + .13, i + lleno - .03, .03], [x - .13, i + lleno - .03, .03]])} fill={i % 2 ? "#fff" : AM} />}</g>; })}</g>;
/** La reunión de arriba: dos chapas y la anilla por la que pasa la cuerda. */
export const Reunion: React.FC<{ c: ReturnType<typeof camara>; x: number }> = ({ c, x }) => { if (!c.delante([x, ALTO - .3, .05])) return null; const a: V[] = [[x - .14, ALTO - .28, .04], [x + .22, ALTO - .28, .04]], m: V = [x + .06, ALTO - .56, .3], q = c.p(m); return <g>{a.map((v, i) => <g key={i}><Cap c={c} a={[v[0], v[1] + .05, .03]} b={[v[0], v[1] - .05, .03]} ra={.055} rb={.055} col="#E3E8EE" som="#8793A2" /><Cap c={c} a={v} b={m} ra={.02} rb={.02} col="#A9B4C2" som="#77839A" /><circle cx={c.p(v).x} cy={c.p(v).y} r={.02 * c.p(v).k} fill={T} /></g>)}<ellipse cx={q.x} cy={q.y} rx={.075 * q.k} ry={.095 * q.k} fill="none" stroke="#DDE3EA" strokeWidth={Math.max(3, .034 * q.k)} /></g>; };
const linea = (c: ReturnType<typeof camara>, v: V[]) => ([["#B8460E", .034], ["#FF6A1F", .022]] as [string, number][]).map(([col, w]) => v.slice(1).map((b, j) => { if (!c.delante(b) || !c.delante(v[j])) return null; const A = c.p(v[j]), B = c.p(b); return <path key={col + j} d={`M${A.x} ${A.y} L${B.x} ${B.y}`} stroke={col} strokeWidth={Math.max(col === "#FF6A1F" ? 2.4 : 4, (w * (A.k + B.k)) / 2)} strokeLinecap="round" />; }));
/** Una cordada: quien baja, la cuerda por la reunión y quien asegura (siempre con la mano de freno en el cabo). */
export const Cordada: React.FC<{ c: ReturnType<typeof camara>; b: Baja; aseg?: boolean; f?: number }> = ({ c, b, aseg = true, f = 0 }) => {
  const k = b.cae ?? 0, fl = b.floja ?? 0, z = b.z ?? .68 + .12 * k, o: V = [b.x, b.h, z], ax = b.xa ?? b.x + .5, ap: V = [ax + .02, .95, 1.3], n: V = [b.x, b.h + .05, z - .16], arr: V = [b.x + .02, b.chapa ?? ALTO - .6, b.chapa ? .2 : .35];
  const pts: V[] = Array.from({ length: 25 }, (_, j) => { const t = j / 24, s = Math.sin(t * Math.PI * 5 + f * .5) * .16 * k * (1 - t) + Math.sin(t * Math.PI) * .22 * fl; return [n[0] + (arr[0] - n[0]) * t + s, n[1] + (arr[1] - n[1]) * t, n[2] + (arr[2] - n[2]) * t]; });
  const baj: V[] = Array.from({ length: 17 }, (_, j) => { const t = j / 16; return [arr[0] + .12 + (ap[0] - arr[0] - .12) * t + Math.sin(t * 9 - f * .8) * .05 * k, arr[1] + (ap[1] - arr[1]) * t, arr[2] - .2 + (ap[2] - arr[2] + .2) * t * t]; });
  const base = b.pose ?? mezC(SENTADA, SUSTO, k), pa = { ...ASEGURA, cara: [-.25, .75, -.55] as V, ...b.poseA };
  return <g>{linea(c, baj)}{linea(c, pts)}{aseg && <><SombraSuelo c={c} x={ax} z={1.5} /><Figura c={c} o={[ax, .92, 1.5]} p={pa} t={VERDE} g={b.ga ?? "normal"} /><CaboFreno c={c} ap={ap} mano={[ax + pa.mD[0] + .02, .92 + pa.mD[1] - .14, 1.5 + pa.mD[2] - .02]} x={ax} z={1.5} /></>}<Figura c={c} o={o} p={posar({ ...base, cara: b.cara ?? base.cara })} t={b.t ?? LILA} g={b.g} pared /></g>;
};
export type K = ReturnType<typeof camara>;
export const Sala: React.FC<{ cam: Cam; q: Baja[]; regla?: number; metros?: number; aseg?: boolean; carasAseg?: Gesto[]; f?: number; children?: React.ReactNode | ((c: K) => React.ReactNode) }> = ({ cam, q, regla = -1.02, metros, aseg = true, carasAseg = [], f = 0, children }) => {
  const c = camara(cam);
  return <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><defs><filter id="vt-b"><feGaussianBlur stdDeviation="9" /></filter><radialGradient id="bj-v" cx=".5" cy=".5" r=".8"><stop offset=".6" stopColor="#0A0F18" stopOpacity="0" /><stop offset="1" stopColor="#0A0F18" stopOpacity=".45" /></radialGradient></defs>
    <Pared c={c} />{metros !== undefined && <Regla c={c} x={regla} m={metros} />}{q.map((b, i) => b.chapa ? <g key={i}>{[b.chapa, b.chapa - 1.5, b.chapa - 3].map((y) => <g key={y}><Cap c={c} a={[b.x + .02, y + .24, .04]} b={[b.x + .02, y + .02, .16]} ra={.035} rb={.035} col="#2F7DE0" som="#1F5AA6" /><ellipse cx={c.p([b.x + .02, y - .04, .2]).x} cy={c.p([b.x + .02, y - .04, .2]).y} rx={.05 * c.p([b.x + .02, y, .2]).k} ry={.085 * c.p([b.x + .02, y, .2]).k} fill="none" stroke="#DDE3EA" strokeWidth={Math.max(3, .026 * c.p([b.x + .02, y, .2]).k)} /></g>)}</g> : <Reunion key={i} c={c} x={b.x} />)}
    {q.map((b, i) => <Cordada key={i} c={c} b={{ ...b, ga: b.ga ?? carasAseg[i] }} aseg={aseg} f={f} />)}
    <rect width={1080} height={1920} fill="url(#bj-v)" />{typeof children === "function" ? children(c) : children}</svg>;
};
export { Cap, camara, Figura, posar, linea };
