// E101 · la cuerda de más (Nerea con el móvil; la panza de cuerda; dos trayectorias) y «lo que distrae».
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { Persona, Soga, Chip, accChapar, sogaChapar, distCaida, nudo } from "../../piezas/kit";
import { Gym, Nerea, Fondo, Rotulo, MovilGrande, VIA, XA, ap, IKER, ROJO, VERDE, AMA, T, F, cl, pop, type P } from "./comun";

const P6 = VIA.cadera(VIA.mos(5).y + 150);

/** Flecha discontinua vertical (mundo) con punta y rótulo a la derecha. */
const Tray: React.FC<{ x: number; y0: number; y1: number; c: string; t: number; txt: string }> = ({ x, y0, y1, c, t, txt }) => {
  if (t <= 0) return null;
  const y = y0 + (y1 - y0) * t;
  return (
    <g>
      <path d={`M${x} ${y0} V${y}`} stroke={T} strokeWidth={26} strokeDasharray="40 26" strokeLinecap="round" />
      <path d={`M${x} ${y0} V${y}`} stroke={c} strokeWidth={14} strokeDasharray="40 26" strokeLinecap="round" />
      <path d={`M${x - 40} ${y - 40} L${x} ${y + 6} L${x + 40} ${y - 40}`} fill="none" stroke={T} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${x - 40} ${y - 40} L${x} ${y + 6} L${x + 40} ${y - 40}`} fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
      {t >= 1 && <g><rect x={x + 50} y={y - 58} width={txt.length * 34 + 40} height={80} rx={40} fill={c} stroke={T} strokeWidth={8} /><text x={x + 70} y={y - 3} fontFamily={F} fontWeight={900} fontSize={54} fill="#fff">{txt}</text></g>}
    </g>
  );
};

export const MLazo: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("chapar") ?? Math.round(d * 0.45), fN = pal("nadie.") ?? Math.round(d * 0.8);
  const a = accChapar(VIA, P6, 5, 0.5);
  const n0 = nudo(P6), dJ = distCaida(VIA, P6, 4, 0.3, 0), dM = distCaida(VIA, P6, 4, 1.4, 1.4);
  const zz = interpolate(f, [0, d], [0.84, 0.88], cl), cy = (VIA.suelo + P6.y) / 2 + 60;
  const kC = interpolate(f, [fC - 4, fC + 6], [0, 1], cl), tJ = interpolate(f, [fN - 6, fN + 4], [0, 1], cl), tM = interpolate(f, [fN, fN + 14], [0, 1], { ...cl, easing: Easing.in(Easing.quad) });
  const bx = (ap(XA).x + VIA.mos(0).x) / 2 - 90, by = VIA.suelo - 160;
  return (
    <AbsoluteFill>
      <Gym cx={810} cy={cy} z={zz}>
        <Nerea x={XA} movil={1} comba={1.25} cara="normal" />
        <Soga pts={sogaChapar(VIA, VIA.mos(0), 5, P6, a)} />
        <Persona p={P6} ang={a.ang} aspecto={IKER} cara="esfuerzo" />
        {/* panza de cuerda marcada */}
        {kC > 0 && <ellipse cx={bx} cy={by} rx={190 * pop(kC * 6)} ry={110 * pop(kC * 6)} fill="none" stroke={AMA} strokeWidth={16} strokeDasharray="30 18" />}
        <Tray x={n0.x + 230} y0={n0.y} y1={n0.y + dJ} c={VERDE} t={tJ} txt="JUSTA" />
        <Tray x={n0.x + 520} y0={n0.y} y1={n0.y + dM} c={ROJO} t={tM} txt="DE MÁS" />
      </Gym>
      <Rotulo t="CUERDA DE MÁS" top={1560} k={(f - fC) * 1 + 2} c={AMA} tam={88} />
    </AbsoluteFill>
  );
};

/** Iconos: móvil, bocadillo de charla y ojo que mira a otro lado. */
const Icono: React.FC<{ tipo: 0 | 1 | 2; x: number; k: number; tacha: number }> = ({ tipo, x, k, tacha }) => {
  if (k <= 0) return null;
  const e = pop(k), dy = (1 - Math.min(1, k / 6)) * -120;
  return (
    <g transform={`translate(${x} ${980 + dy}) scale(${e})`}>
      <circle r={130} fill="#F7F4EE" stroke={T} strokeWidth={12} />
      {tipo === 0 && <g><rect x={-46} y={-80} width={92} height={160} rx={18} fill="#141B26" /><rect x={-36} y={-66} width={72} height={124} rx={8} fill="#5FA3D9" /></g>}
      {tipo === 1 && <g><path d="M-80 -50 Q-80 -80 -50 -80 H50 Q80 -80 80 -50 V10 Q80 40 50 40 H-10 L-50 76 L-40 40 H-50 Q-80 40 -80 10 Z" fill="#E8B828" stroke={T} strokeWidth={10} /><circle cx={-34} cy={-20} r={10} fill={T} /><circle cx={0} cy={-20} r={10} fill={T} /><circle cx={34} cy={-20} r={10} fill={T} /></g>}
      {tipo === 2 && <g><path d="M-90 0 Q0 -80 90 0 Q0 80 -90 0 Z" fill="#fff" stroke={T} strokeWidth={10} /><circle cx={40} cy={0} r={30} fill={T} /><path d="M100 -60 l50 0 m-20 -20 l20 20 l-20 20" stroke={T} strokeWidth={10} fill="none" strokeLinecap="round" /></g>}
      {tacha > 0 && <path d={`M-110 -110 L${-110 + 220 * tacha} ${-110 + 220 * tacha}`} stroke={ROJO} strokeWidth={26} strokeLinecap="round" />}
    </g>
  );
};

export const MDistrae: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("aparato:") ?? Math.round(d * 0.35), fM = pal("mirar.") ?? Math.round(d * 0.75);
  const tacha = interpolate(f, [fM - 2, fM + 8], [0, 1], cl);
  return (
    <Fondo>
      <MovilGrande x={540} y={1000} s={0.82} rot={-4} scroll={f * 9} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {tacha > 0 && <g><path d={`M260 620 L${260 + 560 * tacha} ${620 + 760 * tacha}`} stroke={T} strokeWidth={60} strokeLinecap="round" /><path d={`M260 620 L${260 + 560 * tacha} ${620 + 760 * tacha}`} stroke={ROJO} strokeWidth={38} strokeLinecap="round" /></g>}
      </svg>
      <Chip texto="EL APARATO ✓" top={460} k={interpolate(f, [fA - 2, fA + 6], [0, 1], cl)} tam={60} color="rgba(47,179,107,.95)" />
      <Rotulo t="EL FALLO: NO MIRAR" top={1560} k={f - fM + 3} c={ROJO} tam={92} />
    </Fondo>
  );
};
