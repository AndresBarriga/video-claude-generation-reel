// E148 · la caída vista de frente: la vía va de lado. Al tensarse, la cuerda busca la línea recta entre las dos chapas y barre el filo DE LADO.
// 250 px = 1 m. A está debajo del techo; B, encima; quien escala iba más a la derecha, así que cae y hace péndulo.
import React from "react";
import { Espalda, type Postura } from "../Giro/Espalda";
import { img } from "../Marcas/mundo";
import { mix, sv, T } from "../Toca/piezas";
import { comba, Cuerda, TU, type V } from "./pico";
export const YL = 1010, A: V = [232, 1190], B: V = [620, 590], INI: V = [880, 486], G = 1.36;
const FA: V = [240, 1240], FB0: V = [622, 660], ESC = 0.68;
export const L0 = Math.hypot(FB0[0] - INI[0], FB0[1] - INI[1]) + 8;
export const TENSA_F = Math.sqrt((FB0[1] + Math.sqrt(L0 * L0 - (INI[0] - FB0[0]) ** 2) - INI[1]) / G);
/** k = fotogramas reales desde que se suelta. t = 0 floja … 1 en línea recta. */
export const caeF = (k: number) => { const c = Math.max(0, k); if (c < TENSA_F) return { q: [INI[0], INI[1] + G * c * c] as V, j: -1, t: 0, L: L0 };
  const j = c - TENSA_F, a0 = Math.asin((INI[0] - FB0[0]) / L0), a = a0 * Math.exp(-j / 60) * Math.cos(j / 15), L = L0 + 46 * Math.exp(-j / 10) * Math.sin(j / 4) + 18 * (1 - Math.exp(-j / 6)); return { q: [FB0[0] + L * Math.sin(a), FB0[1] + L * Math.cos(a)] as V, j, t: sv(j / 9), L }; };
