// E134 · mundo 3D sencillo en SVG: rocódromo, escaladora y aseguradora proyectadas de verdad (x derecha, y arriba, z hacia fuera de la pared; metros).
import React from "react";
import { random } from "remotion";
export type V = [number, number, number];
export type Cam = { pos: V; mira: V; f: number; up?: V };
const T = "#141B26", W = 1.9;
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], sum = (a: V, b: V, k = 1): V => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cruz = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V): V => { const d = Math.hypot(...a) || 1; return [a[0] / d, a[1] / d, a[2] / d]; };
export type P2 = { x: number; y: number; k: number };
export const camara = (c: Cam) => {
  const f = norm(sub(c.mira, c.pos)), r = norm(cruz(f, c.up ?? [0, 1, 0])), u = cruz(r, f), N = 0.12;
  const loc = (p: V): V => { const d = sub(p, c.pos); return [dot(d, r), dot(d, u), dot(d, f)]; };
  const pr = (q: V): P2 => ({ x: 540 + (q[0] / q[2]) * c.f, y: 960 - (q[1] / q[2]) * c.f, k: c.f / q[2] });
  const p = (v: V) => { const q = loc(v); return pr([q[0], q[1], Math.max(N, q[2])]); };
  /** Polígono recortado por el plano cercano. */
  const poli = (vs: V[]) => {
    const q = vs.map(loc), o: V[] = [];
    q.forEach((a, i) => { const b = q[(i + 1) % q.length]; if (a[2] > N) o.push(a); if ((a[2] > N) !== (b[2] > N)) { const t = (N - a[2]) / (b[2] - a[2]); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, N]); } });
    return o.length < 3 ? "" : `M${o.map(pr).map((z) => `${z.x.toFixed(1)} ${z.y.toFixed(1)}`).join(" L")} Z`;
  };
  return { p, poli, hacia: (n: V) => dot(n, f), prof: (v: V) => loc(v)[2], delante: (v: V) => loc(v)[2] > 0.25 };
};
type K = ReturnType<typeof camara>;
/** Cápsula entre dos puntos con radio en metros; un solo tono de sombra. */
const Cap: React.FC<{ c: K; a: V; b: V; ra: number; rb: number; col: string; som?: string }> = ({ c, a, b, ra, rb, col, som }) => {
  const A = c.p(a), B = c.p(b), Ra = ra * A.k, Rb = rb * B.k, d = Math.hypot(B.x - A.x, B.y - A.y) || 1, nx = -(B.y - A.y) / d, ny = (B.x - A.x) / d, s = nx * 0.6 + ny * 0.8 > 0 ? 1 : -1;
  const q = (i: number, j: number) => `M${A.x + nx * Ra * i} ${A.y + ny * Ra * i} L${B.x + nx * Rb * i} ${B.y + ny * Rb * i} L${B.x + nx * Rb * j} ${B.y + ny * Rb * j} L${A.x + nx * Ra * j} ${A.y + ny * Ra * j} Z`;
  return <g><circle cx={A.x} cy={A.y} r={Ra} fill={col} /><circle cx={B.x} cy={B.y} r={Rb} fill={col} /><path d={q(1, -1)} fill={col} />{som && <path d={q(s, s * 0.35)} fill={som} opacity={0.6} />}</g>;
};
export type Traje = { top: string; topS: string; malla: string; mallaS: string; pelo: string; peloL: string; piel: string; pielS: string; arnes: string; corto?: boolean };
export const ELLA: Traje = { top: "#C9A23C", topS: "#94762A", malla: "#2F3B4C", mallaS: "#1F2937", pelo: "#3A2418", peloL: "#6A4632", piel: "#D9A57C", pielS: "#B6835C", arnes: "#2FA39A" };
export const ASE: Traje = { top: "#B4553C", topS: "#82392A", malla: "#4A5240", mallaS: "#33392C", pelo: "#1E1612", peloL: "#40332C", piel: "#9C6845", pielS: "#7C4F33", arnes: "#D9B44A" };
/** Articulaciones respecto a la cadera. codo/rodilla ya puestos a mano. */
export type Pose = { hD: V; hI: V; cab: V; eD: V; eI: V; mD: V; mI: V; rD: V; rI: V; pD: V; pI: V; cara: V };
export const ESCALA: Pose = { hD: [.19, .47, -.03], hI: [-.19, .47, -.01], cab: [0, .73, .03], eD: [.45, .66, .02], eI: [-.46, .4, .06], mD: [.3, .96, -.3], mI: [-.5, .68, -.3], rD: [.44, -.2, .02], rI: [-.42, -.32, .02], pD: [.36, -.62, -.24], pI: [-.27, -.77, -.24], cara: [.3, .2, -1] };
export const ASEGURA: Pose = { hD: [.19, .48, .03], hI: [-.19, .48, .03], cab: [0, .74, .06], eD: [.3, .22, -.04], eI: [-.32, .3, -.12], mD: [.14, .0, -.2], mI: [-.1, .3, -.32], rD: [.13, -.45, -.03], rI: [-.13, -.45, -.03], pD: [.17, -.88, 0], pI: [-.17, -.88, 0], cara: [0, .75, -.65] };
/** Codo o rodilla: IK de dos huesos hacia `polo`. Si no llega, el extremo se queda donde da el brazo (nada se estira). */
const ik3 = (a: V, b: V, l1: number, l2: number, polo: V): [V, V] => {
  const d0 = sub(b, a), D = Math.hypot(...d0) || 1e-4, u: V = [d0[0] / D, d0[1] / D, d0[2] / D], d = Math.min(l1 + l2 - .004, D), k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), q = dot(polo, u), n = norm(sum(polo, u, -q));
  return [sum(sum(a, u, k), n, h), sum(a, u, d)];
};
export type Contactos = { mD: V; mI: V; pD: V; pI: V; cara: V; giro?: number; codoD?: V; codoI?: V; rodD?: V; rodI?: V };
/** Pose completa a partir de dónde están manos y pies (relativo a la cadera). */
export const posar = (k: Contactos): Pose => {
  const hD: V = [.19, .47, -.02], hI: V = [-.19, .47, -.02], [eD, mD] = ik3(hD, k.mD, .3, .3, k.codoD ?? [.9, -.5, .45]), [eI, mI] = ik3(hI, k.mI, .3, .3, k.codoI ?? [-.9, -.5, .45]);
  const [rD, pD] = ik3([.09, 0, 0], k.pD, .44, .43, k.rodD ?? [.9, .35, .3]), [rI, pI] = ik3([-.09, 0, 0], k.pI, .44, .43, k.rodI ?? [-.9, .35, .3]);
  return { hD, hI, cab: [0, .73, .03], eD, eI, mD, mI, rD, rI, pD, pI, cara: k.cara };
};
export type Gesto = "normal" | "miedo";
export const Figura: React.FC<{ c: K; o: V; p: Pose; t: Traje; g?: Gesto; esc?: number; pared?: boolean; ojos?: [number, number] }> = ({ c, o, p, t, g = "normal", esc = 1, pared, ojos = [0, 0] }) => {
  const a = (v: V): V => sum(o, v, esc), R = (r: number) => r * esc, cab = a(p.cab), cd = norm(p.cara), H = c.p(cab), r = R(.155) * H.k;
  const lej = (x: V, y: V) => c.prof(a(y)) - c.prof(a(x));
  const pierna = (s: "D" | "I") => { const k = s === "D" ? 1 : -1, cad: V = [.09 * k, 0, 0], ro = p[`r${s}`], pi = p[`p${s}`], pun: V = pared ? [pi[0] + .05 * k, pi[1] + .02, pi[2] - .12] : [pi[0] + .03 * k, pi[1], pi[2] - .16];
    return <g key={"p" + s}><Cap c={c} a={a(cad)} b={a(ro)} ra={R(.1)} rb={R(.078)} col={t.malla} som={t.mallaS} /><Cap c={c} a={a(ro)} b={a(pi)} ra={R(.076)} rb={R(.05)} col={t.malla} som={t.mallaS} />
      <Cap c={c} a={a([pi[0], pi[1] - .035, pi[2]])} b={a([pun[0], pun[1] - .035, pun[2]])} ra={R(.056)} rb={R(.046)} col={T} /><Cap c={c} a={a(pi)} b={a(pun)} ra={R(.056)} rb={R(.043)} col="#D9472F" som="#9E2F1E" /></g>; };
  const brazo = (s: "D" | "I") => { const h = p[`h${s}`], e = p[`e${s}`], m = p[`m${s}`], M = c.p(a(m)), q = R(.052) * M.k;
    return <g key={"b" + s}><Cap c={c} a={a(h)} b={a(e)} ra={R(.075)} rb={R(.058)} col={t.top} som={t.topS} /><Cap c={c} a={a(e)} b={a(sum(e, sub(m, e), .35))} ra={R(.058)} rb={R(.054)} col={t.top} som={t.topS} /><Cap c={c} a={a(sum(e, sub(m, e), .3))} b={a(m)} ra={R(.05)} rb={R(.037)} col={t.piel} som={t.pielS} />
      <circle cx={M.x} cy={M.y} r={q} fill={t.piel} />{pared && [-1.5, -.5, .5, 1.5].map((i) => <Cap key={i} c={c} a={a([m[0] + i * .025, m[1] + .01, m[2]])} b={a([m[0] + i * .027, m[1] + .065 - Math.abs(i) * .008, m[2] - .035])} ra={R(.0145)} rb={R(.0125)} col={t.piel} som={t.pielS} />)}</g>; };
  const tronco = <g key="t"><path d={(() => { const q = [[-.21, .5], [.21, .5], [.15, .2], [.15, -.04], [-.15, -.04], [-.15, .2]].map(([x, y]) => c.p(a([x, y, .02]))); return `M${q.map((z) => `${z.x} ${z.y}`).join(" L")} Z`; })()} fill={t.top} stroke={t.top} strokeWidth={R(.09) * c.p(a([0, .2, 0])).k} strokeLinejoin="round" />
    <Cap c={c} a={a([.1, .4, .07])} b={a([.09, .12, .07])} ra={R(.05)} rb={R(.045)} col={t.topS} /><Cap c={c} a={a([.02, .42, .08])} b={a([.02, .1, .08])} ra={R(.085)} rb={R(.075)} col={t.top} />
    <Cap c={c} a={a([-.1, -.03, .01])} b={a([.1, -.03, .01])} ra={R(.115)} rb={R(.115)} col={t.malla} som={t.mallaS} /><Cap c={c} a={a([-.14, .06, .02])} b={a([.14, .06, .02])} ra={R(.033)} rb={R(.033)} col={t.arnes} />
    {pared && <><Cap c={c} a={a([.05, .04, .15])} b={a([.05, -.1, .16])} ra={R(.058)} rb={R(.052)} col="#E8E3D6" som="#B9B3A3" /></>}</g>;
  const vis = -c.hacia(cd), ce = (dx: number, dy: number): P2 => { const l = norm(cruz([0, 1, 0.01], cd)), u = cruz(cd, l); return c.p(sum(sum(sum(cab, cd, R(.145)), l, R(dx)), u, R(dy))); };
  const F = c.p(sum(cab, cd, R(.055))), cola = !pared || t.corto ? 0 : 1, bj = Math.max(0, Math.min(1, -cd[1] * 1.6)) * (1 - Math.min(1, Math.abs(cd[0]) * 1.6));
  const cabeza = <g key="c"><Cap c={c} a={a(sum(p.cab, [0, -.12, 0]))} b={a([0, .5, 0])} ra={R(.06)} rb={R(.07)} col={t.pielS} />
    {cola > 0 && <Cap c={c} a={a(sum(p.cab, [-cd[0] * .13 - .1 * bj, -.02, -cd[2] * .05 + .06 - .06 * bj]))} b={a([-cd[0] * .2 - .03 - .2 * bj, .36, .15 - .04 * bj])} ra={R(.085)} rb={R(.05)} col={t.pelo} som={T} />}
    <circle cx={H.x} cy={H.y} r={r * 1.05} fill={t.pelo} /><path d={`M${H.x - r * .62} ${H.y - r * .45} Q${H.x - r * .1} ${H.y - r * .95} ${H.x + r * .45} ${H.y - r * .6}`} stroke={t.peloL} strokeWidth={r * .11} fill="none" strokeLinecap="round" />
    {vis > .2 && <><circle cx={F.x} cy={F.y} r={r * (.62 + .26 * vis)} fill={t.piel} />
      {[-1, 1].map((s) => { const q = ce(.092 * s, -.035); return <circle key={"m" + s} cx={q.x} cy={q.y} r={r * .13} fill="#D8776A" opacity={.35 * vis} />; })}
      {(() => { const q = ce(0, -.012); return <path d={`M${q.x - r * .05} ${q.y} q${r * .06} ${r * .07} ${r * .11} 0`} stroke={t.pielS} strokeWidth={r * .055} fill="none" strokeLinecap="round" />; })()}
      {[-1, 1].map((s) => { const e = ce(.055 * s, .02), b1 = ce(.085 * s, .062 + (g === "miedo" ? -.006 : 0)), b2 = ce(.03 * s, .062 + (g === "miedo" ? .02 : .004)); return <g key={s}>{g === "miedo" && <ellipse cx={e.x} cy={e.y} rx={r * .2} ry={r * .23} fill="#fff" />}<circle cx={e.x + ojos[0] * r} cy={e.y + ojos[1] * r} r={r * .1} fill={T} /><path d={`M${b1.x} ${b1.y} L${b2.x} ${b2.y}`} stroke={t.pelo} strokeWidth={r * .1} strokeLinecap="round" /></g>; })}
      {(() => { const m = ce(0, -.06); return g === "miedo" ? <ellipse cx={m.x} cy={m.y} rx={r * .14} ry={r * .18} fill="#5B1F1A" /> : <path d={`M${ce(-.03, -.055).x} ${ce(-.03, -.055).y} Q${ce(0, -.075).x} ${ce(0, -.075).y} ${ce(.03, -.055).x} ${ce(.03, -.055).y}`} stroke={T} strokeWidth={r * .07} fill="none" strokeLinecap="round" />; })()}</>}</g>;
  const orden = [{ d: c.prof(a(p.rD)), e: pierna("D") }, { d: c.prof(a(p.rI)), e: pierna("I") }, { d: c.prof(a([0, .2, .05])), e: tronco }, { d: c.prof(a(p.eD)), e: brazo("D") }, { d: c.prof(a(p.eI)), e: brazo("I") }, { d: c.prof(cab) - .08, e: cabeza }].sort((x, y) => y.d - x.d); void lej;
  const pl = (v: V): V => [a(v)[0] + .16, a(v)[1] - .2, .012];
  return <g>{pared && <g opacity={.3} filter="url(#vt-b)">{([[p.hD, p.eD], [p.eD, p.mD], [p.hI, p.eI], [p.eI, p.mI], [[.08, 0, 0], p.rD], [p.rD, p.pD], [[-.08, 0, 0], p.rI], [p.rI, p.pI]] as [V, V][]).map(([x, y], i) => <Cap key={i} c={c} a={pl(x)} b={pl(y)} ra={.08} rb={.06} col="#0A0F18" />)}<Cap c={c} a={pl([0, .4, 0])} b={pl([0, 0, 0])} ra={.2} rb={.15} col="#0A0F18" /><Cap c={c} a={pl(p.cab)} b={pl(p.cab)} ra={.16} rb={.16} col="#0A0F18" /></g>}{orden.map((z) => z.e)}</g>;
};
/** Presa con volumen: contorno irregular pegado a la pared, canto iluminado y sombra. */
const PRESAS = ["#E05C8A", "#35B6A2", "#F2C230", "#7C6BD6"];
const Presa: React.FC<{ c: K; x: number; y: number; r: number; i: number; ky: number; mag?: boolean }> = ({ c, x, y, r, i, ky, mag }) => {
  const an = (k: number, z: number, dx = 0, dy = 0): V[] => Array.from({ length: 14 }, (_, j) => { const w = (j / 14) * Math.PI * 2, q = r * k * (.82 + .3 * random(`pr${i}-${j >> 1}`)); return [x + dx + Math.cos(w) * q * 1.35, y + dy + Math.sin(w) * q * ky, z]; });
  if (!c.delante([x, y, 0])) return null; const col = PRESAS[i % 4], t = c.p([x, y - r * .1, r * .7]);
  return <g strokeLinejoin="round"><path d={c.poli(an(1.08, .01, .05, -.07))} fill="#0A0F18" opacity={.33} /><path d={c.poli(an(1, .01))} fill={col} /><path d={c.poli(an(1, .01))} fill={T} opacity={.36} /><path d={c.poli(an(.9, r * .4, 0, r * .06))} fill={col} /><path d={c.poli(an(.6, r * .75, 0, r * .2))} fill="#fff" opacity={mag ? .75 : .24} /><circle cx={t.x} cy={t.y} r={r * .13 * t.k} fill={T} opacity={.75} /></g>;
};
/** Estira la pared solo por debajo: el último 1,6 m junto a la escaladora no se mueve. */
const estira = (y: number, H: number) => (y > 6.4 ? y - 8 + H : (y * (H - 1.6)) / 6.4);
/** Todo el rocódromo. H = altura de la cadera (metros). La pared se estira como un chicle: mismas presas y chapas, más separadas. */
export const Muro: React.FC<{ c: K; H: number; lado?: boolean; agarres: V[]; pies: V[]; propias?: { v: V; r: number; i: number; o?: number }[]; limpio?: boolean }> = ({ c, H, lado, agarres, pies, propias = [], limpio }) => {
  const top = H + 2.6, n = 26, fil = Array.from({ length: n }, (_, i) => (i / n) * top);
  const px = Array.from({ length: 34 }, (_, i) => ({ x: -1.55 + random(`hx${i}`) * 3.1, y: estira(.5 + i * .3, H), r: .075 + random(`hr${i}`) * .075, i }));
  const lejos = (y: number) => Math.min(.62, Math.max(0, (H - y) / 26));
  return <g>
    {lado && <g><path d={c.poli([[-30, 0, -8], [30, 0, -8], [30, 24, -8], [-30, 24, -8]])} fill="#A9BACB" />{[-22, -17, -12, -7, -2, 3, 8].map((x) => <g key={x}><path d={c.poli([[x, 3, -7.95], [x + 3.2, 3, -7.95], [x + 3.2, 11, -7.95], [x, 11, -7.95]])} fill="#E8F0F4" /><path d={c.poli([[x + 1.5, 3, -7.9], [x + 1.7, 3, -7.9], [x + 1.7, 11, -7.9], [x + 1.5, 11, -7.9]])} fill="#A9BACB" /><path d={c.poli([[x, 6.9, -7.9], [x + 3.2, 6.9, -7.9], [x + 3.2, 7.1, -7.9], [x, 7.1, -7.9]])} fill="#A9BACB" /></g>)}
      <path d={c.poli([[-9.5, 0, -7], [-3.6, 0, -7], [-4.4, 4.2, -5.6], [-8.8, 4.2, -5.6]])} fill="#7E93A8" /><path d={c.poli([[-7, 0, -6.9], [-3.6, 0, -6.9], [-4.4, 4.2, -5.55]])} fill="#6B8096" />{Array.from({ length: 12 }, (_, i) => { const q = c.p([-8.6 + random(`bx${i}`) * 4, .7 + random(`by${i}`) * 3, -6]); return <circle key={i} cx={q.x} cy={q.y} r={.15 * q.k} fill={["#C98AA3", "#84B8B0", "#D9C07A"][i % 3]} />; })}</g>}
    <path d={c.poli([[-30, 0, -8], [30, 0, -8], [30, 0, 30], [-30, 0, 30]])} fill="#8C6F58" />
    {Array.from({ length: 24 }, (_, i) => <path key={i} d={c.poli([[-12 + i, 0, 0], [-11.96 + i, 0, 0], [-11.96 + i, 0, 14], [-12 + i, 0, 14]])} fill="#6B5240" />)}
    <path d={c.poli([[-2.6, .01, 0], [2.6, .01, 0], [2.6, .01, 2.9], [-2.6, .01, 2.9]])} fill="#33506E" />{[-.87, .87].map((x) => <path key={x} d={c.poli([[x - .02, .02, 0], [x + .02, .02, 0], [x + .02, .02, 2.9], [x - .02, .02, 2.9]])} fill="#233A52" />)}<path d={c.poli([[-2.6, .02, 0], [2.6, .02, 0], [2.6, .02, .5], [-2.6, .02, .5]])} fill={T} opacity={.35} />
    {lado && <path d={c.poli([[W, 0, 0], [W, top, 0], [W, top, -1.3], [W, 0, -1.3]])} fill="#6D7C90" />}
    {fil.map((y, i) => <g key={i}><path d={c.poli([[-W, y, 0], [W, y, 0], [W, y + top / n + .02, 0], [-W, y + top / n + .02, 0]])} fill="#D5DEE8" /><path d={c.poli([[-W, y, 0], [W, y, 0], [W, y + top / n + .02, 0], [-W, y + top / n + .02, 0]])} fill="#27425F" opacity={lado ? .12 : lejos(y)} /></g>)}
    <path d={c.poli([[.35, 0, .001], [W, 0, .001], [W, top, .001], [.95, top, .001]])} fill="#5E87B5" opacity={.5} />
    {Array.from({ length: 9 }, (_, i) => estira(i * 1.22, H)).map((y) => <path key={y} d={c.poli([[-W, y, .002], [W, y, .002], [W, y + .014, .002], [-W, y + .014, .002]])} fill="#53657A" opacity={.7} />)}{[-.63, .63].map((x) => <path key={x} d={c.poli([[x - .007, 0, .002], [x + .007, 0, .002], [x + .007, top, .002], [x - .007, top, .002]])} fill="#53657A" opacity={.7} />)}
    {Array.from({ length: 5 * 32 }, (_, i) => { const v: V = [-1.5 + (i % 5) * .75, estira(Math.floor(i / 5) * .34 + .2, H), .003]; if (!c.delante(v) || v[1] > top) return null; const q = c.p(v); return q.k * .011 < .7 ? null : <circle key={i} cx={q.x} cy={q.y} r={q.k * .011} fill="#3C4B5D" />; })}
    {!limpio && px.filter((h) => h.y < top - .2 && ![...agarres, ...pies].some((a) => Math.hypot(a[0] - h.x, a[1] - h.y) < .3)).map((h) => <Presa key={h.i} c={c} x={h.x} y={h.y} r={h.r} i={h.i} ky={.75} />)}
    {propias.map((h, i) => <g key={"o" + i} opacity={h.o ?? 1}><Presa c={c} x={h.v[0]} y={h.v[1]} r={h.r} i={h.i} ky={.66} mag /></g>)}
    {pies.map((v, i) => <Presa key={"f" + i} c={c} x={v[0]} y={v[1] - .07} r={.085} i={2} ky={.6} />)}{agarres.map((v, i) => <Presa key={"a" + i} c={c} x={v[0]} y={v[1]} r={i ? .12 : .17} i={2} ky={.62} mag />)}
  </g>;
};
const CH = [2.6, 4, 5.4, 6.8].map((y) => y);
/** Una sola cuerda: aparato → cintas → nudo. */
export const Cuerda: React.FC<{ c: K; H: number; ap: V; nudo: V }> = ({ c, H, ap, nudo }) => {
  const mos: V[] = CH.map((y, i) => [-.08 + (i % 2) * .12, estira(y, H) - .2, .09]), pts: V[] = [ap, ...mos, nudo], den: V[] = [];
  pts.forEach((p, i) => { if (!i) { den.push(p); return; } const a = pts[i - 1], ult = i === pts.length - 1; for (let j = 1; j <= 14; j++) { const t = j / 14, s = Math.sin(t * Math.PI); den.push([a[0] + (p[0] - a[0]) * t, a[1] + (p[1] - a[1]) * t, a[2] + (p[2] - a[2]) * t + s * (ult ? .16 : .03)]); } });
  return <g>{CH.map((y, i) => { const a: V = [mos[i][0], estira(y, H), .03], A = c.p(a); return <g key={i}><Cap c={c} a={sum(a, [0, .02, -.01])} b={sum(a, [0, -.02, -.01])} ra={.032} rb={.032} col="#E3E8EE" som="#8793A2" /><Cap c={c} a={a} b={mos[i]} ra={.02} rb={.02} col="#2F7DE0" som="#1E55A0" /><circle cx={A.x} cy={A.y} r={.012 * A.k} fill={T} /></g>; })}
    {den.slice(1).map((b, i) => { const A = c.p(den[i]), B = c.p(b); return <path key={i} d={`M${A.x} ${A.y} L${B.x} ${B.y}`} stroke="#B8460E" strokeWidth={Math.max(3.4, .034 * (A.k + B.k) / 2)} strokeLinecap="round" />; })}
    {den.slice(1).map((b, i) => { const A = c.p(den[i]), B = c.p(b); return <path key={i} d={`M${A.x} ${A.y} L${B.x} ${B.y}`} stroke="#FF6A1F" strokeWidth={Math.max(2.2, .023 * (A.k + B.k) / 2)} strokeLinecap="round" />; })}
    {mos.map((m, i) => { const q = c.p(m); return <ellipse key={i} cx={q.x} cy={q.y} rx={.026 * q.k} ry={.042 * q.k} fill="none" stroke="#DDE3EA" strokeWidth={Math.max(1.5, .012 * q.k)} />; })}</g>;
};
/** Sombra redonda de quien asegura en el suelo. */
export const SombraSuelo: React.FC<{ c: K; x: number; z: number }> = ({ c, x, z }) => <path d={c.poli(Array.from({ length: 20 }, (_, i) => [x + .1 + Math.cos(i / 3.18) * .42, .03, z + .06 + Math.sin(i / 3.18) * .32] as V))} fill={T} opacity={.4} />;
/** Piernas y pies propios, vistos desde los ojos. */
export const MisPies: React.FC<{ c: K; ojo: V; pies: V[] }> = ({ c, ojo, pies }) => <g>{pies.map((p, i) => { const k = i ? 1 : -1, ro: V = [p[0] + .09 * k, p[1] + .42, .4], cad: V = [.15 * k, ojo[1] - .5, ojo[2] + .75]; return <g key={i}>
  <Cap c={c} a={sum(p, [.03 * k, -.045, .1])} b={sum(p, [0, -.045, -.05])} ra={.062} rb={.05} col={T} /><Cap c={c} a={sum(p, [.03 * k, 0, .1])} b={sum(p, [0, 0, -.04])} ra={.062} rb={.047} col="#D9472F" som="#9E2F1E" />{[.0, .04, .08].map((z) => <Cap key={z} c={c} a={sum(p, [-.03, .055, z])} b={sum(p, [.035, .055, z])} ra={.007} rb={.007} col="#fff" />)}
  <Cap c={c} a={sum(p, [.03 * k, .06, .12])} b={ro} ra={.05} rb={.078} col={ELLA.malla} som={ELLA.mallaS} /><Cap c={c} a={ro} b={cad} ra={.08} rb={.1} col={ELLA.malla} som={ELLA.mallaS} /></g>; })}</g>;
