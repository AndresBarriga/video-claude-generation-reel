// E140 · piezas del mundo: el veterano y su cuerda, cinta exprés, soga en 3D, etiqueta de la cuerda, madeja y papelera.
import React from "react";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { camara, Cap, ELLA, Figura, posar, sum, type Cam, type Contactos, type Gesto, type Pose, type Traje, type V } from "../Vertigo/mundo";
import { relieve } from "./roca";
export type K = ReturnType<typeof camara>;
export const T = "#141B26", AM = "#FFC83D", RO = "#FF4B3A", VE = "#45C08A", NAR = "#FF6A1F", NARS = "#B8460E";
export const COMPA: Traje = { top: "#D9527E", topS: "#9E3459", malla: "#2F3B4C", mallaS: "#1F2937", pelo: "#231611", peloL: "#5A3B2C", piel: "#8F5F42", pielS: "#6F4730", arnes: "#6FC7E8" };
const men = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const L = (a: number, b: number, t: number) => a + (b - a) * t;
/** Persona de la cuenta (la misma figura de «El suelo se va») sobre la roca: la sombra cae en el relieve que tiene detrás. */
export const Gente: React.FC<{ cam: Cam; o: V; p: Pose; t?: Traje; g?: Gesto; pared?: boolean; ojos?: [number, number]; fondo?: number; rot?: number; estela?: number }> = ({ cam, o, p, t = ELLA, g = "normal", pared, ojos, fondo, rot = 0, estela = 0 }) => {
  const zr = fondo ?? (pared ? relieve(o[0], o[1]) : 0), c = camara({ ...cam, pos: [cam.pos[0], cam.pos[1], cam.pos[2] - zr], mira: [cam.mira[0], cam.mira[1], cam.mira[2] - zr] });
  const h = camara(cam).p(o); // `rot` vuelca el cuerpo en el aire sobre la cadera; `estela` = líneas de velocidad hacia arriba (px)
  return <g>{estela > 0 && <g stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.85}>{[[-0.5, 0.75, 0.7], [-0.27, 1.05, 1], [0.02, 1.0, 0.6], [0.3, 0.95, 0.95], [0.52, 0.55, 0.65]].map(([x, y, l]) => <path key={x} d={`M${h.x + x * h.k} ${h.y - y * h.k} v${-estela * l}`} />)}</g>}
    <g transform={rot ? `rotate(${rot} ${h.x} ${h.y})` : undefined}><Figura c={c} o={[o[0], o[1], o[2] - zr]} p={p} t={t} g={g} pared={pared} ojos={ojos} /></g></g>;
};
/** Mejor canto cerca de un punto: donde la roca hace repisa. */
const canto = (x: number, y: number): V => { let b: V = [x, y, 0], m = -9; for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const X = x + i * 0.028, Y = y + j * 0.028, s = relieve(X, Y - 0.05) - relieve(X, Y + 0.05) - (Math.abs(i) + Math.abs(j)) * 0.008; if (s > m) { m = s; b = [X, Y, 0]; } } return [b[0], b[1], relieve(b[0], b[1] - 0.04) + 0.02]; };
/** Pose de escalada con manos y pies en cantos de verdad. `suelto`: pie o mano que ya no toca. */
export const sube = (x: number, y: number, k: { mD: number[]; mI: number[]; pD: number[]; pI: number[]; cara: V }, suelto: Partial<Contactos> = {}): { o: V; p: Pose; toca: V[] } => {
  const C = (["mD", "mI", "pD", "pI"] as const).map((n) => canto(x + k[n][0], y + k[n][1])), ap = C.filter((_, i) => !(["mD", "mI", "pD", "pI"] as const)[i] || !suelto[(["mD", "mI", "pD", "pI"] as const)[i]]), z = ap.reduce((s, v) => s + v[2], 0) / ap.length + 0.3, o: V = [x, y, z], R = C.map((v) => men(v, o));
  return { o, p: posar({ mD: R[0], mI: R[1], pD: R[2], pI: R[3], cara: k.cara, ...suelto }), toca: ap };
};
/** Soga en 3D: grosor en metros, trenzado que se ve de cerca. */
export const Soga3: React.FC<{ c: K; pts: V[]; r?: number }> = ({ c, pts, r = 0.013 }) => {
  const q = pts.filter((p) => c.delante(p)).map(c.p), tr = (col: string, k: number, dash?: number) => q.slice(1).map((b, i) => <path key={i} d={`M${q[i].x.toFixed(1)} ${q[i].y.toFixed(1)} L${b.x.toFixed(1)} ${b.y.toFixed(1)}`} stroke={col} strokeWidth={Math.max(dash ? 0 : 3 * k, r * 2 * k * (q[i].k + b.k) / 2)} strokeLinecap={dash ? "butt" : "round"} strokeDasharray={dash ? `${dash} ${dash * 1.3}` : undefined} />);
  const g = q.length ? r * 2 * q[Math.floor(q.length / 2)].k : 0; return <g fill="none">{tr(T, 1.55)}{tr(NARS, 1.18)}{tr(NAR, 0.86)}{g > 9 && tr("#FFC29A", 0.2, g * 0.55)}</g>;
};
export const curva = (a: V, b: V, m: V, n = 18): V[] => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [0, 1, 2].map((j) => (1 - t) ** 2 * a[j] + 2 * (1 - t) * t * m[j] + t * t * b[j]) as V; });
/** Exprés en su chapa. `tira` = hacia dónde cuelga (m). Devuelve en `mosDe` el punto por donde pasa la cuerda. */
export const chapa = (x: number, y: number): V => [x, y, relieve(x, y) + 0.03];
export const mosDe = (v: V, tira: V = [0, -0.2, 0.03]): V => sum(v, tira);
export const Expres3: React.FC<{ c: K; v: V; tira?: V; col?: string }> = ({ c, v, tira = [0, -0.2, 0.03], col = "#3D7FD0" }) => {
  if (!c.delante(v)) return null; const m = mosDe(v, tira), a = c.p(v), e = (t: number) => sum(v, tira, t), D = (p: V, q: number) => { const z = c.p(p); return <g><ellipse cx={z.x} cy={z.y} rx={0.024 * z.k * q} ry={0.042 * z.k * q} fill="none" stroke={T} strokeWidth={0.026 * z.k} /><ellipse cx={z.x} cy={z.y} rx={0.024 * z.k * q} ry={0.042 * z.k * q} fill="none" stroke="#E6EBF0" strokeWidth={0.014 * z.k} /></g>; };
  return <g><Cap c={c} a={sum(v, [0, 0.03, -0.01])} b={sum(v, [0, -0.02, 0])} ra={0.036} rb={0.036} col={T} /><Cap c={c} a={sum(v, [0, 0.03, 0])} b={sum(v, [0, -0.02, 0.01])} ra={0.028} rb={0.028} col="#D5DCE4" som="#8793A2" /><circle cx={a.x} cy={a.y - 0.02 * a.k} r={0.012 * a.k} fill={T} />
    {D(e(0.16), 0.8)}<Cap c={c} a={e(0.3)} b={e(0.78)} ra={0.025} rb={0.025} col={T} /><Cap c={c} a={e(0.3)} b={e(0.78)} ra={0.018} rb={0.018} col={col} som="#234E86" />{D(m, 1)}</g>;
};
/** Etiqueta de cartón de una cuerda nueva: el número de caídas es lo grande. (x, y) = ojal; `n` puede ser palabra. */
export const Cartel: React.FC<{ x: number; y: number; s?: number; rot?: number; n: string; pie?: string; cab?: string; ano?: string; col?: string; tacha?: number; golpe?: boolean; hilo?: { x: number; y: number }; tam?: number; prev?: string }> = ({ x, y, s = 1, rot = 0, n, pie = "N.º DE CAÍDAS", cab = "CUERDA SIMPLE", ano, col = T, tacha, golpe, hilo, tam = 330, prev }) => (
  <g>{hilo && <><path d={`M${hilo.x} ${hilo.y} Q${(hilo.x + x) / 2 - 24} ${(hilo.y + y) / 2 + 30} ${x} ${y}`} stroke={T} strokeWidth={11 * s} fill="none" /><path d={`M${hilo.x} ${hilo.y} Q${(hilo.x + x) / 2 - 24} ${(hilo.y + y) / 2 + 30} ${x} ${y}`} stroke="#F4EBDC" strokeWidth={5.5 * s} fill="none" /></>}
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M-120 -38 H120 L196 40 V520 Q196 548 168 548 H-168 Q-196 548 -196 520 V40 Z" fill="#0A0F18" opacity={0.32} transform="translate(20 26)" />
      <path d="M-120 -38 H120 L196 40 V520 Q196 548 168 548 H-168 Q-196 548 -196 520 V40 Z" fill="#FBF6EA" stroke={T} strokeWidth={13} strokeLinejoin="round" />
      <path d="M150 0 L190 42 V520 Q190 542 168 542 H128 Q150 300 150 0 Z" fill="#DCCFB8" opacity={0.6} />
      <circle r={25} cy={8} fill="#D5DCE4" stroke={T} strokeWidth={9} /><circle r={11} cy={8} fill={T} />
      <rect x={-190} y={62} width={380} height={70} fill="#24508A" /><text y={112} textAnchor="middle" fontFamily={fuenteTexto} fontWeight={700} fontSize={43} fill="#fff" letterSpacing={1}>{cab}</text>
      {prev && <text x={-128} y={222} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={92} fill="#B9AF9B">{prev}<tspan /></text>}{prev && <path d="M-172 200 L-84 180" stroke={RO} strokeWidth={13} strokeLinecap="round" />}
      <text y={(tacha === undefined ? 302 : 250) + tam * 0.36} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={tam} fill={col}>{n}</text>
      <text y={502} textAnchor="middle" fontFamily={fuenteTexto} fontWeight={700} fontSize={44} fill={T}>{pie}</text>
      {ano && <text x={-172} y={184} fontFamily={fuenteTexto} fontWeight={700} fontSize={50} fill="#6F6552">{ano}</text>}
      {tacha !== undefined && Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${-159 + i * 53} 412)`}><rect x={-21} y={-21} width={42} height={42} rx={8} fill="#fff" stroke={T} strokeWidth={6} />{i < tacha && <path d="M-17 -16 L16 17 M17 -18 L-15 16" stroke={RO} strokeWidth={10} strokeLinecap="round" />}</g>)}
      {golpe && <g stroke={AM} strokeWidth={14} strokeLinecap="round">{[-150, -118, -62, -30].map((a) => { const u = Math.cos((a * Math.PI) / 180), v = Math.sin((a * Math.PI) / 180); return <path key={a} d={`M${u * 250} ${290 + v * 330} L${u * 310} ${290 + v * 400}`} />; })}</g>}
    </g></g>);
/** Madeja plegada en mariposa, colgada de un punto. `ab` = apertura de los lóbulos (px). */
export const Madeja: React.FC<{ x: number; y: number; l?: number; ab?: number; w?: number; n?: number; gastada?: boolean }> = ({ x, y, l = 420, ab = 120, w = 24, n = 8 }) => {
  const lob = (s: number, i: number) => { const k = i / (n - 1), a = s * (ab * (0.35 + k * 1.05)), h = l * (1 - Math.abs(k - 0.45) * 0.24 + ((i * 37) % 7) * 0.018), v = 30 + 22 * k; return `M${x + s * 6} ${y - 6 + i * 3} C${x + a - s * v} ${y + h * 0.3} ${x + a - s * v * 1.7} ${y + h} ${x + a} ${y + h} C${x + a + s * v * 1.7} ${y + h} ${x + a + s * v * 0.6} ${y + h * 0.25} ${x + s * 14} ${y + 2 + i * 3}`; };
  const orden = Array.from({ length: n }, (_, i) => [lob(-1, n - 1 - i), lob(1, n - 1 - i)]).flat();
  return <g fill="none" strokeLinecap="round">{orden.map((d, i) => <g key={i}><path d={d} stroke={T} strokeWidth={w * 1.5} /><path d={d} stroke={NARS} strokeWidth={w * 1.12} /><path d={d} stroke={NAR} strokeWidth={w * 0.8} /><path d={d} stroke="#FFC29A" strokeWidth={w * 0.17} strokeDasharray={`${w * 0.5} ${w * 0.7}`} /></g>)}
    {[0, 1, 2, 3].map((i) => <g key={"v" + i}><path d={`M${x - 46} ${y + 34 + i * w} Q${x} ${y + 52 + i * w} ${x + 46} ${y + 30 + i * w}`} stroke={T} strokeWidth={w * 1.5} /><path d={`M${x - 46} ${y + 34 + i * w} Q${x} ${y + 52 + i * w} ${x + 46} ${y + 30 + i * w}`} stroke={NAR} strokeWidth={w * 0.95} /></g>)}</g>;
};
/** Papelera de chapa. (x, y) = centro de la boca; `s` 1 = 360 px de ancho. */
export const Papelera: React.FC<{ x: number; y: number; s?: number; parte: "fondo" | "frente" }> = ({ x, y, s = 1, parte }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{parte === "fondo" ? <><ellipse rx={196} ry={52} fill={T} /><ellipse rx={176} ry={42} fill="#0E1A22" /></> : <>
  <path d="M-190 6 A190 48 0 0 0 190 6 L160 560 A160 40 0 0 1 -160 560 Z" fill="#3F6F62" stroke={T} strokeWidth={14} strokeLinejoin="round" /><path d="M70 50 Q150 40 184 14 L156 556 Q130 582 60 594 Z" fill="#274B45" opacity={0.75} /><path d="M-150 60 L-128 560" stroke="#6FA491" strokeWidth={16} strokeLinecap="round" opacity={0.8} />
  {[-88, -28, 32, 92].map((a) => <path key={a} d={`M${a} ${62 - Math.abs(a) * 0.06} L${a * 0.85} ${588 - Math.abs(a) * 0.05}`} stroke={T} strokeWidth={7} opacity={0.35} />)}<path d="M-196 0 A196 52 0 0 0 196 0" stroke={T} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M-196 0 A196 52 0 0 0 196 0" stroke="#8FBFAE" strokeWidth={18} fill="none" strokeLinecap="round" /></>}</g>;
export { L };
