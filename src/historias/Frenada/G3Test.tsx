// E81 · escena final (29-nov). CTA: «COMENTA TEST» con una captura real del test de chapaje (paso 4/9, A/B) en un móvil; bucle al fotograma 0.
// Zona segura 430–1530 px; el móvil se ve entero y el rótulo entra antes que él.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { bucle } from "../../piezas/kit";
import { PlanoChapa } from "./G3Gancho";
import { COL, F, pop, Grande, type P } from "./G3comun";

const AB: React.FC<{ l: string; x: number }> = ({ l, x }) => (
  <div style={{ position: "absolute", left: x, bottom: 12, width: 46, height: 46, borderRadius: 23, background: COL.crema, color: COL.tinta, fontFamily: F, fontWeight: 900, fontSize: 32, display: "flex", alignItems: "center", justifyContent: "center", border: `4px solid ${COL.tinta}` }}>{l}</div>
);
export const GTest: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), e = pop(f - 6), b = bucle(f, d, 12);
  return (
    <>
      <AbsoluteFill style={{ opacity: 1 - b }}>
      <div style={{ position: "absolute", inset: 0, background: "#0E1726" }} />
      <Grande t="COMENTA TEST" top={470} k={f - 2} tam={118} />
      <div style={{ position: "absolute", top: 640, left: 0, right: 0, textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 46, color: "#fff", opacity: Math.min(1, Math.max(0, (f - 8) / 6)) }}>test de chapaje · 9 preguntas · 2 min</div>
      <div style={{ position: "absolute", left: 190, width: 700, top: 735, height: 765, borderRadius: 58, background: "#0B1220", border: "10px solid #E8EEF7", boxShadow: "0 18px 0 rgba(0,0,0,.35)", transform: `scale(${e})`, padding: "34px 30px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 36, color: "#9FB0C8" }}>4/9</div>
          <div style={{ flex: 1, height: 16, borderRadius: 8, background: "#243247" }}><div style={{ width: "44%", height: 16, borderRadius: 8, background: "#FF6A1F" }} /></div>
        </div>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 50, color: "#fff", marginTop: 26, lineHeight: 1.05 }}>¿Está bien chapada?</div>
        <div style={{ position: "relative", marginTop: 22, borderRadius: 26, overflow: "hidden", border: "5px solid #2A3A52" }}>
          <Img src={staticFile("E81/test-ab.png")} style={{ width: "100%", display: "block" }} />
          <AB l="A" x={14} /><AB l="B" x={338} />
        </div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 38, color: "#fff", marginTop: 24, lineHeight: 1.1 }}>Una de estas dos cintas está en back-clip. Tócala.</div>
      </div>
      </AbsoluteFill>
      {b > 0 && <AbsoluteFill style={{ opacity: b }}><PlanoChapa f={0} /><Grande t="¡CUERDA!" top={930} k={12} tam={140} /></AbsoluteFill>}
    </>
  );
};
