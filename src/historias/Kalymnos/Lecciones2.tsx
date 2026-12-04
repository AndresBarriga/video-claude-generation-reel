// E91 v4 · la grieta (UIAA, preliminar), «no fue solo la edad», titanio y Bolt Beta, y las tres lecciones para tu zona:
// el óxido no te dice si aguanta · la edad sola tampoco · mira material y reequipamiento (si dudas, otra vía y avisa).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Roca, Reunion2, PernoCorte, Chip, Pill, Tick, T, ROJO, VERDE, OXIDO, F, pop, type P } from "./comun";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Num: React.FC<{ y: number; t: string; s?: number; color?: string; k: number }> = ({ y, t, s = 150, color = "#fff", k }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top: y, width: 1080, textAlign: "center", transform: `scale(${pop(k)})`, fontFamily: F, fontWeight: 900, fontSize: s, color, WebkitTextStroke: `11px ${T}`, paintOrder: "stroke" }}>{t}</div>
);
/** Puntos 1 · 2 · 3 (el actual en amarillo). */
const Pips: React.FC<{ n: number; t: string; k: number }> = ({ n, t, k }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top: 440, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(k)})` }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12, background: "#F7F1E1", border: `7px solid ${T}`, borderRadius: 40, padding: "8px 24px" }}>
      {[1, 2, 3].map((i) => <div key={i} style={{ width: 38, height: 38, borderRadius: 19, border: `5px solid ${T}`, background: i < n ? VERDE : i === n ? "#F2C14E" : "#fff" }} />)}
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 44, color: T, marginLeft: 8, whiteSpace: "nowrap" }}>{t}</div>
    </div>
  </div>
);

export const KGrieta2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fU = pal("UIAA") ?? Math.round(d * 0.25), fG = pal("grieta") ?? Math.round(d * 0.55), fV = pal("ver.") ?? Math.round(d * 0.9);
  return (
    <>
      <Roca tono="#EADFC8"><PernoCorte x={150} y={960} s={1.75} g={(f - fG + 6) / 40} /></Roca>
      <Chip t={f >= fU - 2 ? "UIAA · INFORME PRELIMINAR" : "AÚN SE INVESTIGA"} k={f + 6} top={470} tam={52} />
      {f >= fG - 4 && <Pill t="CORROSIÓN BAJO TENSIÓN" top={1380} k={f - fG + 4} tam={54} />}
      {f >= fV - 4 && <Pill t="ESQUEMA: CASI NO SE VE" top={1520} k={f - fV + 4} neutro tam={50} />}
    </>
  );
};

/** «No fue solo la edad»: 2002 y, alrededor, material · colocación · aire del mar. */
const Icono: React.FC<{ x: number; y: number; k: number; t: string; children: React.ReactNode }> = ({ x, y, k, t, children }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${pop(k)})`}>
    <circle r={150} fill="#fff" stroke={T} strokeWidth={9} />
    {children}
    <text y={210} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={48} fill={T}>{t}</text>
  </g>
);
export const KEdad: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fE = pal("edad:") ?? pal("edad") ?? Math.round(d * 0.3), fMa = pal("material,") ?? Math.round(d * 0.5), fC = pal("colocó") ?? Math.round(d * 0.7), fMar = pal("mar.") ?? Math.round(d * 0.9);
  return (
    <AbsoluteFill style={{ background: "#EEE6D2" }}>
      <Num y={520} t="2002" s={170} color={T} k={f + 6} />
      {f >= fE - 2 && <Num y={720} t="NO SOLO LA EDAD" s={64} color={ROJO} k={f - fE + 2} />}
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Icono x={220} y={1180} k={f - fMa + 4} t="MATERIAL"><rect x={-90} y={-14} width={180} height={28} rx={8} fill="#C9D1D8" stroke={T} strokeWidth={7} /><rect x={-110} y={-60} width={36} height={120} rx={10} fill="#C9D1D8" stroke={T} strokeWidth={7} /></Icono>
        <Icono x={540} y={1460} k={f - fC + 4} t="COLOCACIÓN"><path d="M-80 40 L60 -50 L90 -20 L-50 70 Z" fill="#E2A33A" stroke={T} strokeWidth={7} /><rect x={50} y={-80} width={70} height={50} rx={10} fill="#3A4150" stroke={T} strokeWidth={7} /></Icono>
        <Icono x={860} y={1180} k={f - fMar + 4} t="AIRE DEL MAR">{[-40, 0, 40].map((y) => <path key={y} d={`M-90 ${y} q30 -24 60 0 t60 0 t60 0`} stroke="#3E8FC2" strokeWidth={12} fill="none" strokeLinecap="round" />)}</Icono>
      </svg>
    </AbsoluteFill>
  );
};

