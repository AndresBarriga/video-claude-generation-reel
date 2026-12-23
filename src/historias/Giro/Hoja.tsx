// E127 · hoja de prueba: la misma presa en sus cuatro posiciones, con la mano 3D. Solo para aprobar antes de animar.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Mano3D, type Cam } from "../../piezas/mano3d/Mano3D";
import { fuenteTitulo } from "../../tema";
import { Espalda, POSTURAS } from "./Espalda";

export const GIROS = [
  { e: "agarra", giro: 0, t: "CANTO ARRIBA" }, { e: "lateral", giro: -90, t: "LATERAL" },
  { e: "invertido", giro: 180, t: "INVERTIDO" }, { e: "gaston", giro: 90, t: "GASTÓN" },
] as const;
export const CAM_GIRO: Cam = { pos: [1.2, 2.6, 11], mira: [0, -0.35, 0.5] };
/** Presa de frente en pequeño: un solo canto (claro) y tres lados en rampa. */
export const PresaChica: React.FC<{ x: number; y: number; giro: number }> = ({ x, y, giro }) => <g style={{ filter: "drop-shadow(16px 20px 0 rgba(70,74,98,.8))" }}><g transform={`translate(${x} ${y}) rotate(${-giro}) scale(1.12)`}><path d="M-66 -16 H66 Q74 -16 71 -4 L46 46 Q42 54 32 54 H-32 Q-42 54 -46 46 L-71 -4 Q-74 -16 -66 -16 Z" fill="#F0642F" stroke="#141B26" strokeWidth={6} strokeLinejoin="round" /><path d="M-68 -12 H68 L64 4 H-64 Z" fill="#FFC48A" /><path d="M-30 -10 Q-10 -16 8 -8 Q24 -12 32 -6 L28 0 H-26 Z" fill="#F7F4EC" opacity={0.85} /><path d="M20 8 H60 L42 46 H8 Z" fill="#B23F14" opacity={0.5} /><circle cx={36} cy={22} r={10} fill="#AEB6C0" stroke="#141B26" strokeWidth={5} /></g></g>;
/** Presas del roco: relleno, sombra propia, brillo, tornillo y magnesio. */
export const PresaR: React.FC<{ x: number; y: number; c: string; s?: number; r?: number }> = ({ x, y, c, s = 1, r = 0 }) => <g style={{ filter: "drop-shadow(12px 15px 0 rgba(70,74,98,.75))" }}><g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-50 4 Q-54 -20 -24 -22 Q20 -28 46 -14 Q58 2 42 20 Q8 32 -30 26 Q-48 20 -50 4 Z" fill={c} stroke="#141B26" strokeWidth={6} /><path d="M10 -20 Q50 -14 44 14 Q20 28 -14 26 Q22 12 10 -20 Z" fill="#000" opacity={0.25} /><path d="M-36 -8 Q-20 -18 2 -16" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} /><circle cx={2} cy={6} r={7} fill="#141B26" /></g></g>;
/** Muro del rocódromo visto de frente: paneles, tuercas, dos volúmenes con caras y vías de otros colores. */
const Muro: React.FC = () => <g>
  <rect x={0} y={200} width={1080} height={1300} fill="#D8D2C4" />
  {[430, 870].map((x) => <path key={x} d={`M${x} 200 V1500`} stroke="#BFB7A5" strokeWidth={5} />)}{[560, 1060].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#BFB7A5" strokeWidth={5} />)}
  {Array.from({ length: 80 }, (_, k) => <circle key={k} cx={(k % 8) * 140 + (Math.floor(k / 8) % 2) * 70} cy={262 + Math.floor(k / 8) * 126} r={7} fill="#8E897F" />)}
  <g style={{ filter: "drop-shadow(26px 32px 0 rgba(70,74,98,.55))" }} stroke="#141B26" strokeWidth={6} strokeLinejoin="round"><path d="M640 1420 L800 1230 L930 1430 Z" fill="#8FA3B8" /><path d="M800 1230 L930 1430 L790 1360 Z" fill="#667A92" /><path d="M640 1420 L790 1360 L930 1430 Z" fill="#A9BACB" /></g>
  <g style={{ filter: "drop-shadow(22px 26px 0 rgba(70,74,98,.55))" }} stroke="#141B26" strokeWidth={6} strokeLinejoin="round"><path d="M700 250 L890 300 L780 430 Z" fill="#A9BACB" /><path d="M890 300 L780 430 L800 340 Z" fill="#667A92" /></g>
  {([[120, 330, "#7A55D6", 0.8, 20], [560, 360, "#3FA76A", 0.75, -12], [830, 620, "#3FA76A", 0.9, 30], [840, 980, "#7A55D6", 0.7, -20], [110, 1290, "#3FA76A", 0.85, 10], [300, 1430, "#7A55D6", 0.7, 0]] as const).map(([x, y, c, s, r], i) => <PresaR key={i} x={x} y={y} c={c} s={s} r={r} />)}
  <rect x={0} y={200} width={1080} height={1300} fill="url(#luz)" />
</g>;
export const FlechaR: React.FC<{ x: number; y: number; ang: number; c: string }> = ({ x, y, ang, c }) => <path transform={`translate(${x} ${y}) rotate(${ang})`} d="M0 -13 H92 V-38 L146 0 L92 38 V13 H0 Z" fill={c} stroke="#141B26" strokeWidth={7} strokeLinejoin="round" />;
const AZ = "#2F7DE0";
const OTRAS: Record<string, [number, number][]> = { agarra: [[385, 806], [632, 1404], [382, 1384]], lateral: [[142, 912], [570, 1170], [492, 1290]], invertido: [[350, 378], [610, 1030], [216, 1040]], gaston: [[225, 911], [570, 1340], [176, 1220]] };
/** Mano (amarilla) y pies o cuerpo (verde): [x, y, ángulo]. */
const FUERZAS: Record<string, { mano: number[]; op: number[] }> = { agarra: { mano: [720, 640, 90], op: [0, 0, 0] }, lateral: { mano: [520, 570, 180], op: [660, 1170, 0] }, invertido: { mano: [720, 790, -90], op: [720, 960, 90] }, gaston: { mano: [660, 520, 0], op: [320, 1330, 180] } };
export const Hoja: React.FC = () => (
  <AbsoluteFill style={{ background: "#141B26" }}>
    {GIROS.map((g, i) => (
      <React.Fragment key={g.e}>
        <div style={{ position: "absolute", left: i * 540, top: 0, width: 536, height: 860, overflow: "hidden" }}>
          <div style={{ width: 1080, height: 1920, transform: "scale(.5)", transformOrigin: "0 0", position: "relative" }}>
            <Mano3D tipo="canto" de={g.e} giro={g.giro} cam={CAM_GIRO} />
            <div style={{ position: "absolute", top: 90, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 84, color: "#081120" }}>{g.t}</div>
          </div>
        </div>
        <svg viewBox="60 250 860 1190" style={{ position: "absolute", left: i * 540, top: 864, width: 536, height: 742, background: "#D8D2C4" }}>
          <defs><radialGradient id="luz" cx=".4" cy=".35" r=".8"><stop offset=".45" stopColor="#fff" stopOpacity={0.1} /><stop offset="1" stopColor="#2A2F45" stopOpacity={0.42} /></radialGradient></defs>
          <Muro />{OTRAS[g.e].map(([x, y], k) => <PresaR key={k} x={x} y={y} c={AZ} />)}
          <PresaChica x={540} y={700} giro={g.giro} />
          <Espalda p={POSTURAS[g.e]} gesto={g.e === "agarra" ? "alivio" : g.e === "invertido" ? "normal" : "esfuerzo"} />
          <FlechaR x={FUERZAS[g.e].mano[0]} y={FUERZAS[g.e].mano[1]} ang={FUERZAS[g.e].mano[2]} c="#FFC83D" />
          {g.e !== "agarra" && <FlechaR x={FUERZAS[g.e].op[0]} y={FUERZAS[g.e].op[1]} ang={FUERZAS[g.e].op[2]} c="#3FD07F" />}
        </svg>
      </React.Fragment>
    ))}
  </AbsoluteFill>
);
