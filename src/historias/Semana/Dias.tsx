// E123 · los días: lunes máximos (bloque al límite → regleta en casa, para con margen) · miércoles resistencia (autoseguro, 1 min sí / 1 no, ×10)
// · viernes potencia (4 bloques × 4 rondas, pump al final, sin caerte) · descanso (sofá: la barra «recuperado» y el progreso suben).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Plano } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";
import { type P, MuroBloque, Colgado, WB, VIA_V, WV, Resina, Tira, Ficha, Pildora, Barra, Progreso, ASPECTO, PIES, BLOQUES, type Tipo, c01, suave } from "./comun";
import { Casa } from "./Casa";

const SEM = (hasta: number): Tipo[] => (["max", "", "res", "", "pot", "", ""] as Tipo[]).map((t, i) => (i <= hasta ? t : ""));

/** 7,9–13,1 s · Lunes, máximos. */
export const Lunes: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kS = pal("suspensiones") ?? Math.round(d * 0.4), kF = pal("fallar.") ?? Math.round(d * 0.8);
  const casa = f >= kS - 4, baja = suave((f - kF) / 10), seg = Math.min(8, Math.max(0, (f - kS) / 6));
  const hy = 1150 + 110 * baja;
  return <AbsoluteFill>
    {!casa ? <MuroBloque cx={590} cy={760} z={2.6} resalta={1} sh={Math.sin(f * 1.7) * 3}>
      <Colgado h={{ x: 545, y: 870 }} ma={{ x: WB(680) + 70, y: 680 }} mb={{ x: WB(735) + 110, y: 735 }} tiembla={1} piernas={[[96, -30], [60, -10]]} />
    </MuroBloque> : <Casa regleta>
      <Escalador x={540} y={hy} quien="joe" s={2} aspecto={ASPECTO} pies={PIES} mira={1} cara={baja > 0.5 ? "alivio" : "esfuerzo"}
        angulos={{ torso: 0, cabeza: -10 - 10 * (1 - baja), brazoA: [176 - 150 * baja, 180 - 160 * baja], brazoB: [170 - 160 * baja, 178 - 170 * baja], piernaA: [70 * (1 - baja), -20 * (1 - baja)], piernaB: [50 * (1 - baja), -30 * (1 - baja)] }} />
    </Casa>}
    <Tira dias={SEM(0)} k={[f - 2]} />
    <Ficha dia="LUNES" t="MÁXIMOS" c="#E2533F" k={f - 4} />
    {!casa && <Pildora x={540} y={1340} t="BLOQUE AL LÍMITE" k={f - 8} />}
    {casa && <Pildora x={540} y={1650} t={`${seg.toFixed(0)} s`} s={64} c={seg > 6 ? "#E3A33B" : "#fff"} />}
    {casa && <Pildora x={540} y={1760} t="PARA ANTES DE FALLAR" c="#2FA866" k={f - kF} s={40} />}
  </AbsoluteFill>;
};

