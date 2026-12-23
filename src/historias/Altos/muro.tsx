// E131 · pared de rocódromo y presas, de frente.
import React from "react";
const T = "#141B26", AM = "#FFC83D";
export const SB = "drop-shadow(14px 18px 0 rgba(60,74,96,.45))";
/** Presas con volumen: canto, luz y tornillo. */
export const Presa: React.FC<{ x: number; y: number; c: string; s: string; w?: number; pie?: boolean; aro?: boolean }> = ({ x, y, c, s, w = 1, pie, aro }) => (
  <g transform={`translate(${x} ${y})`}>{aro && <><circle r={92} fill="none" stroke={AM} strokeWidth={9} opacity={0.95} /><circle r={118} fill="none" stroke={AM} strokeWidth={5} opacity={0.5} /></>}
    <g style={{ filter: SB }} transform={`scale(${w} 1)`}>{pie
      ? <><path d="M-58 -8 Q-52 -26 -20 -28 H22 Q54 -26 60 -8 Q56 26 18 34 H-20 Q-54 26 -58 -8 Z" fill={s} /><path d="M-58 -8 Q-52 -26 -20 -28 H22 Q54 -26 60 -8 Q30 4 0 4 T-58 -8 Z" fill={c} /></>
      : <><path d="M-76 -14 Q-70 -36 -30 -38 H32 Q72 -36 78 -14 Q80 34 34 54 Q0 64 -36 52 Q-80 32 -76 -14 Z" fill={s} /><path d="M-76 -14 Q-70 -36 -30 -38 H32 Q72 -36 78 -14 Q74 6 30 10 H-32 Q-72 6 -76 -14 Z" fill={c} /><path d="M-52 -22 Q-20 -30 20 -28" stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.55} fill="none" /><circle cy={30} r={8} fill={T} opacity={0.65} /></>}</g></g>);
export const Muro: React.FC = () => <g>
  <rect x={-1600} y={-1200} width={4400} height={4400} fill="#C4D0DA" />
  {[-1240, -620, 0, 620, 1240, 1860].map((x) => <path key={x} d={`M${x} -1200 V1640`} stroke="#A9B8C6" strokeWidth={7} />)}{[-520, 300, 1120].map((y) => <path key={y} d={`M-1600 ${y} H2800`} stroke="#A9B8C6" strokeWidth={7} />)}
  {Array.from({ length: 24 * 16 }, (_, i) => <circle key={i} cx={-1500 + (i % 24) * 175 + 60} cy={-1050 + Math.floor(i / 24) * 168} r={6} fill="#8FA1B2" />)}
  <g style={{ filter: SB }}><path d="M-150 1010 L40 720 L-330 760 Z" fill="#8E9FB3" /><path d="M-150 1010 L40 720 L-130 830 Z" fill="#7788A0" /><path d="M1010 330 L1330 420 L1180 90 Z" fill="#8E9FB3" /><path d="M1010 330 L1330 420 L1180 270 Z" fill="#7788A0" /></g>
  <rect x={-1600} y={1640} width={4400} height={900} fill="#2C4668" /><rect x={-1600} y={1640} width={4400} height={34} fill="#3D5F8C" />{[-900, 200, 1300].map((x) => <path key={x} d={`M${x} 1674 V2500`} stroke="#22385400" strokeWidth={8} />)}
</g>;
export const AZ = ["#4C8DDB", "#2E63A6"], NA = ["#FFC83D", "#D9971B"], RS = ["#E86A6A", "#B84848"];
