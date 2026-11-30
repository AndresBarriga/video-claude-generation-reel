// E85 · escenas 1-2. Gancho: Irene baja, las barras SUELO/CUERDA cuentan; en la lupa el cabo corre hacia el grigri.
// Se acaba: plano 1 = empieza a caer (sale por abajo); plano 2 = el suelo, entra por arriba, golpe, KO (ojos en X, pierna al revés).
// Hecha: rebobina hasta la reunión.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { POSE, mix, Polvo, Lupa, Chip, G, kSuelo, type Angulos } from "../../piezas/kit";
import { Bajada, Barras, GrigriCabo, VL, XA, ANCLA, V, FIN_M, yDe, bajando, golpe, Grande, COL, ROJO, type P } from "./comun";

/** Postura KO en el suelo (tumbada boca arriba con una pierna al revés). */
export const KO: Angulos = { torso: 0, cabeza: 14, brazoA: [160, 60], brazoB: [-150, -40], piernaA: [12, 4], piernaB: [-70, 150] };
const XC = 580; // x de la caída (cadera)

/** Datos del gancho a partir del fotograma de «tres». */
export const tiempos = (fT: number) => ({ fFin: fT + Math.round(3 / V) });
/** Metros al suelo: baja despacio hasta «tres» (marca 10 m) y luego deprisa. */
export const m0 = (f: number, fT: number) => (f < fT ? FIN_M + 3 + 0.022 * (fT - f) : FIN_M + 3 - V * (f - fT));

const zk = (j: number) => (j < 2 ? 0 : 1 - Math.pow(1 - Math.min(1, (j - 2) / 10), 3));
/** Plano del suelo tras el golpe (también abre «Hecha»). j = fotogramas desde el golpe. */
export const Tierra: React.FC<{ j: number; y?: number; ang?: Angulos }> = ({ j, y, ang }) => {
  const ko = j >= 0, yy = ko ? VL.suelo - 52 : y!;
  return (
    <Bajada cx={560 + (XC - 130 - 560) * zk(j)} cy={VL.suelo - 560 + 330 * zk(j)} z={1.05 + 1.0 * zk(j)} sh={golpe(j, 0, 26)} p={{ x: XC, y: yy }} ang={ko ? KO : ang!} rot={ko ? -84 : 0} cara={ko ? "ko" : "miedo"} sinCuerda
      aseg={{ cara: "miedo", hacia: { x: XC, y: yy }, comba: 0.5, alza: ko ? 0 : 1, cuerda: false }}>
      <Polvo x={XC} k={j} suelo={VL.suelo} />
      {ko && j > 3 && [0, 1, 2].map((i) => { const a = j / 5 + (i * 2 * Math.PI) / 3; return <path key={i} transform={`translate(${XC - 140 + Math.cos(a) * 70} ${VL.suelo - 170 + Math.sin(a) * 22}) scale(${0.8 + 0.2 * Math.sin(a)})`} d="M0 -20 L6 -6 L21 -6 L9 3 L13 18 L0 9 L-13 18 L-9 3 L-21 -6 L-6 -6 Z" fill="#FFD24A" stroke="#050B14" strokeWidth={4} />; })}
    </Bajada>
  );
};

export const DGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("tres") ?? Math.round(d * 0.45), { fFin } = tiempos(fT);
  const kI = kSuelo(VL, yDe(FIN_M)), fB = fFin + 14, fG = fFin + Math.ceil(kI);
  if (f < fFin) {
    const m = m0(f, fT), a = bajando(m, f / 40), cuerda = m - FIN_M;
    return (
      <>
        <Bajada cx={560} cy={a.p.y + 120} z={1.25} p={a.p} ang={a.ang} cara={cuerda < 1.2 ? "miedo" : "normal"} aseg={{ hacia: VL.mos(0) }} />
        <Barras sueloM={m} cuerdaM={cuerda} k={f + 12} />
        <Lupa x={300} y={1300} r={210} fondo="#DDE7F1" k={(f - 4) / 8}>
          <g transform="scale(0.55) translate(0 -60)"><GrigriCabo cabo={cuerda * 95} corre={f * 30} /></g>
        </Lupa>
        {cuerda < 1.2 && <Grande t="¡SE ACABA!" top={1560} k={f - (fFin - 16)} tam={64} fondo={ROJO} color="#fff" />}
      </>
    );
  }
  const k = f - fFin;
  if (f < fB) {
    // plano 1: se suelta. La cámara se queda; ella cae y sale por abajo. En la lupa el extremo sale disparado.
    const p0 = bajando(FIN_M).p, y = p0.y + G * k * k;
    return (
      <>
        <Bajada cx={560} cy={p0.y + 120} z={1.25} sh={k < 6 ? Math.sin(k * 2.4) * 8 : 0} p={{ x: p0.x - k * 2, y }} ang={mix(bajando(FIN_M).ang, POSE.cae, Math.min(1, k / 5))} cara="miedo" suelta={Math.min(1, k / 10)} />
        <Barras sueloM={FIN_M} cuerdaM={0} k={20} />
        <Lupa x={300} y={1300} r={210} fondo="#F6D9D2" k={1}>
          <g transform="scale(0.55) translate(0 -60)"><GrigriCabo cabo={-k * 22} corre={fFin * 30} /></g>
        </Lupa>
      </>
    );
  }
  // plano 2: el suelo. Entra por arriba, golpe y KO.
  const p0 = bajando(FIN_M).p, y = Math.min(VL.pie, p0.y + G * k * k);
  return <Tierra j={f - fG} y={y} ang={mix(POSE.cae, POSE.caeRecogida ?? POSE.cae, Math.min(1, (k - 14) / 10))} />;
};

export const DHecha: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fH = pal("hecha.") ?? 24, r0 = 6, r1 = 20;
  if (f < r0) return <Tierra j={40 + f} />;
  const t = interpolate(f, [r0, r1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arriba = { ...bajando(15.0), }, cy = interpolate(t, [0, 1], [VL.suelo - 560, ANCLA.y + 260]);
  const p = t < 1 ? { x: XC + (arriba.p.x - XC) * t, y: VL.suelo - 52 + (arriba.p.y - VL.suelo + 52) * t } : arriba.p;
  return (
    <>
      <Bajada cx={560} cy={cy} z={1.05 + 0.25 * t} p={p} ang={t < 1 ? mix(KO, arriba.ang, t) : arriba.ang} rot={-84 * (1 - t)} cara={t < 1 ? "miedo" : "alivio"} aseg={{ hacia: VL.mos(0) }} />
      {t < 1 && <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(0deg, rgba(255,255,255,.18) 0 6px, transparent 6px 22px)" }} />}
      <Chip texto="◀◀ REBOBINA" top={1380} k={(f - r0) / 4 * (t < 1 ? 1 : 0)} tam={58} />
      <Grande t="VÍA HECHA ✓" top={1380} k={f - fH + 2} tam={66} fondo={COL.verde} color="#fff" />
      {void XA}
    </>
  );
};
