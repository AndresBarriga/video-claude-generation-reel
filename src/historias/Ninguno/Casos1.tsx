// E89 · casos 1-2. Virginia: pasa la cuerda por la reunión y no se la vuelve a atar (lupa: arnés sin cuerda) → cae.
// Pilot Mountain: ocho chapado al arnés ✓, pero la cuerda no pasa por la reunión (lupa: anillas vacías) → cae con la cuerda.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Lupa, Persona, Soga, Reunion, nudo } from "../../piezas/kit";
import { Encuadre, Caso, Falla, Vacio, MUNECOS, HIP, ANCLA, ABAJO, cae, pop, T, type P } from "./comun";

/** Mundo ampliado dentro de una lupa: centra (cx, cy) con zoom s. */
const Zoom: React.FC<{ cx: number; cy: number; s: number; children: React.ReactNode }> = ({ cx, cy, s, children }) => <g transform={`scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
/** Ocho (nudo) pequeño en el arnés. */
export const OchoMini: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><ellipse rx={11} ry={16} fill="#E2561A" stroke={T} strokeWidth={4} /><path d="M-8 -6 Q0 -14 8 -6 M-8 6 Q0 -2 8 6" stroke="#FFC79E" strokeWidth={3} fill="none" /></g>
);

export const NVirginia: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("arnés.") ?? Math.round(d * 0.5), fE = (pal("echarse") ?? Math.round(d * 0.75)) + 4;
  const hip = HIP.p, cabo = { x: hip.x + 40, y: hip.y + 150 }; // extremo de la cuerda colgando junto a ella, sin atar
  const pasa = Math.min(1, f / 30);
  const cuerda = [ABAJO, ANCLA, { x: ANCLA.x + (cabo.x - ANCLA.x) * pasa, y: ANCLA.y + (cabo.y - ANCLA.y) * pasa, sag: 30 }];
  if (f >= fE) {
    const k = f - fE, c = cae(k);
    if (k > 16) return (<><Vacio esc="gris" k={k - 16} cuerda={[ABAJO, ANCLA, { x: cabo.x - 20, y: cabo.y + 60 + 8 * Math.sin(k / 4), sag: 40 }]} /><Caso n={1} lugar="VIRGINIA" dato="15–18 m · murió" k={20} /></>);
    return (<><Encuadre esc="gris" quien={MUNECOS.virginia} p={c.p} ang={c.ang} cara="miedo" anclada={false} cuerda={cuerda} sh={k < 5 ? Math.sin(k * 2.4) * 8 : 0} /><Caso n={1} lugar="VIRGINIA" dato="15–18 m" k={20} /></>);
  }
  return (
    <>
      <Encuadre esc="gris" quien={MUNECOS.virginia} cuerda={cuerda} cara="normal" />
      <Caso n={1} lugar="VIRGINIA" dato="15–18 m" k={f + 4} />
      <Lupa x={330} y={1270} r={230} fondo="#E9EEF3" k={(f - fA + 10) / 6}>
        <Zoom cx={nudo(hip).x + 10} cy={nudo(hip).y + 30} s={2.4}>
          <Soga pts={[ANCLA, { ...cabo, sag: 30 }]} />
          <Persona p={hip} ang={HIP.ang} aspecto={MUNECOS.virginia} />
          <circle cx={nudo(hip).x} cy={nudo(hip).y} r={26} fill="none" stroke="#E5483B" strokeWidth={6} strokeDasharray="10 6" />
        </Zoom>
      </Lupa>
      <Falla t="SIN ATAR AL ARNÉS" top={1530} k={f - fA + 4} />
    </>
  );
};

export const NPilot: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = pal("nudo") ?? 10, fR = pal("reunión:") ?? Math.round(d * 0.55), fC = (pal("nada.") ?? Math.round(d * 0.85)) + 2;
  const hip = HIP.p, n = nudo(hip), cuerda = [ABAJO, { ...n, sag: 10 }]; // la cuerda va del arnés hacia abajo: no pasa por la reunión
  const ocho = <OchoMini x={n.x} y={n.y + 4} />;
  if (f >= fC) {
    const k = f - fC, c = cae(k), nc = nudo(c.p);
    if (k > 16) return (<><Vacio esc="arenisca" k={k - 16} /><Caso n={2} lugar="PILOT MOUNTAIN" dato="27 m · murió" k={20} /></>);
    return (<><Encuadre esc="arenisca" quien={MUNECOS.pilot} p={c.p} ang={c.ang} cara="miedo" anclada={false} cuerda={[ABAJO, { ...nc, sag: 40 }]} extra={<OchoMini x={nc.x} y={nc.y + 4} />} /><Caso n={2} lugar="PILOT MOUNTAIN" dato="27 m" k={20} /></>);
  }
  const lupaAnillas = f >= fR - 6;
  return (
    <>
      <Encuadre esc="arenisca" quien={MUNECOS.pilot} cuerda={cuerda} extra={ocho} />
      <Caso n={2} lugar="PILOT MOUNTAIN" dato="27 m" k={f + 4} />
      {!lupaAnillas && <Falla t="NUDO CHAPADO AL ARNÉS" top={1530} k={f - fN + 2} ok />}
      <Lupa x={760} y={1180} r={230} fondo="#F2E7D8" k={(f - fR + 8) / 6}>
        <Zoom cx={ANCLA.x} cy={ANCLA.y - 40} s={2.6}>
          <Reunion x={ANCLA.x} y={ANCLA.y} />
          <circle cx={ANCLA.x} cy={ANCLA.y} r={34} fill="none" stroke="#E5483B" strokeWidth={6} strokeDasharray="10 6" />
        </Zoom>
      </Lupa>
      {lupaAnillas && <Falla t="NO PASA POR LA REUNIÓN" top={1530} k={f - fR + 2} />}
      {void pop}
    </>
  );
};
