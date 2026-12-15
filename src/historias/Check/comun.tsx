// E97 «Encuentra el fallo» del asegurador: piezas comunes. Primer plano del arnés del asegurador (anillo ventral rojo,
// portamaterial a los lados), mosquetón de seguro con casquillo (franja roja si está abierto), GriGri y tubo con su dibujo grabado.
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { Mosqueton } from "../Mosqueton/Banco";
export { Gym, VS, XA } from "../Frenada/G3comun";
export { DANI_BASE as DANI, IRENE_BASE as IRENE } from "../Frenada/comun";
export const T = "#050B14", F = "Bricolage Grotesque, Figtree, sans-serif", ROJO = "#E5483B", VERDE = "#2FB36B", AMA = "#FFC83D", CUERDA = "#F07A2E";
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export type P = { e: any; d: number; pal: (w: string) => number | undefined };

const Banda: React.FC<{ d: string; w: number; c: string }> = ({ d, w, c }) => (
  <g><path d={d} fill="none" stroke={T} strokeWidth={w + 12} strokeLinecap="round" strokeLinejoin="round" /><path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" /></g>
);
export const Cuerda: React.FC<{ d: string; w?: number; corre?: number }> = ({ d, w = 44, corre = 0 }) => (
  <g><path d={d} fill="none" stroke={T} strokeWidth={w + 12} strokeLinecap="round" /><path d={d} fill="none" stroke={CUERDA} strokeWidth={w} strokeLinecap="round" />
    <path d={d} fill="none" stroke="#FFD0A8" strokeWidth={w * 0.22} strokeDasharray="30 34" strokeDashoffset={-corre} strokeLinecap="round" opacity={0.8} /></g>
);
/** Punto del anillo ventral donde se cuelga el mosquetón, y del portamaterial derecho. */
export const ANILLO = { x: 540, y: 1010 }, PORTA = { x: 830, y: 905 };
/** Zoom del primer plano: el arnés ocupa la pantalla. `z(p)` pasa un punto del arnés a pantalla. */
export const ZOOM = "translate(540 1000) scale(1.35) translate(-600 -930)";
export const z = (p: { x: number; y: number }) => ({ x: 540 + (p.x - 600) * 1.35, y: 1000 + (p.y - 930) * 1.35 });
/** Arnés del asegurador visto de frente. `rompe` 0..1 = el portamaterial derecho se parte. */
export const ArnesAseg: React.FC<{ rompe?: number }> = ({ rompe = 0 }) => (
  <g>
    <rect x={0} y={0} width={1080} height={760} fill="#2F6F66" />
    <path d="M0 760 Q540 720 1080 760 L1080 1920 L0 1920 Z" fill="#33302C" />
    {[[-1, 60], [1, 1020]].map(([s, x]) => <Banda key={s} d={`M${540 + s * 90} 1060 Q${540 + s * 280} 1150 ${x} 1360`} w={70} c="#2B3039" />)}
    <path d="M-20 690 Q540 625 1100 690 L1100 830 Q540 765 -20 830 Z" fill="#2B3039" stroke={T} strokeWidth={10} />
    <path d="M-20 705 Q540 640 1100 705" stroke="#4C566A" strokeWidth={8} fill="none" />
    {/* portamaterial: izquierdo entero; derecho, el del fallo */}
    <Banda d="M150 800 Q170 930 300 905 Q330 850 320 790" w={20} c="#7FB2E5" />
    {rompe < 0.5 ? <Banda d={`M760 790 Q750 ${910 + 40 * rompe} 830 ${905 + 30 * rompe} Q930 ${930 + 30 * rompe} 930 800`} w={20} c="#7FB2E5" />
      : <g><Banda d="M760 790 Q752 860 770 900" w={20} c="#7FB2E5" /><Banda d="M930 800 Q935 870 905 915" w={20} c="#7FB2E5" /></g>}
    {/* anillo ventral rojo entre cinturón y perneras */}
    <Banda d="M490 790 Q470 960 540 1025 Q610 960 590 790" w={34} c="#C0392B" />
    <Banda d="M460 1060 Q540 1020 620 1060" w={44} c="#2B3039" />
  </g>
);
/** Mosquetón de seguro. `abierto` 0..1: el casquillo baja y deja ver la franja roja. */
export const Seguro: React.FC<{ x: number; y: number; s?: number; rot?: number; abierto?: number; abre?: number }> = ({ x, y, s = 0.7, rot = 0, abierto = 0, abre = 0 }) => (
  <g>
    <Mosqueton x={x} y={y} s={s} rot={rot} marcas={false} color="#D08A2E" abre={abre} />
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={abre > 0.05 ? 0 : 1}>
      {abierto > 0 && <rect x={62} y={-116} width={30} height={40} rx={6} fill={ROJO} stroke={T} strokeWidth={6} />}
      <rect x={58} y={-112 + 60 * abierto} width={40} height={74} rx={12} fill="#B9C0C8" stroke={T} strokeWidth={8} />
      <path d={`M64 ${-96 + 60 * abierto} h28 M64 ${-80 + 60 * abierto} h28 M64 ${-64 + 60 * abierto} h28`} stroke="#6B7686" strokeWidth={5} />
    </g>
  </g>
);
/** GriGri simplificado: placa gris, leva negra, dibujo grabado (escalador arriba, mano abajo). `reves`: la cuerda entra al revés. */
export const Grigri: React.FC<{ x: number; y: number; s?: number; reves?: boolean; corre?: number; marca?: number }> = ({ x, y, s = 1, reves = false, corre = 0, marca = 0 }) => {
  const arriba = "M-40 -170 L-40 -520", abajo = "M70 150 Q90 360 60 640";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Cuerda d={reves ? abajo : arriba} corre={corre} /><Cuerda d={reves ? arriba : abajo} corre={-corre} />
      <path d="M-120 -170 Q-150 40 -60 150 Q30 210 110 140 Q150 60 120 -150 Q100 -210 0 -210 Q-110 -210 -120 -170 Z" fill="#9AA6B4" stroke={T} strokeWidth={10} />
      <path d="M-90 -150 Q-110 20 -40 120" stroke="#C9D1D8" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M100 -120 L190 -230" stroke={T} strokeWidth={40} strokeLinecap="round" /><path d="M100 -120 L190 -230" stroke="#2B2F36" strokeWidth={26} strokeLinecap="round" />
      <circle cx={-20} cy={-150} r={30} fill="#3A3F48" stroke={T} strokeWidth={8} />
      {/* dibujo grabado */}
      <g stroke={T} strokeWidth={6} fill="none" strokeLinecap="round">
        <circle cx={-40} cy={-120} r={11} /><path d="M-40 -108 v28 M-56 -98 h32 M-40 -80 l-12 20 M-40 -80 l12 20" />
        <path d="M44 40 q-14 -40 10 -50 q20 -6 22 22 q12 -8 16 8 v30 q-10 26 -34 22 z" />
      </g>
      {marca > 0 && <g opacity={marca}><circle cx={-40} cy={-100} r={48} stroke={reves ? ROJO : VERDE} strokeWidth={10} fill="none" /><circle cx={64} cy={30} r={52} stroke={reves ? ROJO : VERDE} strokeWidth={10} fill="none" /></g>}
    </g>
  );
};
/** Cuenta atrás grande con anillo que se vacía. */
export const Cuenta: React.FC<{ f: number; f0: number; dur: number }> = ({ f, f0, dur }) => {
  if (f < f0 || f > f0 + dur) return null;
  const k = (f - f0) / dur, n = Math.ceil((1 - k) * (dur / 30) + 0.001);
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <circle cx={540} cy={1560} r={110} fill="rgba(5,11,20,0.75)" />
      <circle cx={540} cy={1560} r={110} fill="none" stroke={AMA} strokeWidth={16} strokeDasharray={`${691 * (1 - k)} 691`} transform="rotate(-90 540 1560)" />
      <text x={540} y={1600} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={120} fill="#fff">{n}</text>
    </svg>
  );
};
/** Barra de rondas 1/3 · 2/3 · 3/3 arriba (debajo de los subtítulos). */
export const Rondas: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: "absolute", top: 470, left: 240, width: 600, display: "flex", gap: 16 }}>
    {[1, 2, 3].map((i) => <div key={i} style={{ flex: 1, height: 22, borderRadius: 11, border: `5px solid ${T}`, background: i <= n ? AMA : "rgba(255,255,255,0.35)" }} />)}
  </div>
);
export const Rotulo: React.FC<{ t: string; top: number; k: number; c?: string; tam?: number }> = ({ t, top, k, c = "#fff", tam = 64 }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: tam, color: c, WebkitTextStroke: `9px ${T}`, paintOrder: "stroke", transform: `scale(${interpolate(k, [0, 5], [0.6, 1], cl)})` }}>{t}</div>
);
export const Diana: React.FC<{ x: number; y: number; r?: number; c?: string; k: number }> = ({ x, y, r = 110, c = ROJO, k }) => k <= 0 ? null : (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <circle cx={x} cy={y} r={r * interpolate(k, [0, 6], [2, 1], cl)} fill="none" stroke={c} strokeWidth={14} opacity={interpolate(k, [0, 6], [0, 1], cl)} />
    <circle cx={x} cy={y} r={r * 0.6} fill="none" stroke={c} strokeWidth={8} strokeDasharray="20 14" opacity={interpolate(k, [3, 9], [0, 1], cl)} />
  </svg>
);
export const Fondo: React.FC<{ c?: string; children: React.ReactNode }> = ({ c = "#2B2F36", children }) => <AbsoluteFill style={{ background: c }}>{children}</AbsoluteFill>;
