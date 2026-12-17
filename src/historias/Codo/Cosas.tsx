// 5 · cosa uno: una sola cosa más cada vez (deslizadores DÍAS / DURO) · 6 · cosa dos, según fisios de escalada: antebrazo lento
// (arriba, abajo, giro) 3×15, 2–3/semana · 7 · ¿2 semanas y no mejora? fisio; chasquido con moratón o sin fuerza: médico ·
// 8 · el ensayo: un programa de 15 min; 5 lesiones de codo frente a 29 en un año.
import React from "react";
import { CurlBanco, GiroMano, BrazoLupa } from "./Brazo";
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

export const PEjercicio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("arriba,") ?? Math.round(d * 0.4), fB = pal("abajo") ?? Math.round(d * 0.5), fG = pal("girando,") ?? Math.round(d * 0.6), fQ = pal("quince,") ?? Math.round(d * 0.75);
  const paso = f >= fG ? 3 : f >= fB ? 2 : 1;
  const angA = (g: number) => { const t = (((g % 75) + 75) % 75) / 75; return t < 1 / 3 ? 70 * sv(t * 3) - 35 : 35 - 70 * sv((t - 1 / 3) * 1.5); };
  const brillo = 0.55 + 0.45 * Math.abs(Math.sin(f / 9));
  return (
    <AbsoluteFill>
      <FondoInfo />
      <Num n={2} k={tramo(f, 0, 6)} />
      <Caja texto="SEGÚN FISIOS DE ESCALADA" top={640} k={(f - 2) / 6} color={K.amar} tinta={K.tinta} tam={62} />
      {paso < 3
        ? <CurlBanco ang={angA(f)} palma={paso === 1 ? "arriba" : "abajo"} brillo={brillo} estela={[angA(f - 5), angA(f - 10)]} />
        : <GiroMano a={65 * Math.sin(f / 13)} />}
      {f >= fA - 4 && <Pildora x={540} y={800} texto={["", "1 · PALMA ARRIBA", "2 · PALMA ABAJO", "3 · GIRANDO"][paso]} color="#fff" k={(f - (paso === 1 ? fA : paso === 2 ? fB : fG) + 6) / 5} tam={60} />}
      {paso < 3 && f >= fA - 4 && <Pildora x={540} y={1420} texto={paso === 1 ? "TRABAJA: CODO POR DENTRO" : "TRABAJA: CODO POR FUERA"} color={K.rojo} k={(f - (paso === 1 ? fA : fB) + 2) / 5} tam={46} />}
      {f < fQ && <Pildora x={880} y={920} texto="LENTO" color={K.verde} k={(f - 10) / 6} tam={50} />}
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

/** «Cargarlo poco a poco hace el tendón más fuerte, y aguanta mejor lo que le pides.» Brazo con rayos X y lupa al tendón:
 * con cada carga (tirón) el tendón gana fibras y grosor; MÁS FUERTE en «fuerte,»; AGUANTA MÁS CARGA en «aguanta». */
export const PPorque: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = pal("poco") ?? 4, fF = pal("fuerte,") ?? Math.round(d * 0.5), fA = pal("aguanta") ?? Math.round(d * 0.7);
  const paso = Math.max(4, (fF - fP) / 3), i = Math.min(3, Math.max(0, Math.floor((f - fP) / paso) + 1)), dentro = f - fP - (i - 1) * paso;
  const tira = i > 0 && i <= 3 && f < fF + 4 ? Math.max(0, 1 - Math.abs(dentro - 5) / 5) : 0, g = sv(tramo(f, fP, fF + 4));
  return (
    <AbsoluteFill>
      <FondoInfo />
      <BrazoLupa fibras={5 + 9 * g} grosor={g} tira={tira} pesas={i} f={f} />
      <Caja texto={i > 0 ? `CARGA ${"●".repeat(i)}${"○".repeat(3 - i)} · POCO A POCO` : "POCO A POCO"} top={330} k={(f - fP + 4) / 6} color={K.amar} tinta={K.tinta} tam={52} />
      {f >= fF - 2 && <Pildora x={560} y={1020} texto="TENDÓN MÁS FUERTE" color={K.verde} k={(f - fF + 2) / 6} tam={54} />}
      {f >= fA - 2 && <Caja texto="AGUANTA MÁS CARGA" top={1440} k={(f - fA + 2) / 6} color="#fff" tinta={K.tinta} tam={64} />}
    </AbsoluteFill>
  );
};
