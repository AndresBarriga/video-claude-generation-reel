// E77B · razón 1, en secuencia (no en pantalla partida): rocódromo con la vía de color (te lanzas) → roca con «?» y la barra de FUERZA que se vacía.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { cl, c01, pop, K, T, F, Rot, type P } from "./comun";
import { EnGym, EnRoca } from "./Inicio";

export const Uno: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fC = pal("color") ?? 40, fL = pal("lanzas.") ?? 70, fR = pal("roca") ?? 90, fB = pal("buena…") ?? 150, fD = pal("dudas,") ?? 170, fK = pal("cansas.") ?? 200;
  const roca = f >= fR - 2, fuerza = interpolate(f, [fD - 4, fK + 8], [1, 0.1], cl), vel = f < fL ? f / 60 : fL / 60 + (f - fL) / 26;
  if (!roca) return (
    <>
      <EnGym t={vel} luz={c01((f - fC + 4) / 10)} z={interpolate(f, [0, fR], [1.55, 1.75], cl)} />
      <Rot t="ROCÓDROMO" x={540} y={520} k={f + 8} fondo={K.papel} tam={46} />
      {f < fL ? <Rot t="VES EL COLOR" x={540} y={1500} k={f - fC} fondo={K.malva} color="#fff" /> : <Rot t="✓ TE LANZAS" x={540} y={1500} k={f - fL} fondo={K.ok} color="#fff" />}
    </>
  );
  const g = f - fR;
  return (
    <>
      <EnRoca z={interpolate(g, [0, 120], [1.25, 1.5], cl)} dx={40} dy={-260} cara={f >= fD ? "esfuerzo" : "miedo"} tiembla={f >= fD ? 5 : 2} />
      <Rot t="ROCA" x={540} y={520} k={g + 4} fondo={K.papel} tam={46} />
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        {[[330, 760], [520, 660], [720, 760]].map(([x, y], i) => { const k = pop(g - i * 6); return k > 0 && <g key={i} transform={`translate(${x} ${y}) scale(${k})`}><rect x={-48} y={-48} width={96} height={96} rx={18} fill={K.aviso} stroke={T} strokeWidth={7} /><text y={26} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill={T}>?</text></g>; })}
        {f >= fD - 6 && <g opacity={c01((f - fD + 6) / 8)}>
          <rect x={240} y={1560} width={600} height={70} rx={14} fill={K.papel} stroke={T} strokeWidth={7} />
          <rect x={252} y={1572} width={576 * fuerza} height={46} rx={8} fill={fuerza > 0.5 ? K.ok : fuerza > 0.3 ? K.aviso : K.mal} />
          <text x={540} y={1690} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill={T} stroke={K.papel} strokeWidth={10} paintOrder="stroke">FUERZA</text>
        </g>}
      </svg>
      {f < fB && <Rot t="¿POR DÓNDE?" x={540} y={1430} k={g - 6} fondo={K.papel} />}
      {f >= fB && f < fK && <Rot t="¿ES BUENA?" x={540} y={1430} k={f - fB} fondo={K.papel} />}
      {f >= fK && <Rot t="TE CANSAS" x={540} y={1430} k={f - fK} fondo={K.mal} color="#fff" tam={56} />}
    </>
  );
};
