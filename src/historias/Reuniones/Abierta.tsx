// E93 · reunión abierta: cuerno (gancho en G, sin cerrar) o mosquetón fijo con cierre; y bajar sin desatarse.
import React from "react";
import { useCurrentFrame } from "remotion";
import { MosquetonGrande } from "../../piezas/kit";
import { Roca, Cuerno, Hilo, Calavera, Paso, Pill, T, ROJO, ACERO, pop, mezcla, FONDO_CUERNO, type P } from "./comun";

export const RAbierta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cuernos") ?? 10, fM = pal("mosquetones") ?? Math.round(d * 0.45);
  return (
    <>
      <Roca>
        {f >= fC - 6 && <g transform={`translate(0 ${60 * (1 - pop(f - fC + 6))})`}><Cuerno x={330} y={640} s={1.3} /></g>}
        {f >= fM - 6 && <g opacity={pop(f - fM + 6)}>
          <circle cx={790} cy={640} r={34} fill="none" stroke={T} strokeWidth={30} /><circle cx={790} cy={640} r={34} fill="none" stroke={ACERO} strokeWidth={16} />
          <MosquetonGrande x={790} y={870} s={1.7} rosca={1} />
          <g transform="translate(790 1330)"><rect x={-45} y={-110} width={90} height={220} rx={14} fill="#3D7BE0" stroke={T} strokeWidth={8} /><path d="M-80 -140 L80 140 M80 -140 L-80 140" stroke={ROJO} strokeWidth={16} strokeLinecap="round" /></g>
        </g>}
      </Roca>
      <Paso n={1} t="ABIERTA · CUERNOS" k={f + 6} top={470} />
      {f >= fC && <Pill t="CUERNOS" top={1550} k={f - fC} neutro tam={46} />}
      {f >= fM && <Pill t="FIJO, CON CIERRE · NO ES UNA EXPRÉS" top={1650} k={f - fM} neutro tam={42} />}
    </>
  );
};

export const RBaja: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("desatarte") ?? Math.round(d * 0.4), fN = pal("nunca") ?? Math.round(d * 0.62);
  const baja = mezcla(f, 6, fD), gy = 600 + 125 * 1.2, s = 1.2;
  const camino = `M300 ${1750 - 400 * baja} L300 1000 Q300 ${gy} 346 ${gy} L706 ${gy} Q770 ${gy} 770 1000 L770 ${1750 - 400 * baja}`;
  return (
    <>
      <Roca>
        <Hilo d={camino} />
        <Cuerno x={360} y={600} s={s} /><Cuerno x={720} y={600} s={s} />
        {f >= fN && <Calavera x={540} y={1230} s={1.4} k={f - fN + 4} />}
      </Roca>
      <Paso n={1} t="ABIERTA · CUERNOS" k={f + 6} top={470} />
      {f >= fD && f < fN && <Pill t="SIN DESATARTE" top={1650} k={f - fD} ok tam={52} />}
      {f >= fN && <Pill t="NUNCA POR ENCIMA" top={1600} k={f - fN} tam={58} />}
    </>
  );
};
