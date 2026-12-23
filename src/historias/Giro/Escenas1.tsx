// E127 · bloque 1: gancho, canto arriba, lateral e invertido.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Sello, type P } from "../../piezas/kit";
import { Mano3D } from "../../piezas/mano3d/Mano3D";
import { CAM_BAJA, Clic, Fila, Fuerza, Gira, Llave, Medidor, ROJO, Roco, V_ALTA, V_BAJA, V_LADO, VERDE, acerca, caeLocal, golpe, mezclaP, mezclaV, rebote, sv, tornillo, tramo } from "./comun";
import { POSTURAS, type Postura } from "./Espalda";

export const tembl = (f: number, a: number) => ({ dx: Math.sin(f * 2.3) * a, dy: Math.cos(f * 3.1) * a * 0.7 });
export const CAM_F0 = acerca({ pos: [1.4, 2.7, 11.2], mira: [0.22, -0.25, 0.5] }, 0.12);
const T0 = -14;

/** F0: mano colgada del canto y la llave ya metida en el tornillo, girando. */
export const Gancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fH = pal("hasta") ?? Math.round(d * 0.5), fG = pal("gira.") ?? Math.round(d * 0.8);
  if (f < fH) { const g = -5 * tramo(f, 0, 5) - 4 * rebote(tramo(f, 16, 26)), c = acerca(CAM_F0, 0.05 * tramo(f, 0, fH)), t = tornillo(g, c); return <AbsoluteFill><Mano3D tipo="canto" de="agarra" giro={g} {...tembl(f, 0.007)} cam={c} /><Llave x={t.x} y={t.y} ang={T0 - 7 * tramo(f, 0, 5) - 6 * rebote(tramo(f, 16, 26))} /></AbsoluteFill>; }
  // segundo plano: solo el tornillo y la llave, tensándose
  if (f < fG - 4) { const q = tramo(f, fH, fG - 4), g = -9 - 4 * q, c = acerca({ pos: [2.5, 0.5, 7.2], mira: [0.42, -0.3, 0.5] }, 0.1 * q), t = tornillo(g, c); return <AbsoluteFill><Mano3D tipo="canto" de="agarra" giro={g} {...tembl(f, 0.01)} cam={c} /><Llave x={t.x} y={t.y} s={1.45} ang={T0 - 13 + 2.5 * Math.sin(f * 1.7) * q} /></AbsoluteFill>; }
  const k = rebote(tramo(f, fG - 3, fG + 6)), g = -9 - 30 * k, c = acerca({ pos: [2.7, 1.2, 9.4], mira: [0.15, -0.3, 0.5] }, 0.1 + 0.12 * tramo(f, fG - 4, d)), t = tornillo(g, c), esc = sv(tramo(f, fG + 1, d)), l = caeLocal(g, 0, -0.34 * esc);
  return <AbsoluteFill style={{ transform: `translate(${golpe(f, fG, 13)}px,${golpe(f, fG + 1, 6)}px)` }}><Mano3D tipo="canto" de="agarra" a="fuera" t={0.34 * esc} giro={g} giroMano={g * 0.72} dx={l.dx + tembl(f, 0.014).dx} dy={l.dy} cam={c} /><Llave x={t.x} y={t.y} ang={T0 - 13 - 34 * k} /><Clic x={300} y={1420} k={tramo(f, fG - 2, fG + 17)} /></AbsoluteFill>;
};

const AZ0: [number, number][] = [[385, 806], [632, 1404], [382, 1384]];
export const Arriba: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fL = pal("cuelgas") ?? Math.round(d * 0.45), k = sv(tramo(f, fL - 2, fL + 12));
  const doblado: Postura = { ...POSTURAS.agarra, cadera: { x: 470, y: 1050 } };
  return <><Roco v={mezclaV(V_BAJA, { x: 52, y: 85, w: 885 }, tramo(f, 0, d))} p={mezclaP(doblado, { ...POSTURAS.agarra, cadera: { x: 482, y: 1122 }, incl: 2 * Math.sin(f / 9) }, k)} gesto="alivio" giro={0} azules={AZ0}><Fuerza x={720} y={660} ang={90} k={tramo(f, fL, fL + 10)} /></Roco><Medidor v={0.55 + 0.4 * k} k={tramo(f, 0, 6)} /><Fila n={0} k={tramo(f, 0, 6)} kn={tramo(f, 4, 11)} /></>;
};

