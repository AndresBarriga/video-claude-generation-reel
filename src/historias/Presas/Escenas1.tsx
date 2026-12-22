// E125 · bloque 1: la mano se va del romo, promesa, cazo y regleta.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Sello, golpe, type P } from "../../piezas/kit";
import { Mano3D } from "../../piezas/mano3d/Mano3D";
import { fuenteTitulo } from "../../tema";
import { BL, Bloque, CAMARA, CAM_LAZO, CAM_PULGAR, CAM_RAS, Cambio, Marcador, PresaLado, Roce, acerca, mezclaC, sv, tramo, type Cuerpo } from "./comun";

const ROMO = 2080, xR = BL.xF(ROMO);
export const MANO_R = { x: xR - 46, y: ROMO - 62 };
export const PIES = { a: 2352, b: 2398 };
export const pieA = { x: BL.xF(PIES.a) - 40, y: PIES.a - 14 }, pieB = { x: BL.xF(PIES.b) - 40, y: PIES.b - 14 };
/** Mal: brazo doblado, cadera alta y fuera. Bien: brazo estirado, cadera baja, justo debajo de la presa. */
export const ALTO: Cuerpo = { hip: { x: xR - 122, y: ROMO + 30 }, mano: MANO_R, manoB: null, brazoB: [60, 130], pieA: { x: BL.xF(2190) - 40, y: 2178 }, pieB: { x: BL.xF(2230) - 40, y: 2218 }, torso: 10, cabeza: -26, cara: "esfuerzo" };
export const BAJO: Cuerpo = { hip: { x: xR - 76, y: ROMO + 122 }, mano: MANO_R, manoB: null, brazoB: [-10, 4], pieA: { x: BL.xF(2300) - 40, y: 2288 }, pieB: { x: BL.xF(2330) - 40, y: 2318 }, torso: 4, cabeza: -26, cara: "normal" };
/** Peso ya bajo, pero todavía separada de la pared. */
export const MEDIO: Cuerpo = { ...BAJO, hip: { x: xR - 128, y: ROMO + 106 }, torso: -4, cara: "normal" };
export const presasRomo = (roca?: boolean) => <><PresaLado t="romo" y={ROMO} roca={roca} />{[2190, 2230, 2300, 2330].map((y) => <PresaLado key={y} t="pie" y={y} roca={roca} />)}</>;
export const tembl = (f: number, a: number) => ({ dx: Math.sin(f * 2.3) * a, dy: Math.cos(f * 3.1) * a * 0.7 });

/** «?» sobre la presa. */
const Duda: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 250, f }) => <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><text x={x} y={y - 12 * Math.sin(f / 6)} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={s} fill="#fff" stroke="#081120" strokeWidth={24} paintOrder="stroke" transform={`rotate(${4 * Math.sin(f / 9)} ${x} ${y})`}>?</text></svg>;

/** Gancho: solo la mano. F0 = mismo plano que el último fotograma del cierre, pero fallando. */
export const PGancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f2 = (pal("fuerzas…") ?? Math.round(d * 0.45)) + 9, f3 = pal("va") ?? Math.round(d * 0.78);
  if (f < f2) return <><Mano3D tipo="romo" de="despega" a="escurre" t={0.3 * sv(tramo(f, 4, 11)) + 0.3 * sv(tramo(f, 17, 24)) + 0.3 * sv(tramo(f, 31, f2))} dx={tembl(f, 0.014 * tramo(f, 0, 6)).dx} dy={tembl(f, 0.014 * tramo(f, 0, 6)).dy - 0.1 * sv(tramo(f, 4, 11)) - 0.12 * sv(tramo(f, 17, 24)) - 0.16 * sv(tramo(f, 31, f2))} cam={acerca(CAM_LAZO, 0.08 * tramo(f, 0, f2))} /><Duda x={560} y={780} s={300} f={f} /></>;
  if (f < f3) { const g = f - f2, L = f3 - f2; return <AbsoluteFill style={{ transform: `translate(${golpe(g, 2, 7)}px,0)` }}><Mano3D tipo="romo" de="despega" a="escurre" t={0.15 + 0.35 * sv(tramo(g, 3, 11)) + 0.4 * sv(tramo(g, 17, L))} {...tembl(f, 0.018)} cam={acerca(CAM_RAS, 0.06 + 0.1 * tramo(g, 0, L))} /></AbsoluteFill>; }
  const g = f - f3, L = d - f3;
  return <Mano3D tipo="romo" roca de="escurre" a="fuera" t={0.42 * tramo(g, L * 0.35, L) ** 2} {...tembl(f, 0.016)} dy={-0.16 * tramo(g, 0, L * 0.5)} cam={acerca(CAMARA.romo!, 0.16 + 0.12 * tramo(g, 0, L))} />;
};

