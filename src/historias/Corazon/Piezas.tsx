// E118 · pictogramas: escalador de un color (con cuerda de top rope o de primero), paredes del estudio y comparaciones tranquilo / con miedo.
import React from "react";
import { PICTO, CUERDA, AMBAR, ROJO, VERDE, cl01, sv } from "./comun";
import { Expres } from "../../piezas/kit";

const T = "#050B14";
const Linea: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => <><path d={d} stroke={T} strokeWidth={w + 10} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;

/** Escalador pictograma de espaldas, origen = pelvis. `alcanza` 0–1 = cuánto sube la mano derecha. `cuerda`: top (sube a la reunión) · primero (baja a la última cinta, con cinta junto a la mano). */
export const Trepa: React.FC<{ x: number; y: number; s?: number; color?: string; alcanza?: number; cuerda?: "top" | "primero"; arriba?: number }> = ({ x, y, s = 1, color = PICTO, alcanza = 0.6, cuerda, arriba = -600 }) => {
  const hx = 70, hy = -200 - 120 * alcanza;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {cuerda === "top" && <Linea d={`M0 0 Q-30 -120 -20 ${arriba}`} w={10} c={CUERDA} />}
      {cuerda === "primero" && <><Expres x={-40} y={150} /><Linea d="M0 0 Q-20 70 -46 196" w={10} c={CUERDA} /></>}
      <Linea d="M-24 4 L-68 78 L-76 170" w={34} c={color} /><Linea d="M24 4 L60 96 L66 186" w={34} c={color} />
      <Linea d="M0 0 L0 -150" w={56} c={color} />
      <Linea d="M-26 -140 L-86 -210 L-112 -290" w={30} c={color} />
      <Linea d={`M26 -140 L${(26 + hx) / 2 + 28} ${(-140 + hy) / 2 + 8} L${hx} ${hy}`} w={30} c={color} />
      <circle cx={0} cy={-205} r={38} fill={color} stroke={T} strokeWidth={9} />
      <rect x={-34} y={-14} width={68} height={22} rx={8} fill="#5B6B80" stroke={T} strokeWidth={5} />
      <circle cx={0} cy={0} r={9} fill={CUERDA} stroke={T} strokeWidth={4} />
    </g>
  );
};

/** Pared del estudio: 10 escaladores (5 × 2); los `rojos` primeros en rojo con su corazón. */
export const ParedEstudio: React.FC<{ x: number; y: number; modo: "top" | "primero"; rojos: number; k: number; t: number; color: string }> = ({ x, y, modo, rojos, k, t, color }) => (
  <g opacity={cl01(k * 3)}>
    <rect x={x} y={y} width={420} height={640} rx={26} fill="#16233A" stroke={color} strokeWidth={4} strokeOpacity={0.6} />
    {modo === "top" && [0, 1, 2, 3, 4].map((c) => <circle key={c} cx={x + 44 + c * 83} cy={y + 24} r={7} fill="#AEB8C6" />)}
    {Array.from({ length: 10 }, (_, i) => {
      const r = Math.floor(i / 5), c = i % 5, rojo = [7, 2, 9, 4, 0, 6, 1, 8, 3, 5].indexOf(i) < rojos;
      const cx = x + 44 + c * 83, cy = y + 230 + r * 290, ki = sv((k - i * 0.04) * 2);
      return <g key={i} opacity={ki}>
        <Trepa x={cx} y={cy} s={0.3} color={rojo ? ROJO : "#7D8AA0"} alcanza={0.5 + 0.3 * ((i * 7) % 3) / 2} cuerda={modo} arriba={-(cy - y - 24) / 0.3} />
        {rojo && <path d={`M${cx} ${cy - 100} c-12 -14 -30 -4 -18 12 l18 16 l18 -16 c12 -16 -6 -26 -18 -12 z`} fill={ROJO} stroke={T} strokeWidth={4} transform={`translate(0 ${-8 * Math.abs(Math.sin(t * 8 + i))})`} />}
      </g>;
    })}
  </g>
);

