// E89 · casos 1-2 con CORTES (un plano nuevo cada ~1–2 s, en la palabra) y sitio propio en cada caso.
// Virginia (roca de día): general → manos pasando la cuerda por la reunión → plano medio → arnés SIN ATAR → suelta la cinta y se
// echa atrás → cae → reunión vacía. Pilot Mountain (atardecer): general → arnés: ocho chapado ✓ → reunión: la cuerda no pasa ✗
// → plano medio: la cuerda baja directa del arnés → cae.
import React from "react";
import { useCurrentFrame } from "remotion";
import { nudo, conMano, mix } from "../../piezas/kit";
import { Encuadre, Caso, Falla, Vacio, MUNECOS, HIP, ANCLA, ABAJO, cae, toma, T, type P } from "./comun";

/** Ocho (nudo) pequeño en el arnés. */
export const OchoMini: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><ellipse rx={11} ry={16} fill="#E2561A" stroke={T} strokeWidth={4} /><path d="M-8 -6 Q0 -14 8 -6 M-8 6 Q0 -2 8 6" stroke="#FFC79E" strokeWidth={3} fill="none" /></g>
);
/** Círculo rojo que late (mundo). */
const Marca: React.FC<{ x: number; y: number; f: number; r?: number }> = ({ x, y, f, r = 30 }) => <circle cx={x} cy={y} r={r * (1 + 0.12 * Math.sin(f / 3))} fill="none" stroke="#E5483B" strokeWidth={6} strokeDasharray="10 6" />;

const N = nudo(HIP.p);
const GENERAL = { cx: ANCLA.x - 160, cy: ANCLA.y + 330, z: 1.0 }, MANOS = { cx: ANCLA.x - 50, cy: ANCLA.y + 60, z: 2.5 };
const ARNES = { cx: N.x - 10, cy: N.y + 10, z: 2.7 }, MEDIO = { cx: HIP.p.x + 40, cy: HIP.p.y - 30, z: 1.6 };

export const NVirginia: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fP = pal("pasó") ?? 20, fB = pal("bajaran.") ?? 60, fV = pal("volvió") ?? 100, fE = pal("echarse") ?? Math.round(d * 0.75), fN = (pal("nada") ?? Math.round(d * 0.85)) + 2;
  const cam = toma(f, [{ f0: 0, ...GENERAL }, { f0: fP - 2, ...MANOS }, { f0: fB, ...MEDIO }, { f0: fV - 2, ...ARNES }, { f0: fE, ...MEDIO }]);
  const pasando = f >= fP - 2 && f < fB, u = Math.min(1, Math.max(0, (f - fP) / 24));
  const p = pasando ? { x: HIP.p.x, y: HIP.p.y - 40 } : HIP.p;
  const ang = pasando ? conMano(HIP.ang, ANCLA.x - p.x - 4, ANCLA.y + 10 - p.y + 8 * Math.sin(f / 3)) : f >= fE ? mix(HIP.ang, { ...HIP.ang, torso: HIP.ang.torso - 14 }, Math.min(1, (f - fE) / 10)) : HIP.ang;
  const cabo = { x: HIP.p.x + 40, y: HIP.p.y + 150 }; // extremo libre: pasa por la reunión pero no está atado al arnés
  const cuerda = pasando ? [ABAJO, { x: ANCLA.x - 20 + 20 * u, y: ANCLA.y + 30 - 30 * u }, { x: ANCLA.x + 6 * u, y: ANCLA.y - 4 + 40 * u, sag: 20 }] : [ABAJO, ANCLA, { ...cabo, sag: 30 }];
  if (f >= fN) {
    const k = f - fN, c = cae(k);
    if (k > 14) return (<><Vacio esc="gris" k={k - 14} cuerda={[ABAJO, ANCLA, { x: cabo.x - 20, y: cabo.y + 60 + 8 * Math.sin(k / 4), sag: 40 }]} /><Caso n={1} lugar="VIRGINIA" dato="15–18 m · murió" k={20} /></>);
    return (<><Encuadre esc="gris" quien={MUNECOS.virginia} p={c.p} ang={c.ang} cara="miedo" anclada={false} cuerda={cuerda} {...MEDIO} sh={k < 5 ? Math.sin(k * 2.4) * 8 : 0} /><Caso n={1} lugar="VIRGINIA" dato="15–18 m" k={20} /></>);
  }
  return (
    <>
      <Encuadre esc="gris" quien={MUNECOS.virginia} p={p} ang={ang} cuerda={cuerda} anclada={f < fE + 6} cara={f >= fE ? "normal" : "alivio"} {...cam}
        extra={f >= fV - 2 && f < fE ? <Marca x={N.x} y={N.y + 2} f={f} /> : undefined} />
      <Caso n={1} lugar="VIRGINIA" dato="15–18 m" k={f + 12} />
      {pasando && <Falla t="PASA LA CUERDA" top={1330} k={12} ok />}
      {f >= fV - 2 && <Falla t="SIN ATAR AL ARNÉS" top={1330} k={f - fV + 8} />}
    </>
  );
};

