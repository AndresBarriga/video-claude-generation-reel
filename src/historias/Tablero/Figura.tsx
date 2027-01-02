// E135 v2 · figura con las proporciones y la cara del kit, pero con volumen: miembros que se afinan, sombra propia,
// dedos que agarran, pie de gato que se curva y bolsa que cuelga a plomo. Coordenadas de mundo.
import React, { useId } from "react";
import { useCurrentFrame } from "remotion";
import { Ojos, type Angulos, type Cara } from "../../piezas/Escalador";
import { Tocado, type Aspecto } from "../../piezas/Rasgos";

type V = [number, number];
const R = Math.PI / 180, T = "#141B26";
const ex = (p: V, a: number, l: number): V => [p[0] + Math.sin(a * R) * l, p[1] + Math.cos(a * R) * l];
const mezcla = (a: V, b: V, t: number): V => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** Miembro: anchos en los extremos y barriga (músculo) a la altura `mb` (0–1) hacia los dos lados. */
const tramo = (p: V, q: V, w0: number, wm: number, w1: number, mb = 0.4) => {
  const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, n: V = [-dy / L, dx / L], m = mezcla(p, q, mb), o = (c: V, w: number, s: number) => `${c[0] + n[0] * w * s} ${c[1] + n[1] * w * s}`;
  return `M${o(p, w0, 1)} Q${o(m, wm * 1.18, 1)} ${o(q, w1, 1)} A${w1} ${w1} 0 0 0 ${o(q, w1, -1)} Q${o(m, wm * 1.18, -1)} ${o(p, w0, -1)} A${w0} ${w0} 0 0 0 ${o(p, w0, 1)} Z`;
};
const Miembro: React.FC<{ d: string; c: string; p: V; q: V; w: number }> = ({ d, c, p, q, w }) => {
  const id = "m" + useId().replace(/[^a-zA-Z0-9]/g, ""), l: [number, number, number, number] = [p[0], p[1], q[0], q[1]];
  return <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={c} />
    <g clipPath={`url(#${id})`}><line x1={l[0] - 2} y1={l[1] + w * 0.86} x2={l[2] - 2} y2={l[3] + w * 0.86} stroke="#0B1030" strokeWidth={w * 0.95} opacity={0.2} strokeLinecap="round" /><line x1={l[0] + 1} y1={l[1] - w * 0.62} x2={l[2] + 1} y2={l[3] - w * 0.62} stroke="#fff" strokeWidth={w * 0.3} opacity={0.17} strokeLinecap="round" /></g></g>;
};
/** Mano. `g` = inclinación de la pared; `cierra` 1 = agarrada a la presa, 0 = abierta en el aire (sigue al antebrazo). */
const Mano: React.FC<{ p: V; ang: number; g: number; cierra: number; c: string; s: string }> = ({ p, ang, g, cierra, c, s }) => cierra > 0.5 ? (
  <g transform={`translate(${p[0]} ${p[1]}) rotate(${-g})`}>
    <path d="M-9 9 Q-13 -3 -6 -10 Q2 -14 8 -8 L9 5 Q2 12 -9 9 Z" fill={s} />
    {[3, 2, 1, 0].map((i) => <path key={i} d={`M${-5 + i * 0.6} ${-7 + i * 4.4} Q${3} ${-14 + i * 4.6} ${13 - i * 0.6} ${-7 + i * 4.3}`} stroke={i % 2 ? s : c} strokeWidth={6.4} fill="none" strokeLinecap="round" />)}
    <path d="M-7 5 Q0 13 9 10" stroke={c} strokeWidth={6.4} fill="none" strokeLinecap="round" />
    <path d="M4 -13 l4 2 M9 -8.5 l3.4 1.6" stroke="#fff" strokeWidth={2.2} opacity={0.75} strokeLinecap="round" />
  </g>) : (
  <g transform={`translate(${p[0]} ${p[1]}) rotate(${180 - ang})`}><ellipse rx={8.5} ry={10} fill={c} />{[-27, -9, 9, 27].map((a, i) => <path key={i} d="M0 -5 V-19" transform={`rotate(${a})`} stroke={c} strokeWidth={5.6} strokeLinecap="round" />)}<path d="M5 2 L15 -5" stroke={s} strokeWidth={5.8} strokeLinecap="round" /></g>);
