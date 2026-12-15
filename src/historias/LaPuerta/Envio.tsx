// 7 (versión nueva, E83B) · «¿Tienes un amigo que se abre como una puerta? Mándaselo a tu Fermín.»
// Fermín arriba, con la presa amarilla cogida y cara de insoportable; la cámara se aleja. En «amigo», chip con la pregunta;
// en «Mándaselo», tarjeta grande con el avión de enviar (late una vez al aparecer).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Fermin, POSES_FERMIN } from "../../piezas/Fermin";
import { fuenteTitulo, fuenteTexto } from "../../tema";
import { Cam, COL, Etiqueta, H2, Linea, Objetivo, Pared, PRESAS_VIA, S, Svg, T, pop, sale, type P, V } from "./comun";

const Avion: React.FC<{ s: number }> = ({ s }) => (
  <svg width={76 * s} height={76 * s} viewBox="0 0 24 24" style={{ verticalAlign: "middle" }}><path d="M2 11 L22 3 L15 21 L11 13 Z" fill="#fff" stroke={T} strokeWidth={1.6} strokeLinejoin="round" /><path d="M11 13 L22 3" stroke={T} strokeWidth={1.6} /></svg>
);

export const Envio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame();
  const tA = pal("amigo") ?? Math.round(d * 0.15), tM = pal("Mandaselo") ?? Math.round(d * 0.55);
  const late = f - tM, esc = pop(late) * (late > 12 && late < 24 ? 1 + 0.05 * Math.sin(((late - 12) / 12) * Math.PI) : 1);
  return (
    <>
      <Svg>
        <Cam z={1.18 - 0.2 * sale(f / 30)} cx={H2.x} cy={H2.y - 120}>
          <Pared presas={PRESAS_VIA} />
          <Objetivo f={f} brillo={0} />
          <Linea k={1} verde={1} />
          <Fermin aspecto={V.fermin} x={H2.x} y={H2.y + Math.sin(f / 7) * 3} s={S} pose={POSES_FERMIN.bandera} cara="normal" mira={1} cuerdaX={H2.x + 4} />
        </Cam>
      </Svg>
      <Etiqueta x={540} y={480} t="¿TU AMIGO SE ABRE COMO UNA PUERTA?" k={f >= tM - 4 ? 0 : f - tA} c={COL.rojo} tam={32} />
      {esc > 0 && <div style={{ position: "absolute", left: 540, top: 560, transform: `translate(-50%,-50%) scale(${esc})`, display: "flex", alignItems: "center", gap: 22, background: T, color: "#fff", padding: "22px 40px", borderRadius: 26, boxShadow: "0 10px 0 rgba(0,0,0,.18)", whiteSpace: "nowrap" }}>
        <Avion s={1} />
        <div style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 64, lineHeight: 1 }}>MÁNDASELO<div style={{ fontFamily: fuenteTexto, fontSize: 40, fontWeight: 700, color: "#FFD27A", marginTop: 6 }}>a tu Fermín</div></div>
      </div>}
    </>
  );
};
