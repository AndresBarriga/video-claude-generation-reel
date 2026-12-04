// E92 v2 · las cuatro comprobaciones: dos puntos del arnés, cinco pares, un palmo de cola y mirarse el nudo arriba; cierre.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Persona, Asegurador, Soga, Reunion, Lupa, OchoGrande, OchoReal, paresReal, CuerdaGrande, Expres, POSE, accEscalar, nudo, mix, REPARTO } from "../../piezas/kit";
import { Pared, Chip, Pill, COL, F, T, ROJO, VERDE, VIA, XA, AP, ANCLA, IRENE, DANI, cl, pop, puntoOcho, type P } from "./comun";
import { NudoMini } from "./Inicio";

/** Indicador de 4 pasos; el 4.º es «?» hasta que llega. */
export const Paso4: React.FC<{ n: number; t: string; k: number; top?: number }> = ({ n, t, k, top = 440 }) => {
  const e = pop(k);
  return e <= 0 ? null : (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${e})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, background: COL.crema, border: `7px solid ${T}`, borderRadius: 40, padding: "8px 24px" }}>
        {[1, 2, 3, 4].map((i) => <div key={i} style={{ width: 38, height: 38, borderRadius: 19, border: `5px solid ${T}`, background: i < n ? VERDE : i === n ? COL.amarillo : "#fff", fontFamily: F, fontWeight: 900, fontSize: 24, display: "flex", alignItems: "center", justifyContent: "center", color: T }}>{i === 4 && n < 4 ? "?" : ""}</div>)}
        {t && <div style={{ fontFamily: F, fontWeight: 900, fontSize: 44, color: T, marginLeft: 8, whiteSpace: "nowrap" }}>{t}</div>}
      </div>
    </div>
  );
};

