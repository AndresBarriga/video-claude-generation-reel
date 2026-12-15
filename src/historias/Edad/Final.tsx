// 7 · La prueba: baja y sube sin manos, contador de puntos (−1 por apoyo, al bajar y al subir) · 8 · lámina y vuelta al F0.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import { Etiqueta, Chip, clamp, mix, POSE, type Angulos, type P, tramo, sv, TU, Placa, SUELO, Salon } from "./comun";
import { PartidaF0 } from "./Gancho";

const S = 2.1, PIE: Angulos = { ...POSE.pie, brazoA: [70, 90], brazoB: [60, 84] };
const CUCL: Angulos = { torso: 30, cabeza: -10, brazoA: [84, 92], brazoB: [74, 86], piernaA: [100, -30], piernaB: [90, -40] };
const SENT: Angulos = { torso: -4, cabeza: 4, brazoA: [70, 92], brazoB: [60, 86], piernaA: [92, 88], piernaB: [86, 84] };
const yDe = (t: number) => SUELO + 70 - (1 - t) * 136 * S + (t > 0.5 ? 0 : 0);
/** u 0 = de pie · 0.5 = en cuclillas · 1 = sentado. */
const pose = (u: number) => u < 0.5 ? { a: mix(PIE, CUCL, sv(u * 2)), y: SUELO + 70 - 136 * S + (136 * S - 100 * S) * sv(u * 2) } : { a: mix(CUCL, SENT, sv(u * 2 - 1)), y: SUELO + 70 - 100 * S + (100 * S - 0) * sv(u * 2 - 1) };
void yDe;

export const PPrueba: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fS = pal("manos.") ?? Math.round(d * 0.3), fA = pal("punto") ?? Math.round(d * 0.5), fT = pal("estudio") ?? Math.round(d * 0.55), f5 = pal("cinco") ?? Math.round(d * 0.85);
  // baja sin manos (hasta fS) · sube con un apoyo de mano (fA): 10 → 9
  const u = f < fS ? tramo(f, 0, fS) : 1 - tramo(f, fA - 18, fA + 12);
  const { a, y } = pose(u);
  const apoyo = f >= fA - 6 && f < fA + 10;
  const ang = apoyo ? { ...a, brazoA: [20, -10] as [number, number], torso: a.torso + 14 } : a;
  const pts = f < fA ? 10 : 9;
  if (f >= fT) {
    const filas: [string, string, number][] = [["8 – 10", "referencia", 0], ["6 – 7,5", "×1,8", 0.34], ["3,5 – 5,5", "×3,4", 0.63], ["0 – 3", "×5,4", 1]];
    return (
      <AbsoluteFill style={{ background: "#0B1220" }}>
        <Etiqueta texto="RIESGO DE MORIR EN 6 AÑOS" top={330} tam={70} desde={fT} />
        <div style={{ position: "absolute", left: 90, right: 90, top: 520, display: "flex", flexDirection: "column", gap: 34 }}>
          {filas.map(([p, r, w], i) => { const k = interpolate(f, [fT + 3 + i * 4, fT + 12 + i * 4], [0, 1], clamp), hot = i === 3 && f >= f5; return (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 24, opacity: k }}>
              <div style={{ width: 250, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 54, color: "#fff" }}>{p}</div>
              <div style={{ flex: 1, height: 70, background: "#1B2A44", borderRadius: 16, overflow: "hidden" }}><div style={{ width: `${(12 + 88 * w) * k}%`, height: "100%", background: hot ? "#E5484D" : i === 0 ? "#3FB56B" : "#F5A524", transform: hot ? `scaleY(${1 + 0.06 * Math.sin(f / 3)})` : undefined }} /></div>
              <div style={{ width: 200, textAlign: "right", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: i === 0 ? 34 : 60, color: hot ? "#E5484D" : "#fff" }}>{r}</div>
            </div>); })}
        </div>
        <div style={{ position: "absolute", left: 90, top: 1060, fontFamily: "Figtree", fontWeight: 700, fontSize: 34, color: "#8D95A3" }}>puntos · Araújo et al. 2012 · 2.002 adultos de 51 a 80 años</div>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <Salon sofa={false}>
        <Escalador x={470} y={y} quien="joe" angulos={ang} aspecto={TU} s={S} cara={apoyo ? "esfuerzo" : "normal"} />
        {apoyo && <circle cx={470 + 60} cy={SUELO + 80} r={40 + 8 * Math.sin(f)} fill="none" stroke="#E5484D" strokeWidth={10} />}
      </Salon>
      <Etiqueta texto={f < fS ? "¿CUÁNTOS AÑOS TIENE TU CUERPO?" : "SIN MANOS"} top={300} tam={f < fS ? 70 : 100} desde={f < fS ? 0 : fS} />
      <Placa a={`${pts}`} b="puntos" dk={f < fA ? f : f - fA} color={pts < 10 ? "#E5484D" : "#2FB36B"} />
      {f >= fA && <Chip texto="−1 por cada apoyo (al bajar y al subir)" top={560} tam={46} k={(f - fA) / 8} color="#E5484D" />}
    </AbsoluteFill>
  );
};

export const PLamina: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  if (f >= d - 14) return <PartidaF0 f={f - d + 14} />; // vuelve al F0: la repetición enlaza sola
  const R: [string, string][] = [["Siéntate en el suelo y levántate", "sin manos, sin rodillas"], ["Bajar: 5 puntos · Subir: 5", "−1 por cada apoyo · −0,5 si te tambaleas"], ["Escalar entrena lo que te sostiene", "agarre · equilibrio · levantar tu peso"]];
  return (
    <AbsoluteFill style={{ background: "#F2ECE0", opacity: Math.min(1, f / 4) }}>
      <div style={{ position: "absolute", top: 250, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 92, lineHeight: 1.05, color: "#050B14" }}>¿CUÁNTOS PUNTOS<br />SACAS TÚ?</div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 560, display: "flex", flexDirection: "column", gap: 46 }}>
        {R.map(([a, b], i) => <div key={i} style={{ opacity: interpolate(f, [i * 3, 6 + i * 3], [0, 1], clamp) }}>
          <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 58, lineHeight: 1.05, color: "#050B14" }}>{i + 1} · {a}</div>
          <div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 46, lineHeight: 1.15, color: "#3A4656", marginTop: 8 }}>{b}</div>
        </div>)}
      </div>
      <div style={{ position: "absolute", top: 1290, width: 1080, textAlign: "center" }}><span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 56, color: "#fff", background: "#C8402E", borderRadius: 40, padding: "8px 36px 14px" }}>Mándasela a tu padre</span></div>
      <div style={{ position: "absolute", top: 1450, width: 1080, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 40, color: "#5A6474" }}>Escalar seguro, a cualquier edad → @ultimo.pegue</div>
    </AbsoluteFill>
  );
};
