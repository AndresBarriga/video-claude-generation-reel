// E91 v4 · escenas en la pared de Kalymnos (caliza gris-naranja junto al mar): el gancho con los tres seguros que saltan,
// «bajaba como todos», la reunión que por fuera parece normal, «1 de cada 4» y el cierre.
import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame } from "remotion";
import { crearVia, PERFILES, Plano, aparato, Reunion, Persona, Asegurador, Soga, Expres, Destello, Polvo, Lupa, caeCuerda, caeSuelo, distCaida, nudo, POSE, mix, REPARTO, type Via } from "../../piezas/kit";
import { Chip, Pill, T, ROJO, VERDE, F, pop, type P } from "./comun";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const VIA: Via = crearVia({ perfil: PERFILES.vertical, metros: [3, 6, 9, 12] });
export const XA = VIA.xF(VIA.pie) - 520;
export const AP = aparato(VIA, XA);
export const ANCLA = { x: VIA.xF(VIA.aM(14)) - 8, y: VIA.aM(14) };
const P0 = { x: VIA.hipX(ANCLA.y + 190), y: ANCLA.y + 190 };
const FILTRO = "saturate(0.95) brightness(1.04) sepia(0.12) hue-rotate(-4deg)";

/** Fondo de Kalymnos: cielo claro, el Egeo y la isla de Telendos al fondo. */
export const FondoMar: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const px = (cx - 600) * 0.2, py = (cy - 2000) * 0.1, s = 1 + (z - 1) * 0.2;
  return (
    <g>
      <defs><linearGradient id="e91-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FC4EC" /><stop offset="1" stopColor="#E4F3F8" /></linearGradient></defs>
      <rect x={-800} y={-600} width={2800} height={3400} fill="url(#e91-cielo)" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        <path d="M-200 1130 Q100 900 380 960 Q620 1010 780 1130 Z" fill="#B9A992" />
        <path d="M-700 1130 L1700 1130 L1700 2600 L-700 2600 Z" fill="#3E8FC2" />
        {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M${-600 + random(`ox${i}`) * 2200} ${1170 + random(`oy${i}`) * 300} q30 -10 60 0`} stroke="#9CCFEA" strokeWidth={6} fill="none" opacity={0.7} />)}
      </g>
    </g>
  );
};
export const Muro: React.FC<{ cx: number; cy: number; z: number; sh?: number; children?: React.ReactNode }> = ({ cx, cy, z, sh, children }) => (
  <AbsoluteFill style={{ filter: FILTRO }}>
    <Plano via={VIA} cx={cx} cy={cy} z={z} sh={sh} decorado="roca" cintas={false} fondo={<FondoMar cx={cx} cy={cy} z={z} />}>{children}</Plano>
  </AbsoluteFill>
);
const Seg: React.FC<{ i: number }> = ({ i }) => <g><circle cx={VIA.xF(VIA.chapas[i]) + 4} cy={VIA.chapas[i]} r={11} fill="#B8C0C8" stroke={T} strokeWidth={4} /></g>;
const Ase: React.FC<{ alza?: number; cara?: any }> = ({ alza = 0.8, cara = "normal" }) => <Asegurador via={VIA} x={XA} aspecto={REPARTO.el} cuerda={false} cara={cara} alza={alza} comba={0.1} />;

/** Contador de seguros rotos (1·2 = la reunión, 3 = el siguiente). */
const Rotos: React.FC<{ n: number; k: number }> = ({ n, k }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top: 440, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(k)})` }}>
    <div style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(5,11,20,.86)", borderRadius: 40, padding: "10px 28px" }}>
      <div style={{ fontFamily: F, fontWeight: 900, fontSize: 44, color: "#fff", marginRight: 6 }}>SEGUROS ROTOS</div>
      {[1, 2, 3].map((i) => <div key={i} style={{ width: 50, height: 50, borderRadius: 12, border: "5px solid #fff", background: i <= n ? ROJO : "transparent", color: "#fff", fontFamily: F, fontWeight: 900, fontSize: 30, display: "flex", alignItems: "center", justifyContent: "center" }}>{i <= n ? "✕" : ""}</div>)}
    </div>
  </div>
);