export const NPilot: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = pal("nudo") ?? 10, fR = pal("pasó") ?? Math.round(d * 0.4), fA = pal("arriba,") ?? Math.round(d * 0.65), fC = (pal("nada.") ?? Math.round(d * 0.85)) + 2;
  const cam = toma(f, [{ f0: 0, ...GENERAL }, { f0: fN - 2, ...ARNES }, { f0: fR - 2, ...MANOS, cy: ANCLA.y + 20 }, { f0: fA - 2, ...MEDIO, cy: HIP.p.y + 120, z: 1.25 }]);
  const n = N, cuerda = [ABAJO, { ...n, sag: 10 }]; // la cuerda va del arnés hacia abajo: no pasa por la reunión
  const ocho = (s = 1) => <OchoMini x={n.x} y={n.y + 4} s={s} />;
  if (f >= fC) {
    const k = f - fC, c = cae(k), nc = nudo(c.p);
    if (k > 14) return (<><Vacio esc="arenisca" k={k - 14} /><Caso n={2} lugar="PILOT MOUNTAIN" dato="27 m · murió" k={20} /></>);
    return (<><Encuadre esc="arenisca" quien={MUNECOS.pilot} p={c.p} ang={c.ang} cara="miedo" anclada={false} cuerda={[ABAJO, { ...nc, sag: 40 }]} extra={<OchoMini x={nc.x} y={nc.y + 4} />} {...MEDIO} /><Caso n={2} lugar="PILOT MOUNTAIN" dato="27 m" k={20} /></>);
  }
  const enAnillas = f >= fR - 2 && f < fA - 2, abajo = f >= fA - 2;
  return (
    <>
      <Encuadre esc="arenisca" quien={MUNECOS.pilot} cuerda={cuerda} cara="alivio" {...cam}
        extra={<>{f >= fN ? ocho(f < fN + 6 ? 1 + 0.4 * Math.sin(((f - fN) / 6) * Math.PI) : 1) : null}{enAnillas && <Marca x={ANCLA.x} y={ANCLA.y} f={f} r={34} />}
          {abajo && <path d={`M${n.x - 30} ${n.y + 60} l0 220 m-24 -40 l24 40 l24 -40`} stroke="#E5483B" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</>} />
      <Caso n={2} lugar="PILOT MOUNTAIN" dato="27 m" k={f + 12} />
      {f >= fN - 2 && f < fR - 2 && <Falla t="NUDO CHAPADO AL ARNÉS" top={1330} k={f - fN + 8} ok />}
      {enAnillas && <Falla t="LA CUERDA NO PASA POR AQUÍ" top={1330} k={f - fR + 8} />}
      {abajo && <Falla t="ARRIBA NO SUJETA NADA" top={1330} k={f - fA + 8} />}
    </>
  );
};
