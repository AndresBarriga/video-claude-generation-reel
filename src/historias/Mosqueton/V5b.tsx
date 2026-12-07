// E94 v5 escenas 4–7: 20 kN vs <2 kN, cuándo pasa, qué mirar al chapar y cierre.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import type { P } from "../Kalymnos/comun";
import { Agarre } from "../../piezas/kit";
import { Coche, Moto, Mosqueton, Diana, T, F, AMA, cl } from "./Banco";
import { Roca, Chapa, Cinta, geoCinta, enMundo, situa, PUNTA, SENTADO, FONDO, VERDE, ROJO } from "./Cinta";

const txt = (c: string, tam: number): React.CSSProperties => ({ fontFamily: F, fontWeight: 900, fontSize: tam, color: c, WebkitTextStroke: `9px ${T}`, paintOrder: "stroke", textAlign: "center" });

/** 5 · Cuándo pasa: 1 al chapar con prisa · 2 mala suerte (la cinta gira al moverte o roza en un techo) y justo caes. */
export const MCuando: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), f2 = pal("techos") ?? Math.round(d * 0.35), fT = pal("gira") ?? Math.round(d * 0.8), fK = 99999;
  const m1 = interpolate(f, [4, 14], [0, 1], { ...cl, easing: Easing.in(Easing.quad) });
  const m2 = interpolate(f, [f2 + 4, fT + 8], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const A = { x: 400, y: 560 }, B = { x: 380, y: 1200 }, s = 0.48, sc = 0.4;
  const g2 = geoCinta(B.x, B.y, s, -42 * m2, m2), cae = f >= fK - 2;
  const lado = interpolate(f, [f2, fT + 8], [0, 1], cl), rx = g2.r.x + 120 + 320 * lado, ry = g2.r.y + 220;
  const soga = false ? `M${g2.r.x} ${g2.r.y} L${g2.r.x + 30} ${g2.r.y + 520}` : `M${g2.r.x} ${g2.r.y} Q${g2.r.x + 60} ${g2.r.y + 40} ${rx} ${ry}`;
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Roca />
        <rect x={0} y={950} width={1080} height={12} fill={T} />
        <Chapa hx={A.x} hy={A.y} s={sc} /><Cinta hx={A.x} hy={A.y + (1 - m1) * 120} s={s} rot={-42 * m1} nariz={m1} />
        {m1 < 1 && <Agarre x={A.x + 60} y={A.y + 260 + (1 - m1) * 120} s={0.9} rot={-20} cierra={0.7} />}
        {m1 >= 1 && <Diana x={enMundo(geoCinta(A.x, A.y, s, -42, true).p, s, -42, PUNTA).x} y={A.y} f={f} color={ROJO} />}
        {f >= f2 - 2 && <g>
          <path d={`M${B.x + 140} ${B.y + 150} Q${B.x + 300} ${B.y + 120} 1100 ${B.y + 60} L1100 ${B.y + 420} Q${B.x + 420} ${B.y + 330} ${B.x + 150} ${B.y + 230} Z`} fill="#9C8768" stroke={T} strokeWidth={9} />
          <Chapa hx={B.x} hy={B.y} s={sc} /><Cinta hx={B.x} hy={B.y} s={s} rot={-42 * m2} nariz={m2} />
          <path d={soga} stroke={T} strokeWidth={22} fill="none" /><path d={soga} stroke="#E2561A" strokeWidth={12} fill="none" />
          {m2 >= 1 && <Diana x={enMundo(g2.p, s, -42, PUNTA).x} y={B.y} f={f} color={ROJO} />}
        </g>}
      </svg>
      <div style={{ position: "absolute", top: 380, left: 600, width: 440, ...txt("#fff", 60) }}>1 · CON PRISA</div>
      {f >= f2 - 2 && <div style={{ position: "absolute", top: 1010, left: 560, width: 480, ...txt("#fff", 60) }}>2 · TECHOS Y REPISAS</div>}
          </AbsoluteFill>
  );
};

