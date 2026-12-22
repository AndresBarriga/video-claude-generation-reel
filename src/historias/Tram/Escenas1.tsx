// E119 · bloque 1 (peligro: F0 y plano general) y comienzo del 2 (a plomo sin nada · la exprés a la cuerda del asegurador).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Persona, Soga, POSE, REPARTO, Chip, Lupa, golpe, conMano, type P } from "../../piezas/kit";
import { Mundo, sistema, type Estado } from "./Mundo";
import { VIA, ANCLA, Rotulo, aPantalla, tramo, sv, lerp, local, CintaEntre } from "./comun";

export const AMBAR = "#FFC83D", ROJO = "#FF4D4F";
/** F0 (y cierre): en las últimas chapas, colgada lejos de la pared, la mano en la exprés que une su arnés a la cuerda del asegurador. */
export const F0: Estado = { n: 3, s: 0.3, tram: true, manos: "tram", cara: "miedo", grande: true, suelta: 0.06 };
export const camF0 = (cerca = false) => { const { p, an } = sistema(F0); return cerca ? { cx: an.x + 40, cy: an.y + 60, z: 1.9 } : { cx: p.x + 170, cy: p.y + 300, z: 1.05 }; };
export const camAncha = { cx: 60, cy: 1800, z: 0.42 };

/** Detalle de la lupa: anillo del arnés, la exprés y la cuerda del asegurador que pasa por su mosquetón. */
const Detalle: React.FC<{ suelta?: number }> = ({ suelta = 0 }) => (
  <g>
    <rect x={-200} y={-200} width={400} height={400} fill="#7FA8C9" />
    <path d="M-200 -120 Q0 -70 200 -130 L200 -60 Q0 0 -200 -50 Z" fill="#2C4D7A" stroke="#050B14" strokeWidth={8} />
    <path d="M-200 150 Q-90 90 -30 120" stroke="#050B14" strokeWidth={62} fill="none" /><path d="M-200 150 Q-90 90 -30 120" stroke="#2C4D7A" strokeWidth={48} fill="none" />
    <ellipse cx={-20} cy={40} rx={34} ry={64} fill="none" stroke="#050B14" strokeWidth={30} /><ellipse cx={-20} cy={40} rx={34} ry={64} fill="none" stroke="#9AA3AE" strokeWidth={18} />
    <path d="M-60 -40 Q-140 -120 -200 -200" stroke="#050B14" strokeWidth={34} fill="none" /><path d="M-60 -40 Q-140 -120 -200 -200" stroke="#FF8A2A" strokeWidth={22} fill="none" />
    <circle cx={-62} cy={-36} r={22} fill="#FF8A2A" stroke="#050B14" strokeWidth={6} />
    <path d={`M${200} ${120} L${60 - 30 * suelta} ${-60 + 50 * suelta} L-200 -190`} stroke="#050B14" strokeWidth={34} fill="none" strokeLinejoin="round" />
    <path d={`M${200} ${120} L${60 - 30 * suelta} ${-60 + 50 * suelta} L-200 -190`} stroke="#FF8A2A" strokeWidth={22} fill="none" strokeLinejoin="round" />
    <CintaEntre a={{ x: -6, y: -4 }} b={{ x: 60 - 50 * suelta, y: -60 + 80 * suelta }} s={2.2} />
  </g>
);

/** Plano del F0 con lupa y rótulos. `bal` = balanceo (0 en el F0 y en el último fotograma). */
export const PlanoF0: React.FC<{ f: number; bal?: number; suelta?: number; rotulos?: number; suelo?: number; aro?: number; cerca?: boolean }> = ({ f, bal = 0, suelta = 0, rotulos = 1, suelo = 1, aro = 0, cerca = false }) => {
  const c = camF0(cerca), e = { ...F0, balanceo: bal, suelta: Math.max(F0.suelta ?? 0, suelta) }, { an, T } = sistema(e), m = aPantalla(lerp(an, T, 0.5), c.cx, c.cy, c.z);
  return (
    <AbsoluteFill>
      <Mundo e={e} {...c} />
      <Rotulo texto="ESTA EXPRÉS" x={m.x + 220} y={m.y + 150} k={rotulos} color={AMBAR} tam={56} flecha={{ x: m.x + 14, y: m.y + 14 }} />
      {aro > 0 && <div style={{ position: "absolute", left: m.x - 80, top: m.y - 80, width: 160, height: 160, borderRadius: "50%", border: "11px solid #FF4D4F", opacity: aro, transform: `scale(${1 + 0.06 * Math.sin(f / 4)})` }} />}
      <Rotulo texto="SUELO" x={540} y={1390} k={suelo} flecha={{ x: 540, y: 1560 }} fondo={`rgba(5,11,20,${0.7 + 0.18 * Math.cos(f / 4)})`} />
    </AbsoluteFill>
  );
};

export const PGancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fS = pal("sueltas") ?? Math.round(d * 0.3), fE = pal("exprés.") ?? Math.round(d * 0.45), fC = pal("caes.") ?? Math.round(d * 0.8);
  const bal = 4 * Math.sin(f / 7) * (1 - Math.cos((Math.min(f, 24) / 24) * Math.PI)) / 2;
  const abre = 0.06 + 0.22 * sv(tramo(f, fS, fE + 4)), tiron = 46 * sv(tramo(f, fC - 1, fC + 4));
  return <AbsoluteFill style={{ transform: `translate(${golpe(f, fE, 5) + golpe(f, fC, 12)}px, ${tiron}px) scale(${1 + 0.07 * tramo(f, fC - 1, fC + 4)})` }}><PlanoF0 f={f} bal={bal + 6 * tramo(f, fC, fC + 4)} suelo={tramo(f, 12, 18)} suelta={abre} /></AbsoluteFill>;
};

