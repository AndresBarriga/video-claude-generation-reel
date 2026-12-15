// E79 «Frenada según la pared» (Caer y asegurar 1/3). Hilo visual: LA MISMA CAÍDA de Irene en cuatro paredes de roca clara;
// lo único que cambia es cómo se mueve Dani (pasito, cuerda justa, pasos atrás) y dónde acaba ella. Contador 1/4 → 4/4.
import React from "react";
import { interpolate } from "remotion";
import { crearVia, PERFILES, Plano, sistemaCaida, POSE, type Via } from "../../piezas/kit";
import { FondoTarde, RocaR } from "../Cinta/Variante";
import type { Aspecto } from "../../piezas/Rasgos";
export { Svg, golpe, type P } from "../Pegue/comun";
export { COL, F, pop, cl, c01, sale } from "../Miedo/comun";
export { Grande } from "../Miedo/Ui";
import { COL, F, pop, cl } from "../Miedo/comun";

/** Irene (escala): nueva en E79. Chaqueta azul, casco amarillo, melena oscura. Dani (asegura): menta, gorro mostaza, barba. */
const IRENE0: Aspecto = { chaqueta: "#3D7BE0", chaquetaSombra: "#2A5BAE", pantalon: "#2B2F3A", casco: "#FFC93C", pelo: "#24170F", peinado: "melena", piel: "#C98E66", pielSombra: "#A26C48", manos: "piel" } as Aspecto;
const DANI0: Aspecto = { chaqueta: "#3CC9B0", chaquetaSombra: "#279483", pantalon: "#33302C", casco: null, gorro: "#E8A33C", pelo: "#2A1E16", peinado: "corto", barba: "#2A1E16", piel: "#B97F57", pielSombra: "#94613E", manos: "piel" } as Aspecto;

/** Variante (otra versión del vídeo): reparto, decorado y cámaras. BASE = E79 tal cual; setVariante(id) desde index.tsx. */
type Var = { irene: Aspecto; dani: Aspecto; tarde: boolean; cinta: string; fondo: string; contadorOscuro: boolean; cam: { gancho: [number, number]; ganchoDx: number; suelta: { cx: number; z: number }; desplome: { cx: number; z: number }; repisa: { cx: number; z: number }; vertical: { cx: number; z: number }; placa: { cx: number }; rew: string }; polaroid: boolean; tarjetaGiro: number; luz: boolean };
const BASEV: Var = { irene: IRENE0, dani: DANI0, tarde: false, cinta: "#D4533F", fondo: "#E8F2FC", contadorOscuro: false,
  cam: { gancho: [1.85, 1.85], ganchoDx: 0, suelta: { cx: 1010, z: 1.0 }, desplome: { cx: 1010, z: 1.0 }, repisa: { cx: 520, z: 1.05 }, vertical: { cx: 560, z: 1.05 }, placa: { cx: 620 }, rew: "rgba(61,123,224,.18)" }, polaroid: false, tarjetaGiro: 0, luz: false };
const VARIANTES: Record<string, Var> = {
  // E79R (reel de prueba, 11-dic): tarde, roca gris, otro reparto, cámaras algo distintas; mismo guion, rótulos e información
  E79R: { irene: { ...IRENE0, chaqueta: "#E0604A", chaquetaSombra: "#B04432", casco: "#F2EEE6", peinado: "coleta" } as Aspecto, dani: { ...DANI0, chaqueta: "#7A5AB8", chaquetaSombra: "#57408A", gorro: "#9AA0A8" } as Aspecto,
    tarde: true, cinta: "#3568C0", fondo: "#F6EADB", contadorOscuro: true,
    cam: { gancho: [1.65, 1.95], ganchoDx: -40, suelta: { cx: 980, z: 1.06 }, desplome: { cx: 990, z: 1.08 }, repisa: { cx: 560, z: 1.14 }, vertical: { cx: 600, z: 1.1 }, placa: { cx: 580 }, rew: "rgba(255,170,90,.2)" }, polaroid: true, tarjetaGiro: -1.5, luz: true },
};
/** Para otras plantillas que usan a Irene y Dani: siempre el aspecto original. */
export const IRENE_BASE = IRENE0, DANI_BASE = DANI0;
export let V: Var = BASEV, IRENE: Aspecto = IRENE0, DANI: Aspecto = DANI0;
export const setVariante = (id: string) => { V = VARIANTES[id] ?? BASEV; IRENE = V.irene; DANI = V.dani; };

