// 5 · cosa uno: controla el volumen (✗ de golpe / ✓ poco a poco) · 6 · cosa dos: muñeca con mancuerna, sube en 2 y baja en 4,
// palma arriba y abajo · 7 · si tras 2 semanas de descanso sigue: fisio · 8 · el ensayo: 40 con fuerza / 44 sin, un año, 0,5 vs 1,8.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type P, Caja, Pildora, Personitas, FondoInfo, tramo, sv, K } from "./comun";

const Num: React.FC<{ n: number; k: number }> = ({ n, k }) => (
  <div style={{ position: "absolute", top: 470, width: 1080, textAlign: "center", opacity: k }}>
    <span style={{ display: "inline-block", width: 130, height: 130, lineHeight: "118px", borderRadius: 65, background: K.amar, border: `10px solid ${K.tinta}`, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 84, color: K.tinta }}>{n}</span>
  </div>
);

export const PVolumen: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fV = pal("volumen.") ?? Math.round(d * 0.3), fG = pal("golpe") ?? Math.round(d * 0.6);
  const W = 820, X0 = 130, Y0 = 1420, H = 560;
  const linea = (pts: [number, number][], k: number) => { const n = Math.max(2, Math.ceil(pts.length * k)); return "M" + pts.slice(0, n).map(([x, y]) => `${X0 + x * W} ${Y0 - y * H}`).join(" L"); };
  const golpeP: [number, number][] = Array.from({ length: 41 }, (_, i) => { const x = i / 40; return [x, x < 0.45 ? 0.25 : 0.9]; });
  const rampa: [number, number][] = Array.from({ length: 41 }, (_, i) => { const x = i / 40; return [x, 0.25 + 0.5 * x]; });
  return (
    <AbsoluteFill>
      <FondoInfo />
      <Num n={1} k={tramo(f, 0, 6)} />
      <Caja texto="CONTROLA EL VOLUMEN" top={650} k={(f - fV) / 6} color="#fff" tinta={K.tinta} tam={78} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d={`M${X0} ${Y0 - H - 40} V${Y0} H${X0 + W}`} fill="none" stroke="#3A4660" strokeWidth={8} />
        {f >= fG && <path d={linea(golpeP, tramo(f, fG, fG + 14))} fill="none" stroke={K.rojo} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" />}
        {f >= fG + 14 && <path d={linea(rampa, tramo(f, fG + 14, fG + 30))} fill="none" stroke={K.verde} strokeWidth={22} strokeLinecap="round" />}
      </svg>
      {f >= fG + 6 && <Pildora x={420} y={880} texto="✗ DE GOLPE" color={K.rojo} k={(f - fG - 6) / 6} tam={54} />}
      {f >= fG + 22 && <Pildora x={780} y={1120} texto="✓ POCO A POCO" color={K.verde} k={(f - fG - 22) / 6} tam={54} />}
      <div style={{ position: "absolute", left: X0, top: Y0 + 20, fontFamily: "Figtree", fontWeight: 700, fontSize: 40, color: "#C9D1DC" }}>semanas →</div>
    </AbsoluteFill>
  );
};

/** Antebrazo apoyado en un banco, la mano fuera del borde con una mancuerna; `ang` = ángulo de muñeca (+ arriba). */
const Curl: React.FC<{ ang: number; palma: "arriba" | "abajo" }> = ({ ang, palma }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <rect x={60} y={1180} width={640} height={110} rx={18} fill="#8C6A4A" stroke={K.tinta} strokeWidth={10} />
    <rect x={120} y={1290} width={50} height={300} fill="#6E5238" stroke={K.tinta} strokeWidth={8} /><rect x={600} y={1290} width={50} height={300} fill="#6E5238" stroke={K.tinta} strokeWidth={8} />
    <path d="M-40 1060 L640 1080 L640 1180 L-40 1190 Z" fill="#C99A72" stroke={K.tinta} strokeWidth={10} strokeLinejoin="round" />
    <path d="M-40 1050 L180 1056 L180 1196 L-40 1200 Z" fill="#2F5D8C" stroke={K.tinta} strokeWidth={10} />
    <g transform={`rotate(${-ang} 650 1130)`}>
      <rect x={630} y={1070} width={170} height={120} rx={50} fill="#C99A72" stroke={K.tinta} strokeWidth={10} />
      {palma === "abajo" ? [0, 1, 2].map((i) => <path key={i} d={`M${680 + i * 34} 1074 v22`} stroke={K.tinta} strokeWidth={7} strokeLinecap="round" />) : <path d="M660 1176 q60 18 120 0" stroke={K.tinta} strokeWidth={7} fill="none" />}
      <rect x={740} y={980} width={34} height={300} rx={12} fill="#59616C" stroke={K.tinta} strokeWidth={8} />
      <rect x={700} y={950} width={114} height={60} rx={14} fill="#2A3346" stroke={K.tinta} strokeWidth={8} /><rect x={700} y={1250} width={114} height={60} rx={14} fill="#2A3346" stroke={K.tinta} strokeWidth={8} />
    </g>
  </svg>
);

