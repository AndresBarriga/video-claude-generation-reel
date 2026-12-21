// E120 «Talón en el desplome» · común. Estructura del reel del talón de @betaclimblab (Andrés 21-dic), con nuestro dibujo:
// vista DE LADO de un desplome fuerte de rocódromo, un solo escalador grande, barra «PESO EN LAS MANOS» SIN cifras (las suyas no tienen fuente).
// Estado del cuerpo con `cuerpo(t)`: t 0 = colgado con los pies fuera · 1 = talón enganchado, cadera pegada · `suelta` 0–1 suelta la mano B.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { REPARTO, type Angulos, conMano, conManoB, crearVia, type Via, Plano, FondoDia, Soga, porChapas } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";
export { EscenaCtx, type P, pop, sale, suave, c01, COL, T, Etiqueta } from "../LaPuerta/comun";

export type Pt = { x: number; y: number };
/** Canto del desplome: ~43° (cada 100 px que baja, 95 px hacia la derecha). Arriba queda más a la izquierda. */
export const W = (y: number) => 700 + (y - 1000) * 0.95;
export const VIA: Via = crearVia({ perfil: W, suelo: 4600, chapas: [1330, 1160, 990, 820], presas: [] }) // suelo muy abajo: las presas «de la vía» de Sala quedan fuera de plano;
/** Presas: manos (A delantera, B trasera), talón (a la altura de la cadera, sobre el canto), pies de antes de escaparse. */
export const MA: Pt = { x: W(745), y: 745 }, MB: Pt = { x: W(790), y: 790 };
export const TAL: Pt = { x: W(850) + 4, y: 850 };
export const PIE_VUELA: Pt = { x: W(960), y: 960 }; // donde estaban los pies antes de escaparse
export const PIE = PIE_VUELA;
/** Cadera: antes de escaparse (pies en la pared) · colgando bajo las manos · con el talón (arriba y pegada al canto). */
export const HPRE: Pt = { x: 545, y: 922 }, H0: Pt = { x: 425, y: 942 }, H1: Pt = { x: 515, y: 915 };
export const ASPECTO = REPARTO.tu;
export const PIES = "#D9472F";

const lp = (a: number, b: number, t: number) => a + (b - a) * t;
export const lpt = (a: Pt, b: Pt, t: number): Pt => ({ x: lp(a.x, b.x, t), y: lp(a.y, b.y, t) });
const deg = (r: number) => (r * 180) / Math.PI;
/** IK de pierna (convención de Escalador: 0 = abajo, 90 = hacia la pared). `dobla` 1 = rodilla hacia arriba/fuera. */
export const ikPierna = (dx: number, dy: number, dobla: 1 | -1): [number, number] => {
  const L1 = 66, L2 = 64, d = Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy));
  const base = Math.atan2(dx, dy), al = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const a1 = base + dobla * al, kx = Math.sin(a1) * L1, ky = Math.cos(a1) * L1;
  return [deg(a1), deg(Math.atan2(dx - kx, dy - ky))];
};

/** Estado del cuerpo. t: 0 colgado · 1 talón. pieA 0–1: el pie delantero va del aire al talón. suelta 0–1. escapa: 0 pies en la pared → 1 colgando (con péndulo). */
export const cuerpo = (t: number, o: { pieA?: number; suelta?: number; escapa?: number } = {}) => {
  const { pieA = t, suelta = 0, escapa = 1 } = o;
  // péndulo al escaparse los pies: sale de HPRE, se pasa de largo hacia fuera y vuelve
  const e = c01v(escapa), osc = e >= 1 ? 0 : -0.22 * Math.sin(e * Math.PI) * (1 - e);
  const hc = escapa >= 1 ? H0 : lpt(HPRE, H0, Math.min(1, e * 1.25) + osc);
  const h = lpt(hc, H1, t);
  const torso = lp(-4, -32, t);
  let a: Angulos = { torso, cabeza: lp(-30, -40, t), brazoA: [160, 178], brazoB: [150, 170], piernaA: [0, 0], piernaB: [0, 0] };
  a = conMano(a, MA.x - h.x, MA.y - h.y, true);
  const mb = suelta > 0 ? lpt(MB, bolsa(h, torso), suelta) : MB; // la mano B baja a la bolsa de magnesio
  a = conManoB(a, mb.x - h.x, mb.y - h.y, suelta < 0.5);
  const cuelgaA = { x: h.x + 26, y: h.y + 126 }, cuelgaB = { x: h.x - 4, y: h.y + 129 };
  const fA = lpt(lpt(PIE_VUELA, cuelgaA, e), TAL, pieA);
  a.piernaA = ikPierna(fA.x - h.x, fA.y - h.y, pieA > 0.5 ? 1 : -1);
  const fB = lpt(PIE_VUELA, lpt(cuelgaB, { x: h.x + 60, y: h.y + 112 }, t), e);
  a.piernaB = ikPierna(fB.x - h.x, fB.y - h.y, -1);
  return { h, a };
};
const c01v = (v: number) => Math.max(0, Math.min(1, v));

