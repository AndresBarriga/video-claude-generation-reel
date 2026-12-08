// E96 · 1 Gancho. A (fotograma 0): Brad junto al arbusto, la punta sale del aparato y empieza a caer (cerca).
// B («abajo»): plano hacia la repisa, la punta del compañero en la repisa con foco ✓. C («dos»): las dos ramas desde el anclaje; la segunda, «?».
import React from "react";
import { useCurrentFrame } from "remotion";
import { Persona, Soga, Foco, Destello, POSE, mix } from "../../piezas/kit";
import { PlanoP, Rapelador, Anclaje, Punta, Aparato, Rotulo, rapel, ANC, VP, ARBUSTO, REPISA, BRAD, COMP, golpe, ROJO, VERDE, type P } from "./comun";

const G = 1.85; // px/fotograma² (gravedad a escala 170 px/m)
export const YB = ARBUSTO - 250; // cadera de Brad al llegar al arbusto

/** Brad cayendo k fotogramas después de que la punta salga del aparato. */
export const BradCae: React.FC<{ k: number }> = ({ k }) => {
  const r = rapel(YB), dy = k > 0 ? 0.5 * G * k * k : 0, ang = mix(r.ang, POSE.cae, Math.min(1, k / 8));
  const p = { x: r.p.x - Math.min(420, k > 0 ? k * k * 0.5 : 0), y: r.p.y + dy };
  return <Persona p={p} ang={ang} aspecto={BRAD} cara={k > 0 ? "miedo" : "esfuerzo"} rot={-Math.min(25, k * 1.5)} />;
};

export const PGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = Math.min(31, pal("abajo,") ?? pal("abajo") ?? 31), fD = pal("dos.") ?? pal("dos") ?? Math.round(d * 0.75);
  const SAL = 5, k = f - SAL, r = rapel(YB);
  const titular = <><Rotulo t="SE VEÍA LA PUNTA." top={470} k={f + 12} tam={92} /><Rotulo t="NO LLEGABA." top={575} k={f + 12} tam={104} col={ROJO} /></>;
  if (f < fA) {
    // la cuerda de Brad: tras salir, el tramo de arriba queda colgando del anclaje y se balancea (sin peso)
    const cola = Math.max(0, 70 - f * 16), fin = { x: r.ap.x - 10, y: r.ap.y + cola };
    const cy = r.p.y - 150 + (k > 0 ? 0.35 * G * k * k : 0);
    return (
      <>
        <PlanoP cx={r.p.x - (k > 0 ? Math.min(200, k * k * 0.25) : 0)} cy={cy} z={2.1} sh={golpe(f, SAL, 10)} arbusto={k > 0 ? 1 : 0}>
          <Soga pts={k > 0 ? [ANC, { x: r.ap.x + 30 + Math.sin(f / 2) * 30 * Math.min(1, k / 6), y: r.ap.y - 40 - k * 18, sag: 40 }] : [ANC, { ...r.ap, sag: 4 }]} />
          {k <= 0 && <Soga pts={[r.ap, fin]} />}
          {k <= 0 && <Punta x={fin.x} y={fin.y} s={2.2} />}
          <BradCae k={k} />
          {k <= 0 && <Aparato p={r.ap} />}
          <Destello x={r.ap.x} y={r.ap.y} k={k} r={70} />
        </PlanoP>
        {titular}
      </>
    );
  }
  // B y C: plano general de las dos ramas; el compañero colgado arriba (su punta en la repisa) y la segunda rama hacia el arbusto
  const j = f - fA, c = f >= fD - 2, e = Math.min(1, j / 10);
  const finC = { x: VP.xF(REPISA) - 200, y: REPISA - 8 };
  return (
    <>
      <PlanoP cx={560} cy={1500 - 500 * (c ? Math.min(1, (f - fD + 2) / 10) : 0) + 300 * (1 - e)} z={0.62}>
        <Anclaje />
        <Rapelador y={ANC.y + 520} aspecto={COMP} fin={finC} />
        <Punta x={finC.x} y={finC.y} s={1.6} />
        <Foco x={finC.x} y={finC.y} r={60} k={j / 6} color="#8FE0AE" />
        {c && <><Soga pts={[ANC, { x: ANC.x - 40, y: ANC.y + 700, sag: 30 }, { x: VP.xF(ARBUSTO) - 60, y: ARBUSTO - 30 }]} fantasma /><Foco x={VP.xF(ARBUSTO) - 60} y={ARBUSTO - 30} r={70} k={(f - fD + 2) / 6} color="#FFE3A0" /></>}
      </PlanoP>
      <Rotulo t="✓ UNA PUNTA" top={1430} k={j - 2} tam={78} col={VERDE} />
      {c && <Rotulo t="¿Y LA OTRA?" top={1530} k={f - fD + 2} tam={84} col="#FFE3A0" />}
      {titular}
    </>
  );
};
