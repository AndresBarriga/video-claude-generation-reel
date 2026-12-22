// E124 · el estudio hecho gráfico (regla 6 del radar): nube de puntos que sube (fuerza colgado de una regleta → grado de bloque),
// con la fuente en pantalla. Es asociación y solo hombres: lo dice el rótulo.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, cl, sale, pop, F, COL, type P } from "./comun";

const PUNTOS = Array.from({ length: 34 }, (_, i) => { const x = (i * 37) % 100 / 100, ruido = (((i * 53) % 17) - 8) / 60; return { x, y: Math.max(0.03, Math.min(0.97, 0.08 + 0.85 * x + ruido)) }; });
export const Dato: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fE = pal("estudio,") ?? 20, fF = pal("fuerza") ?? fE + 20, fG = pal("grado.") ?? d - 20;
  const X0 = 170, Y0 = 1420, W = 760, H = 640;
  const n = Math.round(interpolate(f, [fE, fF + 10], [0, PUNTOS.length], cl)), linea = sale((f - fG + 8) / 12);
  return (
    <>
      <Svg>
        <rect width={1080} height={1920} fill="#EEF1F5" />
        <g opacity={sale(f / 8)}>
          <rect x={X0 - 40} y={Y0 - H - 60} width={W + 80} height={H + 120} rx={30} fill="#fff" />
          <line x1={X0} y1={Y0} x2={X0 + W} y2={Y0} stroke={COL.tinta} strokeWidth={6} />
          <line x1={X0} y1={Y0} x2={X0} y2={Y0 - H} stroke={COL.tinta} strokeWidth={6} />
          {PUNTOS.slice(0, n).map((q, i) => <circle key={i} cx={X0 + q.x * W} cy={Y0 - q.y * H} r={16 * pop(f - fE - i * 0.6)} fill={COL.chip} opacity={0.85} />)}
          <line x1={X0} y1={Y0 - 0.08 * H} x2={X0 + linea * W} y2={Y0 - (0.08 + 0.85 * linea) * H} stroke={COL.verde} strokeWidth={12} strokeLinecap="round" />
          <text x={X0 + W / 2} y={Y0 + 70} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill={COL.tinta}>FUERZA COLGADO DE UNA REGLETA →</text>
          <text x={X0 - 70} y={Y0 - H / 2} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill={COL.tinta} transform={`rotate(-90 ${X0 - 70} ${Y0 - H / 2})`}>GRADO DE BLOQUE →</text>
        </g>
      </Svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", transform: `scale(${pop(f - fE + 2)})` }}>
        <span style={{ fontFamily: F, fontWeight: 800, fontSize: 60, color: "#fff", background: COL.chip, borderRadius: 40, padding: "6px 36px 12px" }}>ESTUDIO</span>
      </div>
      {f > fG - 6 && <div style={{ position: "absolute", left: 0, right: 0, top: 1560, textAlign: "center", transform: `scale(${pop(f - fG + 6)})` }}>
        <span style={{ fontFamily: F, fontWeight: 800, fontSize: 56, color: "#fff", background: COL.verde, borderRadius: 40, padding: "6px 36px 12px" }}>MÁS FUERZA, MÁS GRADO</span>
      </div>}
      <div style={{ position: "absolute", left: 60, right: 60, top: 1660, textAlign: "center", fontFamily: F, fontWeight: 700, fontSize: 28, color: COL.acero, opacity: sale((f - fE) / 10) }}>Escaladores hombres · regleta de 22 mm · asociación, no causa · PMC12479556</div>
    </>
  );
};