/** GANCHO: bajando desde la reunión → salta la reunión → cae → salta el siguiente seguro → cae hasta la repisa. */
export const KCae: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fR = pal("rompieron") ?? 10, fS = pal("siguiente,") ?? pal("siguiente") ?? Math.round(d * 0.45), fM = pal("murió.") ?? Math.round(d * 0.8);
  const baja = interpolate(f, [0, fR], [0, 60], cl), pA = { x: P0.x, y: P0.y + baja };
  // 1.ª caída hasta que tensa en el seguro de 9 m, a cámara ajustada para que tense justo antes de «el siguiente»
  const dC = distCaida(VIA, pA, 2, 0.3), kT = Math.sqrt(dC / 1.3), esc = Math.min(1, kT / Math.max(1, fS - fR - 14));
  const k1 = (f - fR) * esc, c1 = caeCuerda(Math.max(0, k1), pA, POSE.colgado, { d: dC, ancla: VIA.mos(2) });
  const cS = caeCuerda(Math.max(0, (fS - fR) * esc), pA, POSE.colgado, { d: dC, ancla: VIA.mos(2) });
  const yS = Math.min(cS.y, VIA.pie - 200);
  const k2 = f - fS, c2 = caeSuelo(VIA, Math.max(0, k2), { x: cS.x, y: yS }, cS.ang, cS.x - 60);
  const fase = f < fR ? 0 : f < fS ? 1 : 2;
  const p = fase === 0 ? pA : fase === 1 ? c1 : c2, ang = fase === 0 ? POSE.colgado : fase === 1 ? c1.ang : c2.ang, rot = fase === 2 ? c2.rot : 0;
  const posado = fase === 2 && c2.j >= 0;
  const cuerda = fase === 0 ? [AP, VIA.mos(0), VIA.mos(1), VIA.mos(2), ANCLA, { ...nudo(p), sag: 8 }] : fase === 1 ? [AP, VIA.mos(0), VIA.mos(1), VIA.mos(2), { ...nudo(p), sag: 30 }] : [AP, VIA.mos(0), VIA.mos(1), { ...nudo(p), sag: 120 }];
  const cy = fase === 0 ? ANCLA.y + 330 : interpolate(p.y, [ANCLA.y, VIA.pie], [ANCLA.y + 330, VIA.pie - 420], cl);
  const sh = (f >= fR && f < fR + 8) || (f >= fS && f < fS + 8) ? Math.sin(f * 2.7) * 12 : posado && c2.j < 8 ? Math.sin(c2.j * 2.4) * 10 : 0;
  const placa = (k: number, dx: number) => k < 0 ? null : <rect x={ANCLA.x + dx + k * dx * 0.12} y={ANCLA.y - 120 + 1.6 * k * k} width={26} height={40} rx={6} fill="#B8C0C8" stroke={T} strokeWidth={4} transform={`rotate(${k * 18} ${ANCLA.x + dx} ${ANCLA.y - 100 + 1.6 * k * k})`} />;
  const m1 = VIA.mos(2);
  return (
    <>
      <Muro cx={p.x - 120} cy={cy} z={0.85} sh={sh}>
        {[0, 1, 2, 3].map((i) => <Seg key={i} i={i} />)}
        <Expres x={VIA.xF(VIA.chapas[0])} y={VIA.chapas[0]} /><Expres x={VIA.xF(VIA.chapas[1])} y={VIA.chapas[1]} />
        {fase < 2 ? <Expres x={VIA.xF(VIA.chapas[2])} y={VIA.chapas[2]} /> : <g transform={`translate(${-k2 * 2} ${1.6 * k2 * k2}) rotate(${k2 * 14} ${m1.x} ${m1.y})`}><Expres x={VIA.xF(VIA.chapas[2])} y={VIA.chapas[2]} /></g>}
        {fase === 0 ? <Reunion x={ANCLA.x} y={ANCLA.y} /> : <>{placa(k1, -20)}{placa(k1 - 2, 30)}<circle cx={ANCLA.x - 6} cy={ANCLA.y - 150} r={7} fill={T} /><circle cx={ANCLA.x + 44} cy={ANCLA.y - 96} r={7} fill={T} /></>}
        <Destello x={ANCLA.x} y={ANCLA.y - 110} k={f - fR} r={90} />
        <Destello x={m1.x} y={m1.y} k={f - fS} r={80} />
        <Ase alza={fase === 1 && c1.j >= 0 ? 1.4 : 0.8} cara={fase > 0 ? "miedo" : "normal"} />
        <Soga pts={cuerda} />
        <g opacity={posado ? Math.max(0.25, 1 - c2.j / 10) : 1}><Persona p={p} ang={ang} rot={rot} aspecto={REPARTO.ase} cara={fase > 0 ? "miedo" : "normal"} /></g>
        <Polvo x={p.x} k={posado ? c2.j : -1} suelo={VIA.suelo} />
      </Muro>
      <Rotos n={f < fR ? 0 : f < fS ? 2 : 3} k={f - fR + 4} />
      {f < fR && <Pill t="BAJANDO DESDE LA REUNIÓN" top={1560} k={f + 8} neutro tam={52} />}
      {f >= fM - 2 && <Pill t="UN ESCALADOR MURIÓ" top={1560} k={f - fM + 2} tam={60} />}
    </>
  );
};

