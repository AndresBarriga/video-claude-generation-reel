// E97 cierre: el check de 4 puntos (anillo · mosquetón cerrado · cuerda según el dibujo · tirón) y la pregunta final.
import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { Cerca } from "./Escenas";
import { Rotulo, Fondo, ANILLO, z, VERDE, AMA, ROJO, T, F, cl, type P } from "./comun";

const Pip: React.FC<{ x: number; y: number; n: number; k: number }> = ({ x, y, n, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${interpolate(k, [0, 5], [0.3, 1], { ...cl, easing: Easing.out(Easing.back(2)) })})`}>
    <circle r={50} fill={VERDE} stroke={T} strokeWidth={9} /><text y={22} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={64} fill="#fff">{n}</text>
  </g>
);
export const CCheck: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame();
  const f1 = pal("Uno:") ?? Math.round(d * 0.15), f2 = pal("Dos:") ?? Math.round(d * 0.35), f3 = pal("Tres:") ?? Math.round(d * 0.6), f4 = pal("cuatro:") ?? Math.round(d * 0.8);
  const tiron = interpolate(f, [f4 + 8, f4 + 16, f4 + 24], [0, 1, 0.85], cl);
  const A = z(ANILLO), cx = A.x + 16, cy = A.y + 140;
  const items = [["ANILLO", f1], ["CERRADO: APRIÉTALO", f2], ["CUERDA SEGÚN EL DIBUJO", f3], ["UN TIRÓN FUERTE", f4]] as const;
  return (
    <Fondo>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${-tiron * 40}px)` }}><Cerca /></div>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Pip x={A.x - 170} y={A.y - 40} n={1} k={f - f1 + 3} />
        <Pip x={cx + 150} y={cy - 70} n={2} k={f - f2 + 3} />
        <Pip x={cx - 170} y={cy + 160} n={3} k={f - f3 + 3} />
        <Pip x={cx + 200} y={cy + 300} n={4} k={f - f4 + 3} />
        {f >= f4 + 8 && <path d={`M${cx - 30} 600 L${cx - 30} 380 M${cx - 70} 430 L${cx - 30} 370 L${cx + 10} 430`} stroke={AMA} strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      </svg>
      {f < f1 - 4 && <Rotulo t="MIRAR NO BASTA" top={1700} k={f - 2} c={AMA} tam={84} />}
      {items.map(([t, fi], i) => f >= fi - 3 && <Rotulo key={t} t={`${i + 1} · ${t}`} top={1620 + i * 70} k={f - fi + 3} c="#fff" tam={52} />)}
    </Fondo>
  );
};
export const CCta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("Mándaselo") ?? Math.round(d * 0.6);
  const caja = (n: number, t: string, x: number, k: number) => (
    <div key={n} style={{ position: "absolute", left: x, top: 760, width: 300, height: 300, borderRadius: 40, background: "#3A414D", border: `8px solid ${T}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${interpolate(k, [0, 6], [0.5, 1], { ...cl, easing: Easing.out(Easing.back(2)) })})`, opacity: k > 0 ? 1 : 0 }}>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 130, color: AMA, WebkitTextStroke: `8px ${T}`, paintOrder: "stroke" }}>{n}</div>
      <div style={{ fontFamily: F, fontWeight: 800, fontSize: 34, color: "#fff", textAlign: "center" }}>{t}</div>
    </div>
  );
  return (
    <Fondo>
      <Rotulo t="¿CUÁL SE TE ESCAPARÍA?" top={600} k={f - 2} c="#fff" tam={70} />
      {caja(1, "PORTAMATERIAL", 60, f - 6)}{caja(2, "SIN CERRAR", 390, f - 10)}{caja(3, "AL REVÉS", 720, f - 14)}
      {f >= fM - 2 && <div style={{ position: "absolute", top: 1240, left: 140, width: 800, padding: "28px 0", borderRadius: 60, background: "#fff", border: `8px solid ${T}`, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 46, color: T, transform: `scale(${interpolate(f, [fM - 2, fM + 6], [0.6, 1], cl)})` }}>➤ Mándaselo a tu asegurador</div>}
      {f >= fM + 10 && <div style={{ position: "absolute", top: 1400, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: 40, color: ROJO }}>y que te diga cuál ha visto</div>}
    </Fondo>
  );
};
