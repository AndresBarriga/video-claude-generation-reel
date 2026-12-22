// E124 · cierre: «Mándaselo a quien siempre se revienta…» con el bocadillo «¡PILLAAA!».
// E108 · cierre: el atleta saluda y señala; bocadillo «¡A ESCALAR!» (el amigo que dice que va a empezar) y «MÁNDASELO».
// Vuelve a la barra en los últimos fotogramas para que el bucle enlace con la primera dominada.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, cl, pop, F, COL, S, SUELO, type P } from "./comun";
import { Frontal } from "./Frontal";

export const Cta: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fE = pal("revienta") ?? d - 30;
  const ola = Math.sin(f * 0.35) * 14;
  const y = SUELO - 140 * S;
  const k = f - fE + 2;
  return (
    <>
      <Svg>
        <Sala barra />
        <Frontal x={440} y={y} s={S} f={f} cara="risa" mi={{ x: 440 - 62 * S, y: y - 8 * S }} md={{ x: 440 + (120 + ola) * S, y: y - 230 * S }} />
      </Svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", transform: `scale(${pop(f + 1)})` }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 88, color: "#fff", background: COL.tinta, borderRadius: 50, padding: "10px 48px 16px", display: "flex", alignItems: "center", gap: 22 }}>MÁNDASELO <span style={{ fontSize: 80 }}>➤</span></div>
      </div>
      {k > 0 && <div style={{ position: "absolute", left: 590, top: 700, transform: `scale(${pop(k)})`, transformOrigin: "left bottom" }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 56, whiteSpace: "nowrap", color: COL.chip, background: "#fff", border: `6px solid ${COL.tinta}`, borderRadius: 40, padding: "8px 34px 14px" }}>¡PILLAAA!</div>
      </div>}
      <div style={{ position: "absolute", inset: 0, background: "#EEF1F5", opacity: interpolate(f, [d - 8, d], [0, 0.0], cl) }} />
    </>
  );
};
