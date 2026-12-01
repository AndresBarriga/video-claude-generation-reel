// E89 «Ninguno se cayó escalando». Hilo visual: el MISMO ENCUADRE (reunión arriba a la derecha, figura colgada debajo,
// vacío) en los 4 casos, con muñeco y escenario DISTINTOS (roca gris, arenisca, desierto, bosque). En cada caso una lupa
// descubre lo que parecía bien y no lo estaba; luego tirón, la figura sale de plano y queda la reunión vacía (sin golpe).
import React from "react";
import { AbsoluteFill } from "remotion";
import { crearVia, PERFILES, Plano, Persona, Soga, Reunion, nudo, accDescolgar, POSE, mix, G, type Via, type Angulos } from "../../piezas/kit";
import type { Aspecto } from "../../piezas/Rasgos";
import { FondoAtardecer, FondoOtono } from "./fondos";
import { COL, F, pop, cl, c01, Grande, golpe, Svg, type P } from "../Frenada/comun";
export { COL, F, pop, cl, c01, Grande, golpe, Svg, type P };

export const T = "#050B14", ROJO = "#E5483B", VERDE = "#2FB36B";
export const VN: Via = crearVia({ perfil: PERFILES.vertical, metros: [3, 6, 9, 12] });
export const ANCLA = { x: VN.xF(VN.aM(15)) - 8, y: VN.aM(15) };
/** Cadera colgada bajo la reunión (pies en la pared). */
export const HIP = accDescolgar(VN, ANCLA.y + 190, ANCLA.y + 190, 0);
/** Punto de la cuerda fuera de plano por abajo (hacia quien asegura). */
export const ABAJO = { x: ANCLA.x - 150, y: ANCLA.y + 1400 };

/** Escenarios: mismo decorado de roca con un filtro de color distinto (y cueva para el de Pilot Mountain). */
export type Escenario = "gris" | "arenisca" | "desierto" | "bosque" | "vivo";
const FILTRO: Record<Escenario, string> = {
  gris: "none",
  vivo: "saturate(1.08) brightness(1.02)",
  arenisca: "sepia(0.2) saturate(1.1)",
  desierto: "sepia(0.55) saturate(1.7) hue-rotate(-22deg) brightness(1.03)",
  bosque: "none",
};
/** Reparto: un muñeco por caso (sin rasgos de las personas reales). */
export const MUNECOS: Record<string, Aspecto> = {
  virginia: { chaqueta: "#7A4FB8", chaquetaSombra: "#583A86", pantalon: "#2B2F3A", casco: "#F2F2EA", pelo: "#5A3A22", peinado: "melena", piel: "#E6B994", pielSombra: "#C39470", manos: "piel" } as Aspecto,
  pilot: { chaqueta: "#2E8C6E", chaquetaSombra: "#1F6550", pantalon: "#3A3530", casco: "#E8A33C", pelo: "#1E1612", peinado: "melena", piel: "#8E5E3E", pielSombra: "#6E4630", manos: "piel" } as Aspecto,
  arizona: { chaqueta: "#C2603A", chaquetaSombra: "#8F4429", pantalon: "#2F3B4C", casco: null, gorro: "#3D7BE0", pelo: "#2A1E16", peinado: "corto", barba: "#2A1E16", piel: "#C99068", pielSombra: "#A46F4C", manos: "piel" } as Aspecto,
  vermont: { chaqueta: "#D9B44A", chaquetaSombra: "#A88A34", pantalon: "#2E3440", casco: "#B4553C", pelo: "#7A3B1E", peinado: "melena", piel: "#E3B48E", pielSombra: "#C08F69", manos: "piel" } as Aspecto,
  companera: { chaqueta: "#3D7BE0", chaquetaSombra: "#2A5BAE", pantalon: "#3A3F33", casco: null, gorro: "#2FB36B", pelo: "#24170F", peinado: "melena", piel: "#B9825A", pielSombra: "#94613E", manos: "piel" } as Aspecto,
  cierre: { chaqueta: "#3CC9B0", chaquetaSombra: "#279483", pantalon: "#2B2F3A", casco: "#FFC93C", pelo: "#24170F", peinado: "corto", barba: "#24170F", piel: "#C98E66", pielSombra: "#A26C48", manos: "piel" } as Aspecto,
};

/** Caída: k fotogramas desde que se suelta (física real); sale de plano por abajo. */
export const cae = (k: number) => ({ p: { x: HIP.p.x - k * 2, y: HIP.p.y + G * k * k }, ang: mix(HIP.ang, POSE.cae, Math.min(1, k / 5)) });

