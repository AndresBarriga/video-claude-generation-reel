// E144 · boceto del cierre nuevo (28-dic): la presa imaginaria. Solo para decidir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto } from "../../tema";
import { Esc, Quien3 } from "./Cero";
import { AZ, camGiro } from "./EscCero";
import { Cam, Contador, T, VE } from "./piezas";
import { AGACHA, sube, kmh } from "./salto";
import { META } from "./sala";
const V: React.FC<{ t: string; n: string; children: React.ReactNode }> = ({ t, n, children }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", borderRadius: 40 }}>{children}
  <div style={{ position: "absolute", top: 1500, left: 60, width: 960, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 70, lineHeight: 1.3, color: "#fff", background: "rgba(20,27,38,.9)", borderRadius: 22, padding: "10px 30px", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{t}</span></div>
  <div style={{ position: "absolute", top: 40, left: 40, width: 96, height: 96, borderRadius: 48, background: "#fff", color: T, fontFamily: fuenteTexto, fontWeight: 800, fontSize: 60, textAlign: "center", lineHeight: "92px" }}>{n}</div></div>;
const Cota: React.FC<{ x: number }> = ({ x }) => <g><path d={`M${x - 14} ${META - 54} H${x + 14} M${x - 14} ${META - 14} H${x + 14} M${x} ${META - 54} V${META - 14}`} stroke="#6BE3A8" strokeWidth={7} strokeLinecap="round" /><text x={x + 28} y={META - 18} fontFamily={fuenteTexto} fontWeight={800} fontSize={46} fill="#fff" stroke={T} strokeWidth={9} paintOrder="stroke">10 cm</text></g>;
export const BocetoRegla: React.FC = () => { const C = camGiro(1); return <AbsoluteFill style={{ background: "#141B26", flexDirection: "row", gap: 30, padding: 30 }}>
  <V n="1" t="Imagina otra presa, diez centímetros más arriba."><Cam x={575} y={900} z={1.62}><Esc fantasma={1} noche={0.2}><Quien3 q="el" p={sube(540, AGACHA)} g="esfuerzo" /><Cota x={684} /></Esc></Cam></V>
  <V n="2" t="Salta a por esa."><Cam x={540} y={820} z={1.62}><Esc fantasma={1} noche={0.2}><Quien3 q="el" p={sube(540, 74)} g="esfuerzo" /><path d={`M392 ${META + 150} V${META - 34} M362 ${META} L392 ${META - 36} L422 ${META}`} stroke={VE} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" /></Esc></Cam></V>
  <V n="3" t="Y agarra la de verdad al pasar."><Cam x={C.x + 6} y={C.y - 50} z={1.62}><Esc az={AZ} noche={0.4} fantasma={1}><Quien3 q="el" az={AZ} p={sube(540, 0, { en: true, ag: 0.75, nod: 26 })} g="alivio" /></Esc></Cam><Contador v={kmh(40)} c={VE} s={1.1} /></V>
</AbsoluteFill>; };