/** 13,1–21,2 s · Miércoles, resistencia en autoseguro. */
export const Miercoles: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kD = pal("descansando,") ?? Math.round(d * 0.35), kX = pal("diez") ?? Math.round(d * 0.5), kG = pal("dos") ?? Math.round(d * 0.65);
  const desc = f >= kD && f < kX, rep = f < kX ? 1 : Math.min(10, 1 + Math.floor((f - kX) / 3));
  const sube = (f % 60) / 60, hy = 1100 - 260 * (desc ? 0 : sube), lado = Math.sin(f / 5);
  const ang = { torso: 4, cabeza: -18, brazoA: [150 + 14 * lado, 175] as [number, number], brazoB: [130 - 14 * lado, 162] as [number, number], piernaA: [62 - 20 * lado, -12] as [number, number], piernaB: [24 + 20 * lado, -22] as [number, number] };
  return <AbsoluteFill>
    <Plano via={VIA_V} cx={600} cy={desc ? 1000 : hy - 80} z={2} decorado="sala" cintas={false}>
      {Array.from({ length: 16 }).map((_, i) => <Resina key={i} p={{ x: WV(0) + 4, y: 300 + i * 70 }} c="#4F7FD0" r={13} ang={0} />)}
      {/* autoseguro: caja arriba y cable hasta el arnés */}
      <rect x={WV(0) - 70} y={160} width={60} height={70} rx={10} fill="#2A3342" stroke="#141B26" strokeWidth={4} />
      {!desc && <path d={`M${WV(0) - 40} 230 L${620} ${hy - 30}`} stroke="#9AA6B2" strokeWidth={5} />}
      {desc ? <Escalador x={520} y={1230} quien="joe" pose="sentadoSuelo" aspecto={ASPECTO} pies={PIES} mira={1} cara="alivio" />
        : <Escalador x={620} y={hy} quien="joe" angulos={ang} aspecto={ASPECTO} pies={PIES} mira={1} cara="normal" />}
    </Plano>
    <Tira dias={SEM(2)} k={[99, 99, f - 2]} />
    <Ficha dia="MIÉRCOLES" t="RESISTENCIA" c="#4F7FD0" k={f - 4} />
    <Pildora x={540} y={1300} t={desc ? "1:00 DESCANSO" : "1:00 ESCALANDO"} c={desc ? "#C9D2DE" : "#7FA8F0"} s={52} />
    <Pildora x={540} y={1420} t={`${rep} / 10`} s={64} c="#fff" k={f - 6} />
    <Pildora x={540} y={1560} t="2 GRADOS POR DEBAJO DE TU A VISTA" c="#F2C230" s={34} k={f - kG} />
  </AbsoluteFill>;
};

/** 21,2–27,7 s · Viernes, potencia: 4 bloques seguidos × 4 rondas. */
export const Viernes: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kR = pal("rondas.") ?? Math.round(d * 0.4), kP = pal("pump") ?? Math.round(d * 0.75);
  const corte = Math.floor(f / 12), n = corte % 4, ronda = f < kR ? 1 : Math.min(4, 1 + Math.floor((f - kR) / 10));
  const b = BLOQUES[n], y = b.ys[2];
  return <AbsoluteFill>
    <MuroBloque cx={WB(y) + 20 + n * 30} cy={y + 90} z={2.5} resalta={n} sh={ronda === 4 ? Math.sin(f * 2) * 3 : 0}>
      <Colgado h={{ x: WB(y) + n * 70 - 20, y: y + 160 }} ma={{ x: WB(b.ys[1]) + 40 + n * 70, y: b.ys[1] }} mb={{ x: WB(b.ys[2]) + 58 + n * 70, y: b.ys[2] }} tiembla={ronda >= 3 ? 1 : 0} piernas={[[90, -30], [60, -20]]} />
    </MuroBloque>
    <Tira dias={SEM(4)} k={[99, 99, 99, 99, f - 2]} />
    <Ficha dia="VIERNES" t="POTENCIA" c="#E3A33B" k={f - 4} />
    <Pildora x={540} y={1180} t={`BLOQUE ${n + 1}/4`} s={52} />
    <Pildora x={540} y={1300} t={`RONDA ${ronda}/4`} c="#E3A33B" s={60} k={f - kR} />
    <Barra v={0.2 + 0.2 * ronda} t="PUMP" c="#E2533F" top={1420} />
    <Pildora x={760} y={1480} t="SIN CAERTE" c="#2FA866" s={40} k={f - kP} />
  </AbsoluteFill>;
};

/** 27,7–32,4 s · Descanso: sofá; recuperado y progreso suben. */
export const Descanso: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), r = suave(f / (d * 0.8));
  const dias: Tipo[] = ["max", "desc", "res", "desc", "pot", "desc", "desc"];
  return <AbsoluteFill>
    <Casa sofa>
      <Escalador x={420} y={1320} quien="joe" s={2.2} pose="sentado" aspecto={ASPECTO} pies={PIES} mira={1} cara="alivio" />
    </Casa>
    <Tira dias={dias} k={[99, f - 4, 99, f - 10, 99, f - 16, f - 22]} />
    <Ficha dia="ENTRE MEDIAS" t="DESCANSO" c="#2FA866" k={f - 4} />
    <Barra v={0.15 + 0.85 * r} t="RECUPERADO" c="#2FA866" top={1580} />
    <Progreso x={560} y={1700} w={440} v={c01(0.2 + r)} c="#2FA866" />
  </AbsoluteFill>;
};
