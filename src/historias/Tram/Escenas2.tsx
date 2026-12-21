// E119 · bloque 2 (sigue): tirar hasta la chapa y quitar la exprés de la pared · por qué caes (la V, la polea, la cuerda guardada).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { golpe, type P } from "../../piezas/kit";
import { Mundo, sistema, type Estado } from "./Mundo";
import { F0, PlanoF0 } from "./Escenas1";
import { VIA, ANCLA, SUELO, Rotulo, aPantalla, tramo, sv, type Pt } from "./comun";

const ROJO = "#FF4D4F", AMBAR = "#FFC83D";

/** «Con la cuerda tensa, tiras hasta cada chapa y quitas la exprés de la pared». */
export const PQuita: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fT = pal("tensa,") ?? 6, fC = pal("chapa") ?? Math.round(d * 0.55), fP = pal("pared.") ?? Math.round(d * 0.85);
  const llega = sv(tramo(f, fT, fC + 4)), quita = tramo(f, fP - 10, fP + 6);
  const e: Estado = { n: quita >= 1 ? 3 : 4, s: 0.5 - 0.46 * llega, tram: true, manos: llega > 0.95 ? "chapa" : "rema", rema: f / 20, cara: "esfuerzo", brillo: f >= fT - 2 && f < fC ? "cuerda" : undefined, quitando: quita > 0 && quita < 1 ? { i: 3, k: quita } : undefined };
  const { p } = sistema(e), c = { cx: p.x + 120, cy: p.y + 150, z: 1.35 }, q = aPantalla(VIA.mos(3), c.cx, c.cy, c.z);
  return (
    <AbsoluteFill>
      <Mundo e={e} {...c} />
      <Rotulo texto="CUERDA TENSA" x={540} y={470} k={tramo(f, fT - 2, fT + 6) * (f < fP - 12 ? 1 : 0)} color="#FFB27F" tam={46} />
      <Rotulo texto="EXPRÉS DE LA PARED" x={540} y={470} k={tramo(f, fP - 12, fP - 4)} color="#8FD3FF" tam={46} flecha={{ x: q.x - 10, y: q.y - 30 }} />
    </AbsoluteFill>
  );
};

