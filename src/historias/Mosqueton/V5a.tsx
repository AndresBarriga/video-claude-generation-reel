// E94 v5 escenas 1–3: la caída que parte el mosquetón, el rebobinado a la chapa y qué es la nariz.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import type { P } from "../Kalymnos/comun";
import { Persona, Soga, Destello, POSE, mix } from "../../piezas/kit";
import { ESCALADOR } from "../Kalymnos/Muro";
import { Mosqueton, Rotulo, Diana, T, F, AMA, cl } from "./Banco";
import { Roca, Chapa, Cinta, geoCinta, Etiqueta, enMundo, PUNTA, SENTADO, VERDE, ROJO } from "./Cinta";

const HX = 380, HY = 620, SC = 0.26, SM = 0.32, ROT = -42, FS = 30; // chapa, mosquetón y fotograma de la rotura
const BEL = { x: 160, y: 2300 }, SP = 2.6; // escala del escalador
const atado = (p: { x: number; y: number }) => ({ x: p.x + 18 * SP, y: p.y - 6 * SP });
/** Estado de la caída en el instante t (fotogramas; t<0 = antes de caer). */
const estado = (t: number) => {
  const y0 = HY + 30, tT = 17, yT = y0 + 10 * tT + 1.2 * tT * tT;
  let y = t <= 0 ? y0 + Math.min(0, t) * 6 : t < tT ? y0 + 10 * t + 1.2 * t * t : yT + 40 * (1 - Math.exp(-(t - tT) / 4));
  const roto = t >= FS ? Math.min(1, (t - FS) / 4) : 0;
  const k = t >= FS ? (t - FS) : 0, cae = k > 0 ? 3 * k + 0.4 * k * k : 0;
  y += cae;
  const ang = t <= 0 ? POSE.agarreMira : t < tT ? mix(POSE.agarreMira, POSE.cae, Math.min(1, t / 8)) : POSE.cae;
  const tension = t >= tT && t < FS ? (t - tT) / (FS - tT) : 0;
  return { p: { x: HX + 300 + (t > 0 ? Math.min(t, 24) * 2 : 0), y }, ang, roto, cae, tension, tT };
};

const Caida: React.FC<{ t: number; zk?: number; sh?: number }> = ({ t, zk = 0, sh = 0 }) => {
  const z = 1 + zk * 3.2, cx = HX + (540 - HX) * zk, cy = HY + 260 + (820 - HY - 260) * zk;
  const e = estado(t), g = geoCinta(HX, HY, SM, ROT - e.tension * 8, true);
  const off = e.cae * 0.9, r = { x: g.r.x, y: g.r.y + off };
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <g transform={`translate(${cx + sh} ${cy}) scale(${z}) translate(${-HX} ${-HY})`}>
        <Roca />
        <Chapa hx={HX} hy={HY} s={SC} />
        <g transform={`translate(0 ${off})`}><Cinta hx={HX} hy={HY} s={SM} rot={ROT - e.tension * 8} nariz roto={e.roto} /></g>
        <Soga pts={[BEL, { ...r, sag: 0 }, { ...atado(e.p), sag: t < e.tT ? 60 : 0 }]} w={12} />
        <g transform={`translate(${e.p.x} ${e.p.y}) scale(${SP}) translate(${-e.p.x} ${-e.p.y})`}><Persona p={e.p} ang={e.ang} aspecto={ESCALADOR} cara={t > 2 ? "miedo" : "normal"} /></g>
        {t >= FS && <Destello x={HX} y={HY + 10} k={(t - FS) * 2.5} r={70} color="#FFE08A" />}
      </g>
    </svg>
  );
};

/** 1 · Gancho: ya cae; tensa; el mosquetón de la chapa se parte (cámara lenta). «20 kN ≈ 2.000 KG» → tachado. */
const Parte: React.FC<{ b?: boolean }> = ({ b = false }) => {
  const f0 = useCurrentFrame(), f = b ? f0 + 18 : f0; // B: arranca en el primer plano, se parte a 0,4 s
  const t = f < FS ? f : FS + (f - FS) * (f < FS + 22 ? 0.3 : 1) - (f < FS + 22 ? 0 : 22 * 0.7);
  const sh = f >= FS && f < FS + 8 ? Math.sin(f * 3) * 14 : 0;
  const tacha = interpolate(f, [FS + 2, FS + 8], [0, 1], cl);
  const zk = b ? interpolate(f0, [0, 30, 40], [1, 1, 0], { ...cl, easing: Easing.inOut(Easing.cubic) }) : interpolate(f, [FS - 4, FS, FS + 18, FS + 26], [0, 1, 1, 0], { ...cl, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      <Caida t={t} sh={sh} zk={zk} />
      <div style={{ position: "absolute", top: 420, width: 1080, textAlign: "center" }}>
        <span style={{ position: "relative", display: "inline-block", fontFamily: F, fontWeight: 900, fontSize: 86, color: "#fff", WebkitTextStroke: `10px ${T}`, paintOrder: "stroke" }}>20 kN ≈ 2.000 KG
          <span style={{ position: "absolute", left: -10, top: "50%", height: 16, width: `${tacha * 104}%`, background: ROJO, border: `5px solid ${T}`, borderRadius: 8, transform: "rotate(-4deg)" }} /></span>
      </div>
      {f >= FS + 6 && <Rotulo t="CAÍDA DE MEDIO METRO" top={560} k={f - FS - 6} color={ROJO} tam={72} />}
      {f0 >= 84 && <Rotulo t="NO ES EL PESO." top={1480} k={f0 - 84} color="#fff" tam={84} />}
      {f0 >= 100 && <Rotulo t="ES CÓMO CUELGA." top={1590} k={f0 - 100} color={AMA} tam={84} />}
    </AbsoluteFill>
  );
};
export const MParte: React.FC<P> = () => <Parte />;
export const MParteB: React.FC<P> = () => <Parte b />;

/** 2 · Rebobinado hasta antes de la caída y acercamiento a la chapa: la nariz, enganchada. */
export const MRebobina: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fP = pal("peso.") ?? Math.round(d * 0.8);
  const t = interpolate(f, [0, 16], [FS + 6, -14], { ...cl, easing: Easing.inOut(Easing.quad) });
  const zk = interpolate(f, [18, 40], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      <Caida t={t} zk={zk} />
      {f < 16 && <AbsoluteFill style={{ background: "rgba(255,255,255,0.25)" }}><div style={{ position: "absolute", top: 860, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 140, color: T }}>◀◀</div></AbsoluteFill>}
      {f >= 44 && <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Diana x={540 + 60} y={820} f={f} color={ROJO} /></svg>}
      {f >= fP - 2 && <Rotulo t="NO ES EL PESO" top={1500} k={f - fP + 2} color="#fff" tam={90} />}
    </AbsoluteFill>
  );
};

