// E135 · escenario: roco de tarde (ventanal, otra pared, focos), tablero inclinable con marco y pistón, colchoneta.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import { Figura } from "./Figura";
import { B, ELLA, hundido, P, SUELO, S_MA, S_MB, S_PA, S_PB, lerp, type Pt } from "./comun";

const pts = (l: Pt[]) => l.map((p) => `${p.x},${p.y}`).join(" ");
const PALETA = ["#E76F9A", "#F2C230", "#4FB3D9", "#8BC34A", "#B57BE0"];
/** Presa de resina de perfil: volumen, sombra propia, magnesio y tornillo. `luz` = LED encendido. */
const Presa: React.FC<{ g: number; s: number; c: string; r?: number; luz?: number }> = ({ g, s, c, r = 15, luz = 0 }) => {
  const p = P(g, s);
  return <g transform={`translate(${p.x} ${p.y}) rotate(${-g})`}>
    {luz > 0 && <circle r={r + 20} fill={c} opacity={0.24 * luz} />}
    <path d={`M1 ${-r} C${-r * 0.7} ${-r * 1.05} ${-r * 1.35} ${-r * 0.7} ${-r * 1.3} ${-r * 0.2} C${-r * 1.2} ${r * 0.5} ${-r * 0.5} ${r} 1 ${r} Z`} fill={c} />
    <path d={`M1 ${r} C${-r * 0.5} ${r} ${-r * 1.2} ${r * 0.5} ${-r * 1.3} ${-r * 0.2} C${-r * 0.8} ${r * 0.3} ${-r * 0.4} ${r * 0.4} 1 ${r * 0.4} Z`} fill="#10131F" opacity={0.28} />
    <path d={`M-2 ${-r * 0.8} Q${-r * 0.8} ${-r * 0.95} ${-r * 1.1} ${-r * 0.4}`} stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.75} />
    {[[-0.55, 0.05], [-0.25, 0.45], [-0.8, -0.05], [-0.35, -0.3]].map(([x, y], i) => <circle key={i} cx={x * r} cy={y * r} r={1.1} fill="#10131F" opacity={0.3} />)}
    <path d={`M${-r * 0.95} ${-r * 0.55} Q${-r * 0.5} ${-r * 0.75} -3 ${-r * 0.62}`} stroke="#fff" strokeWidth={5} opacity={0.4} strokeLinecap="round" fill="none" />
  </g>;
};
/** Tablero: contrachapado visto de canto, marco de acero, pistón que lo mueve y presas. */
const PF = 50; // fondo visible de la cara del tablero (perspectiva)
export const Tablero: React.FC<{ g: number; luz?: number; rastro?: number[] }> = ({ g, luz = 1, rastro = [] }) => {
  const f = useCurrentFrame(), Q = (s: number, u: number): Pt => { const p = P(g, s); return { x: p.x - u * PF, y: p.y - u * PF * 0.16 }; };
  const L = 690, a = P(g, -14), b = P(g, L), c = P(g, L, -24), d = P(g, -14, -24), post = { x: 1010, y: 560 }, an = P(g, 520, -58);
  const m = { x: lerp(post.x, an.x, 0.52), y: lerp(post.y, an.y, 0.52) };
  return <g>
    {rastro.map((r, i) => Math.abs(r - g) > 0.6 && <polygon key={i} points={pts([P(r, 60), P(r, L), P(r, L, -24), P(r, 60, -24)])} fill="#FFE1B0" opacity={0.26 - i * 0.07} />)}
    <path d={`M${post.x} ${SUELO} L${post.x} 380`} stroke="#39415A" strokeWidth={30} /><path d={`M${post.x - 8} ${SUELO} L${post.x - 8} 380`} stroke="#566082" strokeWidth={6} />
    <path d={`M${post.x} ${SUELO - 10} L${B.x + 20} ${SUELO - 10}`} stroke="#2D3448" strokeWidth={24} />
    <path d={`M${post.x} ${post.y} L${m.x} ${m.y}`} stroke="#2A3046" strokeWidth={30} strokeLinecap="round" /><path d={`M${m.x} ${m.y} L${an.x} ${an.y}`} stroke="#C5CDDD" strokeWidth={13} strokeLinecap="round" />
    <circle cx={post.x} cy={post.y} r={17} fill="#7B86A6" /><circle cx={an.x} cy={an.y} r={13} fill="#7B86A6" />
    <polygon points={pts([P(g, 20, -52), P(g, L - 20, -52), P(g, L - 20, -68), P(g, 20, -68)])} fill="#566082" />
    {[60, 220, 380, 540, 660].map((s) => { const p = P(g, s, -24), q = P(g, s, -60); return <path key={s} d={`M${p.x} ${p.y} L${q.x} ${q.y}`} stroke="#566082" strokeWidth={13} />; })}
    <polygon points={pts([Q(-14, 0), Q(L, 0), Q(L, 1), Q(-14, 1)])} fill="url(#tb-cara)" />
    <polygon points={pts([Q(L - 9, 0), Q(L, 0), Q(L, 1), Q(L - 9, 1)])} fill="#4A547D" />
    {Array.from({ length: 13 }, (_, i) => 40 + i * 51).map((s, i) => <g key={s}>{[0.3, 0.72].map((u, j) => { const q = Q(s + j * 12, u), on = (i * 3 + j * 5) % 7 === 0, k = 0.5 + 0.5 * Math.sin(f / 11 + i); return <g key={j} transform={`translate(${q.x} ${q.y}) rotate(${-g})`}>{(i + j) % 2 ? <ellipse rx={6.5 - j} ry={9 - j} fill={PALETA[(i * 2 + j) % 5]} /> : <circle r={2.2} fill="#0B1024" />}{on && <circle cy={12} r={3} fill="#8FB8FF" opacity={0.35 + 0.5 * k} />}</g>; })}</g>)}
    <polygon points={pts([a, b, c, d])} fill="url(#tb-madera)" />
    <polygon points={pts([P(g, -14), P(g, L), P(g, L, -7), P(g, -14, -7)])} fill="#262B3D" />
    <polygon points={pts([P(g, -14, -14), P(g, L, -14), P(g, L, -16), P(g, -14, -16)])} fill="#8F6538" />
    {[70, 118, 166, 310, 360, 410, 530, 580, 630, 668].map((s, i) => <Presa key={s} g={g} s={s} c={PALETA[i % 5]} r={11 + (i % 3) * 2} />)}
    {[S_MA, S_MB, S_PA, S_PB].map((s, i) => <Presa key={s} g={g} s={s} c="#58E08A" r={i < 2 ? 17 : 14} luz={luz} />)}
    <circle cx={B.x + 10} cy={B.y + 6} r={18} fill="#7B86A6" /><circle cx={B.x + 10} cy={B.y + 6} r={7} fill="#2A3046" />
  </g>;
};
/** Fondo del roco. `px` = desplazamiento de paralaje. */
const Fondo: React.FC<{ px: number }> = ({ px }) => {
  const f = useCurrentFrame();
  return <g transform={`translate(${px} 0)`}>
    <rect x={-1400} y={-900} width={4000} height={SUELO + 990} fill="#3C4A78" />
    <rect x={-1400} y={-900} width={4000} height={900} fill="#33406B" />
    {/* ventanal con atardecer */}
    <g>{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-560 + i * 205} y={170} width={192} height={420} fill="url(#tb-cielo)" />
      <path d={`M${-560 + i * 205} ${520 - i * 18} l60 -${54 + i * 10} l52 40 l80 -${46 - i * 8} V590 H${-560 + i * 205} Z`} fill="#7A4E7E" opacity={0.75} /></g>)}
      <circle cx={-250} cy={420} r={46} fill="#FFE9B0" /></g>
    {/* otra pared de bloque, con volumen, y un par de personas a lo lejos */}
    <path d={`M330 ${SUELO} L330 520 L420 250 L1500 200 L1500 ${SUELO} Z`} fill="#5D6CA3" /><path d={`M330 520 L420 250 L640 240 L600 560 L560 ${SUELO} L330 ${SUELO} Z`} fill="#7181BA" />
    {[[400, 640], [470, 520], [380, 790], [520, 760], [560, 400], [450, 880], [470, 340]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={17} ry={12} fill={PALETA[i % 5]} opacity={0.85} />)}
    <g opacity={0.85} transform={`translate(-330 ${SUELO - 92}) scale(.52)`}><Escalador x={0} y={0} quien="simon" angulos={{ brazoA: [20, 60 + 10 * Math.sin(f / 9)] }} aspecto={{ chaqueta: "#566496", chaquetaSombra: "#465382", pantalon: "#34406B", casco: null, arnes: false, pelo: "#2C3354", piel: "#8E8FB5", pielSombra: "#7A7BA2", manos: "piel" }} /></g>
    <g opacity={0.85} transform={`translate(-250 ${SUELO - 92}) scale(-.5 .5)`}><Escalador x={0} y={0} quien="simon" angulos={{ cabeza: 6 * Math.sin(f / 13) }} aspecto={{ chaqueta: "#6E5C92", chaquetaSombra: "#5C4C7C", pantalon: "#34406B", casco: null, arnes: false, pelo: "#2C3354", peinado: "coleta", piel: "#8E8FB5", pielSombra: "#7A7BA2", manos: "piel" }} /></g>
    <path d={`M760 235 L740 ${SUELO} M1000 225 L1000 ${SUELO} M600 560 L1500 520 M585 800 L1500 780`} stroke="#4D5B90" strokeWidth={5} opacity={0.7} />
    <path d="M330 690 L590 660 M390 340 L625 330" stroke="#6272AC" strokeWidth={5} opacity={0.8} />
    {/* focos */}
    {[-420, 60, 540].map((x) => <g key={x}><path d={`M${x} -900 L${x} 40`} stroke="#222B4A" strokeWidth={7} /><path d={`M${x - 46} 74 L${x - 22} 34 H${x + 22} L${x + 46} 74 Z`} fill="#222B4A" /><ellipse cx={x} cy={76} rx={44} ry={9} fill="#FFF1C4" /><path d={`M${x - 42} 78 L${x - 240} ${SUELO} H${x + 240} L${x + 42} 78 Z`} fill="#FFE9B0" opacity={0.07} /></g>)}
    {Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 197 + f * (0.25 + (i % 5) * 0.07)) % 1500 - 350} cy={SUELO - ((i * 131 + f * (0.3 + (i % 4) * 0.1)) % 900)} r={1.6 + (i % 3) * 0.9} fill="#FFF1D0" opacity={0.22 + 0.16 * Math.sin(f / 14 + i)} />)}
  </g>;
};
/** Colega con el mando, al fondo a la izquierda (es quien inclina el tablero). `pulsa` 0–1. */
export const Colega: React.FC<{ x?: number; pulsa?: number; alegre?: number }> = ({ x = 150, pulsa = 0, alegre = 0 }) => (
  <g><ellipse cx={x} cy={SUELO + 2} rx={70} ry={10} fill="#0E1430" opacity={0.3} />
    <Figura h={{ x, y: SUELO - 138 }} a={{ torso: 2, cabeza: -14, brazoA: alegre > 0.5 ? [150, 172] : [62 + 10 * pulsa, 100 + 6 * pulsa], brazoB: alegre > 0.5 ? [-150, -172] : [40, 92], piernaA: [7, 0], piernaB: [-7, 0] }} asp={ELLA} cara={alegre > 0.5 ? "risa" : "normal"} puntera={{ A: 90, B: 90 }} piel={[ELLA.piel!, ELLA.pielSombra!]} gatos="#E9B44C" />
    {alegre <= 0.5 && <g transform={`translate(${x + 92 + pulsa * 5} ${SUELO - 138 - 82 - pulsa * 6}) rotate(-14)`}><rect x={-9} y={-24} width={20} height={42} rx={6} fill="#1B2136" /><circle cx={1} cy={-13} r={5 + 3 * pulsa} fill={pulsa > 0.4 ? "#58E08A" : "#F2B632"} /></g>}
  </g>
);
/** Plano: cámara (cx, cy, z) en px de mundo sobre 1080×1920. */
export const Plano: React.FC<{ cx: number; cy: number; z: number; sh?: number; g: number; luz?: number; rastro?: number[]; golpe?: { x: number; k: number }; detras?: React.ReactNode; children?: React.ReactNode }> = ({ cx, cy, z, sh = 0, g, luz, rastro, golpe, detras, children }) => { const hu = golpe ? hundido(golpe.k) : 0, gx = golpe?.x ?? 0; return (
  <AbsoluteFill><svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <defs><linearGradient id="tb-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7C6BB5" /><stop offset=".55" stopColor="#F08A6A" /><stop offset="1" stopColor="#FFC97A" /></linearGradient>
      <linearGradient id="tb-cara" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#2A3152" /><stop offset="1" stopColor="#3D4672" /></linearGradient><linearGradient id="tb-madera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D2A268" /><stop offset="1" stopColor="#A87842" /></linearGradient>
      <linearGradient id="tb-colch" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2F67B8" /><stop offset="1" stopColor="#16305F" /></linearGradient></defs>
    <g transform={`translate(${540 + sh} ${960 + sh * 0.6}) scale(${z}) translate(${-cx} ${-cy})`}>
      <Fondo px={(cx - 480) * 0.35} />
      {[0, 1].map((i) => { const y = SUELO + i * 4, d = `M-1400 ${y} H${gx - 250} C${gx - 140} ${y} ${gx - 130} ${y + hu} ${gx - 10} ${y + hu} C${gx + 110} ${y + hu} ${gx + 120} ${y} ${gx + 230} ${y} H2600`; return i ? <path key={i} d={d} stroke="#7DB0F2" strokeWidth={8} fill="none" /> : <path key={i} d={`${d} V${SUELO + 900} H-1400 Z`} fill="url(#tb-colch)" />; })}
      <path d={`M-1400 ${SUELO + 62} H2600`} stroke="#F2C230" strokeWidth={9} opacity={0.55} />
      {[-700, -260, 180, 620, 1060].map((x) => <path key={x} d={`M${x} ${SUELO + 9} l-60 800`} stroke="#132A54" strokeWidth={5} opacity={0.6} />)}
      {detras}
      <Tablero g={g} luz={luz} rastro={rastro} />
      {children}
    </g>
  </svg><AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 62% at 50% 46%, rgba(10,14,40,0) 55%, rgba(10,14,40,.42) 100%)" }} /></AbsoluteFill>
); };
/** Sombra de quien escala en la colchoneta. */
export const Sombra: React.FC<{ x: number; y: number }> = ({ x, y }) => { const k = Math.max(0, Math.min(1, (SUELO - y) / 400)); return <ellipse cx={x} cy={SUELO + 6} rx={120 - 40 * k} ry={12} fill="#0A1230" opacity={0.42 - 0.22 * k} />; };
/** Nube de magnesio (caída o agarre). */
export const Nube: React.FC<{ p: Pt; k: number; n?: number; r?: number }> = ({ p, k, n = 8, r = 1 }) => k < 0 || k > 24 ? null : <g opacity={(1 - k / 24) * 0.85}>{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2; return <circle key={i} cx={p.x + Math.cos(a) * (14 + k * 4.4) * r * 1.5} cy={p.y - Math.abs(Math.sin(a)) * k * 2.4 * r} r={(9 + k * 0.75) * r} fill="#F4F1EA" />; })}</g>;
