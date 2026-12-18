// E117 v2 · la escena central: el mismo escalador, la misma placa, el mismo pie y la misma cámara; solo cambia la postura.
// Placa de ~65° vista de lado (la roca a la derecha). Escalador articulado (cadera, rodilla, tobillo, hombro, codo) con el
// pie de gato de E63. Parámetros: fuera (0 = cadera pegada · 1 = cadera separada), talon (0 = alto · 1 = bajo), sube
// (se incorpora), resbala (cm que patina el pie). La flecha de la fuerza en el pie: casi paralela a la roca (empuja hacia
// abajo: patina) → hacia la roca (empuja contra la placa: aguanta). Sin conos ni cifras: solo la dirección del empuje.
import React from "react";
import { random } from "remotion";
import { B, F } from "./comun";
import { Zapato } from "./Zapato";

const TH = (65 * Math.PI) / 180;
export const U = { x: Math.cos(TH), y: -Math.sin(TH) }; // hacia arriba por la placa
export const N = { x: -Math.sin(TH), y: -Math.cos(TH) }; // hacia fuera de la roca (hacia el escalador)
export const O = { x: 640, y: 1760 };
type Pt = { x: number; y: number };
const en = (s: number, h: number, base: Pt = O): Pt => ({ x: base.x + s * U.x + h * N.x, y: base.y + s * U.y + h * N.y });
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const ik = (a: Pt, b: Pt, l1: number, l2: number, lado: number): Pt => {
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.min(l1 + l2 - 0.5, Math.max(10, Math.hypot(dx, dy)));
  const ang = Math.atan2(dy, dx), k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  return { x: a.x + Math.cos(ang + lado * k) * l1, y: a.y + Math.sin(ang + lado * k) * l1 };
};
const cap = (a: Pt, b: Pt, w: number, c: string) => <path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={c} strokeWidth={w} strokeLinecap="round" />;

/** La placa: granito de lado, con su textura, y el aire a la izquierda. */
export const PlacaLado: React.FC<{ marcas?: number; s0?: number }> = ({ marcas = 0, s0 = 0 }) => {
  const sup = [en(-600, 0), en(2600, 0)];
  return (
    <g>
      <defs><linearGradient id="bo-pl2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D4CEC2" /><stop offset="1" stopColor="#9C9486" /></linearGradient></defs>
      <path d={`M${sup[0].x} ${sup[0].y} L${sup[1].x} ${sup[1].y} L2400 -800 L2400 2600 Z`} fill="url(#bo-pl2)" stroke={B.tinta} strokeWidth={8} strokeLinejoin="round" />
      {Array.from({ length: 140 }).map((_, i) => { const s = -400 + random(`ps${i}`) * 2800, h = -10 - random(`ph${i}`) * 700, p = en(s, h), r = 4 + random(`pr${i}`) * 10; return <path key={i} d={`M${p.x} ${p.y - r} L${p.x + r} ${p.y} L${p.x} ${p.y + r * 0.8} L${p.x - r * 0.9} ${p.y} Z`} fill={i % 3 ? "#B3AB9E" : B.cristal} opacity={0.6} />; })}
      {marcas > 0 && [0, 1, 2].map((i) => { const a = en(s0 + 30, -2 - i * 3), b = en(s0 + 30 - 120 * marcas, -2 - i * 3); return <path key={i} d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={B.rojo} strokeWidth={6 - i} strokeLinecap="round" opacity={0.8} />; })}
    </g>
  );
};

