// E138 · pared de dolomía al sol (de frente y de lado) con torres al fondo. Mundo en px; `cam` = centro y zoom.
import React, { useId } from "react";
import { Img, staticFile } from "remotion";
import { CAN, CANS, T } from "./Cabo";
export type Cam = { x: number; y: number; z: number };
const az = (i: number, k: number) => { const v = Math.sin(i * 12.99 + k * 78.2) * 43758.5; return v - Math.floor(v); };
export const Defs = () => (<defs>
  <linearGradient id="ci-c" x2="0" y2="1"><stop stopColor="#4C9AD4" /><stop offset=".7" stopColor="#BFE1F0" /><stop offset="1" stopColor="#F4E6CC" /></linearGradient>
</defs>);
const ROCA = staticFile("piezas/cien-roca.jpg");
/** La roca ya pintada (Textura.tsx): cubre x −1600…2100, y −1700…8300 (la mitad de abajo, en espejo). */
export const Roca: React.FC = () => <><image href={ROCA} x={-1600} y={-1700} width={3700} height={5000} preserveAspectRatio="none" /><image href={ROCA} x={-1600} y={-1700} width={3700} height={5000} preserveAspectRatio="none" transform="translate(0 6598) scale(1 -1)" /><image href={ROCA} x={-1600} y={-1700} width={3700} height={5000} preserveAspectRatio="none" transform="translate(0 -3398) scale(1 -1)" /></>;
/** Asegura que la imagen está cargada antes de fotografiar. */
export const Precarga: React.FC = () => <Img src={ROCA} style={{ position: "absolute", width: 1, height: 1, opacity: 0 }} />;
/** Torres de los Dolomitas y bosque, muy abajo. */
export const Fondo: React.FC<{ d?: number }> = ({ d = 0 }) => (<g>
  <rect width={1080} height={1920} fill="url(#ci-c)" />
  <g transform={`translate(0 ${d})`}>
    <path d="M0 980 L60 820 L110 850 L150 640 L190 690 L215 560 L262 610 L290 800 L360 850 L420 700 L452 520 L500 560 L530 760 L600 830 L660 720 L700 480 L745 540 L770 440 L820 500 L850 700 L910 780 L960 600 L1000 560 L1040 690 L1080 660 V1300 H0 Z" fill="#C79A86" />
    <path d="M150 640 L190 690 L200 900 L160 960 Z M452 520 L500 560 L505 860 L465 940 Z M770 440 L820 500 L826 820 L784 930 Z M960 600 L1000 560 L1010 860 L972 920 Z" fill="#E9C6A8" /><path d="M0 1060 Q240 960 520 1040 T1080 1000 V1500 H0 Z" fill="#7FA08F" /><path d="M0 1190 Q300 1110 620 1190 T1080 1150 V2600 H0 Z" fill="#5C8A68" />
    {Array.from({ length: 170 }, (_, i) => { const y = 1190 + az(i, 1) * 900, k = 0.35 + (y - 1190) / 700, x = az(i, 2) * 1080; return <path key={i} d={`M${x - 13 * k} ${y} L${x} ${y - 44 * k} L${x + 13 * k} ${y} Z`} fill={i % 3 ? "#3B6B50" : "#2F5A44"} />; })}
  </g></g>);
/** Repisa: canto claro arriba y sombra debajo. */
export const Canto: React.FC<{ x: number; y: number; a?: number; s?: number }> = ({ x, y, a = 60, s = 0 }) => (<g transform={`translate(${x} ${y}) rotate(${s})`} strokeLinejoin="round">
  <path d={`M${-a} 6 Q${-a * 0.5} 44 0 40 Q${a * 0.7} 40 ${a} 8 Z`} fill="#4B3B47" opacity={0.6} /><path d={`M${-a - 8} 2 Q${-a * 0.7} -13 ${-a * 0.1} -9 Q${a * 0.6} -13 ${a + 8} 0 Q${a * 0.7} 25 ${a * 0.1} 20 Q${-a * 0.6} 27 ${-a - 8} 2 Z`} fill="#FFF3DD" stroke="#6E5A5A" strokeWidth={5} /><path d={`M${-a * 0.7} 6 Q0 -2 ${a * 0.7} 5`} stroke="#fff" strokeWidth={5} opacity={0.75} fill="none" strokeLinecap="round" /></g>);