export const XC = [252, FA[0] + ((FA[1] - YL) / (FA[1] - FB0[1])) * (FB0[0] - FA[0])];
const AG: Postura = { cadera: { x: 0, y: 0 }, incl: 0, manoD: { x: 92, y: -372 }, manoI: { x: -112, y: -330 }, pieD: { x: 118, y: 236 }, pieI: { x: -104, y: 262 }, puntaD: 0, puntaI: 0, codoD: 1, codoI: -1, mira: 1 };
const CA: Postura = { ...AG, incl: -10, manoD: { x: 236, y: -300 }, manoI: { x: -226, y: -250 }, pieD: { x: 150, y: 206 }, pieI: { x: -120, y: 246 }, puntaD: 20, puntaI: 24 };
const CO: Postura = { ...AG, incl: 0, manoD: { x: 40, y: -236 }, manoI: { x: -40, y: -262 }, pieD: { x: 92, y: 236 }, pieI: { x: -84, y: 250 }, puntaD: 22, puntaI: 22 };
const pm = (a: Postura, b: Postura, t: number): Postura => { const p = (u: { x: number; y: number }, v: { x: number; y: number }) => ({ x: mix(u.x, v.x, t), y: mix(u.y, v.y, t) }); return { ...b, incl: mix(a.incl, b.incl, t), manoD: p(a.manoD, b.manoD), manoI: p(a.manoI, b.manoI), pieD: p(a.pieD, b.pieD), pieI: p(a.pieI, b.pieI), puntaD: mix(a.puntaD ?? 0, b.puntaD ?? 0, t), puntaI: mix(a.puntaI ?? 0, b.puntaI ?? 0, t) }; };
const BORDE = Array.from({ length: 48 }, (_, i): V => [-700 + i * 50, YL + ((i * 37) % 17) - 8]);
const LINEA = BORDE.map((p) => p.join(" ")).join(" L");
const ROPA = { "--e-top": TU.chaqueta, "--e-topS": TU.chaquetaSombra, "--e-piel": TU.piel, "--e-pielS": TU.pielSombra, "--e-malla": TU.pantalon, "--e-mallaS": "#1D2029", "--e-pelo": TU.pelo, "--e-peloL": "#9A5530", "--e-gato": "#171B26" } as React.CSSProperties;
const Mosq: React.FC<{ p: V; r: number }> = ({ p, r }) => <g transform={`translate(${p[0]} ${p[1]}) rotate(${r})`}><rect x={-11} y={-20} width={22} height={40} rx={11} fill="none" stroke={T} strokeWidth={12} /><rect x={-11} y={-20} width={22} height={40} rx={11} fill="none" stroke="#DDE5EC" strokeWidth={6} /></g>;
const Expres: React.FC<{ a: V; b: V }> = ({ a, b }) => { const r = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI - 90; return <g><g transform={`translate(${a[0]} ${a[1]})`}><rect x={-22} y={-28} width={44} height={48} rx={9} fill="#CBD5DE" stroke={T} strokeWidth={6} /><circle cy={-12} r={8} fill="#8996A3" stroke={T} strokeWidth={4} /></g><path d={`M${a[0]} ${a[1] + 8} L${b[0]} ${b[1] - 8}`} stroke={T} strokeWidth={24} strokeLinecap="round" /><path d={`M${a[0]} ${a[1] + 8} L${b[0]} ${b[1] - 8}`} stroke="#3D7FD0" strokeWidth={14} strokeLinecap="round" /><Mosq p={a} r={r} /><Mosq p={b} r={r} /></g>; };
/** `t` (0–1) puede forzarse para el primer plano del barrido. */
export const Frente: React.FC<{ k: number; t?: number; children?: React.ReactNode; rastro?: number; tiembla?: number }> = ({ k, t, children, rastro = 0, tiembla = 0 }) => {
  const c = caeF(k), tt = t ?? c.t, xc = mix(XC[0], XC[1], tt) + tiembla, da = c.j < 0 ? 0 : (c.q[0] - B[0]) / 900, fb: V = [B[0] + 70 * Math.sin(da), B[1] + 70 * Math.cos(da)], n: V = [c.q[0], c.q[1] - 16];
  const p = c.j < 0 ? pm(AG, CA, sv(k / 4)) : pm(CA, CO, sv(c.j / 14)), suelo = 16 * sv((k - 4) / 9), rot = c.j < 0 ? suelo : mix(suelo, -(c.q[0] - B[0]) / 14, sv(c.j / 10));
  return <g><g><image href={img("roca.jpg")} x={-560} y={-1160} width={1820} height={2174} /><image href={img("roca.jpg")} x={1258} y={-1160} width={1820} height={2174} /></g>
    <clipPath id="fr-b"><path d={`M${LINEA} V3200 H-700 Z`} /></clipPath><defs><linearGradient id="fr-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B1622" stopOpacity={0.86} /><stop offset="0.35" stopColor="#1B1622" stopOpacity={0.55} /><stop offset="1" stopColor="#1B1622" stopOpacity={0.3} /></linearGradient></defs>
    <g clipPath="url(#fr-b)"><image href={img("roca.jpg")} x={-700} y={960} width={1820} height={2174} /><image href={img("roca.jpg")} x={1118} y={960} width={1820} height={2174} /><rect x={-700} y={960} width={3700} height={640} fill="url(#fr-s)" /><rect x={-700} y={1599} width={3700} height={1700} fill="#1B1622" opacity={0.3} /></g>
    {/* el filo: arista clara y dientes */}
    <path d={`M${LINEA} L${[...BORDE].reverse().map(([x, y], i) => `${x} ${y - 13 - ((i * 23) % 9)}`).join(" L")} Z`} fill="#F4E9D6" /><path d={`M${LINEA}`} fill="none" stroke="#2B2430" strokeWidth={6} strokeLinejoin="round" />
    {/* sombra de la cuerda en la pared de abajo */}
    <path d={`M${FA[0] + 20} ${FA[1]} L${xc + 24} ${YL + 34}`} stroke="#0E0B12" strokeWidth={20} opacity={0.4} strokeLinecap="round" />
    {rastro > 0 && Array.from({ length: 5 }, (_, i) => { const x = mix(XC[0], xc, i / 5); return <path key={i} d={`M${FA[0]} ${FA[1]} L${x} ${YL} L${fb[0]} ${fb[1]}`} fill="none" stroke="#FF6A1F" strokeWidth={13} opacity={0.09 * rastro * (1 + i * 0.5)} strokeLinejoin="round" />; })}
    <Cuerda p={[[330, 2900], FA]} /><Cuerda p={[FA, [xc, YL], fb]} /><Expres a={A} b={FA} />
    <Cuerda p={c.j < 0 ? comba(fb, n, c.L + 40) : [fb, n]} /><Expres a={B} b={fb} />
    {c.j < 0 && k > 3 && [-92, -30, 34, 96].map((x, i) => { const h = Math.min(170, (c.q[1] - INI[1]) * 0.8) * [0.7, 1, 0.85, 0.6][i]; return <path key={x} d={`M${c.q[0] + x} ${c.q[1] - 236 - h} v${h}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.8} />; })}<g style={ROPA} transform={`translate(${c.q[0]} ${c.q[1]}) rotate(${rot}) scale(${ESC})`}><Espalda p={p} gesto="miedo" sombra={false} corto /><g transform={`rotate(${p.incl})`} stroke="#F2B630" strokeLinecap="round" fill="none"><path d="M-60 -46 H60" strokeWidth={24} /><path d="M-44 -38 Q-40 4 -62 40 M44 -38 Q40 4 62 40" strokeWidth={11} /></g>
      <g transform={`rotate(${p.incl}) translate(0 -270) rotate(${-p.incl * 0.5})`}><path d="M-74 -8 A74 74 0 0 1 72 -20 L82 -12 Q84 -2 72 -4 L-70 8 Q-76 4 -74 -8 Z" fill={TU.casco!} /><path d="M-74 -8 A74 74 0 0 1 -30 -70 Q-54 -40 -52 6 L-70 8 Q-76 4 -74 -8 Z" fill="#B9B3A3" opacity={0.7} /><path d="M-22 -48 Q-2 -58 18 -52 M-26 -30 Q0 -38 26 -34" stroke="#B9B3A3" strokeWidth={6} strokeLinecap="round" fill="none" /></g></g>{children}</g>; };