const M = [2.4, 3.9, 5.4, 7, 8.6];
export const VD: Via = crearVia({ perfil: PERFILES.desplomeFuerte, metros: M });
export const VV: Via = crearVia({ perfil: PERFILES.vertical, metros: M });
export const VP: Via = crearVia({ perfil: PERFILES.placa, metros: M });

/** Caída desde la cadera p0 con la chapa i. dina 1 = blanda (acompaña el tirón), 0 = seca. comba = cuerda fuera (m): NUNCA de más. */
export const caer = (via: Via, xa: number, k: number, p0: { x: number; y: number }, i: number, dina: number, comba: number) =>
  sistemaCaida(via, k, p0, POSE.agarre, { i, xAseg: xa, dina, comba, aire: POSE.caeBien });

export const Pared: React.FC<{ via: Via; cx: number; cy: number; z: number; sh?: number; children: React.ReactNode }> = ({ via, cx, cy, z, sh = 0, children }) => (
  <Plano via={via} cx={cx} cy={cy} z={z} sh={sh} decorado="roca" fondo={V.tarde ? <FondoTarde cx={cx} cy={cy} z={z} /> : undefined} mundo={V.tarde ? <RocaR xF={via.xF} suelo={via.suelo} cintas={via.chapas} magnesio={via.presas} cinta={V.cinta} /> : undefined}>{children}</Plano>
);

/** Repisa (mundo): bloque de roca que sale de la pared a la altura y. */
export const Repisa: React.FC<{ via: Via; y: number; aviso?: number }> = ({ via, y, aviso = 0 }) => {
  const x = via.xF(y) + 6;
  return (
    <g>
      <path d={`M${x} ${y - 4} L${x - 175} ${y + 6} Q${x - 196} ${y + 18} ${x - 180} ${y + 40} L${x - 120} ${y + 120} L${x} ${y + 150} Z`} fill={V.tarde ? "#A9A196" : "#B9AFA2"} stroke={COL.tinta} strokeWidth={6} strokeLinejoin="round" />
      <path d={`M${x - 172} ${y + 8} L${x} ${y + 2}`} stroke="#E4DCD0" strokeWidth={8} strokeLinecap="round" />
      {aviso > 0 && <path d={`M${x - 186} ${y - 6} L${x + 4} ${y - 14}`} stroke={COL.rojo} strokeWidth={14} strokeLinecap="round" opacity={0.35 + 0.65 * aviso} />}
    </g>
  );
};

/** Contador de paredes 1/4 → 4/4 (dentro del 3:4, sobre la zona de botones). */
export const Contador: React.FC<{ n: number; k: number }> = ({ n, k }) => {
  const e = pop(k);
  if (e <= 0) return null;
  return (
    <div style={{ position: "absolute", top: 1470, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${e})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, background: V.contadorOscuro ? COL.tinta : COL.crema, border: `7px solid ${V.contadorOscuro ? "#fff" : COL.tinta}`, borderRadius: 40, padding: "8px 26px" }}>
        {[1, 2, 3, 4].map((i) => <div key={i} style={{ width: 34, height: 34, borderRadius: 17, border: `5px solid ${COL.tinta}`, background: i < n ? COL.verde : i === n ? COL.amarillo : "#fff" }} />)}
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 52, color: V.contadorOscuro ? "#fff" : COL.tinta, marginLeft: 8, whiteSpace: "nowrap" }}>{n}/4 · {["DESPLOME", "VERTICAL", "REPISA", "PLACA"][n - 1]}</div>
      </div>
    </div>
  );
};
/** Polvo de magnesio que cae de las manos (mundo). */
export const Tiza: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g>{Array.from({ length: 10 }).map((_, i) => { const t = ((f * 1.3 + i * 7) % 40) / 40; return <circle key={i} cx={x + Math.sin(i * 2.3 + t * 3) * 14 + (i % 3) * 6} cy={y + t * 170} r={7 - t * 4} fill="#fff" stroke="#D9D2C7" strokeWidth={1.5} opacity={1 - t} />; })}</g>
);
/** Paso de quien asegura: x0 → x1 entre los fotogramas a y b (con balanceo de pierna). */
export const pasoAseg = (f: number, a: number, b: number, x0: number, x1: number, pasos = 1) => {
  const t = interpolate(f, [a, b], [0, 1], cl);
  return { x: x0 + (x1 - x0) * (t * t * (3 - 2 * t)), paso: t * Math.PI * pasos };
};
