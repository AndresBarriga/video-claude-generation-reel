// 3 · Sheftel en un desplome con su edad y grado · 4 · 1 de cada 4 se cae · 5 · rayos X: agarre, equilibrio, peso · 6 · Ian.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import { FondoInfo, INFO } from "../../piezas/kit";
import { Rayos, type Zona } from "../Fisico/Rayos";
import { Chip, Etiqueta, Foco, POSE, mix, type P, Pared, Placa, tramo, sv, VIEJO, IAN } from "./comun";

export const PSheftel: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f60 = pal("sesenta") ?? Math.round(d * 0.45), fC = pal("cadera") ?? Math.round(d * 0.75);
  const a = f < f60 ? "33 años" : "68 años", b = f < f60 ? "empieza" : "8a", dk = f < f60 ? f : f - f60;
  return (
    <AbsoluteFill>
      <Pared t={tramo(f, 0, d)} z={f < f60 ? 1.2 : 1.5} extra={(p) => f >= fC ? <Foco x={p.x} y={p.y + 4} r={46} k={(f - fC) / 6} color="#E5484D" /> : null} />
      <Placa a={a} b={b} dk={dk} color={f < f60 ? "#5A6474" : "#2FB36B"} />
      {f >= fC && <Chip texto="con la cadera operada" top={1290} tam={58} k={(f - fC) / 8} color="#E5484D" />}
    </AbsoluteFill>
  );
};

/** 4 figuras de 65+: la cuarta se cae; en «cadera», anillo rojo sobre la cadera. */
export const PCaidas: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f4 = pal("cuatro") ?? Math.round(d * 0.4), fC = pal("cadera") ?? Math.round(d * 0.7);
  const t = sv(tramo(f, f4, f4 + 12)), X = [320, 530, 730, 930], Y = 1130;
  return (
    <AbsoluteFill>
      <FondoInfo />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M60 1340 H1020" stroke="#8D95A3" strokeWidth={6} opacity={0.5} />
        {X.map((x, i) => {
          const cae = i === 0, r = cae ? -84 * t : 0, y = Y + (cae ? 175 * t : 0);
          const ang = cae ? mix(POSE.pie, { ...POSE.cae, piernaA: [60, 10], piernaB: [30, 0] }, t) : { ...POSE.pie, cabeza: Math.sin(f / 12 + i) * 4 };
          return <g key={i} opacity={i > 0 && f >= f4 ? 0.55 : 1}><Escalador x={x} y={y} quien="joe" angulos={ang} aspecto={{ ...VIEJO, chaqueta: cae && f >= f4 ? INFO.rojo : "#B9A58C", pantalon: "#8D95A3" }} s={1.5} rot={r} cara={cae && f >= f4 ? "dolor" : "normal"} /></g>;
        })}
        {f >= fC && <g opacity={Math.min(1, (f - fC) / 6)}><circle cx={X[0]} cy={Y + 175} r={56 + 6 * Math.sin(f / 3)} fill="none" stroke={INFO.rojo} strokeWidth={12} /></g>}
      </svg>
      <Etiqueta texto={f >= f4 ? "1 DE CADA 4" : "MÁS DE 65 AÑOS"} top={420} tam={110} desde={f >= f4 ? f4 : 0} />
      {f >= f4 && <Chip texto="se cae cada año" top={560} tam={60} k={(f - f4) / 8} />}
      {f >= fC && <Chip texto="95 % de las caderas rotas: por una caída" top={1420} tam={50} k={(f - fC) / 8} color="#E5484D" />}
    </AbsoluteFill>
  );
};

/** Rayos X sobre el escalador: cada cualidad al decirla. */
export const PRayos: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), w = [pal("agarre,"), pal("equilibrio"), pal("peso.")].map((v, i) => v ?? Math.round(d * (0.35 + i * 0.2)));
  const Z: Zona[][] = [["antebrazo"], ["muslo"], ["brazo", "espalda", "abdomen", "muslo", "antebrazo"]];
  const n = w.filter((v) => f >= v).length, T = ["AGARRE", "EQUILIBRIO", "LEVANTAR TU PESO"];
  return (
    <AbsoluteFill>
      <Pared t={0.5 + 0.3 * tramo(f, 0, d)} z={1.9} extra={(p, a) => n > 0 ? <Rayos p={p} a={a} zonas={Z[n - 1]} f={f} s={1} /> : null} />
      <Etiqueta texto="¿POR QUÉ ÉL NO?" top={300} tam={90} desde={-6} />
      <div style={{ position: "absolute", left: 60, top: 1180, display: "flex", flexDirection: "column", gap: 16 }}>
        {T.slice(0, n).map((t, i) => <div key={t} style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 60, color: "#fff", background: "#2FB36B", borderRadius: 40, padding: "4px 30px 10px", border: "6px solid #050B14", transform: `scale(${Math.min(1, (f - w[i]) / 5)})`, transformOrigin: "left center", alignSelf: "flex-start" }}>✓ {t}</div>)}
      </div>
    </AbsoluteFill>
  );
};

/** Ian: empezó pasados los 50; a los 68, su primer 7c. */
export const PGiro: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f50 = pal("cincuenta,") ?? Math.round(d * 0.4), fC = pal("ce.") ?? Math.round(d * 0.85);
  const a = f < f50 ? "" : f < fC - 18 ? "50+ años" : "68 años", b = f < f50 ? undefined : f < fC - 18 ? "empieza" : "7c";
  return (
    <AbsoluteFill>
      <Pared t={tramo(f, 0, d)} quien={IAN} vertical z={1.35} />
      <Etiqueta texto="NO HACE FALTA UN 8º" top={300} tam={90} desde={0} />
      {a && <Placa a={a} b={b} dk={f < fC - 18 ? f - f50 : f - fC + 18} color={b === "7c" ? "#2FB36B" : "#5A6474"} />}
    </AbsoluteFill>
  );
};
