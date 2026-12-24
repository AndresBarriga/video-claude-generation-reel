// E139 · el anillo, a un bolsillo con cremallera: cae, y la cremallera se cierra.
import React from "react";
import { AbsoluteFill } from "remotion";
import { AMA, L, rebote, sv, T, tr } from "../Friend/comun";
const Aro: React.FC<{ x: number; y: number; r: number; g: number }> = ({ x, y, r, g }) => <g transform={`translate(${x} ${y}) rotate(${g})`}>
  <ellipse rx={92} ry={r} fill="none" stroke={T} strokeWidth={56} /><ellipse rx={92} ry={r} fill="none" stroke="#C98A12" strokeWidth={38} /><ellipse rx={92} ry={r} cy={-7} fill="none" stroke="#FFC23A" strokeWidth={26} /><path d={`M-80 ${-r * 0.55} Q-50 ${-r * 1.05} 0 ${-r - 9}`} stroke="#FFF1C4" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;
export const Bolsillo: React.FC<{ f: number; d: number; cae: number }> = ({ f, d, cae }) => {
  const t = tr(f, 2, cae + 5) ** 1.7, y = L(420, 1010, t), dentro = f > cae + 5, z = sv(tr(f, cae + 7, Math.min(d - 6, cae + 26))), X0 = 236, X1 = 844, x = L(X0, X1, z), abre = 60 * (1 - z), hun = f > cae + 4 && f < cae + 14 ? 10 * Math.sin((f - cae - 4) * 0.7) * (1 - (f - cae - 4) / 10) : 0, yz = 1010;
  const diente = (a: number, b: number, s: number) => Array.from({ length: Math.max(0, Math.floor((b - a) / 17)) }, (_, i) => <rect key={`${s}${a}${i}`} x={a + i * 17 + (s > 0 ? 8 : 0)} y={-6} width={10} height={13} rx={3} fill="#E9D9A6" stroke={T} strokeWidth={2} />);
  const labio = (s: number) => `M${x} ${yz} Q${(x + X1) / 2} ${yz + s * abre} ${X1} ${yz}`;
  return <AbsoluteFill style={{ background: "linear-gradient(#2F6E63, #1E4A45)" }}><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs><linearGradient id="tela" x2="0" y2="1"><stop stopColor="#F2795A" /><stop offset="1" stopColor="#C9503A" /></linearGradient><pattern id="tr" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0 H16 M0 8 H16" stroke="#8E2F22" strokeWidth={2} opacity={0.22} /></pattern></defs>
    {/* mochila */}
    <path d="M70 700 Q90 520 300 500 H780 Q990 520 1010 700 L1050 1980 H30 Z" fill="#2B8276" stroke={T} strokeWidth={14} /><path d="M70 700 Q90 520 300 500 H780 Q990 520 1010 700 L1014 790 Q540 700 66 790 Z" fill="#359B8C" stroke={T} strokeWidth={10} /><path d="M420 500 Q430 400 540 396 Q650 400 660 500" fill="none" stroke={T} strokeWidth={46} /><path d="M420 500 Q430 400 540 396 Q650 400 660 500" fill="none" stroke="#1F5F57" strokeWidth={26} />
    {[150, 930].map((q) => <path key={q} d={`M${q} 800 V1900`} stroke="#1F5F57" strokeWidth={34} />)}{[150, 930].map((q) => <path key={q} d={`M${q - 9} 800 V1900 M${q + 9} 800 V1900`} stroke="#9FD8CC" strokeWidth={3} strokeDasharray="12 10" />)}
    {/* bolsillo */}
    <g transform={`translate(0 ${hun})`}><path d="M176 960 Q180 896 244 892 H836 Q900 896 904 960 L890 1400 Q884 1470 814 1474 H266 Q196 1470 190 1400 Z" fill="url(#tela)" stroke={T} strokeWidth={14} strokeLinejoin="round" /><path d="M176 960 Q180 896 244 892 H836 Q900 896 904 960 L890 1400 Q884 1470 814 1474 H266 Q196 1470 190 1400 Z" fill="url(#tr)" /><path d="M206 1080 L216 1392 Q222 1444 272 1446 H808 Q858 1444 864 1392 L874 1080" fill="none" stroke="#FFD9CC" strokeWidth={5} strokeDasharray="16 12" /><path d="M330 1200 Q420 1250 380 1370 M700 1180 Q650 1270 720 1390" stroke="#8E2F22" strokeWidth={9} opacity={0.45} fill="none" strokeLinecap="round" />
      <clipPath id="boca"><path d={`${labio(-1)} ${labio(1).replace("M", "L")} Z M${X1} ${yz} L${x} ${yz}`} /></clipPath>
      <rect x={X0 - 26} y={yz - 30} width={X1 - X0 + 52} height={60} rx={30} fill="#23262E" stroke={T} strokeWidth={8} /><path d={`${labio(-1)} Q${(x + X1) / 2} ${yz + abre} ${x} ${yz} Z`} fill="#141B26" /></g>
    {/* el anillo entra por detrás del labio de abajo */}
    <clipPath id="fuera"><path d={`M0 0 H1080 V${yz} H${X1} Q${(x + X1) / 2} ${yz + abre} ${x} ${yz} H0 Z`} /></clipPath>
    {!dentro && <g clipPath="url(#fuera)"><Aro x={560} y={y + 60 * t} r={38 + 30 * Math.abs(Math.sin(f / 5))} g={-14 + f * 3.2} /></g>}
    <g transform={`translate(0 ${hun})`}><g transform={`translate(0 ${yz})`}>{diente(X0, x, 1)}{diente(X0, x, -1)}</g>{z < 1 && [-1, 1].map((s) => <path key={s} d={labio(s)} fill="none" stroke="#E9D9A6" strokeWidth={13} strokeDasharray="10 7" />)}
      <g transform={`translate(${x} ${yz})`}><rect x={-30} y={-27} width={62} height={54} rx={14} fill="#DDE3EA" stroke={T} strokeWidth={9} /><g transform={`rotate(${28 - 20 * z + 9 * Math.sin(f / 2)})`}><rect x={-13} y={16} width={26} height={104} rx={13} fill={AMA} stroke={T} strokeWidth={9} /><circle cy={96} r={7} fill={T} /></g></g></g>
    {z > 0.98 && <g transform={`translate(540 1250) scale(${rebote(tr(f, cae + 24, cae + 33))})`} strokeLinecap="round" strokeLinejoin="round"><circle r={78} fill="#3DD68C" stroke={T} strokeWidth={12} /><path d="M-34 4 L-8 30 L38 -26" fill="none" stroke="#fff" strokeWidth={20} /></g>}
  </svg></AbsoluteFill>;
};
