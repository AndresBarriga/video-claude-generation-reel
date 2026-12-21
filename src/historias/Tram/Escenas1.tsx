// E119 · gancho (F0), qué es limpiar / de segundo / el tram, remar hasta la chapa.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Persona, Soga, POSE, REPARTO, Chip, Lupa, golpe, type P } from "../../piezas/kit";
import { Mundo, sistema, type Estado } from "./Mundo";
import { VIA, ANCLA, Rotulo, aPantalla, tramo, sv, cl01, lerp } from "./comun";

const ROJO = "#FF4D4F", AMBAR = "#FFC83D";
/** Estado del F0 (y del cierre): colgada lejos de la pared, mano en la exprés del tram, la última exprés de la vía aún puesta. */
export const F0: Estado = { n: 1, s: 0.2, tram: true, manos: "tram", cara: "miedo" };
const camF0 = () => { const { p } = sistema(F0); return { cx: p.x + 90, cy: p.y + 130, z: 1.5 }; };

/** Plano del F0 con sus rótulos. `bal` = balanceo suave (0 en el F0 y en el último fotograma). */
export const PlanoF0: React.FC<{ f: number; bal?: number; rot?: number; suelta?: number; rotulos?: number; suelo?: number }> = ({ f, bal = 0, suelta = 0, rotulos = 1, suelo = 1 }) => {
  const c = camF0(), e = { ...F0, balanceo: bal, suelta }, { an, T } = sistema(e), mid = aPantalla(lerp(an, T, 0.5), c.cx, c.cy, c.z);
  const parpadeo = 0.75 + 0.25 * Math.cos(f / 4);
  return (
    <AbsoluteFill>
      <Mundo e={e} cx={c.cx} cy={c.cy} z={c.z} />
      <Rotulo texto="EXPRÉS DEL TRAM" x={640} y={500} k={rotulos} color={AMBAR} flecha={{ x: mid.x + 18, y: mid.y - 10 }} />
      <Rotulo texto="SUELO" x={540} y={1400} k={suelo} color="#fff" flecha={{ x: 540, y: 1600 }} fondo={`rgba(5,11,20,${0.7 + 0.18 * parpadeo})`} />
    </AbsoluteFill>
  );
};

/** Plano general de la cueva. */
export const camAncha = { cx: 80, cy: 1780, z: 0.41 };

export const PGancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fE = pal("exprés.") ?? Math.round(d * 0.45), fC = pal("caes.") ?? Math.round(d * 0.75);
  const bal = 2.5 * Math.sin(f / 9) * (1 - Math.cos(Math.min(f, 30) / 30 * Math.PI)) / 2;
  if (f < fC - 2) return <AbsoluteFill style={{ transform: `translate(${golpe(f, fE, 4)}px,0)` }}><PlanoF0 f={f} bal={bal} /></AbsoluteFill>;
  const e = { ...F0, manos: "colgado" as const };
  return (
    <AbsoluteFill>
      <Mundo e={e} {...camAncha} />
      <Rotulo texto="SUELO" x={540} y={1380} k={1} flecha={{ x: 540, y: 1520 }} fondo={`rgba(160,20,20,${0.55 + 0.35 * Math.abs(Math.sin(f / 3))})`} />
    </AbsoluteFill>
  );
};

