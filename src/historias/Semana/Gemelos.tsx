// E123 · arranque en gemelos (mismo roco, mismos tres días; solo uno mejora), la diferencia, y el cierre que vuelve al F0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Envio } from "../../piezas/kit";
import { type P, WB, Tira, Progreso, Pildora, type Tipo, c01, suave, Trepa, posTrepa, presasSala, viaB } from "./comun";
import { Plano } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";

const IGUAL: Tipo[] = ["igual", "", "igual", "", "igual", "", ""];
const SB = 1300, PB = presasSala(WB, SB), VB = viaB(SB);
/** Mitad de pantalla. lado 0: va con los colegas y se mete en lo primero que ve (sube a lo loco, ríe; dos amigos abajo) · 1: el del plan (sube apretando). */
const Mitad: React.FC<{ lado: 0 | 1; o?: number; ancho?: number }> = ({ lado, o = 1, ancho = 540 }) => {
  const f = useCurrentFrame();
  const plan = lado === 1, p = plan ? 2.4 + f / 26 : 2 + (f % 60) / 30;
  return (
    <div style={{ position: "absolute", left: lado * (1080 - ancho), top: 0, width: ancho, height: 1920, overflow: "hidden", opacity: o }}>
      <div style={{ position: "absolute", left: ancho / 2 - 540, top: 0, width: 1080, height: 1920 }}>
        <Plano via={VB} cx={plan ? posTrepa(WB, PB, p).h.x + 40 : 560} cy={plan ? posTrepa(WB, PB, p).h.y - 130 : 980} z={1.5} decorado="sala" cintas={false}>
          {!plan && <>
            <Escalador x={WB(SB) - 300} y={SB - 128} quien="simon" pose="pie" mira={1} cara={f % 40 < 20 ? "risa" : "normal"} />
            <Escalador x={WB(SB) - 420} y={SB - 128} quien="joe" pose="senalando" mira={1} cara="risa" />
          </>}
          <Trepa muro={WB} presas={PB} p={p} esf={plan ? 0.7 : 0} cara={plan ? "esfuerzo" : "risa"} />
        </Plano>
      </div>
      <Progreso x={ancho / 2 - 200} y={1640} w={400} v={plan ? c01(0.3 + f / 50) : 0.04} c={plan ? "#2FA866" : "#6B7686"} />
    </div>
  );
};
const Raya: React.FC = () => <div style={{ position: "absolute", left: 534, top: 0, width: 12, height: 1920, background: "#141B26" }} />;

/** 0–3,4 s · F0: gemelos. */
export const Abre: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), kE = pal("colegas") ?? 40, kN = pal("primero") ?? 60;
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <Mitad lado={0} /><Mitad lado={1} /><Raya />
    <Tira dias={IGUAL} />
    <Pildora x={540} y={1180} t="MISMOS TRES DÍAS" />
    <Pildora x={270} y={1300} t="CON LOS COLEGAS" c="#C9D2DE" k={f - kE} s={38} />
    <Pildora x={270} y={1400} t="LO PRIMERO QUE VE" c="#C9D2DE" k={f - kN} s={34} />
  </AbsoluteFill>;
};

/** El otro lleva un plan: se apaga la mitad izquierda, el del plan ocupa la pantalla y su semana se vacía para rellenarse. */
export const Diferencia: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kPl = pal("plan.") ?? 12, kG = pal("Guárdatelo:") ?? Math.round(d * 0.5), kB = pal("bloque") ?? Math.round(d * 0.7), kV = pal("vías.") ?? Math.round(d * 0.85);
  const apaga = suave((f - 2) / 10), ancho = 540 + 540 * suave((f - 6) / 14);
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <Mitad lado={0} o={1 - apaga} />
    <Mitad lado={1} ancho={ancho} />
    {ancho < 1060 && <Raya />}
    <Tira dias={f < kG ? IGUAL : ["", "", "", "", "", "", ""]} />
    <Pildora x={540} y={1180} t="UN PLAN" c="#F2C230" s={60} k={f - kPl} />
    <Pildora x={380} y={1300} t="BLOQUE" k={f - kB} s={44} />
    <Pildora x={700} y={1300} t="VÍAS" k={f - kV} s={44} />
  </AbsoluteFill>;
};

/** Cierre: la semana entera rellena, envío y vuelta al F0 (bucle). */
export const Cierre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), vuelve = c01((f - (d - 16)) / 10);
  const LLENA: Tipo[] = ["mov", "desc", "lim", "desc", "desc", "agu", "desc"];
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <Mitad lado={0} o={vuelve} /><Mitad lado={1} ancho={1080 - 540 * vuelve} />
    {vuelve > 0.5 && <Raya />}
    <Tira dias={vuelve > 0.5 ? IGUAL : LLENA} />
    {vuelve < 0.3 && <Envio a="quien repite los mismos bloques" k={f / 12} top={1200} />}
  </AbsoluteFill>;
};