/** Cabo de freno: del aparato a la mano y al montón de cuerda del suelo. */
export const CaboFreno: React.FC<{ c: K; ap: V; mano: V; x: number; z: number; solo?: "aros" | "cabo" }> = ({ c, ap, mano, x, z, solo }) => {
  const m: V[] = [ap, mano, [mano[0] + .06, mano[1] - .4, mano[2] + .02], [x + .55, .05, z + .25]], q = m.map(c.p), d = `M${q[0].x} ${q[0].y} L${q[1].x} ${q[1].y} Q${q[2].x} ${q[2].y} ${q[3].x} ${q[3].y}`, w = q[1].k;
  const aros = Array.from({ length: 5 }, (_, i) => c.poli(Array.from({ length: 22 }, (_, j) => { const a = j / 3.5, R = .15 + .035 * ((i * 7) % 5); return [x + .68 + (i % 3) * .04 + Math.cos(a) * R * 1.2, .03 + i * .015, z + .3 + (i % 2) * .05 + Math.sin(a) * R] as V; })));
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round">{[["#B8460E", .036], ["#FF6A1F", .023]].map(([col, k]) => <g key={col as string} stroke={col as string} strokeWidth={Math.max(2.2, (k as number) * w)}>{solo !== "cabo" && aros.map((a, i) => <path key={i} d={a} />)}{solo !== "aros" && <path d={d} />}</g>)}</g>;
};
export { Cap, Presa, sum, sub, norm };
