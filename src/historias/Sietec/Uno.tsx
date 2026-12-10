// E102 · gancho (TÚ | 7C, misma fuerza), «tres cosas», «lee la vía» y el estudio de las paradas.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { Persona, Soga, Chip, nudo, POSE, accEscalar } from "../../piezas/kit";
import { Muro, Escalando, Mitades, Etiquetas, Barra, Pips, Rotulo, VIA, Y6, POSE_TU, POSE_7C, TU, SIETE, T, F, ROJO, VERDE, AMA, cl, ease, type P } from "./comun";

/** El par TÚ | 7C en la pared. `sube` 0–1: el 7C avanza fluido; TÚ se queda temblando. */
export const Par: React.FC<{ f: number; sube?: number; z?: number }> = ({ f, sube = 0, z = 1.2 }) => {
  const e = accEscalar(VIA, Y6, Y6 - 180, sube, 2), tiembla = Math.sin(f * 2.1) * 5;
  return (
    <Mitades
      izq={<Muro y={Y6} z={z} dy={-120}><Escalando y={Y6} ang={POSE_TU} a={TU} cara="esfuerzo" tiembla={tiembla} /></Muro>}
      der={<Muro y={sube > 0 ? e.p.y : Y6} z={z} dy={-120}><Escalando y={sube > 0 ? e.p.y : Y6} ang={sube > 0 ? e.ang : POSE_7C} a={SIETE} cara="normal" /></Muro>}
    />
  );
};

export const SGancho: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Par f={f} />
      <Etiquetas top={640} />
      <Rotulo t="UN 7C NO TIRA" top={370} k={f + 6} c="#fff" tam={96} />
      <Rotulo t="MÁS QUE TÚ" top={480} k={f + 6} c={AMA} tam={96} />
      <Barra x={270} y={1330} h={190} v={0.72} c={AMA} t="FUERZA" />
      <Barra x={810} y={1330} h={190} v={0.72} c={AMA} t="FUERZA" />
      <div style={{ position: "absolute", top: 1370, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 120, color: "#fff", WebkitTextStroke: `10px ${T}`, paintOrder: "stroke" }}>=</div>
      {void d}
    </AbsoluteFill>
  );
};

export const STres: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("tres") ?? 8;
  return (
    <AbsoluteFill>
      <Par f={f + 86} sube={ease(f, 6, d)} />
      <Etiquetas top={640} />
      <Pips n={0} k={f - fT + 2} />
    </AbsoluteFill>
  );
};

/** «Lee la vía»: Marisa a pie de vía, atada, mirando arriba; una línea de puntos recorre las presas (lo que lee). */
const RUTA = [0, 1, 2, 3, 4, 5, 6].map((i) => ({ x: VIA.xF(VIA.pie - 300 - i * 230) + 10, y: VIA.pie - 300 - i * 230 + (i % 2) * 40 }));
export const SLee: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fL = pal("lee") ?? 6, t = ease(f, fL - 2, d - 4);
  const p = { x: VIA.xF(VIA.pie) - 190, y: VIA.pie }, n = nudo(p), cy = interpolate(f, [0, d], [VIA.pie - 420, VIA.pie - 620], cl);
  const tramo = RUTA.slice(0, 1 + Math.floor(t * (RUTA.length - 1)));
  return (
    <AbsoluteFill>
      <Muro y={cy} z={1.3} dy={60} dx={60}>
        {RUTA.map((r, i) => <g key={i}><ellipse cx={r.x + 10} cy={r.y + 6} rx={22} ry={11} fill="#7C6A55" stroke={T} strokeWidth={4} /></g>)}
        <polyline points={tramo.map((r) => `${r.x - 30},${r.y}`).join(" ")} fill="none" stroke={T} strokeWidth={20} strokeDasharray="4 30" strokeLinecap="round" />
        <polyline points={tramo.map((r) => `${r.x - 30},${r.y}`).join(" ")} fill="none" stroke={AMA} strokeWidth={12} strokeDasharray="4 30" strokeLinecap="round" />
        <Persona p={p} ang={{ ...POSE.pie, cabeza: -44 }} aspecto={SIETE} cara="normal" />
        {/* la cuerda por delante del cuerpo hasta el nudo del arnés (se ve atada) */}
        <Soga pts={[{ x: VIA.xF(VIA.pie - 2300) - 40, y: VIA.pie - 2300 }, { ...n, sag: 30 }]} />
        <circle cx={n.x} cy={n.y} r={11} fill="#FF6A1F" stroke={T} strokeWidth={4} />
      </Muro>
      <Pips n={0} k={20} activo={1} />
      <Rotulo t="LEE LA VÍA" top={760} k={f - fL + 3} c={AMA} tam={100} />
    </AbsoluteFill>
  );
};

/** El estudio: dos cronologías de una subida; las paradas (rojo) son menos y más cortas mirando la vía antes. */
const Linea: React.FC<{ top: number; t: number; paradas: [number, number][]; titulo: string; c: string; brilla?: number }> = ({ top, t, paradas, titulo, c, brilla = 0 }) => (
  <div style={{ position: "absolute", top, left: 110, width: 860 }}>
    <div style={{ fontFamily: F, fontWeight: 900, fontSize: 50, color: c, WebkitTextStroke: `7px ${T}`, paintOrder: "stroke", marginBottom: 12 }}>{titulo}</div>
    <div style={{ position: "relative", height: 70, borderRadius: 35, background: "rgba(5,11,20,.75)", border: `6px solid ${T}`, overflow: "hidden" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${t * 100}%`, background: "#6FB2E8" }} />
      {paradas.map(([a, l], i) => a < t ? <div key={i} style={{ position: "absolute", left: `${a * 100}%`, width: `${Math.min(l, t - a) * 100}%`, top: 0, bottom: 0, background: ROJO, boxShadow: brilla ? `0 0 ${20 * brilla}px #fff` : undefined }} /> : null)}
    </div>
  </div>
);
export const SEstudio: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), f29 = pal("29") ?? 10, fV = pal("veces") ?? Math.round(d * 0.7), fT = pal("tiempo.") ?? Math.round(d * 0.92);
  const t = ease(f, f29 + 10, fV - 4);
  return (
    <AbsoluteFill style={{ background: "#1C2633" }}>
      <AbsoluteFill style={{ filter: "blur(12px) brightness(0.45)" }}><Muro y={Y6} z={0.9} /></AbsoluteFill>
      <Chip texto="29 ESCALADORES · 3 MIN MIRANDO LA VÍA" top={560} k={interpolate(f, [f29 - 2, f29 + 6], [0, 1], cl)} tam={42} />
      <Linea top={760} t={t} titulo="SIN MIRARLA" c="#FF8E7E" paradas={[[0.12, 0.08], [0.3, 0.1], [0.5, 0.07], [0.66, 0.09], [0.84, 0.08]]} brilla={interpolate(f, [fV, fV + 6, fT + 10], [0, 1, 0], cl)} />
      <Linea top={1010} t={t} titulo="MIRÁNDOLA ANTES" c="#8FE0AE" paradas={[[0.35, 0.04], [0.72, 0.04]]} />
      <Chip texto="MENOS PARADAS" top={1290} k={interpolate(f, [fV - 2, fV + 6], [0, 1], cl)} tam={52} color="rgba(47,179,107,.95)" />
      <Chip texto="Y MÁS CORTAS" top={1400} k={interpolate(f, [fT - 4, fT + 4], [0, 1], cl)} tam={52} color="rgba(47,179,107,.95)" />
      <Pips n={f > fT ? 1 : 0} k={20} activo={1} />
    </AbsoluteFill>
  );
};
