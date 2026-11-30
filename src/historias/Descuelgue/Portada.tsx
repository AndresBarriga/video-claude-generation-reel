// E85 · portada propia (formato §9): etiqueta + titular + el instante en que el extremo sale del grigri (Irene empieza a caer,
// barras SUELO 7 / CUERDA 0, lupa del aparato con el extremo fuera y círculo rojo). Todo dentro del 3:4.
import React from "react";
import { AbsoluteFill } from "remotion";
import { POSE, mix, Lupa } from "../../piezas/kit";
import { Bajada, Barras, GrigriCabo, FIN_M, bajando, COL, F, ROJO, T } from "./comun";

const W = 880, H = 820, S = 0.815;
const Escena: React.FC = () => {
  const p0 = bajando(FIN_M).p, k = 5;
  return (
    <AbsoluteFill>
      <Bajada cx={560} cy={p0.y + 260} z={1.15} p={{ x: p0.x - k * 2, y: p0.y + 0.925 * k * k }} ang={mix(bajando(FIN_M).ang, POSE.cae, 1)} cara="miedo" suelta={0.4} />
      <Barras sueloM={FIN_M} cuerdaM={0} k={20} top={640} />
      <Lupa x={320} y={1170} r={200} fondo="#F6D9D2" k={1}>
        <g transform="scale(0.55) translate(0 -40)"><GrigriCabo cabo={60} corre={0} /></g>
        <circle r={170} fill="none" stroke={ROJO} strokeWidth={14} strokeDasharray="34 18" />
      </Lupa>
    </AbsoluteFill>
  );
};
export const DescuelguePortada: React.FC = () => (
  <AbsoluteFill style={{ background: "#DDEFF5" }}>
    <div style={{ position: "absolute", top: 280, left: 0, right: 0, textAlign: "center" }}>
      <span style={{ fontFamily: F, fontWeight: 900, fontSize: 50, color: "#fff", background: T, borderRadius: 30, padding: "8px 30px 12px" }}>SEGURIDAD · DESCOLGAR</span>
    </div>
    <div style={{ position: "absolute", top: 380, left: 20, right: 20, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 104, lineHeight: 0.98, color: T }}>TE BAJAN… Y SE<br /><span style={{ color: ROJO }}>ACABA LA CUERDA</span></div>
    <div style={{ position: "absolute", left: (1080 - W) / 2, top: 610, width: W, height: H, borderRadius: 40, overflow: "hidden", border: `10px solid ${T}`, background: "#9CC7EC" }}>
      <div style={{ position: "absolute", left: -(1080 * S - W) / 2, top: -(905 * S - H / 2), width: 1080, height: 1920, transform: `scale(${S})`, transformOrigin: "0 0" }}><Escena /></div>
    </div>
    <div style={{ position: "absolute", top: 1460, left: 0, right: 0, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 60, color: T }}>3 COSAS PARA QUE NO TE PASE</div>
    {void COL}
  </AbsoluteFill>
);
