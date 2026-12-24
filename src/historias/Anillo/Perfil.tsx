// E139 · el enganche, de perfil y en 2D: el dedo pasa por encima del reborde; el anillo, no. `tira` 0–1 = el peso tira y el anillo se ladea y arruga la piel.
import React from "react";
import { CO, NOVATO, ORO, T } from "./mundo2d";
type Pt = [number, number, number]; // x, y, radio
const M = NOVATO, L = (a: number, b: number, t: number) => a + (b - a) * t;
/** Curva suave por los puntos, con radio variable. */
const curva = (q: Pt[], n = 14): Pt[] => { const o: Pt[] = []; for (let i = 0; i < q.length - 1; i++) { const a = q[Math.max(0, i - 1)], b = q[i], c = q[i + 1], d = q[Math.min(q.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const t = j / n; o.push([0, 1, 2].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)) as Pt); } } o.push(q[q.length - 1]); return o; };
const nor = (e: Pt[], i: number) => { const p = e[Math.max(0, i - 1)], q = e[Math.min(e.length - 1, i + 1)], d = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return [-(q[1] - p[1]) / d, (q[0] - p[0]) / d]; };
const banda = (e: Pt[], k0: number, k1: number, i0 = 0, i1 = e.length - 1) => { const A: string[] = [], B: string[] = []; for (let i = i0; i <= i1; i++) { const [x, y] = nor(e, i); A.push(`${e[i][0] + x * e[i][2] * k0} ${e[i][1] + y * e[i][2] * k0}`); B.push(`${e[i][0] + x * e[i][2] * k1} ${e[i][1] + y * e[i][2] * k1}`); } return `M${[...A, ...B.reverse()].join(" L")} Z`; };
const Carne: React.FC<{ e: Pt[]; c?: string; s?: string; lado?: 1 | -1 }> = ({ e, c = M.piel, s = M.pielS, lado = -1 }) => <g><path d={banda(e, 1, -1)} fill={c} /><circle cx={e[0][0]} cy={e[0][1]} r={e[0][2]} fill={c} /><circle cx={e[e.length - 1][0]} cy={e[e.length - 1][1]} r={e[e.length - 1][2]} fill={c} /><path d={banda(e, lado, lado * 0.42)} fill={s} opacity={0.62} /></g>;
export const Perfil: React.FC<{ tira?: number; marca?: boolean; dx?: number; dy?: number }> = ({ tira = 0.5, marca = true, dx = 0, dy = 0 }) => {
  const b = 26 * tira, dedo = curva([[498, 1012, 50], [476, 912, 58], [520, 806, 62], [622, 748, 66], [742, 752 + b * 0.3, 72], [856, 838 + b, 84], [922, 960 + b, 104]]), an = dedo[Math.round(14 * 3.02)], [nx, ny] = nor(dedo, 42), g = (Math.atan2(ny, nx) * 180) / Math.PI - 90 + 15 * tira;
  const detras = (q: Pt[], o: number) => <g opacity={1}><Carne e={curva(q)} c={o ? "#C08C64" : "#CB966D"} s="#9C6C49" /></g>;
  return <g transform={`translate(${dx} ${dy})`}>
    <rect x={-200} width={1480} height={1920} fill="#CFE3E0" /><path d="M-200 -300 H1280 V1920 H-200 Z" fill="#EFE0C8" /><circle cx={820} cy={700} r={620} fill="#F8EDD8" />{Array.from({ length: 9 }, (_, i) => <circle key={i} cx={360 + ((i * 263) % 800)} cy={240 + ((i * 377) % 1500)} r={5 + (i % 3) * 3} fill="#fff" opacity={0.75} />)}
    {/* pared en corte: contrachapado y pintura */}
    <rect x={-200} y={-300} width={396} height={2220} fill="#B98A57" />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={-190 + i * 56} y={-300} width={26} height={2220} fill={i % 2 ? "#A67744" : "#CDA06C"} />)}<rect x={184} y={-300} width={34} height={2220} fill={CO.pared} /><rect x={184} y={-300} width={9} height={2220} fill={CO.paredS} />
    <rect x={-60} y={1086} width={420} height={46} rx={8} fill="#8C97A4" /><rect x={-60} y={1086} width={420} height={15} rx={7} fill="#C9D2DB" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${-40 + i * 22} 1086 l12 46`} stroke="#66717E" strokeWidth={5} />)}
    {/* otros dedos, sueltos, detrás */}
    {detras([[700, 420, 44], [742, 540, 54], [806, 690, 62], [892, 850, 78], [938, 980, 96]], 1)}{detras([[930, 372, 46], [932, 510, 58], [930, 680, 68], [944, 850, 82], [960, 990, 100]], 0)}
    {[[684, 400, -19], [928, 350, 0]].map(([x, y, r], i) => <rect key={i} x={-22} y={-6} width={44} height={56} rx={20} transform={`translate(${x} ${y}) rotate(${r})`} fill="#E3BC9C" />)}
    {/* presa en corte */}
    <path d="M218 700 Q330 690 392 768 Q418 806 424 902 Q432 1078 528 1082 Q604 1080 610 972 L612 890 Q616 812 676 812 Q748 814 758 902 Q768 1090 636 1244 Q486 1400 218 1420 Z" fill={CO.morado} />
    <path d="M218 1080 Q420 1150 520 1160 Q660 1156 752 960 Q748 1110 636 1244 Q486 1400 218 1420 Z" fill={CO.moradoS} /><path d="M218 700 Q330 690 392 768 Q418 806 424 902 Q432 1078 528 1082 Q604 1080 610 972 L612 890 Q616 812 676 812 Q748 814 758 902" stroke={CO.moradoL} strokeWidth={16} fill="none" strokeLinecap="round" />
    {Array.from({ length: 18 }, (_, i) => <circle key={i} cx={270 + ((i * 97) % 380)} cy={1140 + ((i * 61) % 170)} r={4 + (i % 3) * 2} fill="#fff" opacity={0.2} />)}
    {/* antebrazo, mano y dedo del anillo */}
    <Carne e={curva([[944, 990 + b, 112], [996, 1190 + b, 122], [1030, 1360 + b, 108], [1060, 1560 + b, 122], [1090, 1960, 150]])} /><path d={banda(curva([[1052, 1640 + b, 150], [1080, 1960, 176]]), 1, -1)} fill={M.top} /><path d={banda(curva([[1050, 1622 + b, 156], [1056, 1676 + b, 158]]), 1, -1)} fill={M.topS} />
    <path d={`M${850} ${1040 + b} Q800 ${1130 + b} 838 ${1220 + b} Q880 ${1290 + b} 930 ${1262 + b} L960 ${1040 + b} Z`} fill={M.piel} /><path d={`M838 ${1100 + b} Q806 ${1160 + b} 842 ${1226 + b} Q872 ${1276 + b} 916 ${1266 + b} Q860 ${1200 + b} 864 ${1100 + b} Z`} fill={M.pielS} opacity={0.6} />
    <Carne e={dedo} lado={-1} />
    <path d="M452 950 Q440 1000 462 1046 Q486 1050 492 1012 Q478 980 482 946 Q466 934 452 950 Z" fill="#F2CDB2" />
    {[[14 * 1.95, 1], [14 * 1.62, 0.7], [14 * 5.0, 1.1]].map(([i, k], j) => { const q = dedo[Math.round(i)], [x, y] = nor(dedo, Math.round(i)); return <path key={j} d={`M${q[0] + x * q[2] * 0.98} ${q[1] + y * q[2] * 0.98} Q${q[0] + x * q[2] * 0.7 + 10} ${q[1] + y * q[2] * 0.7} ${q[0] + x * q[2] * 0.42} ${q[1] + y * q[2] * 0.42}`} stroke={M.pielS} strokeWidth={9 * k} strokeLinecap="round" fill="none" />; })}
    {/* la piel, arrugada delante del anillo */}
    {[0, 1, 2].map((j) => { const i = 40 - 3 - j * Math.round(5 - 2 * tira), q = dedo[i], [x, y] = nor(dedo, i); return <path key={j} d={`M${q[0] + x * q[2]} ${q[1] + y * q[2]} Q${q[0] + x * q[2] * 0.3 - 16} ${q[1] + y * q[2] * 0.3} ${q[0] - x * q[2] * 0.55} ${q[1] - y * q[2] * 0.55}`} stroke="#A5673F" strokeWidth={8 - j * 1.6} opacity={0.35 + 0.55 * tira} strokeLinecap="round" fill="none" />; })}
    {/* alianza, topando con la cara interior del reborde */}
    <g transform={`translate(${an[0] + 6} ${an[1] + 8}) rotate(${g})`}><rect x={-34} y={-92} width={68} height={190} rx={26} fill="#6E4300" /><rect x={-26} y={-84} width={52} height={174} rx={20} fill={ORO} /><rect x={-26} y={-84} width={17} height={174} rx={9} fill="#FFE59A" /><rect x={12} y={-80} width={12} height={166} rx={6} fill="#D9940F" /></g>
    {marca && <g strokeLinecap="round">{[[T, 34], ["#FFC83D", 17]].map(([c, w]) => [118, 160, 202].map((a) => { const r = (a * Math.PI) / 180, x = 604, y = 862; return <path key={`${c}${a}`} d={`M${x + Math.cos(r) * 46} ${y + Math.sin(r) * 46} L${x + Math.cos(r) * 116} ${y + Math.sin(r) * 116}`} stroke={c as string} strokeWidth={w as number} />; }))}</g>}
    {marca && <g transform={`translate(${L(800, 812, tira)} ${1200 + b}) rotate(-14)`}><path d="M-30 0 V170 H-76 L0 262 L76 170 H30 V0 Z" fill="#FF5A4F" stroke={T} strokeWidth={13} strokeLinejoin="round" /></g>}
  </g>;
};
