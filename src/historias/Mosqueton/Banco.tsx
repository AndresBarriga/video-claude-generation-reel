// Banco de pruebas: taller con pórtico amarillo, cartel LOAD TEST, mosquetón grande anodizado, carga colgando y manómetro.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import type { P } from "../Kalymnos/comun";

export const T = "#14161B", AMA = "#F2B632", F = "Bricolage Grotesque";
export const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const pop = (k: number) => (k <= 0 ? 0 : k > 10 ? 1 : 1 + Math.sin((k / 10) * Math.PI) * 0.15 * (1 - k / 10) - (1 - Math.min(1, k / 5)) * 0.4);

/** Mosquetón asimétrico (D) en coordenadas locales: lomo a la izquierda, gatillo a la derecha. `abre` 0–1 abre el gatillo. */
const LOMO = "M-18 -150 C-70 -150 -92 -118 -92 -70 L-92 96 C-92 140 -62 162 -18 162 L36 162 C78 162 100 136 96 96";
const NARIZ = "M70 -116 C60 -146 30 -158 -18 -150";
export const Mosqueton: React.FC<{ x: number; y: number; s?: number; rot?: number; color?: string; abre?: number; roto?: number; marcas?: boolean }> = ({ x, y, s = 1, rot = 0, color = "#E8622A", abre = 0, roto = 0, marcas = true }) => {
  const gA = -abre * 32;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {[LOMO, NARIZ].map((d, i) => <g key={i} transform={roto > 0 && i === 1 ? `translate(${roto * 40} ${-roto * 60}) rotate(${roto * 40} 20 -140)` : undefined}>
        <path d={d} fill="none" stroke={T} strokeWidth={46} strokeLinecap="round" />
        <path d={d} fill="none" stroke={color} strokeWidth={32} strokeLinecap="round" />
        <path d={d} fill="none" stroke="#000" strokeWidth={10} strokeLinecap="round" opacity={0.18} transform="translate(5 5)" />
        <path d={d} fill="none" stroke="#FFD9C2" strokeWidth={7} strokeLinecap="round" opacity={0.9} transform="translate(-6 -4)" />
      </g>)}
      {/* gatillo: pivota abajo a la derecha */}
      <g transform={`rotate(${gA} 96 96)`}>
        <path d="M96 96 L70 -112" stroke={T} strokeWidth={24} strokeLinecap="round" />
        <path d="M96 96 L70 -112" stroke="#C9D1D8" strokeWidth={13} strokeLinecap="round" />
        <path d="M93 70 L74 -86" stroke="#F4F7FA" strokeWidth={4} strokeLinecap="round" />
      </g>
      {marcas && <g transform="translate(-92 0) rotate(-90)"><text x={0} y={7} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={22} fill="#FFE6D6" letterSpacing={1}>↕24kN  ↔7  ⊂7</text></g>}
    </g>
  );
};

/** Taller: pared de bloques, cartel LOAD TEST, rayas de peligro, pórtico amarillo y gancho. */
export const Taller: React.FC<{ luz: number }> = ({ luz }) => (
  <g>
    <rect width={1080} height={1920} fill="#3A3F48" />
    {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 7 }).map((_, c) => <rect key={`${r}-${c}`} x={(r % 2) * -90 + c * 180 + 4} y={r * 90 + 4} width={172} height={82} rx={6} fill={(r + c) % 3 ? "#434955" : "#40454F"} />))}
    <rect display="none" x={300} y={360} width={480} height={110} rx={18} fill="#1C1F25" stroke={AMA} strokeWidth={8} opacity={0.95} />
    <text x={540} y={438} display="none" textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill={AMA} opacity={0.6 + 0.4 * luz} letterSpacing={6}>LOAD TEST</text>
    {[120, 960].map((x) => <g key={x}><rect x={x - 34} y={500} width={68} height={1300} fill={AMA} stroke={T} strokeWidth={8} />{Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M${x - 34} ${560 + i * 100} l68 -40`} stroke={T} strokeWidth={12} />)}</g>)}
    <rect x={80} y={480} width={920} height={70} fill={AMA} stroke={T} strokeWidth={8} />
    <rect x={0} y={1780} width={1080} height={140} fill="#2A2D33" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M${i * 100} 1780 l60 0 l-40 40 l-60 0 Z`} fill={AMA} />)}
  </g>
);

