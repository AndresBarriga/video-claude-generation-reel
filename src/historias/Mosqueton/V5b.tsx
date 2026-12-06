// E94 v5 escenas 4–7: 20 kN vs <2 kN, cuándo pasa, qué mirar al chapar y cierre.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import type { P } from "../Kalymnos/comun";
import { Agarre } from "../../piezas/kit";
import { Coche, Moto, Rotulo, Diana, T, F, AMA, cl } from "./Banco";
import { Roca, Chapa, Cinta, geoCinta, enMundo, PUNTA, VERDE, ROJO } from "./Cinta";

const txt = (c: string, tam: number): React.CSSProperties => ({ fontFamily: F, fontWeight: 900, fontSize: tam, color: c, WebkitTextStroke: `9px ${T}`, paintOrder: "stroke", textAlign: "center" });

/** 4 · Barras: 20 kN (coche) vs <2 kN (moto); una caída pequeña o botar en la cinta llega. */
export const MKn: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("dos") ?? 6, fX = pal("décima") ?? Math.round(d * 0.35), fC = pal("caída") ?? Math.round(d * 0.6), fB = pal("botar") ?? Math.round(d * 0.8);
  const BASE = 1500, H = 900;
  const hV = interpolate(f, [0, 10], [0, H], { ...cl, easing: Easing.out(Easing.cubic) }), hR = interpolate(f, [fD - 4, fD + 8], [0, H / 10], { ...cl, easing: Easing.out(Easing.back(2)) });
  const linea = interpolate(f, [fC - 2, fC + 10], [0, 1], cl);
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <rect x={60} y={BASE} width={960} height={12} fill="#6B7686" />
        <rect x={190} y={BASE - hV} width={260} height={hV} rx={14} fill={VERDE} stroke={T} strokeWidth={10} />
        {hV > H * 0.9 && <Coche x={320} y={BASE - hV - 240} s={0.6} />}
        <text x={320} y={BASE + 90} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill={VERDE} stroke={T} strokeWidth={10} paintOrder="stroke">20 kN</text>
        <rect x={630} y={BASE - hR} width={260} height={hR} rx={10} fill={ROJO} stroke={T} strokeWidth={10} />
        {f >= fD && <Moto x={760} y={BASE - hR - 200} s={0.6} />}
        {f >= fD && <text x={760} y={BASE + 90} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill={ROJO} stroke={T} strokeWidth={10} paintOrder="stroke">{"< 2 kN"}</text>}
        {linea > 0 && <g opacity={linea}><path d={`M560 ${BASE - H / 10 - 70} L${560 + 420 * linea} ${BASE - H / 10 - 70}`} stroke={AMA} strokeWidth={10} strokeDasharray="26 16" /></g>}
      </svg>
      {f >= fX - 2 && <div style={{ position: "absolute", top: 820, left: 560, width: 400, ...txt("#fff", 84) }}>÷ 10</div>}
      {f >= fC - 2 && <div style={{ position: "absolute", top: 1060, left: 520, width: 520, ...txt(AMA, 46) }}>CAÍDA PEQUEÑA: LLEGA</div>}
      {f >= fB - 2 && <div style={{ position: "absolute", top: 1180, left: 520, width: 520, ...txt(AMA, 46) }}>BOTAR EN LA CINTA: TAMBIÉN</div>}
    </AbsoluteFill>
  );
};

/** 5 · Cuándo pasa: 1 al chapar con prisa · 2 la cinta gira al moverte. */
export const MCuando: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), f2 = pal("cuando") ?? Math.round(d * 0.45);
  const m1 = interpolate(f, [4, 14], [0, 1], { ...cl, easing: Easing.in(Easing.quad) }), m2 = interpolate(f, [f2, f2 + 16], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const A = { x: 400, y: 560 }, B = { x: 400, y: 1240 }, s = 0.48, sc = 0.4;
  const g2 = geoCinta(B.x, B.y, s, -42 * m2, m2);
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Roca />
        <rect x={0} y={950} width={1080} height={12} fill={T} />
        <Chapa hx={A.x} hy={A.y} s={sc} /><Cinta hx={A.x} hy={A.y + (1 - m1) * 120} s={s} rot={-42 * m1} nariz={m1} />
        {m1 < 1 && <Agarre x={A.x + 60} y={A.y + 260 + (1 - m1) * 120} s={0.9} rot={-20} cierra={0.7} />}
        {m1 >= 1 && <Diana x={enMundo(geoCinta(A.x, A.y, s, -42, true).p, s, -42, PUNTA).x} y={A.y} f={f} color={ROJO} />}
        <Chapa hx={B.x} hy={B.y} s={sc} /><Cinta hx={B.x} hy={B.y} s={s} rot={-42 * m2} nariz={m2} />
        <path d={`M${g2.r.x} ${g2.r.y} Q${g2.r.x + 200} ${g2.r.y + 60} ${g2.r.x + 420 * Math.max(0.3, m2)} ${g2.r.y + 300}`} stroke={T} strokeWidth={22} fill="none" /><path d={`M${g2.r.x} ${g2.r.y} Q${g2.r.x + 200} ${g2.r.y + 60} ${g2.r.x + 420 * Math.max(0.3, m2)} ${g2.r.y + 300}`} stroke="#E2561A" strokeWidth={12} fill="none" />
        {m2 >= 1 && <Diana x={enMundo(g2.p, s, -42, PUNTA).x} y={B.y} f={f} color={ROJO} />}
      </svg>
      <div style={{ position: "absolute", top: 380, left: 600, width: 440, ...txt("#fff", 60) }}>1 · CON PRISA</div>
      {f >= f2 - 2 && <div style={{ position: "absolute", top: 1060, left: 600, width: 440, ...txt("#fff", 60) }}>2 · LA CINTA GIRA</div>}
    </AbsoluteFill>
  );
};