/** Quien escala, de lado, mirando a la pared. Con `pg` se dibuja el pie de gato detallado en el pie A (para la lupa). */
export const Tu: React.FC<{ h: Pt; a: Angulos; cara?: "normal" | "esfuerzo" | "miedo" | "contento"; pg?: { gira?: number; lado?: number; goma?: number; dx?: number; dy?: number } }> = ({ h, a, cara = "esfuerzo", pg }) => {
  const f = pieA(h, a);
  return <g>
    <Escalador x={h.x} y={h.y} quien="joe" angulos={a} cara={cara as any} aspecto={ASPECTO} pies={PIES} bolsa="#E8E3D6" mira={1} sinPieA={!!pg} />
    {pg && <PieGato p={{ x: f.p.x + (pg.dx ?? 0), y: f.p.y + (pg.dy ?? 0) }} ang={f.ang} gira={pg.gira} lado={pg.lado} goma={pg.goma} />}
  </g>;
};

/** Presa de roca (canto de caliza con magnesio), saliendo del canto del desplome. */
export const Presa: React.FC<{ p: Pt; r?: number; brillo?: number }> = ({ p, r = 22, brillo = 0 }) => (
  <g transform={`rotate(-44 ${p.x} ${p.y})`}>
    {brillo > 0 && <ellipse cx={p.x - 4} cy={p.y + 6} rx={r + 26} ry={r * 0.7 + 22} fill="#FFE27A" opacity={0.55 * brillo} />}
    <path d={`M${p.x - r} ${p.y - 2} Q${p.x - r * 0.6} ${p.y + r * 0.75} ${p.x + 2} ${p.y + r * 0.7} Q${p.x + r} ${p.y + r * 0.5} ${p.x + r} ${p.y - 2} Z`} fill="#A89272" stroke="#4A3D2E" strokeWidth={3.5} strokeLinejoin="round" />
    <path d={`M${p.x - r * 0.8} ${p.y + 1} Q${p.x} ${p.y + r * 0.35} ${p.x + r * 0.8} ${p.y + 1}`} stroke="#fff" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />
  </g>
);
export const PresasVia: React.FC<{ brilloTal?: number }> = ({ brilloTal = 0 }) => (
  <g>
    {[560, 650, 1060, 1160, 1270].map((y, i) => <Presa key={y} p={{ x: W(y), y }} r={16 + (i % 2) * 5} />)}
    <Presa p={MA} r={24} /><Presa p={MB} r={20} /><Presa p={TAL} r={28} brillo={brilloTal} /><Presa p={PIE} r={16} />
  </g>
);

/** Punto del pie A (talón) y ángulo de la espinilla, en mundo (misma geometría que Escalador). */
export const pieA = (h: Pt, a: Angulos) => {
  const r = (d: number) => (d * Math.PI) / 180, k = { x: h.x + Math.sin(r(a.piernaA[0])) * 66, y: h.y + Math.cos(r(a.piernaA[0])) * 66 };
  return { k, p: { x: k.x + Math.sin(r(a.piernaA[1])) * 64, y: k.y + Math.cos(r(a.piernaA[1])) * 64 }, ang: a.piernaA[1] };
};
/** Bolsa de magnesio (mundo), para llevar la mano. */
export const bolsa = (h: Pt, torso: number) => { const g = (torso * Math.PI) / 180, x = -31, y = -22; return { x: h.x + x * Math.cos(g) - y * Math.sin(g), y: h.y + x * Math.sin(g) + y * Math.cos(g) }; };

