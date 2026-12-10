// E101 · gancho (Iker resbala chapando la 6.ª; en primer plano, el móvil de quien asegura; rebobina) y el GriGri por dentro.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { Persona, Soga, Agarre, Sello, Chip, accChapar, sogaChapar, sistemaCaida, lento } from "../../piezas/kit";
import { Gym, MovilGrande, Fondo, Grigri, Rotulo, VIA, XA, ap, IKER, NEREA, ROJO, VERDE, AMA, T, F, cl, type P } from "./comun";

const P6 = VIA.cadera(VIA.mos(5).y + 150);

/** Iker en la 6.ª: chapando (f < fS) y resbalando después; k = fotogramas de caída (cámara lenta ya aplicada). */
export const Resbalon: React.FC<{ tChapa: number; k: number; comba: number; sacada: number; dina?: number; cuerdaAseg?: boolean }> = ({ tChapa, k, comba, sacada, dina = 0.5 }) => {
  const a = accChapar(VIA, P6, 5, tChapa);
  if (k <= 0) return <g><Soga pts={sogaChapar(VIA, ap(XA), 5, P6, a)} /><Persona p={P6} ang={a.ang} aspecto={IKER} cara="esfuerzo" /></g>;
  const c = sistemaCaida(VIA, k, P6, a.ang, { i: 4, xAseg: XA, comba, sacada, dina });
  return <g><Soga pts={c.pts} /><Persona p={c.p} ang={c.ang} rot={c.rot} aspecto={IKER} cara={c.cara} /></g>;
};

export const MGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fS = 26, fR = d - 14;
  const fl = f < fR ? lento(f, fS, 200, 0.45) : interpolate(f, [fR, d], [lento(fR, fS, 200, 0.45), 0], cl);
  const k = Math.max(0, fl - fS), t = interpolate(fl, [0, fS], [0.5, 0.62], cl), rebob = f >= fR;
  const zz = interpolate(fl, [0, 60], [2.3, 1.9], cl), cy = P6.y - 40 + k * 7;
  return (
    <AbsoluteFill>
      <Gym cx={P6.x - 60} cy={cy} z={zz} filtro={rebob ? "grayscale(0.8) contrast(1.1)" : undefined}>
        <Resbalon tChapa={t} k={k} comba={1.4} sacada={1.4} />
      </Gym>
      {/* primer plano: el móvil de quien asegura (tú) */}
      <div style={{ filter: rebob ? "grayscale(0.8)" : undefined }}>
        <MovilGrande x={300} y={1700} s={0.72} rot={-9} scroll={fl * 9} />
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <Agarre x={220} y={1880} s={1.05} rot={-62} cierra={0.55} piel={NEREA.piel} pielS={NEREA.pielSombra} manga={NEREA.chaqueta} />
        </svg>
      </div>
      {f < 4 && <AbsoluteFill style={{ background: ROJO, opacity: 0.25 * (1 - f / 4) }} />}
      <Rotulo t="EL GRIGRI" top={430} k={f + 6} c="#fff" tam={104} />
      <Rotulo t="NO FRENA SOLO" top={545} k={f + 6} c={AMA} tam={104} />
      {rebob && <div style={{ position: "absolute", top: 900, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 200, color: "#fff", WebkitTextStroke: `12px ${T}`, paintOrder: "stroke" }}>◀◀</div>}
      {void pal}
    </AbsoluteFill>
  );
};