const Pip: React.FC<{ x: number; y: number; n: string; k: number; c?: string }> = ({ x, y, n, k, c = VERDE }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${Math.min(1, k / 5)})`}><circle r={46} fill={c} stroke={T} strokeWidth={9} /><text y={20} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill="#fff">{n}</text></g>
);

/** 6 · Qué mirar: mira arriba → 1 la punta sin tocar la chapa · 2 el gatillo cerrado y sin roca · goma solo abajo. */
export const MMira: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), f1 = pal("Uno:") ?? Math.round(d * 0.2), f2 = pal("Dos:") ?? Math.round(d * 0.5), fG = pal("goma,") ?? Math.round(d * 0.8);
  const sube = interpolate(f, [0, 14], [700, 0], { ...cl, easing: Easing.out(Easing.cubic) });
  const z = interpolate(f, [fG - 8, fG + 6], [1, 0.62], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const H = { x: 520, y: 640 }, s = 1.0, g = geoCinta(H.x, H.y, s, 0, false), nz = enMundo(g.p, s, 0, PUNTA), ga = enMundo(g.p, s, 0, { x: 86, y: 0 });
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform={`translate(0 ${sube}) translate(540 ${H.y}) scale(${z}) translate(-540 ${-H.y})`}>
          <Roca /><Chapa hx={H.x} hy={H.y} s={0.8} /><Cinta hx={H.x} hy={H.y} s={s} />
          <Pip x={nz.x + 90} y={nz.y - 40} n="1" k={f - f1 + 4} /><Pip x={ga.x + 90} y={ga.y + 40} n="2" k={f - f2 + 4} />
          {f >= fG && <><Diana x={g.c.x} y={g.c.y + 28} f={f} color={VERDE} /><Pip x={g.c.x + 130} y={g.c.y + 28} n="✓" k={f - fG} /></>}
        </g>
      </svg>
      {f < f1 && <div style={{ position: "absolute", top: 1500, width: 1080, ...txt("#fff", 76) }}>MIRA ARRIBA</div>}
      {f >= f1 - 2 && f < fG - 4 && <div style={{ position: "absolute", top: 1380, width: 1080, ...txt(VERDE, 54) }}>1 · PUNTA SIN TOCAR LA CHAPA</div>}
      {f >= f2 - 2 && f < fG - 4 && <div style={{ position: "absolute", top: 1470, width: 1080, ...txt(VERDE, 54) }}>2 · GATILLO CERRADO, SIN ROCA</div>}
      {f >= fG - 2 && <div style={{ position: "absolute", top: 1560, width: 1080, ...txt(VERDE, 60) }}>GOMA: SOLO EN EL DE LA CUERDA</div>}
    </AbsoluteFill>
  );
};

/** 7 · Cierre: el bueno aguanta un coche… si cuelga bien. CTA de mandar. */
export const MCierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fS = pal("si") ?? Math.round(d * 0.3), fM = pal("Mándaselo") ?? Math.round(d * 0.55);
  const H = { x: 540, y: 420 }, s = 0.55, g = geoCinta(H.x, H.y, s, 0, false);
  const baja = interpolate(f, [0, 12], [-500, 0], { ...cl, easing: Easing.out(Easing.back(1.4)) });
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Roca /><Chapa hx={H.x} hy={H.y} s={0.45} /><Cinta hx={H.x} hy={H.y} s={s} />
        <path d={`M${g.r.x} ${g.r.y} L${g.r.x} ${900 + baja}`} stroke={T} strokeWidth={18} /><path d={`M${g.r.x} ${g.r.y} L${g.r.x} ${900 + baja}`} stroke="#E2561A" strokeWidth={9} />
        <Coche x={g.r.x} y={940 + baja} s={0.75} />
      </svg>
      <div style={{ position: "absolute", top: 1170, width: 1080, ...txt(VERDE, 100) }}>20 kN ✓</div>
      {f >= fS - 2 && <div style={{ position: "absolute", top: 1300, width: 1080, ...txt("#fff", 84) }}>SI CUELGA BIEN.</div>}
      {f >= fM - 2 && <div style={{ position: "absolute", top: 1540, left: 140, width: 800, padding: "26px 0", borderRadius: 60, background: "#fff", border: `8px solid ${T}`, ...txt(T, 42), WebkitTextStroke: "0px", transform: `scale(${interpolate(f, [fM - 2, fM + 6], [0.6, 1], cl)})` }}>➤ Mándaselo a quien chapa sin mirar</div>}
    </AbsoluteFill>
  );
};
