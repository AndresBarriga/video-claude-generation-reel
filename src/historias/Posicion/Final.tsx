// El golpe guardado (se cierra el gancho) · bucle y lámina limpia de las 3 reglas.
import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { sistemaCaida, Soga, aparato } from "../../piezas/kit";
import { VIA, MURO, CERCA, LEJOS, AG, Plano, Aseg, Ella, Etiqueta, clamp, golpe, type P } from "./comun";
import { P0 } from "./Gancho";

// 8 · «Y si te quedas atrás, el golpe también te lo llevas tú.» Caída en alto con quien asegura lejos: vuela a la pared.
export const PGolpe: React.FC<P> = () => {
  const f = useCurrentFrame(), k = f - 4, PH = VIA.cadera(VIA.mos(2).y - 100);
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

const Icono: React.FC<{ n: number }> = ({ n }) => (
  <svg viewBox="0 0 160 160" width={210} height={210}>
    <rect x={2} y={2} width={156} height={156} rx={28} fill="#F6F1E7" stroke="#050B14" strokeWidth={6} />
    <rect x={118} y={14} width={18} height={132} fill="#8C7A6A" />
    {n === 1 && <g><text x={60} y={98} textAnchor="middle" fontSize={64}>🙌</text></g>}
    {n === 2 && <g><circle cx={96} cy={110} r={16} fill="#3F7F86" stroke="#050B14" strokeWidth={4} /><path d="M80 130 l-26 0" stroke="#3FA76A" strokeWidth={8} strokeLinecap="round" /><text x={34} y={70} fontSize={34}>↔</text></g>}
    {n === 3 && <g><circle cx={100} cy={118} r={16} fill="#3F7F86" stroke="#050B14" strokeWidth={4} /><path d="M118 46 L100 100" stroke="#E87B2E" strokeWidth={6} /><rect x={110} y={36} width={16} height={22} rx={4} fill="#C9CED6" stroke="#050B14" strokeWidth={3} /><path d="M60 120 V60" stroke="#3FA76A" strokeWidth={8} strokeLinecap="round" /></g>}
  </svg>
);

// 9 · Bucle (quien asegura del F0 se recoloca) → lámina limpia: 3 reglas, fondo liso, sin subtítulos, quieta.
export const PLamina: React.FC<P> = () => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), B = 40;
  const x = LEJOS + (CERCA - LEJOS) * interpolate(f, [2, B - 14], [0, 1], { ...clamp, easing: (u: number) => u * u * (3 - 2 * u) });
  if (f < B) return (
    <AbsoluteFill>
      <Plano cx={420} cy={2150} z={0.95}>
        <Aseg x={x} paso={f < B - 14 ? f * 0.6 : 0} comba={0.12} />
        <Ella p={P0} ang={AG} cara="esfuerzo" />
      </Plano>
      {f >= B - 14 && <Etiqueta texto="AQUÍ ✓" top={340} tam={110} desde={B - 14} />}
    </AbsoluteFill>
  );
  const R = [["SIN CHAPA", "no se asegura: se portea"], ["PRIMERAS CHAPAS", "pegado y un paso al lado"], ["YA ALTO", "cerca de la pared, fuera de su línea de caída"]];
  return (
    <AbsoluteFill style={{ background: "#F2ECE0", opacity: Math.min(1, (f - B) / 4) }}>
      <div style={{ position: "absolute", top: 250, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 104, color: "#050B14" }}>DÓNDE TE PONES<br />AL ASEGURAR</div>
      {R.map(([a, b], i) => <div key={i} style={{ position: "absolute", left: 60, right: 40, top: 580 + i * 330, display: "flex", alignItems: "center", gap: 36, transform: `scale(${spring({ frame: f - B - i * 2, fps, config: { damping: 14 } })})` }}>
        <Icono n={i + 1} />
        <div style={{ fontFamily: "Bricolage Grotesque", color: "#050B14" }}><div style={{ fontWeight: 800, fontSize: 76 }}>{i + 1} · {a}</div><div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 56, color: "#3A4656" }}>{b}</div></div>
      </div>)}
      <div style={{ position: "absolute", top: 1640, width: 1080, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 44, color: "#5A6474" }}>Un consejo para volver entero, cada día → @ultimo.pegue</div>
    </AbsoluteFill>
  );
};
