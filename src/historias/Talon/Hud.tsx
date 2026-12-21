// E120 · capa de pantalla (HTML): barra «PESO EN LAS MANOS» sin cifra, rótulos tipo ficha y contador de claves.
import React from "react";
import { fuenteTexto } from "../../tema";
import { pop, c01 } from "./comun";

const mezclaCol = (v: number) => (v > 0.72 ? "#E2533F" : v > 0.5 ? "#E3A33B" : "#2FA866");
/** Barra arriba a la izquierda (como la de @betaclimblab, sin número). v 0–1. `pulso` hace latir el borde. */
export const Barra: React.FC<{ v: number; o?: number; pulso?: number }> = ({ v, o = 1, pulso = 0 }) => (
  <div style={{ position: "absolute", top: 450, left: 70, width: 430, opacity: o, background: "#141B26", borderRadius: 18, padding: "14px 22px 18px", borderLeft: `10px solid ${mezclaCol(v)}`, boxShadow: `0 0 ${18 * pulso}px ${mezclaCol(v)}` }}>
    <div style={{ fontFamily: fuenteTexto, fontWeight: 800, fontSize: 28, letterSpacing: 3, color: "#C9D2DE", marginBottom: 10 }}>PESO EN LAS MANOS</div>
    <div style={{ height: 26, borderRadius: 13, background: "#2A3342", overflow: "hidden" }}>
      <div style={{ width: `${c01(v) * 100}%`, height: "100%", borderRadius: 13, background: mezclaCol(v) }} />
    </div>
  </div>
);

/** Rótulo grande centrado (p. ej. «EL TALÓN»). k = fotogramas desde que aparece. */
export const Rotulo: React.FC<{ t: string; k: number; top?: number; c?: string; sub?: string }> = ({ t, k, top = 640, c = "#fff", sub }) => {
  const e = pop(k);
  if (e <= 0) return null;
  return (
    <div style={{ position: "absolute", top, width: "100%", textAlign: "center", transform: `scale(${e})` }}>
      {sub && <div style={{ display: "inline-block", fontFamily: fuenteTexto, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: "#C9D2DE", background: "#141B26", padding: "6px 20px", borderRadius: 10, marginBottom: 10 }}>{sub}</div>}
      <div style={{ fontFamily: fuenteTexto, fontWeight: 900, fontSize: 104, letterSpacing: 2, color: c, WebkitTextStroke: "10px #141B26", paintOrder: "stroke" as any, lineHeight: 1.05 }}>{t}</div>
    </div>
  );
};

/** Ficha de clave (como «CLAVE 1 · TALÓN»), arriba centrada, con color de acento. */
export const Clave: React.FC<{ n: number; t: string; k: number; c: string }> = ({ n, t, k, c }) => {
  const e = pop(k);
  if (e <= 0) return null;
  return (
    <div style={{ position: "absolute", top: 450, width: "100%", textAlign: "center", transform: `scale(${e})` }}>
      <div style={{ display: "inline-block", background: "#141B26", borderLeft: `12px solid ${c}`, borderRadius: 16, padding: "10px 34px 14px" }}>
        <div style={{ fontFamily: fuenteTexto, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: "#C9D2DE" }}>CLAVE {n}/3</div>
        <div style={{ fontFamily: fuenteTexto, fontWeight: 900, fontSize: 72, color: c, lineHeight: 1.05 }}>{t}</div>
      </div>
    </div>
  );
};

/** Marca ✓ / ✗ con texto, en coordenadas de pantalla. */
export const Marca: React.FC<{ x: number; y: number; ok: boolean; t: string; k: number }> = ({ x, y, ok, t, k }) => {
  const e = pop(k);
  if (e <= 0) return null;
  const c = ok ? "#2FA866" : "#E2533F";
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${e})`, display: "flex", alignItems: "center", gap: 14, background: "#141B26", borderRadius: 50, padding: "8px 30px 8px 10px" }}>
      <div style={{ width: 64, height: 64, borderRadius: 32, background: c, border: "5px solid #141B26", color: "#fff", fontFamily: fuenteTexto, fontWeight: 900, fontSize: 52, display: "flex", alignItems: "center", justifyContent: "center" }}>{ok ? "✓" : "✕"}</div>
      <div style={{ fontFamily: fuenteTexto, fontWeight: 900, fontSize: 50, color: c, WebkitTextStroke: "0px #141B26", paintOrder: "stroke" as any, whiteSpace: "nowrap" }}>{t}</div>
    </div>
  );
};
