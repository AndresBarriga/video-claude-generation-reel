// E89 · casos 3-4. Arizona: anclado a la reunión con una cinta; lupa: el mosquetón solo sujeta el NUDO de la cinta (hipótesis
// del informe), reloj hasta 5:00, se mueve y se suelta. Vermont: pantalla partida: arriba «me baja», abajo «va a rapelar» y
// se quita el arnés; se echa atrás y la cuerda corre suelta.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Lupa, Plano, Persona, POSE, nudo, MosquetonGrande } from "../../piezas/kit";
import { Encuadre, Caso, Falla, Vacio, MUNECOS, HIP, ANCLA, ABAJO, VN, cae, cuerdaBuena, F, T, ROJO, type P } from "./comun";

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
/** Primer plano: mosquetón de seguro y la cinta. `bien` = la cinta pasa por dentro; si no, el nudo queda apoyado fuera. */
const Detalle: React.FC<{ bien?: boolean; sale?: number }> = ({ bien, sale = 0 }) => (
  <g>
    <MosquetonGrande x={0} y={-30} s={0.9} rosca={1} />
    {bien
      ? <path d="M-10 -40 Q-40 60 -30 220" stroke="#3D7BE0" strokeWidth={26} fill="none" strokeLinecap="round" />
      : <g transform={`translate(${-6 - 30 * sale} ${40 + 160 * sale})`}>
          <path d="M0 0 Q-30 100 -20 200" stroke="#3D7BE0" strokeWidth={26} fill="none" strokeLinecap="round" />
          <circle r={38} fill="#2A5BAE" stroke={T} strokeWidth={6} /><path d="M-22 -6 Q0 -20 22 -6 M-22 10 Q0 -4 22 10" stroke="#9CC3FF" strokeWidth={5} fill="none" />
        </g>}
  </g>
);

export const NArizona: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = (pal("nudo") ?? Math.round(d * 0.4)) - 6, fC = pal("cinco") ?? Math.round(d * 0.7), fS = (pal("soltó.") ?? Math.round(d * 0.9)) - 2;
  const mins = interpolate(f, [fC - 4, fC + 26], [0, 5], ci);
  if (f >= fS) {
    const k = f - fS, c = cae(k);
    if (k > 16) return (<><Vacio esc="desierto" k={k - 16} /><Caso n={3} lugar="ARIZONA" dato="18 m + 9 rodando · sobrevivió" k={20} /></>);
    return (<><Encuadre esc="desierto" quien={MUNECOS.arizona} p={c.p} ang={c.ang} cara="miedo" extra={<Cinta p={c.p} suelta={1} />} /><Caso n={3} lugar="ARIZONA" dato="27 m" k={20} /></>);
  }
  return (
    <>
      <Encuadre esc="desierto" quien={MUNECOS.arizona} extra={<Cinta p={HIP.p} />} />
      <Caso n={3} lugar="ARIZONA" dato="27 m" k={f + 4} />
      <Lupa x={540} y={1150} r={250} fondo="#F4E4D4" k={(f - fN) / 6}>
        <g transform="translate(-50 -60) scale(1.35)"><Detalle sale={f > fS - 8 ? (f - fS + 8) / 8 : 0} /></g>
        <g transform="translate(160 120) scale(0.32)"><circle r={260} fill="#DFF3E6" stroke={T} strokeWidth={10} /><Detalle bien /></g>
        <text x={160} y={225} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill="#2FB36B">ASÍ</text>
      </Lupa>
      {f >= fN + 4 && <Falla t="SOLO EL NUDO" top={1430} k={f - fN - 4} />}
      {f >= fN + 4 && <div style={{ position: "absolute", top: 1530, left: 0, right: 0, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 36, color: "#fff", textShadow: "0 3px 6px #000" }}>hipótesis del informe</div>}
      {f >= fC - 4 && <div style={{ position: "absolute", top: 560, right: 60, fontFamily: F, fontWeight: 900, fontSize: 80, color: "#fff", background: "rgba(5,11,20,.85)", borderRadius: 28, padding: "4px 26px" }}>⏱ {Math.floor(mins)}:{String(Math.floor((mins % 1) * 60)).padStart(2, "0")}</div>}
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
        <Encuadre esc="bosque" quien={MUNECOS.vermont} p={c.p} ang={c.ang} cara={k > 0 ? "miedo" : "normal"} cuerda={k > 0 ? [ABAJO, ANCLA, { ...nudo(c.p), sag: 20 }] : cuerdaBuena()} />
      </AbsoluteFill>
      <AbsoluteFill style={{ clipPath: "inset(48% 0 0 0)", filter: "hue-rotate(28deg) saturate(1.15) brightness(0.96)" }}>
        <Plano via={VN} cx={520} cy={VN.suelo - 760} z={1.05} decorado="roca" cintas={false}>
          <Persona p={ase} ang={sinArnes ? POSE.pie : { ...POSE.pie, brazoA: [150, 60] }} aspecto={MUNECOS.companera} cara={k > 6 ? "miedo" : "normal"} />
          {sinArnes ? <ArnesSuelo x={ase.x + 120} y={VN.suelo - 10} /> : <path d={`M${ase.x + 18} ${ase.y - 6} L${ABAJO.x} ${ANCLA.y + 900}`} stroke="#FF6A1F" strokeWidth={10} />}
        </Plano>
      </AbsoluteFill>
      <div style={{ position: "absolute", top: 905, left: 0, right: 0, height: 10, background: T }} />
      <Caso n={4} lugar="VERMONT" dato={k > 20 ? "al suelo · murió" : "al suelo"} k={f + 4} />
      <Nube x={330} y={820} t="«ME VA A BAJAR»" k={f - fB + 8} />
      <Nube x={640} y={1180} t="«VA A RAPELAR»" k={f - fR + 6} col="#FFE3A0" />
      {sinArnes && <Falla t="SE QUITA EL ARNÉS" top={1430} k={f - fQ} />}
      {void ROJO}
    </>
  );
};
