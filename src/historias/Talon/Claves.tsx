// E120 · las tres claves: 1 talón encima (no el tobillo) · 2 gira el pie de lado y baja la punta (recto y flojo, resbala) · 3 tira.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Svg } from "../LaPuerta/comun";
import { Plano } from "../../piezas/kit";
import { type P, cuerpo, Tu, PresasVia, VIA, TAL, W, PIES, ASPECTO, lpt, suave, c01, sale } from "./comun";
import { Clave, Marca } from "./Hud";

/** Primer plano: pie de gato de lado sobre una presa. `rot` gira el pie sobre el talón (− = punta arriba, + = punta abajo).
 *  `lado` 0–1 = pie girado de lado (se ve la goma del canto) · `cae` 0–1 resbala · `goma` 0–1 destella la goma clavada. */
const PieGrande: React.FC<{ rot: number; lado?: number; cae?: number; goma?: number; tobillo?: number }> = ({ rot, lado = 0, cae = 0, goma = 0, tobillo = 0 }) => {
  const hx = 520 + cae * 90 + tobillo * 70, hy = 1010 + cae * 260 + tobillo * 75, r = rot + cae * -35;
  return <g>
    <rect width={1080} height={1920} fill="#2E3948" />
    {/* pared desplomada (canto a 43°) con textura de panel */}
    <path d="M-200 300 L1300 1720 L1300 2200 L-200 2200 Z" fill="#BDB7AA" />
    <path d="M-200 300 L1300 1720" stroke="#7F7A70" strokeWidth={8} />
    {/* presa grande */}
    <g transform="rotate(43 560 1040)"><ellipse cx={560} cy={1058} rx={190} ry={74} fill="#3FA76A" stroke="#141B26" strokeWidth={8} /><ellipse cx={540} cy={1030} rx={110} ry={22} fill="#fff" opacity={0.35} /></g>
    {/* pierna (gemelo) que entra desde arriba a la izquierda */}
    <g transform={`translate(${hx} ${hy}) rotate(${r})`}>
      <path d="M-150 -420 L-20 -70" stroke="#141B26" strokeWidth={142} strokeLinecap="round" /><path d="M-150 -420 L-20 -70" stroke={ASPECTO.pantalon} strokeWidth={128} strokeLinecap="round" /><path d="M-120 -400 L-6 -96" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.12} />
      {/* pie de gato: talón en el origen, punta hacia la derecha */}
      <path d={`M-70 -90 Q-90 0 -10 40 L${200 - lado * 20} 40 Q${270 - lado * 30} 34 ${262 - lado * 30} -6 Q240 -40 150 -60 L20 -110 Z`} fill={PIES} stroke="#141B26" strokeWidth={8} />
      {/* goma del talón y suela; con `lado` asoma la banda del canto */}
      <path d="M-78 -60 Q-92 10 -14 42 L40 42 Q-20 10 -30 -70 Z" fill="#1E222B" />
      <path d={`M-10 40 L${200 - lado * 20} 40 Q${270 - lado * 30} 34 ${262 - lado * 30} -6`} stroke="#1E222B" strokeWidth={18 + lado * 14} fill="none" strokeLinecap="round" />
      {goma > 0 && <circle cx={-30} cy={10} r={70 + 30 * goma} fill="#FFE27A" opacity={0.55 * (1 - goma * 0.4)} />}
      <path d="M40 -84 L120 -40 M70 -96 L150 -56" stroke="#141B26" strokeWidth={6} opacity={0.5} />
    </g>
  </g>;
};

/** 23–29 s · Clave 1: el talón encima de la presa, no el tobillo. */
export const Clave1: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kT = pal("talón") ?? Math.round(d * 0.5), kO = pal("tobillo.") ?? Math.round(d * 0.75);
  const mal = f > kO ? suave((f - kO) / 10) : 0; // al decir «tobillo» se ve el pie mal puesto (tobillo sobre la presa)
  return <AbsoluteFill>
    <Svg><PieGrande rot={10} tobillo={mal} /></Svg>
    <Clave n={1} t="TALÓN ENCIMA" k={f - 4} c="#5FD3C2" />
    <Marca x={540} y={680} ok t="TALÓN" k={f < kO ? f - kT : -1} />
    <Marca x={540} y={680} ok={false} t="TOBILLO, NO" k={f - kO} />
  </AbsoluteFill>;
};

/** 29–35 s · Clave 2: gira el pie de lado y baja la punta (la goma se clava) → «recto y flojo» → resbala. */
export const Clave2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kG = pal("gira") ?? 8, kM = pal("Recto") ?? Math.round(d * 0.62), kR = pal("resbala.") ?? Math.round(d * 0.85);
  const bien = suave((f - kG) / 16) * (1 - suave((f - kM) / 8));
  const cae = sale((f - kR) / 12);
  return <AbsoluteFill>
    <Svg><PieGrande rot={-28 + 58 * bien} lado={bien} cae={cae} goma={c01((f - kG - 16) / 8) * (1 - c01((f - kM + 6) / 6))} /></Svg>
    <Clave n={2} t="DE LADO · PUNTA ABAJO" k={f - 2} c="#E2533F" />
    <Marca x={540} y={680} ok t="LA GOMA SE CLAVA" k={f < kM ? f - kG - 18 : -1} />
    <Marca x={540} y={680} ok={false} t="RECTO Y FLOJO" k={f - kM} />
  </AbsoluteFill>;
};

/** 35–40 s · Clave 3: tira (como llevar el talón al culo) y la cadera entra → «solo apoyado» → la cadera sale y el talón se va. */
export const Clave3: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kT = pal("tira,") ?? 6, kC = pal("culo.") ?? Math.round(d * 0.45), kA = pal("Solo") ?? Math.round(d * 0.62);
  const flojo = suave((f - kA) / 14);
  const t = (0.3 + 0.7 * suave((f - kT) / 22)) * (1 - 0.7 * flojo);
  const { h, a } = cuerpo(t, { pieA: 1 - 0.12 * flojo });
  const curl = sale((f - kT) / 14) * (1 - flojo);
  return <AbsoluteFill>
    <Plano via={VIA} cx={600} cy={880} z={2.3} decorado="sala" cintas={false}>
      <PresasVia />
      <Tu h={h} a={a} cara={flojo > 0.5 ? "miedo" : "esfuerzo"} />
      {curl > 0 && <path d={`M${TAL.x - 6} ${TAL.y + 34} Q${(TAL.x + h.x) / 2 + 30} ${TAL.y + 90} ${lpt(TAL, h, curl).x} ${lpt(TAL, h, curl).y + 46}`} stroke="#2FA866" strokeWidth={14} fill="none" strokeLinecap="round" />}
      <path d={`M${h.x + 14} ${h.y} L${W(h.y) - 6} ${h.y}`} stroke={W(h.y) - h.x > 120 ? "#E2533F" : "#2FA866"} strokeWidth={8} strokeDasharray="14 10" />
    </Plano>
    <Clave n={3} t="TIRA" k={f - 2} c="#8E7CC3" />
    <Marca x={540} y={700} ok t="TALÓN AL CULO" k={f < kA ? f - kC : -1} />
    <Marca x={540} y={700} ok={false} t="SOLO APOYADO" k={f - kA} />
  </AbsoluteFill>;
};
export { PIES };
