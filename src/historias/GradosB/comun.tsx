// E77B «¿Haces 6b en el rocódromo y en roca te cuesta un 5+?» (versión nueva de E77 para reel de prueba, 16-dic).
// Regla de Andrés: ningún personaje ni color de E77 y ningún plano igual. Vía nueva (vertical), rocódromo de cuerda del kit,
// caliza anaranjada a mediodía (Escenario.tsx, propio), reparto nuevo (Bruno escala, Alba asegura) y paleta propia.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Plano, crearVia, PERFILES } from "../../piezas/kit";
import type { Aspecto } from "../../piezas/Rasgos";
import { FondoMediodia, RocaO } from "./Escenario";
import { pop } from "../Miedo/comun";
export { cl, c01, pop, sale, F, Svg, type P } from "../Miedo/comun";
import { F } from "../Miedo/comun";

/** Paleta propia (ninguno de los colores de E77). */
export const K = { tinta: "#1B1F2E", fondo: "#E9EEF5", papel: "#F7F9FC", ok: "#16A37F", mal: "#E2583A", aviso: "#F4B731", azul: "#3F63D8", malva: "#9C6ACB", cielo: "#7FB7E8", cinta: "#7A5AB8" };
export const T = K.tinta;
export const VIA = crearVia({ perfil: PERFILES.vertical, metros: [2.0, 3.3, 4.7, 6.2, 7.7, 9.3] });
export const XA = 330;
/** Bruno: barba, chaqueta oliva, casco amarillo (roca) · Alba: asegura, gorro granate y chaqueta azul. */
export const BRUNO: Aspecto = { chaqueta: "#6E7A3A", chaquetaSombra: "#525C29", pantalon: "#2C2A33", casco: "#F4B731", pelo: "#3A2618", peinado: "corto", barba: "#3A2618", piel: "#D2A07A", pielSombra: "#AE7E5B", manos: "piel" } as Aspecto;
export const BRUNO_GYM: Aspecto = { ...BRUNO, casco: null } as Aspecto;
export const ALBA: Aspecto = { chaqueta: "#3F63D8", chaquetaSombra: "#2C489F", pantalon: "#3A3A44", casco: null, gorro: "#8E2B3A", pelo: "#1E1410", peinado: "melena", piel: "#8D5A3B", pielSombra: "#6E4329", manos: "piel" } as Aspecto;

/** Rocódromo de cuerda (kit, decorado «sala»). */
export const Gym: React.FC<{ cx: number; cy: number; z: number; sh?: number; children?: React.ReactNode }> = (p) => <Plano via={VIA} decorado="sala" cintas {...p} />;
/** Caliza anaranjada a mediodía. */
export const RocaP: React.FC<{ cx: number; cy: number; z: number; sh?: number; children?: React.ReactNode }> = ({ cx, cy, z, sh, children }) =>
  <Plano via={VIA} cx={cx} cy={cy} z={z} sh={sh} fondo={<FondoMediodia cx={cx} cy={cy} z={z} />} mundo={<RocaO xF={VIA.xF} suelo={VIA.suelo} cintas={VIA.chapas} magnesio={VIA.presas} cinta={K.cinta} />}>{children}</Plano>;

/** Gotas de sudor (pantalla). */
export const Sudor: React.FC<{ x: number; y: number; k?: number }> = ({ x, y, k = 1 }) => {
  const f = useCurrentFrame();
  if (k <= 0) return null;
  return <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{[0, 1, 2, 3].map((i) => { const t = ((f + i * 7) % 24) / 24, dx = (i - 1.5) * 40; return <path key={i} d={`M${x + dx} ${y - 30 + t * 80} q-12 20 0 28 q12 -8 0 -28 Z`} fill={K.cielo} stroke={T} strokeWidth={4} opacity={1 - t} />; })}</svg>;
};
/** Cifra de grado enorme con contorno. */
export const Cifra: React.FC<{ t: string; x: number; y: number; k: number; color: string; tam?: number; rot?: number }> = ({ t, x, y, k, color, tam = 250, rot = 0 }) => {
  const e = pop(k);
  if (e <= 0) return null;
  return <div style={{ position: "absolute", left: x - 300, top: y - tam * 0.62, width: 600, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: tam, color, WebkitTextStroke: `16px ${T}`, paintOrder: "stroke fill", transform: `scale(${e}) rotate(${rot}deg)` }}>{t}</div>;
};
/** Rótulo (pantalla), esquinas rectas y sombra dura. */
export const Rot: React.FC<{ t: string; x: number; y: number; k: number; fondo?: string; color?: string; tam?: number }> = ({ t, x, y, k, fondo = K.papel, color = T, tam = 50 }) => {
  const e = pop(k);
  if (e <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${e})`, fontFamily: F, fontWeight: 900, fontSize: tam, lineHeight: 1.05, color, background: fondo, border: `6px solid ${T}`, borderRadius: 12, padding: "6px 22px 10px", whiteSpace: "pre", textAlign: "center", boxShadow: `8px 8px 0 ${T}` }}>{t}</div>;
};
