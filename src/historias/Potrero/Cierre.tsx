// E96 · 8 Checks (1/3 marca de la mitad en el anclaje · 2/3 nudo en cada punta · 3/3 de uno en uno) · 9 Cierre (una punta no dice nada de la otra + envío).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Sello, Envio, Foco, Soga, REPARTO } from "../../piezas/kit";
import { PlanoP, Rapelador, Anclaje, Punta, Rotulo, ANC, VP, REPISA, ARBUSTO, T, VERDE, type P } from "./comun";
import { AnclaCuerda } from "./Trampa";

const finComp = { x: VP.xF(REPISA) - 200, y: REPISA - 8 };

/** Nudo de tope (barril) grande al final de un ramal (mundo). */
const NudoTope: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-22} y={-46} width={44} height={92} rx={20} fill="#FF6A1F" stroke={T} strokeWidth={6} />
    {[-26, -8, 10, 28].map((dy) => <path key={dy} d={`M-20 ${dy} Q0 ${dy - 10} 20 ${dy}`} stroke="#B8460E" strokeWidth={5} fill="none" />)}
    <path d="M0 46 q-4 16 -10 26" stroke="#FF6A1F" strokeWidth={14} strokeLinecap="round" fill="none" />
  </g>
);
const Pips: React.FC<{ n: number }> = ({ n }) => (
  <div style={{ position: "absolute", top: 1330, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
    {[1, 2, 3].map((i) => <div key={i} style={{ width: 84, height: 84, borderRadius: 42, border: "7px solid #050B14", background: i <= n ? VERDE : "rgba(255,255,255,.75)", color: i <= n ? "#fff" : "#050B14", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>{i}</div>)}
  </div>
);

export const PChecks: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), f1 = pal("marca") ?? Math.round(d * 0.15), f2 = pal("Nudo") ?? Math.round(d * 0.45), f3 = pal("uno") ?? Math.round(d * 0.8);
  const n = f >= f3 - 4 ? 3 : f >= f2 - 4 ? 2 : 1;
  const yA = ANC.y + 1050;
  return (
    <>
      {n === 1 && <PlanoP cx={ANC.x - 80} cy={ANC.y + 200} z={2.4}><Anclaje /><AnclaCuerda marca={ANC.y + 92} /><Foco x={ANC.x - 32} y={ANC.y + 92} r={60} k={(f - f1 + 2) / 6} color="#8FE0AE" /></PlanoP>}
      {n === 2 && <PlanoP cx={VP.xF(yA) - 140} cy={yA} z={2.2}>
        <Soga pts={[{ x: VP.xF(yA) - 100, y: yA - 900 }, { x: VP.xF(yA) - 100, y: yA }]} w={14} /><Soga pts={[{ x: VP.xF(yA) - 190, y: yA - 900 }, { x: VP.xF(yA) - 190, y: yA + 40 }]} w={14} />
        <NudoTope x={VP.xF(yA) - 100} y={yA + 30} s={0.9} /><NudoTope x={VP.xF(yA) - 190} y={yA + 70} s={0.9} />
      </PlanoP>}
      {n === 3 && <PlanoP cx={560} cy={ANC.y + 760} z={0.85}>
        <Anclaje />
        <Rapelador y={ANC.y + 150} aspecto={REPARTO.ase} fin={{ x: ANC.x - 60, y: ANC.y + 260 }} sinCola />
        <Rapelador y={ANC.y + 900 + (f - f3) * 3} t={f / 30} aspecto={REPARTO.tu} fin={finComp} />
      </PlanoP>}
      <Pips n={n} />
      {n === 1 && <Rotulo t="MARCA EN LAS ANILLAS" top={1450} k={f - f1 + 2} tam={74} />}
      {n === 2 && <Rotulo t="NUDO EN CADA PUNTA" top={1450} k={f - f2 + 4} tam={78} />}
      {n === 3 && <Rotulo t="DE UNO EN UNO" top={1450} k={f - f3 + 4} tam={86} />}
      <Sello x={880} y={1120} ok k={(n === 1 ? f - f1 : n === 2 ? f - f2 : f - f3) / 10} s={0.8} />
    </>
  );
};

export const PCierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fO = pal("otra.") ?? pal("otra") ?? Math.round(d * 0.45), fM = pal("Mándaselo") ?? Math.round(d * 0.6);
  return (
    <>
      <PlanoP cx={560} cy={1500 - 2 * f} z={0.62}>
        <Anclaje />
        <Soga pts={[ANC, { x: ANC.x - 50, y: 1400, sag: 30 }, finComp]} />
        <Punta x={finComp.x} y={finComp.y} s={1.6} />
        <Foco x={finComp.x} y={finComp.y} r={60} k={(f - 4) / 6} color="#8FE0AE" />
        <Soga pts={[ANC, { x: ANC.x - 20, y: 1100, sag: 20 }, { x: VP.xF(ARBUSTO) - 60, y: ARBUSTO - 30 }]} fantasma />
      </PlanoP>
      <Rotulo t="¿Y LA OTRA?" top={560} k={f - fO + 4} tam={110} col="#FFE3A0" />
      <Envio a="con quien bajas" k={(f - fM + 2) / 8} top={1450} />
    </>
  );
};
