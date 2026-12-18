// E117 · pie de gato de lado (sin corte): pierna con calcetín, empeine con cordones (1978, cuero) o velcros (nuevo),
// rand de goma alrededor, puntera y suela. Origen = la punta de la puntera, apoyada en el canto. Escala: 1 = ~560 px de largo.
import React from "react";
import { B } from "./comun";
import { Gato } from "../Gatos/Gato";

/** Pie de gato de lado (sin radiografía): el mismo dibujo del gato de E63 pero macizo, con la pierna saliendo del
 * tobillo. Viejo = cuero con cordones y suela clara (dura); nuevo = verde azulado con velcros y goma negra. */
const L = 26.5, K = 20.4;
export const Zapato: React.FC<{ viejo: boolean; aplasta?: number; halo?: number; pierna?: boolean }> = ({ viejo, aplasta = 0, halo = 0, pierna = true }) => (
  <g transform={`scale(${K}) translate(${-(L + 0.9)} -0.3)`}>
    {pierna && <><path d="M1.4 -8.4 L-0.8 -34 L9.6 -35 L10.2 -8.9 Z" fill={viejo ? "#5B4A3A" : "#2E3440"} stroke={B.tinta} strokeWidth={0.45} strokeLinejoin="round" />
    <path d="M1.3 -8.2 L0.9 -12.6 L10.3 -13 L10.3 -8.8 Z" fill={viejo ? "#D8C7A4" : "#E3E6EA"} stroke={B.tinta} strokeWidth={0.35} />
    {viejo && <path d="M1.1 -10.6 H10.3 M1.05 -11.5 H10.3" stroke="#B9463A" strokeWidth={0.3} />}</>}
    <Gato L={L} g={0.5} aplasta={aplasta} macizo cordones={viejo} color={viejo ? B.cuero : B.nuevo} goma={viejo ? B.suelaVieja : B.goma} halo={halo > 0 ? B.verde : undefined} haloO={halo} />
  </g>
);
/** Pared de granito vertical (lado derecho) con un canto pequeño en (0, 0) y cristales; mira a la izquierda. */
export const Pared: React.FC<{ marcas?: number; polvo?: number; f: number }> = ({ marcas = 0, polvo = 0, f }) => {
  const r = (i: number, k: number) => { const v = Math.sin(i * 12.99 + k * 78.2) * 43758.5; return v - Math.floor(v); };
  return (
    <g>
      <path d="M10 -1400 L4 -6 L-14 -2 L-10 14 L22 26 L30 1400 L1200 1400 L1200 -1400 Z" fill={B.granito} stroke={B.tinta} strokeWidth={8} strokeLinejoin="round" />
      {Array.from({ length: 160 }).map((_, i) => { const x = 40 + r(i, 1) * 600, y = -1300 + r(i, 2) * 2600, s = 4 + r(i, 3) * 12; return <path key={i} d={`M${x} ${y - s} L${x + s} ${y} L${x} ${y + s * 0.8} L${x - s * 0.9} ${y} Z`} fill={i % 3 === 0 ? B.cristal : i % 3 === 1 ? "#EEF0F2" : "#C9A99A"} opacity={0.6} />; })}
      <path d="M180 -1400 Q140 -400 200 300 T170 1400" stroke="#8E877A" strokeWidth={10} fill="none" opacity={0.5} />
      <path d="M-14 -2 L22 26" stroke="#F3F5F7" strokeWidth={4} />
      {marcas > 0 && [0, 1, 2].map((i) => <path key={i} d={`M${2 + i * 8} ${30 + i * 10} q-4 ${160 * marcas} 6 ${320 * marcas}`} stroke={B.rojo} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.85} />)}
      {polvo > 0 && Array.from({ length: 8 }).map((_, i) => { const t = ((f * 0.04 + i / 8) % 1); return <circle key={i} cx={-10 - i * 6 - t * 60} cy={40 + t * 260} r={6 + i} fill="#F6F7F8" opacity={polvo * (1 - t)} />; })}
    </g>
  );
};
