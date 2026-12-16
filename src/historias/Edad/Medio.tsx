// 3 · Sheftel en un desplome con su edad y grado · 4 · 1 de cada 4 se cae · 5 · rayos X: agarre, equilibrio, peso · 6 · Ian.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import { FondoInfo, INFO } from "../../piezas/kit";
import { Rayos, type Zona } from "../Fisico/Rayos";
import { Chip, Etiqueta, Foco, POSE, mix, type P, Pared, Placa, tramo, sv, VIEJO, IAN, CAB_IAN, CAB_IAN50, CAB_VIEJO, CUERPO_VIEJO } from "./comun";

export const PSheftel: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f60 = pal("sesenta") ?? Math.round(d * 0.45), fC = pal("cadera") ?? Math.round(d * 0.75);
  const a = f < f60 ? "33 años" : "68 años", b = f < f60 ? "empieza" : "8a", dk = f < f60 ? f : f - f60;
  return (
    <AbsoluteFill>
      <Pared t={tramo(f, 0, d)} z={f < f60 ? 1.15 : 1.5} extra={(p) => f >= fC ? <Foco x={p.x} y={p.y + 4} r={46} k={(f - fC) / 6} color="#E5484D" /> : null} />
      <Etiqueta texto="LEE SHEFTEL" top={300} tam={96} desde={0} />
      <Placa a={a} b={b} dk={dk} color={f < f60 ? "#5A6474" : "#2FB36B"} />
      {f >= fC && <Chip texto="con la cadera operada" top={1290} tam={58} k={(f - fC) / 8} color="#E5484D" />}
    </AbsoluteFill>
  );
};

/** 4 figuras de 65+: la cuarta se cae; en «cadera», anillo rojo sobre la cadera. */
export const PCaidas: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f4 = pal("cuatro") ?? Math.round(d * 0.4), fC = pal("así") ?? Math.round(d * 0.7);
  const t = sv(tramo(f, f4, f4 + 12)), X = [320, 530, 730, 930], Y = 1130;
  return (
    <AbsoluteFill>
      <FondoInfo />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M60 1340 H1020" stroke="#8D95A3" strokeWidth={6} opacity={0.5} />
        {X.map((x, i) => {
          const cae = i === 0, r = cae ? -84 * t : 0, y = Y + (cae ? 175 * t : 0);
          const ang = cae ? mix(POSE.pie, { ...POSE.cae, piernaA: [60, 10], piernaB: [30, 0] }, t) : { ...POSE.pie, cabeza: Math.sin(f / 12 + i) * 4 };
          return <g key={i} opacity={i > 0 && f >= f4 ? 0.55 : 1}><Escalador x={x} y={y} quien="joe" angulos={ang} aspecto={{ ...VIEJO, chaqueta: cae && f >= f4 ? INFO.rojo : "#B9A58C", pantalon: "#8D95A3" }} s={1.5} rot={r} cara={cae && f >= f4 ? "dolor" : "normal"} Cabeza={CAB_VIEJO} cuerpo={CUERPO_VIEJO} /></g>;
        })}
        {f >= fC && <g opacity={Math.min(1, (f - fC) / 6)}><circle cx={X[0]} cy={Y + 175} r={56 + 6 * Math.sin(f / 3)} fill="none" stroke={INFO.rojo} strokeWidth={12} /></g>}
      </svg>
      <Etiqueta texto={f >= f4 ? "1 DE CADA 4" : "MÁS DE 65 AÑOS"} top={420} tam={110} desde={f >= f4 ? f4 : 0} />
      {f >= f4 && <Chip texto="se cae cada año" top={560} tam={60} k={(f - f4) / 8} />}
      {f >= fC && <Chip texto="95 % de las caderas rotas: por una caída" top={680} tam={48} k={(f - fC) / 8} color="#E5484D" />}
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
      {n <= 1 && <Pared t={0.5 + 0.05 * tramo(f, 0, d)} z={n === 1 ? 2.8 : 1.6} foco={n === 1 ? "mano" : undefined} extra={(p, a) => n === 1 ? <Rayos p={p} a={a} zonas={Z[0]} f={f} s={1} /> : null} />}
      {n === 2 && <Pared t={0.56 + 0.05 * tramo(f, w[1], d)} z={2.6} foco="pie" extra={(p, a) => <Rayos p={p} a={a} zonas={["muslo"]} f={f} s={1} />} />}
      {n === 3 && <Pared t={0.62 + 0.25 * tramo(f, w[2], d)} z={1.7} extra={(p, a) => <Rayos p={p} a={a} zonas={Z[2]} f={f} s={1} />} />}
      <Etiqueta texto="¿POR QUÉ ÉL NO?" top={300} tam={90} desde={-6} />
      <div style={{ position: "absolute", left: 60, top: 1180, display: "flex", flexDirection: "column", gap: 16 }}>
        {T.slice(0, n).map((t, i) => <div key={t} style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 60, color: "#fff", background: "#2FB36B", borderRadius: 40, padding: "4px 30px 10px", border: "6px solid #050B14", transform: `scale(${Math.min(1, (f - w[i]) / 5)})`, transformOrigin: "left center", alignSelf: "flex-start" }}>✓ {t}</div>)}
      </div>
    </AbsoluteFill>
  );
};

/** Ian: empezó pasados los 50; a los 68, su primer 7c. */
export const PGiro: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f50 = pal("cincuenta,") ?? Math.round(d * 0.4), f68 = pal("sesenta") ?? Math.round(d * 0.6);
  const a = f < f50 ? "" : f < f68 ? "50+ años" : "68 años", b = f < f50 ? undefined : f < f68 ? "empieza" : "7c";
  const roco = f < f68;
  return (
    <AbsoluteFill>
      {roco
        ? <Pared t={0.1 + 0.5 * tramo(f, 0, f68)} quien={{ ...IAN, gorro: undefined }} Cabeza={CAB_IAN50} vertical decorado="sala" cuerda={false} z={1.35} cara="normal"
            extra={(p) => <g><path d={`M${p.x + 18} ${p.y - 6} L${p.x + 42} ${p.y - 700}`} stroke="#E0B23A" strokeWidth={9} /><rect x={p.x + 12} y={p.y - 760} width={60} height={70} rx={12} fill="#2B3039" /></g>} />
        : <Pared t={0.4 + 0.5 * tramo(f, f68, d)} quien={IAN} Cabeza={CAB_IAN} vertical z={1.35} />}
      <Etiqueta texto={roco ? "IAN ELLIOTT" : "NUNCA ES TARDE"} top={300} tam={96} desde={roco ? 0 : f68} />
      {roco && f >= f50 && <Chip texto="empieza en el roco, con autoseguro" top={1120} tam={50} k={(f - f50) / 8} />}
      {a && <Placa a={a} b={b} dk={f < f68 ? f - f50 : f - f68} color={b === "7c" ? "#2FB36B" : "#5A6474"} />}
    </AbsoluteFill>
  );
};
