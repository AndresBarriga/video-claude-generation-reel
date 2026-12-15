// El golpe guardado (se cierra el gancho) · bucle y lámina limpia de las 3 reglas.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sistemaCaida, Soga, aparato, Persona, Presas, Cintas, porChapas, POSE, REPARTO } from "../../piezas/kit";
import { VIA, MURO, CERCA, LEJOS, AG, Plano, Aseg, Ella, Etiqueta, clamp, golpe, conMano, nudo, type P } from "./comun";
import { P0, Escena } from "./Gancho";

// 8 · «Y si te quedas atrás, el golpe también te lo llevas tú.» Caída en alto con quien asegura lejos: vuela a la pared.
export const PGolpe: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), k = f - (pal("arrastra") ?? 30) + 12, PH = VIA.cadera(VIA.mos(2).y - 100);
  const c0 = sistemaCaida(VIA, k, PH, AG, { i: 2, xAseg: LEJOS, comba: 0.2, dina: 0.7 });
  const t = interpolate(c0.j, [0, 12], [0, 1], clamp), xb = LEJOS + (MURO - 120 - LEJOS) * t * t, dy = -150 * Math.sin(t * Math.PI * 0.8);
  // la cuerda sale del aparato DONDE ESTÁ quien asegura (se mueve): recalcular con su x y su altura
  const c1 = sistemaCaida(VIA, k, PH, AG, { i: 2, xAseg: xb, comba: 0.2, dina: 0.7 });
  const c = { ...c1, pts: [aparato(VIA, xb, dy), ...c1.pts.slice(1)] };
  const choque = c.j >= 12 ? c.j - 12 : -1;
  return (
    <AbsoluteFill>
      <Plano cx={400} cy={2150} z={0.9} sh={golpe(c.j, 12, 22)}>
        <Aseg x={xb} dy={dy} cara={c.j >= 0 ? "miedo" : "normal"} vuelo={t} cuerda={false} />
        <Soga pts={c.pts} />
        <Ella p={c.p} ang={c.ang} rot={c.rot} cara={c.cara} />
        {choque >= 0 && <g opacity={Math.max(0, 1 - choque / 12)}><path d={Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, r = i % 2 ? 40 : 100; return `${i ? "L" : "M"}${MURO - 40 + Math.cos(a) * r} ${VIA.pie - 140 + dy + Math.sin(a) * r}`; }).join(" ") + " Z"} fill="#FFE16A" stroke="#050B14" strokeWidth={6} /></g>}
      </Plano>
      {c0.j >= 2 && choque < 0 && <Etiqueta texto="LA CUERDA TE ARRASTRA" top={340} tam={76} desde={4 + 2} />}
      {choque >= 0 && <Etiqueta texto="EL GOLPE, PARA TI" top={340} tam={84} desde={12 + 4} />}
    </AbsoluteFill>
  );
};

