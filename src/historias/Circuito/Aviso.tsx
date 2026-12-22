// E124 · «¿Llevas menos de un año escalando? La regleta, más adelante. El resto, ya.» (Lattice: 6–12 meses antes de regleta fácil)
import React from "react";
import { useCurrentFrame } from "remotion";
import { Svg, Sala, pop, sale, F, COL, type P } from "./comun";
import { Mover } from "./Mover";

const LISTA = ["COLGADAS", "DOMINADAS", "ELEVACIONES", "FLEXIONES", "TRAVESÍA"];
export const Aviso: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("adelante.") ?? Math.round(d * 0.55), fY = pal("ya.") ?? d - 12;
  return (
    <>
      <Svg><Sala barra={false} /><Mover e="descanso" v={0} f={f} cara="normal" /></Svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", transform: `scale(${pop(f + 1)})` }}>
        <span style={{ fontFamily: F, fontWeight: 800, fontSize: 58, color: "#fff", background: COL.tinta, borderRadius: 40, padding: "6px 36px 12px" }}>¿MENOS DE 1 AÑO?</span>
      </div>
      <div style={{ position: "absolute", left: 120, top: 720, display: "flex", flexDirection: "column", gap: 16 }}>
        {LISTA.map((t, i) => { const reg = i === 0, k = reg ? f - fA + 2 : f - fY + 2 + i * 2; const on = k > 0;
          return <div key={t} style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: F, fontWeight: 800, fontSize: 54, color: on ? (reg ? COL.rojo : COL.verde) : COL.tinta, background: "rgba(255,255,255,.94)", borderRadius: 30, padding: "4px 30px 8px 14px", width: "fit-content", textDecoration: reg && on ? "line-through" : "none", opacity: sale((f - i * 2) / 6) }}>
            <span style={{ width: 58, height: 58, borderRadius: 30, background: on ? (reg ? COL.rojo : COL.verde) : "#C9D1DC", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40, transform: `scale(${on ? pop(k) : 1})` }}>{on ? (reg ? "✕" : "✓") : ""}</span>{t}{reg && on ? "  · MÁS ADELANTE" : ""}
          </div>; })}
      </div>
    </>
  );
};
