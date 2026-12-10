// E103 · el gancho: solo el gato, ágil. Fotograma 0: ya en el aire, saltando desde un volumen; aterriza en un reguero de
// magnesio (nubecita, sin ruido) y anda dejando una fila de huellas. A «pata» la cámara lenta marca la trasera cayendo en la
// huella. A «precisión» salta al canto de un volumen alto, anda por el borde y le da un zarpazo a la cuerda que cuelga
// (gracioso), que se balancea: es la cuerda de la escaladora de la escena siguiente.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, random, Easing } from "remotion";
import { Gato, Huella, pisada, pata, L } from "./gato";

const F = "Montserrat, 'Arial Black', sans-serif", T = "#0E1116", AMA = "#FFC83D";
const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SUELO = 1290, V = 3.8;
const VOL1 = { x0: -420, x1: -120, top: SUELO - 230 }; // volumen bajo del que salta
const XL = 120; // aterrizaje
const MAG = [40, 330]; // reguero de magnesio
const BORDE = SUELO - 360; // canto del volumen alto

export type P = { pal: (w: string) => number | undefined; d: number };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Huellas: pisadas apoyadas por la delantera desde el magnesio hasta donde estaba el gato al dejar el suelo. */
const Rastro: React.FC<{ xc: number }> = ({ xc }) => {
  const out: React.ReactNode[] = [];
  for (const lado of [0, 1] as const) for (let k = -4; k < 40; k++) {
    const x = pisada(lado, k);
    if (x < MAG[0] + 30) continue;
    const dl = pata(xc + L / 2, lado), apoyada = dl.k > k || (dl.k === k && dl.apoyo);
    if (!apoyada) continue;
    const op = Math.max(0.4, 1 - Math.max(0, x - MAG[1]) / 1400);
    out.push(<Huella key={`${lado}-${k}`} x={x + 8} y={SUELO + (lado === 0 ? 12 : -8)} op={op} s={1.3} />);
  }
  return <g>{out}</g>;
};

/** Volumen de bloque (trapecio oscuro con canto claro). */
const Volumen: React.FC<{ x0: number; x1: number; top: number; c: string }> = ({ x0, x1, top, c }) => (
  <g>
    <path d={`M${x0 - 60} ${SUELO} L${x0} ${top} H${x1} L${x1 + 60} ${SUELO} Z`} fill={c} stroke={T} strokeWidth={6} />
    <path d={`M${x0} ${top} H${x1}`} stroke="#FFFFFF" strokeWidth={6} opacity={0.35} />
    {[0.25, 0.6].map((u, i) => <circle key={i} cx={lerp(x0, x1, u)} cy={lerp(top, SUELO, 0.45)} r={7} fill={T} opacity={0.6} />)}
  </g>
);