/** Minidibujos de la lámina: la escena real en pequeño (mismos personajes y vía). */
const Mini: React.FC<{ n: number }> = ({ n }) => {
  const vb = n === 3 ? [380, 1960, 680, 680] : n === 2 ? [180, 1830, 820, 820] : [330, 2120, 500, 500];
  const pp = VIA.cadera(VIA.suelo - 1.65 * 170), bb = { x: pp.x - 60, y: VIA.pie };
  const angB = conMano({ ...POSE.pie, torso: -6, cabeza: -34, brazoB: [160, 170] }, pp.x - 14 - bb.x, pp.y - 30 - bb.y);
  const PA = VIA.cadera(VIA.mos(3).y - 100);
  return (
    <svg viewBox={vb.join(" ")} width={230} height={230} style={{ borderRadius: 28, border: "6px solid #050B14", background: "#DDE3EA", flex: "none" }}>
      <rect x={MURO} y={0} width={2000} height={3000} fill="#B9C2CE" />
      <rect x={0} y={VIA.suelo} width={3000} height={400} fill="#6F7C8C" />
      <Presas via={VIA} /><Cintas via={VIA} />
      {n === 1 && <g><Soga pts={[{ x: bb.x + 22, y: bb.y + 6 }, { x: bb.x - 18, y: VIA.suelo - 8 }, { x: (bb.x + pp.x) / 2 + 30, y: VIA.suelo - 8 }, nudo(pp)]} /><Persona p={bb} ang={angB} aspecto={REPARTO.el} /><Persona p={pp} ang={AG} aspecto={REPARTO.ella} cara="esfuerzo" /></g>}
      {n === 2 && <g><Aseg x={CERCA} comba={0.1} cuerda={false} /><Soga pts={porChapas(VIA, aparato(VIA, CERCA), 1, P0, { comba: 10 })} /><Persona p={P0} ang={AG} aspecto={REPARTO.ella} cara="esfuerzo" /></g>}
      {n === 3 && <g><Aseg x={MURO - 160} comba={0.1} cuerda={false} /><Soga pts={porChapas(VIA, aparato(VIA, MURO - 160), 4, PA, { comba: 10 })} /><Persona p={PA} ang={AG} aspecto={REPARTO.ella} cara="esfuerzo" /></g>}
    </svg>
  );
};

// 9 · Bucle (quien asegura del F0 se recoloca) → lámina limpia: 3 reglas, fondo liso, sin subtítulos, quieta.
export const PLamina: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), B = 54;
  // últimos 14 fotogramas: vuelve al F0 (da el paso atrás «para verlo mejor») → la repetición enlaza sola
  if (f >= d - 14) {
    const u = interpolate(f, [d - 14, d - 2], [0, 1], { ...clamp, easing: (v: number) => v * v * (3 - 2 * v) });
    return <AbsoluteFill><Escena k={-2} x={CERCA + (LEJOS - CERCA) * u} brillo={0.7} z={0.95} /><Etiqueta texto="¿PARA VERLO MEJOR?" top={340} tam={76} desde={d - 8} /></AbsoluteFill>;
  }
  const x = LEJOS + (CERCA - LEJOS) * interpolate(f, [2, 24], [0, 1], { ...clamp, easing: (u: number) => u * u * (3 - 2 * u) });
  if (f < B) return (
    <AbsoluteFill>
      <Plano cx={420} cy={2150} z={0.95}>
        <Aseg x={x} paso={f < 24 ? f * 0.6 : 0} comba={0.12} />
        <Ella p={P0} ang={AG} cara="esfuerzo" />
      </Plano>
      {f >= 24 && <Etiqueta texto="AQUÍ ✓" top={340} tam={110} desde={24} />}
    </AbsoluteFill>
  );
  const R = [["SIN CHAPA", "no se asegura: manos a su cadera"], ["PRIMERAS CHAPAS", "pegado y un paso al lado"], ["YA ALTO", "también cerca (2–3 pasos), fuera de su línea de caída"]];
  return (
    <AbsoluteFill style={{ background: "#F2ECE0", opacity: Math.min(1, (f - B) / 4) }}>
      <div style={{ position: "absolute", top: 250, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 100, lineHeight: 1.05, color: "#050B14" }}>DÓNDE TE PONES<br />AL ASEGURAR</div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 560, display: "flex", flexDirection: "column", gap: 44 }}>
        {R.map(([a, b], i) => <div key={i} style={{ display: "flex", alignItems: "center", gap: 36, opacity: interpolate(f, [B + i * 3, B + 6 + i * 3], [0, 1], clamp) }}>
          <Mini n={i + 1} />
          <div style={{ flex: 1, textAlign: "left" }}><div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 60, lineHeight: 1.05, color: "#050B14" }}>{i + 1} · {a}</div><div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 48, lineHeight: 1.15, color: "#3A4656", marginTop: 8 }}>{b}</div></div>
        </div>)}
      </div>
      <div style={{ position: "absolute", top: 1660, width: 1080, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 42, color: "#5A6474" }}>Un consejo para volver entero, cada día → @ultimo.pegue</div>
    </AbsoluteFill>
  );
};
