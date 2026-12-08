// E96 · 2 Rebobina (◀◀ hasta el anclaje; plano enorme de la pared, los dos en la reunión) · 3 Balanza (bajan a la vez, contrapeso).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Foco, Chip } from "../../piezas/kit";
import { PlanoP, Rapelador, Anclaje, Rotulo, rapel, ANC, VP, REPISA, ARBUSTO, BRAD, COMP, T, type P } from "./comun";

const finComp = { x: VP.xF(REPISA) - 200, y: REPISA - 8 }, finBrad = { x: VP.xF(ARBUSTO) - 60, y: ARBUSTO - 30 };
const ease = (t: number) => { const x = Math.max(0, Math.min(1, t)); return 1 - Math.pow(1 - x, 3); };

export const PRebobina: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fG = pal("Gobright,") ?? pal("Gobright") ?? 20, fP = pal("Potrero") ?? Math.round(d * 0.55);
  const R = 12, rew = f < R;
  if (rew) {
    const t = f / R;
    return (
      <>
        <PlanoP cx={560} cy={1700 - 1500 * t} z={1.2 - 0.5 * t}>
          <Anclaje />
          <Rapelador y={1100 - 700 * t} aspecto={COMP} fin={finComp} />
          <Rapelador y={1500 - 1000 * t} aspecto={BRAD} fin={finBrad} />
        </PlanoP>
        <div style={{ position: "absolute", inset: 0, background: "rgba(40,48,60,.35)" }} />
        <Rotulo t="◀◀" top={820} k={f + 12} tam={220} />
      </>
    );
  }
  const t = ease((f - R) / (d - R));
  return (
    <>
      <PlanoP cx={600 - 40 * t} cy={1900 - 1300 * t} z={0.3 + 0.55 * t}>
        <Anclaje />
        <Rapelador y={ANC.y + 120} aspecto={COMP} fin={finComp} />
        <Rapelador y={ANC.y + 300} aspecto={BRAD} fin={finBrad} />
        <Foco x={rapel(ANC.y + 300).p.x} y={ANC.y + 260} r={130} k={(f - fG + 2) / 6} />
      </PlanoP>
      <Chip texto="BRAD GOBRIGHT" top={1380} k={(f - fG + 2) / 8} tam={60} />
      <Chip texto="EL POTRERO CHICO · MÉXICO · 2019" top={1480} k={(f - fP + 2) / 8} tam={46} />
    </>
  );
};

/** Flecha de peso (mundo): de la persona al anclaje. */
const Tiro: React.FC<{ x1: number; y1: number; x2: number; y2: number; k: number }> = ({ x1, y1, x2, y2, k }) => k <= 0 ? null : (
  <g opacity={Math.min(1, k)}>
    <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * Math.min(1, k)} y2={y1 + (y2 - y1) * Math.min(1, k)} stroke={T} strokeWidth={22} strokeLinecap="round" />
    <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * Math.min(1, k)} y2={y1 + (y2 - y1) * Math.min(1, k)} stroke="#FFE3A0" strokeWidth={12} strokeLinecap="round" />
  </g>
);

export const PBalanza: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fV = pal("vez,") ?? pal("vez") ?? 14, fC = pal("contrapeso") ?? Math.round(d * 0.7);
  const yC = ANC.y + 360 + f * 2.2, yB = ANC.y + 560 + f * 2.2, a = rapel(yC, f / 30), b = rapel(yB, f / 30 + 0.5);
  const kC = (f - fC + 4) / 10;
  return (
    <>
      <PlanoP cx={520} cy={ANC.y + 520 + f * 1.6} z={1.15}>
        <Anclaje />
        <Rapelador y={yC} t={f / 30} aspecto={COMP} fin={finComp} />
        <Rapelador y={yB} t={f / 30 + 0.5} aspecto={BRAD} fin={finBrad} />
        <Tiro x1={a.p.x - 150} y1={a.p.y} x2={ANC.x - 150} y2={ANC.y + 40} k={kC} />
        <Tiro x1={b.p.x - 230} y1={b.p.y} x2={ANC.x - 230} y2={ANC.y + 40} k={kC - 0.3} />
        {kC > 0.6 && <text x={ANC.x - 190} y={ANC.y - 20} fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={90} fill="#FFE3A0" stroke={T} strokeWidth={10} paintOrder="stroke" textAnchor="middle">=</text>}
      </PlanoP>
      <Chip texto="LOS DOS A LA VEZ" top={1420} k={(f - fV + 2) / 8} tam={56} />
      {kC > 0 && <Rotulo t="CONTRAPESO" top={1520} k={f - fC + 4} tam={80} col="#FFE3A0" />}
    </>
  );
};