const ROPA = { camiseta: "#3B6FB6", sombra: "#2B528A", pantalon: "#3A3F4B", piel: "#E3B089", pelo: "#4A2F1E" };
export type Postura = { fuera: number; talon: number; sube?: number; resbala?: number; tiembla?: number; color?: boolean };
/** Escalador de lado en la placa. Devuelve también el pie (para la cámara y la flecha). */
export const Escalador: React.FC<Postura & { flecha?: number }> = ({ fuera, talon, sube = 0, resbala = 0, tiembla = 0, flecha = 0, color = true }) => {
  const sPie = 300 - resbala, sPie2 = 470 - resbala * 0.3;
  const phi = lerp(38, 4, talon) * (Math.PI / 180), L = 165;
  const toe = en(sPie, 0), toe2 = en(sPie2, 0);
  const heelDe = (t: Pt, ph: number): Pt => ({ x: t.x - L * Math.cos(ph) * U.x + L * Math.sin(ph) * N.x, y: t.y - L * Math.cos(ph) * U.y + L * Math.sin(ph) * N.y });
  const heel = heelDe(toe, phi), heel2 = heelDe(toe2, phi * 0.7);
  const tob = (t: Pt, h: Pt): Pt => ({ x: lerp(h.x, t.x, 0.3) + 52 * N.x, y: lerp(h.y, t.y, 0.3) + 52 * N.y });
  const ank = tob(toe, heel), ank2 = tob(toe2, heel2);
  const hip = en(lerp(400, 430, fuera) + sube * 110, lerp(75, 320, fuera) + tiembla);
  const knee = ik(hip, ank, 175, 170, 1), knee2 = ik(hip, ank2, 175, 170, 1);
  const tdir = { x: lerp(U.x * 0.97 + N.x * 0.03, U.x * 0.45 + N.x * 0.55, fuera), y: lerp(U.y * 0.97 + N.y * 0.03, U.y * 0.45 + N.y * 0.55, fuera) };
  const tl = Math.hypot(tdir.x, tdir.y), sh = { x: hip.x + (tdir.x / tl) * 250, y: hip.y + (tdir.y / tl) * 250 };
  const head = { x: sh.x + (tdir.x / tl) * 70 + N.x * 18, y: sh.y + (tdir.y / tl) * 70 + N.y * 18 };
  const mano = en(lerp(760, 690, fuera) + sube * 110, 0), codo = ik(sh, mano, 130, 125, -1);
  const mano2 = en(lerp(700, 640, fuera) + sube * 110, 0), codo2 = ik(sh, mano2, 130, 125, -1);
  const shoeAng = (t: Pt, h: Pt) => (Math.atan2(t.y - h.y, t.x - h.x) * 180) / Math.PI;
  // la flecha: dirección del empuje en el pie (de casi paralela a la placa → hacia la roca)
  const fa = lerp(0.15, 0.85, fuera), fd = { x: -U.x * (1 - fa) - N.x * fa, y: -U.y * (1 - fa) - N.y * fa }, fl = Math.hypot(fd.x, fd.y);
  const fEnd = en(sPie - 55, 8), fOrig = { x: fEnd.x - (fd.x / fl) * 230, y: fEnd.y - (fd.y / fl) * 230 };
  const fc = fuera > 0.6 ? B.verde : fuera > 0.35 ? B.ambar : B.rojo;
  const zap = (t: Pt, h: Pt, o = 1) => <g opacity={o} transform={`translate(${t.x} ${t.y}) rotate(${shoeAng(t, h)}) scale(0.3)`}><Zapato viejo={false} pierna={false} /></g>;
  return (
    <g>
      {/* pierna y brazo de detrás, más oscuros */}
      <g opacity={0.75}>{cap(hip, knee2, 46, "#2E323C")}{cap(knee2, ank2, 40, "#2E323C")}{zap(toe2, heel2, 0.9)}{cap(sh, codo2, 34, "#2B528A")}{cap(codo2, mano2, 28, "#C48E66")}</g>
      {cap(hip, knee, 54, ROPA.pantalon)}{cap(knee, ank, 46, ROPA.pantalon)}<circle cx={knee.x} cy={knee.y} r={25} fill={ROPA.pantalon} />
      {(() => { const tx = (sh.x - hip.x) / 250, ty = (sh.y - hip.y) / 250, nx = -ty, ny = tx, w0 = 46, w1 = 52;
        const pts = [[hip.x + nx * w0, hip.y + ny * w0], [sh.x + nx * w1, sh.y + ny * w1], [sh.x - nx * w1, sh.y - ny * w1], [hip.x - nx * w0, hip.y - ny * w0]];
        return <g><path d={`M${pts[0][0]} ${pts[0][1]} Q${(hip.x + sh.x) / 2 + nx * 70} ${(hip.y + sh.y) / 2 + ny * 70} ${pts[1][0]} ${pts[1][1]} Q${sh.x + tx * 40} ${sh.y + ty * 40} ${pts[2][0]} ${pts[2][1]} L${pts[3][0]} ${pts[3][1]} Q${hip.x - tx * 30} ${hip.y - ty * 30} ${pts[0][0]} ${pts[0][1]} Z`} fill={ROPA.camiseta} stroke={B.tinta} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M${hip.x + nx * 50 + tx * 18} ${hip.y + ny * 50 + ty * 18} L${hip.x - nx * 50 + tx * 18} ${hip.y - ny * 50 + ty * 18}`} stroke="#E2A33A" strokeWidth={18} strokeLinecap="round" /><path d={`M${hip.x + nx * 50 + tx * 18} ${hip.y + ny * 50 + ty * 18} L${hip.x - nx * 50 + tx * 18} ${hip.y - ny * 50 + ty * 18}`} stroke={B.tinta} strokeWidth={4} opacity={0.5} /></g>; })()}
      {zap(toe, heel)}
      <circle cx={head.x} cy={head.y} r={44} fill={ROPA.piel} stroke={B.tinta} strokeWidth={5} />
      <path d={`M${head.x - 44} ${head.y - 6} Q${head.x - 30} ${head.y - 52} ${head.x + 14} ${head.y - 46} Q${head.x + 40} ${head.y - 36} ${head.x + 44} ${head.y - 4} Z`} fill={ROPA.pelo} />
      <circle cx={head.x + 18 * (U.x > 0 ? 1 : -1)} cy={head.y + 2} r={5} fill={B.tinta} />
      {cap(sh, codo, 38, ROPA.camiseta)}<circle cx={codo.x} cy={codo.y} r={16} fill={ROPA.piel} />{cap(codo, mano, 30, ROPA.piel)}<ellipse cx={mano.x + N.x * 12} cy={mano.y + N.y * 12} rx={34} ry={14} fill={ROPA.piel} stroke={B.tinta} strokeWidth={4} transform={`rotate(-65 ${mano.x + N.x * 12} ${mano.y + N.y * 12})`} />
      {flecha > 0 && color && <g opacity={flecha}><path d={`M${fOrig.x} ${fOrig.y} L${fEnd.x} ${fEnd.y}`} stroke={B.tinta} strokeWidth={30} strokeLinecap="round" /><path d={`M${fOrig.x} ${fOrig.y} L${fEnd.x} ${fEnd.y}`} stroke={fc} strokeWidth={18} strokeLinecap="round" />
        <path d={`M${fEnd.x} ${fEnd.y} l${(-fd.y / fl) * 34 - (fd.x / fl) * 50} ${(fd.x / fl) * 34 - (fd.y / fl) * 50} l${(fd.y / fl) * 68} ${(-fd.x / fl) * 68} Z`} fill={fc} stroke={B.tinta} strokeWidth={5} strokeLinejoin="round" /></g>}
      {/* indicador del ángulo del talón */}
      {flecha > 0 && <g opacity={flecha}><path d={`M${toe.x} ${toe.y} L${heel.x} ${heel.y}`} stroke="#fff" strokeWidth={4} strokeDasharray="8 6" /><path d={`M${toe.x} ${toe.y} L${toe.x - 170 * U.x} ${toe.y - 170 * U.y}`} stroke="#fff" strokeWidth={4} strokeDasharray="8 6" opacity={0.7} />
        <text x={heel.x + N.x * 40 - 20} y={heel.y + N.y * 40} fontFamily={F} fontWeight={900} fontSize={34} fill="#fff" stroke={B.tinta} strokeWidth={8} paintOrder="stroke">{talon > 0.6 ? "TALÓN ABAJO" : "TALÓN ALTO"}</text></g>}
    </g>
  );
};
export const piePos = (resbala = 0) => en(300 - resbala, 0);