/** Pie de gato detallado, dibujado encima del pie del muñeco (se ve en la lupa). Talón en `p`.
 *  `gira` grados extra (+ = punta hacia abajo) · `lado` 0–1 = pie de lado (asoma la goma del canto) · `goma` 0–1 destello de la goma clavada. */
export const PieGato: React.FC<{ p: Pt; ang: number; gira?: number; lado?: number; goma?: number }> = ({ p, ang, gira = 0, lado = 0, goma = 0 }) => {
  const dir = ang + 90 - gira, th = (Math.atan2(Math.cos((dir * Math.PI) / 180), Math.sin((dir * Math.PI) / 180)) * 180) / Math.PI;
  return (
    <g transform={`translate(${p.x} ${p.y}) rotate(${th})`}>
      {goma > 0 && <circle cx={-2} cy={2} r={14 + 6 * goma} fill="#FFE27A" opacity={0.6 * goma} />}
      <path d="M-6 -7 Q-11 2 -4 6 L22 7 Q31 6 30 0 Q28 -5 18 -7 L4 -11 Z" fill={PIES} stroke="#141B26" strokeWidth={1.8} strokeLinejoin="round" />
      <path d="M-7 -4 Q-11 3 -3 6 L5 6 Q-2 2 -2 -6 Z" fill="#1E222B" />
      <path d={`M-3 6 L22 7 Q31 6 30 0`} stroke="#1E222B" strokeWidth={2.4 + 2.6 * lado} fill="none" strokeLinecap="round" />
      <path d="M8 -9 L15 -4 M12 -10 L19 -6" stroke="#141B26" strokeWidth={1.2} opacity={0.6} />
      <path d="M-4 -8 Q2 -13 8 -10" stroke="#F4F1EA" strokeWidth={1.6} fill="none" opacity={0.8} />
    </g>
  );
};

/** Vida en el fondo (pantalla): nubes que se mueven y dos pájaros. */
const Vida: React.FC = () => {
  const f = useCurrentFrame();
  return <g>
    {[[120, 380, 1.1, 0.35], [760, 560, 0.8, 0.25], [420, 820, 1.3, 0.2]].map(([x, y, k, v], i) => { const xx = ((x + f * v) % 1400) - 200; return <g key={i} opacity={0.9}><ellipse cx={xx} cy={y} rx={110 * k} ry={30 * k} fill="#fff" /><ellipse cx={xx + 50 * k} cy={y - 22 * k} rx={60 * k} ry={34 * k} fill="#fff" /></g>; })}
    {[0, 1].map((i) => { const x = 140 + ((f * (1.6 + i * 0.5) + i * 300) % 900), y = 300 + i * 90 + Math.sin(f / 14 + i) * 18, a = Math.sin(f / 3 + i * 2) * 9; return <path key={i} d={`M${x - 16} ${y + a} Q${x - 7} ${y - 6} ${x} ${y} Q${x + 7} ${y - 6} ${x + 16} ${y + a}`} stroke="#3B4A5A" strokeWidth={4} fill="none" strokeLinecap="round" />; })}
  </g>;
};
/** El escenario de todas las escenas: roca de día, nubes y pájaros, cintas en la pared y la cuerda hasta el arnés. */
export const Escenario: React.FC<{ cx: number; cy: number; z: number; sh?: number; h?: Pt; brillo?: number; children?: React.ReactNode }> = ({ cx, cy, z, sh = 0, h, brillo = 0, children }) => (
  <Plano via={VIA} cx={cx} cy={cy} z={z} sh={sh} decorado="roca" cintas fondo={<g><FondoDia cx={cx} cy={cy} z={z} /><Vida /></g>}>
    <PresasVia brilloTal={brillo} />
    {h && <Soga pts={porChapas(VIA, { x: 260, y: 2300 }, 4, h, { comba: 40, floja: 10 })} w={7} />}
    {children}
  </Plano>
);
export { AbsoluteFill };
