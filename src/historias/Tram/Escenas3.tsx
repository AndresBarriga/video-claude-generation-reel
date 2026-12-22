// E119 · bloque 3 (solución): «si puedes, nunca» (bajar con ella puesta; la última se queda) · el orden si hay que soltarla en la pared · cierre = F0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { POSE, Chip, Sello, type P } from "../../piezas/kit";
import { Mundo, sistema, type Estado } from "./Mundo";
import { PlanoF0, AMBAR } from "./Escenas1";
import { VIA, PIEDRA, Rotulo, aPantalla, tramo, sv } from "./comun";

const VERDE = "#3FD07F";

/** La bajan con la exprés a la cuerda del asegurador puesta: desliza hasta la última exprés de la pared, cuelga de ella y pisa el escalón; la última se queda. */
export const PNunca: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fN = pal("nunca:") ?? 20, fQ = pal("queda.") ?? Math.round(d * 0.7), fS = pal("suelo.") ?? Math.round(d * 0.9);
  // baja con la exprés del arnés deslizando por la cuerda del asegurador hasta quedar pegada encima de la primera exprés; ahí pisa la roca sin desengancharse.
  const baja = sv(tramo(f, fN, fQ - 4)), pisa = sv(tramo(f, fQ - 4, fQ + 12));
  let e: Estado = { n: 1, s: 0.03 + 0.27 * (1 - baja), tram: true, manos: "colgado", cara: "normal", brillo: f < fN + 10 ? "cuerda" : undefined };
  if (pisa > 0) { const { T } = sistema(e), { p } = sistema(e), suelo = { x: 1060, y: PIEDRA - 140 }; e = { ...e, pie: { x: p.x + (suelo.x - p.x) * pisa, y: p.y + (suelo.y - p.y) * pisa }, pose: pisa > 0.7 ? POSE.pie : POSE.colgado }; }
  const { p } = sistema(e), c = { cx: p.x + 40, cy: p.y - 20, z: 1.15 }, q = aPantalla(VIA.mos(0), c.cx, c.cy, c.z);
  return (
    <AbsoluteFill>
      <Mundo e={e} {...c} />
      <Rotulo texto="SI PUEDES, NUNCA" x={540} y={470} k={tramo(f, fN - 3, fN + 6) * (f < fQ - 6 ? 1 : 0)} color={VERDE} tam={56} />
      <Rotulo texto="LA ÚLTIMA SE QUEDA" x={540} y={470} k={tramo(f, fQ - 6, fQ + 4) * (f < fS - 4 ? 1 : 0)} color="#8FD3FF" tam={48} flecha={{ x: q.x - 10, y: q.y - 30 }} />
      <Rotulo texto="SE RECOGE DESDE EL SUELO" x={540} y={470} k={tramo(f, fS - 4, fS + 6)} color={VERDE} tam={44} />
    </AbsoluteFill>
  );
};

/** Si hay que soltarla en la pared: 1 · otra exprés del anillo a la chapa · 2 · ahora la de la cuerda (pegada, casi no se mueve). */
export const POrden: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = pal("primero,") ?? Math.round(d * 0.35), fD = pal("después,") ?? Math.round(d * 0.65), fC = pal("cuerda.") ?? Math.round(d * 0.92);
  const llega = sv(tramo(f, 0, fP - 4)), dir = sv(tramo(f, fP - 2, fP + 12)), suelta = sv(tramo(f, fD + 4, fC + 2));
  const e: Estado = { n: 2, s: 0.35 - 0.32 * llega, tram: true, suelta, manos: llega > 0.9 ? "chapa" : "rema", rema: f / 20, cara: "normal", directa: dir > 0 ? 1 : undefined, directaK: dir, balanceo: suelta > 0 ? 3 * Math.sin(f / 5) * (1 - suelta) * suelta : 0 };
  const { p } = sistema(e), c = { cx: p.x + 120, cy: p.y + 140, z: 1.5 }, q = aPantalla(VIA.mos(1), c.cx, c.cy, c.z);
  return (
    <AbsoluteFill>
      <Mundo e={e} {...c} />
      <Rotulo texto="¿Y SI TIENES QUE SOLTARLA?" x={540} y={470} k={tramo(f, 0, 8) * (f < fP - 4 ? 1 : 0)} tam={44} />
      <Rotulo texto="1 · OTRA EXPRÉS A LA CHAPA" x={540} y={470} k={tramo(f, fP - 4, fP + 4) * (f < fD - 2 ? 1 : 0)} color="#C9A8FF" tam={48} flecha={{ x: q.x - 20, y: q.y }} />
      <Rotulo texto="2 · AHORA LA DE LA CUERDA" x={540} y={470} k={tramo(f, fD - 2, fD + 6)} color={AMBAR} tam={48} />
      <Sello x={q.x + 160} y={q.y + 60} ok k={tramo(f, fC, fC + 10)} s={0.7} />
    </AbsoluteFill>
  );
};

/** Cierre: el plano del F0; el envío; al final vuelven la lupa y los rótulos del F0 (bucle). */
export const PCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("asegura") ?? 10, fin = d - 1, fR = fin - 14;
  const bal = 2 * Math.sin((fin - f) / 9) * tramo(fin - f, 0, 30);
  return (
    <AbsoluteFill>
      <PlanoF0 f={f - fin} bal={bal} rotulos={tramo(f, fR, fR + 10)} suelo={tramo(f, fR, fR + 10)} />
      <Chip texto="Mándaselo a quien te asegura cuando limpias" top={1290} tam={40} k={tramo(f, fA - 6, fA + 2) * (1 - tramo(f, fR - 8, fR))} />
    </AbsoluteFill>
  );
};
