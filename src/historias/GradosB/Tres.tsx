// E77B · razón 3 (segundo gancho «lo que casi nadie sabe»): el grado se opina · lo pone quien equipa · escuelas clásicas, más duro (6a de entonces = 6b de hoy).
// Croquis nuevo: libreta cuadriculada, línea azul en zigzag, sello «1979».
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { cl, c01, pop, K, F, T, Rot, type P } from "./comun";

const Libreta: React.FC<{ viejo: number; tacha: number; nuevo: number }> = ({ viejo, tacha, nuevo }) => (
  <svg viewBox="0 0 680 820" width={680} height={820} style={{ filter: `sepia(${viejo * 0.8})` }}>
    <rect x={10} y={10} width={660} height={800} rx={6} fill="#FBFCFF" stroke={T} strokeWidth={10} />
    {Array.from({ length: 19 }).map((_, i) => <path key={i} d={`M20 ${60 + i * 40} H660`} stroke="#C8D6EE" strokeWidth={3} />)}
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={46} cy={110 + i * 130} r={14} fill={K.fondo} stroke={T} strokeWidth={5} />)}
    <path d="M420 760 L360 620 L450 500 L380 360 L460 220 L410 120" stroke={K.azul} strokeWidth={10} fill="none" strokeLinejoin="round" />
    {[[360, 620], [450, 500], [380, 360], [460, 220]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill={K.papel} stroke={T} strokeWidth={6} />)}
    <text x={100} y={200} fontFamily={F} fontWeight={800} fontSize={130} fill={T}>6a</text>
    {tacha > 0 && <path d={`M92 150 L${92 + 190 * tacha} 160`} stroke={K.mal} strokeWidth={18} strokeLinecap="round" />}
    {nuevo > 0 && <text x={110} y={370} fontFamily={F} fontWeight={800} fontSize={150 * nuevo} fill={K.mal}>6b</text>}
    {viejo > 0.3 && <g opacity={viejo} transform="rotate(-14 200 640)"><rect x={90} y={590} width={220} height={96} rx={10} fill="none" stroke="#6C4C8F" strokeWidth={8} /><text x={200} y={656} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={54} fill="#6C4C8F">1979</text></g>}
  </svg>
);
export const Tres: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = pal("nadie") ?? 10, fO = pal("opina.") ?? 50, fE = pal("equipa") ?? 80, fC = pal("clásicas") ?? 150, fD = pal("duro:") ?? 190, fH = pal("hoy.") ?? 260;
  const libreta = f >= fE - 4, viejo = c01((f - fC) / 12), tacha = c01((f - fD) / 8), nuevo = pop(f - fH + 10);
  const z = interpolate(f, [fE, d], [1, 1.12], cl);
  return (
    <AbsoluteFill style={{ background: K.tinta }}>
      {!libreta && <>
        <Rot t="🤫 CASI NADIE LO SABE" x={540} y={520} k={f - fN + 6} fondo={K.aviso} tam={54} />
        <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
          {pop(f - fN) > 0 && <g transform={`translate(540 960) scale(${pop(f - fN)})`}>
            <circle r={170} fill={K.papel} stroke={T} strokeWidth={10} />
            <path d="M0 0 L0 -130" stroke={K.mal} strokeWidth={14} strokeLinecap="round" transform={`rotate(${Math.sin(f / 3) * 60})`} />
            <circle r={18} fill={T} />
            <path d="M-260 -260 L260 260" stroke={K.mal} strokeWidth={26} strokeLinecap="round" opacity={c01((f - fO + 6) / 6)} />
          </g>}
        </svg>
        <Rot t="EL GRADO NO SE MIDE" x={540} y={1260} k={f - fN - 6} fondo={K.papel} tam={56} />
        <Rot t="SE OPINA" x={540} y={1440} k={f - fO + 2} fondo={K.malva} color="#fff" tam={96} />
      </>}
      {libreta && <>
        <div style={{ position: "absolute", left: 200, top: 520, transformOrigin: "340px 410px", transform: `scale(${pop(f - fE + 4) * z}) rotate(${4 - viejo * 3}deg)` }}><Libreta viejo={viejo} tacha={tacha} nuevo={nuevo} /></div>
        <Rot t="✍️ LO PONE QUIEN EQUIPA" x={540} y={420} k={f - fE + 2} fondo={K.aviso} tam={48} />
        {f >= fC - 4 && <Rot t={f >= fD ? "ESCUELA CLÁSICA: MÁS DURO" : "ESCUELA CLÁSICA"} x={540} y={1460} k={f - fC + 4} fondo={f >= fD ? K.mal : K.papel} color={f >= fD ? "#fff" : T} tam={48} />}
      </>}
    </AbsoluteFill>
  );
};