/** «Y hay un orden que lo evita»: plano general sostenido; distancia a la pared y al suelo. */
export const PGeneral: React.FC<P> = () => {
  const f = useCurrentFrame(), { p } = sistema(F0), c = camAncha;
  const a = aPantalla({ x: p.x + 30, y: p.y - 60 }, c.cx, c.cy, c.z), b = aPantalla({ x: VIA.xF(p.y - 60), y: p.y - 60 }, c.cx, c.cy, c.z);
  return (
    <AbsoluteFill>
      <Mundo e={{ ...F0, manos: "colgado" }} {...c} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke="#fff" strokeWidth={6} strokeDasharray="12 9" opacity={tramo(f, 4, 12)} /></svg>
      <Rotulo texto="SUELO" x={400} y={1390} k={1} flecha={{ x: 400, y: 1540 }} fondo={`rgba(170,25,25,${0.5 + 0.4 * Math.abs(Math.sin(f / 4))})`} />
    </AbsoluteFill>
  );
};

/** De segundo (2 s) → bajando sin nada: cuelga a plomo bajo la reunión, lejos de las chapas → «¿cómo llegas?» (la mano no llega). */
export const PPlomo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fQ = pal("quien,") ?? Math.round(d * 0.35), fP = pal("reunión,") ?? Math.round(d * 0.7), fL = pal("llegas") ?? Math.round(d * 0.88);
  if (f < fQ - 4) {
    const k = tramo(f, 0, fQ), y = VIA.chapas[0] + 220 - k * 520, p = VIA.cadera(y), desde = VIA.chapas.filter((c) => c + 54 > y - 40).length;
    const sube = [ANCLA, ...VIA.chapas.map((_, i) => VIA.mos(i)).filter((_, i) => i >= desde).reverse(), { x: p.x + 18, y: p.y - 6, sag: 6 }];
    return (
      <AbsoluteFill>
        <Mundo e={{ n: 5, desde, oculto: true }} cx={760} cy={2060} z={0.8} extra={<><Soga pts={sube} /><Persona p={p} ang={POSE.agarreMira} aspecto={REPARTO.nueva} cara="esfuerzo" /></>} />
        <Chip texto="Para limpiar un desplome," top={470} tam={42} k={tramo(f, 0, 8)} />
        <Chip texto="lo más fácil: que alguien suba de segundo" top={545} tam={40} k={tramo(f, 2, 10)} />
      </AbsoluteFill>
    );
  }
  const baja = sv(tramo(f, fQ - 4, d)), y = 1450 + 260 * baja, hip = { x: ANCLA.x + 6, y };
  const objetivo = VIA.mos(3), alcanza = f >= fL - 4 ? tramo(f, fL - 4, fL + 8) : 0;
  const ang = alcanza > 0 ? conMano(POSE.colgado, ...(Object.values(local(hip, 0, lerp(hip, objetivo, 0.35 * alcanza + 0.05))) as [number, number])) : POSE.colgado;
  const e: Estado = { n: 5, libre: hip, pose: ang, cara: alcanza > 0 ? "esfuerzo" : "normal" };
  const c = { cx: -420, cy: 1560, z: 0.62 }, a = aPantalla({ x: hip.x + 40, y: hip.y - 80 }, c.cx, c.cy, c.z), b = aPantalla({ x: VIA.xF(hip.y - 80) - 10, y: hip.y - 80 }, c.cx, c.cy, c.z);
  return (
    <AbsoluteFill>
      <Mundo e={e} {...c} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: tramo(f, fP - 4, fP + 6) }}>
        <path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke="#fff" strokeWidth={7} strokeDasharray="14 10" /><circle cx={b.x} cy={b.y} r={10} fill="#fff" />
      </svg>
      <Rotulo texto="LEJOS DE LAS CHAPAS" x={540} y={470} k={tramo(f, fP - 4, fP + 6)} tam={44} />
    </AbsoluteFill>
  );
};

/** La engancha a la cuerda del asegurador (primer plano, en la reunión) y baja deslizando pegada a la vía. */
export const PEngancha: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("arnés") ?? 8, fS = pal("asegurador:") ?? Math.round(d * 0.5), fP = pal("línea") ?? Math.round(d * 0.8);
  const clip = tramo(f, fA - 2, fS + 4), baja = sv(tramo(f, fS + 4, d - 4));
  const e: Estado = { n: 5, s: 0.85 - 0.7 * baja, tram: clip > 0.6, manos: baja > 0 ? "colgado" : "tram", cara: "normal", brillo: f >= fS - 2 ? "cuerda" : undefined };
  const { p, an } = sistema(e), z = 1.5 - 0.6 * baja, c = { cx: p.x + 100, cy: p.y + 160, z }, a = aPantalla(an, c.cx, c.cy, c.z);
  return (
    <AbsoluteFill>
      <Mundo e={e} {...c} />
      <Rotulo texto="TU ARNÉS" x={a.x - 170} y={a.y + 110} k={tramo(f, fA - 2, fA + 6) * (1 - baja)} tam={40} flecha={{ x: a.x - 14, y: a.y + 12 }} />
      <Rotulo texto="CUERDA DE TU ASEGURADOR" x={540} y={470} k={tramo(f, fS - 2, fS + 6)} color="#FFB27F" tam={42} />
      <Rotulo texto="HASTA LA LÍNEA DE CHAPAS" x={540} y={1360} k={tramo(f, fP - 2, fP + 6)} color="#8FE0AE" tam={44} />
    </AbsoluteFill>
  );
};
