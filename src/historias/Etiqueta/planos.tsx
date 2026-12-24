// E140 · los 15 planos de la hoja. Regla: una sola cuerda por plano, atada al arnés, y siempre pasa por la exprés.
import React from "react";
import { posar, sum, type Cam, type V } from "../Vertigo/mundo";
import type { Sitio } from "./roca";
import { AM, Cartel, chapa, COMPA, curva, Expres3, Gente, type K, Madeja, mosDe, Papelera, RO, Soga3, sube } from "./piezas";
import { Armario, Tension, TresCuerdas } from "./escenas";
export type F = { cam: Cam; sitio?: Sitio; blur?: number; t: string[]; col?: string; tam?: number; sub: string; m: (c: K, cam: Cam) => React.ReactNode };
const ALTO: Sitio = { arista: 1.75, abajo: "bosque", base: -14 }, PIE: Sitio = { abajo: "suelo", base: 0 }, NUDO: V = [0, 0.03, -0.13], Y = 21;
/** Vía: chapas cada 1,75 m; la 0 es la última chapada. */
const via = (y: number) => [0, 1, 2, 3, 4, 5].map((i) => chapa(0.05 + (i % 2 ? -0.14 : 0.12), y - i * 1.75));
const Via: React.FC<{ c: K; y: number; tira?: V }> = ({ c, y, tira }) => { const v = via(y), m = v.map((p, i) => mosDe(p, i ? undefined : tira)); return <g><Soga3 c={c} pts={[...m, [m[5][0], m[5][1] - 6, 0.5] as V]} />{v.map((p, i) => <Expres3 key={i} c={c} v={p} tira={i ? undefined : tira} />)}</g>; };
const vuela = (k: number, cara: V) => posar({ mD: [0.52, 0.72 + 0.1 * k, 0.06], mI: [-0.5, 0.86 - 0.12 * k, 0.1], pD: [0.34, -0.6 + 0.1 * k, 0.24], pI: [-0.32, -0.42 - 0.14 * k, 0.32], cara, codoD: [0.4, -0.8, 0.5], codoI: [-0.6, -0.6, 0.5], rodD: [0.7, 0.4, -0.5], rodI: [-0.8, 0.5, -0.3] });
/** Colgada: la cuerda tira del arnés, manos a la cuerda, piernas a la pared. */
const cuelga = (cara: V) => posar({ mD: [0.1, 0.42, -0.24], mI: [-0.08, 0.6, -0.26], pD: [0.26, -0.42, -0.5], pI: [-0.24, -0.5, -0.46], cara, codoD: [0.8, -0.6, 0.2], codoI: [-0.8, -0.6, 0.2] });
const Cae: React.FC<{ c: K; cam: Cam; y: number; o: V; p: ReturnType<typeof posar>; seno?: V; tira?: V; rot?: number; estela?: number }> = ({ c, cam, y, o, p, seno, tira, rot, estela }) => { const m = mosDe(via(y)[0], tira), n = sum(o, NUDO); return <g><Via c={c} y={y} tira={tira} /><Soga3 c={c} pts={seno ? curva(m, n, seno) : [m, n]} /><Gente cam={cam} o={o} p={p} g="miedo" pared rot={rot} estela={estela} /></g>; };
const FREN: V = [0.02, -0.17, 0.12];
/** A pie de vía, ella de espaldas a la pared: se le ve la cara mientras elige. */
const FRENTE: Cam = { pos: [0, 2.24, 4.05], mira: [0, 2.24, 0], f: 1720 };
const A: F[] = [
  { cam: { pos: [3.3, Y + 0.5, 3.7], mira: [0.14, Y + 0.16, 0.6], f: 1500 }, sitio: ALTO, t: ["TU CUERDA:", "7 CAÍDAS"], sub: "En tu cuerda", m: (c, cam) => <><Cae c={c} cam={cam} y={Y - 0.72} o={[0.62, Y + 0.12, 1.15]} p={vuela(0, [0.7, -0.3, 0.7])} seno={[1.05, Y - 0.95, 0.75]} rot={-34} estela={120} /><Cartel x={262} y={1110} s={0.86} rot={-7} n="7" /></> },
  { cam: { pos: [-2.6, Y - 2.6, 3.6], mira: [0.02, Y - 0.72, 0.35], f: 1750 }, sitio: ALTO, t: ["TU CUERDA:", "7 CAÍDAS"], sub: "pone siete caídas.", m: (c, cam) => <><Cae c={c} cam={cam} y={Y} o={[0.2, Y - 0.98, 0.8]} p={cuelga([-0.5, 0.1, 0.85])} tira={FREN} /><Cartel x={800} y={1130} s={0.82} rot={6} n="6" golpe prev="7" /></> },
  { cam: { pos: [2.2, Y + 2.2, 2.3], mira: [0.3, Y - 0.33, 0.62], f: 1150 }, sitio: ALTO, t: ["TE QUEDAN", "CINCO"], sub: "Seis. Cinco.", m: (c, cam) => <><Cae c={c} cam={cam} y={Y - 0.85} o={[0.66, Y + 0.25, 1.0]} p={vuela(0.8, [0.6, 0.45, 0.65])} seno={[1.1, Y - 1.0, 0.8]} rot={-20} /><Cartel x={265} y={1090} s={0.86} rot={-6} n="5" golpe prev="6" /></> },
  { cam: { pos: [1.5, Y - 3.6, 3.4], mira: [0.2, Y - 0.1, 0.6], f: 1680 }, sitio: ALTO, t: ["TE QUEDAN", "CUATRO"], col: RO, sub: "Te quedan cuatro.", m: (c, cam) => <><Cae c={c} cam={cam} y={Y + 0.4} o={[0.35, Y - 0.35, 1.25]} p={vuela(0.4, [0.35, -0.75, 0.6])} seno={[0.2, Y - 0.9, 0.95]} rot={-24} estela={90} /><Cartel x={270} y={1090} s={0.86} rot={-8} n="4" golpe prev="5" /></> },
  { cam: { pos: [0, 1.75, -1.9], mira: [0, 1.38, 1.6], f: 1500 }, sitio: PIE, t: ["¿Y A CERO,", "A LA BASURA?"], col: RO, tam: 104, sub: "¿Y a cero, a la basura?", m: (c, cam) => <><Gente cam={cam} o={[0, 0.98, 1.35]} p={posar({ mD: [0.12, 0.44, -0.44], mI: [-0.12, 0.44, -0.44], pD: [0.15, -0.88, 0], pI: [-0.15, -0.88, 0], cara: [0, -0.35, -1], codoD: [0.8, -0.8, 0.1], codoI: [-0.8, -0.8, 0.1] })} g="miedo" /><Papelera x={540} y={1500} s={0.98} parte="fondo" /><Madeja x={540} y={955} l={455} ab={118} w={26} /><Manos c={c} /><Papelera x={540} y={1500} s={0.98} parte="frente" /><Cartel x={775} y={1010} s={0.62} rot={9} n="0" col={RO} hilo={{ x: 590, y: 1000 }} /></> },
];
const Manos: React.FC<{ c: K }> = ({ c }) => <g>{[-1, 1].map((s) => { const q = c.p([0.12 * s, 1.42, 0.91]); return <g key={s} transform={`translate(${q.x} ${q.y + 20}) scale(${-s} 1)`}><rect x={-34} y={-30} width={60} height={64} rx={26} fill="#D9A57C" />{[-20, -4, 12, 27].map((y) => <path key={y} d={`M-16 ${y} H34`} stroke="#D9A57C" strokeWidth={17} strokeLinecap="round" />)}{[-12, 4, 19].map((y) => <path key={y} d={`M4 ${y} H36`} stroke="#B6835C" strokeWidth={4} strokeLinecap="round" />)}</g>; })}</g>;
const DUDA = { mD: [0.3, 0.86], mI: [-0.34, 0.6], pD: [0.3, -0.62], pI: [-0.24, -0.78], cara: [0.62, -0.32, 0.7] as V };
const B: F[] = [
  { cam: { pos: [2.1, Y + 1.5, 2.9], mira: [0.12, Y + 0.02, 0.3], f: 1330 }, sitio: ALTO, t: ["TU CUERDA:", "7 CAÍDAS"], sub: "En tu cuerda", m: (c, cam) => { const s = sube(0.12, Y + 0.05, DUDA, { pD: [0.3, -0.72, 0.02] }); return <><Via c={c} y={Y - 1.15} /><Soga3 c={c} pts={curva(mosDe(via(Y - 1.15)[0]), sum(s.o, NUDO), [0.02, Y - 0.8, 0.55])} /><Gente cam={cam} o={s.o} p={s.p} g="miedo" pared /><Cartel x={270} y={1090} s={0.86} rot={-7} n="7" tacha={7} tam={250} /></>; } },
  { cam: { pos: [1.5, Y + 0.6, 2.1], mira: [0.2, Y + 0.2, 0], f: 1500 }, sitio: ALTO, blur: 9, t: ["TU CUERDA:", "7 CAÍDAS"], sub: "pone siete caídas.", m: () => <><Soga3Plana /><Cartel x={540} y={690} s={1.55} rot={-4} n="7" tacha={7} tam={250} hilo={{ x: 700, y: 610 }} /></> },
  { cam: { pos: [0.75, Y + 2.35, 1.6], mira: [0.16, Y - 0.22, 0.42], f: 1080 }, sitio: ALTO, t: ["7 CAÍDAS.", "GASTADAS."], sub: "Ya las has gastado.", m: (c, cam) => { const s = sube(0.12, Y + 0.05, DUDA, { pD: [0.36, -0.8, 0.12], mD: [0.4, 0.8, 0.0] }); return <><Via c={c} y={Y - 1.15} /><Soga3 c={c} pts={curva(mosDe(via(Y - 1.15)[0]), sum(s.o, NUDO), [0.02, Y - 0.8, 0.55])} /><Gente cam={cam} o={s.o} p={{ ...s.p, cara: [0.35, 0.55, 0.7] }} g="miedo" pared /></>; } },
  { cam: { pos: [3.3, Y - 1.9, 3.7], mira: [0.35, Y - 0.38, 0.6], f: 1600 }, sitio: ALTO, t: ["ESTA ES", "LA OCTAVA"], col: RO, sub: "Esta es la octava.", m: (c, cam) => <Cae c={c} cam={cam} y={Y - 1.35} o={[0.5, Y - 0.5, 1.15]} p={vuela(0.3, [0.7, -0.2, 0.7])} seno={[1.05, Y - 1.5, 0.75]} rot={-38} estela={120} /> },
  { cam: { pos: [0.5, Y + 0.2, 1.7], mira: [0.1, Y + 0.1, 0], f: 1300 }, sitio: ALTO, blur: 3, t: ["¿AGUANTA?"], col: RO, tam: 130, sub: "¿Aguanta?", m: () => <Tension /> },
];
const C: F[] = [
  { cam: FRENTE, sitio: PIE, t: ["¿A CUÁL", "TE ATAS?"], sub: "¿A cuál te atas?", m: (c, cam) => <TresCuerdas c={c} cam={cam} /> },
  { cam: { pos: [3.2, Y - 0.6, 3.5], mira: [0.12, Y - 0.12, 0.55], f: 1500 }, sitio: ALTO, t: ["CUERDA 1:", "MUCHAS CAÍDAS"], tam: 100, sub: "Esta lleva muchas caídas.", m: (c, cam) => <><Cae c={c} cam={cam} y={Y - 1.2} o={[0.6, Y - 0.3, 1.1]} p={vuela(0.5, [0.7, 0.1, 0.7])} seno={[1.1, Y - 1.35, 0.75]} rot={-30} estela={110} /><Cartel x={270} y={1090} s={0.86} rot={-7} n="MUCHAS" tam={80} pie="CAÍDAS" cab="CUERDA 1" /></> },
  { cam: { pos: [2.3, Y - 3.9, 4.0], mira: [0.02, Y - 0.42, 0.6], f: 1640 }, sitio: ALTO, t: ["CUERDA 2:", "UNA CAÍDA"], sub: "Esta, una.", m: (c, cam) => { const r = chapa(-0.92, Y + 0.52), o: V = [0.78, Y - 0.95, 1.2], q: V = [-1.0, Y - 0.28, r[2] + 0.34]; return <><Expres3 c={c} v={r} tira={[0, -0.16, 0.05]} col="#5B6470" /><Expres3 c={c} v={sum(r, [0.2, 0.06, 0])} tira={[-0.16, -0.2, 0.05]} col="#5B6470" /><Soga3 c={c} pts={[mosDe(r, [0, -0.16, 0.05]), sum(q, [0, 0.05, -0.12])]} r={0.01} /><Gente cam={cam} o={q} p={posar({ mD: [0.2, 0.2, -0.25], mI: [-0.05, 0.42, -0.24], pD: [0.22, -0.62, -0.32], pI: [-0.2, -0.66, -0.32], cara: [0.8, -0.3, 0.5] })} t={COMPA} g="miedo" pared /><Soga3 c={c} pts={curva(sum(q, [0.14, 0.02, -0.12]), sum(o, NUDO), [-0.1, Y - 2.2, 0.8])} /><Gente cam={cam} o={o} p={vuela(0.2, [0.3, -0.7, 0.65])} g="miedo" pared rot={-26} estela={110} /><Cartel x={262} y={1150} s={0.8} rot={-7} n="1" pie="CAÍDA" cab="CUERDA 2" /></>; } },
  { cam: { pos: [0, 1, 1], mira: [0, 1, 0], f: 1000 }, t: ["CUERDA 3:", "NINGUNA"], sub: "Y esta, ninguna.", m: () => <Armario /> },
  { cam: FRENTE, sitio: PIE, t: ["SOLO UNA", "VALE"], sub: "Solo una vale. ¿Cuál?", m: (c, cam) => <TresCuerdas c={c} cam={cam} mira /> },
];
const Soga3Plana: React.FC = () => <g fill="none" strokeLinecap="round">{[["#141B26", 76], ["#B8460E", 60], ["#FF6A1F", 44]].map(([k, w]) => <path key={k} d="M1140 420 Q820 520 700 610 T300 760 T-60 1010" stroke={k as string} strokeWidth={w as number} />)}<path d="M1140 420 Q820 520 700 610 T300 760 T-60 1010" stroke="#FFC29A" strokeWidth={9} strokeDasharray="26 34" /></g>;
export const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Te quedan cuatro", d: "choque · «¿cómo que me quedan cuatro?»", f: A },
  { n: "B · Esta es la octava", d: "peligro · «¿se va a romper?»", f: B },
  { n: "C · ¿A cuál te atas?", d: "decisión · «yo cogería la nueva, ¿no?»", f: C },
];
void AM;
