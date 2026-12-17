// 5 · cosa uno: una sola cosa más cada vez (deslizadores DÍAS / DURO) · 6 · cosa dos, según fisios de escalada: antebrazo lento
// (arriba, abajo, giro) 3×15, 2–3/semana · 7 · ¿2 semanas y no mejora? fisio; chasquido con moratón o sin fuerza: médico ·
// 8 · el ensayo: un programa de 15 min; 5 lesiones de codo frente a 29 en un año.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type P, Caja, Pildora, Personitas, FondoInfo, tramo, sv, K } from "./comun";

const Num: React.FC<{ n: number; k: number }> = ({ n, k }) => (
  <div style={{ position: "absolute", top: 470, width: 1080, textAlign: "center", opacity: k }}>
    <span style={{ display: "inline-block", width: 130, height: 130, lineHeight: "118px", borderRadius: 65, background: K.amar, border: `10px solid ${K.tinta}`, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 84, color: K.tinta }}>{n}</span>
  </div>
);

export const PVolumen: React.FC<P> = ({ d, pal }) => {
  const f0 = useCurrentFrame(), fN = pal("uno:") ?? Math.round(d * 0.3), f = f0 - fN, fS = (pal("sola") ?? fN + 6) - fN, fD = (pal("días") ?? Math.round(d * 0.6)) - fN, fU = (pal("duro,") ?? Math.round(d * 0.8)) - fN;
  if (f < -2) return (
    <AbsoluteFill>
      <FondoInfo />
      <Caja texto="PARA QUE NO TE LLEGUE" top={700} k={(f0 + 4) / 6} color="#fff" tinta={K.tinta} tam={70} />
      <Pildora x={380} y={1000} texto="1" color={K.amar} k={(f0 - fN * 0.55) / 5} tam={120} />
      <Pildora x={700} y={1000} texto="2" color={K.amar} k={(f0 - fN * 0.65) / 5} tam={120} />
    </AbsoluteFill>
  );
  const dias = 0.2 + 0.6 * sv(tramo(f, fD, fD + 10)), duro = 0.2 + 0.6 * sv(tramo(f, fU, fU + 10)), mal = f >= fU + 6;
  const slider = (x: number, et: string, v: number, col: string) => (
    <div style={{ position: "absolute", left: x - 90, top: 760, width: 180 }}>
      <div style={{ height: 560, borderRadius: 40, background: "#1A2236", border: `8px solid ${K.tinta}`, position: "relative" }}>
        <div style={{ position: "absolute", bottom: 0, width: "100%", height: `${v * 100}%`, background: col, borderRadius: 32 }} />
        <div style={{ position: "absolute", left: -20, right: -20, bottom: `calc(${v * 100}% - 30px)`, height: 60, borderRadius: 30, background: "#fff", border: `8px solid ${K.tinta}` }} />
      </div>
      <div style={{ textAlign: "center", marginTop: 16, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 60, color: "#fff" }}>{et}</div>
    </div>);
  return (
    <AbsoluteFill>
      <FondoInfo />
      <Num n={1} k={tramo(f, 0, 6)} />
      <Caja texto="UNA SOLA COSA CADA VEZ" top={640} k={(f - fS + 2) / 6} color="#fff" tinta={K.tinta} tam={70} />
      {slider(340, "DÍAS", dias, mal ? K.rojo : K.verde)}{slider(740, "DURO", duro, K.rojo)}
      {f >= fD + 6 && !mal && <Pildora x={340} y={1520} texto="✓" color={K.verde} k={(f - fD - 6) / 6} tam={70} />}
      {mal && <Pildora x={540} y={1520} texto="✗ NO LAS DOS" color={K.rojo} k={(f - fU - 6) / 6} tam={64} />}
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

/** Giro de antebrazo: la mancuerna vista de frente, rotando despacio. */
const Giro: React.FC<{ f: number }> = ({ f }) => {
  const a = 70 * Math.sin(f / 14);
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <path d="M380 1500 L470 1080 L610 1080 L700 1500 Z" fill="#C99A72" stroke={K.tinta} strokeWidth={10} />
      <g transform={`rotate(${a} 540 1000)`}>
        <rect x={470} y={940} width={140} height={150} rx={60} fill="#C99A72" stroke={K.tinta} strokeWidth={10} />
        <rect x={360} y={985} width={360} height={34} rx={12} fill="#59616C" stroke={K.tinta} strokeWidth={8} />
        <rect x={320} y={950} width={60} height={104} rx={14} fill="#2A3346" stroke={K.tinta} strokeWidth={8} /><rect x={700} y={950} width={60} height={104} rx={14} fill="#2A3346" stroke={K.tinta} strokeWidth={8} />
      </g>
      <path d="M380 860 A200 200 0 0 1 700 860" fill="none" stroke={K.amar} strokeWidth={14} strokeDasharray="20 14" />
    </svg>
  );
};

export const PEjercicio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fF = 4, fA = pal("arriba,") ?? Math.round(d * 0.4), fB = pal("abajo") ?? Math.round(d * 0.5), fG = pal("girando,") ?? Math.round(d * 0.6), fQ = pal("quince,") ?? Math.round(d * 0.75);
  const paso = f >= fG ? 3 : f >= fB ? 2 : 1, t = (f % 75) / 75, ang = t < 1 / 3 ? 50 * sv(t * 3) - 25 : 25 - 50 * sv((t - 1 / 3) * 1.5);
  return (
    <AbsoluteFill>
      <FondoInfo />
      <Num n={2} k={tramo(f, 0, 6)} />
      <Caja texto="SEGÚN FISIOS DE ESCALADA" top={640} k={(f - fF + 2) / 6} color={K.amar} tinta={K.tinta} tam={62} />
      {paso < 3 ? <Curl ang={ang} palma={paso === 1 ? "arriba" : "abajo"} /> : <Giro f={f} />}
      {f >= fA - 4 && <Pildora x={540} y={790} texto={["", "1 · MUÑECA ARRIBA", "2 · MUÑECA ABAJO", "3 · GIRANDO"][paso]} color="#fff" k={1} tam={60} />}
      <Pildora x={830} y={1380} texto="LENTO" color={K.verde} k={(f - fF - 8) / 6} tam={54} />
      {f >= fQ && <Pildora x={540} y={1530} texto="3 × 15 · 2–3 / SEMANA" color={K.amar} k={(f - fQ) / 6} tam={60} />}
    </AbsoluteFill>
  );
};

