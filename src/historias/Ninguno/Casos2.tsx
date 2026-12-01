// E89 · casos 3-4. Arizona: anclado a la reunión con una cinta; lupa: el mosquetón solo sujeta el NUDO de la cinta (hipótesis
// del informe), reloj hasta 5:00, se mueve y se suelta. Vermont: pantalla partida: arriba «me baja», abajo «va a rapelar» y
// se quita el arnés; se echa atrás y la cuerda corre suelta.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Plano, Persona, POSE, nudo, MosquetonGrande } from "../../piezas/kit";
import { Encuadre, Caso, Falla, Vacio, MUNECOS, HIP, ANCLA, ABAJO, VN, cae, cuerdaBuena, F, T, ROJO, c01, type P } from "./comun";

const ci = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** Cinta de anclaje (mundo) del arnés a la reunión, con su nudo junto al mosquetón. `suelta` > 0 = se ha salido. */
const Cinta: React.FC<{ p: { x: number; y: number }; suelta?: number }> = ({ p, suelta = 0 }) => {
  const n = nudo(p), fin = { x: ANCLA.x - 10 - 40 * suelta, y: ANCLA.y + 30 + 120 * suelta };
  return (<g>
    <path d={`M${n.x} ${n.y} Q${(n.x + fin.x) / 2 - 20} ${(n.y + fin.y) / 2 + 10} ${fin.x} ${fin.y}`} stroke={T} strokeWidth={13} fill="none" strokeLinecap="round" />
    <path d={`M${n.x} ${n.y} Q${(n.x + fin.x) / 2 - 20} ${(n.y + fin.y) / 2 + 10} ${fin.x} ${fin.y}`} stroke="#3D7BE0" strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={fin.x} cy={fin.y} r={9} fill="#3D7BE0" stroke={T} strokeWidth={4} />
    <ellipse cx={ANCLA.x - 4} cy={ANCLA.y + 18} rx={8} ry={14} fill="none" stroke="#C9D1D8" strokeWidth={5} />
  </g>);
};
/** Primer plano (pantalla, centro 0,0): mosquetón de seguro cerrado y la cinta de anclaje (cinta cosida con su ojo).
 *  `bien` = el mosquetón ATRAVIESA el ojo de la cinta. Si no, el mosquetón está cerrado sin la cinta dentro y solo el NUDO
 *  queda trabado contra la puerta (hipótesis del informe); `sale` 0–1 = el nudo se escapa y la cinta cae. */
const Detalle: React.FC<{ bien?: boolean; sale?: number }> = ({ bien, sale = 0 }) => {
  const az = "#3D7BE0", azo = "#2A5BAE";
  return (
    <g>
      {bien && <ellipse cx={-6} cy={70} rx={46} ry={70} fill="none" stroke={T} strokeWidth={30} />}
      {bien && <ellipse cx={-6} cy={70} rx={46} ry={70} fill="none" stroke={az} strokeWidth={20} />}
      <MosquetonGrande x={0} y={-30} s={0.9} rosca={1} />
      {bien
        ? <g><path d="M-6 140 L-6 360" stroke={T} strokeWidth={34} strokeLinecap="round" /><path d="M-6 140 L-6 360" stroke={az} strokeWidth={24} strokeLinecap="round" /></g>
        : <g transform={`translate(${44 + 40 * sale} ${60 + 260 * sale * sale}) rotate(${-30 * sale})`}>
            <ellipse cx={30} cy={60} rx={40} ry={62} fill="none" stroke={T} strokeWidth={30} /><ellipse cx={30} cy={60} rx={40} ry={62} fill="none" stroke={az} strokeWidth={20} />
            <path d="M30 120 L30 330" stroke={T} strokeWidth={34} strokeLinecap="round" /><path d="M30 120 L30 330" stroke={az} strokeWidth={24} strokeLinecap="round" />
            <circle r={40} fill={azo} stroke={T} strokeWidth={7} /><path d="M-24 -6 Q0 -22 24 -6 M-24 12 Q0 -4 24 12" stroke="#9CC3FF" strokeWidth={5} fill="none" />
          </g>}
    </g>
  );
};
/** Tarjeta de comparación (pantalla). */
const Tarjeta: React.FC<{ x: number; t: string; ok: boolean; k: number; children: React.ReactNode }> = ({ x, t, ok, k, children }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: x, top: 700, width: 470, height: 720, borderRadius: 34, background: ok ? "#E3F5EA" : "#F9E1DC", border: `8px solid ${T}`, overflow: "hidden", transform: `scale(${Math.min(1, k / 6)})` }}>
    <div style={{ background: ok ? "#2FB36B" : ROJO, color: "#fff", fontFamily: F, fontWeight: 900, fontSize: 46, textAlign: "center", padding: "8px 0" }}>{t}</div>
    <svg width={470} height={640} viewBox="-235 -200 470 640">{children}</svg>
  </div>
);