/** Casi 400 vías con titanio (contador) · lo pagan con donaciones · «si vas, échales una mano». */
export const KTitanio: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("cuatrocientas,") ?? Math.round(d * 0.5), fD = pal("donaciones.") ?? Math.round(d * 0.75), fM = d + 99;
  const n = Math.round(interpolate(f, [0, fT], [0, 383], cl));
  return (
    <AbsoluteFill style={{ background: "#E6EEF3" }}>
      <Chip t="REBOLT KALYMNOS · VOLUNTARIOS" k={f + 6} top={470} tam={46} />
      <Num y={620} t={`${n}`} s={230} color="#fff" k={f + 6} />
      <Num y={910} t="VÍAS REEQUIPADAS" s={64} color={T} k={f + 2} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {f >= fD - 6 && <g transform={`translate(540 1290) scale(${pop(f - fD + 6)})`}>
          <path d="M0 60 C-140 -40 -110 -150 -40 -150 C-10 -150 0 -120 0 -110 C0 -120 10 -150 40 -150 C110 -150 140 -40 0 60 Z" fill={ROJO} stroke={T} strokeWidth={9} />
          <text y={150} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill={T}>CON DONACIONES</text>
        </g>}
      </svg>
      {f >= fM - 6 && <Pill t="SI VAS, ÉCHALES UNA MANO" top={1560} k={f - fM + 6} ok tam={54} />}
    </AbsoluteFill>
  );
};

/** 1 · el óxido no te dice si aguanta: una reunión oxidada y otra brillante con la grieta dentro (lupa). */
export const KL1: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fO = pal("óxido") ?? Math.round(d * 0.45), fA = pal("aguanta.") ?? Math.round(d * 0.85);
  return (
    <>
      <Roca tono="#E9E2D0">
        <g transform="translate(-260 0)"><Reunion2 cx={540} cy={860} sep={230} r={62} mal={0.9} f={f} /></g>
        <g transform="translate(260 0)"><Reunion2 cx={540} cy={860} sep={230} r={62} f={f} /></g>
      </Roca>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <text x={280} y={1040} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill={OXIDO}>CON ÓXIDO</text>
        <text x={800} y={1040} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={46} fill={T}>SIN ÓXIDO</text>
        {f >= fO && <><text x={280} y={1250} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={70} fill={T}>?</text></>}
        {f >= fO + 6 && <g transform={`translate(800 1260) scale(${Math.min(1, (f - fO - 6) / 6)})`}><circle r={150} fill="#EADFC8" stroke={T} strokeWidth={12} /><g transform="scale(0.42) translate(-220 0)"><PernoCorte x={0} y={0} g={1} /></g></g>}
      </svg>
      <Pips n={1} t="EL ÓXIDO" k={f + 6} />
      {f >= fA - 4 && <Pill t="NO TE DICE SI AGUANTA" top={1560} k={f - fA + 4} tam={56} />}
    </>
  );
};

/** 2 · la edad, sola, tampoco: dos reuniones con año y un «?» en las dos. */
export const KL2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("tampoco.") ?? Math.round(d * 0.75);
  return (
    <>
      <Roca tono="#E9E2D0">
        <g transform="translate(-260 0)"><Reunion2 cx={540} cy={860} sep={230} r={62} f={f} /></g>
        <g transform="translate(260 0)"><Reunion2 cx={540} cy={860} sep={230} r={62} f={f} /></g>
      </Roca>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[[280, "2002"], [800, "2016"]].map(([x, y], i) => <g key={i} transform={`translate(${x} 1080) scale(${pop(f + 4 - i * 6)})`}><rect x={-120} y={-50} width={240} height={100} rx={24} fill="#fff" stroke={T} strokeWidth={8} /><text y={22} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill={T}>{y}</text></g>)}
        {f >= fT - 6 && [280, 800].map((x) => <text key={x} x={x} y={1300} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={120} fill={ROJO} transform={`translate(${x} 1260) scale(${pop(f - fT + 6)}) translate(${-x} -1260)`}>?</text>)}
      </svg>
      <Pips n={2} t="LA EDAD" k={f + 6} />
      {f >= fT - 4 && <Pill t="SOLA, TAMPOCO" top={1560} k={f - fT + 4} tam={58} />}
    </>
  );
};

