// E101 · gancho (Iker resbala chapando la 6.ª; en primer plano, el móvil de quien asegura; rebobina) y el GriGri por dentro.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { Persona, Soga, Agarre, Sello, Chip, Bocadillo, Lupa, accChapar, sogaChapar, sistemaCaida, lento } from "../../piezas/kit";
import { Gym, MovilGrande, Fondo, Grigri, Rotulo, Nerea, VIA, XA, ap, IKER, NEREA, ROJO, VERDE, AMA, T, F, cl, type P } from "./comun";

const P6 = VIA.cadera(VIA.mos(5).y + 150);

/** Iker en la 6.ª: chapando (f < fS) y resbalando después; k = fotogramas de caída (cámara lenta ya aplicada). */
export const Resbalon: React.FC<{ tChapa: number; k: number; comba: number; sacada: number; dina?: number; cuerdaAseg?: boolean }> = ({ tChapa, k, comba, sacada, dina = 0.5 }) => {
  const a = accChapar(VIA, P6, 5, tChapa);
  if (k <= 0) return <g><Soga pts={sogaChapar(VIA, ap(XA), 5, P6, a)} /><Persona p={P6} ang={a.ang} aspecto={IKER} cara="esfuerzo" /></g>;
  const c = sistemaCaida(VIA, k, P6, a.ang, { i: 4, xAseg: XA, comba, sacada, dina });
  return <g><Soga pts={c.pts} /><Persona p={c.p} ang={c.ang} rot={c.rot} aspecto={IKER} cara={c.cara} /></g>;
};

/** Gancho (se entiende en el fotograma 0, sin sonido): plano vertical entero. Arriba, Iker a punto de chapar la 4.ª,
 *  mira abajo y pide «¡CUERDA!»; abajo, Nerea con la cabeza en el móvil (la pantalla le ilumina la cara). Una sola cuerda:
 *  del GriGri a las cintas y al nudo. Al final del plano Iker tira de la cuerda y no le llega. */
const P4 = VIA.cadera(VIA.mos(3).y + 150);
export const MGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("móvil") ?? Math.round(d * 0.8);
  const t = interpolate(f, [0, d], [0.42, 0.5], cl), a = accChapar(VIA, P4, 3, t);
  const zz = interpolate(f, [0, d], [0.9, 0.97], cl), cy = (VIA.suelo + P4.y) / 2 + 20;
  const n = ap(XA), brillo = 0.75 + 0.25 * Math.sin(f / 3);
  return (
    <AbsoluteFill>
      <Gym cx={760} cy={cy} z={zz}>
        <Nerea x={XA} movil={1} comba={0.1} cara="normal" cuerda={false} />
        <Soga pts={sogaChapar(VIA, n, 3, P4, a)} />
        <Persona p={P4} ang={a.ang} aspecto={IKER} cara="miedo" />
        {/* la luz de la pantalla en la cara de Nerea */}
        <circle cx={XA + 40} cy={VIA.pie - 130} r={120} fill="#9FD3FF" opacity={0.28 * brillo} />
        <circle cx={XA + 40} cy={VIA.pie - 130} r={60} fill="#CFEAFF" opacity={0.35 * brillo} />
      </Gym>
      <Bocadillo x={640} y={590} texto="¡CUERDA!" s={1} cola="abajo" />
      {/* lupa sobre quien asegura: cabeza abajo, el móvil en la mano y la pantalla iluminándole la cara */}
      <Lupa x={320} y={1010} r={250} fondo="#56606B">
        <g transform={`scale(2.7) translate(${-(XA + 30)} ${-(VIA.pie - 115)})`}>
          <circle cx={XA + 40} cy={VIA.pie - 130} r={60} fill="#9FD3FF" opacity={0.3 * brillo} />
          <Nerea x={XA} movil={1} comba={0.1} cara="normal" cuerda={false} />
          <circle cx={XA + 40} cy={VIA.pie - 128} r={26} fill="#CFEAFF" opacity={0.3 * brillo} />
        </g>
      </Lupa>
      <Rotulo t="¿Y TÚ, MIRANDO" top={1420} k={20} c="#fff" tam={90} />
      <Rotulo t="EL MÓVIL?" top={1525} k={20} c={AMA} tam={110} />
      {f >= fM - 2 && <div style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0, boxShadow: `inset 0 0 ${interpolate(f, [fM - 2, fM + 6], [0, 160], cl)}px rgba(229,72,59,.55)` }} />}
    </AbsoluteFill>
  );
};

