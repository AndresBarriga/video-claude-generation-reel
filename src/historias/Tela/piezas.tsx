// E155 · piezas: cinta de tela y maillón en la chapa, cuerda que corre, coche de frente, valle con lago.
import React from "react";
import type { Aspecto } from "../../piezas/Rasgos";
import { proy } from "../Tornillo/escena3d";
import type { Cam } from "../Tornillo/Escena";
import { Lara, NAR, POSES, T, Trazo, type Gesto3, type Pose } from "../Tornillo/comun";
export const ALBA: Aspecto = { chaqueta: "#6C55B8", chaquetaSombra: "#493886", pantalon: "#2F4A4F", casco: null, pelo: "#1B1718", peinado: "coleta", piel: "#DDA27A", pielSombra: "#B57B55", manos: "piel" };
export const OJAL = [-0.265, -0.31, -0.21], L = 2.3; // ojo de la chapa; largo de la cinta puesta (dm)
/** Valle con lago, por la mañana. */
export const Valle: React.FC<{ d?: number }> = ({ d = 0 }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
  <defs><linearGradient id="va" x2="0" y2="1"><stop stopColor="#2E8C9E" /><stop offset=".45" stopColor="#8ED3CF" /><stop offset=".62" stopColor="#F7F0C9" /></linearGradient></defs><rect width={1080} height={1920} fill="url(#va)" />
  <g transform={`translate(0 ${d})`}><path d="M-20 980 L120 800 L210 880 L360 690 L520 900 L640 800 L820 960 L1100 820 V3000 H-20 Z" fill="#7FB3B5" /><path d="M360 690 L412 760 L372 790 L332 762 L304 764 Z M120 800 L150 836 L116 852 L88 842 Z" fill="#FBFDF4" />
    <path d="M-20 1100 Q160 980 340 1080 T720 1060 T1100 1040 V3000 H-20 Z" fill="#4E8F80" /><path d="M-20 1250 Q220 1150 460 1240 T1100 1200 V3000 H-20 Z" fill="#35705F" />
    <path d="M60 1420 Q240 1350 430 1400 T690 1480 Q600 1600 380 1580 T60 1420 Z" fill="#9ADBE0" /><path d="M160 1440 H300 M330 1490 H520 M260 1530 H400" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
    {Array.from({ length: 120 }, (_, i) => { const y = 1610 + ((i * 97) % 900), k = 0.5 + (y - 1610) / 900, x = (i * 271) % 1100; return <path key={i} d={`M${x - 17 * k} ${y} L${x} ${y - 62 * k} L${x + 17 * k} ${y} Z`} fill={i % 3 ? "#245546" : "#2C6351"} />; })}</g></svg>;
const Fibras: React.FC<{ n: number; w: number; y: number }> = ({ n, w, y }) => <>{Array.from({ length: n }, (_, i) => { const x = -w / 2 + (w * (i + 0.5)) / n, s = i % 2 ? 1 : -1; return <path key={i} d={`M${x} ${y} q${s * 0.035} ${0.05 + (i % 3) * 0.025} ${s * (0.02 + (i % 4) * 0.018)} ${0.11 + (i % 3) * 0.04}`} stroke={i % 3 ? "#F4B6CB" : "#5A1733"} strokeWidth={0.014} fill="none" strokeLinecap="round" />; })}</>;
/** Cinta cosida colgada del ojo. Origen = ojo; unidades dm. `calor` 0–1; `roto` 0–1 = cuánto le falta; `cuerda`: [dx ramal de quien baja, dx ramal del asegurador]. */
export const CintaTela: React.FC<{ c: Cam; calor?: number; roto?: number; l?: number; cuerda?: { a: string; b: string } | null }> = ({ c, calor = 0, roto = 0, l = L, cuerda }) => {
  const q = proy(OJAL, c), W = 0.15, r = 0.135, lado = (s: number) => `M${s * 0.035} 0.03 C${s * 0.05} 0.3 ${s * W} 0.35 ${s * W} 0.75 V${l - 0.14}`, arco = `M${-W} ${l - 0.16} C${-W} ${l + 0.06} ${W} ${l + 0.06} ${W} ${l - 0.16}`, g = r * (1 - 0.78 * roto);
  return <g><defs><radialGradient id="cal"><stop stopColor="#FFF3B0" /><stop offset=".3" stopColor="#FFB02E" stopOpacity={0.95} /><stop offset=".62" stopColor="#FF4A1C" stopOpacity={0.6} /><stop offset="1" stopColor="#FF4A1C" stopOpacity={0} /></radialGradient></defs>
    {cuerda && <Ramal d={cuerda.b} w={q.m * 0.1} />}
    <g transform={`translate(${q.x} ${q.y}) scale(${q.m})`} fill="none">
      {[1, -1].map((s) => <g key={s}><path d={lado(s)} stroke={T} strokeWidth={r + 0.045} /><path d={lado(s)} stroke={s > 0 ? "#B92F63" : "#E2467F"} strokeWidth={r} /><path d={lado(s)} stroke="#FFD3E0" strokeWidth={0.022} /></g>)}
      <rect x={-W - r / 2} y={0.95} width={r} height={0.42} fill="#8E1F49" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${-W - r / 2 + 0.01} ${0.99 + i * 0.08} l0.04 0.05 l0.04 -0.05 l0.03 0.05`} stroke="#FFE3EC" strokeWidth={0.016} />)}
      <path d={arco} stroke={T} strokeWidth={g + 0.045} /><path d={arco} stroke="#E2467F" strokeWidth={g} /><path d={arco} stroke="#FFD3E0" strokeWidth={0.022 * (1 - roto)} />
      {calor > 0 && <path d={arco} stroke="#3A1420" strokeWidth={g * 0.9} strokeOpacity={0.6 * calor} strokeDasharray="0.05 0.03" />}
      {roto > 0 && [-W, W].map((x) => <g key={x} transform={`translate(${x} ${l - 0.2})`}><Fibras n={9} w={r} y={0} /></g>)}
      {calor > 0 && <><path d={arco} stroke="#FF5A1F" strokeWidth={g * 0.8} strokeOpacity={calor} /><path d={arco} stroke="#FFE27A" strokeWidth={g * 0.36} strokeOpacity={calor} />{[[-0.1, 0.07], [0.02, 0.13], [0.11, 0.05]].map(([x, h], i) => <path key={i} d={`M${x} ${l - 0.03} v${h * calor}`} stroke="#FF7A2A" strokeWidth={0.035} />)}<circle cy={l - 0.03} r={0.34} fill="url(#cal)" opacity={calor * 0.45} /></>}
    </g>
    {cuerda && <Ramal d={cuerda.a} w={q.m * 0.1} />}</g>; };
/** Cuerda con su trenzado. */
export const Ramal: React.FC<{ d: string; w: number }> = ({ d, w }) => { const W = Math.max(w, 8); return <g fill="none" strokeLinecap="round"><path d={d} stroke={T} strokeWidth={W + Math.max(7, W * 0.2)} /><path d={d} stroke={NAR} strokeWidth={W} />{W > 20 && <><path d={d} stroke="#D9480C" strokeWidth={W * 0.3} transform={`translate(${W * 0.33} 0)`} strokeLinecap="butt" strokeOpacity={0.7} /><path d={d} stroke="#FFB184" strokeWidth={W * 0.16} transform={`translate(${-W * 0.24} 0)`} strokeLinecap="butt" strokeOpacity={0.9} />{[-0.2, 0.06, 0.28].map((o, i) => <path key={o} d={d} stroke="#9E3407" strokeWidth={W * 0.09} strokeDasharray={`${W * 0.16} ${W * 0.3}`} strokeDashoffset={i * W * 0.16} transform={`translate(${W * o} 0)`} strokeLinecap="butt" strokeOpacity={0.55} />)}</>}</g>; };
/** Maillón de acero en el ojo. */
export const Maillon: React.FC<{ c: Cam; cuerda?: { a: string; b: string } }> = ({ c, cuerda }) => { const q = proy(OJAL, c), d = "M0 -0.02 C0.15 -0.02 0.2 0.1 0.2 0.24 V0.56 C0.2 0.72 0.13 0.82 0 0.82 C-0.13 0.82 -0.2 0.72 -0.2 0.56 V0.24 C-0.2 0.1 -0.15 -0.02 0 -0.02 Z";
  return <g>{cuerda && <Ramal d={cuerda.b} w={q.m * 0.1} />}<g transform={`translate(${q.x} ${q.y}) scale(${q.m})`} fill="none" strokeLinejoin="round"><path d={d} stroke={T} strokeWidth={0.125} /><path d={d} stroke="#AEBBCB" strokeWidth={0.085} /><path d={d} stroke="#F3F7FB" strokeWidth={0.022} transform="translate(-0.012 -0.012)" />
    <rect x={0.125} y={0.27} width={0.15} height={0.27} rx={0.02} fill="#8D9DB1" stroke={T} strokeWidth={0.022} /><path d="M0.175 0.28 V0.53 M0.225 0.28 V0.53" stroke={T} strokeWidth={0.012} /><path d="M0.148 0.29 V0.52" stroke="#E9F0F6" strokeWidth={0.02} /></g>{cuerda && <Ramal d={cuerda.a} w={q.m * 0.1} />}</g>; };
/** Los dos ramales desde el punto de apoyo (dm bajo el ojo). */
export const ramales = (c: Cam, y: number, a: (x: number, y: number, m: number) => string, lejos = 1700) => { const q = proy(OJAL, c), Y = q.y + y * q.m, m = q.m; return { a: a(q.x - 0.03 * m, Y, m), b: `M${q.x + 0.05 * m} ${Y} C${q.x + 0.1 * m} ${Y + m} ${q.x + 0.12 * m} ${Y + 2 * m} ${q.x + 0.1 * m} ${Y + Math.max(lejos, 3 * m)}` }; };
export const Humo: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}><defs><filter id="hu" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={7} /></filter></defs><g filter="url(#hu)" fill="#F1F1EE">{[[0, -14, 20, 0.85], [-18, -48, 27, 0.8], [8, -86, 34, 0.7], [-22, -136, 42, 0.55], [14, -196, 50, 0.4], [-16, -264, 58, 0.22]].map(([a, b, r, o], i) => <circle key={i} cx={a} cy={b} r={r} opacity={o} />)}</g></g>;
/** Flechas de «la cuerda corre». */
export const Corre: React.FC<{ x: number; y: number; s: number; sube?: boolean }> = ({ x, y, s, sube }) => <g transform={`translate(${x} ${y}) scale(${s} ${sube ? -s : s})`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M0 -60 V50 M-26 24 L0 52 L26 24" stroke={T} strokeWidth={28} /><path d="M0 -60 V50 M-26 24 L0 52 L26 24" stroke="#fff" strokeWidth={14} /></g>;
/** Coche de frente colgado de cuatro eslingas. Origen = anilla; 1 unidad = 1 cm (1,75 m de ancho). */
export const Auto: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
  <path d="M0 0 L-52 38 M0 0 L52 38" stroke={T} strokeWidth={6.4} /><path d="M0 0 L-52 38 M0 0 L52 38" stroke="#F2C230" strokeWidth={3.8} /><circle r={4.6} fill="none" stroke={T} strokeWidth={5} /><circle r={4.6} fill="none" stroke="#C9D3DE" strokeWidth={2.4} />
  <g stroke={T} strokeWidth={2.6}><rect x={-82} y={142} width={24} height={40} rx={6} fill="#23272F" /><rect x={58} y={142} width={24} height={40} rx={6} fill="#23272F" />
    <path d="M-58 42 Q-54 33 -42 32 H42 Q54 33 58 42 L72 86 Q87 90 88 104 V150 Q88 162 76 163 H-76 Q-88 162 -88 150 V104 Q-87 90 -72 86 Z" fill="#E8483A" />
    <path d="M-50 46 Q-48 40 -40 40 H40 Q48 40 50 46 L62 84 Q0 78 -62 84 Z" fill="#BCE4EE" /><path d="M-95 78 q-2 -11 9 -11 h9 v13 q-12 4 -18 -2 Z M95 78 q2 -11 -9 -11 h-9 v13 q12 4 18 -2 Z" fill="#C93428" />
    <circle cx={-65} cy={113} r={13} fill="#FFF3C4" /><circle cx={65} cy={113} r={13} fill="#FFF3C4" /><rect x={-38} y={106} width={76} height={18} rx={8} fill="#3A2A2E" /><path d="M-86 138 H86 V148 Q86 156 76 156 H-76 Q-86 156 -86 148 Z" fill="#D5DCE4" /><rect x={-23} y={134} width={46} height={13} rx={2} fill="#fff" /></g>
  <path d="M-70 92 Q0 84 70 92" stroke="#FF8A76" strokeWidth={4} fill="none" /><path d="M-26 46 L-38 76 M-12 45 L-22 74" stroke="#fff" strokeWidth={4} opacity={0.75} /><path d="M-30 112 H30 M-30 118 H30" stroke="#8B7075" strokeWidth={2} /><text y={144.4} textAnchor="middle" fontSize={10} fontWeight={800} fill={T}>1300 KG</text></g>;
/** Ella colgada de la cuerda, con los pies en la pared. y = altura de la cadera (dm). */
export const Colgada: React.FC<{ c: Cam; y: number; cara: Gesto3; mira?: [number, number]; x?: number; arriba: [number, number]; cabeza?: number; /** mano en este punto (dm) */ coge?: [number, number]; cogeB?: [number, number]; /** recorrido de la cuerda desde el nudo (px) */ soga?: (n: { x: number; y: number }, m: number) => string; pies?: [number, number] }> = ({ c, y, cara, mira, x = -3.6, arriba, cabeza, coge, cogeB, soga, pies }) => {
  const n0 = [x + 1.09, y + 1.55], K = 4.3 / Math.hypot(-0.3 - n0[0], -2.4 - n0[1]), en = (t: number): [number, number] => [n0[0] + (-0.3 - n0[0]) * K * t * 1.6 - 0.1, n0[1] + (-2.4 - n0[1]) * K * t * 1.6];
  const pose: Pose = { a: { ...POSES.colgada, torso: -20, cabeza: cabeza ?? 8, piernaA: [78, 50], piernaB: [88, 62] }, A: coge ?? en(0.5), altaA: false, B: cogeB ?? en(0.3), pA: [-0.75, pies?.[0] ?? y - 1.9], pB: [-0.7, pies?.[1] ?? y - 4.3], cierraA: 1, cierraB: 1 };
  return <Lara cam={c} x={x} y={y} pose={pose} cara={cara} mira={mira} asp={ALBA} gatos="#F2C230" delante cuerda={soga ?? ((n) => `M${n.x} ${n.y} L${arriba[0]} ${arriba[1]}`)} />; };
export { Trazo };
