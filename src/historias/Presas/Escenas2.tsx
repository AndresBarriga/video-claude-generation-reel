// E125 · bloque 2: pinza, agujero, la pared sin colores, romo y cierre.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Sello, type P } from "../../piezas/kit";
import { Mano3D, type Cam } from "../../piezas/mano3d/Mano3D";
import { fuenteTitulo } from "../../tema";
import { Bloque, CAMARA, CAM_LAZO, proyecta3, Cambio, Marcador, Roce, VERDE, acerca, mezclaC, sv, tramo } from "./comun";
import { ALTO, BAJO, MEDIO, MANO_R, presasRomo, tembl } from "./Escenas1";

export const PPinza: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fM = pal("manda") ?? 16, fP = pal("pulgar.") ?? Math.round(d * 0.4), fA = pal("Apriétalo") ?? Math.round(d * 0.5), fC = pal("contra") ?? Math.round(d * 0.65);
  const cae = sv(tramo(f, 3, fM)) * 0.42 * (1 - sv(tramo(f, fM, fP))), pon = sv(tramo(f, fM + 2, fP + 3)), ap = tramo(f, fA, fA + 6), pul = ap * (0.5 + 0.5 * Math.sin(f / 3));
  const cam = acerca(CAMARA.pinza!, 0.1 + 0.1 * tramo(f, 0, d));
  return (
    <AbsoluteFill>
      {f < fM + 2 ? <Mano3D tipo="pinza" de="sinpulgar" a="resbala" t={cae} cam={cam} /> : <Cambio tipo="pinza" de="sinpulgar" a="agarra" t={pon} w={tramo(f, fC, fC + 8)} cam={cam} centro={{ x: 480, y: 760 }} />}
      {ap > 0 && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }} opacity={ap}>{[[215 + 24 * pul, 1290, 1], [850 - 24 * pul, 1070, -1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s} 1)`}><path d="M-80 0 H20 M-14 -30 L22 0 L-14 30" stroke="#081120" strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-80 0 H20 M-14 -30 L22 0 L-14 30" stroke="#fff" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}</svg>}
      <Marcador n={2} nombre="PINZA" kn={tramo(f, 0, 6)} />
    </AbsoluteFill>
  );
};

export const PAgujero: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fQ = pal("entren.") ?? Math.round(d * 0.4), fS = pal("Si") ?? Math.round(d * 0.5), fU = pal("uno,") ?? Math.round(d * 0.65), fB = (pal("lo") ?? Math.round(d * 0.8)) + 2, fNo = pal("no") ?? Math.round(d * 0.75);
  const m = <Marcador n={3} nombre="AGUJERO" kn={tramo(f, 0, 6)} />;
  if (f < fS - 1) return <><Cambio tipo="agujero" de="fuera" a="agarra" t={sv(tramo(f, 6, 26))} w={tramo(f, fQ, fQ + 8)} cam={acerca(CAMARA.agujero!, 0.1 + 0.24 * sv(tramo(f, 6, fQ)))} centro={{ x: 520, y: 740 }} />{m}</>;
  const fuera = f >= fB;
  return <><Mano3D tipo="mono" roca de={fuera ? "agarra" : "fuera"} a={fuera ? "lejos" : "agarra"} t={fuera ? 0.9 * sv(tramo(f, fB, d - 2)) : sv(tramo(f, fS, fU))} cam={acerca(CAMARA.mono!, 0.32 - 0.2 * tramo(f, fB, d))} />{m}<Sello x={150} y={1420} k={tramo(f, fNo, fNo + 6)} s={0.9} /></>;
};

/** Romo con la mano plana: más aire arriba para que no la tape el rótulo. */
const CAM_ROMO2: Cam = { pos: [1.4, 5.0, 10.3], mira: [-0.1, 0.5, 0.6] };
export const CAM_PARED: Cam = { pos: [2.2, 2.6, 27], mira: [0, -0.35, 0], fov: 30 };
export const PRoca: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fC = pal("sin") ?? 10, k = tramo(f, 0, d), cam: Cam = { ...CAM_PARED, pos: [2.2 - 3 * k, 2.6, 27 - 2 * k] };
  return <><Cambio tipo="pared" sin w={tramo(f, fC, fC + 14)} cam={cam} centro={{ x: 520, y: 1000 }} /><Marcador n={3.5} /></>;
};

export const PRomo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), w = (s: string, q: number) => pal(s) ?? Math.round(d * q);
  const fE = w("el", 0.05), fN = w("No", 0.14), fB = w("borde.", 0.22), fA = w("Abre", 0.28), fP = w("palma…", 0.45), fY = w("y", 0.5), fM = w("bajo", 0.62), fC = w("cerca", 0.67), fW = w("pared.", 0.7), fS = w("Así", 0.7), fR = w("roce,", 0.85);
  const m = <Marcador n={4} nombre="ROMO" kn={tramo(f, fE, fE + 6)} />;
  const v = f < fA ? 0.42 - 0.34 * tramo(f, fN, fB + 6) : f < fY ? 0.08 + 0.5 * sv(tramo(f, fA + 4, fP + 6)) : 0.58 + 0.2 * sv(tramo(f, fY + 6, fM + 4)) + 0.19 * sv(tramo(f, fC, fW + 4));
  const barra = <Roce v={v} k={tramo(f, fN - 6, fN)} />;
  if (f < fE + 2) { // zum desde la pared hasta la panza
    const k = sv(tramo(f, 0, fE + 2)), a = { pos: [-0.8, 2.6, 25], mira: [0, -0.35, 0] }, b = { pos: [0.6, -1.4, 10.5], mira: [-0.3, -4.2, 0.4] };
    const cm = { pos: a.pos.map((x, i) => x + (b.pos[i] - x) * k), mira: a.mira.map((x, i) => x + (b.mira[i] - x) * k) }, q = proyecta3([-0.3, -4.85, 0.5], cm);
    return <><Mano3D tipo="pared" roca sin cam={cm} /><svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><circle cx={q.x} cy={q.y} r={1.75 * q.esc} fill="none" stroke={VERDE} strokeWidth={16} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, k * 2.6 + 0.15)} /></svg></>;
  }
  if (f < fA) return <><Mano3D tipo="romo" roca de="garra" a="escurre" t={sv(tramo(f, fN - 4, fB + 8))} {...tembl(f, 0.014)} cam={acerca(CAMARA.romo!, 0.12)} />{m}{barra}</>;
  if (f < fY) return <><Mano3D tipo="romo" roca de="fuera" a="agarra" t={0.35 + 0.65 * sv(tramo(f, fA, fP + 2))} cam={acerca(CAM_ROMO2, 0.08 + 0.06 * tramo(f, fA, fY))} />{m}{barra}</>;
  if (f < fS) {
    const k = sv(tramo(f, fY + 8, fM + 2)), k2 = sv(tramo(f, fC - 2, fW + 3)), c = k2 > 0 ? mezclaC(MEDIO, BAJO, k2) : mezclaC(ALTO, MEDIO, k); c.brazoB = [60 - 70 * k, 130 - 126 * k]; c.tiembla = (1 - k) * Math.sin(f * 2) * 2;
    return <><Bloque c={c} roca cam={{ cx: MANO_R.x - 40, cy: 2105, z: 2.15 }} detras={presasRomo(true)}>
      <path d={`M${MANO_R.x} ${MANO_R.y + 20} V${2560}`} stroke="#fff" strokeWidth={6} strokeDasharray="16 14" opacity={0.85 * tramo(f, fY + 2, fY + 8) * (1 - k2)} />
      <path d={`M${c.hip.x - 74} ${c.hip.y - 30} v64 m-17 -20 l17 22 l17 -22`} stroke={VERDE} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={tramo(f, fY + 6, fY + 12) * (1 - tramo(f, fC - 4, fC))} />
      <path d={`M${c.hip.x - 96} ${c.hip.y - 10} h54 m-18 -17 l20 17 l-20 17`} stroke={VERDE} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={tramo(f, fC - 2, fC + 4)} />
    </Bloque>{m}{barra}</>;
  }
  return <><Cambio tipo="romo" inversa w={tramo(f, fR - 2, fR + 7)} cam={acerca(CAM_ROMO2, 0.14 - 0.08 * tramo(f, fS, d))} centro={{ x: 520, y: 800 }} />{m}{barra}<Sello x={850} y={1330} ok k={tramo(f, fR + 5, fR + 13)} s={0.9} /></>;
};

/** Cierre: la mano bien puesta, en el plano del F0. El envío va grande en la pared, por encima de la mano (en esta escena no hay subtítulos: lo dice el rótulo). */
export const PCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fin = d - 1, fT = pal("todo") ?? Math.round(d * 0.3), fA = pal("arregla") ?? Math.round(d * 0.4);
  const aprieta = Math.sin(Math.min(1, tramo(f, fT, fT + 16)) * Math.PI), sale = 1 - tramo(f, fin - 6, fin);
  return (
    <AbsoluteFill>
      <Mano3D tipo="romo" dz={-0.03 * aprieta} dy={-0.03 * aprieta} cam={acerca(CAM_LAZO, 0.09 * (1 - sv(tramo(f, 0, fin))))} />
      <div style={{ position: "absolute", top: 250, left: 50, right: 90, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, lineHeight: 1.14, letterSpacing: "0.015em", wordSpacing: "0.08em", color: "#fff", WebkitTextStroke: "16px #081120", paintOrder: "stroke fill", opacity: sale }}>
        {([["Mándaselo", 142, 0], ["a ese que todo lo", 92, pal("a") ?? 12], ["arregla apretando", 92, fA]] as const).map(([t, tam, ini]) => { const k = sv(tramo(f, ini, ini + 7)); return <div key={t} style={{ fontSize: tam, opacity: k, transform: `scale(${0.8 + 0.2 * k})` }}>{t}</div>; })}
      </div>
    </AbsoluteFill>
  );
};
