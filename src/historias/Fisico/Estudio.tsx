// E108 · el estudio PURE: el informe con «17 PAÍSES», luego una multitud que llena la pantalla con «140.000 PERSONAS»
// y, al decir «poca fuerza», el dinamómetro con la aguja baja en rojo.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Chip, cl, sale, pop, F, COL, type P } from "./comun";

/** Dinamómetro de mano (esfera con aguja). v 0–1 = fuerza. */
export const Dinamo: React.FC<{ x: number; y: number; r?: number; v: number; k: number }> = ({ x, y, r = 170, v, k }) => {
  if (k <= 0) return null;
  const a = Math.PI * (1.15 - 1.3 * v), s = pop(k);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-34} y={r - 20} width={68} height={r * 0.9} rx={18} fill={COL.acero} />
      <circle r={r} fill="#fff" stroke={COL.rojo} strokeWidth={r * 0.14} />
      {Array.from({ length: 11 }, (_, i) => { const t = Math.PI * (1.15 - 0.13 * i); return <line key={i} x1={Math.cos(t) * r * 0.7} y1={-Math.sin(t) * r * 0.7} x2={Math.cos(t) * r * 0.82} y2={-Math.sin(t) * r * 0.82} stroke={i < 4 ? COL.rojo : i < 7 ? "#E0A21B" : COL.verde} strokeWidth={10} strokeLinecap="round" />; })}
      <line x1={0} y1={0} x2={Math.cos(a) * r * 0.62} y2={-Math.sin(a) * r * 0.62} stroke={COL.tinta} strokeWidth={14} strokeLinecap="round" />
      <circle r={20} fill={COL.tinta} />
      <text y={r * 0.5} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={r * 0.26} fill={COL.tinta}>kg</text>
    </g>
  );
};

const Persona: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => <g fill={c}><circle cx={x} cy={y - 26} r={13} /><rect x={x - 16} y={y - 10} width={32} height={34} rx={12} /></g>;

export const Estudio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = pal("países") ?? 40, fN = pal("140.000") ?? 20, fN2 = Math.min(fN, fP) , fM = Math.max(fP + 25, fN + 10), fPoca = pal("poca") ?? d - 50;
  const multitud = f >= fM;
  const cols = 14, filas = 18, gente = interpolate(f, [fM, fM + 30], [0, cols * filas], cl);
  return (
    <>
      <Svg>
        <rect width={1080} height={1920} fill="#EEF1F5" />
        {!multitud && <g transform={`translate(540 1000) scale(${pop(f + 1)}) rotate(${-4 + 4 * sale(f / 20)})`}>
          <rect x={-200} y={-260} width={400} height={500} rx={30} fill="#fff" stroke={COL.tinta} strokeWidth={6} />
          <rect x={-150} y={-210} width={300} height={34} rx={10} fill={COL.chip} />
          {[0, 1, 2].map((i) => <rect key={i} x={-150} y={-150 + i * 40} width={[260, 220, 280][i]} height={16} rx={8} fill="#C9D1DC" />)}
          {[0.55, 0.8, 0.4, 1].map((h, i) => <rect key={"b" + i} x={-140 + i * 72} y={190 - 170 * h * sale((f - 8 - i * 3) / 10)} width={52} height={170 * h * sale((f - 8 - i * 3) / 10)} rx={6} fill={i === 3 ? COL.verde : "#9AA6B6"} />)}
        </g>}
        {multitud && <g>{Array.from({ length: Math.round(gente) }, (_, i) => { const r = Math.floor(i / cols), c = i % cols; return <Persona key={i} x={60 + c * 74 + (r % 2) * 30} y={420 + r * 80} c={f >= fPoca && (i * 7) % 9 === 0 ? COL.rojo : "#9AA6B6"} />; })}</g>}
        {f >= fPoca && <g><rect x={240} y={980} width={600} height={560} rx={40} fill="#fff" opacity={0.92} /><Dinamo x={540} y={1210} v={0.18} k={f - fPoca + 1} /></g>}
      </Svg>
      {!multitud && f >= fP - 2 && <div style={{ position: "absolute", left: 0, right: 0, top: 1300, display: "flex", justifyContent: "center", transform: `scale(${pop(f - fP + 3)})` }}><div style={{ fontFamily: F, fontWeight: 800, fontSize: 70, color: "#fff", background: COL.chip, borderRadius: 40, padding: "6px 40px 12px" }}>17 PAÍSES</div></div>}
      {multitud && f < fPoca && <div style={{ position: "absolute", left: 0, right: 0, top: 760, textAlign: "center", transform: `scale(${pop(f - fM + 1)})` }}>
        <div style={{ fontFamily: F, fontWeight: 800, fontSize: 190, lineHeight: 1, color: COL.chip, WebkitTextStroke: "6px #14213A" }}>{Math.round(interpolate(f, [fM, fM + 24], [90000, 140000], cl)).toLocaleString("es-ES")}</div>
        <div style={{ display: "inline-block", marginTop: 10, fontFamily: F, fontWeight: 800, fontSize: 64, color: "#fff", background: COL.chip, borderRadius: 40, padding: "4px 36px 10px" }}>PERSONAS</div>
      </div>}
      {f >= fPoca && <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center", transform: `scale(${pop(f - fPoca - 4)})` }}><div style={{ fontFamily: F, fontWeight: 800, fontSize: 66, color: "#fff", background: COL.rojo, borderRadius: 40, padding: "4px 36px 10px" }}>POCA FUERZA</div></div>}
      <Chip texto="ESTUDIO" k={f < fN2 ? 0 : 0} />
    </>
  );
};
