// E96 · 4 Trampa (la cámara baja por cada ramal: la punta del compañero en la repisa ✓; la de Brad, enredada en el arbusto ✗)
// · 5 Mitad (primer plano del anclaje: la marca de la mitad está lejos de las anillas; «parecía obvio»).
import React from "react";
import { useCurrentFrame } from "remotion";
import { Foco, Sello, Chip } from "../../piezas/kit";
import { PlanoP, Rapelador, Anclaje, Punta, Rotulo, ANC, VP, REPISA, ARBUSTO, BRAD, COMP, T, ROJO, VERDE, type P } from "./comun";

const finComp = { x: VP.xF(REPISA) - 200, y: REPISA - 8 }, finBrad = { x: VP.xF(ARBUSTO) - 70, y: ARBUSTO - 40 };
const ease = (t: number) => { const x = Math.max(0, Math.min(1, t)); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const PTrampa: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("compañero.") ?? pal("compañero") ?? Math.round(d * 0.3), fB = pal("Brad") ?? Math.round(d * 0.5), fA = pal("arbustos.") ?? pal("arbustos") ?? Math.round(d * 0.85);
  const t1 = ease((f - 4) / Math.max(8, fC - 4)), t2 = ease((f - fB + 2) / 14);
  const cx = lerp(lerp(500, finComp.x + 120, t1), finBrad.x + 60, t2), cy = lerp(lerp(ANC.y + 900, finComp.y - 150, t1), finBrad.y - 40, t2), z = lerp(lerp(0.85, 1.25, t1), 1.9, t2);
  const enr = f >= fA - 2;
  return (
    <>
      <PlanoP cx={cx} cy={cy} z={z} arbusto={enr ? Math.min(1, (f - fA + 2) / 10) : 0}>
        <Anclaje />
        <Rapelador y={ANC.y + 650} aspecto={COMP} fin={finComp} />
        <Rapelador y={ANC.y + 860} aspecto={BRAD} fin={finBrad} />
        <Punta x={finComp.x} y={finComp.y} s={1.4} />
        <Punta x={finBrad.x} y={finBrad.y} s={1.4} />
        <Foco x={finComp.x} y={finComp.y} r={60} k={(f - fC + 6) / 6} color="#8FE0AE" />
        {enr && <Foco x={finBrad.x} y={finBrad.y} r={70} k={(f - fA + 2) / 6} color="#FF8E7E" />}
      </PlanoP>
      {f >= fC - 6 && f < fB && <Rotulo t="LA DE SU COMPAÑERO" top={1440} k={f - fC + 6} tam={70} col={VERDE} />}
      {f >= fB && <Rotulo t="LA DE BRAD" top={1440} k={f - fB} tam={78} col="#FFE3A0" />}
      {enr && <Rotulo t="ENREDADA" top={1540} k={f - fA + 2} tam={92} col={ROJO} />}
    </>
  );
};

/** Primer plano del anclaje: la cuerda pasa por las anillas; los dos ramales bajan pegados (perfil). `marca` = y de la marca de la mitad. */
export const AnclaCuerda: React.FC<{ marca: number }> = ({ marca }) => {
  const r = { x: ANC.x - 6, y: ANC.y + 68 }, a = r.x - 26, b = r.x - 58, abajo = ANC.y + 1200;
  const cu = (dd: string) => <><path d={dd} stroke="#B8460E" strokeWidth={26} fill="none" strokeLinecap="round" /><path d={dd} stroke="#FF6A1F" strokeWidth={20} fill="none" strokeLinecap="round" /></>;
  return (
    <g>
      {cu(`M${a} ${abajo} L${a} ${r.y + 10} Q${(a + b) / 2} ${r.y - 34} ${b} ${r.y + 10} L${b} ${abajo}`)}
      <g><rect x={a - 13} y={marca - 30} width={26} height={60} fill="#1B1F26" /><rect x={a - 13} y={marca - 30} width={26} height={60} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="8 6" /></g>
    </g>
  );
};


/** Gráfico (pantalla): la cuerda de 80 m como barra; la mitad debería caer en las anillas (40 + 40). */
const Barra: React.FC<{ k: number }> = ({ k }) => {
  const e = Math.max(0, Math.min(1, k)); if (e <= 0) return null;
  return (
    <div style={{ position: "absolute", top: 470, left: 90, right: 90, opacity: e, fontFamily: "Bricolage Grotesque", fontWeight: 800, color: "#fff", textAlign: "center" }}>
      <div style={{ fontSize: 50, WebkitTextStroke: "8px #050B14", paintOrder: "stroke fill" }}>CUERDA DE 80 M</div>
      <div style={{ position: "relative", height: 46, marginTop: 14, borderRadius: 23, border: "6px solid #050B14", background: "#FF6A1F" }}>
        <div style={{ position: "absolute", left: "50%", top: -24, bottom: -24, width: 14, marginLeft: -7, background: "#1B1F26", border: "4px solid #fff" }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 54, marginTop: 8, WebkitTextStroke: "8px #050B14", paintOrder: "stroke fill" }}><span>40 M</span><span style={{ color: "#FFE3A0" }}>MITAD</span><span>40 M</span></div>
    </div>
  );
};

export const PMitad: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("mitad.") ?? pal("mitad") ?? Math.round(d * 0.5), fO = pal("obvio") ?? Math.round(d * 0.8);
  const marca = ANC.y + 68 + 420, kM = (f - fM + 4) / 8;
  return (
    <>
      <PlanoP cx={ANC.x - 80} cy={ANC.y + 260 + f * 0.6} z={2.4}>
        <Anclaje />
        <AnclaCuerda marca={marca} />
        {kM > 0 && <g opacity={Math.min(1, kM)}><rect x={ANC.x - 45} y={ANC.y + 30} width={26} height={60} fill="none" stroke="#8FE0AE" strokeWidth={5} strokeDasharray="8 6" /><path d={`M${ANC.x - 90} ${marca} Q${ANC.x - 180} ${(marca + ANC.y) / 2} ${ANC.x - 70} ${ANC.y + 90}`} stroke={T} strokeWidth={14} fill="none" /><path d={`M${ANC.x - 90} ${marca} Q${ANC.x - 180} ${(marca + ANC.y) / 2} ${ANC.x - 70} ${ANC.y + 90}`} stroke="#FFE3A0" strokeWidth={7} fill="none" strokeDasharray="14 10" /></g>}
      </PlanoP>
      <Barra k={(f - 4) / 8} />
      <Chip texto="MARCA DE LA MITAD" top={1400} k={kM} tam={56} />
      <Sello x={820} y={1150} ok={false} k={(f - fM - 6) / 10} s={0.8} />
      {f >= fO - 4 && <Rotulo t="«PARECÍA OBVIO»" top={1500} k={f - fO + 4} tam={84} col="#FFE3A0" />}
    </>
  );
};
