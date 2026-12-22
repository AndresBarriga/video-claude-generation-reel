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
export const PresaChica: React.FC<{ x: number; y: number; giro: number }> = ({ x, y, giro }) => <g transform={`translate(${x} ${y}) rotate(${-giro})`}><path d="M-66 -16 H66 Q74 -16 71 -4 L46 46 Q42 54 32 54 H-32 Q-42 54 -46 46 L-71 -4 Q-74 -16 -66 -16 Z" fill="#F0642F" stroke="#141B26" strokeWidth={6} strokeLinejoin="round" /><path d="M-60 -13 H60 V-2 H-60 Z" fill="#FFC48A" /><circle cx={34} cy={18} r={8} fill="#141B26" /></g>;
const Flecha: React.FC<{ x: number; y: number; ang: number; c: string }> = ({ x, y, ang, c }) => <path transform={`translate(${x} ${y}) rotate(${ang})`} d="M0 -13 H92 V-38 L146 0 L92 38 V13 H0 Z" fill={c} stroke="#141B26" strokeWidth={7} strokeLinejoin="round" />;
const OTRAS: Record<string, [number, number, string][]> = {
  agarra: [[392, 780, "#3D7BE0"], [590, 1372, "#3D7BE0"], [405, 1362, "#3D7BE0"]], lateral: [[150, 970, "#3D7BE0"], [585, 1140, "#3D7BE0"], [508, 1240, "#3D7BE0"]],
  invertido: [[370, 383, "#3D7BE0"], [575, 992, "#3D7BE0"], [265, 1007, "#3D7BE0"]], gaston: [[330, 842, "#3D7BE0"], [540, 1247, "#3D7BE0"], [250, 1137, "#3D7BE0"]],
};
/** Mano (amarilla) y pies o cuerpo (verde): [x, y, ángulo]. */
const FUERZAS: Record<string, { mano: number[]; op: number[] }> = { agarra: { mano: [660, 640, 90], op: [660, 640, 90] }, lateral: { mano: [510, 560, 180], op: [650, 1130, 0] }, invertido: { mano: [690, 760, -90], op: [660, 960, 90] }, gaston: { mano: [660, 560, 0], op: [215, 1110, 180] } };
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
          {Array.from({ length: 70 }, (_, k) => <circle key={k} cx={(k % 7) * 150 + (Math.floor(k / 7) % 2) * 75} cy={260 + Math.floor(k / 7) * 125} r={7} fill="#8E897F" />)}
          {OTRAS[g.e].map(([x, y, c], k) => <ellipse key={k} cx={x} cy={y} rx={42} ry={20} fill={c} stroke="#141B26" strokeWidth={6} />)}
          <PresaChica x={540} y={700} giro={g.giro} />
          <Espalda p={POSTURAS[g.e]} />
          <Flecha x={FUERZAS[g.e].mano[0]} y={FUERZAS[g.e].mano[1]} ang={FUERZAS[g.e].mano[2]} c="#FFC83D" />
          {g.e !== "agarra" && <Flecha x={FUERZAS[g.e].op[0]} y={FUERZAS[g.e].op[1]} ang={FUERZAS[g.e].op[2]} c="#3FD07F" />}
        </svg>
      </React.Fragment>
    ))}
  </AbsoluteFill>
);
