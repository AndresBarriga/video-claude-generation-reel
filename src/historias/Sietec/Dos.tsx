// E102 · «carga los pies» (flechas de peso), oxígeno, «el pie a la primera» (tantear vs colocar), la prueba y el cierre.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Chip, mano } from "../../piezas/kit";
import { Muro, Escalando, Mitades, Etiquetas, Barra, Pips, Rotulo, VIA, Y6, POSE_TU, POSE_7C, TU, SIETE, pie, T, F, ROJO, VERDE, AMA, cl, ease, type P } from "./comun";
import { Par } from "./Uno";
import type { Angulos } from "../../piezas/kit";

/** Flecha de peso hacia abajo (mundo) desde (x, y), largo l. */
const Peso: React.FC<{ x: number; y: number; l: number; c: string; k: number }> = ({ x, y, l, c, k }) => {
  if (k <= 0) return null;
  const L = l * Math.min(1, k);
  return (
    <g>
      <path d={`M${x} ${y} V${y + L}`} stroke={T} strokeWidth={30} strokeLinecap="round" /><path d={`M${x} ${y} V${y + L}`} stroke={c} strokeWidth={18} strokeLinecap="round" />
      <path d={`M${x - 26} ${y + L - 22} L${x} ${y + L + 8} L${x + 26} ${y + L - 22}`} fill="none" stroke={T} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x - 26} ${y + L - 22} L${x} ${y + L + 8} L${x + 26} ${y + L - 22}`} fill="none" stroke={c} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};
/** Flechas en manos (tirón) y pies (peso). `mucho` = qué extremo carga: "pies" o "brazos". */
const Cargas: React.FC<{ ang: Angulos; mucho: "pies" | "brazos"; k: number }> = ({ ang, mucho, k }) => {
  const p = VIA.cadera(Y6), mA = mano(ang, "A"), pA = pie(ang.piernaA), pB = pie(ang.piernaB);
  const lp = mucho === "pies" ? 150 : 50, lm = mucho === "pies" ? 45 : 140;
  return (
    <g>
      {/* flechas al lado del cuerpo: no tapan cara ni pies */}
      <Peso x={p.x - 62} y={p.y + mA.y + 30} l={lm} c={mucho === "brazos" ? ROJO : VERDE} k={k} />
      <Peso x={p.x - 30} y={p.y + Math.max(pA.y, pB.y) + 40} l={lp} c={mucho === "pies" ? VERDE : ROJO} k={k} />
    </g>
  );
};

export const SPies: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fP = pal("pies.") ?? 20, k = interpolate(f, [fP - 10, fP + 4], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Mitades
        izq={<Muro y={Y6} z={1.35} dy={-40}><Escalando y={Y6} ang={POSE_TU} a={TU} cara="esfuerzo" tiembla={Math.sin(f * 2.1) * 4} /><Cargas ang={POSE_TU} mucho="brazos" k={k} /></Muro>}
        der={<Muro y={Y6} z={1.35} dy={-40}><Escalando y={Y6} ang={POSE_7C} a={SIETE} /><Cargas ang={POSE_7C} mucho="pies" k={k} /></Muro>}
      />
      <Etiquetas top={640} />
      <Pips n={1} k={20} activo={2} />
      <Rotulo t="CARGA LOS PIES" top={1440} k={f - 2} c={AMA} tam={96} />
      {void d}
    </AbsoluteFill>
  );
};

export const SOxigeno: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fP = pal("principiantes") ?? 4, fB = pal("brazos.") ?? Math.round(d * 0.45), fO = pal("oxígeno.") ?? Math.round(d * 0.85);
  const vT = interpolate(f, [fO - 30, fO + 6], [0.35, 0.92], cl), v7 = interpolate(f, [fO - 30, fO + 6], [0.3, 0.42], cl);
  return (
    <AbsoluteFill>
      <Mitades
        izq={<Muro y={Y6} z={1.35} dy={-40}><Escalando y={Y6} ang={POSE_TU} a={TU} cara="esfuerzo" tiembla={Math.sin(f * 2.1) * (3 + 4 * vT)} /><Cargas ang={POSE_TU} mucho="brazos" k={interpolate(f, [fB - 8, fB], [0.6, 1.2], cl)} /></Muro>}
        der={<Muro y={Y6} z={1.35} dy={-40}><Escalando y={Y6} ang={POSE_7C} a={SIETE} /><Cargas ang={POSE_7C} mucho="pies" k={1} /></Muro>}
      />
      <Etiquetas top={660} />
      <Chip texto="ESTUDIO: PRINCIPIANTES VS NIVEL MEDIO" top={560} k={interpolate(f, [fP - 2, fP + 6], [0, 1], cl)} tam={38} />
      <Barra x={150} y={1180} h={260} v={vT} c={ROJO} t="OXÍGENO" />
      <Barra x={930} y={1180} h={260} v={v7} c={VERDE} t="OXÍGENO" />
      <Pips n={2} k={20} activo={2} />
    </AbsoluteFill>
  );
};

/** Un pie que tantea: sube y baja `n` veces (fase f) sobre la misma presa; el otro coloca una vez. */
const tantea = (base: Angulos, lift: number): Angulos => ({ ...base, piernaA: [base.piernaA[0] - 22 * lift, base.piernaA[1] - 34 * lift] });
const Pies: React.FC<{ f: number; d: number; fIni: number; marcador?: boolean }> = ({ f, d, fIni, marcador = true }) => {
  const g = Math.max(0, f - fIni), per = 18, nT = Math.min(3, Math.floor(g / per) + (g > 0 ? 1 : 0)), fase = g % per;
  const liftT = g <= 0 ? 0 : g >= per * 3 ? 0 : Math.sin((fase / per) * Math.PI);
  const lift7 = interpolate(g, [0, 10, 22], [0, 1, 0], cl);
  const p = VIA.cadera(Y6), pAt = pie(POSE_TU.piernaA), pA7 = pie(POSE_7C.piernaA);
  return (
    <>
      <Mitades
        izq={<Muro y={Y6} z={1.9} dy={150} dx={60}><Escalando y={Y6} ang={tantea(POSE_TU, liftT)} holds={POSE_TU} a={TU} cara="esfuerzo" />
          {g > 0 && fase < 4 && g < per * 3 + 4 && <text x={p.x + pAt.x + 40} y={p.y + pAt.y - 30} fontFamily={F} fontWeight={900} fontSize={44} fill="#fff" stroke={T} strokeWidth={8} paintOrder="stroke">TOC</text>}</Muro>}
        der={<Muro y={Y6} z={1.9} dy={150} dx={60}><Escalando y={Y6} ang={tantea(POSE_7C, lift7)} holds={POSE_7C} a={SIETE} />
          {g > 22 && <circle cx={p.x + pA7.x + 4} cy={p.y + pA7.y + 6} r={46} fill="none" stroke={VERDE} strokeWidth={10} />}</Muro>}
      />
      {marcador && g > 0 && <div style={{ position: "absolute", top: 1060, left: 170, width: 200, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 110, color: ROJO, WebkitTextStroke: `9px ${T}`, paintOrder: "stroke" }}>×{nT}</div>}
      {marcador && g > 22 && <div style={{ position: "absolute", top: 1060, left: 710, width: 200, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 110, color: VERDE, WebkitTextStroke: `9px ${T}`, paintOrder: "stroke" }}>×1</div>}
      {void d}
    </>
  );
};

export const SPrimera: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fP = pal("pie") ?? 14;
  return (
    <AbsoluteFill>
      <Pies f={f} d={d} fIni={fP} marcador={false} />
      <Etiquetas top={1250} />
      <Pips n={2} k={20} activo={3} />
      <Rotulo t="EL PIE, A LA PRIMERA" top={1440} k={f - fP + 2} c={AMA} tam={84} />
    </AbsoluteFill>
  );
};

export const STantea: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("tantean") ?? 20, fR = pal("recolocarlo") ?? Math.round(d * 0.6);
  return (
    <AbsoluteFill>
      <Pies f={f} d={d} fIni={fR - 6} />
      <Etiquetas top={1250} />
      <Pips n={f > fR + 60 ? 3 : 2} k={20} activo={3} />
      <Rotulo t="TANTEAN MENOS" top={1450} k={f - fT + 3} c="#fff" tam={80} />
    </AbsoluteFill>
  );
};

/** La prueba: TÚ coloca el pie despacio y en silencio (icono de sonido tachado). */
export const SPrueba: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fR = pal("ruido") ?? Math.round(d * 0.55);
  const lift = interpolate(f, [8, 30, 70], [0, 1, 0], cl);
  const tacha = interpolate(f, [fR - 2, fR + 8], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Muro y={Y6} z={1.9} dy={150} dx={60}><Escalando y={Y6} ang={tantea(POSE_7C, lift)} holds={POSE_7C} a={TU} cara="normal" /></Muro>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <g transform="translate(830 720)" opacity={Math.min(1, f / 6)}>
          <circle r={110} fill="#F7F4EE" stroke={T} strokeWidth={10} />
          <path d="M-60 -25 H-25 L15 -60 V60 L-25 25 H-60 Z" fill={T} />
          <path d="M35 -30 q25 30 0 60 M55 -50 q45 50 0 100" stroke={T} strokeWidth={10} fill="none" strokeLinecap="round" />
          {tacha > 0 && <path d={`M-80 -80 L${-80 + 160 * tacha} ${-80 + 160 * tacha}`} stroke={ROJO} strokeWidth={22} strokeLinecap="round" />}
        </g>
      </svg>
      <Chip texto="PRÓXIMO CALENTAMIENTO" top={470} k={interpolate(f, [2, 10], [0, 1], cl)} tam={44} />
      <Rotulo t="PIES EN SILENCIO" top={1440} k={f - fR + 3} c={AMA} tam={96} />
      {void d}
    </AbsoluteFill>
  );
};

export const SCierre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Par f={f} sube={ease(f, 0, d)} z={1.3} />
      <Etiquetas top={640} />
      <Chip texto="Guárdalo para tu próxima sesión" top={1440} k={interpolate(f, [2, 10], [0, 1], cl)} tam={46} />
    </AbsoluteFill>
  );
};