const largo = (pts: Pt[]) => pts.slice(1).reduce((s, q, i) => s + Math.hypot(q.x - pts[i].x, q.y - pts[i].y), 0);
/** Por qué caes: aro en la exprés → la V en la cuerda del asegurador → la reunión hace de polea y la cuerda guardada pasa a tu lado → trayectoria fantasma hasta el suelo. */
export const PPolea: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fN = pal("esa") ?? 10, fV = pal("v.") ?? Math.round(d * 0.4), fR = pal("endereza,") ?? Math.round(d * 0.7), fG = pal("golpe") ?? Math.round(d * 0.85);
  const { base, T, nu, p, rot } = sistema(F0), guardada = largo([base, T, ANCLA]) - largo([base, ANCLA]);
  const vacia = sv(tramo(f, fR, fG + 6)), c = { cx: 120, cy: 1820, z: 0.45 };
  // destino: cuelga bajo la reunión con la cuerda alargada por la guardada (sin pasar del suelo)
  const L = Math.hypot(nu.x - ANCLA.x, nu.y - ANCLA.y) + guardada, fin: Pt = { x: ANCLA.x + 30, y: Math.min(ANCLA.y + L, SUELO - 190) };
  const cae = tramo(f, fG, fG + 20), traza = cae, negro = f >= fG + 20;
  const pos = (k: number) => { const t = k * k, a0 = Math.atan2(p.x - ANCLA.x, p.y - ANCLA.y), r0 = Math.hypot(p.x - ANCLA.x, p.y - ANCLA.y), a = a0 * (1 - t), r = r0 + (fin.y - ANCLA.y - r0) * t; return { x: ANCLA.x + Math.sin(a) * r, y: ANCLA.y + Math.cos(a) * r }; };
  const e: Estado = cae > 0 ? { n: 1, libre: pos(cae), manos: "colgado", cara: "miedo", balanceo: -20 * cae } : { ...F0, manos: "tram" };
  if (f >= fN - 4 && f < fV - 4) return (
    <AbsoluteFill>
      <PlanoF0 f={f} rotulos={0} suelo={0} aro={tramo(f, fN - 4, fN + 2)} cerca />
      <Rotulo texto="NO SUELTES ESTA" x={540} y={470} k={tramo(f, fN - 2, fN + 6)} color={ROJO} tam={60} />
    </AbsoluteFill>
  );
  if (negro) return (
    <AbsoluteFill style={{ background: "#05070B" }}>
      <AbsoluteFill style={{ background: "#fff", opacity: Math.max(0, 1 - (f - fG - 20) / 5) * 0.7 }} />
      <Rotulo texto="SUELO" x={540} y={1100} k={1} tam={90} flecha={{ x: 540, y: 1480 }} fondo={`rgba(200,30,30,${0.5 + 0.45 * Math.abs(Math.sin(f / 3))})`} />
    </AbsoluteFill>
  );
  const s = (q: Pt) => aPantalla(q, c.cx, c.cy, c.z), sT = s(T), sB = s(base), sA = s(ANCLA);
  const kV = tramo(f, fV - 4, fV + 6) * (1 - cae), kR = tramo(f, fR - 4, fR + 6) * (1 - cae);
  return (
    <AbsoluteFill style={{ transform: `translate(${golpe(f, fG, 8)}px,0)` }}>
      <Mundo e={e} {...c} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <circle cx={sT.x - 4} cy={sT.y + 20} r={46 + 4 * Math.sin(f / 4)} fill="none" stroke={ROJO} strokeWidth={9} opacity={tramo(f, fN - 4, fN + 4) * (1 - kV * 0.6) * (1 - cae)} />
        {kV > 0 && <g opacity={kV}><path d={`M${sB.x} ${sB.y} L${sT.x} ${sT.y} L${sA.x} ${sA.y}`} stroke={AMBAR} strokeWidth={12} fill="none" strokeLinejoin="round" /><path d={`M${sB.x} ${sB.y} L${sA.x} ${sA.y}`} stroke="#fff" strokeWidth={4} strokeDasharray="10 10" opacity={0.7} /></g>}
        {kR > 0 && <g opacity={kR}><circle cx={sA.x} cy={sA.y} r={36} fill="none" stroke={AMBAR} strokeWidth={8} /><path d={`M${sA.x - 60} ${sA.y - 20} a60 60 0 0 1 120 0`} stroke={AMBAR} strokeWidth={7} fill="none" markerEnd="url(#tr-pf)" /><defs><marker id="tr-pf" viewBox="0 0 10 10" refX={6} refY={5} markerWidth={5} markerHeight={5} orient="auto"><path d="M0 0 L10 5 L0 10 z" fill={AMBAR} /></marker></defs></g>}
        {traza > 0 && <path d={`M${s(p).x} ${s(p).y} ${Array.from({ length: 8 }, (_, i) => pos(((i + 1) / 8) * cae)).map((q) => `L${s(q).x} ${s(q).y - 60}`).join(" ")}`} stroke="#fff" strokeWidth={6} strokeDasharray="6 10" fill="none" opacity={0.7} />}
      </svg>
      <Rotulo texto="TU PESO DOBLA SU CUERDA EN V" x={540} y={470} k={tramo(f, fV - 4, fV + 6) * (f < fR - 4 ? 1 : 0)} color={AMBAR} tam={46} />
      {kR > 0 && <div style={{ position: "absolute", left: 120, top: 470, width: 620, opacity: kR }}>
        <div style={{ fontFamily: "Figtree", fontWeight: 800, fontSize: 36, color: "#fff", textShadow: "0 0 8px #000" }}>CUERDA GUARDADA EN LA V</div>
        <div style={{ marginTop: 8, height: 34, borderRadius: 17, background: "rgba(5,11,20,.85)", border: "4px solid #050B14" }}><div style={{ height: "100%", width: `${100 * (1 - vacia)}%`, borderRadius: 14, background: AMBAR }} /></div>
      </div>}
      <Rotulo texto="SUELO" x={560} y={1380} k={cae} flecha={{ x: 560, y: 1540 }} fondo={`rgba(170,25,25,${0.5 + 0.4 * Math.abs(Math.sin(f / 4))})`} />
    </AbsoluteFill>
  );
};