/** Coche plano de perfil, colgado de una eslinga en V. */
export const Coche: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -40 L-210 80 M0 -40 L210 80" stroke={T} strokeWidth={14} /><path d="M0 -40 L-210 80 M0 -40 L210 80" stroke="#6B7686" strokeWidth={7} />
    <path d="M-260 170 L-250 120 Q-240 92 -200 90 L-130 88 L-80 30 Q-66 14 -40 14 L90 14 Q118 14 134 34 L182 88 L240 96 Q270 102 272 134 L272 170 Z" fill="#2F6FD6" stroke={T} strokeWidth={9} strokeLinejoin="round" />
    <path d="M-64 36 L-24 36 L-24 86 L-118 86 Z M6 36 L96 36 L144 86 L6 86 Z" fill="#BFE3F7" stroke={T} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-250 130 L272 130" stroke="#5B93EA" strokeWidth={8} />
    {[-160, 170].map((cx) => <g key={cx}><circle cx={cx} cy={172} r={50} fill="#1E2229" stroke={T} strokeWidth={8} /><circle cx={cx} cy={172} r={22} fill="#AEB7C2" /></g>)}
    <rect x={246} y={110} width={26} height={16} rx={4} fill="#FFE08A" />
  </g>
);

/** Moto plana de perfil (≈ 230 kg). */
export const Moto: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 -40 L-110 60 M0 -40 L110 60" stroke={T} strokeWidth={12} /><path d="M0 -40 L-110 60 M0 -40 L110 60" stroke="#6B7686" strokeWidth={6} />
    {[-120, 130].map((cx) => <g key={cx}><circle cx={cx} cy={170} r={62} fill="#1E2229" stroke={T} strokeWidth={8} /><circle cx={cx} cy={170} r={26} fill="#AEB7C2" /></g>)}
    <path d="M-120 170 L-30 90 L70 90 L130 170 M-40 92 L-60 50 L40 50 L80 92" fill="none" stroke={T} strokeWidth={14} strokeLinejoin="round" />
    <path d="M-60 60 Q0 20 70 56 L60 92 L-40 92 Z" fill="#D9342B" stroke={T} strokeWidth={8} />
    <path d="M70 56 L110 20 L130 26" stroke={T} strokeWidth={10} fill="none" />
  </g>
);

/** Manómetro: esfera con escala en kg y aguja. */
export const Reloj: React.FC<{ x: number; y: number; kg: number; max: number; rojo?: boolean }> = ({ x, y, kg, max, rojo }) => {
  const a = -120 + 240 * Math.min(1, kg / max);
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={150} fill="#F5F1E6" stroke={T} strokeWidth={12} />
      <path d={`M${150 * Math.cos((-30 * Math.PI) / 180) * 0.82} ${150 * Math.sin((-30 * Math.PI) / 180) * 0.82} A123 123 0 0 1 ${123 * Math.cos((30 * Math.PI) / 180)} ${123 * Math.sin((30 * Math.PI) / 180)}`} stroke="#E5483B" strokeWidth={16} fill="none" transform="rotate(-90)" />
      {Array.from({ length: 13 }).map((_, i) => { const t = ((-120 + i * 20 - 90) * Math.PI) / 180; return <path key={i} d={`M${Math.cos(t) * 108} ${Math.sin(t) * 108} L${Math.cos(t) * 128} ${Math.sin(t) * 128}`} stroke={T} strokeWidth={i % 3 ? 4 : 8} />; })}
      <g transform={`rotate(${a})`}><path d="M-8 0 L0 -118 L8 0 Z" fill={rojo ? "#E5483B" : T} /></g>
      <circle r={16} fill={T} />
      <text y={70} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={44} fill={rojo ? "#E5483B" : T}>{Math.round(kg).toLocaleString("es-ES")} kg</text>
    </g>
  );
};

