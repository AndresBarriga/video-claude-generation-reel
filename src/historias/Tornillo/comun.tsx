// E141 · mar de nubes, la escaladora con arnés (Figura de E135 + arnés) y rótulos de la hoja.
import React from "react";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import type { Aspecto } from "../../piezas/Rasgos";
import type { Angulos, Cara } from "../../piezas/Escalador";
import { conMano, conManoB } from "../../piezas/kit";
import { ikPierna } from "../Presas/comun";
import { Figura } from "../Tablero/Figura";
import { proy } from "./escena3d";
import { rebote } from "../Friend/comun";
import { Escena, type Cam, type O, type Ventana } from "./Escena";
export const T = "#141B26", NAR = "#FF6A1F", AMA = "#FFC83D", ROJO = "#FF5A3C", DM = 17.4; // unidades de Figura por dm (persona de 1,70)
export const LARA: Aspecto = { chaqueta: "#C2456B", chaquetaSombra: "#8E2C4C", pantalon: "#33415C", casco: null, pelo: "#2A1A14", peinado: "coleta", piel: "#C98F66", pielSombra: "#A56F4B", manos: "piel" };
const nube = (x: number, y: number, s: number, i: number) => { const b = [[-150, 0, 70], [-85, -34, 74], [-10, -58, 88], [78, -36, 78], [150, 0, 64]].map(([a, c, r], j) => [a + ((i * 31 + j * 17) % 23) - 11, c, r + ((i * 13 + j * 7) % 19) - 9]); return <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s} ${s * 0.62})`}><g fill="#B9C6DE">{b.map(([a, c, r], j) => <circle key={j} cx={a + 8} cy={c + 26} r={r} />)}</g><g fill="#F3F6FC">{b.map(([a, c, r], j) => <circle key={j} cx={a} cy={c} r={r} />)}<rect x={-190} y={-4} width={380} height={60} rx={30} /></g><g fill="#fff">{b.slice(1, 4).map(([a, c, r], j) => <circle key={j} cx={a - 12} cy={c - 14} r={r * 0.66} />)}</g></g>; };
/** Muy por encima de las nubes. d = desplazamiento vertical (px). */
export const Nubes: React.FC<{ d?: number }> = ({ d = 0 }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs><linearGradient id="cz" x2="0" y2="1"><stop stopColor="#3F86BE" /><stop offset=".62" stopColor="#9CCBE4" /><stop offset="1" stopColor="#FBE6C6" /></linearGradient><linearGradient id="hz" x2="0" y2="1"><stop stopColor="#DCE6F3" /><stop offset=".35" stopColor="#A9BCD8" /><stop offset="1" stopColor="#6F88AE" /></linearGradient></defs>
    <rect y={-400} width={1080} height={1200} fill="url(#cz)" />
    <g transform={`translate(0 ${d})`}>
      <path d="M-20 720 L90 560 L150 610 L250 470 L350 600 L430 560 L560 690 L700 600 L780 640 L900 520 L1000 630 L1100 590 V820 H-20 Z" fill="#8FA9C6" /><path d="M250 470 L292 526 L262 548 L236 528 L206 532 Z M900 520 L938 566 L906 584 L874 560 Z M90 560 L118 586 L88 604 L64 598 Z" fill="#FBFDFF" />
      <rect y={700} width={1080} height={1700} fill="url(#hz)" />
      {[[60, 716, 0.5], [230, 726, 0.55], [420, 716, 0.5], [600, 730, 0.56], [780, 718, 0.5], [960, 728, 0.56]].map(([x, y, s], i) => nube(x, y, s, i))}
      {[[-20, 800, 0.8], [250, 822, 0.86], [530, 806, 0.8], [800, 828, 0.9], [1060, 806, 0.84]].map(([x, y, s], i) => nube(x, y, s, i + 9))}
      {[[110, 960, 1.2], [520, 990, 1.3], [930, 950, 1.2]].map(([x, y, s], i) => nube(x, y, s, i + 20))}
      <path d="M0 1130 Q180 1080 330 1150 T700 1140 T1080 1120 V2400 H0 Z" fill="#4E6E8E" /><path d="M0 1250 Q200 1190 420 1270 T820 1240 T1080 1260 V2400 H0 Z" fill="#3E6474" />
      {Array.from({ length: 170 }, (_, i) => { const y = 1230 + ((i * 137) % 720), k = 0.22 + (y - 1230) / 1500, x = (i * 271) % 1080; return <path key={i} d={`M${x - 12 * k} ${y} L${x} ${y - 40 * k} L${x + 12 * k} ${y} Z`} fill={i % 3 ? "#2F5560" : "#35606A"} />; })}
      <path d="M140 1290 Q330 1340 300 1440 T520 1600 T470 1800 T640 2400" stroke="#9CC4D8" strokeWidth={13} fill="none" />
      {[[20, 1190, 1.7], [620, 1240, 1.5], [1080, 1180, 1.7], [250, 1560, 1.5], [900, 1650, 1.9], [80, 1850, 2]].map(([x, y, s], i) => nube(x, y, s, i + 30))}
    </g>
  </svg>);
export const Trazo: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <><path d={d} stroke={T} strokeWidth={w + 7} fill="none" strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" /></>;
/** Ojos de la cuenta con miedo legible (cejas hacia arriba por dentro) y pupilas que miran a un punto. Tapa los del kit. */
export type Gesto3 = "miedo" | "duda" | "chulo";
const Ojazos: React.FC<{ mx: number; my: number; g: Gesto3; piel?: string; pelo?: string }> = ({ mx, my, g, piel = LARA.piel!, pelo = LARA.pelo! }) => <g><clipPath id="cj"><circle r={29} /></clipPath><g clipPath="url(#cj)"><path d="M-14 -13 Q8 -17 31 -12 V26 H-4 Q-7 8 -6.5 -4.5 L-14 -5 Z" fill={piel} /></g>
  {[0, 19].map((x) => <g key={x} transform={`translate(${x} 0)`}><ellipse cx={-0.5} cy={0} rx={7.6} ry={9} fill="#fff" stroke={T} strokeWidth={1.1} /><circle cx={-0.5 + mx * 3.4} cy={my * 4.4} r={3.7} fill={T} /><circle cx={0.6 + mx * 3.4} cy={my * 4.4 - 1.4} r={1.1} fill="#fff" /></g>)}
  <path d={g === "chulo" ? "M-8 -11 Q-1 -13.5 6 -11.5 M13 -15.5 Q20 -18.5 27 -13.5" : g === "miedo" ? "M-8 -11.5 Q-2 -16 5 -16.5 M13 -16.5 Q21 -16 26 -11.5" : "M-8 -13 Q-1 -15 6 -13 M13 -16.5 Q20 -19 26 -15"} stroke={pelo} strokeWidth={3.6} strokeLinecap="round" fill="none" />
  {g === "miedo" ? <path d="M6 16.5 Q11 12.5 16 16 Q17 21.5 11 22 Q5.5 21.5 6 16.5 Z" fill={T} /> : g === "chulo" ? <path d="M2 14.5 Q12 22 21 12.5" stroke={T} strokeWidth={3.2} strokeLinecap="round" fill="none" /> : <path d="M6 18 Q11 15.5 17 18" stroke={T} strokeWidth={3} strokeLinecap="round" fill="none" />}</g>;
/** Mano que empuja con el índice (origen = muñeca, apunta a +x; la yema queda en x = 27). */
const Indice: React.FC<{ asp: Aspecto }> = ({ asp }) => { const c = asp.piel!, d = asp.pielSombra!; return <g strokeLinecap="round" strokeLinejoin="round"><path d="M-5 -7 Q4 -11 12 -8 L13 8 Q4 12 -5 8 Z" fill={c} /><path d="M9 -5.5 H25" stroke={c} strokeWidth={6.2} /><path d="M12 -3 H24" stroke={d} strokeWidth={1.8} opacity={0.6} /><rect x={22} y={-8} width={5} height={3.4} rx={1.7} fill="#F6D3BA" />
  {[[11.5, 0.6], [10.6, 5], [8.6, 8.8]].map(([x, y], i) => <g key={i}><path d={`M${x - 6} ${y} H${x + 1.5}`} stroke={i % 2 ? d : c} strokeWidth={5.6} /><path d={`M${x + 3.4} ${y - 1.6} v3`} stroke={d} strokeWidth={1.5} /></g>)}<path d="M-1 -5 Q7 -11.5 14 -10" stroke={c} strokeWidth={5.6} fill="none" /><path d="M1 -3.4 Q7 -8 13 -7.4" stroke={d} strokeWidth={1.5} fill="none" /></g>; };
/** Exprés pequeña para los planos generales (la última chapa). k = px por dm; origen en el tornillo. */
export const ExpresMini: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinecap="round" fill="none"><path d="M0.02 0 L-0.25 -0.02 L-0.25 0.3" stroke={T} strokeWidth={0.42} /><path d="M0.02 0 L-0.25 -0.02 L-0.25 0.3" stroke="#A3B3C6" strokeWidth={0.26} /><path d="M-0.25 1 V2.1" stroke={T} strokeWidth={0.34} /><path d="M-0.25 1 V2.1" stroke="#12A594" strokeWidth={0.2} />{[0.72, 2.45].map((c) => <g key={c}><ellipse cx={-0.25} cy={c} rx={0.24} ry={0.44} stroke={T} strokeWidth={0.24} /><ellipse cx={-0.25} cy={c} rx={0.24} ry={0.44} stroke="#E3E8EE" strokeWidth={0.12} /></g>)}</g>;
/** Resalte de roca bajo la puntera: sale de la pared (por la derecha se funde con ella). */
export const Repisa: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => <g transform={`translate(${x} ${y}) scale(${k})`} strokeLinejoin="round" strokeLinecap="round"><path d="M-0.86 0.12 L-0.62 -0.1 L-0.1 -0.02 L0.42 -0.12 L1.2 -0.04 L2 -0.3 L2 1.9 L1.3 1.62 L0.86 1.2 L0.2 0.98 L-0.3 0.56 L-0.74 0.46 Z" fill="#8995A8" /><path d="M-0.86 0.12 L-0.62 -0.1 L-0.1 -0.02 L0.42 -0.12 L1.2 -0.04 L2 -0.3 L1.5 0.16 L0.6 0.2 L-0.1 0.28 Z" fill="#B7C1CE" /><path d="M-0.74 0.46 L-0.1 0.28 L0.2 0.98 L-0.3 0.56 Z M0.6 0.2 L1.5 0.16 L1.3 1.62 L0.86 1.2 Z" fill="#6E7B92" opacity={0.75} /><path d="M2 -0.3 L1.2 -0.04 L0.42 -0.12 L-0.1 -0.02 L-0.62 -0.1 L-0.86 0.12 L-0.74 0.46 L-0.3 0.56 L0.2 0.98 L0.86 1.2 L1.3 1.62" fill="none" stroke={T} strokeWidth={0.09} /></g>;
export type Pose = { a: Angulos; A?: [number, number]; B?: [number, number]; altaA?: boolean; altaB?: boolean; cierraA?: number; cierraB?: number; pA?: [number, number]; pB?: [number, number]; /** la mano A empuja algo con el índice en este punto (dm) */ dedo?: [number, number]; ang?: number };
export const POSES: Record<string, Angulos> = {
  colgada: { torso: -24, cabeza: 30, brazoA: [22, 74], brazoB: [-34, -14], piernaA: [66, 8], piernaB: [84, 30] },
  sube: { torso: 6, cabeza: -34, brazoA: [150, 170], brazoB: [120, 160], piernaA: [92, 22], piernaB: [40, -8] },
};
/** Ella: cadera en (x, y) dm sobre el plano del tornillo. A/B: dónde van las manos (dm). `nudo` = punto del arnés en px. */
export const Lara: React.FC<{ cam: Cam; x: number; y: number; pose: Pose; cara: Gesto3; mira?: [number, number]; asp?: Aspecto; gatos?: string; /** cadera en px y escala (px/dm); entonces las manos van en dm respecto a la cadera */ px?: { x: number; y: number; m: number }; /** la cuerda pasa por delante de las piernas */ delante?: boolean; /** color de su cuerda */ col?: string; cuerda?: (n: { x: number; y: number }, m: number) => string; debajo?: React.ReactNode }> = ({ cam, x, y, pose, cara, mira = [-0.05, -0.1], asp = LARA, gatos = "#2FA7B8", px, delante, col = NAR, cuerda, debajo }) => {
  const q = px ?? proy([x, y, -0.2], cam), s = q.m / DM, en = (p: [number, number]) => { if (px) return [p[0] * DM, -p[1] * DM] as const; const w = proy([p[0], p[1], -0.2], cam); return [(w.x - q.x) / s, (w.y - q.y) / s] as const; };
  const an = ((pose.ang ?? 50) * Math.PI) / 180; if (pose.dedo) pose = { ...pose, A: [pose.dedo[0] - (27 / DM) * Math.cos(an), pose.dedo[1] - (27 / DM) * Math.sin(an)] };
  let a = pose.a; if (pose.A) { const [u, v] = en(pose.A); a = conMano(a, u, v, pose.altaA); } if (pose.B) { const [u, v] = en(pose.B); a = conManoB(a, u, v, pose.altaB); }
  if (pose.pA) { const [u, v] = en(pose.pA); a = { ...a, piernaA: ikPierna(u, v) }; } if (pose.pB) { const [u, v] = en(pose.pB); a = { ...a, piernaB: ikPierna(u, v) }; }
  const g = (a.torso * Math.PI) / 180, R = (u: number, v: number) => ({ x: q.x + s * (u * Math.cos(g) - v * Math.sin(g)), y: q.y + s * (u * Math.sin(g) + v * Math.cos(g)) }), n = R(27, -19), th = (a.piernaA[0] * Math.PI) / 180, m = { u: Math.sin(th) * 17, v: Math.cos(th) * 17 };
  const hx = 136 * Math.sin(g), hy = -136 * Math.cos(g), rot = a.torso * 0.6 + a.cabeza, ob = proy([mira[0], mira[1], 0], cam), dx = ob.x - (q.x + s * hx), dy = ob.y - (q.y + s * hy), dd = Math.hypot(dx, dy) || 1, rr = (-rot * Math.PI) / 180, ux = (dx * Math.cos(rr) - dy * Math.sin(rr)) / dd, uy = (dx * Math.sin(rr) + dy * Math.cos(rr)) / dd;
  return <g>{debajo}{cuerda && !delante && <Trazo d={cuerda(n, q.m)} w={Math.max(q.m * 0.115, 7)} c={col} />}
    <g transform={`translate(${q.x} ${q.y}) scale(${s})`}>{pose.dedo && (() => { const [u, v] = en(pose.A!); return <g transform={`translate(${u} ${v}) rotate(${-(pose.ang ?? 50)})`}><Indice asp={asp} /></g>; })()}<Figura h={{ x: 0, y: 0 }} a={a} asp={asp} cara="serio" piel={[asp.chaqueta!, asp.chaquetaSombra!]} gatos={gatos} bolsa="#F2C230" manoA={pose.cierraA ?? 1} manoB={pose.cierraB ?? 1} puntera={pose.pA ? { A: 84, B: 78 } : undefined} sinManoA={!!pose.dedo} />
      <g transform={`rotate(${a.torso})`}><path d="M-22 -21 Q0 -14 25 -21" stroke={T} strokeWidth={10.5} fill="none" strokeLinecap="round" /><path d="M-22 -21 Q0 -14 25 -21" stroke="#2D9CDB" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
      <path d={`M${m.u - Math.cos(th) * 19} ${m.v + Math.sin(th) * 19} Q${m.u + 5 * Math.sin(th)} ${m.v + 5 * Math.cos(th)} ${m.u + Math.cos(th) * 19} ${m.v - Math.sin(th) * 19}`} stroke={T} strokeWidth={8.5} fill="none" strokeLinecap="round" /><path d={`M${m.u - Math.cos(th) * 19} ${m.v + Math.sin(th) * 19} Q${m.u + 5 * Math.sin(th)} ${m.v + 5 * Math.cos(th)} ${m.u + Math.cos(th) * 19} ${m.v - Math.sin(th) * 19}`} stroke="#2D9CDB" strokeWidth={5.4} fill="none" strokeLinecap="round" />
    </g>
    <g transform={`translate(${q.x + s * hx} ${q.y + s * hy}) scale(${s}) rotate(${rot})`}><Ojazos mx={ux} my={uy} g={cara} piel={asp.piel} pelo={asp.pelo} /></g>
    <circle cx={n.x} cy={n.y} r={q.m * 0.24} fill="none" stroke={T} strokeWidth={q.m * 0.17} /><circle cx={n.x} cy={n.y} r={q.m * 0.24} fill="none" stroke="#2D9CDB" strokeWidth={q.m * 0.1} />
    {cuerda && delante && <><Trazo d={cuerda(n, q.m)} w={q.m * 0.125} c={NAR} /><g transform={`translate(${n.x} ${n.y}) scale(${q.m})`} stroke={T} strokeWidth={0.07}><ellipse cx={0.02} cy={0.16} rx={0.24} ry={0.15} fill={NAR} /><ellipse cx={0.06} cy={0.42} rx={0.21} ry={0.14} fill={NAR} /></g></>}
  </g>;
};
export const Diana: React.FC<{ cam: Cam; p?: number[]; r?: number }> = ({ cam, p = [-0.1, -0.12, 0], r = 0.95 }) => { const q = proy(p, cam), R = q.m * r; return <g fill="none"><circle cx={q.x} cy={q.y} r={R} stroke={T} strokeWidth={20} /><circle cx={q.x} cy={q.y} r={R} stroke={AMA} strokeWidth={10} /></g>; };
/** Cota horizontal de la punta a la cola del tornillo. */
export const Cota: React.FC<{ cam: Cam; a: number[]; b: number[]; dy: number; t: string }> = ({ cam, a, b, dy, t }) => { const p = proy(a, cam), q = proy(b, cam), y = p.y + dy, d = `M${p.x} ${y - 26} V${y + 26} M${q.x} ${y - 26} V${y + 26} M${p.x} ${y} H${q.x}`, cx = (p.x + q.x) / 2, w = t.length * 50 + 60; return <g strokeLinecap="round"><path d={d} stroke={T} strokeWidth={24} fill="none" /><path d={d} stroke={AMA} strokeWidth={12} fill="none" /><rect x={cx - w / 2} y={y + 34} width={w} height={116} rx={26} fill={AMA} stroke={T} strokeWidth={9} /><text x={cx} y={y + 122} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={90} fill={T}>{t}</text></g>; };
/** Arcos de «esto gira» alrededor de un punto. */
export const Gira: React.FC<{ x: number; y: number; r: number; c?: string; w?: number }> = ({ x, y, r, c = ROJO, w = 16 }) => { const arco = (a0: number, a1: number) => { const P = (a: number, q = r) => [x + q * Math.cos((a * Math.PI) / 180), y + q * Math.sin((a * Math.PI) / 180)], [x0, y0] = P(a0), [x1, y1] = P(a1), s = a1 > a0 ? 1 : 0, t = ((a1 + (s ? 90 : -90)) * Math.PI) / 180, h = w * 2.6, f = (o: number) => `L${x1 - h * Math.cos(t + o)} ${y1 - h * Math.sin(t + o)}`; return `M${x0} ${y0} A${r} ${r} 0 0 ${s} ${x1} ${y1} M${x1} ${y1} ${f(0.62)} M${x1} ${y1} ${f(-0.62)}`; }; const d = `${arco(-160, -80)} ${arco(20, 100)}`; return <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={T} strokeWidth={w + 12} /><path d={d} stroke={c} strokeWidth={w} /></g>; };
export const Rotulo: React.FC<{ t: string[]; col?: string; sub: string }> = ({ t, col = AMA, sub }) => <>
  <div style={{ position: "absolute", top: 215, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 112, lineHeight: 1, WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{t.map((x, i) => <div key={i} style={{ color: i === t.length - 1 ? col : "#fff" }}>{x}</div>)}</div>
  <div style={{ position: "absolute", top: 232 + t.length * 112, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 60, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "10px 30px" }}>{sub}</span></div></>;

/* ---- piezas del vídeo ---- */
export const TEO: Aspecto = { chaqueta: "#3F7F86", chaquetaSombra: "#2A5A60", pantalon: "#4A4038", casco: null, pelo: "#3B2415", peinado: "corto", barba: "#3B2415", piel: "#E0AC84", pielSombra: "#BB8460", manos: "piel" };
/** Plano: nubes, roca y lo que vaya encima. */
export const Toma: React.FC<{ o: O; v?: Ventana; d?: number; children?: React.ReactNode }> = ({ o, v, d = 0, children }) => <><Nubes d={d} /><Escena o={o} ventana={v} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg></>;
export const mezclaCam = (a: Cam, b: Cam, t: number): Cam => { const l = (x: number, y: number) => x + (y - x) * t; return { pos: a.pos.map((v, i) => l(v, b.pos[i])), mira: a.mira.map((v, i) => l(v, b.mira[i])), roll: l(a.roll ?? 0, b.roll ?? 0) }; };
export const ventana = (c: Cam, r: number, x = 0.2, y = 0): Ventana => { const p = proy([x, y, 0], c); return { x: p.x, y: p.y, r: r * p.m, fantasma: 0.1 }; };
/** Giro de la chapa: la suben de un toque y cae sola, bamboleándose hasta quedar a plomo (−36°). k = fotogramas desde el toque. */
export const vaiven = (k: number, amp = 55, sube = 11) => k < 0 ? -36 : k < sube ? -36 - amp * Math.sin((k / sube) * Math.PI / 2) : -36 - amp * Math.exp(-(k - sube) / 11) * Math.cos((k - sube) * 0.5);
export const SUB = { x: -2.45, y: -11.4 }, SUBE: Pose = { a: POSES.sube, dedo: [-0.52, -0.34], ang: 48, B: [-0.15, -5.7], altaA: true, altaB: true, pA: [-0.95, -13.8], pB: [-0.9, -16.3] };
/** Ella (o él) en la pared, con repisas bajo los pies; `ultima` = altura (dm) de la última chapa, con la cuerda pasada. */
export const EnPared: React.FC<{ c: Cam; p?: Pose; cara: Gesto3; mira?: [number, number]; ultima?: number; asp?: Aspecto; gatos?: string; x?: number; y?: number }> = ({ c, p = SUBE, cara, mira, ultima, asp, gatos, x = SUB.x, y = SUB.y }) => {
  const u = ultima ? proy([-0.45, ultima - 2.75, 0], c) : null, b = ultima ? proy([-0.05, ultima, 0], c) : null;
  return <Lara cam={c} x={x} y={y} pose={p} cara={cara} mira={mira} asp={asp} gatos={gatos} delante cuerda={(n, m) => u ? `M${n.x} ${n.y} C${n.x + m * 0.7} ${n.y + m * 2.2} ${u.x - m * 1.3} ${u.y - m * 3} ${u.x} ${u.y}` : `M${n.x} ${n.y} C${n.x + m * 0.4} ${n.y + m * 1.6} ${n.x - m * 0.9} ${n.y + m * 3} ${n.x - m * 0.5} ${n.y + m * 12}`}
    debajo={<>{[p.pA, p.pB].map((q, i) => { if (!q) return null; const w = proy([q[0] + 0.85, q[1] - 0.62, 0], c); return <Repisa key={i} x={w.x} y={w.y} k={w.m} />; })}{u && b && <><Trazo d={`M${u.x} ${u.y} C${u.x + 4} ${u.y + 60} ${u.x - 26} ${u.y + 200} ${u.x - 20} 2000`} w={u.m * 0.115} c={NAR} /><ExpresMini x={b.x} y={b.y} k={b.m} /></>}</>} />;
};
/** Círculo de atención en un punto 3D. */
export const Foco: React.FC<{ c: Cam; p: number[]; r: number; k: number; f?: number; col?: string }> = ({ c, p, r, k, f = 0, col = AMA }) => { const q = proy(p, c), R = q.m * r * (1.5 - 0.5 * k) * (1 + 0.04 * Math.sin(f / 4)); return k <= 0 ? null : <g fill="none" opacity={Math.min(1, k * 2)}><circle cx={q.x} cy={q.y} r={R} stroke={T} strokeWidth={20} /><circle cx={q.x} cy={q.y} r={R} stroke={col} strokeWidth={10} /></g>; };
/** Bien / mal: sello redondo. */
export const Sello: React.FC<{ x: number; y: number; k: number; ok?: boolean; s?: number }> = ({ x, y, k, ok, s = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${rebote(k) * s})`} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle r={78} fill={ok ? "#2FA66A" : "#FF4D4F"} stroke={T} strokeWidth={14} /><path d={ok ? "M-34 2 L-10 28 L36 -24" : "M-28 -28 L28 28 M28 -28 L-28 28"} stroke="#fff" strokeWidth={20} /></g>;