/** «Limpiar es quitar las exprés al bajar» → «lo más fácil: alguien sube de segundo» → «si no, el tram» (esquema arnés → exprés → cuerda del asegurador). */
export const PTram: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fS = pal("segundo.") ?? Math.round(d * 0.4), fN = pal("si") ?? Math.round(d * 0.55), fT = pal("tram.") ?? Math.round(d * 0.9), fAr = pal("arnés") ?? Math.round(d * 0.7), fCu = pal("cuerda") ?? Math.round(d * 0.8);
  const fase = f < fS - 30 ? 0 : f < fN - 2 ? 1 : 2;
  if (fase === 0) {
    // bajando sin tram en una vía normal: las exprés desaparecen de arriba abajo
    const k = tramo(f, 6, fS - 34), n = 5 - Math.floor(k * 3.99), y = VIA.chapas[Math.max(0, n - 1)] + 120;
    const e: Estado = { n, libre: { x: VIA.hipX(y) - 30, y }, manos: "chapa", cara: "normal" };
    const { p } = sistema(e);
    return <AbsoluteFill><Mundo e={e} cx={p.x + 150} cy={p.y + 200} z={0.85} /><Rotulo texto="LIMPIAR = QUITAR LAS EXPRÉS AL BAJAR" x={540} y={470} k={tramo(f, 0, 8)} tam={44} /></AbsoluteFill>;
  }
  if (fase === 1) {
    // de segundo: otra persona sube con la cuerda desde arriba y quita las exprés subiendo
    const k = tramo(f, fS - 30, fN), y = VIA.chapas[0] + 220 - k * 520, p = VIA.cadera(y), desde = VIA.chapas.filter((c) => c + 54 > y - 40).length;
    const sube = [ANCLA, ...VIA.chapas.map((_, i) => VIA.mos(i)).filter((_, i) => i >= desde).reverse(), { x: p.x + 18, y: p.y - 6, sag: 6 }];
    return (
      <AbsoluteFill>
        <Mundo e={{ n: 5, desde, oculto: true }} cx={760} cy={2060} z={0.8} extra={<><Soga pts={sube} /><Persona p={p} ang={POSE.agarreMira} aspecto={REPARTO.nueva} cara="esfuerzo" /></>} />
        <Chip texto="Lo más fácil: que alguien suba de segundo" top={470} tam={44} k={tramo(f, fS - 30, fS - 20)} />
      </AbsoluteFill>
    );
  }
  // el tram: plano medio que baja por la cuerda del asegurador
  const e: Estado = { n: 3, s: 0.45, tram: true, manos: "colgado", cara: "normal", brillo: f >= fCu - 2 ? "cuerda" : undefined };
  const { an, p } = sistema(e), z = 0.95, c = { cx: p.x + 120, cy: p.y + 300 }, a = aPantalla(an, c.cx, c.cy, z);
  return (
    <AbsoluteFill>
      <Mundo e={e} cx={c.cx} cy={c.cy} z={z} />
      <Rotulo texto="TU ARNÉS" x={a.x - 200} y={a.y + 120} k={tramo(f, fAr - 2, fAr + 6)} tam={40} flecha={{ x: a.x - 10, y: a.y + 10 }} />
      <Rotulo texto="CUERDA DE TU ASEGURADOR" x={620} y={1420} k={tramo(f, fCu - 2, fCu + 6)} tam={40} color="#FFB27F" />
      <Rotulo texto="EXPRÉS DEL TRAM" x={a.x + 120} y={a.y - 190} k={tramo(f, fT - 2, fT + 8)} color={AMBAR} flecha={{ x: a.x + 18, y: a.y - 30 }} />
    </AbsoluteFill>
  );
};

/** «Tiras de esa cuerda, remas hasta cada chapa y quitas las exprés de la vía». */
export const PRema: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fR = pal("remas") ?? Math.round(d * 0.3), fV = pal("vía.") ?? Math.round(d * 0.8);
  const llega = sv(tramo(f, 0, fV - 10)), quita = tramo(f, fV - 8, fV + 4);
  const e: Estado = { n: quita < 1 ? 3 : 2, s: 0.42 - 0.36 * llega, tram: true, manos: llega > 0.95 ? "chapa" : "rema", rema: f / 22, cara: "esfuerzo" };
  const { p } = sistema(e), c = { cx: p.x + 160, cy: p.y + 160, z: 1.3 }, q = aPantalla(VIA.mos(2), c.cx, c.cy, c.z);
  return (
    <AbsoluteFill>
      <Mundo e={e} {...c} />
      <Rotulo texto="TIRAS Y REMAS" x={540} y={470} k={tramo(f, fR - 2, fR + 6) * (1 - tramo(f, fV - 10, fV - 4))} tam={46} />
      <Rotulo texto="EXPRÉS DE LA VÍA" x={540} y={470} k={tramo(f, fV - 6, fV + 4)} color="#8FD3FF" flecha={{ x: q.x, y: q.y - 30 }} />
      {quita > 0 && quita < 1 && <div style={{ position: "absolute", left: q.x - 60, top: q.y - 60, width: 120, height: 120, borderRadius: "50%", border: "8px solid #fff", opacity: 1 - quita }} />}
    </AbsoluteFill>
  );
};
export { cl01, ROJO, Lupa };