/** El GriGri en grande con la mano de freno. `tira` 0–1 = la mano tira hacia abajo · `muerde` 0–1 = la leva pellizca (verde). */
const GrigriPlano: React.FC<{ tira: number; muerde: number; agarra?: number; corre?: number; mal?: number }> = ({ tira, muerde, agarra = 0, corre = 0, mal = 0 }) => {
  const s = 1.15, cx = 540, cy = 1080, by = cy + 400 * s + 40 * tira;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Grigri x={cx} y={cy} s={s} corre={corre} />
      {/* la leva: aro verde cuando muerde, rojo cuando no */}
      {muerde > 0 && <circle cx={cx - 20 * s} cy={cy - 150 * s} r={70} fill="none" stroke={T} strokeWidth={22} opacity={muerde} />}
      {muerde > 0 && <circle cx={cx - 20 * s} cy={cy - 150 * s} r={70} fill="none" stroke={VERDE} strokeWidth={12} opacity={muerde} />}
      {mal > 0 && <circle cx={cx - 20 * s} cy={cy - 150 * s} r={70} fill="none" stroke={ROJO} strokeWidth={14} opacity={mal} />}
      {/* mano de freno en la cuerda (abajo) */}
      {agarra < 1 && <g opacity={1 - agarra}><Agarre x={cx + 78 * s} y={by} s={0.8} rot={90} cierra={1} piel={NEREA.piel} pielS={NEREA.pielSombra} manga={NEREA.chaqueta} /></g>}
      {tira > 0.05 && agarra < 0.5 && <g opacity={tira}><path d={`M${cx + 230} ${by - 60} v150`} stroke={T} strokeWidth={30} strokeLinecap="round" /><path d={`M${cx + 230} ${by - 60} v150`} stroke={AMA} strokeWidth={16} strokeLinecap="round" /><path d={`M${cx + 190} ${by + 70} l40 50 l40 -50`} fill="none" stroke={AMA} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></g>}
      {/* la mano que agarra el aparato entero */}
      {agarra > 0 && <g opacity={Math.min(1, agarra * 2)} transform={`translate(0 ${(1 - agarra) * 120})`}><Agarre x={cx - 20} y={cy - 10} s={1.6} rot={-8} cierra={0.85} piel={NEREA.piel} pielS={NEREA.pielSombra} manga={NEREA.chaqueta} /></g>}
    </svg>
  );
};

export const MManual: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("manual:") ?? 18, fA = pal("asistido.") ?? Math.round(d * 0.4), fT = pal("tira") ?? Math.round(d * 0.75);
  const kM = interpolate(f, [fM - 4, fM + 6], [0, 1], { ...cl, easing: Easing.out(Easing.back(2)) });
  const tira = interpolate(f, [fT - 4, fT + 6], [0, 1], cl), muerde = interpolate(f, [fT + 4, fT + 10], [0, 1], cl);
  return (
    <Fondo>
      <GrigriPlano tira={tira} muerde={muerde} />
      {/* el manual: tarjeta con la frase clave */}
      <div style={{ position: "absolute", top: 560, left: 140, right: 140, transform: `scale(${kM}) rotate(-2deg)`, opacity: Math.min(1, kM * 2), background: "#F7F4EE", border: `8px solid ${T}`, borderRadius: 24, padding: "22px 34px", boxShadow: "0 18px 0 rgba(0,0,0,.25)" }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: "#6B7280", letterSpacing: 4 }}>MANUAL DEL GRIGRI</div>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 70, color: T, marginTop: 6, background: f >= fA ? AMA : "transparent", display: "inline-block", padding: "0 10px", borderRadius: 10 }}>FRENADO ASISTIDO</div>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 44, color: ROJO, marginTop: 8, opacity: interpolate(f, [fA + 6, fA + 12], [0, 1], cl) }}>no automático</div>
      </div>
      <Sello x={830} y={1720} ok k={interpolate(f, [fT + 8, fT + 16], [0, 1], cl)} s={0.9} />
      <Chip texto="TU MANO TIRA → LA LEVA MUERDE" top={1600} k={interpolate(f, [fT + 6, fT + 14], [0, 1], cl)} tam={44} />
    </Fondo>
  );
};

export const MAgarra: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fG = pal("agarras") ?? 6, fN = pal("muerde.") ?? Math.round(d * 0.75);
  const agarra = interpolate(f, [fG - 2, fG + 8], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const corre = Math.max(0, f - fN + 6) * 40;
  return (
    <Fondo>
      <GrigriPlano tira={0} muerde={0} agarra={agarra} corre={corre} mal={interpolate(f, [fN - 2, fN + 4], [0, 1], cl)} />
      <Sello x={830} y={1720} k={interpolate(f, [fN, fN + 8], [0, 1], cl)} s={0.9} />
      <Chip texto="AGARRAS EL APARATO → NO BLOQUEA" top={1600} k={interpolate(f, [fN - 2, fN + 6], [0, 1], cl)} tam={44} color="rgba(229,72,59,.92)" />
      {void d}
    </Fondo>
  );
};
