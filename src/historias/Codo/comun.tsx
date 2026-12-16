// E113 v4 «Cuatro días de rocódromo y te duele el codo» (recursos de E63 pies de gato: rayos X sobre el dibujo, lado a lado,
// personitas del estudio, candados, guardar + enviar). Escalador del kit (Pump/Perfil) y antebrazo en rayos X de E69 (PumpV2/Rx).
import React from "react";
import { interpolate } from "remotion";
export { C, Etiqueta, clamp, golpe, type P, Chip } from "../../piezas/kit";
export { Pasos, Guardar, HojaEnviar, Tarjeta } from "../../piezas/kit/InfoCta";
export { FondoInfo, Personitas, INFO } from "../../piezas/kit/Info";

export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const tramo = (f: number, a: number, b: number) => cl01((f - a) / Math.max(1, b - a));
export const sv = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
export const fade = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
export const K = { tinta: "#0B1624", rojo: "#E5484D", verde: "#3FB56B", amar: "#F2C230", azul: "#5B8DEF", gris: "#6B7686" };

/** Rótulo grande en caja (2–4 palabras), con tachado opcional (como «MASOQUISMO» en E63). */
export const Caja: React.FC<{ texto: string; top?: number; k: number; color?: string; tam?: number; tachado?: number; tinta?: string }> = ({ texto, top = 520, k, color = K.rojo, tam = 104, tachado = 0, tinta = "#fff" }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top, width: 1080, display: "flex", justifyContent: "center", transform: `scale(${0.7 + 0.3 * sv(k * 2) + 0.12 * Math.max(0, 1 - k * 3)})` }}>
    <div style={{ position: "relative", background: color, color: tinta, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: tam, lineHeight: 1, padding: "10px 36px 20px", borderRadius: 28, border: `8px solid ${K.tinta}`, whiteSpace: "nowrap" }}>
      {texto}
      {tachado > 0 && <div style={{ position: "absolute", left: 18, top: "50%", height: 14, width: `${92 * sv(tachado)}%`, background: K.rojo, borderRadius: 7, transform: "rotate(-5deg)", boxShadow: `0 0 0 4px ${K.tinta}` }} />}
    </div>
  </div>
);

/** Píldora pequeña anclada a un punto (etiquetas sobre los rayos X). */
export const Pildora: React.FC<{ x: number; y: number; texto: string; color: string; k: number; tam?: number }> = ({ x, y, texto, color, k, tam = 50 }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * sv(k * 2)})`, opacity: cl01(k * 3), background: color, color: K.tinta, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: tam, padding: "6px 24px 12px", borderRadius: 22, border: `6px solid ${K.tinta}`, whiteSpace: "nowrap" }}>{texto}</div>
);

/** Brillo rojo que late (dolor) en un punto de pantalla. */
export const Late: React.FC<{ x: number; y: number; f: number; k?: number; r?: number; color?: string }> = ({ x, y, f, k = 1, r = 60, color = K.rojo }) => {
  if (k <= 0) return null;
  const p = 0.75 + 0.25 * Math.sin(f / 3);
  return (
    <g opacity={k}>
      <circle cx={x} cy={y} r={r * 1.5 * p} fill={color} opacity={0.3} />
      <circle cx={x} cy={y} r={r * 0.75 * p} fill={color} opacity={0.85} />
      {[0, 1].map((i) => { const rr = r * 1.4 + ((f * 3 + i * 45) % 90); return <circle key={i} cx={x} cy={y} r={rr} fill="none" stroke={color} strokeWidth={8} opacity={Math.max(0, 1 - (rr - r * 1.4) / 90) * 0.8} />; })}
    </g>
  );
};
