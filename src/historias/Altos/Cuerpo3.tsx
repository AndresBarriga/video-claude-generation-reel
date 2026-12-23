// E131 · los mismos personajes (Giro/Espalda) con esqueleto en 3D: la cámara puede rodearlos y el cuerpo girar contra la pared.
// Mundo: x a lo largo de la pared, y hacia abajo, n hacia fuera de la pared. az 0 = de espaldas; 90 = de perfil (pared a la derecha).
import React from "react";
import { REPARTO } from "../../piezas/kit";
import { A, Miembro, ManoG, Gato, L, PIERNA, BRAZO, type Gesto } from "../Giro/Espalda";
export type V3 = { x: number; y: number; n: number };
export type Pose = { cadera: V3; hombros: V3; giro: number; cabeza?: number; manoD: V3; manoI: V3; pieD: V3; pieI: V3; pieGD?: number; pieGI?: number; dirD?: number; dirI?: number; rodD?: V3; rodI?: V3; codoD?: V3; codoI?: V3; alza?: number; puntaD?: number };
export const EL = { "--e-top": REPARTO.el.chaqueta, "--e-topS": REPARTO.el.chaquetaSombra, "--e-piel": REPARTO.el.piel, "--e-pielS": REPARTO.el.pielSombra, "--e-malla": "#4A3B34", "--e-mallaS": "#33271F", "--e-pelo": "#2A1D15", "--e-peloL": "#4B3527" } as React.CSSProperties;
export const TALLA = { el: 1, ella: 0.83 };
const R = Math.PI / 180, B1 = 122, B2 = 116, P1 = 156, P2 = 150, OJO = "#141B26";
const v = (n: string, d: string) => `var(--e-${n}, ${d})`, PIEL = v("piel", A.piel!), PIELS = v("pielS", A.pielSombra!), TOP = v("top", A.chaqueta!), TOPS = v("topS", A.chaquetaSombra!), MALLA = v("malla", A.pantalon!), MALLAS = v("mallaS", "#1F2937"), PELO = v("pelo", A.pelo!), PELOL = v("peloL", "#5A3B28");
const mas = (a: V3, b: V3, t = 1): V3 => ({ x: a.x + b.x * t, y: a.y + b.y * t, n: a.n + b.n * t }), res = (a: V3, b: V3) => mas(a, b, -1), dot = (a: V3, b: V3) => a.x * b.x + a.y * b.y + a.n * b.n, mod = (a: V3) => Math.hypot(a.x, a.y, a.n) || 1;
/** Articulación en 3D: codo o rodilla hacia `polo`. Si no llega, el miembro queda recto y la punta donde alcance. */
const ik3 = (a: V3, b: V3, l1: number, l2: number, polo: V3): { j: V3; b: V3 } => { const d0 = res(b, a), D = mod(d0), u = mas({ x: 0, y: 0, n: 0 }, d0, 1 / D), d = Math.min(l1 + l2 - 0.5, Math.max(Math.abs(l1 - l2) + 1, D)), k = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)); let p = mas(polo, u, -dot(polo, u)); p = mas({ x: 0, y: 0, n: 0 }, p, 1 / mod(p)); return { j: mas(mas(a, u, k), p, h), b: mas(a, u, d) }; };
export const mezcla = (a: Pose, b: Pose, t: number): Pose => { const o: any = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const p = (a as any)[k], q = (b as any)[k]; o[k] = p === undefined ? q : q === undefined ? p : typeof p === "number" ? L(p, q, t) : { x: L(p.x, q.x, t), y: L(p.y, q.y, t), n: L(p.n, q.n, t) }; } return o; };
/** Proyección de la cámara que rodea a `x0`. */
export const camara = (az: number, x0: number) => { const c = Math.cos(az * R), s = Math.sin(az * R); return { x: (p: { x: number; n: number }) => x0 + (p.x - x0) * c - p.n * s, z: (p: { x: number; n: number }) => (p.x - x0) * s + p.n * c, c, s }; };
const Cabeza: React.FC<{ phi: number; g: Gesto; corto?: boolean }> = ({ phi, g, corto }) => {
  const s = Math.sin(phi * R), id = React.useId().replace(/:/g, ""), ojos = [25, -25].map((o) => phi + (s >= 0 ? o : -o)).filter((a) => Math.cos(a * R) < 0.45), d = s >= 0 ? 1 : -1, mx = 44 * Math.sin((phi + 8 * d) * R), cara = Math.abs(s) > 0.3 || Math.cos(phi * R) < 0;
  const Mel = !corto && <g transform={`translate(${-s * 30} 0)`}><path d="M-46 -8 Q-60 74 -40 144 Q0 166 34 136 Q52 70 44 -8 Z" fill={PELO} /><path d="M-26 -10 Q-34 60 -24 124 M10 -10 Q14 60 6 130" stroke={PELOL} strokeWidth={6} strokeLinecap="round" fill="none" /></g>;
  return (<g><defs><clipPath id={id}><circle r={66} /></clipPath></defs>
    <circle r={66} fill={PELO} />
    {cara && <g clipPath={`url(#${id})`}><ellipse cx={s * 46} cy={16} rx={Math.cos(phi * R) > 0.5 ? 34 : 50} ry={62} fill={PIEL} /><path d={`M${s * 10} 62 Q${s * 40} 44 ${s * 70} 20 V70 H${s * 10} Z`} fill={PIELS} opacity={0.6} /><path d={`M${-70} -70 H70 V-30 Q${s * 40} -46 ${s * 8} -22 L-70 -20 Z`} fill={PELO} /></g>}
    {cara && <g strokeLinecap="round" fill="none" stroke={OJO}>{ojos.slice(0, 1).map((a, i) => { const x = 42 * Math.sin(a * R); return <g key={i} transform={`translate(${x} 0) scale(${d} 1)`}>{g === "alivio" ? <path d="M-8 4 q8 -9 16 0" strokeWidth={6} /> : <ellipse cy={2} rx={g === "miedo" ? 8 : 6.5} ry={g === "miedo" ? 11 : 8} fill={OJO} stroke="none" />}<path d={g === "esfuerzo" ? "M-12 -20 L11 -10" : g === "miedo" ? "M-11 -22 Q0 -32 11 -26" : "M-11 -20 Q0 -26 11 -20"} strokeWidth={7} /></g>; })}
      <g transform={`translate(${mx} 0) scale(${d} 1)`}>{g === "esfuerzo" ? <path d="M-8 28 h13" stroke="#fff" strokeWidth={9} /> : <path d={g === "miedo" ? "M0 30 a5 6 0 1 0 .1 0" : "M-9 26 q8 8 16 2"} strokeWidth={5} />}</g></g>}
    {Mel}
  </g>);
};
export const Cuerpo3: React.FC<{ q: "el" | "ella"; p: Pose; g?: Gesto; az?: number; x0?: number; sombra?: boolean }> = ({ q, p, g = "normal", az = 0, x0 = 540, sombra = true }) => {
  const k = TALLA[q], e = (a: V3): V3 => ({ x: a.x / k, y: a.y / k, n: a.n / k }), C = camara(az, x0 / k), P = (a: V3) => ({ x: C.x(a), y: a.y });
  const H = e(p.cadera), S = e(p.hombros), D: V3 = { x: Math.cos(p.giro * R), y: 0, n: -Math.sin(p.giro * R) }, F: V3 = { x: -Math.sin(p.giro * R), y: 0, n: -Math.cos(p.giro * R) }, al = p.alza ?? 0;
  const hD = mas(mas(S, D, 46), { x: 0, y: -al, n: 0 }), hI = mas(mas(S, D, -46), { x: 0, y: al * 0.4, n: 0 }), cD = mas(H, D, 24), cI = mas(H, D, -24);
  const dD = p.dirD ?? -90, dI = p.dirI ?? -90, muneca = (m: V3, d: number): V3 => ({ x: m.x - Math.cos(d * R) * 30, y: m.y - Math.sin(d * R) * 30, n: m.n + 6 });
  const fuera: V3 = { x: 0, y: 0.7, n: 1 }, aD = ik3(hD, muneca(e(p.manoD), dD), B1, B2, p.codoD ?? mas(fuera, D, 0.8)), aI = ik3(hI, muneca(e(p.manoI), dI), B1, B2, p.codoI ?? mas(fuera, D, -0.8));
  const tob = (f: V3, a: number): V3 => ({ x: f.x + Math.sin(a * R) * 16, y: f.y - 44, n: f.n + Math.cos(a * R) * 16 }), gD = p.pieGD ?? 0, gI = p.pieGI ?? 0;
  const lD = ik3(cD, tob(e(p.pieD), gD), P1, P2, p.rodD ?? mas(mas(F, D, 1.2), { x: 0, y: -0.3, n: 0 })), lI = ik3(cI, tob(e(p.pieI), gI), P1, P2, p.rodI ?? mas(mas(F, D, -1.2), { x: 0, y: -0.3, n: 0 }));
  const zF = (d: V3) => C.z({ x: d.x + x0 / k, n: d.n }), xF = (d: V3) => C.x({ x: d.x + x0 / k, n: d.n }) - x0 / k, phi = Math.atan2(xF(F), -zF(F)) / R, phiC = phi + (p.cabeza ?? 0), cs = Math.cos(phi * R), sn = Math.sin(phi * R);
  const h = P(H), s = P(S), incl = Math.atan2(s.x - h.x, h.y - s.y) / R, lar = Math.hypot(s.x - h.x, s.y - h.y) / 172, w = Math.hypot(cs, 0.66 * sn), cab = { x: s.x + Math.sin(incl * R) * 98 + sn * 10, y: s.y - Math.cos(incl * R) * 98 };
  const pie = (f: V3, a: number, key: string, pt = 0) => { const dir = { x: -Math.sin(a * R), y: 0, n: -Math.cos(a * R) }, x = xF(dir), z = zF(dir), q2 = P(e(f)), lado = x === 0 ? 1 : Math.sign(x), an = Math.max(0.62, Math.abs(x)); void z; return <g key={key} transform={`translate(${q2.x + lado * 12 * (1 - an)} ${q2.y}) scale(${an} 1)`}><Gato p={{ x: 0, y: 0 }} l={lado as 1 | -1} ang={pt} /></g>; };
  const zt = C.z(mas(H, S, 1)) / 2, item: [number, React.ReactNode][] = [
    [Math.min(C.z(cI), C.z(lI.j)) - 1, <g key="pi">{pie(p.pieI, gI, "fi")}<Miembro a={P(cI)} j={P(lI.j)} b={P(lI.b)} q={PIERNA} c={MALLA} s={MALLAS} /></g>],
    [Math.min(C.z(cD), C.z(lD.j)), <g key="pd">{pie(p.pieD, gD, "fd", p.puntaD)}<Miembro a={P(cD)} j={P(lD.j)} b={P(lD.b)} q={PIERNA} c={MALLA} s={MALLAS} /></g>],
    [C.z(hI) + (az > 45 ? -30 : 0), <g key="bi"><Miembro a={P(hI)} j={P(aI.j)} b={P(aI.b)} q={BRAZO} c={TOP} s={TOPS} /></g>],
    [C.z(hD) + (az > 45 ? 60 * Math.cos(p.giro * R) - 10 : 0), <g key="bd"><Miembro a={P(hD)} j={P(aD.j)} b={P(aD.b)} q={BRAZO} c={TOP} s={TOPS} /></g>],
    [az > 45 ? 0 + zt * 0 + C.z(H) : 1e4, <g key="t"><g transform={`translate(${h.x} ${h.y}) rotate(${incl}) scale(${w} 1)`}>
      <rect x={-66} y={-206 * lar} width={132} height={216 * lar} rx={54} fill={TOP} /><path d={`M28 ${-206 * lar} Q66 ${-200 * lar} 66 ${-152 * lar} V-40 H34 Q46 -120 28 ${-206 * lar} Z`} fill={TOPS} opacity={0.5} />
      <path d="M-34 -150 Q-14 -132 -22 -104 M34 -150 Q14 -132 22 -104" stroke={TOPS} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7 * Math.max(0, cs)} />
      <rect x={-64} y={-54} width={128} height={98} rx={44} fill={MALLA} />{cs > 0.4 && <path d="M0 -10 V36" stroke={MALLAS} strokeWidth={6} strokeLinecap="round" />}<rect x={-66} y={-58} width={132} height={17} rx={8} fill="#F2C230" /></g>
      <g transform={`translate(${h.x} ${h.y}) rotate(${incl}) translate(${-sn * 56} 0) scale(${0.62 + 0.38 * Math.abs(cs)} 1)`} opacity={cs < -0.3 ? 0 : 1}><path d="M-24 -46 H24 L20 6 Q0 16 -20 6 Z" fill="#E8E3D6" /><path d="M8 -46 H24 L20 6 Q14 10 6 11 Z" fill="#B9B3A3" /><ellipse cy={-46} rx={24} ry={7} fill="#fff" /></g></g>],
    [az > 45 ? 1e4 : 1.1e4, <g key="c" transform={`translate(${cab.x} ${cab.y}) rotate(${incl * 0.5})`}><Cabeza phi={phiC} g={g} corto={q === "el"} /></g>],
  ];
  const mano = (b: V3, d: number, esp: boolean) => { const m = P(b); return <ManoG p={{ x: m.x + Math.cos(d * R) * 30, y: m.y + Math.sin(d * R) * 30 }} dir={d} esp={esp} />; };
  if (az > 45) item.push([C.z(hI) - 40, <g key="mi">{mano(aI.b, dI, true)}</g>]);
  item.sort((a, b) => a[0] - b[0]);
  return <g style={{ ...(q === "el" ? EL : {}), ...(sombra ? { filter: `drop-shadow(${40 * Math.max(0, C.c)}px 48px 0 rgba(70,74,98,${0.55 * Math.max(0, C.c)}))` } : {}) }} transform={`scale(${k})`}>{item.map((i) => i[1])}{az <= 45 && mano(aI.b, dI, true)}{mano(aD.b, dD, false)}</g>;
};
/** Hasta dónde llega la mano derecha de verdad (con la geometría, sin trampa). */
export const alcance = (q: "el" | "ella", p: Pose): V3 => { const k = TALLA[q], D = { x: Math.cos(p.giro * R), y: 0, n: -Math.sin(p.giro * R) }, h = mas(mas({ x: p.hombros.x / k, y: p.hombros.y / k, n: p.hombros.n / k }, D, 46), { x: 0, y: -(p.alza ?? 0), n: 0 }), m = ik3(h, { x: p.manoD.x / k, y: p.manoD.y / k + 30, n: p.manoD.n / k + 6 }, B1, B2, { x: 0, y: 1, n: 1 }).b; return { x: m.x * k, y: (m.y - 30) * k, n: m.n * k }; };
