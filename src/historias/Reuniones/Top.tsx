// E93 · varios pegues (cintas por debajo de la reunión) y la regla (bien / mal estado).
import React from "react";
import { useCurrentFrame } from "remotion";
import { MosquetonGrande } from "../../piezas/kit";
import { Roca, Reunion2, Hilo, Cinta, Tick, Paso, Chip, Pill, T, F, ROJO, mezcla, pop, type P } from "./comun";

export const RTop: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cintas") ?? Math.round(d * 0.3), fU = pal("último") ?? Math.round(d * 0.7);
  const n = f < fC ? 0 : Math.min(3, 1 + Math.floor((f - fC) / 14)), ultimo = f >= fU, k = mezcla(f, fU, fU + 24);
  const lx = 260, rx = 820, ry = 680, bx = 540, by = 1260;
  return (
    <>
      <Roca>
        <Reunion2 cx={540} cy={ry} sep={560} r={110} f={f} />
        {[lx, rx].map((x) => <g key={x}><Cinta x1={x} y1={ry + 160} x2={bx} y2={by - 40} /><MosquetonGrande x={x} y={ry + 150} s={0.5} rosca={1} /></g>)}
        <MosquetonGrande x={bx} y={by} s={0.8} rosca={1} />
        <g opacity={1 - k}><Hilo d={`M470 1750 Q480 1450 ${bx - 20} ${by - 10} Q${bx} ${by - 40} ${bx + 20} ${by - 10} Q600 1450 610 1750`} /></g>
        {k > 0 && <Hilo d={`M470 1750 Q470 1300 ${rx - 60} ${ry + 100} Q${rx} ${ry + 30} ${rx + 40} ${ry + 100} Q ${rx + 90} 1300 700 1750`} p={k} />}
        <text x={880} y={1500} fontFamily={F} fontWeight={900} fontSize={150} fill={T} textAnchor="middle">×{n}</text>
        <text x={880} y={1580} fontFamily={F} fontWeight={900} fontSize={40} fill={T} textAnchor="middle">PEGUES</text>
      </Roca>
      <Paso n={3} t="¿VARIOS PEGUES?" k={f + 6} top={470} />
      <Pill t={ultimo ? "SOLO EL ÚLTIMO BAJA POR LA REUNIÓN" : "TUS CINTAS, POR DEBAJO"} top={1700} k={f} ok tam={44} neutro={!ultimo} />
    </>
  );
};

export const RRegla: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cómo") ?? Math.round(d * 0.55);
  return (
    <>
      <Roca tono="#F3EFD9">
        <Reunion2 cx={540} cy={900} sep={460} r={95} f={f} />
        <Tick x={870} y={900} ok k={f - 4} />
        <g opacity={f >= fC - 2 ? pop(f - fC + 8) : 0}><Reunion2 cx={540} cy={1400} sep={460} r={95} mal={1} f={f} /><Tick x={870} y={1400} ok={false} k={f - fC + 4} /></g>
        <text x={540} y={1130} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill={T}>IGUAL DE ANILLAS…</text>
      </Roca>
      <Chip t="NO POR SU NOMBRE" k={f + 6} top={470} tam={60} />
      {f >= fC - 2 && <Chip t="SINO POR CÓMO ESTÁ" k={f - fC + 6} top={620} tam={60} />}
    </>
  );
};
