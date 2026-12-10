// E102 «Lo que hace un 7c que tú no haces». Escenario: caliza de un sector a pleno sol de mañana (roca del kit, vertical).
// Reparto nuevo: TÚ = chico pelirrojo, sudadera gris, casco rojo; 7C = Marisa, cincuentona canosa con melena, camiseta morada,
// casco blanco (el 7c no tiene pinta de «fuerte»). Hilo visual: pantalla partida TÚ | 7C y los pips 1·2·3. Top-rope: la
// cuerda baja desde arriba (fuera de cuadro) hasta el nudo del arnés; nunca un cabo suelto.
import React from "react";
import { AbsoluteFill, interpolate, Easing } from "remotion";
import { crearVia, PERFILES, Plano, Persona, Soga, nudo, POSE, conMano, conManoB, mano, type Via, type Angulos } from "../../piezas/kit";
import type { Aspecto } from "../../piezas/Rasgos";
import type { Cara } from "../../piezas/Escalador";
export { T, F, ROJO, VERDE, AMA, cl, Rotulo, type P } from "../Check/comun";
export { Pips } from "../Movil/comun";
import { T, F, ROJO, VERDE, cl } from "../Check/comun";

export const TU: Aspecto = { chaqueta: "#6B7280", chaquetaSombra: "#4B5260", pantalon: "#2B2F3A", casco: "#D9483B", pelo: "#B5532A", peinado: "corto", piel: "#F0C9A8", pielSombra: "#D2A684", manos: "piel" } as Aspecto;
export const SIETE: Aspecto = { chaqueta: "#6A4C93", chaquetaSombra: "#4B346B", pantalon: "#2F3B4C", casco: "#F2F2F2", pelo: "#C9C9C9", peinado: "melena", piel: "#C99068", pielSombra: "#A46F4C", manos: "piel" } as Aspecto;

export const VIA: Via = crearVia({ perfil: PERFILES.vertical, metros: [] as number[], presas: [] });
export const Y6 = VIA.aM(6); // cadera a ~6 m

const rad = (g: number) => (g * Math.PI) / 180;
const ext = (x: number, y: number, a: number, L: number) => ({ x: x + Math.sin(rad(a)) * L, y: y + Math.cos(rad(a)) * L });
/** Pie respecto a la cadera (mismas longitudes que Escalador: muslo 66, pierna 64). */
export const pie = (pr: [number, number]) => { const k = ext(0, 0, pr[0], 66); return ext(k.x, k.y, pr[1], 64); };

/** Poses: TÚ con los brazos doblados (tira de brazos, cadera lejos); 7C con los brazos estirados y peso en los pies. */
// Geometría de perfil: la cara de la pared está a +78 px de la cadera (VIA.cadera). Manos y pies se llevan a x ≈ 74–76 para que
// toquen la roca (nada en el aire). TÚ: brazos doblados y piernas casi estiradas (pies bajos); 7C: brazos estirados y pies altos.
export const POSE_TU: Angulos = conManoB(conMano({ ...POSE.agarre, torso: 8, cabeza: -18, piernaA: [60, 17], piernaB: [35, 36.5] }, 74, -150, true), 72, -118, true);
export const POSE_7C: Angulos = conManoB(conMano({ ...POSE.agarre, torso: 22, cabeza: -24, piernaA: [95, 9], piernaB: [50, 23.4] }, 74, -176, true), 75, -168, true);