export const GHuellas: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps;
  const fZ = d - 26, zarpa = interpolate(f, [fZ, fZ + 5, fZ + 14, fZ + 20], [0, 1, 1, 0], cl);
  const fPata = pal("pata") ?? 80, fPrec = pal("precisión") ?? Math.round(d * 0.78);
  // 1 · salto inicial (fotograma 0 ya en el aire): de lo alto del volumen bajo a la colchoneta
  const fAt = 12, u1 = interpolate(f, [-8, fAt], [0, 1], cl);
  // 2 · andar por el suelo (cámara lenta en «pata»)
  const lento = (g: number) => g <= fPata - 8 ? g : g <= fPata + 40 ? fPata - 8 + (g - (fPata - 8)) * 0.35 : fPata - 8 + 48 * 0.35 + (g - fPata - 40);
  const fJ = fPrec - 10; // 3 · salto al canto del volumen alto
  const xSuelo = (g: number) => XL + Math.max(0, lento(g) - fAt) * V;
  const xJ = xSuelo(fJ), VOL2 = { x0: xJ + 210, x1: xJ + 900, top: BORDE }, u2 = interpolate(f, [fJ, fJ + 16], [0, 1], cl);
  let xc: number, suelo: number, aire = 0, rot = 0, agacha = 0;
  if (f < fAt) { // en el aire desde el volumen bajo
    xc = lerp(-260, XL, u1); suelo = lerp(VOL1.top, SUELO, u1) - Math.sin(Math.PI * u1) * 120;
    aire = Math.sin(Math.PI * Math.min(1, u1 * 1.1)); rot = interpolate(u1, [0, 0.5, 1], [-8, 6, 14]);
  } else if (f < fJ) {
    xc = xSuelo(f); suelo = SUELO; agacha = interpolate(f, [fAt, fAt + 4, fAt + 12], [0.9, 1, 0], cl) + interpolate(f, [fJ - 8, fJ], [0, 0.9], cl);
  } else if (u2 < 1) { // salto al canto
    xc = lerp(xJ, VOL2.x0 + 220, u2); suelo = lerp(SUELO, BORDE, u2) - Math.sin(Math.PI * u2) * 150;
    aire = Math.sin(Math.PI * u2); rot = interpolate(u2, [0, 0.5, 1], [-22, -6, 8]);
  } else { // por el canto, despacio, y zarpazo al final
    xc = VOL2.x0 + 220 + (f - fJ - 16) * 2.2; suelo = BORDE; agacha = interpolate(f, [fJ + 16, fJ + 20, fJ + 28], [0.8, 0.8, 0], cl);
  }
  const xRope = VOL2.x0 + 220 + (fZ - fJ - 16) * 2.2 + L / 2 + 175;
  const swing = f < fZ + 4 ? Math.sin(t * 2) * 2 : 30 * Math.exp(-(f - fZ - 4) / 30) * Math.sin((f - fZ - 4) / 4);
  const xRastro = f < fJ ? (f < fAt ? XL - 1 : xc) : xJ;
  // cámara: sigue al gato (más suave en vertical)
  const camX = xc + 30, camY = lerp(SUELO, suelo, 0.6) - 1290, z = f < fJ ? interpolate(f, [fAt, fPata], [1.5, 1.68], cl) : interpolate(f, [fJ, fJ + 20], [1.68, 1.3], cl);
  const kM = interpolate(f, [fPata - 4, fPata + 6, fPata + 40, fPata + 50], [0, 1, 1, 0], cl), trM = pata(xc - L / 2, 0), xM = pisada(0, trM.k);
  const puff = f - fAt;
  return (
    <AbsoluteFill style={{ background: "#1A1D24", overflow: "hidden" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="g-luz" cx="0.25" cy="0.45" r="0.8"><stop offset="0" stopColor="#FFB36B" stopOpacity={0.35} /><stop offset="1" stopColor="#FFB36B" stopOpacity={0} /></radialGradient>
          <linearGradient id="g-mat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2A3040" /><stop offset="1" stopColor="#141821" /></linearGradient>
          <radialGradient id="g-vin" cx="0.5" cy="0.55" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.55} /></radialGradient>
          <filter id="g-blur"><feGaussianBlur stdDeviation="18" /></filter>
        </defs>
        <g transform={`translate(540 ${1060}) scale(${z}) translate(${-camX} ${-(1290 + camY - 100)})`}>
          <g filter="url(#g-blur)">
            {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={camX - 900 + random(`bx${i}`) * 2200} cy={camY + 300 + random(`by${i}`) * 700} r={30 + random(`br${i}`) * 60} fill={["#FFCF8A", "#FF9F6B", "#8FB8FF", "#F5E6C8"][i % 4]} opacity={0.22} />)}
          </g>
          <rect x={camX - 1600} y={1120} width={3600} height={1400} fill="url(#g-mat)" />
          <path d={`M${camX - 1600} 1120 H${camX + 2000}`} stroke="#3B4256" strokeWidth={6} />
          {/* la cuerda de la escaladora (de primero): sale de quien asegura (abajo a la derecha) y sube a la primera chapa (arriba a la izquierda) */}
          {(() => { const A = { x: xRope + 700, y: SUELO - 40 }, Pm = { x: xRope + swing * 6, y: BORDE - 230 }, B = { x: xRope - 560, y: BORDE - 1500 }, C = { x: 2 * Pm.x - (A.x + B.x) / 2, y: 2 * Pm.y - (A.y + B.y) / 2 }, dd = `M${A.x} ${A.y} Q${C.x} ${C.y} ${B.x} ${B.y}`; return <g><path d={dd} stroke="#B8441E" strokeWidth={16} fill="none" strokeLinecap="round" /><path d={dd} stroke="#FF6A1F" strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray="18 10" /></g>; })()}
          <Volumen x0={VOL1.x0} x1={VOL1.x1} top={VOL1.top} c="#4A5A7A" />
          <Volumen x0={VOL2.x0} x1={VOL2.x1} top={VOL2.top} c="#6A4A7A" />
          {/* magnesio + nubecita al aterrizar */}
          <path d={`M${MAG[0]} 1300 C${MAG[0] + 60} 1266 ${MAG[1] - 60} 1270 ${MAG[1]} 1296 C${MAG[1] - 50} 1324 ${MAG[0] + 40} 1330 ${MAG[0]} 1300 Z`} fill="#EEEAE0" opacity={0.8} />
          {puff > 0 && puff < 26 && Array.from({ length: 14 }).map((_, i) => { const a = (i / 14) * Math.PI, r = puff * (4 + random(`pf${i}`) * 4); return <circle key={i} cx={XL + Math.cos(a) * r * 1.6} cy={SUELO - Math.sin(a) * r * 0.6} r={10 + puff * 0.6} fill="#F4F1EA" opacity={0.55 * (1 - puff / 26)} />; })}
          <Rastro xc={xRastro} />
          {/* sombra en el aire */}
          {aire > 0.05 && <ellipse cx={xc + 10} cy={f < fJ ? SUELO + 4 : lerp(SUELO, BORDE, u2) + 4} rx={170} ry={14} fill="#000" opacity={0.22} />}
          <Gato xc={xc} suelo={suelo} t={t} aire={aire} rot={rot} agacha={Math.min(1, agacha)} zarpa={zarpa} />
          {kM > 0 && <g opacity={kM}>
            <ellipse cx={xM + 14} cy={SUELO + 6} rx={70} ry={34} fill="none" stroke={T} strokeWidth={16} />
            <ellipse cx={xM + 14} cy={SUELO + 6} rx={70} ry={34} fill="none" stroke={AMA} strokeWidth={8} />
          </g>}
        </g>
        <rect width={1080} height={1920} fill="url(#g-luz)" style={{ mixBlendMode: "screen" }} />
        <rect width={1080} height={1920} fill="url(#g-vin)" />
      </svg>
      <div style={{ position: "absolute", top: 420, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 88, color: "#fff", WebkitTextStroke: `10px ${T}`, paintOrder: "stroke", opacity: interpolate(f, [0, 2, 62, 72], [1, 1, 1, 0], cl) }}>MÁS TÉCNICA QUE TÚ</div>
    </AbsoluteFill>
  );
};