/** 3 · mira material y reequipamiento; si dudas, otra vía y avisa. */
export const KL3: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fR = pal("reequiparon.") ?? Math.round(d * 0.45), fD = pal("dudas,") ?? Math.round(d * 0.65), fAv = pal("avisa.") ?? Math.round(d * 0.92);
  return (
    <>
      <Roca tono="#E9E2D0" />
      <div style={{ position: "absolute", left: 140, top: 640, width: 800, background: "#fff", border: `9px solid ${T}`, borderRadius: 36, padding: "34px 40px", transform: `scale(${pop(f + 2)})` }}>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 40, color: "#4C566A" }}>GUÍA · TU VÍA</div>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 56, color: T, marginTop: 14 }}>Material: <span style={{ color: VERDE }}>titanio</span></div>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 56, color: T, opacity: f >= fR - 6 ? 1 : 0.25 }}>Reequipada: <span style={{ color: VERDE }}>2024</span></div>
      </div>
      {f >= fD - 2 && <Pill t="¿DUDAS? OTRA VÍA" top={1160} k={f - fD + 2} ok tam={60} />}
      {f >= fAv - 6 && <Pill t="Y AVISA" top={1300} k={f - fAv + 6} neutro tam={60} />}
      <Pips n={3} t="MATERIAL Y REEQUIPAMIENTO" k={f + 6} />
    </>
  );
};
void Tick;

/** «El óxido se ve. Las grietas internas, no necesariamente»: reunión oxidada (SE VE) y reunión brillante con la grieta en lupa (NO SE VE). */
export const KVe: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fO = pal("óxido") ?? 4, fG = pal("grietas") ?? Math.round(d * 0.5);
  return (
    <>
      <Roca tono="#E9E2D0">
        <g transform="translate(-260 0)"><Reunion2 cx={540} cy={860} sep={230} r={62} mal={0.9} f={f} /></g>
        {f >= fG - 6 && <g transform="translate(260 0)"><Reunion2 cx={540} cy={860} sep={230} r={62} f={f} /></g>}
      </Roca>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {f >= fO - 2 && <text x={280} y={1040} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={56} fill={OXIDO} transform={`translate(280 1020) scale(${pop(f - fO + 2)}) translate(-280 -1020)`}>SE VE</text>}
        {f >= fG && <><text x={800} y={1040} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={56} fill={ROJO}>NO SE VE</text>
          <g transform={`translate(800 1260) scale(${Math.min(1, (f - fG) / 6)})`}><circle r={160} fill="#EADFC8" stroke={T} strokeWidth={12} /><g transform="scale(0.45) translate(-220 0)"><PernoCorte x={0} y={0} g={Math.min(1, (f - fG) / 20)} /></g></g></>}
      </svg>
    </>
  );
};

/** 2 · no mires solo cuándo se equipó: la guía con «Equipada 2002» y «Reequipada 2024 · titanio». */
export const KT2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fE = pal("equipó.") ?? Math.round(d * 0.3), fR = pal("reequipó.") ?? Math.round(d * 0.85), fMa = pal("material") ?? Math.round(d * 0.7);
  return (
    <>
      <Roca tono="#E9E2D0" />
      <div style={{ position: "absolute", left: 120, top: 660, width: 840, background: "#fff", border: `9px solid ${T}`, borderRadius: 36, padding: "34px 40px", transform: `scale(${pop(f + 2)})` }}>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 40, color: "#4C566A" }}>GUÍA · TU VÍA</div>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 58, color: T, marginTop: 14, opacity: f >= fE - 6 ? 1 : 0.3 }}>Equipada: 2002 {f >= fE && <span style={{ color: ROJO }}>✕ no basta</span>}</div>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 58, color: T, opacity: f >= fMa - 6 ? 1 : 0.15 }}>Reequipada: <span style={{ color: VERDE }}>2024</span></div>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 58, color: T, opacity: f >= fMa - 2 ? 1 : 0.15 }}>Material: <span style={{ color: VERDE }}>titanio</span> {f >= fR - 4 && <span style={{ color: VERDE }}>✓</span>}</div>
      </div>
      <Pips n={2} t="REEQUIPADA: CUÁNDO Y CON QUÉ" k={f + 6} />
    </>
  );
};
