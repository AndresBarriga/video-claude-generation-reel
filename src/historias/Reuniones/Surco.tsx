// E93 · plano cerrado del surco: la cuerda cae sobre la anilla en forma de «n» (un cabo por detrás y otro por delante) y sierra el filo.
// Coordenadas de mundo: anilla en (540,860) con escala 2; el surco queda en (540, SY).
import React from "react";
import { Hilo, Anilla, FIBRAS_X } from "./comun";

export const SY = 1058;
type Q = { f: number; rope?: boolean; sierra?: boolean; fall?: number; w?: number; children?: React.ReactNode };
export const SurcoCerca: React.FC<Q> = ({ f, rope = true, sierra = true, fall = 0, w = 66, children }) => {
  const xa = 540 + (sierra && fall <= 0 ? Math.sin(f * 1.1) * 26 : 0), ya = SY - w / 2 - 4, dy = 1000 * Math.pow(Math.min(1, fall), 2);
  const atras = `M${xa} ${ya} Q${xa + 50} ${ya - 4} ${xa + 66} ${ya + 70} L${xa + 190} ${SY + 720}`, delante = `M${xa} ${ya} Q${xa - 50} ${ya - 4} ${xa - 66} ${ya + 70} L${xa - 190} ${SY + 720}`;
  return (
    <g>
      {rope && <g transform={`translate(0 ${dy})`}><Hilo d={atras} w={w} /></g>}
      <g transform="translate(540 860) scale(2)"><Anilla x={0} y={0} r={120} mal={1} chapa={false} /></g>
      {children}
      {rope && <g transform={`translate(0 ${dy})`}><Hilo d={delante} w={w} /></g>}
      {rope && sierra && fall <= 0 && FIBRAS_X.map(([dx, dy2], i) => <path key={i} d={`M${xa + dx * 3} ${ya + 20} l${dx * 1.4} ${dy2 * 2 + 12}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f + i)} />)}
      {fall > 0 && FIBRAS_X.map(([dx, dy2], i) => <path key={i} d={`M${540 + dx * 3} ${SY - 20 + dy2} l${dx * 2.2} ${-18 - Math.abs(dy2)}`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />)}
    </g>
  );
};