const Marca: React.FC<{ x: number; y: number; ok: boolean; k: number; s?: number }> = ({ x, y, ok, k, s = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${pop(k) * s})`}>
    <circle r={52} fill={ok ? VERDE : ROJO} stroke={T} strokeWidth={8} />
    <path d={ok ? "M-24 2 L-6 20 L26 -18" : "M-20 -20 L20 20 M20 -20 L-20 20"} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);

/** Arnés de frente (como en la foto de referencia): cinturón, punto de arriba, punto de abajo (puente de las perneras),
 *  anillo central en rojo a un lado; el ocho terminado cuelga debajo con su lazo pasando por los dos puntos. */
const PX = 533, PU = 800, PD = 980;
const Arnes: React.FC<{ g: number }> = ({ g }) => (
  <g>
    {/* cinturón con hebilla, como en la foto: punto de arriba integrado en el cinturón */}
    <path d="M60 700 Q540 640 1020 700 L1020 790 Q540 730 60 790 Z" fill="#2B3039" stroke={T} strokeWidth={10} />
    <rect x={760} y={690} width={90} height={70} rx={10} fill="none" stroke="#9AA3AE" strokeWidth={12} />
    <path d={`M${PX - 60} 760 Q${PX} ${PU + 40} ${PX + 60} 760`} fill="none" stroke="#2B3039" strokeWidth={40} />
    {/* perneras saliendo del punto de abajo */}
    {[220, 860].map((x) => <path key={x} d={`M${PX} ${PD + 30} Q${(x + PX) / 2} ${PD + 120} ${x} 1420`} stroke="#2B3039" strokeWidth={50} fill="none" strokeLinecap="round" />)}
    {/* anillo central (rojo) a un lado */}
    <ellipse cx={PX - 150} cy={(PU + PD) / 2 + 10} rx={48} ry={(PD - PU) / 2 + 30} fill="none" stroke="#C0392B" strokeWidth={24} />
    <OchoReal x={PX + 22} y={PD + 330 - 160 * (1 - g)} s={0.78} rot={180} repaso={1} bucle banda={false} lazo={330} arriba={500} cola={150} />
    {/* punto de abajo: lazo blanco acolchado por delante de la cuerda */}
    <path d={`M${PX - 66} ${PD - 50} L${PX - 66} ${PD + 10} Q${PX} ${PD + 60} ${PX + 66} ${PD + 10} L${PX + 66} ${PD - 50}`} fill="none" stroke={T} strokeWidth={44} strokeLinecap="round" />
    <path d={`M${PX - 66} ${PD - 50} L${PX - 66} ${PD + 10} Q${PX} ${PD + 60} ${PX + 66} ${PD + 10} L${PX + 66} ${PD - 50}`} fill="none" stroke="#EEF0F2" strokeWidth={30} strokeLinecap="round" />
    <path d={`M${PX - 64} ${PU + 10} Q${PX} ${PU + 46} ${PX + 64} ${PU + 10}`} fill="none" stroke="#2B3039" strokeWidth={30} strokeLinecap="round" />
  </g>
);

export const NPuntos: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fU = pal("Una:") ?? Math.round(d * 0.45), fP = pal("puntos") ?? Math.round(d * 0.65), fC = pal("central.") ?? Math.round(d * 0.9);
  if (f < fU - 2) {
    const fC4 = pal("cuarta") ?? Math.round(d * 0.2);
    return (
      <AbsoluteFill style={{ background: COL.crema }}>
        <div style={{ position: "absolute", top: 760, left: 0, right: 0, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 130, color: T, transform: `scale(${pop(f + 4)})` }}>4 COSAS</div>
        <Paso4 n={1} t="" k={f + 6} top={980} />
        {f >= fC4 - 2 && <Pill t="LA 4.ª: LA DE LYNN HILL" top={1160} k={f - fC4 + 2} neutro tam={56} />}
      </AbsoluteFill>
    );
  }
  const g = interpolate(f, [fU, fP + 10], [0, 1], cl);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#F3EFD9, #E3D7B6)" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Arnes g={g} />
        {f >= fP + 8 && <><Marca x={720} y={PU} ok k={f - fP - 8} s={0.8} /><Marca x={720} y={PD} ok k={f - fP - 12} s={0.8} /></>}
        {f >= fC - 6 && <Marca x={PX - 250} y={(PU + PD) / 2} ok={false} k={f - fC + 6} s={0.9} />}
      </svg>
      <Paso4 n={1} t="LOS DOS PUNTOS" k={f - fU + 8} />
      {f >= fC - 6 && <Pill t="NUNCA POR EL ANILLO CENTRAL" top={1620} k={f - fC + 6} tam={52} />}
    </AbsoluteFill>
  );
};

/** Cinco pares del ocho terminado, numerados. Posiciones a lo largo del recorrido del ocho. */
const TS = [0.06, 0.22, 0.42, 0.6, 0.86];
export const NPares: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fP = pal("pares.") ?? Math.round(d * 0.25), fC = pal("cinco,") ?? Math.round(d * 0.75), fPa = pal("paralelos.") ?? Math.round(d * 0.9);
  const K = { x: 540, y: 1080, s: 1.55 };
  const n = f < fP ? 0 : Math.min(5, 1 + Math.floor(((f - fP) / Math.max(1, fC - fP)) * 5));
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#F3EFD9, #E3D7B6)" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <OchoReal x={K.x} y={K.y} s={K.s} repaso={1} arriba={300} />
        {paresReal().slice(0, n).map((q, i) => { const x = K.x + K.s * q.x, y = K.y + K.s * q.y; return (
          <g key={i} transform={`translate(${x} ${y}) scale(${pop(f - fP - i * ((fC - fP) / 5) + 2)})`}><circle r={44} fill={COL.amarillo} stroke={T} strokeWidth={8} /><text y={18} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={52} fill={T}>{i + 1}</text></g>); })}
      </svg>
      <Paso4 n={2} t="CUENTA LOS PARES" k={f + 6} />
      {f >= fPa - 4 && <Pill t="5 PARES, PARALELOS ✓" top={1640} k={f - fPa + 4} ok tam={56} />}
    </AbsoluteFill>
  );
};

export const NCola: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fCo = pal("cola.") ?? Math.round(d * 0.3), fCu = pal("centímetros") ?? Math.round(d * 0.55), fH = pal("pasado.") ?? Math.round(d * 0.9);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#F3EFD9, #E3D7B6)" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g opacity={f >= fCo - 4 ? 1 : 0.3}>
          <OchoReal x={290} y={1100} s={0.8} repaso={1} cola={230} arriba={300} />
          <text x={60} y={720} fontFamily={F} fontWeight={900} fontSize={46} fill={VERDE}>UN PALMO</text>
          <Marca x={290} y={1560} ok k={f - fCo + 2} s={0.9} />
        </g>
        {f >= fCu - 4 && <g>
          <OchoReal x={790} y={1100} s={0.8} repaso={1} cola={28} arriba={300} />
          <text x={640} y={760} fontFamily={F} fontWeight={900} fontSize={46} fill={ROJO}>4 CM</text>
          <Marca x={790} y={1560} ok={false} k={f - fCu + 4} s={0.9} />
        </g>}
      </svg>
      <Paso4 n={3} t="UN PALMO DE COLA" k={f + 6} />
      {f >= fH - 4 && <Pill t="SE PUEDE DESHACER AL CAER" top={1690} k={f - fH + 4} tam={50} />}
    </AbsoluteFill>
  );
};

const Cintas: React.FC = () => <g>{[0, 1, 2, 3].map((i) => <Expres key={i} x={VIA.xF(VIA.chapas[i])} y={VIA.chapas[i]} />)}</g>;
export const NArriba: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("arriba,") ?? Math.round(d * 0.4), fN = pal("nudo.") ?? Math.round(d * 0.85);
  const top = { x: VIA.hipX(ANCLA.y + 190), y: ANCLA.y + 190 };
  const mira = interpolate(f, [fA, fA + 12], [0, 1], cl);
  return (
    <>
      <Pared cx={top.x - 150} cy={top.y + 80} z={1.25}>
        <Cintas />
        <Reunion x={ANCLA.x} y={ANCLA.y} />
        <Soga pts={[AP, ...[0, 1, 2, 3].map((i) => VIA.mos(i)), ANCLA, { ...nudo(top), sag: 10 }]} />
        <Persona p={top} ang={{ ...mix(POSE.agarre, POSE.reposo, 0.4), cabeza: 30 * mira }} aspecto={REPARTO.ase} cara="serio" />
      </Pared>
      <Paso4 n={4} t="LA DE LYNN HILL" k={f + 6} />
      {f >= fA - 2 && <Lupa x={300} y={1250} r={210} fondo="#F3EFD9" k={(f - fA + 2) / 6}><NudoMini repaso={1} /></Lupa>}
      {f >= fN - 4 && <Pill t="ANTES DE QUE TE BAJEN ✓" top={1560} k={f - fN + 4} ok tam={54} />}
    </>
  );
};

export const NCierre2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("Mándaselo") ?? 2, fE = pal("escalador.") ?? Math.round(d * 0.85);
  const hip = { x: VIA.xF(VIA.pie) - 150, y: VIA.pie };
  return (
    <>
      <Pared cx={XA + 230} cy={VIA.pie - 420} z={1.2}>
        <Asegurador via={VIA} x={XA} aspecto={DANI} cuerda={false} cara="normal" alza={0.3} comba={0.1} />
        <Soga pts={[AP, { ...nudo(hip), sag: 60 }]} />
        <Persona p={hip} ang={POSE.pie} aspecto={IRENE} cara="normal" />
      </Pared>
      <Lupa x={760} y={1020} r={200} fondo="#F3EFD9" k={(f - 4) / 6}><NudoMini repaso={1} /></Lupa>
      {f >= fE - 6 && <Marca2 k={f - fE + 6} />}
      <Pill t="MIRAD EL NUDO DEL ESCALADOR" top={470} k={f - fM + 6} neutro tam={50} />
      <div style={{ position: "absolute", top: 1560, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: Math.min(1, (f - fM + 2) / 6) }}><div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 46, color: "#fff", background: "rgba(5,11,20,.86)", borderRadius: 40, padding: "14px 36px" }}>Mándaselo a tu compañero</div></div>
    </>
  );
};
const Marca2: React.FC<{ k: number }> = ({ k }) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Marca x={900} y={880} ok k={k} /></svg>;
void accEscalar; void Chip; void OchoGrande; void CuerdaGrande; void puntoOcho; void TS;
