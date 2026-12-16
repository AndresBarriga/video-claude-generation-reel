// 7 · La prueba como tutorial: 3 pasos numerados (pies cruzados · bajar sin apoyos · subir sin apoyos), adulto a escala grande,
// movimiento lento y con contrapeso del tronco; luego qué resta (mano, rodilla) y la tabla de riesgo · 8 · lámina con regla 0–10.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import { Etiqueta, clamp, mix, type Angulos, type P, tramo, sv, TU, Placa, cabezaVieja } from "./comun";
import { PartidaF0 } from "./Gancho";

const S = 2.7, PISO = 1430;
const CAB_TU = cabezaVieja({ piel: "#B9825A", sombra: "#94613E", cejas: "#3A2416" });
// de pie con los pies cruzados → cuclillas con el tronco adelantado (contrapeso) → sentado con las piernas cruzadas
const PIE: Angulos = { torso: 0, cabeza: 0, brazoA: [40, 50], brazoB: [30, 40], piernaA: [-6, -6], piernaB: [8, 8] };
const CUC: Angulos = { torso: 36, cabeza: -18, brazoA: [70, 80], brazoB: [60, 72], piernaA: [104, -14], piernaB: [96, -22] };
const SEN: Angulos = { torso: 4, cabeza: 0, brazoA: [50, 70], brazoB: [40, 64], piernaA: [80, -100], piernaB: [70, -86] };
const H_PIE = 128 * S, H_CUC = 50 * S, H_SEN = 14 * S;
/** u: 0 de pie · 0.5 cuclillas · 1 sentado. */
const pose = (u: number) => {
  if (u < 0.5) { const k = sv(u * 2); return { a: mix(PIE, CUC, k), h: H_PIE + (H_CUC - H_PIE) * k }; }
  const k = sv(u * 2 - 1); return { a: mix(CUC, SEN, k), h: H_CUC + (H_SEN - H_CUC) * k };
};
const Paso: React.FC<{ n: number; t: string; k: number }> = ({ n, t, k }) => (
  <div style={{ position: "absolute", left: 60, right: 60, top: 470, display: "flex", alignItems: "center", gap: 26, opacity: Math.min(1, k), transform: `translateY(${(1 - Math.min(1, k)) * 20}px)` }}>
    <div style={{ width: 110, height: 110, borderRadius: 60, background: "#F5A524", border: "7px solid #050B14", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 70, color: "#050B14", display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div>
    <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64, lineHeight: 1.02, color: "#050B14" }}>{t}</div>
  </div>
);
const Tabla: React.FC<{ f: number; f0: number; fHot: number }> = ({ f, f0, fHot }) => {
  const filas: [string, string, number, string][] = [["8 – 10", "bien", 0, "#3FB56B"], ["6 – 7,5", "×1,8", 0.34, "#E0C23C"], ["3,5 – 5,5", "×3,4", 0.63, "#F5A524"], ["0 – 3", "×5,4", 1, "#E5484D"]];
  return (
    <AbsoluteFill style={{ background: "#0B1220" }}>
      <Etiqueta texto="TUS PUNTOS" top={300} tam={90} desde={f0} />
      <div style={{ position: "absolute", left: 70, right: 70, top: 470, fontFamily: "Figtree", fontWeight: 700, fontSize: 40, color: "#C9D1DC", textAlign: "center" }}>riesgo de morir en 6 años, frente a 8–10</div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 580, display: "flex", flexDirection: "column", gap: 40 }}>
        {filas.map(([p, r, w, c], i) => { const k = interpolate(f, [f0 + 3 + i * 4, f0 + 12 + i * 4], [0, 1], clamp), hot = i === 3 && f >= fHot; return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 22, opacity: k, transform: hot ? `scale(${1.04 + 0.02 * Math.sin(f / 3)})` : undefined }}>
            <div style={{ width: 270, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 62, color: "#fff" }}>{p}</div>
            <div style={{ flex: 1, height: 84, background: "#1B2A44", borderRadius: 18, overflow: "hidden" }}><div style={{ width: `${(14 + 86 * w) * k}%`, height: "100%", background: c, opacity: hot || i === 0 || f < fHot ? 1 : 0.5 }} /></div>
            <div style={{ width: 170, textAlign: "right", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 66, color: hot ? "#E5484D" : "#fff" }}>{r}</div>
          </div>); })}
      </div>
      <div style={{ position: "absolute", left: 70, right: 70, top: 1150, fontFamily: "Figtree", fontWeight: 700, fontSize: 32, color: "#8D95A3", textAlign: "center" }}>Araújo et al. 2012 · 2.002 adultos de 51 a 80 años</div>
    </AbsoluteFill>
  );
};

/** Pictograma tipo tarjeta de seguridad: silueta lisa, cabeza redonda. */
const CabPicto: React.FC<{ cara: unknown }> = () => <circle cx={2} cy={-8} r={32} fill="#0B1624" />;
const PICTO = { chaqueta: "#0B1624", chaquetaSombra: "#0B1624", pantalon: "#0B1624", piel: "#0B1624", pielSombra: "#0B1624", manos: "piel" as const, casco: null, arnes: false };
const CRUZ: Angulos = { torso: 0, cabeza: 0, brazoA: [30, 20], brazoB: [-20, -10], piernaA: [-10, 8], piernaB: [12, -8] };
const Picto: React.FC<{ x: number; a: Angulos; h: number; on: number; n: number; t: string }> = ({ x, a, h, on, n, t }) => (
  <g opacity={0.25 + 0.75 * on}>
    <rect x={x - 160} y={640} width={320} height={700} rx={34} fill="#fff" stroke={on > 0.5 ? "#F5A524" : "#C9CDD3"} strokeWidth={on > 0.5 ? 12 : 6} />
    <circle cx={x - 110} cy={690} r={34} fill={on > 0.5 ? "#F5A524" : "#C9CDD3"} /><text x={x - 110} y={706} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={46} fill="#050B14">{n}</text>
    <path d={`M${x - 130} 1200 H${x + 130}`} stroke="#0B1624" strokeWidth={6} />
    <Escalador x={x} y={1196 - h} quien="joe" angulos={a} aspecto={PICTO} s={1.5} Cabeza={CabPicto as never} />
    <text x={x} y={1300} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={40} fill="#050B14">{t}</text>
  </g>
);

