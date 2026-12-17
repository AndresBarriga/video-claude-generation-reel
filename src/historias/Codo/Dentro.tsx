// 4 · «escalar más difícil»: barra de grado → carrera MÚSCULO (semanas) / TENDÓN (meses) · 5 · la tele en el taco con cemento fresco.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type P, Caja, Pildora, FondoInfo, tramo, sv, K } from "./comun";

export const PCausa: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fD = pal("intensidad.") ?? Math.round(d * 0.25), fS = pal("tendón") ?? Math.round(d * 0.55), fM = pal("músculo.") ?? Math.round(d * 0.85);
  const fR = fD + 8; // empieza la carrera
  const pista = (y: number, et: string, col: string, v: number, k: number) => (
    <div style={{ position: "absolute", left: 80, right: 80, top: y, opacity: k }}>
      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 60, color: "#fff", marginBottom: 10 }}>{et}</div>
      <div style={{ height: 96, borderRadius: 48, background: "#1A2236", border: `8px solid ${K.tinta}`, overflow: "hidden" }}><div style={{ width: `${v * 100}%`, height: "100%", background: col, borderRadius: 40 }} /></div>
    </div>);
  if (f < fR) {
    const g = sv(tramo(f, 0, fD + 4));
    return (
      <AbsoluteFill>
        <FondoInfo />
        <div style={{ position: "absolute", left: 440, top: 640, width: 200, height: 780, borderRadius: 60, background: "#1A2236", border: `10px solid ${K.tinta}`, overflow: "hidden" }}>
          <div style={{ position: "absolute", bottom: 0, width: "100%", height: `${15 + 80 * g}%`, background: K.verde }} />
        </div>
        {["6a", "6c", "7a", "7b"].map((t, i) => <div key={t} style={{ position: "absolute", left: 680, top: 1330 - i * 210, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64, color: g * 4 > i ? "#fff" : "#3A4660" }}>{t}</div>)}
        {f >= fD && <Caja texto="MÁS INTENSIDAD" k={(f - fD) / 6} color={K.verde} tam={100} />}
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <FondoInfo />
      {pista(620, "MÚSCULO", K.verde, 0.9 * sv(tramo(f, fR, fS + 6)), tramo(f, fR, fR + 4))}
      {pista(940, "TENDÓN", K.amar, 0.3 * sv(tramo(f, fR + 6, d)), tramo(f, fR + 4, fR + 8))}
      <Pildora x={820} y={830} texto="MÁS RÁPIDO" color={K.verde} k={(f - fM) / 6} tam={54} />
      <Pildora x={820} y={1150} texto="MÁS LENTO" color={K.amar} k={(f - fS) / 6} tam={54} />
    </AbsoluteFill>
  );
};

export const PAnalogia: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fT = pal("tele") ?? 2, fF = pal("fresco.") ?? Math.round(d * 0.8);
  const cede = sv(tramo(f, fT, d)), cae = 70 * cede, rot = 8 * cede + Math.sin(f / 4) * 1.5 * cede;
  return (
    <AbsoluteFill style={{ background: "#CFC8BC" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 397) % 1920} r={4 + (i % 3) * 2} fill="#B8B0A3" />)}
        <ellipse cx={540} cy={760} rx={170} ry={130} fill="#7D766C" stroke="#5E584F" strokeWidth={8} />
        <ellipse cx={490} cy={712} rx={70} ry={24} fill="#A39B8F" opacity={0.7} />
        {[[-1, -1], [1, -0.6], [0.8, 0.9], [-0.9, 0.7]].map(([a, b], i) => <path key={i} d={`M540 760 l${a * 160 * cede} ${b * 130 * cede}`} stroke={K.tinta} strokeWidth={9} strokeLinecap="round" />)}
        <g transform={`translate(0 ${cae * 0.25})`}><rect x={508} y={728 + 6 * cede} width={64} height={64} rx={12} fill="#9AA3AD" stroke={K.tinta} strokeWidth={8} /><circle cx={540} cy={760 + 6 * cede} r={12} fill={K.tinta} /></g>
        <g transform={`translate(0 ${cae}) rotate(${rot} 540 760)`}>
          <path d="M540 760 L540 960" stroke={K.tinta} strokeWidth={34} strokeLinecap="round" /><path d="M540 760 L540 960" stroke="#59616C" strokeWidth={18} strokeLinecap="round" />
          <rect x={220} y={950} width={640} height={380} rx={28} fill="#1A1F27" stroke={K.tinta} strokeWidth={12} />
          <rect x={250} y={980} width={580} height={320} rx={12} fill="#3E7CC2" /><path d="M250 1220 L410 1090 L520 1180 L650 1050 L830 1220 V1300 H250 Z" fill="#5FA1E0" />
        </g>
        {cede > 0.2 && [0, 1, 2, 3].map((i) => <circle key={i} cx={480 + i * 40} cy={830 + ((f * 6 + i * 30) % 220)} r={7} fill="#8A8378" />)}
      </svg>
      <Pildora x={540} y={600} texto="CEMENTO FRESCO" color={K.amar} k={(f - fF) / 6} tam={56} />
    </AbsoluteFill>
  );
};