export const PEjercicio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fM = pal("mancuerna,") ?? Math.round(d * 0.3), f4 = pal("cuatro,") ?? Math.round(d * 0.6), fB = pal("abajo.") ?? Math.round(d * 0.9);
  const ciclo = 6 * 30 / 2.5; // sube 2 + baja 4 (a ritmo de vídeo ~2,4 s por repetición)
  const t = f < fM ? 0 : ((f - fM) % ciclo) / ciclo, sube = t < 1 / 3, ang = sube ? 50 * sv(t * 3) - 25 : 25 - 50 * sv((t - 1 / 3) * 1.5);
  const cuenta = sube ? `SUBE ${1 + Math.floor(t * 6)}` : `BAJA ${1 + Math.floor((t - 1 / 3) * 6)}`;
  const palma = f >= fB - 4 ? "abajo" : "arriba";
  return (
    <AbsoluteFill>
      <FondoInfo />
      <Num n={2} k={tramo(f, 0, 6)} />
      {f < fM ? <Caja texto="LA QUE CASI NADIE HACE" top={650} k={(f - 4) / 6} color={K.amar} tinta={K.tinta} tam={70} /> : <Caja texto={palma === "arriba" ? "PALMA ARRIBA" : "PALMA ABAJO"} top={650} k={1} color="#fff" tinta={K.tinta} tam={78} />}
      {f >= fM - 6 && <Curl ang={ang} palma={palma} />}
      {f >= fM && <Pildora x={540} y={900} texto={cuenta} color={sube ? K.verde : K.rojo} k={1} tam={72} />}
      {f >= f4 && <Pildora x={830} y={1500} texto="3 × 10" color={K.amar} k={(f - f4) / 6} tam={60} />}
    </AbsoluteFill>
  );
};

export const PFisio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fD = pal("descanso") ?? Math.round(d * 0.4), fF = pal("fisio.") ?? Math.round(d * 0.85), n = Math.round(14 * tramo(f, fD - 4, fF - 4));
  return (
    <AbsoluteFill>
      <FondoInfo />
      <Caja texto="2 SEMANAS DE DESCANSO" top={560} k={(f - fD + 4) / 6} color="#fff" tinta={K.tinta} tam={66} />
      <div style={{ position: "absolute", top: 780, left: 150, width: 780, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 16 }}>
        {Array.from({ length: 14 }, (_, i) => <div key={i} style={{ height: 96, borderRadius: 18, border: `6px solid ${K.tinta}`, background: i < n ? "#3A4660" : "#1A2236", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50 }}>{i < n ? <div style={{ width: 34, height: 34, borderRadius: 17, background: K.rojo }} /> : null}</div>)}
      </div>
      {f >= fF && <Caja texto="¿SIGUE? → FISIO" top={1100} k={(f - fF) / 6} color={K.azul} tam={96} />}
    </AbsoluteFill>
  );
};

export const PEnsayo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fE = pal("ensayo") ?? Math.round(d * 0.25), fT = pal("tercio") ?? Math.round(d * 0.85);
  const anyo = tramo(f, fE, fT - 4), H = 360;
  const grupo = (x: number, n: number, et: string, col: string, tasa: number, num: string) => (
    <div style={{ position: "absolute", left: x - 210, top: 640, width: 420 }}>
      <div style={{ textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 48, color: col }}>{et}</div>
      <div style={{ position: "relative", height: 300 }}><Personitas total={n} marcados={0} cols={8} x={210} y={10} ancho={400} k={tramo(f, fE - 6, fE + 6)} /></div>
      <div style={{ position: "relative", height: H }}>
        <div style={{ position: "absolute", bottom: 0, left: 110, width: 200, height: H * tasa * anyo, background: col, borderRadius: "24px 24px 0 0", border: `8px solid ${K.tinta}` }} />
        <div style={{ position: "absolute", bottom: H * tasa * anyo + 10, width: "100%", textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64, color: "#fff", opacity: tramo(f, fT - 6, fT) }}>{num}</div>
      </div>
    </div>);
  return (
    <AbsoluteFill>
      <FondoInfo />
      {f < fT ? <Caja texto={`UN AÑO · ${Math.round(12 * anyo)} MESES`} top={500} k={(f - fE + 2) / 6} color="#fff" tinta={K.tinta} tam={64} /> : <Caja texto="MENOS DE UN TERCIO" top={500} k={(f - fT) / 6} color={K.verde} tam={80} />}
      {grupo(300, 40, "40 CON FUERZA", K.verde, 0.25, "0,5")}{grupo(780, 44, "44 SIN", K.rojo, 0.9, "1,8")}
      <Pildora x={540} y={1440} texto="lesiones de codo por cada 1.000 sesiones" color="#C9D1DC" k={(f - fT + 6) / 6} tam={34} />
    </AbsoluteFill>
  );
};
