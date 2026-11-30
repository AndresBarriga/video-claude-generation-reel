// E85 · escena 3. Tres causas que se VEN (no cuentas): vía más alta que media cuerda · cuerda prestada «¿cuánto mide?» ·
// cuerda recortada (tijera: 70 → 66 → 62 → 58). Lámina clara; cada causa entra en su palabra.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, COL, F, pop, ROJO, NAR, T, type P } from "./comun";

const ci = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** Cuerda plegada en mariposa (pantalla): lazos en U que cuelgan de una atadura con vueltas, y dos cabos arriba.
 *  `mueve` = balanceo (grados). `tag` = etiqueta colgando. */
export const Madeja: React.FC<{ x: number; y: number; s?: number; tag?: string; tagCol?: string; tachado?: boolean; mueve?: number }> = ({ x, y, s = 1, tag, tagCol = COL.crema, tachado, mueve = 0 }) => {
  const lazos = Array.from({ length: 9 }, (_, i) => { const w = 230 - i * 9, h = 260 + (i % 3) * 18 - i * 6, dx = (i - 4) * 7;
    return `M${-38 + dx} -70 C${-w - 30 + dx} ${h * 0.25} ${-w + 20 + dx} ${h} ${dx} ${h} C${w - 20 + dx} ${h} ${w + 30 + dx} ${h * 0.25} ${38 + dx} -70`; });
  const cabos = ["M-20 -110 C-50 -160 -110 -150 -140 -175", "M20 -110 C60 -165 120 -160 150 -190"];
  const cu = (d: string, k: string | number, c = NAR) => <g key={k}><path d={d} stroke={T} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={d} stroke={c} strokeWidth={15} fill="none" strokeLinecap="round" /><path d={d} stroke="#FFC79E" strokeWidth={3} fill="none" strokeDasharray="10 16" /></g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${mueve})`}>
      <ellipse cx={0} cy={310} rx={190} ry={26} fill="#000" opacity={0.1} />
      {lazos.map((d, i) => cu(d, i, i % 2 ? NAR : "#E85A14"))}
      {cabos.map((d, i) => cu(d, "c" + i))}
      <rect x={-62} y={-130} width={124} height={92} rx={26} fill="#E85A14" stroke={T} strokeWidth={8} />
      {[-104, -82, -60].map((yy) => <path key={yy} d={`M-58 ${yy} Q0 ${yy + 14} 58 ${yy}`} stroke={T} strokeWidth={5} fill="none" opacity={0.6} />)}
      {tag && <g transform="translate(70 -40) rotate(10)">
        <path d="M-10 -20 L30 0" stroke={T} strokeWidth={6} />
        <rect x={20} y={-10} width={230} height={110} rx={20} fill={tagCol} stroke={T} strokeWidth={8} />
        <text x={135} y={68} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={66} fill={T}>{tag}</text>
        {tachado && <path d="M34 30 L236 64" stroke={ROJO} strokeWidth={14} strokeLinecap="round" />}
      </g>}
    </g>
  );
};
const Tijera: React.FC<{ x: number; y: number; abre: number }> = ({ x, y, abre }) => (
  <g transform={`translate(${x} ${y})`}>
    {[1, -1].map((s) => <g key={s} transform={`rotate(${s * (8 + 22 * abre)})`}><path d="M0 0 L-190 8" stroke={T} strokeWidth={26} strokeLinecap="round" /><path d="M0 0 L-190 8" stroke="#C9D1D8" strokeWidth={14} strokeLinecap="round" /><circle cx={70} cy={s * 28} r={36} fill="none" stroke={T} strokeWidth={22} /><circle cx={70} cy={s * 28} r={36} fill="none" stroke={ROJO} strokeWidth={12} /></g>)}
    <circle r={10} fill={T} />
  </g>
);
const Titulo: React.FC<{ t: string; k: number }> = ({ t, k }) => <text x={540} y={560} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill={T} transform={`translate(540 540) scale(${pop(k)}) translate(-540 -540)`}>{t}</text>;

export const DCausas: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = (pal("alta") ?? 6) - 6, fB = (pal("prestada") ?? Math.round(d * 0.35)) - 8, fC = (pal("recortando.") ?? Math.round(d * 0.7)) - 14;
  const fase = f < fB ? 0 : f < fC ? 1 : 2, k = f - [fA, fB, fC][fase];
  const sl = interpolate(k, [0, 8], [300, 0], ci);
  // A: barras «para bajar 2 × 32 = 64» vs «tu cuerda 60»
  const necesita = interpolate(k, [4, 22], [0, 64], ci), tiene = interpolate(k, [10, 26], [0, 60], ci), px = 11;
  const cortes = Math.min(3, Math.max(0, Math.floor((k - 6) / 9))), abre = fase === 2 ? Math.abs(Math.sin(k / 2.2)) : 0;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 45%, #FFFFFF 0%, #DCE7F2 80%)" }} />
      <Svg><g transform={`translate(${sl} 0)`} opacity={Math.min(1, k / 4 + 0.2)}>
        {fase === 0 && <g>
          <Titulo t="VÍA MÁS ALTA" k={k} />
          <rect x={90} y={640} width={150} height={760} rx={20} fill="#B9AFA2" stroke={T} strokeWidth={8} />
          <path d="M165 1400 L165 660" stroke={T} strokeWidth={6} strokeDasharray="20 16" />
          <text x={165} y={1460} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={54} fill={T}>32 m</text>
          {[["PARA BAJARTE", necesita, "#3D7BE0", 760], ["TU CUERDA", tiene, NAR, 1030]].map(([t, v, c, y]) => <g key={t as string}>
            <text x={300} y={(y as number) - 20} fontFamily={F} fontWeight={900} fontSize={46} fill={T}>{t as string} · {Math.round(v as number)} m</text>
            <rect x={300} y={y as number} width={64 * px} height={90} rx={24} fill="#fff" stroke={T} strokeWidth={7} />
            <rect x={304} y={(y as number) + 4} width={Math.max(0, (v as number) * px - 8)} height={82} rx={20} fill={c as string} />
          </g>)}
          {tiene >= 60 && <g transform={`translate(${300 + 60 * px} 1075) scale(${pop(k - 27)})`}><rect x={-6} y={-60} width={4 * px + 12} height={120} fill={ROJO} opacity={0.25} /><text x={2 * px} y={130} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill={ROJO}>−4 m</text></g>}
        </g>}
        {fase === 1 && <g>
          <Titulo t="CUERDA PRESTADA" k={k} />
          <Madeja x={520} y={900} s={1.15} mueve={4 * Math.sin(k / 6)} tag="¿? m" />
          {[0, 1, 2].map((i) => { const t = ((k + i * 14) % 42) / 42; return <text key={i} x={360 + i * 170} y={720 - t * 160} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={90} fill={T} opacity={Math.sin(t * Math.PI)}>?</text>; })}
          <g transform={`translate(270 760) scale(${pop(k - 6)})`}><rect x={-170} y={-60} width={360} height={110} rx={50} fill="#fff" stroke={T} strokeWidth={7} /><text x={10} y={18} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={48} fill={T}>¿Cuánto mide?</text></g>
          <g transform={`translate(820 1430) scale(${pop(k - 22)})`}><rect x={-140} y={-56} width={280} height={104} rx={50} fill={COL.amarillo} stroke={T} strokeWidth={7} /><text x={0} y={16} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={48} fill={T}>Ni idea.</text></g>
        </g>}
        {fase === 2 && <g>
          <Titulo t="CUERDA RECORTADA" k={k} />
          <Madeja x={470} y={900} s={1.15} mueve={2 * Math.sin(k / 7)} tag="70 m" />
          {cortes > 0 && <g transform={`translate(540 1440) scale(${pop(k - 15)})`}><rect x={-230} y={-66} width={460} height={110} rx={30} fill={ROJO} stroke={T} strokeWidth={7} /><text x={0} y={16} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill="#fff">MIDE {70 - cortes * 4} m</text></g>}
          <Tijera x={860} y={860} abre={abre} />
          {Array.from({ length: cortes }).map((_, i) => <path key={i} d={`M${760 + i * 40} ${1000 + ((k - 6 - i * 9) * 12) % 500} l40 70`} stroke={NAR} strokeWidth={22} strokeLinecap="round" />)}
        </g>}
      </g></Svg>
    </>
  );
};
