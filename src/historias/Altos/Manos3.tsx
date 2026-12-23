// E131 · manos: dorso (vista desde fuera de la pared) y de lado (perfil). `agarra` 0 = dedos estirados, 1 = enganchados en el canto.
import React from "react";
import { A } from "../Giro/Espalda";
const PIEL = `var(--e-piel, ${A.piel})`, PIELS = `var(--e-pielS, ${A.pielSombra})`, L = (a: number, b: number, t: number) => a + (b - a) * t;
type M = { p: { x: number; y: number }; ang?: number; agarra?: number; izq?: boolean; tiza?: number };
/** Origen = nudillos; los dedos van hacia −y; la muñeca queda en y = +30. */
export const ManoDorso: React.FC<M> = ({ p, ang = 0, agarra = 1, izq, tiza = 0.7 }) => {
  const e = 1 - agarra, F = [[-20, 33], [-7, 41], [6.5, 38], [19, 28]];
  return (<g transform={`translate(${p.x} ${p.y}) rotate(${ang}) scale(${izq ? -1 : 1} 1)`} strokeLinecap="round" strokeLinejoin="round" fill="none">
    {/* pulgar hacia dentro (izquierda en la mano derecha) */}
    <path d={`M-14 22 Q${-32} ${12} ${L(-33, -40, e)} ${L(-6, -8, e)}`} stroke={PIELS} strokeWidth={19} /><path d={`M-14 20 Q${-31} ${11} ${L(-33, -40, e)} ${L(-8, -10, e)}`} stroke={PIEL} strokeWidth={16} />
    <path d="M-27 2 Q-29 34 -17 40 H17 Q29 34 27 2 Q0 -10 -27 2 Z" fill={PIEL} /><path d="M27 4 Q29 34 17 40 H4 Q20 26 17 0 Z" fill={PIELS} opacity={0.5} />
    {F.map(([x, l], i) => { const a = (x * 0.35 * e * Math.PI) / 180, tx = x + Math.sin(a) * l * 1.2, ty = -L(l * 0.62, l * 1.32, e); return <g key={i}><path d={`M${x} 4 L${tx} ${ty}`} stroke={PIELS} strokeWidth={15.5} /><path d={`M${x - 0.8} 4 L${tx - 0.8} ${ty}`} stroke={PIEL} strokeWidth={13} />
      {e > 0.35 && <path d={`M${tx - 3.2} ${ty - 2.5} Q${tx - 0.6} ${ty - 7} ${tx + 2} ${ty - 2.5} V${ty + 3} H${tx - 3.2} Z`} fill="#F6DCC8" stroke="none" />}
      <path d={`M${L(x, tx, 0.55) - 4.5} ${L(4, ty, 0.55)} q4.5 -3 9 0`} stroke={PIELS} strokeWidth={2.6} opacity={0.9} /><path d={`M${x - 4} 3 q4 -4 8 0`} stroke={PIELS} strokeWidth={3} />
      {tiza > 0 && <path d={`M${tx - 1} ${ty + 8} L${tx - 0.8} ${ty}`} stroke="#fff" strokeWidth={11} opacity={0.34 * tiza} />}</g>; })}
  </g>);
};
/** De perfil, palma hacia +x (la pared). Origen = nudillos; muñeca en y = +30. `pulgar`: es la mano que enseña el pulgar. */
export const ManoLado: React.FC<M & { pulgar?: boolean }> = ({ p, ang = 0, agarra = 1, pulgar, tiza = 0.7 }) => {
  const c = agarra, D = (dx: number, dy: number, l: number) => `M${-1 + dx} ${4 + dy} Q${L(0, -3, c) + dx} ${L(-16, -20, c) + dy} ${L(4, 9, c) + dx} ${L(-28 - l, -23, c) + dy} Q${L(7, 22, c) + dx} ${L(-38 - l, -25, c) + dy} ${L(11, 24, c) + dx} ${L(-46 - l, -12, c) + dy}`;
  return (<g transform={`translate(${p.x} ${p.y}) rotate(${ang})`} strokeLinecap="round" strokeLinejoin="round" fill="none">
    {[[7, -5, 6], [4, -2, 8]].map(([x, y, l]) => <React.Fragment key={x}><path d={D(x, y, l)} stroke={PIELS} strokeWidth={20} /><path d={D(x - 0.6, y - 0.6, l)} stroke={PIEL} strokeWidth={16} opacity={0.75} /></React.Fragment>)}
    <path d="M-17 -4 Q-20 34 -14 42 H14 Q19 26 16 4 Q8 -10 -6 -11 Q-15 -11 -17 -4 Z" fill={PIEL} /><path d="M16 4 Q19 26 14 42 H3 Q12 22 7 -4 Z" fill={PIELS} opacity={0.5} />
    <path d={D(0, 2, 0)} stroke={PIELS} strokeWidth={20} /><path d={D(-0.8, 1.4, 0)} stroke={PIEL} strokeWidth={17} />
    <path d={`M${L(-7, -9, c)} ${L(-14, -14, c)} q5 -3 9 0`} stroke={PIELS} strokeWidth={2.8} /><path d="M-12 4 q6 -4 12 0" stroke={PIELS} strokeWidth={3} />
    {tiza > 0 && <path d={D(-0.8, 1.4, 0)} stroke="#fff" strokeWidth={12} opacity={0.16 * tiza} />}
    {pulgar && <><path d={`M0 27 Q16 20 ${L(19, 21, c)} ${L(-2, 2, c)}`} stroke={PIELS} strokeWidth={19} /><path d={`M0 26 Q15 19 ${L(19, 21, c)} ${L(-3, 1, c)}`} stroke={PIEL} strokeWidth={16} /></>}
  </g>);
};
