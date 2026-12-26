// E131 · los personajes de siempre (Giro/Espalda) con esqueleto en 3D: la cámara los rodea y el cuerpo gira contra la pared.
// Mundo: x a lo largo de la pared, y hacia abajo, n hacia fuera de la pared. az 0 = de espaldas; 90 = de perfil (pared a la derecha).
import React from "react";
import { REPARTO } from "../../piezas/kit";
import { A, Miembro, Gato, PIERNA, BRAZO, type Gesto } from "../Giro/Espalda";
import { L, R, O, mas, ik3, base, camara, TALLA, P1, P2, type V3, type Pose } from "./esqueleto";
import { Cabeza3, MelenaAtras } from "./Cabeza3";
import { ManoDorso, ManoLado } from "./Manos3";
export const EL = { "--e-top": REPARTO.el.chaqueta, "--e-topS": REPARTO.el.chaquetaSombra, "--e-piel": REPARTO.el.piel, "--e-pielS": REPARTO.el.pielSombra, "--e-malla": "#4A3B34", "--e-mallaS": "#33271F", "--e-pelo": REPARTO.el.pelo, "--e-peloL": "#5A4232" } as React.CSSProperties;
const v = (n: string, d: string) => `var(--e-${n}, ${d})`, PIEL = v("piel", A.piel!), PIELS = v("pielS", A.pielSombra!), TOP = v("top", A.chaqueta!), TOPS = v("topS", A.chaquetaSombra!), MALLA = v("malla", A.pantalon!), MALLAS = v("mallaS", "#1F2937");
/** Pie de gato visto por el talón. */
const Talon: React.FC = () => <g><path d="M-25 -50 Q-31 -20 -28 0 Q0 9 28 0 Q31 -20 25 -50 Z" fill="#D9472F" /><path d="M25 -50 Q31 -20 28 0 L8 5 Q16 -20 8 -50 Z" fill="#B23722" /><path d="M-29 -8 Q0 2 29 -8 L28 5 Q0 14 -28 5 Z" fill="#141B26" /><path d="M0 -50 V-6" stroke="#8F2A19" strokeWidth={4} /><rect x={-7} y={-56} width={14} height={18} rx={6} fill="#141B26" /></g>;
export const Cuerpo3: React.FC<{ q: "el" | "ella"; p: Pose; g?: Gesto; az?: number; x0?: number; sombra?: boolean; cae?: number; ropa?: string[]; /** colores propios (--e-top, --e-malla…) */ estilo?: React.CSSProperties; sinGorro?: boolean }> = ({ q, p, g = "normal", az = 0, x0 = 540, sombra = true, cae = 0, ropa, estilo, sinGorro }) => {
  const k = TALLA[q], C = camara(az, x0 / k), P = (a: V3) => ({ x: C.x(a), y: a.y }), { e, H, S, D, F, hD, hI, cD, cI, aD, aI } = base(p, k), lado = az > 45;
  const xF = (d: V3) => d.x * C.c - d.n * C.s, zF = (d: V3) => d.x * C.s + d.n * C.c;
  const gD = p.pieGD ?? -38, gI = p.pieGI ?? 38, tob = (f: V3, a: number, t: number): V3 => ({ x: f.x + Math.sin(a * R) * 16, y: f.y - 44 - t, n: f.n + Math.cos(a * R) * 16 });
  const lD = ik3(cD, tob(e(p.pieD), gD, p.talonD ?? 0), P1, P2, p.rodD ?? mas(mas(F, D, 1.1), { x: 0, y: -0.2, n: 0 })), lI = ik3(cI, tob(e(p.pieI), gI, p.talonI ?? 0), P1, P2, p.rodI ?? mas(mas(F, D, -1.1), { x: 0, y: -0.2, n: 0 }));
  const phi = Math.atan2(xF(F), -zF(F)) / R, cs = Math.cos(phi * R), sn = Math.sin(phi * R), mira = p.mira ?? 90, sm = Math.sin(mira * R);
  const h = P(H), s = P(S), incl = Math.atan2(s.x - h.x, h.y - s.y) / R, lar = Math.hypot(s.x - h.x, s.y - h.y) / 172, w = Math.hypot(cs, 0.66 * sn);
  const nod = p.nod ?? 0, cab = { x: s.x + Math.sin(incl * R) * 96 + sn * 24, y: s.y - Math.cos(incl * R) * 96 + Math.abs(sn) * 4 }, rc = incl * 0.35 - nod * sm;
  // los pies: el zapato cuelga del tobillo, así nunca se despega de la pierna
  const pie = (b: V3, a: number, t: number) => { const dir = { x: -Math.sin(a * R), y: 0, n: -Math.cos(a * R) }, x = xF(dir), z = zF(dir), ap = P(mas(b, { x: -Math.sin(a * R) * 16, y: 44 + t, n: -Math.cos(a * R) * 16 })), l = (x < 0 ? -1 : 1) as 1 | -1, an = Math.max(0.74, Math.abs(x)); if (Math.abs(x) < 0.4 && z < 0) return <g transform={`translate(${ap.x} ${ap.y - t * 0.5})`}><Talon /></g>; return <g transform={`translate(${ap.x} ${ap.y - t * 0.25}) scale(${an} 1) rotate(${l * t * 0.9})`}><Gato p={{ x: 0, y: 0 }} l={l} /></g>; };
  const zm = (...a: V3[]) => a.reduce((t, b) => t + C.z(b), 0) / a.length, lejos = lado ? { filter: "brightness(.84)" } : undefined;
  const mano = (b: V3, m: V3, d: number, ag: number, izq: boolean, codo: V3) => { const w0 = P(b), j = P(codo), an = L(Math.atan2(w0.x - j.x, j.y - w0.y) / R, d, Math.max(ag, p.fija ?? 0)), pn = { x: w0.x + Math.sin(an * R) * 30, y: w0.y - Math.cos(an * R) * 30 }; void m; return lado ? <ManoLado p={pn} ang={an} agarra={ag} pulgar={izq} /> : <ManoDorso p={pn} ang={an} agarra={ag} izq={izq} />; };
  const espalda = mas(mas(H, F, -40), { x: 0, y: -26, n: 0 }), bolsa = P(espalda), zT = zm(H, S);
  const item: [number, React.ReactNode][] = [
    [zm(cI, lI.j, lI.b) - (lado ? 14 : 30), <g key="pi" style={lejos}>{pie(lI.b, gI, p.talonI ?? 0)}<Miembro a={P(cI)} j={P(lI.j)} b={P(lI.b)} q={PIERNA} c={MALLA} s={MALLAS} /></g>],
    [zm(cD, lD.j, lD.b) - (lado ? -8 : 30), <g key="pd">{pie(lD.b, gD, p.talonD ?? 0)}<Miembro a={P(cD)} j={P(lD.j)} b={P(lD.b)} q={PIERNA} c={MALLA} s={MALLAS} /></g>],
    [zm(hI, aI.j, aI.b) - (lado ? 20 : 10), <g key="bi" style={lejos}><Miembro a={P(hI)} j={P(aI.j)} b={P(aI.b)} q={BRAZO} c={TOP} s={TOPS} />{mano(aI.b, p.manoI, p.dirI ?? 0, p.agI ?? 1, true, aI.j)}</g>],
    [zm(hD, aD.j, aD.b) + (lado ? 34 * Math.cos(p.giro * R) - 26 * Math.sin(p.giro * R) : -10), <g key="bd"><Miembro a={P(hD)} j={P(aD.j)} b={P(aD.b)} q={BRAZO} c={TOP} s={TOPS} />{mano(aD.b, p.manoD, p.dirD ?? 0, p.agD ?? 1, false, aD.j)}</g>],
    [zT, <g key="t" transform={`translate(${h.x} ${h.y}) rotate(${incl}) scale(${w} 1)`}>
      <rect x={-20 / w * 0.9} y={-226 * lar} width={36 / w} height={50} rx={14} fill={PIEL} /><rect x={-20 / w * 0.9} y={-214 * lar} width={36 / w} height={20} fill={PIELS} opacity={0.6} />
      <path d={`M-66 -20 V${-160 * lar} Q-66 ${-206 * lar} -20 ${-208 * lar} H20 Q66 ${-206 * lar} 66 ${-160 * lar} V-20 Z`} fill={TOP} /><path d={`M30 ${-207 * lar} Q66 ${-202 * lar} 66 ${-160 * lar} V-40 H36 Q48 -120 30 ${-207 * lar} Z`} fill={TOPS} opacity={0.5} />
      <path d={`M-22 ${-206 * lar} Q0 ${-194 * lar} 22 ${-206 * lar}`} stroke={TOPS} strokeWidth={7} strokeLinecap="round" fill="none" />
      <path d="M-34 -146 Q-15 -130 -22 -104 M34 -146 Q15 -130 22 -104 M0 -120 V-74" stroke={TOPS} strokeWidth={5.5} strokeLinecap="round" fill="none" opacity={0.7 * Math.max(0, cs)} />
      <path d="M-58 -66 q14 8 24 2 M58 -70 q-12 8 -22 4" stroke={TOPS} strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.6} />
      <rect x={-64} y={-54} width={128} height={98} rx={44} fill={MALLA} />{cs > 0.5 && <path d="M0 0 V38" stroke={MALLAS} strokeWidth={6} strokeLinecap="round" />}{cs > 0.5 && <path d="M-40 -14 q12 6 24 2 M40 -14 q-12 6 -24 2" stroke={MALLAS} strokeWidth={5} strokeLinecap="round" fill="none" />}
      <rect x={-66} y={-58} width={132} height={16} rx={7} fill="#F2C230" /><rect x={-66} y={-48} width={132} height={6} rx={3} fill="#C99A16" opacity={0.7} /></g>],
    [Math.max(C.z(espalda), zF(mas(O, F, -1)) > 0.1 ? zT + 60 : -1e3) + 24, <g key="b" transform={`translate(${bolsa.x} ${bolsa.y}) rotate(${incl * 0.6}) scale(${0.74 + 0.26 * Math.abs(cs)} 1)`}><path d="M-24 -18 H24 L20 34 Q0 44 -20 34 Z" fill="#E8E3D6" /><path d="M8 -18 H24 L20 34 Q14 38 6 39 Z" fill="#B9B3A3" /><path d="M-22 6 H22" stroke="#B4553C" strokeWidth={6} /><ellipse cy={-18} rx={24} ry={7} fill="#fff" /><ellipse cy={-18} rx={17} ry={4} fill="#D9DDE3" /></g>],
    [zm(S) + (lado ? 4 : 400), <g key="c" transform={`translate(${cab.x} ${cab.y}) rotate(${rc})`}><Cabeza3 phi={mira} g={g} corto={q === "el"} cae={cae} sinGorro={sinGorro} /></g>],
    [zT - 1, <g key="m" transform={`translate(${cab.x} ${cab.y}) rotate(${rc})`}><MelenaAtras phi={mira} corto={q === "el"} cae={cae} /></g>],
  ];
  item.sort((a, b) => a[0] - b[0]);
  return <g style={{ ...(q === "el" ? EL : {}), ...(ropa ? { "--e-top": ropa[0], "--e-topS": ropa[1] } : {}), ...estilo, ...(sombra && C.c > 0.05 ? { filter: `drop-shadow(${34 * C.c}px 40px 0 rgba(70,74,98,${0.42 * C.c}))` } : {}) }} transform={`scale(${k})`}>{item.map((i) => i[1])}</g>;
};
