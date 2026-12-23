// E134 · escenas de alcance y consejo: brazo (no llega → mismas presas → gemelas con la marca), pie, sigue.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import { AM, ASEG, BASE, Diana, Ficha, L, LAT, LC, LV, pop, RO, Sudor, T, tr, Via, type P } from "./comun";
import { ASE, CaboFreno, camara, Cap, ELLA, Figura, Muro, posar, SombraSuelo, type Cam, type Contactos, type Traje, type V } from "./mundo";
export const OTRA: Traje = { top: "#4FA3A0", topS: "#357573", malla: "#4B3F5E", mallaS: "#352C45", pelo: "#1E1612", peloL: "#4A3A32", piel: "#9C6845", pielS: "#7C4F33", arnes: "#F2C230", corto: true };
type C = ReturnType<typeof camara>;
const Base: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, background: "#A9BACB" }}><defs><filter id="vt-b"><feGaussianBlur stdDeviation="9" /></filter></defs>{children}</svg>;
/** La travesía: seis agarres y seis pies, calcados abajo y arriba. */
const FILA: [number, number, number][] = [[-1.45, .75, .12], [-.95, .98, .12], [-.42, .74, .13], [.28, .96, .13], [.85, .78, .12], [1.4, 1, .12], [-1.2, -.7, .07], [-.62, -.62, .07], [-.24, -.76, .07], [.36, -.64, .07], [.8, -.74, .07], [1.3, -.62, .07]];
const YA = 1.25, YB = 5.6;
const fila = (y: number, f: number, a: number) => FILA.map(([x, dy, r], i) => ({ v: [x, y + dy, 0] as V, r: r * (1 + .5 * Math.max(0, Math.sin(Math.min(Math.PI, Math.max(0, (f - a - (i % 6) * 2) / 9 * Math.PI))))), i: 2 }));
/** Cuerda desde arriba (la de arriba escala en polea). */
const Polea: React.FC<{ c: C; y: number }> = ({ c, y }) => { const a = c.p([0, y + .05, .28]), b = c.p([.05, 10.3, .1]), d = c.p([.12, 10.3, .1]), e = c.p([1.74, .92, 1.2]); return <g fill="none" strokeLinecap="round">{[["#B8460E", .034], ["#FF6A1F", .022]].map(([s, w]) => <path key={s} d={`M${a.x} ${a.y} L${b.x} ${b.y} M${d.x} ${d.y} L${e.x} ${e.y}`} stroke={s as string} strokeWidth={Math.max(3, (w as number) * a.k)} />)}</g>; };
const gesto = (f: number, m: number): Contactos => ({ ...BASE, mD: [.28, .92, -.3], mI: [-.42, .7, -.3], pD: [.36, -.6, -.24], pI: [-.24, -.72, -.24], cara: m ? [.45, -.55, .7] : [.3, .3, .8], ...(m ? { } : {}) });
const NoLlega: React.FC<{ f: number }> = ({ f }) => {
  const H = 8, meta: V = [.42, 1.42, -.3], u = f < 26 ? tr(f, 3, 17) : 1 - tr(f, 28, 12) * .55, y = L(.72, 1.2, u);
  const cam: Cam = { pos: [2.7, H + .7, 3.6 - tr(f, 0, 50) * .2], mira: [.12, H + .52, .05], f: 1420 }, k: Contactos = { ...BASE, mD: [.36 + .03 * u, y + Math.sin(f * 1.7) * .012 * u, -.26 + .02 * u], cara: [.62, .55, .35] };
  const holds = [{ v: [meta[0], H + meta[1], 0] as V, r: .16, i: 2 }, { v: [BASE.mI[0], H + BASE.mI[1], 0] as V, r: .12, i: 1 }, { v: [BASE.pD[0], H + BASE.pD[1] - .05, 0] as V, r: .085, i: 1 }, { v: [BASE.pI[0], H + BASE.pI[1] - .05, 0] as V, r: .085, i: 1 }];
  return <Via cam={cam} H={H} k={k} lado holds={holds} encima={(c) => { const q = c.p([meta[0], H + meta[1], .06]); return <Diana x={q.x} y={q.y} r={105} o={pop(f, 4)} f={f} />; }} />;
};
const MismasPresas: React.FC<{ f: number; a: number; ab: number; ar: number }> = ({ f, a, ab, ar }) => {
  const cam: Cam = LC({ pos: [2.2, 4.2, 9.6], mira: [0, 3.62, 0], f: 1480 }, { pos: [1.8, 4.3, 8.6], mira: [0, 3.75, 0], f: 1480 }, tr(f, 0, 90)), c = camara(cam), g1 = gesto(f, 0), g2 = gesto(f, 1), et = (y: number, t: string, o: number, col: string) => { const q = c.p([-1.95, y, .1]); return <g transform={`translate(${Math.max(165, q.x)} ${q.y}) scale(${o})`}><rect x={-150} y={-54} width={300} height={108} rx={26} fill={col} stroke={T} strokeWidth={11} /><text y={26} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={70} fill={col === AM ? T : "#fff"}>{t}</text></g>; };
  return <Base><Muro c={c} H={8} lado limpio agarres={[]} pies={[]} propias={[...fila(YA, f, a), ...fila(YB, f, a + 5)]} />
    <Figura c={c} o={[0, YA, .36]} p={posar(g1)} t={OTRA} pared /><SombraSuelo c={c} x={1.72} z={1.36} /><CaboFreno c={c} ap={[1.74, .92, 1.2]} mano={[1.74, .92, 1.2]} x={1.55} z={1.5} solo="aros" /><Figura c={c} o={[1.72, .92, 1.36]} p={ASEG(1)} t={ASE} /><CaboFreno c={c} ap={[1.74, .92, 1.2]} mano={[1.92, .78, 1.24]} x={1.55} z={1.5} solo="cabo" /><Polea c={c} y={YB} /><Figura c={c} o={[0, YB, .36]} p={posar({ ...g2, pI: [g2.pI[0], g2.pI[1] + Math.sin(f * 1.5) * .012, g2.pI[2]] })} t={ELLA} g="miedo" pared />
    {et(YA + .15, "ABAJO", pop(f, ab), "#2F8F8B")}{et(YB + .15, "ARRIBA", pop(f, ar), AM)}</Base>;
};
const ALTO = 1.05, BAJO = .77;
const Panel: React.FC<{ f: number; y: number; t: Traje; m?: boolean; mano: number; children: (c: C) => React.ReactNode }> = ({ f, y, t, m, mano, children }) => {
  const c = camara({ pos: [.35, y + 1.15, 4.2], mira: [.03, y + .13, 0], f: 1720 }), k: Contactos = { ...BASE, mD: [.24, mano, -.3], mI: [-.36, .55, -.3], pD: [.3, -.66, -.24], pI: [-.22, -.76, -.24], cara: m ? [.25, .5, .75] : [.25, .55, .7] };
  if (m) k.pI = [k.pI[0], k.pI[1] + Math.sin(f * 1.5) * .012, k.pI[2]];
  const pr = [[-.36, .55, .12], [.3, -.72, .075], [-.22, -.82, .075], [.27, 1.17, .15]].map(([a, b, r]) => ({ v: [a, y + b, 0] as V, r, i: 2 })), q = c.p([0, y + .73, .4]);
  return <svg x={m ? 545 : 0} y={0} width={535} height={1920} viewBox="200 0 535 1920" overflow="hidden"><rect x={0} width={1080} height={1920} fill="#A9BACB" /><Muro c={c} H={8} limpio agarres={[]} pies={[]} propias={pr} />{m && <Polea c={c} y={y} />}<Figura c={c} o={[0, y, .36]} p={posar(k)} t={t} g={m ? "miedo" : "normal"} pared />{m && <Sudor x={q.x} y={q.y} r={.15 * q.k} f={f} />}{children(c)}</svg>;
};
const Marca: React.FC<{ c: C; y: number; col: string; dash?: boolean; t?: string[]; o: number; fin?: number }> = ({ c, y, col, dash, t, o, fin }) => { const q = c.p([.24, y, .06]); return o <= 0 ? null : <g opacity={Math.min(1, o)}><path d={`M150 ${q.y} H${fin ?? q.x - 95}`} stroke={T} strokeWidth={24} strokeLinecap="round" /><path d={`M150 ${q.y} H${fin ?? q.x - 95}`} stroke={col} strokeWidth={12} strokeLinecap="round" strokeDasharray={dash ? "30 24" : undefined} />{t && <g transform={`translate(324 ${q.y + (t.length > 1 ? 16 : 0)}) scale(${o})`}><rect x={-112} y={-38 * t.length - 6} width={224} height={76 * t.length + 12} rx={22} fill={col} stroke={T} strokeWidth={10} />{t.map((l, i) => <text key={l} y={(i - (t.length - 1) / 2) * 62 + 21} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={53} fill={col === RO ? "#fff" : T}>{l}</text>)}</g>}</g>; };
const Gemelas: React.FC<{ f: number; cree: number; menos: number; llega: number; menos2: number }> = ({ f, cree, menos, llega, menos2 }) => {
  const sube = tr(f, 2, 16), m1 = L(.72, ALTO, sube), baja = tr(f, menos - 4, 14), cae = tr(f, llega + 2, menos2 - llega), marca = L(ALTO, BAJO, baja), m2 = L(L(.72, ALTO - .06, tr(f, 6, 18)), BAJO, cae), pie = (t: string, x: number, col: string) => <g transform={`translate(${x} 1430)`}><rect x={-160} y={-54} width={320} height={108} rx={26} fill={col} stroke={T} strokeWidth={11} /><text y={26} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={70} fill={col === AM ? T : "#fff"}>{t}</text></g>;
  return <Base><Panel f={f} y={YA} t={OTRA} mano={m1}>{(c) => <Marca c={c} y={YA + ALTO + .1} col="#5FD39A" o={tr(f, 16, 8)} />}</Panel>
    <Panel f={f} y={YB} t={ELLA} m mano={m2}>{(c) => <><Marca c={c} y={YB + ALTO + .1} col="#5FD39A" dash o={baja * .75} fin={470} />{cae < .5 ? <Marca c={c} y={YB + marca + .1} col={AM} dash t={baja > .5 ? ["CREE", "MENOS"] : ["CREE"]} o={pop(f, cree)} fin={470} /> : <Marca c={c} y={YB + BAJO + .1} col={RO} t={["LLEGA", "MENOS"]} o={1} fin={470} />}</>}</Panel>
    <rect x={535} width={10} height={1920} fill={T} />{pie("ABAJO", 267, "#2F8F8B")}{pie("ARRIBA", 812, AM)}</Base>;
};
const FUENTE = "Rocódromo · Pijpers et al., 2006";
export const Brazo: React.FC<P> = ({ en }) => {
  const f = useCurrentFrame(), a = en("En") - 1, b = en("Arriba", 2) - 2;
  if (f < a) return <NoLlega f={f} />;
  if (f < b) return <AbsoluteFill><MismasPresas f={f - a} a={en("mismas") - a} ab={en("abajo") - a - 2} ar={en("arriba") - a - 2} /><Ficha t={FUENTE} o={tr(f, a + 6, 8)} y={1540} izq={44} /></AbsoluteFill>;
  return <AbsoluteFill><Gemelas f={f - b} cree={en("creía") - b - 2} menos={en("menos") - b} llega={en("llegaba", 2) - b} menos2={en("menos", 2) - b + 4} /><Ficha t={FUENTE} o={1} y={1512} /></AbsoluteFill>;
};
/* ---- el siguiente pie ---- */
const H0 = 8, PI2: V = [-.62, -.42, -.24], PD2: V = [.33, -.2, -.24];
const PRESAS = [[BASE.mD, .17], [BASE.mI, .12], [BASE.pD, .085], [BASE.pI, .085], [PI2, .1], [PD2, .1], [[-.36, 1.3, 0], .12], [[.42, 1.62, 0], .13]].map(([v, r], i) => ({ v: [(v as V)[0], H0 + (v as V)[1] - (i > 1 && i < 6 ? .055 : 0), 0] as V, r: r as number, i: i === 4 || i === 5 ? 1 : 2 }));
const paso = (a: V, b: V, t: number): V => { const q = LV(a, b, t); return [q[0], q[1], q[2] + Math.sin(t * Math.PI) * .16]; };
export const Pie: React.FC<P> = ({ en }) => {
  const f = useCurrentFrame(), v = tr(f, en("siguiente") - 5, 13), no = tr(f, en("No") - 3, 9), pisa = tr(f, en("suelo") - 2, 15);
  const cam = LC({ pos: [1.75, H0 + 1.15, 2.2], mira: [.02, H0 + .52, .3], f: 1330 }, { pos: [.35, H0 + .95, 2.75], mira: [-.2, H0 + .02, .05], f: 1330 }, v);
  return <Via cam={cam} H={H0} lado holds={PRESAS} g={v > .5 ? "normal" : "miedo"} ojos={[-.05 * v, .09]} k={{ ...BASE, pI: paso(BASE.pI, PI2, pisa), cara: LV([.75, -.3, .7], [-.05, -.75, .8], v) }} encima={(c) => { const q = c.p([PI2[0], H0 + PI2[1] - .05, .06]); return <><defs><radialGradient id="vt-foco" gradientUnits="userSpaceOnUse" cx={q.x} cy={q.y} r={620}><stop offset=".34" stopColor="#0A0F18" stopOpacity="0" /><stop offset=".62" stopColor="#0A0F18" stopOpacity=".6" /></radialGradient></defs><rect width={1080} height={1920} fill="url(#vt-foco)" opacity={no} /><Diana x={q.x} y={q.y} r={92} o={pop(f, en("pie") - 5)} f={f} /></>; }} />;
};
export const Sigue: React.FC<P> = ({ en }) => {
  const f = useCurrentFrame(), a = en("Un"), b = en("Luego") + 2, s = en("sigues") - 8, u1 = tr(f, a, 12), pd = tr(f, b, 14), u2 = tr(f, s, 18), up = .2 * u1 + .22 * pd + .22 * u2, o: V = [0, H0 + up, .36], rel = (v: V): V => [v[0], v[1] - up, v[2]];
  const k: Contactos = { pI: rel(PI2), pD: rel(paso(BASE.pD, PD2, pd)), mI: rel(paso(BASE.mI, [-.36, 1.3, -.3], tr(f, s - 4, 14))), mD: rel(BASE.mD), cara: LV([.2, -.6, .8], [.6, .3, .6], tr(f, b + 10, 12)) };
  const cam: Cam = { pos: [3.6, H0 + 1 + up * .8, 5.2], mira: [-.05, H0 + .02 + up * .8, .05], f: 1500 };
  return <Via cam={cam} H={H0} lado detras holds={PRESAS} o={o} k={k} g="normal" encima={(c) => { const p1 = c.p([PI2[0], H0 + PI2[1] - .05, .06]), p2 = c.p([PD2[0], H0 + PD2[1] - .05, .06]); return <><Diana x={p1.x} y={p1.y} r={62} o={1 - tr(f, b - 6, 8)} f={f} /><Diana x={p2.x} y={p2.y} r={62} o={f > s + 4 ? 1 - tr(f, s + 4, 8) : pop(f, b - 6)} f={f} /></>; }} />;
};
void Cap; void LAT;