/** Diana (anillo pulsante) sobre el punto donde tira la carga. */
export const Diana: React.FC<{ x: number; y: number; f: number; color?: string }> = ({ x, y, f, color = AMA }) => (
  <g transform={`translate(${x} ${y})`}><circle r={46 + 6 * Math.sin(f / 4)} fill="none" stroke={color} strokeWidth={10} /><circle r={70 + 10 * Math.sin(f / 4)} fill="none" stroke={color} strokeWidth={5} opacity={0.5} /></g>
);

export const Rotulo: React.FC<{ t: string; top: number; k: number; color?: string; tam?: number }> = ({ t, top, k, color = "#fff", tam = 64 }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top, width: 1080, textAlign: "center", transform: `scale(${pop(k)})`, fontFamily: F, fontWeight: 900, fontSize: tam, color, WebkitTextStroke: `9px ${T}`, paintOrder: "stroke" }}>{t}</div>
);

/** 1 · Un coche colgado de un mosquetón sano: sube la carga, la aguja llega a ~2.000 kg y no pasa nada. */
export const MCoche: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  const sube = interpolate(f, [0, 26], [380, 0], { ...cl, easing: Easing.out(Easing.back(1.4)) });
  const kg = interpolate(f, [4, 40], [0, 2040], { ...cl, easing: Easing.out(Easing.cubic) });
  const sway = Math.sin(f / 9) * 2.5 * Math.min(1, f / 30), tiembla = f > 22 && f < 34 ? Math.sin(f * 3) * 3 : 0;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Taller luz={0.5 + 0.5 * Math.sin(f / 6)} />
        <g transform={`translate(${tiembla} 0)`}>
          <path d="M540 550 L540 640" stroke={T} strokeWidth={22} /><path d="M540 550 L540 640" stroke="#9AA3AE" strokeWidth={12} />
          <path d="M520 640 Q500 700 540 720 Q580 700 560 660" stroke={T} strokeWidth={26} fill="none" /><path d="M520 640 Q500 700 540 720 Q580 700 560 660" stroke="#C9D1D8" strokeWidth={14} fill="none" />
          <g transform={`rotate(${sway} 540 720)`}>
            <Mosqueton x={540} y={870} s={0.95} />
            <path d={`M520 1020 L540 ${1060 + sube * 0.3}`} stroke={T} strokeWidth={20} />
            <Coche x={540} y={1150 + sube} s={1.05} />
          </g>
        </g>
        <Diana x={452} y={870} f={f} />
        <g transform="translate(860 1520) scale(0.8)"><Reloj x={0} y={0} kg={kg} max={2400} /></g>
      </svg>
      <Rotulo t="≈ 2.000 KG" top={1310} k={f - 34} color="#FFC83D" tam={96} />
      <Rotulo t="CERRADO Y POR EL LOMO ✓" top={1480} k={f - 44} tam={48} />
      {void d}
    </AbsoluteFill>
  );
};