/** Presa dibujada justo donde apoya una mano o un pie (contacto real, nada flotando). */
const Presa: React.FC<{ x: number; y: number; c?: string; r?: number }> = ({ x, y, c = "#7C6A55", r = 20 }) => (
  <g><ellipse cx={x + 8} cy={y + 6} rx={r} ry={r * 0.5} fill={c} stroke={T} strokeWidth={4} /><ellipse cx={x + 4} cy={y + 2} rx={r * 0.55} ry={r * 0.2} fill="#fff" opacity={0.35} /></g>
);
/** Escalador en la pared con sus presas bajo manos y pies y la cuerda de top-rope atada al arnés. */
export const Escalando: React.FC<{ y: number; ang: Angulos; a: Aspecto; cara?: Cara; tiembla?: number; presas?: boolean; holds?: Angulos }> = ({ y, ang, a, cara = "normal", tiembla = 0, presas = true, holds }) => {
  const h = holds ?? ang, p = VIA.cadera(y), n = nudo(p), mA = mano(h, "A"), mB = mano(h, "B"), pA = pie(h.piernaA), pB = pie(h.piernaB);
  return (
    <g>
      {presas && <g>
        <Presa x={p.x + mA.x} y={p.y + mA.y} /><Presa x={p.x + mB.x} y={p.y + mB.y} />
        <Presa x={p.x + pA.x} y={p.y + pA.y + 8} r={16} /><Presa x={p.x + pB.x} y={p.y + pB.y + 8} r={16} />
      </g>}
      {/* top-rope: baja por el hueco entre el pecho y la pared (por detrás de los brazos) y entra al nudo del arnés */}
      <Soga pts={[{ x: p.x + 60, y: y - 1400 }, { x: p.x + 60 + tiembla, y: p.y - 60 }, { x: n.x + tiembla, y: n.y, sag: 6 }]} />
      <Persona p={p} ang={ang} aspecto={a} cara={cara} tiembla={tiembla} />
    </g>
  );
};
/** Plano de roca centrado en la cadera a la altura y. */
/** Caliza anaranjada (sector de sol de mañana): la roca del kit, más cálida. */
const CALIZA = "sepia(0.3) saturate(1.5) hue-rotate(-12deg) brightness(0.97)";
export const Muro: React.FC<{ y: number; z?: number; dy?: number; dx?: number; children?: React.ReactNode }> = ({ y, z = 1.15, dy = 60, dx = 100, children }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ filter: CALIZA }}><Plano via={VIA} cx={VIA.cadera(y).x + dx} cy={y + dy} z={z} decorado="roca" cintas={false} /></AbsoluteFill>
    <Plano via={VIA} cx={VIA.cadera(y).x + dx} cy={y + dy} z={z} decorado="roca" cintas={false} fondo={<g />} mundo={<g />}>{children}</Plano>
  </AbsoluteFill>
);
/** Etiqueta TÚ / 7C arriba de cada mitad (pantalla partida). */
export const Etiquetas: React.FC<{ top?: number; k?: number }> = ({ top = 600, k = 1 }) => (
  <>{[["TÚ", 270, "#FF8E7E"], ["7C", 810, "#8FE0AE"]].map(([t, x, c]) => (
    <div key={t as string} style={{ position: "absolute", top, left: (x as number) - 200, width: 400, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 92, color: c as string, WebkitTextStroke: `10px ${T}`, paintOrder: "stroke", opacity: Math.min(1, k) }}>{t}</div>
  ))}</>
);
/** Mitades: cada una es una composición completa centrada en x = 540; se ve la franja central. */
export const Mitades: React.FC<{ izq: React.ReactNode; der: React.ReactNode }> = ({ izq, der }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ transform: "translateX(-270px)", clipPath: "inset(0 270px 0 270px)" }}>{izq}</AbsoluteFill>
    <AbsoluteFill style={{ transform: "translateX(270px)", clipPath: "inset(0 270px 0 270px)" }}>{der}</AbsoluteFill>
    <div style={{ position: "absolute", top: 0, bottom: 0, left: 533, width: 14, background: T }} />
  </AbsoluteFill>
);
/** Barra vertical de medida (pantalla). v 0–1. */
export const Barra: React.FC<{ x: number; y: number; h: number; v: number; c: string; t: string }> = ({ x, y, h, v, c, t }) => (
  <div style={{ position: "absolute", left: x - 50, top: y, width: 100, height: h }}>
    <div style={{ position: "absolute", inset: 0, borderRadius: 24, background: "rgba(5,11,20,.7)", border: `6px solid ${T}` }} />
    <div style={{ position: "absolute", left: 6, right: 6, bottom: 6, height: Math.max(0, Math.min(1, v)) * (h - 12), borderRadius: 18, background: c }} />
    <div style={{ position: "absolute", top: h + 10, left: -60, width: 220, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 38, color: "#fff", WebkitTextStroke: `6px ${T}`, paintOrder: "stroke" }}>{t}</div>
  </div>
);
export const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...cl, easing: Easing.inOut(Easing.quad) });
export { ROJO as R, VERDE as V };