const Pip: React.FC<{ x: number; y: number; n: string; k: number; c?: string }> = ({ x, y, n, k, c = VERDE }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${Math.min(1, k / 5)})`}><circle r={46} fill={c} stroke={T} strokeWidth={9} /><text y={20} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill="#fff">{n}</text></g>
);

/** 6 · Qué mirar: mira arriba → 1 la punta sin tocar la chapa · 2 el gatillo cerrado y sin roca · goma solo abajo. */
export const MMira: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), f1 = pal("Uno:") ?? Math.round(d * 0.2), f2 = pal("Dos:") ?? Math.round(d * 0.5), fG = pal("techos,") ?? Math.round(d * 0.8), fRo = pal("roca.") ?? Math.round(d * 0.68);
  const roca = interpolate(f, [f2 + 4, f2 + 12, fRo - 2, fRo + 8], [0, 1, 1, 0], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const sube = interpolate(f, [0, 14], [700, 0], { ...cl, easing: Easing.out(Easing.cubic) });
  const H = { x: 520, y: 640 }, s = 1.0, g = geoCinta(H.x, H.y, s, 0, false), nz = enMundo(g.p, s, 0, PUNTA), ga = enMundo(g.p, s, 0, { x: 86, y: 0 });
  // cámara: acerca al 1 (punta), pasa al 2 (gatillo), vuelve y se aleja para la cinta larga
  const ez = { ...cl, easing: Easing.inOut(Easing.cubic) };
  const k1 = interpolate(f, [f1 - 2, f1 + 10], [0, 1], ez) - interpolate(f, [f2 - 6, f2 + 6], [0, 1], ez);
  const k2 = interpolate(f, [f2 - 6, f2 + 6], [0, 1], ez) - interpolate(f, [fG - 14, fG - 2], [0, 1], ez);
  const z = 1 + 0.45 * (k1 + k2) - 0.38 * interpolate(f, [fG - 8, fG + 6], [0, 1], ez);
  const fx = 540 + (nz.x - 540) * k1 + (ga.x + 60 - 540) * k2, fy = H.y + (nz.y - H.y) * k1 + (ga.y - H.y) * k2;
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform={`translate(0 ${sube}) translate(540 ${H.y + 260 * (k1 + k2)}) scale(${z}) translate(${-fx} ${-fy})`}>
          <Roca /><Chapa hx={H.x} hy={H.y} s={0.8} /><Cinta hx={H.x} hy={H.y} s={s} abre={roca * 0.45} largo={300 + interpolate(f, [fG + 2, fG + 14], [0, 380], cl)} goma={f >= fG ? null : "abajo"} color={f >= fG ? "#E8C53A" : "#3D7FD0"} />
          {roca > 0 && <g transform={`translate(${(1 - roca) * 260} 0)`}><path d={`M${ga.x + 24} ${ga.y - 90} Q${ga.x + 120} ${ga.y - 140} ${ga.x + 400} ${ga.y - 120} L${ga.x + 400} ${ga.y + 140} Q${ga.x + 140} ${ga.y + 150} ${ga.x + 20} ${ga.y + 60} Q${ga.x - 4} ${ga.y - 20} ${ga.x + 24} ${ga.y - 90} Z`} fill="#9C8768" stroke={T} strokeWidth={10} /><text x={ga.x + 230} y={ga.y + 30} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={110} fill={ROJO} stroke={T} strokeWidth={10} paintOrder="stroke">✕</text></g>}
          <Pip x={nz.x + 90} y={nz.y - 40} n="1" k={f - f1 + 4} /><Pip x={ga.x - 230} y={ga.y + 40} n="2" k={f - f2 + 4} />
          
        </g>
      </svg>
      {f < f1 && <div style={{ position: "absolute", top: 1500, width: 1080, ...txt("#fff", 76) }}>MIRA ARRIBA</div>}
      {f >= f1 - 2 && f < fG - 4 && <div style={{ position: "absolute", top: 1380, width: 1080, ...txt(VERDE, 54) }}>1 · PUNTA SIN TOCAR LA CHAPA</div>}
      {f >= f2 - 2 && f < fG - 4 && <div style={{ position: "absolute", top: 1470, width: 1080, ...txt(VERDE, 54) }}>2 · GATILLO CERRADO, SIN ROCA</div>}
      
      {f >= fG - 2 && <div style={{ position: "absolute", top: 1560, width: 1080, ...txt(AMA, 60) }}>EN TECHOS: ALARGA LA CINTA</div>}
    </AbsoluteFill>
  );
};

/** 7 · Cierre: una cinta pequeña con un coche ENORME colgando (la paradoja). CTA de mandar. */
export const MCierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fS = pal("si") ?? Math.round(d * 0.3), fM = pal("Mándaselo") ?? Math.round(d * 0.55);
  const H = { x: 540, y: 360 }, s = 0.36, g = geoCinta(H.x, H.y, s, 0, false);
  const baja = interpolate(f, [0, 12], [-700, 0], { ...cl, easing: Easing.out(Easing.back(1.2)) }), sh = f >= 12 && f < 20 ? Math.sin(f * 3) * 8 : 0;
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform={`translate(${sh} 0)`}>
          <Roca /><Chapa hx={H.x} hy={H.y} s={0.3} /><Cinta hx={H.x} hy={H.y} s={s} />
          <path d={`M${g.r.x} ${g.r.y} L${g.r.x} ${700 + baja}`} stroke={T} strokeWidth={14} /><path d={`M${g.r.x} ${g.r.y} L${g.r.x} ${700 + baja}`} stroke="#6B7686" strokeWidth={7} />
          <Coche x={g.r.x} y={740 + baja} s={1.75} />
        </g>
      </svg>
      <div style={{ position: "absolute", top: 1130, width: 1080, ...txt(VERDE, 100) }}>20 kN ✓</div>
      {f >= fS - 2 && <div style={{ position: "absolute", top: 1260, width: 1080, ...txt("#fff", 84) }}>SI CUELGA BIEN.</div>}
      {f >= fM + 12 && <div style={{ position: "absolute", top: 1680, width: 1080, ...txt("#fff", 44) }}>Y GUÁRDALO PARA TU PRÓXIMA VÍA</div>}
      {f >= fM - 2 && <div style={{ position: "absolute", top: 1540, left: 140, width: 800, padding: "26px 0", borderRadius: 60, background: "#fff", border: `8px solid ${T}`, ...txt(T, 42), WebkitTextStroke: "0px", transform: `scale(${interpolate(f, [fM - 2, fM + 6], [0.6, 1], cl)})` }}>➤ Mándaselo a quien chapa sin mirar</div>}
    </AbsoluteFill>
  );
};