/** «El GriGri no frena solo.»: el aparato en grande, sin mano en la cuerda de freno; la cuerda corre. */
export const MTitulo: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <Fondo>
      <GrigriPlano tira={0} muerde={0} agarra={0} corre={f * 26} mal={interpolate(f, [d * 0.5, d * 0.5 + 6], [0, 1], cl)} sinMano />
      <Rotulo t="EL GRIGRI" top={420} k={f + 6} c="#fff" tam={110} />
      <Rotulo t="NO FRENA SOLO" top={540} k={f + 2} c={AMA} tam={110} />
    </Fondo>
  );
};

/** El GriGri en grande con la mano de freno. `tira` 0–1 = la mano tira hacia abajo · `muerde` 0–1 = la leva pellizca (verde). */
const GrigriPlano: React.FC<{ tira: number; muerde: number; agarra?: number; corre?: number; mal?: number; sinMano?: boolean }> = ({ tira, muerde, agarra = 0, corre = 0, mal = 0, sinMano }) => {
  const s = 1.15, cx = 540, cy = 1080, by = cy + 400 * s + 40 * tira;
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Grigri x={cx} y={cy} s={s} corre={corre} />
      {/* la leva: aro verde cuando muerde, rojo cuando no */}
      {muerde > 0 && <circle cx={cx - 20 * s} cy={cy - 150 * s} r={70} fill="none" stroke={T} strokeWidth={22} opacity={muerde} />}
      {muerde > 0 && <circle cx={cx - 20 * s} cy={cy - 150 * s} r={70} fill="none" stroke={VERDE} strokeWidth={12} opacity={muerde} />}
      {mal > 0 && <circle cx={cx - 20 * s} cy={cy - 150 * s} r={70} fill="none" stroke={ROJO} strokeWidth={14} opacity={mal} />}
      {/* mano de freno en la cuerda (abajo) */}
      {agarra < 1 && !sinMano && <g opacity={1 - agarra}><Agarre x={cx + 78 * s} y={by} s={0.8} rot={90} cierra={1} piel={NEREA.piel} pielS={NEREA.pielSombra} manga={NEREA.chaqueta} /></g>}
      {tira > 0.05 && agarra < 0.5 && <g opacity={tira}><path d={`M${cx + 230} ${by - 60} v150`} stroke={T} strokeWidth={30} strokeLinecap="round" /><path d={`M${cx + 230} ${by - 60} v150`} stroke={AMA} strokeWidth={16} strokeLinecap="round" /><path d={`M${cx + 190} ${by + 70} l40 50 l40 -50`} fill="none" stroke={AMA} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></g>}
      {/* la mano que agarra el aparato entero */}
      {agarra > 0 && <g opacity={Math.min(1, agarra * 2)} transform={`translate(0 ${(1 - agarra) * 120})`}><Agarre x={cx - 20} y={cy - 10} s={1.6} rot={-8} cierra={0.85} piel={NEREA.piel} pielS={NEREA.pielSombra} manga={NEREA.chaqueta} /></g>}
    </svg>
  );
};

export const MManual: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = 2, fA = pal("asistido.") ?? Math.round(d * 0.4), fT = pal("tira") ?? Math.round(d * 0.75);
  const kM = interpolate(f, [fM - 4, fM + 6], [0, 1], { ...cl, easing: Easing.out(Easing.back(2)) });
  const tira = interpolate(f, [fT - 4, fT + 6], [0, 1], cl), muerde = interpolate(f, [fT + 4, fT + 10], [0, 1], cl);
  return (
    <Fondo>
      <GrigriPlano tira={tira} muerde={muerde} />
      {/* el manual: tarjeta con la frase clave */}
      <div style={{ position: "absolute", top: 560, left: 140, right: 140, transform: `scale(${kM}) rotate(-2deg)`, opacity: Math.min(1, kM * 2), background: "#F7F4EE", border: `8px solid ${T}`, borderRadius: 24, padding: "22px 34px", boxShadow: "0 18px 0 rgba(0,0,0,.25)" }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: "#6B7280", letterSpacing: 4 }}>MANUAL DE PETZL · GRIGRI</div>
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
