// E142 · plafón (spray wall): el mismo lance, primero llega y luego se queda a un palmo. Y la regla: descansa más o a casa.
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import { Espalda, type Gesto } from "../Giro/Espalda";
import { Presa, AZ, NA, RS, VD } from "../Altos/muro";
import { Fondo, Madera, Tabla, Tono } from "./sala";
import { Cam, Capa, Crono, EnCajon, Pildora, Svg, cl, lerp, suave, EL, RO, SUELO, T, VE, type P } from "./comun";
const GR = ["#6F8296", "#53667A", "#3B4C5E"];
const HOLDS = Array.from({ length: 78 }, (_, i) => ({ x: -160 + (i % 9) * 172 + (random(`pa${i}`) - 0.5) * 90, y: -120 + Math.floor(i / 9) * 205 + (random(`pb${i}`) - 0.5) * 80, w: 0.5 + random(`pc${i}`) * 0.4, c: [GR, GR, AZ, VD, RS][Math.floor(random(`pd${i}`) * 5)] }));
/** Pared llena de presas; las del paso, en amarillo. */
export const Muro: React.FC<{ w?: [string, string]; suelo?: [string, string] }> = ({ w = ["#3B5566", "#1F313E"], suelo = ["#C9892F", "#E9B45C"] }) => <g>
  <defs><Madera /><linearGradient id={`pl-w${w[0].slice(1)}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={w[0]} /><stop offset="1" stopColor={w[1]} /></linearGradient></defs>
  <rect x={-900} y={-900} width={3000} height={2600} fill={`url(#pl-w${w[0].slice(1)})`} />{[-340, 270, 880, 1490].map((x) => <path key={x} d={`M${x} -900 V${SUELO}`} stroke="#172631" strokeWidth={7} />)}{[-200, 410, 1020].map((y) => <path key={y} d={`M-900 ${y} H2100`} stroke="#172631" strokeWidth={7} />)}
  <g opacity={0.62}>{HOLDS.filter((h) => Math.hypot(h.x - 690, h.y - 420) > 130 && Math.hypot(h.x - 430, h.y - 800) > 110 && Math.hypot(h.x - 404, h.y - 1206) > 110 && Math.hypot(h.x - 620, h.y - 1196) > 110).map((h, i) => <Presa key={i} x={h.x} y={h.y} c={h.c[0]} s={h.c[1]} o={h.c[2]} w={h.w} />)}</g>
  <Presa x={430} y={812} c={NA[0]} s={NA[1]} /><Presa x={690} y={424} c={NA[0]} s={NA[1]} aro={1} /><Presa x={600} y={1436} c={NA[0]} s={NA[1]} pie /><Presa x={400} y={1436} c={NA[0]} s={NA[1]} pie /><Presa x={404} y={1206} c={NA[0]} s={NA[1]} pie /><Presa x={620} y={1196} c={NA[0]} s={NA[1]} pie />
  <rect x={-900} y={SUELO} width={3000} height={1100} fill={suelo[0]} /><rect x={-900} y={SUELO} width={3000} height={28} fill={suelo[1]} />
</g>;
/** Lance: t 0 = agachado, 1 = arriba. falta = px que le faltan a la mano. cae = px de caída. */
export const Lance: React.FC<{ q?: "el" | "ella"; t: number; falta?: number; cae?: number; g?: Gesto }> = ({ q = "el", t, falta = 0, cae = 0, g = "esfuerzo" }) => {
  const c = { x: lerp(446, 560 - falta * 0.12, t), y: lerp(1208, 850 + falta * 0.75, t) + cae }, m = { x: lerp(474, 690 - falta * 0.2, t), y: lerp(800, 410 + falta, t) + cae };
  const pie = Math.max(0, (t - 0.6) / 0.4);
  return <Tono q={q}><Espalda corto={q === "el"} gesto={g} p={{ cadera: c, incl: lerp(-3, 9, t), manoI: { x: 392 + 30 * t, y: 800 + cae }, manoD: m, codoD: 1, codoI: -1, pieD: { x: 598 + 20 * pie, y: 1420 - 240 * pie + cae }, pieI: { x: 404, y: 1420 - 230 * pie + cae }, puntaD: 6 * pie, puntaI: 6 * pie }} /></Tono>;
};
const sube = (k: number) => (k < 0 ? 0 : k < 9 ? 1 - Math.pow(1 - k / 9, 2.4) : 1);
/** Intento corto desde k = 0: toca aire, se queda un instante y cae. */
const Corto: React.FC<{ k: number; falta?: number }> = ({ k, falta = 104 }) => { const v = Math.max(0, k - 24); return <><Lance t={sube(k)} falta={falta} cae={2.2 * v * v} g={k > 8 ? "miedo" : "esfuerzo"} />{k > 9 && k < 40 && <g stroke={RO} strokeWidth={12} strokeLinecap="round"><path d={`M800 440 V${420 + falta} M772 440 h56 M772 ${420 + falta} h56`} /></g>}</>; };
export const EscPlafon: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), a = pal("llegabas") ?? 62, b = pal("ahora") ?? 80, dos = f >= b - 3;
  const k = dos ? f - (b + 5) : f - (a - 4), resp = 0.09 * (0.5 - 0.5 * Math.cos(f * 0.3));
  return <><Svg><Cam cx={560} cy={dos ? 800 : lerp(930, 800, suave(f, a - 10, a + 4))} z={dos ? 1.2 : interpolate(f, [0, a], [0.86, 1.08], cl)}><Muro />{dos ? <Corto k={k} /> : <Lance t={k < 0 ? resp * (1 - suave(k, -8, -1)) : sube(k)} g={k > 8 ? "alivio" : "esfuerzo"} />}</Cam></Svg>
    {!dos && <Pildora t="ANTES ✓" x={250} y={700} k={f - a - 4} c={VE} s={62} />}{dos && <Pildora t="AHORA" x={250} y={700} k={f - b + 3} c={RO} s={62} />}</>;
};
/** Camina hacia la derecha con la mochila; los pies pisan el suelo. */
const Anda: React.FC<{ x: number; f: number }> = ({ x, f }) => {
  const s = 2.1, w = Math.sin(f * 0.34), y = SUELO - 138 * s + Math.abs(w) * 9;
  return <g><ellipse cx={x} cy={SUELO + 14} rx={150} ry={18} fill="#08131B" opacity={0.4} /><g transform={`translate(${x} ${y})`}><rect x={-140} y={-205} width={120} height={190} rx={40} fill="#2F7F8C" /><rect x={-150} y={-110} width={90} height={84} rx={26} fill="#225F69" /></g>
    <Escalador x={x} y={y} s={s} quien="joe" aspecto={EL} pies="#F1F3F5" mira={1} cara="normal" angulos={{ torso: 5, cabeza: 0, brazoA: [-20 * w, -20 * w + 16], brazoB: [20 * w, 20 * w + 16], piernaA: [24 * w, 24 * w - 14 * Math.max(0, -w)], piernaB: [-24 * w, -24 * w - 14 * Math.max(0, w)] }} />
    <path d={`M${x - 26} ${y - 188} q34 40 4 104`} stroke="#225F69" strokeWidth={17} fill="none" strokeLinecap="round" /></g>;
};
export const EscRegla: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), a = pal("descansa") ?? 40, b = pal("¿Sigue") ?? 66, c = pal("A") ?? 92;
  if (f < a - 3) return <><Svg><Cam cx={560} cy={1080} z={0.92}><Muro /><g><EnCajon x={440} f={f * 1.5} cansa={1} cara="dolor" /></g></Cam></Svg><Pildora t="PEOR QUE ANTES" y={640} k={f - (pal("peor") ?? 12) + 3} c={RO} s={72} /></>;
  if (f < b - 2) { const t = interpolate(f, [a, b - 3], [0, 180], cl); return <><Svg><Cam cx={600} cy={1290} z={1.24}><Muro /><EnCajon x={430} f={f} cara="alivio" /></Cam></Svg><Capa><Crono x={790} y={830} t={`${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`} k={t / 180} c={VE} r={165} /></Capa></>; }
  if (f < c - 2) return <Svg><Cam cx={560} cy={800} z={1.25}><Muro /><Corto k={f - b + 3} falta={140} /></Cam></Svg>;
  const k = f - c + 2;
  return <><Svg><Cam cx={560} cy={1130} z={0.98}><Fondo /><Tabla x={540} /><Anda x={380 + k * 11} f={k} /></Cam><rect width={1080} height={1920} fill={T} opacity={0.35 * suave(k, 6, 24)} /></Svg><Pildora t="A CASA" y={790} k={k + 2} c="#fff" tinta={T} s={96} /></>;
};