/** 2 · Por la punta en la chapa: una moto (≈230 kg) y el mosquetón se parte por arriba del lomo. */
export const MPunta: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), fR = 46;
  const kg = interpolate(f, [6, fR], [0, 227], cl), roto = interpolate(f, [fR, fR + 10], [0, 1], cl);
  const cae = f > fR ? 1.4 * (f - fR) ** 2 : 0, sh = f >= fR && f < fR + 10 ? Math.sin(f * 3) * 14 : 0;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform={`translate(${sh} 0)`}>
          <Taller luz={0.5} />
          {/* chapa atornillada en una placa de roca */}
          <rect x={360} y={560} width={360} height={260} rx={30} fill="#B7A68C" stroke={T} strokeWidth={8} />
          <path d="M520 600 L560 600 Q590 600 590 630 L590 720 Q590 760 556 760 L524 760 Q490 760 490 720 L490 630 Q490 600 520 600 Z" fill="#C9D1D8" stroke={T} strokeWidth={8} />
          <circle cx={540} cy={640} r={18} fill="#8A96A3" stroke={T} strokeWidth={6} /><circle cx={540} cy={720} r={22} fill="#3A3F48" stroke={T} strokeWidth={6} />
          {/* mosquetón enganchado por la NARIZ en el agujero de la chapa (girado, gatillo apoyado) */}
          <g transform={`translate(0 ${cae})`}>
            <Mosqueton x={610} y={850} s={0.85} rot={-38} abre={0.35} roto={roto} />
            {f > fR && <g transform={`translate(0 ${cae})`}><Moto x={560} y={1130} s={1} rot={(f - fR) * 2} /></g>}
            {f <= fR && <Moto x={560} y={1130} s={1} rot={Math.sin(f / 7) * 2} />}
            <path d="M560 1000 L575 1090" stroke={T} strokeWidth={16} />
          </g>
          {f >= fR && f < fR + 8 && <g transform="translate(560 700)">{Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2, r = 40 + (f - fR) * 16; return <path key={i} d={`M${Math.cos(a) * r * 0.5} ${Math.sin(a) * r * 0.5} L${Math.cos(a) * r} ${Math.sin(a) * r}`} stroke="#FFE08A" strokeWidth={8} strokeLinecap="round" />; })}</g>}
        </g>
        {f < fR && <Diana x={556} y={705} f={f} color="#E5483B" />}
        <g transform="translate(860 1520) scale(0.8)"><Reloj x={0} y={0} kg={kg} max={2400} rojo={f >= fR} /></g>
      </svg>
      <Rotulo t="POR LA PUNTA" top={1290} k={f - 4} color="#FF7A6B" tam={86} />
      {f >= fR && <Rotulo t="< 230 KG: SE PARTE" top={1410} k={f - fR} color="#FFC83D" tam={74} />}
      {void d}
    </AbsoluteFill>
  );
};

/** 1b · Plano de revelación: empieza en macro sobre el mosquetón en tensión (cruje, diana en el lomo, aguja subiendo)
 *  y la cámara se aleja hasta descubrir que lo que cuelga es un coche. */
export const MCoche2: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 10, 46], [3.0, 3.0, 1.0], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const kg = interpolate(f, [0, 30], [1200, 2040], { ...cl, easing: Easing.out(Easing.cubic) });
  const tension = f < 46 ? Math.sin(f * 2.2) * 1.2 : 0, sway = Math.sin(f / 9) * 2;
  const cx = 540, cy = interpolate(f, [10, 46], [870, 1000], cl);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>
          <Taller luz={0.5 + 0.5 * Math.sin(f / 6)} />
          <path d="M540 550 L540 640" stroke={T} strokeWidth={22} /><path d="M540 550 L540 640" stroke="#9AA3AE" strokeWidth={12} />
          <path d="M520 640 Q500 700 540 720 Q580 700 560 660" stroke={T} strokeWidth={26} fill="none" /><path d="M520 640 Q500 700 540 720 Q580 700 560 660" stroke="#C9D1D8" strokeWidth={14} fill="none" />
          <g transform={`rotate(${sway + tension} 540 720)`}>
            <g transform="translate(540 870) scale(1 1.025) translate(-540 -870)"><Mosqueton x={540} y={870} s={0.95} /></g>
            {f < 40 && [0, 1, 2].map((i) => <path key={i} d={`M${600 + i * 14} ${800 + i * 30} l18 -8`} stroke="#FFE08A" strokeWidth={4} opacity={0.5 + 0.5 * Math.sin(f + i)} />)}
            <path d="M520 1020 L540 1060" stroke={T} strokeWidth={20} />
            <Coche x={540} y={1150} s={1.05} />
          </g>
          <Diana x={452} y={870} f={f} />
        </g>
        <g transform="translate(870 1530) scale(0.85)"><Reloj x={0} y={0} kg={kg} max={2400} /></g>
      </svg>
      <Rotulo t="¿QUÉ CUELGA DE AQUÍ?" top={1500} k={f < 30 ? f + 4 : 0} tam={60} />
      <Rotulo t="UN COCHE." top={1360} k={f - 44} color="#FFC83D" tam={110} />
      {void d}
    </AbsoluteFill>
  );
};
