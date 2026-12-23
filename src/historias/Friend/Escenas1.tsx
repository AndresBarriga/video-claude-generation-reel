// E130 · gancho, lógica y «por dentro».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Escena, type Cam } from "./Escena";
import { proy } from "./escena3d";
import { AMA, camL, cl, Diana, Flecha, L, mez, Mota, Plano, POS, rebote, sv, T, Titular, tr } from "./comun";
export const LAZO: Cam = { pos: [5, -3, 38], mira: [1.6, -3.1, 0] }; // plano del F0 y del final (bucle)
export const CERCA: Cam = { pos: [1.4, -0.7, 9.6], mira: [0, -0.55, -0.3] }, GAT: Cam = { pos: [1.9, -0.9, 10.4], mira: [0.15, -0.8, 0] };
export const AGARRADA = { x: 2.75, y: -7.6 }, SENTADA = { x: 0.1, y: -8.1 };
export const TIRA = [[0, -4, 1.02], [0, -9, 1.06]];
export const Sv: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg>;
/** Clavo o tornillo que NO hay: icono tachado. */
const Tachado: React.FC<{ x: number; y: number; k: number; t: "clavo" | "tornillo" }> = ({ x, y, k, t }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${rebote(k)})`} strokeLinejoin="round" strokeLinecap="round">
    <circle r={112} fill="#F6ECD6" stroke={T} strokeWidth={12} />
    {t === "clavo" ? <g transform="rotate(35) scale(1.15)" stroke={T} strokeWidth={9}><path d="M-11 -52 H11 V42 L0 74 L-11 42 Z" fill="#AEB6C0" /><rect x={-34} y={-70} width={68} height={20} rx={8} fill="#7F8A97" /></g>
      : <g transform="rotate(35) scale(1.15)" stroke={T} strokeWidth={9}><path d="M-15 -34 H15 V50 L0 74 L-15 50 Z" fill="#AEB6C0" /><path d="M-15 -10 L15 -20 M-15 12 L15 2 M-15 34 L15 24" strokeWidth={7} /><path d="M-36 -34 V-58 L-18 -72 H18 L36 -58 V-34 Z" fill="#7F8A97" /></g>}
    <g transform={`translate(78 84) scale(${rebote(cl(k * 2 - 1))})`} opacity={k > 0.5 ? 1 : 0}><circle r={50} fill="#FF4D4F" stroke={T} strokeWidth={11} /><path d="M-19 -19 L19 19 M19 -19 L-19 19" stroke="#fff" strokeWidth={14} /></g>
  </g>);
export const Gancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y;
  const a = w("clavo,", 45) - 6, b = w("metido", 91), c = w("ya", 132), e = w("Sueltas", 144) - 1;
  if (f < a) { const t = f / a; return <><Plano cam={camL(LAZO, { pos: [4, -2.4, 34.5], mira: [1.35, -2.7, 0] }, sv(t))} {...AGARRADA} x={AGARRADA.x + 0.03 * Math.sin(f * 1.5)} p={POS.agarra} g="miedo" comba={1.5 + 0.12 * Math.sin(f / 5)} fondo={f * 0.2}><Diana cam={camL(LAZO, { pos: [4, -2.4, 34.5], mira: [1.35, -2.7, 0] }, sv(t))} f={f} /></Plano><Titular l={["¿TE COLGARÍAS", "DE ESTO?"]} /></>; }
  if (f < b) { const t = (f - a) / (b - a), k2 = w("tornillo:", 70); return <><Escena o={{ cam: { pos: [L(3.2, 0.2, sv(t)), -0.6, 9.9], mira: [0, -0.35, -0.3] }, friend: {} }} /><Sv><Tachado x={210} y={920} k={tr(f, a + 2, a + 12)} t="clavo" /><Tachado x={850} y={920} k={tr(f, k2 - 1, k2 + 9)} t="tornillo" /></Sv><Titular l={f < k2 - 3 ? ["SIN CLAVO,"] : ["SIN CLAVO,", "SIN TORNILLO"]} k={f < k2 - 3 ? tr(f, a, a + 6) : tr(f, k2 - 3, k2 + 3)} /></>; }
  if (f < e) { const en = sv(tr(f, b, b + 14)), su = sv(tr(f, c - 4, c + 2)), fuera = sv(tr(f, c + 1, c + 9)); return <><Escena o={{ cam: GAT, friend: { cierra: 1 - su, fuera: [0.5 * (1 - en), -0.7 * (1 - en), 2 * (1 - en)], rz: -12 * (1 - en) }, mano: [0.2 * fuera, -3.6 * fuera, 1.2 * fuera] }} /><Titular l={f < c - 3 ? ["METIDO EN", "UNA GRIETA,"] : ["Y YA ESTÁ"]} k={f < c - 3 ? tr(f, b, b + 6) : tr(f, c - 3, c + 3)} /></>; }
  const t = sv(tr(f, e + 8, e + 20)), cam = camL({ pos: [9, -3, 48], mira: [1.4, -5, 0] }, { pos: [11, -1, 54], mira: [1.4, -5.6, 0] }, (f - e) / (d - e));
  return <><Plano cam={cam} {...AGARRADA} x={AGARRADA.x + 0.04 * Math.sin(f * 1.7)} p={mez(POS.agarra, POS.unaMano, t)} g="miedo" comba={1.4} fondo={-40} /><Titular l={["¿SUELTAS", "LAS MANOS?"]} k={tr(f, e, e + 6)} /></>;
};
/** Se suelta y se queda colgada → el friend NO sale (fantasma) → tira y aprieta. */
export const Logica: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, a = 34, ar = w("arrancar.", 58), ti = w("tiras,", 146), ap = w("aprieta.", 170);
  if (f < a) { const t = tr(f, 2, 15) ** 2, r = f > 15 ? Math.exp(-(f - 15) / 6) * Math.sin((f - 15) * 1.1) : 0; return <Plano cam={{ ...LAZO, mira: [1.6, -3.1 + r * 0.15, 0] }} x={L(AGARRADA.x, SENTADA.x, t) + r * 0.25} y={L(AGARRADA.y, SENTADA.y, t) - r * 0.15} p={mez(POS.unaMano, POS.sentada, t)} g="miedo" comba={1.4 * (1 - t)} fondo={-30} />; }
  // «justo lo contrario»: ella bota sobre la cinta y el friend ni se mueve
  const c1 = ar + 17, c2 = ti - 20;
  if (f >= c1 && f < c2) { const t = (f - c1) / (c2 - c1), b = Math.abs(Math.sin((f - c1) / 4.6)), cam = camL({ pos: [9, -2.5, 47], mira: [1.4, -4.6, 0] }, { pos: [7, -2.5, 42], mira: [1.4, -4.1, 0] }, t); return <Plano cam={cam} x={SENTADA.x + 0.12 * Math.sin((f - c1) / 9.2)} y={SENTADA.y + 0.55 * b} p={mez(POS.sentada, POS.cuelgaMini, 0.25 * b)} g={t < 0.25 ? "miedo" : "alivio"} comba={0.55 * b} fondo={-30}><Diana cam={cam} f={f} k={tr(f, c1 + 3, c1 + 12)} /></Plano>; }
  const sh = f > ti && f < ti + 8 ? Math.sin(f * 2.4) * 0.03 * (1 - (f - ti) / 8) : 0, cam = camL(CERCA, { pos: [0.8, -0.6, 8.6], mira: [0 + sh, -0.45, -0.3] }, sv(tr(f, ti - 8, ap + 10)));
  const g = 0.62 * tr(f, ar - 8, ar + 10) ** 1.7, gp = f < c1 ? 1 : 0, k = sv(tr(f, ti, ti + 8)), q = sv(tr(f, ap - 2, ap + 9)), cI = proy([-0.56, -0.14, -0.4], cam), cD = proy([0.56, -0.14, -0.4], cam), lz = proy([0.72, -1.05, 0], cam);
  return (<><Escena o={{ cam, friend: { cinta: TIRA, baja: 0.05 * k, abre: 0.02 * q } }} />
    {f > ar - 8 && gp > 0 && <AbsoluteFill style={{ opacity: 0.62 * gp * tr(f, ar - 8, ar - 2), filter: "sepia(1) saturate(6) hue-rotate(-35deg)" }}><Escena o={{ cam, solo: "friend", friend: { cinta: TIRA, fuera: [0, -5.2 * g, 0.9 * g] } }} /></AbsoluteFill>}
    <Sv>{f > ar + 2 && f < c1 && <g transform={`translate(540 1420) scale(${rebote(tr(f, ar + 2, ar + 9))})`}><circle r={92} fill="#FF4D4F" stroke={T} strokeWidth={14} /><path d="M-36 -36 L36 36 M36 -36 L-36 36" stroke="#fff" strokeWidth={24} strokeLinecap="round" /></g>}
      <Flecha x={lz.x} y={lz.y} a={90} largo={330} k={k} c="#fff" />
      <Flecha x={cI.x + 6} y={cI.y} a={180} largo={270} k={q} /><Flecha x={cD.x - 6} y={cD.y} a={0} largo={270} k={q} />
      <Mota x={cI.x} y={cI.y} d={-1} t={f - ap} /><Mota x={cD.x} y={cD.y} d={1} t={f - ap} /></Sv></>);
};
const DEN: Cam = { pos: [0.5, -0.5, 8.2], mira: [0, -0.35, -0.5] };
/** El peso baja el eje, las levas giran y se abren. Al girar se quita la roca para ver que se abren. */
export const Dentro: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, ro = w("piezas", 9), pe = w("peso", 40), ej = w("eje…", 67), gi = w("girar.", 117), ab = w("abren.", 163);
  const cam = camL(CERCA, DEN, sv(tr(f, 0, 14))), b = sv(tr(f, pe + 6, ej + 14)), g = sv(tr(f, gi - 10, gi + 8)), o = sv(tr(f, ab - 12, ab + 8)), op = 1 - 0.86 * sv(tr(f, ej + 14, ej + 26)), baja = 0.1 * b + 0.16 * g + 0.14 * o, abre = 0.12 * b + 0.4 * g + 0.48 * o;
  const E = proy([0, -baja, -0.35], cam), cI = proy([-0.62 - 0.12 * o, -0.14 - baja, -0.4], cam), cD = proy([0.62 + 0.12 * o, -0.14 - baja, -0.4], cam), pul = f > ro && f < pe ? 0.5 + 0.5 * Math.sin((f - ro) / 2.6) : 0, wI = proy([-0.56, 0, -0.35], cam).x, wD = proy([0.56, 0, -0.35], cam).x;
  const arco = (dir: 1 | -1) => { const R = 255, k = cl(g) * (1 - o), a0 = 205, a1 = 205 - 120 * k, P = (a: number, r = R) => `${E.x + dir * -r * Math.cos((a * Math.PI) / 180)} ${E.y - r * Math.sin(((180 - a) * Math.PI) / 180)}`; void a0; void a1; const pts = Array.from({ length: 16 }, (_, i) => { const th = (62 - (i / 15) * 105 * cl(g)) * Math.PI / 180; return [E.x + dir * R * Math.cos(th), E.y + R * Math.sin(th)]; }), u = pts[15], v = pts[13], an = (Math.atan2(u[1] - v[1], u[0] - v[0]) * 180) / Math.PI; void P; const D = "M" + pts.map((p) => p.join(" ")).join(" L"); return g <= 0.03 || o >= 0.98 ? null : <g opacity={1 - o} fill="none" strokeLinecap="round"><path d={D} stroke={T} strokeWidth={40} /><path d={D} stroke={AMA} strokeWidth={24} /><path d="M-8 -44 L52 0 L-8 44 Z" transform={`translate(${u[0]} ${u[1]}) rotate(${an})`} fill={AMA} stroke={T} strokeWidth={10} strokeLinejoin="round" /></g>; };
  return (<AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, #35507A, #16233A)" }}>
    <Escena o={{ cam, solo: "roca" }} op={op} />
    <AbsoluteFill style={{ filter: pul ? `brightness(${1 + 0.35 * pul})` : undefined }}><Escena o={{ cam, solo: "friend", friend: { cinta: TIRA, baja, abre } }} /></AbsoluteFill>
    <Sv>
      {op < 0.9 && [wI, wD].map((x, i) => <path key={i} d={`M${x} 470 V1920`} stroke="#fff" strokeWidth={7} strokeDasharray="26 22" opacity={(1 - op) * 0.75} />)}
      {f < gi - 8 && <g opacity={1 - tr(f, gi - 16, gi - 8)}><Flecha x={E.x} y={E.y + 36} a={90} largo={330} k={b} c="#fff" w={50} /></g>}
      <circle cx={E.x} cy={E.y} r={30} fill="none" stroke="#fff" strokeWidth={9} opacity={tr(f, pe, pe + 6)} />
      {arco(1)}{arco(-1)}
      <Flecha x={cI.x} y={cI.y} a={180} largo={210} k={o} /><Flecha x={cD.x} y={cD.y} a={0} largo={210} k={o} />
    </Sv></AbsoluteFill>);
};