export const PPrueba: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fB = pal("suelo") ?? Math.round(d * 0.12), fL = pal("levántate") ?? Math.round(d * 0.2);
  const fR = pal("apoyas,") ?? Math.round(d * 0.4), fD = pal("diez.") ?? Math.round(d * 0.55), fT = pal("tres") ?? Math.round(d * 0.7), f5 = pal("cinco") ?? Math.round(d * 0.85);
  if (f >= fT) return <Tabla f={f} f0={fT} fHot={f5} />;
  const on = (a: number) => (f >= a ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: "#F2ECE0" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Picto x={190} n={1} t="pies cruzados" a={CRUZ} h={128 * 1.5} on={f < fB ? 1 : 0.6} />
        <Picto x={540} n={2} t="siéntate" a={SEN} h={14 * 1.5} on={on(fB) * (f < fL ? 1 : 0.6)} />
        <Picto x={890} n={3} t="levántate" a={CRUZ} h={128 * 1.5} on={on(fL)} />
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 470, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 60, color: "#050B14" }}>{f >= fD ? "empiezas con 10 puntos" : "sin apoyar manos ni rodillas"}</div>
      {f >= fR && <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center", gap: 20 }}>
        {["mano −1", "rodilla −1"].map((t, i) => <div key={t} style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 52, color: "#fff", background: "#E5484D", borderRadius: 40, padding: "4px 28px 10px", border: "6px solid #050B14", transform: `scale(${Math.min(1, (f - fR - i * 4) / 5)})` }}>{t}</div>)}
      </div>}
      <Etiqueta texto="LA PRUEBA" top={300} tam={96} desde={0} />
    </AbsoluteFill>
  );
};

export const PLamina: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  if (f >= d - 14) return <PartidaF0 f={f - d + 14} />;
  const seg: [number, number, string][] = [[0, 3, "#E5484D"], [3.5, 5.5, "#F5A524"], [6, 7.5, "#E0C23C"], [8, 10, "#3FB56B"]];
  const X = (v: number) => 90 + v * 90;
  const resta = ["mano", "rodilla", "antebrazo", "lado de la pierna"];
  return (
    <AbsoluteFill style={{ background: "#F2ECE0", opacity: Math.min(1, f / 4) }}>
      <div style={{ position: "absolute", top: 240, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 92, lineHeight: 1.02, color: "#050B14" }}>¿CUÁNTOS PUNTOS<br />SACAS TÚ?</div>
      <div style={{ position: "absolute", top: 470, width: 1080, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 44, color: "#3A4656" }}>Pies cruzados · siéntate · levántate</div>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {seg.map(([a, b, c], i) => <rect key={i} x={X(a)} y={600} width={Math.max(40, X(b) - X(a))} height={70} rx={14} fill={c} opacity={interpolate(f, [i * 2, i * 2 + 6], [0, 1], clamp)} />)}
        {Array.from({ length: 11 }, (_, v) => <text key={v} x={X(v) + (v === 10 ? -10 : 0)} y={730} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={44} fill="#050B14">{v}</text>)}
        <text x={X(9)} y={585} textAnchor="middle" fontFamily="Figtree" fontWeight={700} fontSize={34} fill="#2C8A52">bien</text>
        <text x={X(1.5)} y={585} textAnchor="middle" fontFamily="Figtree" fontWeight={700} fontSize={34} fill="#C23B3F">×5 riesgo</text>
      </svg>
      <div style={{ position: "absolute", left: 80, right: 80, top: 800, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 46, color: "#050B14" }}>Empiezas con 10. Cada apoyo resta:</div>
      <div style={{ position: "absolute", left: 80, right: 80, top: 890, display: "flex", flexWrap: "wrap", gap: 18 }}>
        {resta.map((t, i) => <div key={t} style={{ fontFamily: "Figtree", fontWeight: 800, fontSize: 44, color: "#fff", background: "#C8402E", borderRadius: 34, padding: "6px 26px 10px", opacity: interpolate(f, [8 + i * 2, 14 + i * 2], [0, 1], clamp) }}>{t} −1</div>)}
        <div style={{ fontFamily: "Figtree", fontWeight: 800, fontSize: 44, color: "#050B14", background: "#E0C23C", borderRadius: 34, padding: "6px 26px 10px", opacity: interpolate(f, [16, 22], [0, 1], clamp) }}>tambalearte −0,5</div>
      </div>
      <div style={{ position: "absolute", top: 1160, width: 1080, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 60, color: "#050B14" }}>Mi puntuación: ___ 👇</div>
      <div style={{ position: "absolute", top: 1290, width: 1080, textAlign: "center" }}><span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 56, color: "#fff", background: "#050B14", borderRadius: 40, padding: "8px 36px 14px" }}>Mándasela a tu padre</span></div>
      <div style={{ position: "absolute", top: 1440, width: 1080, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 38, color: "#5A6474" }}>Escalar seguro, a cualquier edad → @ultimo.pegue</div>
    </AbsoluteFill>
  );
};
