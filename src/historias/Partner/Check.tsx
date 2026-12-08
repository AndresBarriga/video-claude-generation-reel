// E97 · los cuatro primeros puntos: el ocho (cinco pares), los dos puntos de encordamiento, el seguro cerrado y el dibujo del GriGri.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { OchoReal, paresReal, Agarre, Lupa } from "../../piezas/kit";
import { Cerca } from "../Check/Escenas";
import { Hud, Grigri, Cuerda, ArnesAseg, Rotulo, Diana, Fondo, ANILLO, ZOOM, z, ZOE, BRUNO, VERDE, ROJO, AMA, T, F, cl, pop, type P } from "./comun";

const Num: React.FC<{ x: number; y: number; n: number; k: number; c?: string }> = ({ x, y, n, k, c = AMA }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${pop(k) * 0.85})`}>
    <circle r={40} fill={c} stroke={T} strokeWidth={8} /><text y={16} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill={T}>{n}</text>
  </g>
);

/** UNO: el ocho en primer plano; el dedo de Bruno va contando los cinco pares de cuerda. */
export const KOcho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fU = pal("Uno:") ?? Math.round(d * 0.2), fP = pal("pares") ?? Math.round(d * 0.5), fC = pal("cinco.") ?? Math.round(d * 0.92);
  const K = { x: 540, y: 1060, s: 1.3 }, pares = paresReal().map((q) => ({ x: K.x + K.s * q.x, y: K.y + K.s * q.y }));
  const paso = (fC - fP) / 5, iN = Math.floor((f - fP) / paso), dedo = pares[Math.max(0, Math.min(4, iN))];
  const zz = interpolate(f, [0, fU], [0.85, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  return (
    <Fondo>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform={`translate(540 1000) scale(${zz}) translate(-540 -1000)`}>
          <rect x={0} y={1180} width={1080} height={740} fill={ZOE.chaqueta} />
          <OchoReal x={K.x} y={K.y} s={K.s} repaso={1} arriba={460} />
          {/* anillo sobre el par que se cuenta (sin mano: tapaba el nudo) */}
          {f >= fP && iN < 5 && <circle cx={dedo.x} cy={dedo.y} r={58} fill="none" stroke={AMA} strokeWidth={10} opacity={0.9} />}
          {/* cada número, pegado a su par y desplazado hacia fuera del centro del nudo */}
          {pares.map((q, i) => { const dx = q.x - K.x, dy = q.y - (K.y + 40), m = Math.hypot(dx, dy) || 1; return <Num key={i} x={q.x + (dx / m) * 52} y={q.y + (dy / m) * 52} n={i + 1} k={f - (fP + i * paso)} />; })}
        </g>
      </svg>
      {f < fP - 2 && <Rotulo t="1 · EL OCHO" top={680} k={f - fU + 3} c="#fff" tam={66} />}
      {f >= fC - 2 && <Diana x={540} y={960} r={290} c={VERDE} k={f - fC + 2} />}
      <Hud n={f >= fC ? 1 : 0} k={f + 10} lado={0} />
    </Fondo>
  );
};

/** DOS: la cuerda entra por los dos puntos de encordamiento (cintura y perneras). Lupa: por el portamaterial, ✗. */
export const KPuntos: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("dos") ?? Math.round(d * 0.25), fN = pal("Nunca") ?? Math.round(d * 0.6);
  const arr = { x: 545, y: 755 }, aba = { x: 545, y: 1062 };
  const bucle = "M500 330 Q490 560 520 740 Q540 900 520 1050 Q515 1110 565 1100 Q600 960 575 740 Q560 560 590 330";
  return (
    <Fondo c="#2B2F36">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}><g transform={ZOOM}>
        <ArnesAseg />
        <Cuerda d={bucle} w={40} />
        {/* la cuerda pasa POR DETRÁS del cinturón y de la pernera: se redibujan encima */}
        <path d="M470 705 Q545 690 620 705 L620 815 Q545 800 470 815 Z" fill="#2B3039" stroke={T} strokeWidth={8} />
        <path d="M470 1040 Q545 1015 620 1040 L620 1085 Q545 1065 470 1085 Z" fill="#2B3039" stroke={T} strokeWidth={8} />
      </g></svg>
      {f >= fD - 2 && <><Diana x={z(arr).x} y={z(arr).y} r={95} c={VERDE} k={f - fD + 2} /><Diana x={z(aba).x} y={z(aba).y} r={95} c={VERDE} k={f - fD - 4} /></>}
      <Rotulo t="2 · DOS PUNTOS" top={590} k={f - fD + 3} c={VERDE} tam={64} />
      <Lupa x={780} y={1400} r={170} k={interpolate(f, [fN - 4, fN + 4], [0, 1], cl)} fondo="#3A414D">
        <path d="M-150 -40 Q-130 90 0 70 Q120 90 150 -40" stroke={T} strokeWidth={34} fill="none" /><path d="M-150 -40 Q-130 90 0 70 Q120 90 150 -40" stroke="#7FB2E5" strokeWidth={22} fill="none" />
        <Cuerda d="M-30 -220 Q-40 60 20 80 Q70 60 60 -220" w={30} />
        <path d="M-70 -70 L70 70 M70 -70 L-70 70" stroke={ROJO} strokeWidth={26} strokeLinecap="round" />
      </Lupa>
      {f >= fN - 2 && <Rotulo t="PORTAMATERIAL ✕" top={1590} k={f - fN + 2} c={ROJO} tam={58} />}
      <Hud n={f >= fD + 6 ? 2 : 1} k={10} lado={0} />
    </Fondo>
  );
};

/** TRES: «ahora tú a él»; el seguro del mosquetón del GriGri gira hasta cerrar (franja roja → nada). */
export const KSeguro: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("Tres:") ?? Math.round(d * 0.35), fC = pal("cerrado.") ?? Math.round(d * 0.9);
  const ab = interpolate(f, [fC - 14, fC], [1, 0], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const A = z(ANILLO), sx = A.x + 60, sy = A.y + 40;
  return (
    <Fondo c="#2B2F36">
      <div style={{ position: "absolute", inset: 0, transform: `scale(${interpolate(f, [0, 10], [1.12, 1], cl)})` }}><Cerca abierto={ab} /></div>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {f >= fT - 6 && f < fC + 6 && <Agarre x={sx + 120 + 30 * Math.max(0, 1 - (f - fT + 6) / 10)} y={sy + 20 + 6 * Math.sin(f / 2)} s={0.5} rot={-170} cierra={interpolate(f, [fC - 14, fC], [0.3, 0.8], cl)} piel={ZOE.piel} pielS={ZOE.pielSombra} manga={ZOE.chaqueta} />}
      </svg>
      {f < fT - 2 && <Rotulo t="AHORA TÚ A ÉL" top={590} k={f + 4} c={AMA} tam={72} />}
      {f >= fT - 2 && <Rotulo t="3 · SEGURO CERRADO" top={590} k={f - fT + 2} c={f >= fC ? VERDE : "#fff"} tam={62} />}
      {f >= fC - 2 && <Diana x={sx} y={sy} r={100} c={VERDE} k={f - fC + 2} />}
      <Hud n={f >= fC ? 3 : 2} k={10} lado={1} />
    </Fondo>
  );
};

/** CUATRO: el GriGri grande; la cuerda sigue el dibujo grabado (escalador arriba, mano de freno abajo). */
export const KDibujo: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("dibujo.") ?? Math.round(d * 0.7);
  const zz = interpolate(f, [0, d], [1.5, 1.75], cl);
  return (
    <Fondo c="#C7CDD4">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Grigri x={520} y={1000} s={zz} marca={interpolate(f, [fD - 6, fD + 2], [0, 1], cl)} />
      </svg>
      <Rotulo t="4 · SEGÚN EL DIBUJO" top={1330} k={f - 2} c={f >= fD ? VERDE : "#fff"} tam={62} />
      <Hud n={f >= fD ? 4 : 3} k={10} lado={1} />
    </Fondo>
  );
};