/** Columna de comparación (tranquilo / con miedo): marco y etiqueta arriba. */
export const Columna: React.FC<{ x: number; color: string; k: number; children: React.ReactNode }> = ({ x, color, k, children }) => (
  <g opacity={cl01(k * 3)}><rect x={x} y={640} width={410} height={800} rx={28} fill="#121D31" stroke={color} strokeWidth={5} strokeOpacity={0.8} />{children}</g>
);

/** 1 · Llegas menos alto: el verde sube hasta la presa; el rojo se queda más abajo. */
export const Alcance: React.FC<{ x: number; miedo: boolean; k: number }> = ({ x, miedo, k }) => {
  const cx = x + 190, presa = 692, y = 1290 - (miedo ? 110 : 270) * sv(k), mano = y - 1.05 * 320;
  return <g>
    <ellipse cx={cx + 74} cy={presa} rx={36} ry={20} fill={miedo ? "#7D8899" : VERDE} stroke={T} strokeWidth={6} />
    <Trepa x={cx} y={y} s={1.05} color={miedo ? ROJO : VERDE} alcanza={1} />
    {miedo && k > 0.5 && <><path d={`M${cx + 74} ${presa + 28} V${mano - 20}`} stroke={ROJO} strokeWidth={7} strokeDasharray="12 10" /><text x={cx + 110} y={(presa + mano) / 2 + 24} fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={70} fill={ROJO}>?</text></>}
  </g>;
};
/** 2 · Más presas: la misma vía; con miedo se usan muchas más. */
export const Presas: React.FC<{ x: number; miedo: boolean; k: number }> = ({ x, miedo, k }) => {
  const ps = [[0.5, 0.92], [0.3, 0.8], [0.72, 0.74], [0.45, 0.66], [0.25, 0.55], [0.65, 0.5], [0.4, 0.42], [0.75, 0.33], [0.3, 0.27], [0.55, 0.18], [0.35, 0.1]];
  const usa = miedo ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : [0, 3, 6, 9];
  const n = Math.round(usa.length * sv(k));
  const pt = (i: number) => [x + 40 + ps[i][0] * 330, 680 + ps[i][1] * 720];
  return <g>
    {ps.map((_, i) => { const [px, py] = pt(i), on = usa.indexOf(i) > -1 && usa.indexOf(i) < n; return <ellipse key={i} cx={px} cy={py} rx={on ? 30 : 24} ry={on ? 19 : 15} fill={on ? (miedo ? ROJO : VERDE) : "#4B5A70"} stroke={T} strokeWidth={6} />; })}
    <path d={usa.slice(0, Math.max(1, n)).map((i, j) => `${j ? "L" : "M"}${pt(i)[0]} ${pt(i)[1]}`).join(" ")} stroke={miedo ? ROJO : VERDE} strokeWidth={5} strokeDasharray="12 10" fill="none" opacity={0.7} />
  </g>;
};
/** 3 · Más lenta: dos barras que suben a la vez; la roja llega a la mitad. */
export const Tiempo: React.FC<{ x: number; miedo: boolean; k: number }> = ({ x, miedo, k }) => {
  const h = 600 * sv(k) * (miedo ? 0.5 : 1), c = miedo ? ROJO : VERDE;
  return <g>
    <rect x={x + 150} y={760} width={110} height={600} rx={20} fill="#0B1220" stroke="#2C3D57" strokeWidth={5} />
    <rect x={x + 150} y={1360 - h} width={110} height={h} rx={20} fill={c} />
    <path d={`M${x + 120} 760 h170`} stroke={AMBAR} strokeWidth={8} /><text x={x + 205} y={735} textAnchor="middle" fontFamily="Figtree" fontWeight={800} fontSize={34} fill={AMBAR}>ARRIBA</text>
  </g>;
};
