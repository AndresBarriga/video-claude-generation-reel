// s7: vuelve al plano partido del inicio (bucle) con la pregunta y el rótulo de envío.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Etiqueta, Pildora, V, type P } from "./comun";
import { spring, useVideoConfig } from "remotion";
import { Dos } from "./Dos";

/** Versión nueva (E41B): tarjeta para guardar con las cuatro ideas y el envío a quien te asegura. */
const FILAS: [string, string, string][] = [["FACTOR", "CAÍDA ÷ CUERDA", "#fff"], ["2", "LO PEOR", "#FF8E7E"], ["REUNIÓN", "CHAPA PRONTO", "#FFD27A"], ["ROCÓDROMO", "PRIMERAS CHAPAS: CORTO", "#9FD6B0"]];
const CierreB: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), fM = pal("mandaselo") ?? 40;
  const sp = (f0: number) => spring({ frame: f - f0, fps, config: { damping: 13, stiffness: 180 } });
  return (
    <AbsoluteFill style={{ background: "#050B14" }}>
      <Dos f={f} fL={0} fR={0} resetL resetR oscL={0.55} oscR={0.55} />
      <div style={{ position: "absolute", left: 70, right: 70, top: 330, transform: `rotate(-1.2deg) scale(${sp(0)})`, background: "#FBF6EC", border: "8px solid #141B26", borderRadius: 36, padding: "26px 34px", boxShadow: "0 14px 0 rgba(0,0,0,.3)" }}>
        <div style={{ fontFamily: "Figtree", fontWeight: 800, fontSize: 34, letterSpacing: 3, color: "#7E8AA0", marginBottom: 10 }}>GUÁRDALO</div>
        {FILAS.map(([a, b, c], i) => <div key={a} style={{ display: "flex", alignItems: "center", gap: 18, margin: "12px 0", opacity: Math.min(1, sp(4 + i * 5) * 1.3), transform: `translateX(${(1 - Math.min(1, sp(4 + i * 5))) * 60}px)` }}>
          <div style={{ minWidth: 310, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 42, color: "#141B26", background: c, border: "5px solid #141B26", borderRadius: 16, padding: "2px 14px", textAlign: "center" }}>{a}</div>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 44, color: "#141B26", lineHeight: 1.05 }}>{b}</div>
        </div>)}
      </div>
      {f >= fM - 2 && <Etiqueta texto="MÁNDASELO A QUIEN TE ASEGURA" desde={fM - 2} top={880} tam={66} />}
    </AbsoluteFill>
  );
};

export const Cierre: React.FC<P> = (p) => V.tarjeta ? <CierreB {...p} /> : <CierreA {...p} />;
const CierreA: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fR = (pal("seca") ?? 30);
  return (
    <AbsoluteFill style={{ background: "#050B14" }}>
      <Dos f={f} fL={0} fR={0} resetL resetR />
      <Pildora x={270} texto="TÚ" /><Pildora x={810} texto="TU COMPAÑERO" />
      {f >= fR && <Etiqueta texto="MÁNDASELO A TU CORDADA" desde={fR} top={300} tam={84} />}
    </AbsoluteFill>
  );
};
