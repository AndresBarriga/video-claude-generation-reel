// E97 «Partner check de ida y vuelta». Escenario propio: granito gris en otoño, por la mañana, con alerces dorados y picos
// nevados (distinto de Potrero, Provenza, Kalymnos y el laboratorio del mosquetón). Reparto nuevo: Zoe escala, Bruno asegura.
// Hilo visual: el marcador ÉL → TI (2) | TÚ → ÉL (3) que se llena de 0/5 a 5/5.
import React from "react";
import { AbsoluteFill, interpolate, random, Easing } from "remotion";
import { crearVia, PERFILES, Plano, aparato, type Via } from "../../piezas/kit";
import type { Aspecto } from "../../piezas/Rasgos";
import { T, F, VERDE, AMA, cl } from "../Check/comun";
export { Seguro, Grigri, Cuerda, ArnesAseg, Rotulo, Diana, ANILLO, PORTA, ZOOM, z, T, F, ROJO, VERDE, AMA, CUERDA, cl, type P } from "../Check/comun";

/** Zoe (escala): granate, casco azul claro, melena negra, piel oscura. Bruno (asegura): oliva, gorro gris claro, canoso con barba y gafas. */
export const ZOE: Aspecto = { chaqueta: "#8E3B5A", chaquetaSombra: "#662840", pantalon: "#2B2F3A", casco: "#9CC3E6", pelo: "#15100D", peinado: "melena", piel: "#7A4B2E", pielSombra: "#5C3620", manos: "piel" } as Aspecto;
export const BRUNO: Aspecto = { chaqueta: "#7A8A3A", chaquetaSombra: "#58652A", pantalon: "#3A3530", casco: null, gorro: "#D9D4C7", pelo: "#A3A3A3", peinado: "corto", barba: "#B5B5B5", piel: "#EBC3A0", pielSombra: "#C99A78", manos: "piel", gafas: true } as Aspecto;

export const VIA: Via = crearVia({ perfil: PERFILES.vertical, metros: [3, 6, 9, 12] });
export const XA = VIA.xF(VIA.pie) - 290; // cerca de la pared: primera chapa (Andrés, 8-dic)
export const AP = aparato(VIA, XA);
export const pop = (k: number) => (k <= 0 ? 0 : interpolate(k, [0, 6], [0.4, 1], { ...cl, easing: Easing.out(Easing.back(2.2)) }));

/** Fondo: cielo de mañana, picos nevados, bosque de alerces dorados y rojizos. Paralaje suave con la cámara. */
export const FondoAlerces: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const px = (cx - 600) * 0.2, py = (cy - 2000) * 0.1, s = 1 + (z - 1) * 0.2;
  return (
    <g>
      <defs><linearGradient id="e97-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FB4DE" /><stop offset="0.7" stopColor="#DCE8EE" /><stop offset="1" stopColor="#F6E9C8" /></linearGradient></defs>
      <rect x={-800} y={-600} width={2800} height={3400} fill="url(#e97-cielo)" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        <path d="M-700 1100 L-380 700 L-200 900 L120 560 L420 950 L700 640 L1000 980 L1300 720 L1700 1060 L1700 1300 L-700 1300 Z" fill="#8C9BB0" />
        <path d="M-380 700 L-300 800 L-250 760 L-200 900 L-330 830 Z M120 560 L200 660 L250 630 L300 760 L160 700 Z M700 640 L780 740 L820 720 L880 820 L740 760 Z M1300 720 L1380 820 L1450 800 L1500 900 L1350 850 Z" fill="#F4F6F8" />
        <path d="M-700 1250 Q-200 1160 300 1230 Q800 1150 1700 1220 L1700 2600 L-700 2600 Z" fill="#5E6E4A" />
        {Array.from({ length: 34 }).map((_, i) => {
          const x = -650 + random(`ax${i}`) * 2300, y = 1230 + random(`ay${i}`) * 380, h = 90 + random(`ah${i}`) * 90, c = i % 3 === 0 ? "#B8663A" : i % 3 === 1 ? "#D9A933" : "#C88C2E";
          return <g key={i}><rect x={x - 5} y={y - 10} width={10} height={30} fill="#5A4128" /><path d={`M${x} ${y - h} L${x + h * 0.32} ${y} L${x - h * 0.32} ${y} Z`} fill={c} stroke="#3B3020" strokeWidth={4} /></g>;
        })}
      </g>
    </g>
  );
};
/** Granito: la roca del kit, más gris y fría. */
const GRANITO = "saturate(0.45) brightness(0.78) contrast(1.1) hue-rotate(-8deg)";
export const Pared: React.FC<{ cx: number; cy: number; z: number; sh?: number; filtro?: string; children?: React.ReactNode }> = ({ cx, cy, z, sh, filtro, children }) => (
  <AbsoluteFill style={{ filter: filtro }}>
    <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}><FondoAlerces cx={cx} cy={cy} z={z} /></svg></AbsoluteFill>
    <AbsoluteFill style={{ filter: GRANITO }}><Plano via={VIA} cx={cx} cy={cy} z={z} sh={sh} decorado="roca" fondo={<g />} /></AbsoluteFill>
    <Plano via={VIA} cx={cx} cy={cy} z={z} sh={sh} decorado="roca" cintas={false} fondo={<g />} mundo={<g />}>{children}</Plano>
  </AbsoluteFill>
);

/** Marcador fijo bajo los subtítulos: ÉL → TI (puntos 1–2) | TÚ → ÉL (puntos 3–5). `n` puntos hechos; `lado` columna activa. */
export const Hud: React.FC<{ n: number; k: number; lado?: number }> = ({ n, k, lado = -1 }) => {
  if (k <= 0) return null;
  const col = (t: string, de: number, a: number, on: boolean) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 22px", borderRadius: 40, background: on ? "rgba(5,11,20,.9)" : "rgba(5,11,20,.62)", border: `6px solid ${on ? AMA : T}` }}>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 40, color: on ? AMA : "#fff", whiteSpace: "nowrap" }}>{t}</div>
      {Array.from({ length: a - de + 1 }).map((_, i) => { const m = de + i, hecho = m <= n; return (
        <div key={m} style={{ width: 46, height: 46, borderRadius: 23, border: `5px solid ${T}`, background: hecho ? VERDE : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 900, fontSize: 28, color: hecho ? "#fff" : T }}>{hecho ? "✓" : m}</div>
      ); })}
    </div>
  );
  return (
    <div style={{ position: "absolute", top: 450, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 18, transform: `scale(${pop(k)})` }}>
      {col("ÉL → TI", 1, 2, lado === 0)}{col("TÚ → ÉL", 3, 5, lado === 1)}
    </div>
  );
};
export const Fondo: React.FC<{ c?: string; children: React.ReactNode }> = ({ c = "linear-gradient(#EFE6D2, #D9CBAE)", children }) => <AbsoluteFill style={{ background: c }}>{children}</AbsoluteFill>;
