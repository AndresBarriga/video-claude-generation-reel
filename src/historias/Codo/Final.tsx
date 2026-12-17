// 6 · 3 personitas, 2 se encienden (vuelven a lesionarse) · 7 · dos grupos lado a lado: SIN FUERZA 1,8 / CON FUERZA 0,5 ·
// 8 · candados: poco a poco · fuerza · fisio · 9 · guardar + enviar → vuelve el F0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type P, Caja, Pildora, Pasos, Personitas, FondoInfo, Guardar, HojaEnviar, tramo, sv, K } from "./comun";
import { EscenaF0 } from "./F0";

export const PVuelve: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = pal("pasó,") ?? 2, fT = pal("tres") ?? Math.round(d * 0.55);
  return (
    <AbsoluteFill>
      <FondoInfo />
      <Personitas total={3} marcados={f >= fT ? 2 : 0} cols={3} y={660} ancho={840} k={f >= fT ? 0.4 + (f - fT) / 12 : (f - fP + 4) / 8} />
      {f >= fT && <Caja texto="2 DE CADA 3" top={1360} k={(f - fT) / 6} tam={110} />}
    </AbsoluteFill>
  );
};

export const PFuerza: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fF = pal("fuerza,") ?? Math.round(d * 0.3), fT = pal("tercio") ?? Math.round(d * 0.85), fB = fF + 10;
  const H = 640, bar = (x: number, v: number, col: string, et: string, num: string, k: number) => (
    <div style={{ position: "absolute", left: x - 150, top: 700, width: 300, opacity: k }}>
      <div style={{ height: H, position: "relative" }}>
        <div style={{ position: "absolute", bottom: 0, width: "100%", height: H * v * sv(k), background: col, borderRadius: "30px 30px 0 0", border: `10px solid ${K.tinta}` }} />
        <div style={{ position: "absolute", bottom: H * v * sv(k) + 14, width: "100%", textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 76, color: "#fff" }}>{num}</div>
      </div>
      <div style={{ textAlign: "center", marginTop: 14, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 50, color: "#fff" }}>{et}</div>
    </div>);
  return (
    <AbsoluteFill>
      <FondoInfo />
      {f < fB ? <Caja texto="3–4 VECES / SEMANA" top={520} k={(f - fF + 2) / 6} color={K.verde} tam={80} /> : f < fT ? <Caja texto="LESIONES DE CODO" top={520} k={(f - fB) / 6} color="#fff" tinta={K.tinta} tam={80} /> : <Caja texto="MENOS DE UN TERCIO" top={520} k={(f - fT) / 6} color={K.verde} tam={80} />}
      {bar(300, 0.82, K.rojo, "SIN FUERZA", "1,8", tramo(f, fB, fB + 10))}
      {bar(780, 0.23, K.verde, "CON FUERZA", "0,5", tramo(f, fB + 8, fB + 18))}
      {f >= fB && <Pildora x={540} y={1500} texto="lesiones por cada 1.000 sesiones" color="#C9D1DC" k={(f - fB) / 8} tam={36} />}
    </AbsoluteFill>
  );
};

export const PReglas: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f1 = pal("poco") ?? 6, f2 = pal("fuerza,") ?? Math.round(d * 0.5), f3 = pal("fisio.") ?? Math.round(d * 0.85);
  const actual = f >= f3 ? 3 : f >= f2 ? 2 : 1;
  return (
    <AbsoluteFill>
      <FondoInfo />
      <div style={{ position: "absolute", inset: 0, transform: "scale(1.7)", transformOrigin: "540px 560px" }}><Pasos actual={actual} y={520} k={1} /></div>
      <Caja texto="SUBE POCO A POCO" top={780} k={(f - f1) / 6} color={K.verde} tam={78} />
      {f >= f2 && <Caja texto="ENTRENA FUERZA" top={960} k={(f - f2) / 6} color={K.amar} tinta={K.tinta} tam={78} />}
      {f >= f3 && <Caja texto="2 SEMANAS → FISIO" top={1140} k={(f - f3) / 6} color={K.azul} tam={78} />}
    </AbsoluteFill>
  );
};

export const PCta: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fM = pal("mándaselo") ?? Math.round(d * 0.35);
  if (f >= d - 12) return <EscenaF0 f={0} circulos={1} rotulo="CALIENTAS" />; // la repetición enlaza con el F0
  if (f >= fM + 20) return <AbsoluteFill><FondoInfo /><HojaEnviar k={(f - fM - 20) / 14} para="Al que estira mucho y entrena poco" /></AbsoluteFill>;
  const R: [string, string][] = [["Una sola cosa más cada vez", "más días o más duro, no las dos"], ["Antebrazo lento, mancuerna ligera", "muñeca arriba, abajo y girando · 3 × 15 · 2–3 veces/semana"], ["¿2 semanas y no mejora? Fisio", "chasquido con moratón o sin fuerza: médico ya"]];
  return (
    <AbsoluteFill>
      <FondoInfo />
      <div style={{ position: "absolute", top: 470, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 100, color: "#fff" }}>MAÑANA</div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 640, display: "flex", flexDirection: "column", gap: 44 }}>
        {R.map(([a, b], i) => <div key={i} style={{ opacity: Math.min(1, Math.max(0, (f - i * 4) / 6)) }}>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 58, lineHeight: 1.05, color: "#fff" }}>{i + 1} · {a}</div>
          <div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 42, lineHeight: 1.15, color: "#C9D1DC", marginTop: 8 }}>{b}</div>
        </div>)}
      </div>
      <div style={{ position: "absolute", top: 1320, width: 1080, textAlign: "center" }}><Guardar k={(f + 4) / 10} y={0} /></div>
      <div style={{ position: "absolute", top: 1640, width: 1080, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 34, color: "#8A94A4" }}>No sustituye a un fisio · @ultimo.pegue</div>
    </AbsoluteFill>
  );
};
