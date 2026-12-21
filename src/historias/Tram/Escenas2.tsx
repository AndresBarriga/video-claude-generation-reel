// E119 · «esa no», qué pasa si la sueltas lejos (se dice, no se enseña), el orden en dos pasos, la última se queda, cierre = F0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { POSE, conMano, Chip, Sello, golpe, type P } from "../../piezas/kit";
import { Mundo, sistema, type Estado } from "./Mundo";
import { PlanoF0, F0 } from "./Escenas1";
import { VIA, Rotulo, aPantalla, tramo, sv, local, perfil } from "./comun";

const ROJO = "#FF4D4F", AMBAR = "#FFC83D", VERDE = "#3FD07F";

export const PEsaNo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fN = pal("no.") ?? 12, fP = pal("pegado") ?? Math.round(d * 0.55), fH = pal("holgura.") ?? Math.round(d * 0.85);
  const e: Estado = { n: 2, s: 0.3, tram: true, manos: "colgado", cara: "normal", brillo: f >= fH - 4 ? "holgura" : undefined };
  const { an, p } = sistema(e), c = { cx: p.x + 150, cy: p.y + 170, z: 1.25 }, a = aPantalla(an, c.cx, c.cy, c.z);
  const pared = aPantalla(VIA.mos(1), c.cx, c.cy, c.z), cad = aPantalla({ x: p.x + 40, y: p.y - 60 }, c.cx, c.cy, c.z);
  return (
    <AbsoluteFill>
      <Mundo e={e} {...c} />
      <div style={{ position: "absolute", left: a.x - 70, top: a.y - 70, width: 140, height: 140, borderRadius: "50%", border: `10px solid ${ROJO}`, opacity: tramo(f, fN - 4, fN + 4), transform: `scale(${1 + 0.06 * Math.sin(f / 4)})` }} />
      <Rotulo texto="EXPRÉS DEL TRAM: ESA NO" x={540} y={470} k={tramo(f, 0, 8)} color={AMBAR} tam={48} />
      {f >= fP - 3 && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: tramo(f, fP - 3, fP + 6) }}><path d={`M${cad.x + 20} ${cad.y} L${pared.x - 20} ${pared.y}`} stroke="#fff" strokeWidth={8} strokeDasharray="16 12" /></svg>}
      <Rotulo texto="TE MANTIENE PEGADO A LA VÍA" x={540} y={1330} k={tramo(f, fP - 3, fP + 6) * (f < fH - 4 ? 1 : 0)} tam={44} />
      <Rotulo texto="Y GUARDA LA HOLGURA" x={540} y={1330} k={tramo(f, fH - 4, fH + 6)} color={ROJO} tam={44} />
    </AbsoluteFill>
  );
};

/** Vuelve al F0: la mano suelta la exprés del tram lejos de la pared → negro antes de la caída; la flecha SUELO parpadea. */
export const PSuelta: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fS = pal("sueltas") ?? 4, fL = pal("lejos") ?? Math.round(d * 0.35), fG = pal("golpe.") ?? Math.round(d * 0.85);
  const negro = f >= fG - 3;
  if (negro) return (
    <AbsoluteFill style={{ background: "#05070B" }}>
      <Rotulo texto="SUELO" x={540} y={1100} k={1} tam={90} flecha={{ x: 540, y: 1480 }} fondo={`rgba(200,30,30,${0.5 + 0.45 * Math.abs(Math.sin((f - fG) / 3))})`} />
      <AbsoluteFill style={{ background: "#fff", opacity: Math.max(0, 1 - (f - fG + 3) / 5) * 0.6 }} />
    </AbsoluteFill>
  );
  const c = (() => { const { p } = sistema(F0); return { cx: p.x + 90, cy: p.y + 130, z: 1.5, p }; })();
  const cad = aPantalla({ x: c.p.x + 40, y: c.p.y - 80 }, c.cx, c.cy, c.z), pared = aPantalla({ x: perfil(c.p.y - 80), y: c.p.y - 80 }, c.cx, c.cy, c.z);
  return (
    <AbsoluteFill style={{ transform: `translate(${golpe(f, fS + 6, 5)}px,0)` }}>
      <PlanoF0 f={f + 40} suelta={sv(tramo(f, fS, fS + 8))} rotulos={1 - tramo(f, fL - 6, fL)} />
      {f >= fL - 3 && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: tramo(f, fL - 3, fL + 5) }}><path d={`M${cad.x + 20} ${cad.y} L${pared.x - 10} ${pared.y}`} stroke={ROJO} strokeWidth={9} strokeDasharray="18 12" /><circle cx={pared.x - 10} cy={pared.y} r={12} fill={ROJO} /></svg>}
      <Rotulo texto="LEJOS DE LA PARED" x={540} y={470} k={tramo(f, fL - 3, fL + 6)} color={ROJO} tam={50} />
    </AbsoluteFill>
  );
};

