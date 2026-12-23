// E131 · el rocódromo: pared de frente, presas con volumen y colchoneta. Las demás presas de la pared van apagadas para que manden las del paso.
import React from "react";
const T = "#141B26", AM = "#FFC83D";
export const SB = "drop-shadow(12px 16px 0 rgba(60,74,96,.42))";
export const AZ = ["#4C8DDB", "#2E63A6", "#1F4A80"], NA = ["#FFC83D", "#DD9A17", "#A96F08"], RS = ["#E86A6A", "#B84848", "#8C3232"], VD = ["#5DBB87", "#3B8F63", "#286A47"], GS = ["#AEBCCB", "#8FA1B4", "#7589A0"];
export const SUELO = 1640;
/** Cazo: canto redondo con el hueco para los dedos arriba. El borde donde se agarra está en y ≈ −14. */
export const Presa: React.FC<{ x: number; y: number; c: string; s: string; o?: string; w?: number; pie?: boolean; aro?: number }> = ({ x, y, c, s, o = T, w = 1, pie, aro = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    {aro > 0 && <circle r={96} fill="none" stroke={AM} strokeWidth={9} opacity={aro} />}
    <g style={{ filter: SB }} transform={`scale(${w} 1)`}>{pie
      ? <><path d="M-54 -6 Q-50 -20 -20 -22 H22 Q50 -20 55 -6 Q52 22 18 28 H-20 Q-50 22 -54 -6 Z" fill={s} /><path d="M-54 -6 Q-50 -20 -20 -22 H22 Q50 -20 55 -6 Q30 4 0 4 T-54 -6 Z" fill={c} /><circle cy={15} r={5} fill={o} /></>
      : <><path d="M-72 -14 Q-60 -30 0 -31 Q60 -30 74 -14 L60 0 H-60 Z" fill={o} /><path d="M-76 -14 Q-40 -2 0 -2 T77 -14 Q80 12 40 24 Q0 31 -40 23 Q-80 12 -76 -14 Z" fill={s} /><path d="M-76 -14 Q-40 -2 0 -2 T77 -14 Q78 0 40 9 Q0 15 -40 8 Q-78 0 -76 -14 Z" fill={c} /><path d="M-58 -2 Q-30 6 6 6" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.5} fill="none" /><circle cy={17} r={5} fill={o} /></>}</g>
  </g>);
/** Manchas de magnesio alrededor de una presa usada. */
export const Magnesio: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} fill="#fff" opacity={0.38}><ellipse cx={-34} cy={-40} rx={34} ry={13} transform="rotate(-14)" /><ellipse cx={30} cy={-44} rx={26} ry={10} transform="rotate(10)" /><ellipse cx={4} cy={-58} rx={16} ry={7} /></g>;
const OTRAS: [number, number, number, boolean?][] = [[-250, 520, 1], [-90, 260, 0.8], [120, 150, 1.1], [330, -40, 0.9], [1040, 560, 0.9], [1060, 860, 1.1], [980, 1180, 0.8, true], [1240, 1340, 1], [-330, 1180, 1], [-160, 1420, 0.9, true], [90, 1290, 0.8, true], [700, 60, 1], [1330, 180, 1], [-420, 760, 1.1], [160, 620, 0.75, true]];
/** Pared de paneles con su rejilla de tuercas, dos volúmenes y otras vías apagadas. */
export const Muro: React.FC<{ otras?: boolean }> = ({ otras = true }) => <g>
  <defs><linearGradient id="mu-luz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#D3DDE6" /><stop offset="1" stopColor="#B7C5D2" /></linearGradient></defs>
  <rect x={-1600} y={-1200} width={4400} height={2900} fill="url(#mu-luz)" />
  {[-1240, -620, 0, 620, 1240, 1860].map((x) => <g key={x}><path d={`M${x} -1200 V1640`} stroke="#A3B3C2" strokeWidth={7} /><path d={`M${x + 6} -1200 V1640`} stroke="#E4EBF1" strokeWidth={4} /></g>)}{[-520, 300, 1120].map((y) => <g key={y}><path d={`M-1600 ${y} H2800`} stroke="#A3B3C2" strokeWidth={7} /><path d={`M-1600 ${y + 6} H2800`} stroke="#E4EBF1" strokeWidth={4} /></g>)}
  {Array.from({ length: 24 * 16 }, (_, i) => <circle key={i} cx={-1500 + (i % 24) * 175 + 60} cy={-1050 + Math.floor(i / 24) * 168} r={5.5} fill="#8497A9" />)}
  <g style={{ filter: SB }}><path d="M-150 1010 L40 720 L-330 760 Z" fill="#94A6BA" /><path d="M-150 1010 L40 720 L-130 830 Z" fill="#7788A0" /><path d="M-330 760 L-130 830 L-150 1010 Z" fill="#8597AD" /><path d="M1010 330 L1330 420 L1180 90 Z" fill="#94A6BA" /><path d="M1010 330 L1330 420 L1180 270 Z" fill="#7788A0" /></g>
  {otras && OTRAS.map(([x, y, w, p], i) => <Presa key={i} x={x} y={y} c={GS[0]} s={GS[1]} o={GS[2]} w={w * 0.8} pie={p} />)}
</g>;
export const Colchoneta: React.FC = () => <g><rect x={-1600} y={SUELO} width={4400} height={1100} fill="#2C4668" /><rect x={-1600} y={SUELO} width={4400} height={36} fill="#41648F" /><path d={`M-1600 ${SUELO + 52} H2800`} stroke="#1F3552" strokeWidth={5} strokeDasharray="26 14" />{[-900, -60, 940, 1700].map((x) => <path key={x} d={`M${x} ${SUELO + 4} V2700`} stroke="#1F3552" strokeWidth={7} />)}</g>;