/** Pared de frente. `borde` = x del canto de la pared (a la derecha se ve el vacío). */
export const Muro: React.FC<{ cam: Cam; borde?: number; grieta?: number; cielo?: number; giro?: number; children?: React.ReactNode }> = ({ cam, borde = 2000, grieta, cielo = 0, giro = 0, children }) => {
  const b = Array.from({ length: 56 }, (_, i) => [borde + (az(i, 3) - 0.5) * 80, -1700 + i * 150] as const), id = "ci" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Defs />{borde < 1900 && <Fondo d={cielo} />}
    <g transform={`translate(540 960) rotate(${giro}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
      <clipPath id={id}><path d={`M-1600 -6000 L${borde} -6000 L${b.map((p) => p.join(" ")).join(" L")} L-1600 8300 Z`} /></clipPath>
      <g clipPath={`url(#${id})`}><Roca />
        {grieta !== undefined && (() => { const g = Array.from({ length: 48 }, (_, i) => [grieta + (az(i, 9) - 0.5) * 34, -1700 + i * 200, 13 + az(i, 10) * 13]); return <g><path d={`M${g.map((q) => `${q[0] - q[2]} ${q[1]}`).join(" L")} L${[...g].reverse().map((q) => `${q[0] + q[2]} ${q[1]}`).join(" L")} Z`} fill="#33262B" /><path d={`M${g.map((q) => `${q[0] + q[2] + 5} ${q[1]}`).join(" L")}`} stroke="#F6E2C4" strokeWidth={9} fill="none" opacity={0.8} /></g>; })()}
        {borde < 1900 && <path d={`M${b.map((p) => `${p[0] - 46} ${p[1]}`).join(" L")} L${[...b].reverse().map((p) => p.join(" ")).join(" L")} Z`} fill="#5D3F48" opacity={0.45} />}</g>
      {children}
    </g></svg>);
};
/** Primer plano de lado: zapatilla de lona con suela de cáñamo (`nuevo` = pie de gato de hoy). Origen = punta de la suela, sobre el canto. */
export const PieGrande: React.FC<{ nuevo?: boolean; ang?: number; pan?: string }> = ({ nuevo, ang = 0, pan = "#4A5262" }) => {
  const cu = nuevo ? "#D9472F" : "#EBDFC1", so = nuevo ? "#A93220" : "#CDBB92";
  return (<g transform={`rotate(${ang})`} strokeLinejoin="round" strokeLinecap="round">
    <path d={nuevo ? "M-560 -330 L-640 -1300 L-250 -1300 L-300 -330 Z" : "M-575 -330 L-650 -1300 L-230 -1300 L-290 -330 Z"} fill={nuevo ? "#D9A57C" : "#CFC5AC"} stroke={T} strokeWidth={13} />
    {nuevo ? <><path d="M-345 -360 L-300 -1300 L-250 -1300 L-300 -340 Z" fill="#B6835C" /><path d="M-690 -720 L-720 -1400 H-180 L-235 -720 Q-460 -660 -690 -720 Z" fill={pan} stroke={T} strokeWidth={13} /></> : <>{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-545 + i * 21} -350 L${-600 + i * 28} -900`} stroke="#A2977B" strokeWidth={6} />)}<path d="M-600 -330 Q-440 -290 -270 -330 L-262 -420 Q-440 -380 -610 -420 Z" fill="#DDD4BC" stroke={T} strokeWidth={11} />{[-352, -384].map((y) => <path key={y} d={`M-598 ${y} Q-440 ${y + 40} -270 ${y}`} stroke="#B9463A" strokeWidth={13} fill="none" />)}</>}
    <path d={nuevo ? "M-610 -350 Q-660 -150 -625 -30 Q-420 -70 -240 -12 Q-90 -4 4 -6 Q30 -40 -30 -110 Q-170 -210 -270 -345 Q-440 -300 -610 -350 Z" : "M-612 -350 Q-668 -180 -640 -52 H-8 Q26 -130 -50 -182 Q-190 -240 -262 -350 Q-440 -300 -612 -350 Z"} fill={cu} stroke={T} strokeWidth={14} />
    <path d={nuevo ? "M-630 -130 Q-645 -60 -625 -30 Q-420 -70 -240 -12 Q-90 -4 4 -6 Q30 -40 -30 -110 Q-130 -70 -300 -100 Q-470 -140 -630 -130 Z" : "M-646 -140 Q-430 -110 -240 -130 L-250 -52 H-640 Z"} fill={nuevo ? "#1B2230" : so} stroke={T} strokeWidth={nuevo ? 0 : 9} />
    {!nuevo && <><path d="M-200 -130 Q-60 -190 8 -110 Q16 -80 -8 -52 H-200 Z" fill={so} stroke={T} strokeWidth={9} /><path d="M-668 -58 Q-330 -34 14 -62 Q52 -34 18 6 Q-330 34 -660 10 Q-700 -24 -668 -58 Z" fill={CAN} stroke={T} strokeWidth={14} />
      {Array.from({ length: 21 }, (_, i) => <path key={i} d={`M${-640 + i * 31} ${-42 + Math.sin(i / 6) * 5} q26 14 14 42`} stroke={CANS} strokeWidth={9} fill="none" />)}<path d="M-655 -24 Q-330 0 20 -28" stroke={CANS} strokeWidth={6} fill="none" opacity={0.7} /></>}
    {[0, 1, 2, 3].map((i) => { const x = -285 + i * 62, y = -300 + i * 47; return <g key={i}><path d={`M${x - 72} ${y + 52} Q${x - 10} ${y + 4} ${x + 26} ${y - 2}`} stroke={T} strokeWidth={30} fill="none" /><path d={`M${x - 72} ${y + 52} Q${x - 10} ${y + 4} ${x + 26} ${y - 2}`} stroke={nuevo ? "#F4F1EA" : "#7B4A2A"} strokeWidth={17} fill="none" /></g>; })}
  </g>);
};
/** Pared de lado (derecha) con un canto pequeño en (0, 0). */
export const Lado: React.FC<{ children?: React.ReactNode; marcas?: number; z?: number }> = ({ children, marcas = 0, z = 1 }) => (<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Defs /><Fondo d={330} />
  <g transform={`translate(${540 + 250 * z} ${1000 + 290 * z}) scale(${z})`}><clipPath id="ci-lado"><path d="M90 -1400 L60 -900 L100 -600 L56 -300 L70 -60 L-66 -4 L-84 26 L-20 66 L40 92 L70 300 L30 640 L60 900 H500 V-1400 Z" /></clipPath>
    <g clipPath="url(#ci-lado)"><g transform="translate(300 0)"><Roca /></g><path d="M-84 26 L-20 66 L40 92 L70 300 L160 300 L130 60 L20 30 Z" fill="#5D3F48" opacity={0.5} /></g>
    <path d="M90 -1400 L60 -900 L100 -600 L56 -300 L70 -60 L-66 -4 L-84 26 L-20 66 L40 92 L70 300 L30 640 L60 900" stroke="#5A3D3A" strokeWidth={9} fill="none" strokeLinejoin="round" /><path d="M66 -58 L-64 -6 L-82 26 L-20 64 L38 90 Z" fill="#FFF3DD" opacity={0.92} /><path d="M66 -58 L-64 -6 L-82 26" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M66 -58 L-66 -4 L-84 26 L-20 66 L40 92" stroke="#5A3D3A" strokeWidth={9} fill="none" strokeLinejoin="round" />
    {children}{marcas > 0 && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={-70 - az(i, 1) * 190} cy={40 + az(i, 2) * 330 * marcas} r={6 + az(i, 3) * 13} fill={i % 2 ? "#E7CBA6" : "#A98468"} stroke={T} strokeWidth={4} />)}</g></svg>);