export const NArizona: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cinco") ?? Math.round(d * 0.3), fT = (pal("atravesaba") ?? Math.round(d * 0.5)) - 6, fS = (pal("salió.") ?? Math.round(d * 0.9)) - 4;
  const mins = interpolate(f, [fC - 4, fC + 30], [0, 5], ci), sale = c01((f - fS) / 10);
  if (f >= fS + 12) {
    const k = f - fS - 12, c = cae(k);
    if (k > 16) return (<><Vacio esc="desierto" k={k - 16} /><Caso n={3} lugar="ARIZONA" dato="18 m + 9 rodando · sobrevivió" k={20} /></>);
    return (<><Encuadre esc="desierto" quien={MUNECOS.arizona} p={c.p} ang={c.ang} cara="miedo" anclada={false} extra={<Cinta p={c.p} suelta={1} />} /><Caso n={3} lugar="ARIZONA" dato="27 m" k={20} /></>);
  }
  const comp = f >= fT;
  return (
    <>
      <Encuadre esc="desierto" quien={MUNECOS.arizona} anclada={false} extra={<Cinta p={HIP.p} />} />
      <Caso n={3} lugar="ARIZONA" dato="27 m" k={f + 4} />
      {!comp && <Falla t="COLGADO DE SU CINTA" top={1430} k={f + 2} ok />}
      {f >= fC - 4 && <div style={{ position: "absolute", top: 560, right: 50, fontFamily: F, fontWeight: 900, color: "#fff", background: "rgba(5,11,20,.85)", borderRadius: 28, padding: "6px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 30, opacity: 0.85 }}>COLGADO</div>
        <div style={{ fontSize: 76 }}>{Math.floor(mins)}:{String(Math.floor((mins % 1) * 60)).padStart(2, "0")}</div>
      </div>}
      {comp && <AbsoluteFill style={{ background: "rgba(5,11,20,.45)" }} />}
      <Tarjeta x={40} t="✓ ASÍ VA" ok k={f - fT}><Detalle bien /></Tarjeta>
      <Tarjeta x={570} t="✗ ASÍ ESTABA" ok={false} k={f - fT - 4}><Detalle sale={sale} /></Tarjeta>
      {comp && <div style={{ position: "absolute", top: 1440, left: 0, right: 0, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 38, color: "#fff", textShadow: "0 3px 6px #000" }}>según el informe: solo el nudo quedó trabado</div>}
    </>
  );
};

/** Arnés tirado en el suelo (mundo). */
const ArnesSuelo: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><ellipse rx={60} ry={14} fill="none" stroke="#F2C230" strokeWidth={10} /><ellipse cx={-30} cy={10} rx={26} ry={9} fill="none" stroke="#F2C230" strokeWidth={8} /><ellipse cx={30} cy={10} rx={26} ry={9} fill="none" stroke="#F2C230" strokeWidth={8} /></g>
);
const Nube: React.FC<{ x: number; y: number; t: string; k: number; col?: string }> = ({ x, y, t, k, col = "#F7F4EE" }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${Math.min(1, k / 6)})`, background: col, border: `7px solid ${T}`, borderRadius: 50, padding: "12px 30px", fontFamily: F, fontWeight: 900, fontSize: 54, color: T, whiteSpace: "nowrap" }}>{t}</div>
);
export const NVermont: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fB = pal("bajarla.") ?? Math.round(d * 0.25), fR = pal("rapelar,") ?? Math.round(d * 0.55), fQ = pal("arnés.") ?? Math.round(d * 0.7), fA = (pal("atrás.") ?? Math.round(d * 0.88)) - 4;
  const k = f - fA, c = k > 0 ? cae(k) : { p: HIP.p, ang: HIP.ang }, sinArnes = f >= fQ;
  const ase = { x: 360, y: VN.pie };
  return (
    <>
      <AbsoluteFill style={{ clipPath: "inset(0 0 52% 0)" }}>
        <Encuadre esc="bosque" quien={MUNECOS.vermont} p={c.p} ang={c.ang} cara={k > 0 ? "miedo" : "normal"} anclada={k <= 0} cuerda={k > 0 ? [ABAJO, ANCLA, { ...nudo(c.p), sag: 20 }] : cuerdaBuena()} />
      </AbsoluteFill>
      <AbsoluteFill style={{ clipPath: "inset(48% 0 0 0)", filter: "hue-rotate(28deg) saturate(1.15) brightness(0.96)" }}>
        <Plano via={VN} cx={520} cy={VN.suelo - 760} z={1.05} decorado="roca" cintas={false}>
          <Persona p={ase} ang={sinArnes ? POSE.pie : { ...POSE.pie, brazoA: [150, 60] }} aspecto={MUNECOS.companera} cara={k > 6 ? "miedo" : "normal"} />
          {sinArnes ? <ArnesSuelo x={ase.x + 120} y={VN.suelo - 10} /> : <path d={`M${ase.x + 18} ${ase.y - 6} L${ABAJO.x} ${ANCLA.y + 900}`} stroke="#FF6A1F" strokeWidth={10} />}
        </Plano>
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 905, left: 0, right: 0, height: 10, background: T }} />
      <Caso n={3} lugar="VERMONT" dato={k > 20 ? "al suelo · murió" : "al suelo"} k={f + 4} />
      <Nube x={330} y={820} t="«ME VA A BAJAR»" k={f - fB + 8} />
      <Nube x={640} y={1180} t="«VA A RAPELAR»" k={f - fR + 6} col="#FFE3A0" />
      {sinArnes && <Falla t="SE QUITA EL ARNÉS" top={1430} k={f - fQ} />}
      {void ROJO}
    </>
  );
};
