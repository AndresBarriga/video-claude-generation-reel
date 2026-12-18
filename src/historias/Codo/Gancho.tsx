// 1 · F0: estira el antebrazo contra la pared, codo rojo · 2 · revisión de 34 estudios: medidor de RIESGO sobre el codo que no baja
// ni al estirar ni al calentar (círculos de brazo); personitas hasta 10.049 · 3 · dos cosas que sí, «la segunda».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { EscenaF0 } from "./F0";
import { type P, Caja, Pildora, FondoInfo, golpe, tramo, sv, K } from "./comun";

/** Tres planos en ~4 s, cortados con la voz: «Calientas» (círculos) · «estiras» (contra la pared) · «codo… igual» (zoom al codo + golpe). */
export const PGancho: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fE = pal("estiras") ?? 22, fC = pal("codo") ?? 60, fI = pal("igual.") ?? 80;
  if (f < fE) return <EscenaF0 f={f} circulos={1} rotulo="CALIENTAS… Y DUELE IGUAL" rotuloK={(f + 8) / 6} />;
  if (f < fC) return <EscenaF0 f={f} rotulo="ESTIRAS… Y DUELE IGUAL" rotuloK={(f - fE + 2) / 5} z={1 + 0.06 * sv(tramo(f, fE, fC))} />;
  const g = golpe(f, fI, 8);
  return <div style={{ position: "absolute", inset: 0, transform: `translate(${g * 0.8}px, ${g * 0.5}px)` }}>
    <EscenaF0 f={f} rotulo={f >= fI - 2 ? "Y DUELE IGUAL" : null} rotuloK={(f - fI + 4) / 5} rotuloColor={K.rojo} z={1.06 + 0.9 * sv(tramo(f, fC, fC + 10))} />
  </div>;
};

/** Medidor vertical de RIESGO (no baja: lo que se hace no lo cambia). */
const Riesgo: React.FC<{ f: number; k: number }> = ({ f, k }) => {
  const v = 0.78 + 0.03 * Math.sin(f / 4);
  return (
    <div style={{ position: "absolute", left: 70, top: 700, width: 150, opacity: k }}>
      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 40, color: "#fff", textAlign: "center", marginBottom: 10 }}>RIESGO</div>
      <div style={{ height: 520, borderRadius: 40, background: "#1A2236", border: `8px solid ${K.tinta}`, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", bottom: 0, width: "100%", height: `${v * 100 * sv(k)}%`, background: `linear-gradient(0deg, ${K.amar}, ${K.rojo})` }} />
      </div>
    </div>
  );
};

export const PRevision: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fR = pal("revisión") ?? 4, fC = pal("calentar") ?? Math.round(d * 0.45), fE = pal("estirar") ?? Math.round(d * 0.6);
  const n = Math.round(10049 * sv(tramo(f, fR, fR + 24)));
  const circ = f >= fC && f < fE;
  return (
    <AbsoluteFill>
      <EscenaF0 f={f + 40} circulos={circ ? 1 : 0} />
      <AbsoluteFill style={{ background: "rgba(5,11,20,0.35)" }} />
      <Caja texto={`34 ESTUDIOS · ${n.toLocaleString("es-ES")} ESCALADORES`} top={500} k={(f - fR + 3) / 6} color="#fff" tinta={K.tinta} tam={50} />
      <Riesgo f={f} k={tramo(f, fR + 6, fR + 14)} />
      {f >= fC && <Pildora x={330} y={1330} texto="✗ CALENTAR" color={K.rojo} k={(f - fC) / 6} tam={60} />}
      {f >= fE && <Pildora x={760} y={1330} texto="✗ ESTIRAR" color={K.rojo} k={(f - fE) / 6} tam={60} />}
    </AbsoluteFill>
  );
};

export const PPromesa: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fD = pal("dos") ?? 8, f2 = pal("segunda") ?? Math.round(d * 0.6);
  const c = (n: number, x: number, k: number, vivo: boolean) => (
    <div style={{ position: "absolute", left: x - 110, top: 640, width: 220, height: 220, borderRadius: 110, background: vivo ? K.amar : "#1A2236", border: `12px solid ${vivo ? "#fff" : "#3A4660"}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 120, color: vivo ? K.tinta : "#8D95A3", opacity: k, transform: `scale(${(0.6 + 0.4 * sv(k)) * (vivo ? 1 + 0.08 * Math.abs(Math.sin(f / 4)) : 1)})` }}>{n}</div>);
  return (
    <AbsoluteFill>
      <FondoInfo />
      {c(1, 360, tramo(f, fD - 2, fD + 6), false)}{c(2, 720, tramo(f, fD + 2, fD + 10), f >= f2)}
      {f >= f2 && <Caja texto="LA SEGUNDA" top={940} k={(f - f2) / 6} color={K.amar} tinta={K.tinta} tam={96} />}
    </AbsoluteFill>
  );
};