/** 3 · Qué es la nariz (partes rotuladas) → en la chapa: bien (por el lomo) vs nariz (palanca). */
export const MPartes: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame();
  const fN = pal("nariz") ?? 2, fG = pal("gatillo.") ?? Math.round(d * 0.25), fC = pal("chapa,") ?? Math.round(d * 0.45), fL = pal("lomo.") ?? Math.round(d * 0.9);
  const m = interpolate(f, [fC - 6, fC + 8], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const s0 = 1.6, c = { x: 540, y: 960 };
  if (m < 1) {
    const pt = (a: { x: number; y: number }) => enMundo(c, s0, 0, a);
    const nz = pt({ x: 70, y: -118 }), lo = pt({ x: -92, y: 0 }), ga = pt({ x: 84, y: 0 });
    return (
      <AbsoluteFill style={{ background: "#3A3F48", opacity: 1 - m }}>
        <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
          <Mosqueton x={c.x} y={c.y} s={s0} marcas={false} />
          <Etiqueta x={nz.x} y={nz.y} tx={nz.x + 120} ty={nz.y - 230} t="NARIZ" k={f - fN + 4} color={ROJO} tam={78} />
          <Etiqueta x={lo.x} y={lo.y} tx={lo.x - 60} ty={lo.y + 420} t="LOMO" k={f - fN - 10} tam={64} />
          <Etiqueta x={ga.x} y={ga.y} tx={ga.x + 40} ty={ga.y + 420} t="GATILLO" k={f - fG + 6} tam={64} />
          {f >= fN && <Diana x={nz.x} y={nz.y} f={f} color={ROJO} />}
        </svg>
        <Rotulo t="LA PUNTA, DONDE CIERRA EL GATILLO" top={1640} k={f - fN - 4} tam={50} />
      </AbsoluteFill>
    );
  }
  const L = { x: 290, y: 760 }, R = { x: 790, y: 760 }, s = 0.62, sc = 0.52;
  const gL = geoCinta(L.x, L.y, s, 0, false), gR = geoCinta(R.x, R.y, s, ROT, true), nR = enMundo(gR.p, s, ROT, PUNTA), sL = enMundo(gL.p, s, 0, SENTADO);
  const fl = (x: number, y: number, col: string, k: number) => <g opacity={Math.min(1, Math.max(0, k / 6))}><path d={`M${x} ${y + 40} L${x} ${y + 240}`} stroke={T} strokeWidth={34} /><path d={`M${x} ${y + 40} L${x} ${y + 240}`} stroke={col} strokeWidth={20} /><path d={`M${x - 40} ${y + 220} L${x} ${y + 280} L${x + 40} ${y + 220} Z`} fill={col} stroke={T} strokeWidth={8} /></g>;
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Roca />
        <rect x={536} y={300} width={8} height={1400} fill={T} opacity={0.5} />
        <Chapa hx={L.x} hy={L.y} s={sc} /><Chapa hx={R.x} hy={R.y} s={sc} />
        <Cinta hx={L.x} hy={L.y} s={s} /><Cinta hx={R.x} hy={R.y} s={s} rot={ROT} nariz />
        <Diana x={sL.x} y={sL.y} f={f} color={VERDE} /><Diana x={nR.x} y={nR.y} f={f} color={ROJO} />
        {fl(gL.r.x, gL.r.y, VERDE, f - fC - 4)}{fl(gR.r.x, gR.r.y, ROJO, f - fC - 4)}
      </svg>
      {f >= fC && <div style={{ position: "absolute", top: 430, left: 0, width: 1080, display: "flex", fontFamily: F, fontWeight: 900, fontSize: 72, WebkitTextStroke: `9px ${T}`, paintOrder: "stroke" }}><div style={{ width: 540, textAlign: "center", color: VERDE }}>BIEN ✓</div><div style={{ width: 540, textAlign: "center", color: ROJO }}>NARIZ ✕</div></div>}
      {f >= fL - 2 && <div style={{ position: "absolute", top: 1520, left: 0, width: 1080, display: "flex", fontFamily: F, fontWeight: 900, fontSize: 50, color: "#fff", WebkitTextStroke: `8px ${T}`, paintOrder: "stroke" }}><div style={{ width: 540, textAlign: "center" }}>TIRA DEL LOMO</div><div style={{ width: 540, textAlign: "center" }}>TIRA DE LA PUNTA</div></div>}
    </AbsoluteFill>
  );
};
