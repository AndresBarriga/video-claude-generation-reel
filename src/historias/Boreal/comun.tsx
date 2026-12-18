// E117 «Así resbalaban los pies de gato en Yosemite» (Boreal, Villena). Historia real contada con objetos que se ven:
// el pie que resbala / pega (macro del gato en corte de E63, con colores propios), la suela en corte sobre la roca
// (dura = pocos puntos de contacto, blanda = se aplasta y agarra), El Capitán, los mallos de Riglos, la tienda de 1983 y el mapa.
import React from "react";
export { Svg, type P } from "../Pegue/comun";
export { cl, c01, pop, F } from "../Miedo/comun";
import { pop, F } from "../Miedo/comun";

export const B = { tinta: "#0B1624", papel: "#FBF6EC", rojo: "#E5484D", verde: "#3DBE7A", ambar: "#F2B33D", azul: "#3B6FB6", cuero: "#8B5E3C", cueroS: "#6B4528", suelaVieja: "#A88E6B", nuevo: "#2C9C8F", goma: "#14181F", granito: "#CFCAC0", granitoS: "#A9A295", cristal: "#3A3F47" };

const sombra = `7px 7px 0 ${B.tinta}`;
export const Cartel: React.FC<{ t: string; x: number; y: number; k: number; fondo?: string; color?: string; tam?: number; rot?: number }> = ({ t, x, y, k, fondo = B.papel, color = B.tinta, tam = 56, rot = 0 }) => {
  const e = pop(k);
  if (e <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${e}) rotate(${rot}deg)`, fontFamily: F, fontWeight: 800, fontSize: tam, lineHeight: 1.06, color, background: fondo, border: `6px solid ${B.tinta}`, borderRadius: 14, padding: "6px 24px 10px", whiteSpace: "pre", textAlign: "center", boxShadow: sombra }}>{t}</div>;
};
/** Sello rojo torcido («AGOTADO»). */
export const Sello: React.FC<{ t: string; x: number; y: number; k: number; tam?: number }> = ({ t, x, y, k, tam = 92 }) => {
  const e = pop(k);
  if (e <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${1 + (1 - Math.min(1, e)) * 1.4}) rotate(-9deg)`, opacity: Math.min(1, e), fontFamily: F, fontWeight: 900, fontSize: tam, color: B.rojo, border: `12px solid ${B.rojo}`, borderRadius: 18, padding: "4px 30px 10px", whiteSpace: "pre", textAlign: "center", background: "rgba(255,255,255,.85)", letterSpacing: 2 }}>{t}</div>;
};
/** Año grande (arriba a la izquierda). */
export const Anio: React.FC<{ t: string; k: number; color?: string }> = ({ t, k, color = B.ambar }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: 50, top: 450, transform: `scale(${pop(k)})`, transformOrigin: "left center", fontFamily: F, fontWeight: 900, fontSize: 64, color: B.tinta, background: color, border: `6px solid ${B.tinta}`, borderRadius: 14, padding: "2px 22px 8px", boxShadow: sombra }}>{t}</div>
);