/** El encuadre común. `cuerda` = puntos de la cuerda (mundo); `extra` = lo que se dibuja encima (cinta, etc.). */
export const Encuadre: React.FC<{ esc: Escenario; quien: Aspecto; p?: { x: number; y: number }; ang?: Angulos; cara?: any; cuerda?: any[]; extra?: React.ReactNode; z?: number; sh?: number; sinPersona?: boolean; anclada?: boolean; colgando?: boolean; cx?: number; cy?: number }> = (o) => (
  <AbsoluteFill style={{ filter: FILTRO[o.esc] }}>
    <Plano via={VN} cx={o.cx ?? ANCLA.x - 160} cy={o.cy ?? ANCLA.y + 330} z={o.z ?? 1.35} sh={o.sh} decorado="roca" cintas={false} fondo={o.esc === "arenisca" ? <FondoAtardecer cx={o.cx ?? ANCLA.x - 160} cy={o.cy ?? ANCLA.y + 330} z={o.z ?? 1.35} /> : o.esc === "bosque" ? <FondoOtono cx={o.cx ?? ANCLA.x - 160} cy={o.cy ?? ANCLA.y + 330} z={o.z ?? 1.35} /> : undefined}>
      <Reunion x={ANCLA.x} y={ANCLA.y} />
      {o.cuerda && <Soga pts={o.cuerda} />}
      {!o.sinPersona && o.anclada !== false && <CintaAnclaje p={o.p ?? HIP.p} />}
      {o.colgando && <CintaColgando />}
      {!o.sinPersona && <Persona p={o.p ?? HIP.p} ang={o.ang ?? HIP.ang} aspecto={o.quien} cara={o.cara ?? "normal"} />}
      {o.extra}
    </Plano>
  </AbsoluteFill>
);
/** Cinta de anclaje (mundo): del arnés a la reunión con mosquetón de seguro. Sin ella, quien está desatado «flotaría». */
export const CintaAnclaje: React.FC<{ p: { x: number; y: number } }> = ({ p }) => {
  const n = nudo(p), a = { x: ANCLA.x - 6, y: ANCLA.y + 20 }, d = `M${n.x} ${n.y + 4} Q${(n.x + a.x) / 2 - 24} ${(n.y + a.y) / 2} ${a.x} ${a.y}`;
  return (<g><path d={d} stroke={T} strokeWidth={13} fill="none" strokeLinecap="round" /><path d={d} stroke="#3D7BE0" strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={a.x} cy={a.y + 6} rx={9} ry={14} fill="none" stroke="#C9D1D8" strokeWidth={5} /></g>);
};
/** La cinta ya desenganchada de la reunión, colgando del arnés que se va (o del aire): se dibuja colgando bajo la reunión. */
export const CintaColgando: React.FC = () => <path d={`M${ANCLA.x - 6} ${ANCLA.y + 26} q-14 60 4 120`} stroke="#3D7BE0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0} />;
/** Cuerda bien puesta para bajar: de abajo, por la reunión, al arnés. */
export const cuerdaBuena = (p = HIP.p) => [ABAJO, ANCLA, { ...nudo(p), sag: 8 }];

/** Chip del caso arriba (lugar · altura · desenlace) y contador 1/4. */
export const Caso: React.FC<{ n: number; lugar: string; dato: string; k: number }> = ({ n, lugar, dato, k }) => {
  const e = pop(k);
  return e <= 0 ? null : (
    <div style={{ position: "absolute", top: 430, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${e})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, background: "rgba(5,11,20,.86)", borderRadius: 34, padding: "10px 28px", fontFamily: F, fontWeight: 900, color: "#fff" }}>
        <span style={{ fontSize: 40, color: COL.amarillo }}>{n}/3</span>
        <span style={{ fontSize: 50 }}>{lugar}</span>
        <span style={{ fontSize: 38, opacity: 0.85 }}>· {dato}</span>
      </div>
    </div>
  );
};
/** Píldora ✗ con lo que falla (pantalla). */
export const Falla: React.FC<{ t: string; top: number; k: number; ok?: boolean }> = ({ t, top, k, ok }) => {
  const e = pop(k);
  return e <= 0 ? null : (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${e})` }}>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 60, color: "#fff", background: ok ? VERDE : ROJO, border: `8px solid ${T}`, borderRadius: 32, padding: "4px 30px 10px", whiteSpace: "nowrap" }}>{ok ? "✓ " : "✗ "}{t}</div>
    </div>
  );
};
/** Tras la caída: la reunión vacía con la cuerda o la cinta balanceándose; oscurece un poco (silencio). */
export const Vacio: React.FC<{ esc: Escenario; k: number; cuerda?: any[]; extra?: React.ReactNode }> = ({ esc, k, cuerda, extra }) => (
  <>
    <Encuadre esc={esc} quien={MUNECOS.cierre} sinPersona cuerda={cuerda} extra={extra} />
    <AbsoluteFill style={{ background: "#050B14", opacity: 0.25 * c01(k / 12) }} />
  </>
);
void cl; void Svg; void golpe; void Grande; void T;

/** CORTES de cámara (ritmo: un plano nuevo cada ~1–2 s, anclado a palabras). Cada toma: desde el fotograma f0, centro (cx, cy) y
 *  zoom z; dentro de la toma, empuje lento (+3 %/s) para que nada esté quieto. Corte seco al cambiar de toma. */
export type Toma = { f0: number; cx: number; cy: number; z: number };
export const toma = (f: number, tomas: Toma[]) => {
  const t = [...tomas].reverse().find((x) => f >= x.f0) ?? tomas[0];
  return { cx: t.cx, cy: t.cy, z: t.z * (1 + 0.03 * Math.max(0, f - t.f0) / 30) };
};