/** El orden, un paso por plano: 1 · directo a la chapa (el peso en la chapa; no se enseña con qué) → 2 · ahora el tram. */
export const POrden: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fD = pal("directo") ?? Math.round(d * 0.3), fDe = pal("después,") ?? Math.round(d * 0.6), fT = pal("tram.") ?? Math.round(d * 0.9);
  const llega = sv(tramo(f, 0, fD + 4)), paso2 = f >= fDe - 4;
  const e: Estado = { n: 2, s: 0.3 - 0.27 * llega, tram: true, suelta: sv(tramo(f, fT - 8, fT + 2)), manos: llega > 0.9 ? "chapa" : "rema", rema: f / 22, cara: "normal" };
  const { p } = sistema(e), c = { cx: p.x + 150, cy: p.y + 160, z: 1.3 }, q = aPantalla(VIA.mos(1), c.cx, c.cy, c.z);
  return (
    <AbsoluteFill>
      <Mundo e={e} {...c} />
      {llega > 0.9 && <div style={{ position: "absolute", left: q.x - 64, top: q.y - 90, width: 128, height: 128, borderRadius: "50%", border: `9px solid ${VERDE}`, opacity: 0.9 }} />}
      <Rotulo texto="EL ORDEN" x={540} y={470} k={tramo(f, 0, 6) * (f < fD - 4 ? 1 : 0)} tam={50} />
      <Rotulo texto="1 · DIRECTO A LA CHAPA" x={540} y={470} k={tramo(f, fD - 4, fD + 4) * (paso2 ? 0 : 1)} color={VERDE} tam={52} />
      <Rotulo texto="2 · AHORA EL TRAM" x={540} y={470} k={tramo(f, fDe - 4, fDe + 4)} color={AMBAR} tam={52} />
      <Sello x={q.x + 150} y={q.y + 40} ok k={tramo(f, fD + 6, fD + 14)} s={0.7} />
    </AbsoluteFill>
  );
};

/** La última exprés de la vía se queda; ya en el suelo, se recoge con una pértiga. */
export const PUltima: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fU = pal("última") ?? 6, fS = pal("suelo.") ?? Math.round(d * 0.8);
  const baja = sv(tramo(f, 0, fS - 20)), pie = VIA.suelo - 136, x = VIA.xF(VIA.chapas[0]) - 430;
  const y = pie - 520 * (1 - baja), pert = tramo(f, fS - 6, fS + 18), q = VIA.mos(0);
  const tip = { x: x + 60 + (q.x - x - 60) * sv(pert), y: pie - 160 + (q.y - (pie - 160)) * sv(pert) };
  let ang = baja < 1 ? POSE.colgado : POSE.pie;
  if (pert > 0) ang = conMano(POSE.pie, ...(Object.values(local({ x, y }, 0, { x: x + 50, y: y - 90 })) as [number, number]));
  const e: Estado = { n: pert < 0.95 ? 1 : 0, libre: { x, y }, pose: ang, cara: "normal" };
  const c = { cx: 760, cy: 2180, z: 0.95 }, a = aPantalla(q, c.cx, c.cy, c.z);
  return (
    <AbsoluteFill>
      <Mundo e={{ ...e }} {...c} delante={pert > 0 ? <g><path d={`M${x + 40} ${y - 60} L${tip.x} ${tip.y}`} stroke="#050B14" strokeWidth={16} strokeLinecap="round" /><path d={`M${x + 40} ${y - 60} L${tip.x} ${tip.y}`} stroke="#E0B04A" strokeWidth={8} strokeLinecap="round" /></g> : null} />
      <Rotulo texto="LA ÚLTIMA EXPRÉS DE LA VÍA SE QUEDA" x={540} y={470} k={tramo(f, fU - 3, fU + 6) * (f < fS - 4 ? 1 : 0)} color="#8FD3FF" tam={42} flecha={{ x: a.x, y: a.y - 40 }} />
      <Rotulo texto="SE RECOGE DESDE EL SUELO" x={540} y={470} k={tramo(f, fS - 4, fS + 6)} color={VERDE} tam={46} />
    </AbsoluteFill>
  );
};

/** Cierre: el plano del F0; «se aprende con quien sepa» y el envío; al final vuelven los rótulos del F0 (bucle). */
export const PCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fS = pal("sepa.") ?? 20, fA = pal("asegura") ?? Math.round(d * 0.6), fin = d - 1, fR = fin - 14;
  const bal = 2 * Math.sin((fin - f) / 9) * tramo(fin - f, 0, 30);
  return (
    <AbsoluteFill>
      <PlanoF0 f={f - fin} bal={bal} rotulos={tramo(f, fR, fR + 10)} suelo={tramo(f, fR, fR + 10)} />
      <Chip texto="Esto se aprende con quien sepa" top={470} tam={46} k={tramo(f, 2, 10) * (1 - tramo(f, fA - 4, fA))} />
      <Chip texto="Mándaselo a quien te asegura cuando limpias" top={470} tam={40} k={tramo(f, fA - 2, fA + 6) * (1 - tramo(f, fR - 8, fR))} />
    </AbsoluteFill>
  );
};