export const PPromesa: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fC = pal("presa") ?? 10, fA = pal("A") ?? Math.round(d * 0.5), fF = pal("final.") ?? Math.round(d * 0.85), paso = Math.max(6, Math.floor((fA - fC) / 4));
  if (f < fC) return (
    <AbsoluteFill style={{ filter: "saturate(.45) contrast(1.1)" }}>
      <Mano3D tipo="romo" roca de="garra" a="escurre" t={1 - sv(tramo(f, 0, fC))} cam={acerca(CAMARA.romo!, 0.28 - 0.2 * tramo(f, 0, fC))} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform="translate(540 1280)" fill="#fff" stroke="#081120" strokeWidth={10} strokeLinejoin="round"><path d="M-10 -70 L-120 0 L-10 70 Z" /><path d="M110 -70 L0 0 L110 70 Z" /></g></svg>
    </AbsoluteFill>);
  if (f < fA) { const i = Math.min(3, Math.floor((f - fC) / paso)), t = (["cazo", "regleta", "pinza", "agujero"] as const)[i], g = (f - fC) % paso; return <Mano3D tipo={t} de={t === "pinza" ? "sinpulgar" : "fuera"} a="agarra" t={0.45 + 0.55 * sv(tramo(g, 0, paso * 0.6))} cam={acerca(CAMARA[t]!, 0.12 + 0.01 * g)} />; }
  return (
    <AbsoluteFill>
      <Mano3D tipo="romo" sin cam={acerca(CAMARA.romo!, 0.06 + 0.12 * tramo(f, fA, d))} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><text x={500} y={900 - 20 * Math.sin((f - fA) / 6)} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={300 * Math.min(1, 0.4 + sv(tramo(f, fA, fA + 7)) * 0.6)} fill="#fff" stroke="#081120" strokeWidth={26} paintOrder="stroke">?</text></svg>
      <Marcador n={-1} k={tramo(f, fF - 12, fF - 4)} />
    </AbsoluteFill>);
};