/** Pie de gato: origen en el tobillo, puntera a +x. `curva` 0–1 = los dedos se clavan (garra). */
export const Gato: React.FC<{ p: V; dir: number; curva?: number; c: string; oscuro?: boolean }> = ({ p, dir, curva = 0, c, oscuro }) => {
  const y = 9 * curva, x = 30 - 3 * curva;
  return <g transform={`translate(${p[0]} ${p[1]}) rotate(${90 - dir})`}>
    <path d={`M-12 -9 Q-15 4 -9 10 Q4 ${11 - 6 * curva} 15 ${10 - 2 * curva} Q${x + 3} ${12 + y} ${x + 3} ${4 + y} Q${x} ${-2 + y * 0.8} 17 ${-6 + y * 0.2} Q9 -10 8 -14 L-11 -14 Z`} fill={c} />
    <path d={`M-12 -2 Q-14 5 -9 10 Q4 ${11 - 6 * curva} 15 ${10 - 2 * curva} Q${x + 3} ${12 + y} ${x + 3} ${4 + y} Q${x} ${7 + y} 15 ${5 - curva} Q2 ${6 - 4 * curva} -7 5 Z`} fill="#1B2136" />
    <path d={`M15 ${10 - 2 * curva} Q${x + 3} ${12 + y} ${x + 3} ${4 + y}`} stroke="#4A5578" strokeWidth={1.8} fill="none" strokeLinecap="round" />
    <path d="M-4 -12 L9 -5 M1 -13 L13 -5" stroke="#F4F1EA" strokeWidth={2.6} strokeLinecap="round" />
    <path d="M-11 -14 H8" stroke="#F4F1EA" strokeWidth={3} strokeLinecap="round" opacity={0.85} />
    {oscuro && <path d={`M-12 -9 Q-15 4 -9 10 L${x} ${10 + y} L17 -6 L8 -14 Z`} fill="#0B1030" opacity={0.16} />}
  </g>;
};
export type Pies = { A: number; B: number };
export const Figura: React.FC<{ h: { x: number; y: number }; a: Angulos; asp: Aspecto; cara: Cara; g?: number; puntera?: Pies; curva?: number; manoA?: number; manoB?: number; piel: [string, string]; gatos: string; bolsa?: string; bal?: number; sudor?: number; giro?: number; o?: number; /** arnés de este color (E137) */ arnes?: string; /** melena: grados que se levanta (inercia) */ pelo?: number; /** desfase del parpadeo (fotogramas) */ fase?: number; /** no dibuja la mano de delante (la pone la escena, E141) */ sinManoA?: boolean; /** casco de este color, encima del pelo (E150) */ casco?: string }> = ({ h, a, asp, cara, g = 0, puntera, curva = 0, manoA = 0, manoB = 0, piel, gatos, bolsa, bal = 0, sudor = 0, giro = 0, o = 1, arnes, pelo = 0, fase = 0, sinManoA, casco }) => {
  const f = useCurrentFrame(), id = "f" + useId().replace(/[^a-zA-Z0-9]/g, ""), cara0 = asp.piel!, caraS = asp.pielSombra!;
  const cad: V = [0, 0], cu = ex(cad, 180 - a.torso, 104), ho = ex(cad, 180 - a.torso, 88), cb = ex(cu, 180 - a.torso, 32);
  const brazo = (b: [number, number]) => { const e = ex(ho, b[0], 52); return { e, m: ex(e, b[1], 50) }; }, A = brazo(a.brazoA), B = brazo(a.brazoB);
  const pierna = (b: [number, number]) => { const r = ex(cad, b[0], 66); return { r, p: ex(r, b[1], 64) }; }, pA = pierna(a.piernaA), pB = pierna(a.piernaB);
  // al girar la cadera, la rodilla de atrás cae y se acorta (rota en profundidad)
  const rB: V = giro > 0 ? mezcla(pB.r, [mezcla(cad, pB.p, 0.52)[0] - 8, mezcla(cad, pB.p, 0.52)[1] + 20], giro) : pB.r;
  const pie = (p: V, ang: number, dir: number | undefined, osc: boolean) => <Gato p={p} dir={dir ?? ang + 90} curva={curva} c={gatos} oscuro={osc} />;
  const pan = asp.pantalon!, panS = "#0B1030", parpadea = cara === "normal" && (f + fase) % 74 < 4;
  const br = (k: { e: V; m: V }, c: string) => <><Miembro d={tramo(ho, k.e, 14, 14, 10, 0.45)} c={c} p={ho} q={k.e} w={13} /><Miembro d={tramo(k.e, k.m, 10.5, 12.5, 7, 0.32)} c={c} p={k.e} q={k.m} w={11} /></>;
  return <g opacity={o} transform={`translate(${h.x} ${h.y})`}>
    <g><Miembro d={tramo(cad, rB, 18, 17, 13)} c={pan} p={cad} q={rB} w={17} /><Miembro d={tramo(rB, pB.p, 13.5, 13, 9, 0.3)} c={pan} p={rB} q={pB.p} w={13} />
      <g opacity={0.36}><path d={tramo(cad, rB, 18, 17, 13)} fill={panS} /><path d={tramo(rB, pB.p, 13.5, 13, 9, 0.3)} fill={panS} /></g>{pie(pB.p, a.piernaB[1], puntera?.B, true)}</g>
    {br(B, piel[1])}<Mano p={B.m} ang={a.brazoB[1]} g={g} cierra={manoB} c={caraS} s={caraS} />
    {/* cuello */}
    <path d={tramo(ho, cb, 12, 11, 11)} fill={caraS} />
    {/* bolsa de magnesio: cuelga a plomo */}
    {bolsa && (() => { const q = [Math.cos(a.torso * R) * -23 + Math.sin(a.torso * R) * 20, Math.sin(a.torso * R) * -23 - Math.cos(a.torso * R) * 20]; return <g transform={`translate(${q[0]} ${q[1]}) rotate(${bal})`}><path d="M0 -8 V2" stroke={T} strokeWidth={3} /><path d="M-13 1 H13 L11 25 Q0 33 -11 25 Z" fill={bolsa} /><path d="M2 1 H13 L11 25 Q6 30 2 30 Z" fill="#0B1030" opacity={0.2} /><rect x={-14} y={-3} width={28} height={8} rx={4} fill="#F4F1EA" /></g>; })()}
    <g transform={`rotate(${a.torso})`}>
      <clipPath id={id}><path d="M-20 -104 Q0 -112 19 -103 Q27 -90 25 -66 Q21 -40 23 -10 Q22 12 0 13 Q-22 13 -23 -8 Q-19 -40 -26 -66 Q-29 -92 -20 -104 Z" /></clipPath>
      <g clipPath={`url(#${id})`}><rect x={-40} y={-120} width={80} height={140} fill={asp.chaqueta} />
        <path d="M-40 -120 H-9 Q-19 -70 -10 20 H-40 Z" fill={asp.chaquetaSombra} opacity={0.62} /><path d="M-4 -82 Q8 -72 21 -80 M-9 -44 Q4 -36 20 -46 M-8 -36 Q3 -30 15 -34" stroke={asp.chaquetaSombra} strokeWidth={3.2} fill="none" strokeLinecap="round" opacity={0.85} />
        <rect x={-40} y={-24} width={80} height={50} fill={pan} /><rect x={-40} y={-26} width={80} height={7} fill={T} opacity={0.55} /><path d="M-40 -24 H-9 V30 H-40 Z" fill={panS} opacity={0.22} />
        {arnes && <><rect x={-40} y={-35} width={80} height={13} fill={arnes} /><rect x={-40} y={-26} width={80} height={4} fill="#0B1030" opacity={0.25} /><path d="M-40 -35 H-10 V-22 H-40 Z" fill="#0B1030" opacity={0.2} /></>}</g>
      {arnes && <path d="M21 -30 Q31 -20 20 -4" stroke={arnes} strokeWidth={6} fill="none" strokeLinecap="round" />}
    </g>
    <g><Miembro d={tramo(cad, pA.r, 20, 18, 14)} c={pan} p={cad} q={pA.r} w={18} /><Miembro d={tramo(pA.r, pA.p, 14.5, 14, 9.5, 0.3)} c={pan} p={pA.r} q={pA.p} w={14} />{pie(pA.p, a.piernaA[1], puntera?.A, false)}
      {arnes && (() => { const q = mezcla(cad, pA.r, 0.42), n = -a.piernaA[0]; return <g transform={`translate(${q[0]} ${q[1]}) rotate(${n})`}><rect x={-19} y={-5} width={38} height={10} rx={4} fill={arnes} /><rect x={-19} y={1} width={38} height={4} rx={2} fill="#0B1030" opacity={0.25} /></g>; })()}
      <path d={`M${pA.r[0] - 7} ${pA.r[1] + 3} q6 5 13 1`} stroke={panS} strokeWidth={2.6} opacity={0.4} fill="none" strokeLinecap="round" /></g>
    <circle cx={ho[0]} cy={ho[1]} r={16} fill={piel[0]} />{br(A, piel[0])}{!sinManoA && <Mano p={A.m} ang={a.brazoA[1]} g={g} cierra={manoA} c={cara0} s={caraS} />}
    <g transform={`translate(${cb[0]} ${cb[1]}) rotate(${a.torso * 0.6 + a.cabeza})`}>
      {asp.peinado === "melena" && <g transform={`rotate(${pelo} -14 -10)`}><path d="M-22 -20 Q-46 14 -38 66 Q-34 86 -20 90 Q-8 84 2 60 Q8 30 6 0 Z" fill={asp.pelo} /><path d="M-30 6 Q-34 44 -26 76 M-16 14 Q-18 48 -14 74" stroke="#fff" strokeWidth={3} opacity={0.13} fill="none" strokeLinecap="round" /></g>}
      {asp.peinado === "coleta" && <Tocado a={{ ...asp }} capa="encima" />}
      <circle r={30} fill={cara0} /><path d="M-30 2 A30 30 0 0 0 14 26 Q-14 24 -20 -6 Q-22 -16 -18 -24 A30 30 0 0 0 -30 2 Z" fill={caraS} opacity={0.55} />
      <Tocado a={asp} capa="debajo" />
      <g transform="translate(-8 6)"><Ojos cara={parpadea ? "cerrados" : cara} /></g>
      <Tocado a={asp} capa="encima" />
      {casco && <g><path d="M-15 -6 Q-12 14 2 29 M10 -6 Q9 16 2 29" stroke="#1B2136" strokeWidth={2.8} fill="none" opacity={0.75} /><path d="M-36 -5 Q-40 -42 -2 -44 Q34 -43 37 -9 L47 -4 Q46 0 40 0 L-35 0 Z" fill={casco} /><path d="M-36 -5 Q-40 -42 -2 -44 Q-26 -34 -24 -8 L-22 0 L-35 0 Z" fill="#0B1030" opacity={0.24} /><path d="M-36 -7 L37 -9 L47 -4 Q46 0 40 0 L-35 0 Z" fill="#0B1030" opacity={0.18} /><path d="M2 -39 Q24 -37 29 -19" stroke="#fff" strokeWidth={5} opacity={0.5} fill="none" strokeLinecap="round" />{[[-12, -33, -24], [-3, -28, -8], [12, -27, 14]].map(([x, y, r]) => <rect key={x} x={-3.2} y={-7} width={6.4} height={14} rx={3.2} transform={`translate(${x} ${y}) rotate(${r})`} fill="#1B2136" opacity={0.7} />)}</g>}
      <ellipse cx={-13} cy={3} rx={6.5} ry={8.5} fill={cara0} /><path d="M-15 0 q5 2 2 7" stroke={caraS} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      {sudor > 0 && [0, 1, 2].map((i) => { const u = ((f + i * 9) % 26) / 26; return <path key={i} d="M0 -6 Q5 1 0 4 Q-5 1 0 -6 Z" fill="#BDE9FF" opacity={sudor * Math.sin(u * Math.PI)} transform={`translate(${-22 - u * 20 - i * 5} ${-24 + i * 13 - u * 8}) rotate(-50)`} />; })}
    </g>
  </g>;
};
