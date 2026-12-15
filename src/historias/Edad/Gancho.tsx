// 1 · Pantalla partida «68 AÑOS» (salón ✗ / pared ✓) · 2 · el nieto se va y él no se levanta sin el sofá.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Partida, Etiqueta, Chip, golpe, type P, Salon, Viejo, Nieto, Pared, tramo, Placa } from "./comun";

export const SalonF0: React.FC<{ f: number; tNieto?: number }> = ({ f, tNieto = 0 }) => (
  <AbsoluteFill><Salon><Nieto t={tNieto} /><Viejo fase={0.15 + 0.05 * Math.sin(f / 8)} cara="normal" /></Salon></AbsoluteFill>
);
export const PartidaF0: React.FC<{ f: number; octavo?: number; tNieto?: number }> = ({ f, octavo = -1, tNieto = 0 }) => (
  <AbsoluteFill>
    <Partida sellos={false} rotulos={["68 AÑOS", "68 AÑOS"]} top={300}
      izq={<SalonF0 f={f} tNieto={tNieto} />}
      der={<Pared t={0.35 + f * 0.004} z={1.35} />} />
    {octavo >= 0 && <div style={{ position: "absolute", left: 540, width: 540, top: 1260, display: "flex", justifyContent: "center", transform: `scale(${Math.min(1, octavo / 6) * (1 + 0.15 * Math.max(0, 1 - octavo / 8))})` }}>
      <div style={{ background: "#2FB36B", color: "#fff", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 96, padding: "4px 34px 12px", borderRadius: 30, border: "8px solid #050B14" }}>8a</div>
    </div>}
  </AbsoluteFill>
);

export const PPartida: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fO = pal("octavo.") ?? Math.round(d * 0.55);
  const tN = tramo(f, fO + 8, d + 20); // «El otro…»: el nieto se levanta y se va
  return <PartidaF0 f={f} octavo={f >= fO ? f - fO : -1} tNieto={tN} />;
};

// 2 · «…no se levanta del suelo sin apoyarse. Y al final, una prueba: ¿a cuál te pareces tú?»
export const PSuelo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("apoyarse.") ?? Math.round(d * 0.35), fP = pal("prueba:") ?? Math.round(d * 0.6);
  // se inclina → mano al sofá → empuja y tiembla, sin conseguirlo
  const fase = f < fA ? 0.3 + 1.7 * tramo(f, 0, fA) : 2 + 1 * Math.min(1, tramo(f, fA, fA + 18)) - 0.15 * Math.max(0, Math.sin((f - fA) / 5)) * (f > fA + 18 ? 1 : 0);
  const tiembla = f > fA + 10 ? Math.sin(f * 2.1) * 4 : 0;
  const z = 1 + 0.12 * tramo(f, 0, d);
  return (
    <AbsoluteFill style={{ transform: `scale(${z}) translateX(${-40 * tramo(f, 0, d)}px)`, transformOrigin: "60% 70%" }}>
      <AbsoluteFill style={{ transform: `translateX(${golpe(f, fA, 6)}px)` }}>
        <Salon><Nieto t={1} /><Viejo fase={fase} cara={f > fA * 0.5 ? "esfuerzo" : "normal"} tiembla={tiembla} /></Salon>
      </AbsoluteFill>
      {f >= fA - 4 && <Chip texto="no se levanta sin apoyarse" top={560} tam={58} k={(f - fA + 4) / 8} color="#E5484D" />}
      {f >= fP && <Etiqueta texto="¿A CUÁL TE PARECES?" top={300} tam={84} desde={fP} />}
    </AbsoluteFill>
  );
};
