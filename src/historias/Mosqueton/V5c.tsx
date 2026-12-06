// E94 v5 escena 4: escalera de tres — bien (coche, 2.000 kg) · de través (vaca, 700) · por la nariz (moto, <200) — y al caer se parte.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import type { P } from "../Kalymnos/comun";
import { Coche, Mosqueton, Taller, T, F, AMA, cl } from "./Banco";
import { Vaca } from "./Escenas";
import { Chapa, situa, enMundo, PUNTA, SENTADO, FONDO, VERDE, ROJO } from "./Cinta";

const NARANJA = "#F08A2E";
/** Moto tipo scooter, colgada de una eslinga en V (y = punto de cuelgue). */
export const Scooter: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -40 L-120 70 M0 -40 L110 60" stroke={T} strokeWidth={12} /><path d="M0 -40 L-120 70 M0 -40 L110 60" stroke="#6B7686" strokeWidth={6} />
    {[-120, 120].map((cx) => <g key={cx}><circle cx={cx} cy={190} r={52} fill="#1E2229" stroke={T} strokeWidth={8} /><circle cx={cx} cy={190} r={22} fill="#AEB7C2" stroke={T} strokeWidth={5} /></g>)}
    <path d="M-175 170 Q-180 100 -110 90 L20 90 Q40 90 50 120 L70 165 L-175 170 Z" fill="#D9342B" stroke={T} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-150 92 Q-120 60 -40 66 L-30 92 Z" fill="#2B2F36" stroke={T} strokeWidth={7} />
    <path d="M60 165 L110 40 Q116 20 138 22 L150 24" fill="none" stroke={T} strokeWidth={14} strokeLinecap="round" /><path d="M60 165 L110 40" stroke="#D9342B" strokeWidth={6} />
    <path d="M120 22 L170 14" stroke={T} strokeWidth={12} strokeLinecap="round" /><circle cx={150} cy={52} r={16} fill="#FFE08A" stroke={T} strokeWidth={6} />
    <path d="M130 150 Q170 150 172 190" stroke={T} strokeWidth={10} fill="none" />
  </g>
);

type Modo = "bien" | "traves" | "nariz";
const Col: React.FC<{ x: number; modo: Modo; k: number; roto?: number; cae?: number; children: React.ReactNode }> = ({ x, modo, k, roto = 0, cae = 0, children }) => {
  if (k <= 0) return null;
  const hy = 650, s = 0.34, rot = modo === "nariz" ? -42 : modo === "traves" ? 90 : 0;
  const p = situa(x, hy, s, rot, modo === "nariz" ? PUNTA : SENTADO), b = enMundo(p, s, rot, FONDO);
  const baja = interpolate(k, [0, 10], [-240, 0], { ...cl, easing: Easing.out(Easing.back(1.4)) }) + cae;
  return (
    <g>
      <Chapa hx={x} hy={hy} s={0.28} /><rect x={x - 26} y={548} width={52} height={20} fill="#6B7686" stroke={T} strokeWidth={5} />
      <path d={`M${b.x} ${b.y + cae} L${x} ${860 + baja}`} stroke={T} strokeWidth={14} /><path d={`M${b.x} ${b.y + cae} L${x} ${860 + baja}`} stroke="#E2561A" strokeWidth={7} />
      <g transform={`translate(0 ${cae})`}><Mosqueton x={p.x} y={p.y} s={s} rot={rot} marcas={false} abre={modo === "nariz" ? 0.3 : 0} roto={roto} /></g>
      <g transform={`translate(0 ${baja})`}>{children}</g>
    </g>
  );
};

export const MKn: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame();
  const fB = pal("Bien") ?? 0, fT = pal("través,") ?? Math.round(d * 0.15), fN = pal("nariz,") ?? Math.round(d * 0.3), fC = pal("caer,") ?? Math.round(d * 0.55), fL = pal("llega.") ?? Math.round(d * 0.9);
  const fR = fL - 6, k = Math.max(0, f - fR), cae = f >= fR ? 2 * k * k : 0, roto = f >= fR ? Math.min(1, k / 3) : 0;
  const BASE = 1600, H = 440, X = [300, 540, 780];
  const barra = (i: number, v: number, c: string, k0: number) => { const h = interpolate(f, [k0, k0 + 10], [0, H * v], { ...cl, easing: Easing.out(Easing.back(1.6)) }); return <rect x={X[i] - 85} y={BASE - h} width={170} height={h} rx={12} fill={c} stroke={T} strokeWidth={9} />; };
  const et = (i: number, t: string, c: string, k0: number, y: number, tam: number) => f < k0 ? null : <text x={X[i]} y={y} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={tam} fill={c} stroke={T} strokeWidth={9} paintOrder="stroke">{t}</text>;
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Taller luz={1} />
        <Col x={X[0]} modo="bien" k={f - fB + 4}><Coche x={X[0]} y={900} s={0.43} /></Col>
        <Col x={X[1]} modo="traves" k={f - fT + 4}><Vaca x={X[1]} y={900} s={0.5} /></Col>
        <Col x={X[2]} modo="nariz" k={f - fN + 4} roto={roto} cae={cae}><Scooter x={X[2]} y={900} s={0.56} /></Col>
        <rect x={170} y={BASE} width={740} height={14} fill="#1C1F25" />
        {f >= fB && barra(0, 1, VERDE, fB)}{f >= fT && barra(1, 0.35, AMA, fT)}{f >= fN && barra(2, 0.1, ROJO, fN)}
        {et(0, "BIEN", VERDE, fB, 1080, 44)}{et(1, "DE TRAVÉS", AMA, fT, 1080, 44)}{et(2, "NARIZ", ROJO, fN, 1080, 44)}
        {et(0, "2.000 kg", VERDE, fB, BASE + 76, 50)}{et(1, "700 kg", AMA, fT, BASE + 76, 50)}{et(2, "< 200 kg", ROJO, fN, BASE + 76, 50)}
        {f >= fC - 2 && <path d={`M690 ${BASE - H * 0.1 - 60} L880 ${BASE - H * 0.1 - 70}`} stroke={NARANJA} strokeWidth={10} strokeDasharray="24 14" />}
      </svg>
      {f >= fC - 2 && <div style={{ position: "absolute", top: 1702, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 46, color: NARANJA, WebkitTextStroke: `8px ${T}`, paintOrder: "stroke" }}>AL CAER: VARIAS VECES TU PESO</div>}
      {f >= fR && <div style={{ position: "absolute", top: 1280, left: 620, width: 340, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 72, color: ROJO, WebkitTextStroke: `9px ${T}`, paintOrder: "stroke" }}>SE PARTE ✕</div>}
    </AbsoluteFill>
  );
};
