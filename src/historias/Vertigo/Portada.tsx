// E134 · portada (recorte 3:4 seguro: titular entre y 300 y 560).
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTitulo } from "../../tema";
import { AM, ARR, BASE, T, Via } from "./comun";
export const PortadaVertigo: React.FC = () => <AbsoluteFill><Via cam={{ ...ARR(13), mira: [.02, 13.25, .2] }} H={13} k={{ ...BASE, cara: [.52, .16, .74] }} ojos={[.07, .12]} />
  <div style={{ position: "absolute", top: 290, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 150, lineHeight: .98, WebkitTextStroke: `28px ${T}`, paintOrder: "stroke fill", color: "#fff" }}>NO MIRES<div style={{ color: AM }}>ABAJO</div></div></AbsoluteFill>;