/** «Kalymnos, marzo de 2026. Bajaba como hacemos todos»: rebobina un instante y le vemos bajar, normal. */
export const KKaly: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fB = pal("Bajaba") ?? Math.round(d * 0.45);
  const baja = interpolate(f, [8, d], [0, 160], cl), p = { x: VIA.hipX(P0.y + baja), y: P0.y + baja };
  return (
    <>
      <Muro cx={XA + 330} cy={ANCLA.y + 520} z={0.7}>
        {[0, 1, 2, 3].map((i) => <Seg key={i} i={i} />)}
        {[0, 1, 2].map((i) => <Expres key={i} x={VIA.xF(VIA.chapas[i])} y={VIA.chapas[i]} />)}
        <Reunion x={ANCLA.x} y={ANCLA.y} />
        <Ase />
        <Soga pts={[AP, VIA.mos(0), VIA.mos(1), VIA.mos(2), ANCLA, { ...nudo(p), sag: 8 }]} />
        <Persona p={p} ang={mix(POSE.colgado, POSE.reposo, 0.3)} aspecto={REPARTO.ase} cara="normal" />
      </Muro>
      {f < 8 && <AbsoluteFill style={{ background: "rgba(255,255,255,0.35)" }}><div style={{ position: "absolute", top: 900, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 120, color: T }}>◀◀</div></AbsoluteFill>}
      <Chip t="KALYMNOS · MARZO 2026" k={f - 4} top={470} tam={54} />
      {f >= fB - 2 && <Pill t="BAJANDO, COMO TODOS" top={1560} k={f - fB + 2} neutro tam={56} />}
    </>
  );
};

/** «Nada avisaba desde fuera»: primer plano de la reunión, limpia, con lupa ✓. */
export const KNada: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = pal("nada") ?? Math.round(d * 0.5);
  const z = interpolate(f, [0, d], [2.2, 2.5], cl);
  return (
    <>
      <Muro cx={ANCLA.x - 60} cy={ANCLA.y + 40} z={z}>
        <Reunion x={ANCLA.x} y={ANCLA.y} />
        <Soga pts={[{ x: ANCLA.x, y: ANCLA.y + 10 }, { x: ANCLA.x - 30, y: ANCLA.y + 900, sag: 20 }]} />
      </Muro>
      {f >= fN - 4 && <Pill t="POR FUERA, NORMAL" top={1560} k={f - fN + 4} ok tam={60} />}
    </>
  );
};

/** «Casi una de cada cuatro»: cuatro vías en la pared; una (de antes de 2005, sin reequipar) en rojo. */
export const KIsla: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("antes") ?? Math.round(d * 0.3), fC = pal("cuatro.") ?? Math.round(d * 0.85);
  const xs = [-520, -180, 160, 500];
  return (
    <>
      <Muro cx={XA + 330} cy={VIA.aM(8)} z={0.5}>
        {xs.map((dx, i) => { const roja = i === 2 && f >= fA; return <g key={i}>{[2, 5, 8, 11, 14].map((m) => <circle key={m} cx={VIA.xF(VIA.aM(m)) + dx} cy={VIA.aM(m)} r={roja ? 22 : 16} fill={roja ? ROJO : "#B8C0C8"} stroke={T} strokeWidth={5} />)}{roja && <path d={`M${VIA.xF(VIA.aM(2)) + dx} ${VIA.aM(2)} L${VIA.xF(VIA.aM(14)) + dx} ${VIA.aM(14)}`} stroke={ROJO} strokeWidth={10} strokeDasharray="30 20" />}</g>; })}
      </Muro>
      {f >= fA && <Chip t="ANTES DE 2005, SIN REEQUIPAR: NO" k={f - fA + 2} top={470} tam={48} />}
      {f >= fC - 6 && <div style={{ position: "absolute", top: 1380, width: 1080, textAlign: "center", transform: `scale(${pop(f - fC + 6)})`, fontFamily: F, fontWeight: 900, fontSize: 130, color: "#fff", WebkitTextStroke: `11px ${T}`, paintOrder: "stroke" }}>1 DE CADA 4</div>}
    </>
  );
};

export const KFin: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fM = pal("Mándaselo") ?? 2;
  return (
    <>
      <Muro cx={ANCLA.x - 60} cy={ANCLA.y + 20} z={2.3}>
        <Reunion x={ANCLA.x} y={ANCLA.y} />
      </Muro>
      <Chip t="¿VAS A KALYMNOS?" k={f + 6} top={470} tam={64} />
      <div style={{ position: "absolute", top: 1560, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: Math.min(1, (f - fM + 2) / 6) }}><div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 46, color: "#fff", background: "rgba(5,11,20,.86)", borderRadius: 40, padding: "14px 36px" }}>Mándaselo a quien vaya</div></div>
    </>
  );
};
void VERDE; void Lupa;