const CZ = 2060, xC = BL.xF(CZ), MC = { x: xC - 50, y: CZ - 40 };
const DOBLADO: Cuerpo = { hip: { x: xC - 140, y: CZ + 62 }, mano: MC, manoB: null, brazoB: [40, 100], pieA: { x: BL.xF(2262) - 40, y: 2248 }, pieB: { x: BL.xF(2330) - 40, y: 2316 }, torso: 10, cabeza: -24, cara: "esfuerzo" };
const ESTIRADO: Cuerpo = { hip: { x: xC - 92, y: CZ + 145 }, mano: MC, manoB: null, brazoB: [-14, 6], pieA: { x: BL.xF(2262) - 40, y: 2248 }, pieB: { x: BL.xF(2330) - 40, y: 2316 }, torso: 0, cabeza: -10, cara: "normal" };
export const PCazo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f1 = pal("brazo") ?? 26, fE = pal("Estíralo") ?? Math.round(d * 0.62);
  const m = <Marcador n={0} nombre="CAZO" kn={tramo(f, 0, 6)} />;
  if (f < f1) return <><Cambio tipo="cazo" de="fuera" a="agarra" t={0.4 + 0.6 * sv(tramo(f, 0, 8))} w={tramo(f, 10, 17)} cam={acerca(CAMARA.cazo!, 0.1 + 0.05 * tramo(f, 0, f1))} />{m}</>;
  {
    const k = sv(tramo(f, fE - 2, fE + 12)), c = mezclaC(DOBLADO, ESTIRADO, k);
    c.tiembla = (1 - k) * Math.sin(f * 2.2) * 3; if (k > 0.8) c.brazoB = [-14 + 16 * Math.sin(f / 2.2), 6 + 22 * Math.sin(f / 2.2 + 0.6)]; else c.brazoB = [40 - 54 * k, 100 - 94 * k];
    const z = 2.3, hx = 540 + (xC - 70 - (xC - 110)) * z;
    return <><Bloque c={c} cam={{ cx: xC - 110, cy: 2085, z }} detras={<><PresaLado t="cazo" y={CZ} />{[2262, 2330].map((y) => <PresaLado key={y} t="pie" y={y} />)}</>} />{m}<Sello x={hx - 330} y={1010} ok={k > 0.5} k={k > 0.5 ? tramo(f, fE + 6, fE + 14) : tramo(f, f1 + 10, f1 + 18)} s={0.75} /></>;
  }
};

export const PRegleta: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fY = pal("yemas.") ?? Math.round(d * 0.3), fE = pal("empuja") ?? Math.round(d * 0.4), fS = pal("Montar") ?? Math.round(d * 0.65), fN = pal("ayuda,") ?? Math.round(d * 0.78), fK = pal("carga") ?? Math.round(d * 0.6), fP = pal("guárdalo") ?? Math.round(d * 0.78), fH = pal("haga") ?? Math.round(d * 0.88);
  const m = <Marcador n={1} nombre="REGLETA" kn={tramo(f, 0, 6)} />;
  if (f < fE) return <><Cambio tipo="regleta" de="fuera" a="agarra" t={sv(tramo(f, 2, 18))} w={tramo(f, fY + 4, fY + 12)} cam={acerca(CAMARA.regleta!, 0.08 + 0.3 * sv(tramo(f, 12, fY + 4)))} centro={{ x: 520, y: 720 }} />{m}</>;
  if (f < fS) {
    const k = sv(tramo(f, fE + 4, fE + 20)), y0 = 2150, xH = BL.xF(1985), h: Cuerpo = { hip: { x: BL.xF(y0) - 106 + 22 * k, y: y0 + 34 - 46 * k }, mano: { x: xH - 24, y: 1982 }, manoB: { x: xH - 34, y: 1990 }, pieA: { x: BL.xF(2262) - 40, y: 2248 }, pieB: { x: BL.xF(2300) - 40, y: 2286 }, torso: 8, cabeza: -24, cara: "esfuerzo" };
    return <><Bloque c={h} roca cam={{ cx: BL.xF(2230) - 100, cy: 2105 - 16 * k, z: 2.55 }} detras={<>{[1985, 2262, 2300].map((y) => <PresaLado key={y} t="pie" y={y} roca />)}</>}>
      {[2248, 2286].map((y, i) => <path key={y} d={`M${BL.xF(y) - 54} ${y + 22} v${20 + 34 * k} m-13 -15 l13 17 l13 -17`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k * (i ? 1 : 0.9)} />)}
    </Bloque>{m}</>;
  }
  const t = Math.max(sv(tramo(f, fS + 2, fN)) * (1 - sv(tramo(f, fP - 2, fP + 8))), sv(tramo(f, fH - 1, fH + 9))), ap = f < fP ? tramo(f, fK, fK + 12) : t;
  return <><Mano3D tipo="regleta" de="agarra" a="pulgar" t={t} cam={acerca(CAM_PULGAR, 0.12 + 0.05 * tramo(f, fS, d))} />{m}<Roce carga v={0.3 + 0.62 * ap * t + 0.02 * Math.sin(f / 2) * ap} k={tramo(f, fK - 8, fK - 2)} /></>;
};