/** Cuerpo debajo de la presa, tirando hacia abajo de un canto que mira a un lado: mal. */
const LAT_MAL: Postura = { ...POSTURAS.agarra, manoD: { x: 552, y: 705 }, dirD: 2, cadera: { x: 455, y: 1100 } };
const AZ1: [number, number][] = [[385, 806], [142, 912], [632, 1404], [382, 1384], [570, 1170], [492, 1290]];
export const Lateral: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), w = (s: string, q: number) => pal(s) ?? Math.round(d * q);
  const fC = w("canto", 0.12), fF = w("fuera,", 0.22), fS = w("si", 0.36), fV = w("va.", 0.5), fE = w("Échate", 0.55), fB = w("brazo", 0.66), fP = w("empuja", 0.78), fL = w("lateral.", 0.93);
  const fila = <Fila n={1} k={1} kn={tramo(f, fL - 2, fL + 5)} />;
  if (f < fC - 2) return <><Gira f={f} d={fC - 2} g0={0} g1={-90} /><Fila n={f > (fC - 2) * 0.5 ? 1 : 0} /></>;
  if (f < fS) return <><Roco v={mezclaV(V_BAJA, { x: 95, y: 80, w: 850 }, sv(tramo(f, fC, fS)))} p={LAT_MAL} gesto="normal" giro={-90} azules={AZ1} brilla={tramo(f, fC, fC + 6)}><Fuerza x={650} y={700} ang={0} c="#fff" k={tramo(f, fF - 4, fF + 6)} /></Roco><Medidor v={0.42} />{fila}</>;
  if (f < fE - 1) { const k = tramo(f, fS + 4, fV + 6) ** 1.6, l = caeLocal(-90, 0, -1.15 * k); return <><Mano3D tipo="canto" de="lateral" a="fuera" t={0.3 * k} giro={-90} giroMano={-90 + 22 * k} dx={l.dx + tembl(f, 0.012).dx} dy={l.dy} cam={acerca(CAM_BAJA, 0.12)} /><svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Fuerza x={250} y={1350} ang={90} k={tramo(f, fS, fS + 8)} /></svg><Sello x={860} y={1330} k={tramo(f, fV - 2, fV + 5)} s={0.95} /><Medidor v={0.42 - 0.36 * k} />{fila}</>; }
  const pies = tramo(f, fE + 6, fB + 8), k = sv(tramo(f, fE, fB + 10)), p = mezclaP(LAT_MAL, POSTURAS.lateral, k, pies, sv(tramo(f, fE, fE + 12)));
  return <><Roco v={mezclaV(V_BAJA, V_LADO, sv(tramo(f, fE, fP)))} p={p} gesto={f > fP ? "normal" : "esfuerzo"} giro={-90} azules={AZ1} tiembla={0.4 * (1 - tramo(f, fP, fP + 8))}>
    <Fuerza x={500} y={590} ang={180} k={tramo(f, fB, fB + 9)} /><Fuerza x={650} y={1170} ang={0} c={VERDE} k={tramo(f, fP, fP + 9)} />
  </Roco><Medidor v={0.06 + 0.5 * k + 0.38 * sv(tramo(f, fP, fP + 12))} />{fila}</>;
};

const INV_MAL: Postura = { cadera: { x: 455, y: 1110 }, incl: 0, manoD: { x: 545, y: 748 }, dirD: -78, palmaD: true, manoI: { x: 385, y: 800 }, pieD: { x: 625, y: 1385 }, pieI: { x: 390, y: 1365 }, codoD: 1, codoI: -1, mira: -1 };
const INV_MED: Postura = { ...POSTURAS.invertido, cadera: { x: 425, y: 960 }, manoI: { x: 385, y: 800 } };
const AZ2: [number, number][] = [[385, 806], [350, 378], [632, 1404], [382, 1384], [610, 1030], [216, 1040]];
export const Invertido: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), w = (s: string, q: number) => pal(s) ?? Math.round(d * q);
  const fA = w("Canto", 0.12), fI = w("imposible.", 0.32), fS = w("Súbelos.", 0.4), fM = w("Cuanto", 0.48), fC = w("cadera,", 0.6), fP = w("Palma", 0.75), fT = w("tira", 0.84), fL = w("invertido.", 0.95);
  const fila = <Fila n={2} kn={tramo(f, fL - 2, fL + 5)} />;
  if (f < fA - 2) return <><Gira f={f} d={fA - 2} g0={-90} g1={-180} /><Fila n={f > (fA - 2) * 0.5 ? 2 : 1} /></>;
  if (f < fP - 1) {
    const kp = tramo(f, fS, fM + 2), k1 = sv(kp), k2 = sv(tramo(f, fM + 4, fC + 6)), p = k2 > 0 ? mezclaP(INV_MED, POSTURAS.invertido, k2, 1, sv(tramo(f, fM + 6, fC))) : mezclaP(INV_MAL, INV_MED, k1, kp);
    const r = f < fS ? 7 * tramo(f, fA + 6, fI) : 0; p.manoD = { x: p.manoD.x - r, y: p.manoD.y + r * 1.4 };
    return <><Roco v={mezclaV(V_BAJA, V_ALTA, sv(tramo(f, fS - 2, fC)))} p={p} gesto={k2 > 0.7 ? "alivio" : k1 > 0 ? "esfuerzo" : "miedo"} giro={180} azules={AZ2} tiembla={f < fS ? 1 : 0.5 * (1 - k2)} brilla={tramo(f, fA, fA + 6) * (1 - tramo(f, fI - 4, fI))}>
      {[[720, 1300, 0], [270, 1290, 6]].map(([x, y, q]) => <Fuerza key={x} x={x} y={y} ang={-90} c={VERDE} k={tramo(f, fS + q, fS + q + 8) * (1 - tramo(f, fM + 2, fM + 8))} />)}
      <Fuerza x={250} y={900} ang={-90} c={VERDE} k={tramo(f, fC - 8, fC) * (1 - tramo(f, fP - 8, fP - 2))} />
    </Roco><Sello x={860} y={1080} k={tramo(f, fI, fI + 7) * (f < fS + 3 ? 1 : 0)} s={0.95} /><Medidor v={(f < fS ? 0.2 - 0.12 * tramo(f, fA, fI) : 0.08 + 0.3 * k1 + 0.5 * k2)} />{fila}</>;
  }
  const t = tramo(f, fP, fP + 12), l = caeLocal(180, 0, -0.8 * (1 - sv(t)));
  return <><Mano3D tipo="canto" de="invertido" giro={180} dx={l.dx} dy={l.dy + 0.03 * Math.sin(f / 4) * tramo(f, fT, fT + 6)} cam={acerca(CAM_BAJA, 0.06 + 0.1 * tramo(f, fP, d))} /><svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Fuerza x={885} y={1500} ang={-90} k={tramo(f, fT, fT + 9)} /></svg><Medidor v={0.88 + 0.07 * tramo(f, fT, fT + 8)} />{fila}</>;
};
export { ROJO };
