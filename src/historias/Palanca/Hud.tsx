// E152 · medidor de tirón, sello del modelo y rótulos.
import React from "react";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { T } from "../Sexta/mundo";
import { AM, RO, VE } from "./Mundo";
export const tono = (kg: number) => (kg >= 33 ? RO : kg >= 29 ? AM : VE);
/** `late` 0–1 = sacude cuando está al límite. */
export const Medidor: React.FC<{ kg: number; lim?: boolean; top?: number; o?: number; late?: number; datos?: boolean }> = ({ kg, lim = true, top = 1205, o = 1, late = 0, datos }) => { const v = Math.round(kg); return o <= 0 ? null : <div style={{ position: "absolute", left: 90, top, width: 860, boxSizing: "border-box", opacity: o, background: T, borderRadius: 38, padding: "14px 40px 26px", color: "#fff", fontFamily: fuenteTitulo, fontWeight: 800, transform: `translate(${late * 5}px, ${-late * 4}px)`, boxShadow: `0 0 0 ${6 + Math.abs(late) * 7}px ${tono(v)}` }}>
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}><div style={{ fontFamily: fuenteTexto, fontWeight: 700, lineHeight: 1.14 }}><div style={{ fontSize: 42, whiteSpace: "nowrap" }}>TIRÓN HACIA FUERA</div><div style={{ fontSize: 33, color: "#B9C4D8" }}>dos manos · modelo simple</div></div><div style={{ fontSize: 170, lineHeight: 1, whiteSpace: "nowrap", color: tono(v) }}>{v}<span style={{ fontSize: 76 }}> kg</span></div></div>
  <div style={{ position: "relative", height: 48, borderRadius: 24, background: "#39435A", marginTop: 6 }}><div style={{ height: 48, borderRadius: 24, width: `${(Math.min(40, kg) / 40) * 100}%`, background: tono(v) }} />{lim && <div style={{ position: "absolute", left: "87.5%", top: -12, width: 12, height: 72, background: "#fff", borderRadius: 6 }} />}</div>
  {lim && <div style={{ textAlign: "right", fontSize: 42, lineHeight: 1, marginTop: 18 }}>SE SUELTA A 35</div>}
  {datos && <div style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 34, color: "#B9C4D8", marginTop: lim ? 12 : 18, whiteSpace: "nowrap" }}>70 kg · pared a 30° · pies a 1,7 m de las manos</div>}
</div>; };