export const PFisio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fD = pal("duele?") ?? 2, fF = pal("fisio.") ?? Math.round(d * 0.5), fC = pal("chasquido") ?? Math.round(d * 0.65), n = Math.round(14 * tramo(f, fD, fF - 4));
  if (f >= fC - 2) return (
    <AbsoluteFill>
      <FondoInfo />
      <Caja texto="⚠ CHASQUIDO" top={640} k={(f - fC + 2) / 5} color={K.rojo} tam={96} />
      <Caja texto="+ MORATÓN O SIN FUERZA" top={820} k={(f - fC - 6) / 5} color="#fff" tinta={K.tinta} tam={64} />
      <Caja texto="→ MÉDICO YA" top={1000} k={(f - fC - 16) / 5} color={K.rojo} tam={96} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <FondoInfo />
      <Caja texto="¿YA TE DUELE?" top={560} k={(f - fD + 4) / 6} color="#fff" tinta={K.tinta} tam={80} />
      <div style={{ position: "absolute", top: 780, left: 150, width: 780, display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 16 }}>
        {Array.from({ length: 14 }, (_, i) => <div key={i} style={{ height: 96, borderRadius: 18, border: `6px solid ${K.tinta}`, background: i < n ? "#3A4660" : "#1A2236", display: "flex", alignItems: "center", justifyContent: "center" }}>{i < n ? <div style={{ width: 34, height: 34, borderRadius: 17, background: K.rojo }} /> : null}</div>)}
      </div>
      <div style={{ position: "absolute", top: 1030, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 50, color: "#C9D1DC" }}>2 SEMANAS DE DESCANSO</div>
      {f >= fF && <Caja texto="¿NO MEJORA? → FISIO" top={1140} k={(f - fF) / 6} color={K.azul} tam={84} />}
    </AbsoluteFill>
  );
};

