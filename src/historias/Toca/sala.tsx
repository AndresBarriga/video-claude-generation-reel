// E144 · rocódromo y salto a dos manos, todo en 2D plano. Mismas presas para los dos: solo cambia cuánto suben.
import React from "react";
import { Espalda, type Gesto, type Postura } from "../Giro/Espalda";
import { Presa, GS, NA } from "../Altos/muro";
import { Tono, T, AM, RO, VE } from "../Cincuenta/sala";
export { T, AM, RO, VE };
export const SUELO = 1640, META = 540, SALE = 1040, PIE = 1500;
/** Altura de la cadera cuando las yemas rozan (él) y cuando sobra brazo (ella). */
export const JUSTO = 1012, SOBRA = 856;
export const Pared: React.FC<{ pico?: boolean }> = ({ pico = true }) => <g>
  <defs><linearGradient id="to-w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#59568F" /><stop offset="1" stopColor="#38365F" /></linearGradient></defs>
  <rect x={-9000} y={-1400} width={11800} height={3100} fill="url(#to-w)" />
  {[-700, -80, 540, 1160, 1780].map((x) => <path key={x} d={`M${x} -1400 V${SUELO}`} stroke="#2E2C52" strokeWidth={7} />)}{[-420, 260, 900].map((y) => <path key={y} d={`M-1600 ${y} H2800`} stroke="#2E2C52" strokeWidth={7} />)}
  {Array.from({ length: 22 * 16 }, (_, i) => <circle key={i} cx={-1400 + (i % 22) * 175} cy={-1050 + Math.floor(i / 22) * 168} r={5.5} fill="#2A284B" />)}
  {pico && <><path d="M430 1160 L650 1160 L540 960 Z" fill="#6D69A8" /><path d="M540 960 L650 1160 L540 1110 Z" fill="#4C4980" /></>}
  <rect x={-1600} y={SUELO} width={4400} height={1200} fill="#1F6E72" /><rect x={-1600} y={SUELO} width={4400} height={32} fill="#3C9A97" /><path d={`M-1600 ${SUELO + 54} H2800`} stroke="#174F54" strokeWidth={5} strokeDasharray="26 14" />
</g>;
/** Las presas del salto: dos de salida, la de arriba y dos de pie. */
export const Paso: React.FC<{ x: number; aro?: number }> = ({ x, aro = 0 }) => <g><Presa x={x} y={META} c={NA[0]} s={NA[1]} o={NA[2]} w={1.55} aro={0} />{aro > 0 && <ellipse cx={x} cy={META} rx={162} ry={76} fill="none" stroke="#fff" strokeWidth={9} />}
  {[-88, 88].map((d) => <Presa key={d} x={x + d} y={SALE} c={GS[0]} s={GS[1]} o={GS[2]} w={0.95} />)}{[-82, 82].map((d) => <Presa key={d} x={x + d} y={PIE + 12} c={GS[0]} s={GS[1]} o={GS[2]} w={0.8} pie />)}</g>;
type M = "pasa" | "baja" | "agachado" | "sube" | "roza" | "flota" | "cuelga" | "cae" | "suelo";
const pose = (x: number, m: M): Postura => {
  const P = (cy: number, hx: number, hy: number, fx: number, fy: number, o: Partial<Postura> = {}): Postura => ({ cadera: { x, y: cy }, incl: 0, manoD: { x: x + hx, y: hy }, manoI: { x: x - hx, y: hy }, pieD: { x: x + fx, y: fy }, pieI: { x: x - fx, y: fy }, codoD: 1, codoI: -1, ...o });
  switch (m) {
    case "agachado": return P(1330, 88, SALE - 8, 86, PIE - 4);
    case "sube": return { ...P(1120, 74, 700, 70, PIE - 30, { puntaD: 30, puntaI: 30 }), incl: 2 };
    case "roza": return P(JUSTO, 50, META + 18, 62, JUSTO + 344, { puntaD: 46, puntaI: 46, incl: -2 });
    // aún subiendo, con las manos a la altura de la presa / cinco centímetros por debajo de su momento cero (≈ 400 px = 1 m)
    case "pasa": return P(JUSTO - 62, 84, META - 8, 56, JUSTO + 296, { puntaD: 46, puntaI: 46 });
    case "baja": return P(JUSTO + 20, 50, META + 38, 62, JUSTO + 364, { puntaD: 46, puntaI: 46, incl: -2 });
    case "flota": return P(SOBRA, 104, META - 74, 74, SOBRA + 330, { puntaD: 46, puntaI: 46 });
    case "cuelga": return P(SOBRA + 66, 78, META - 10, 58, SOBRA + 66 + 340, { puntaD: 50, puntaI: 50 });
    case "cae": return { ...P(1210, 120, 800, 100, 1530, { puntaD: 20, puntaI: 20, dirD: -60, dirI: -120 }), incl: -7 };
    case "suelo": return P(1420, 150, 1370, 104, 1656, { dirD: 60, dirI: 120, codoD: -1, codoI: 1 });
  }
};
export const Quien: React.FC<{ x: number; q: "el" | "ella"; m: M; g?: Gesto; mira?: number }> = ({ x, q, m, g = "esfuerzo", mira }) => <Tono q={q}><Espalda corto={q === "el"} gesto={g} p={{ ...pose(x, m), mira: mira ?? 1 }} /></Tono>;
/** Rayas de la mano que se va. */
export const SeVa: React.FC<{ x: number }> = ({ x }) => <path d={`M${x - 150} ${META + 66} l-44 34 M${x - 96} ${META + 92} l-22 46 M${x + 150} ${META + 66} l44 34 M${x + 96} ${META + 92} l22 46`} stroke={RO} strokeWidth={13} strokeLinecap="round" />;
export const Aire: React.FC<{ x: number; y: number; s?: 1 | -1 }> = ({ x, y, s = 1 }) => <path d={`M${x - 130} ${y} v${120 * s} M${x + 130} ${y} v${120 * s} M${x - 178} ${y + 50 * s} v${74 * s} M${x + 178} ${y + 50 * s} v${74 * s}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.65} />;
/** Recorrido del cuerpo en el salto (la raya = cuando las manos llegan a la presa): sube, se para (0) y cae. alto = px que el 0 queda por encima de la presa; t = por dónde va (−1 a 1, 0 = parado). */
export const Curva: React.FC<{ x: number; alto?: number; t?: number; w?: number; c: string }> = ({ x, alto = 0, t = 0, w = 120, c }) => {
  const top = META - alto, H = SALE - top, y = (u: number) => top + H * u * u, pts = (a: number, b: number) => Array.from({ length: 41 }, (_, i) => { const u = a + ((b - a) * i) / 40; return `${x + u * w} ${y(u)}`; }).join(" L"), k = Math.sqrt(alto / H);
  return <g fill="none" strokeLinecap="round"><path d={`M${pts(-1, 1)}`} stroke={T} strokeWidth={24} opacity={0.55} /><path d={`M${pts(-1, 1)}`} stroke="#fff" strokeWidth={10} strokeDasharray="4 24" />
    {alto > 0 && <path d={`M${pts(-k, 0)}`} stroke={VE} strokeWidth={20} />}
    <path d={`M${x - w - 20} ${META} H${x + w + 20}`} stroke="#FFC83D" strokeWidth={9} />
    <circle cx={x + t * w} cy={y(t)} r={24} fill={c} stroke="#fff" strokeWidth={8} />
    <g transform={`translate(${x} ${top - 74})`}><circle r={44} fill={T} stroke={c} strokeWidth={10} /><text y={20} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={58} fill="#fff">0</text></g></g>;
};