export const PEnsayo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = pal("programa") ?? Math.round(d * 0.2), fC = pal("cinco") ?? Math.round(d * 0.55), fV = pal("veintinueve.") ?? Math.round(d * 0.85);
  const anyo = tramo(f, fP, fV), on = (tot: number) => Math.round(tot * anyo);
  const grupo = (x: number, et: string, col: string, tot: number) => (
    <div style={{ position: "absolute", left: x - 220, top: 760, width: 440 }}>
      <div style={{ textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 46, color: col }}>{et}</div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 12, marginTop: 20, minHeight: 420 }}>
        {Array.from({ length: on(tot) }, (_, i) => <div key={i} style={{ width: 54, height: 54, borderRadius: 27, background: K.rojo, border: `5px solid ${K.tinta}` }} />)}
      </div>
      <div style={{ textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 90, color: "#fff", opacity: tramo(f, tot < 10 ? fC : fV, (tot < 10 ? fC : fV) + 6) }}>{tot}</div>
    </div>);
  return (
    <AbsoluteFill>
      <FondoInfo />
      <Caja texto={f < fC ? "UN PROGRAMA DE FUERZA · 15 MIN" : `LESIONES DE CODO · ${Math.max(1, Math.round(12 * anyo))} MESES`} top={500} k={(f - fP + 4) / 6} color="#fff" tinta={K.tinta} tam={54} />
      <Pildora x={540} y={680} texto="un ensayo · 84 escaladores · no son estos ejercicios" color="#C9D1DC" k={(f - fP) / 8} tam={34} />
      {grupo(290, "CON PROGRAMA", K.verde, 5)}{grupo(790, "SIN", K.rojo, 29)}
    </AbsoluteFill>
  );
};

/** «Cargarlo poco a poco hace el tendón más fuerte, y aguanta mejor lo que le pides.» Músculo → tendón → hueso; con cada
 * carga (1, 2, 3 pesas) el tendón engorda; MÁS FUERTE en «fuerte,»; AGUANTA MÁS en «aguanta». */
export const PPorque: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = pal("poco") ?? 4, fF = pal("fuerte,") ?? Math.round(d * 0.5), fA = pal("aguanta") ?? Math.round(d * 0.7);
  const cargas = Math.min(3, Math.max(0, Math.floor((f - fP) / Math.max(4, (fF - fP) / 3)) + 1)), g = 30 + 70 * tramo(f, fP, fF);
  return (
    <AbsoluteFill>
      <FondoInfo />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <ellipse cx={300} cy={1000} rx={200} ry={90} fill="#C8504A" stroke={K.tinta} strokeWidth={10} />
        <rect x={480} y={1000 - g / 2} width={340} height={g} rx={g / 2} fill="#F1E3C4" stroke={K.tinta} strokeWidth={10} />
        <rect x={800} y={900} width={120} height={200} rx={40} fill="#EDEDED" stroke={K.tinta} strokeWidth={10} />
        <text x={300} y={1150} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={44} fill="#fff">MÚSCULO</text>
        <text x={650} y={1150} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={44} fill={K.amar}>TENDÓN</text>
        <text x={860} y={1150} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={44} fill="#fff">HUESO</text>
        {Array.from({ length: cargas }, (_, i) => <g key={i} transform={`translate(${330 + i * 160} 1240) scale(1.7)`}><rect x={0} y={0} width={80} height={60} rx={12} fill="#2A3346" stroke={K.tinta} strokeWidth={6} /><rect x={20} y={-22} width={40} height={26} rx={8} fill="none" stroke="#59616C" strokeWidth={8} /></g>)}
      </svg>
      <Caja texto="POCO A POCO" top={640} k={(f - fP + 2) / 6} color={K.amar} tinta={K.tinta} tam={72} />
      {f >= fF - 2 && <Pildora x={650} y={860} texto="MÁS FUERTE" color={K.verde} k={(f - fF + 2) / 6} tam={60} />}
      {f >= fA - 2 && <Caja texto="AGUANTA MÁS CARGA" top={1420} k={(f - fA + 2) / 6} color="#fff" tinta={K.tinta} tam={64} />}
    </AbsoluteFill>
  );
};
