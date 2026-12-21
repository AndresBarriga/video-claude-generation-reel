// E123 · arranque en gemelos (mismo roco, mismos tres días; solo uno mejora), la diferencia, y el cierre que vuelve al F0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Envio } from "../../piezas/kit";
import { type P, MuroBloque, Colgado, WB, Tira, Progreso, Pildora, type Tipo, c01, suave, ASPECTO, PIES } from "./comun";
import { Escalador } from "../../piezas/Escalador";

const IGUAL: Tipo[] = ["igual", "", "igual", "", "igual", "", ""];
const MA = { x: WB(700) + 40, y: 700 }, MB = { x: WB(760) + 58, y: 760 };
/** Mitad de pantalla con su propio muro y escalador. lado: 0 izquierda (estancado) · 1 derecha (mejora). */
const Mitad: React.FC<{ lado: 0 | 1; o?: number; ancho?: number; movil?: boolean }> = ({ lado, o = 1, ancho = 540, movil }) => {
  const f = useCurrentFrame();
  const alto = lado === 1;
  // el que mejora cuelga más arriba (bloque más alto) y con los pies en la pared; el otro, colgado y temblando
  const dy = alto ? -170 : 0, h = { x: 520, y: 880 + dy }, ma = { x: MA.x, y: MA.y + dy }, mb = { x: MB.x, y: MB.y + dy };
  return (
    <div style={{ position: "absolute", left: lado * (1080 - ancho), top: 0, width: ancho, height: 1920, overflow: "hidden", opacity: o }}>
      <div style={{ position: "absolute", left: ancho / 2 - 540, top: 0, width: 1080, height: 1920 }}>
        <MuroBloque cx={560} cy={760} z={1.9} resalta={alto ? 2 : 0}>
          {movil ? <Escalador x={300} y={960} s={1.25} quien="joe" pose="grabando" objeto="movil" aspecto={ASPECTO} pies={PIES} bolsa="#E8E3D6" mira={1} cara="risa" />
            : <Colgado h={h} ma={ma} mb={mb} tiembla={alto ? 0 : 1} cara={alto ? "alivio" : "esfuerzo"} piernas={alto ? [[78, -20], [56, -30]] : [[16, -6], [-4, -10]]} />}
        </MuroBloque>
      </div>
      <Progreso x={ancho / 2 - 200} y={1500} w={400} v={alto ? c01(0.3 + f / 50) : 0.04} c={alto ? "#2FA866" : "#6B7686"} />
    </div>
  );
};
const Raya: React.FC = () => <div style={{ position: "absolute", left: 534, top: 0, width: 12, height: 1920, background: "#141B26" }} />;

/** 0–3,4 s · F0: gemelos. */
export const Abre: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), kE = pal("escala.") ?? 40, kN = pal("entrena.") ?? 60;
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <Mitad lado={0} /><Mitad lado={1} /><Raya />
    <Tira dias={IGUAL} />
    <Pildora x={540} y={1180} t="MISMOS TRES DÍAS" />
    <Pildora x={270} y={1300} t="ESCALA" c="#C9D2DE" k={f - kE} s={46} />
    <Pildora x={810} y={1300} t="ENTRENA" c="#2FA866" k={f - kN} s={46} />
  </AbsoluteFill>;
};

/** 3,4–7,9 s · la diferencia: se apaga el estancado, se queda el que mejora y su semana se vacía para rellenarse. */
export const Diferencia: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kO = pal("otro,") ?? Math.round(d * 0.5), kG = pal("Guárdate") ?? Math.round(d * 0.75), kA = pal("azar") ?? 10;
  const apaga = suave((f - kO) / 10), ancho = 540 + 540 * suave((f - kO - 4) / 14);
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <Mitad lado={0} o={1 - apaga} movil />
    <Mitad lado={1} ancho={ancho} />
    {ancho < 1060 && <Raya />}
    <Tira dias={f < kG ? IGUAL : ["", "", "", "", "", "", ""]} />
    {f < kO && <Pildora x={270} y={1180} t="AL AZAR + MÓVIL" c="#C9D2DE" k={f - kA} s={36} />}
    <Pildora x={540} y={1180} t="CADA DÍA, UNA COSA" c="#F2C230" k={f - kO - 10} />
  </AbsoluteFill>;
};

/** Cierre: la semana entera rellena, envío y vuelta al F0 (bucle). */
export const Cierre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), vuelve = c01((f - (d - 16)) / 10);
  const LLENA: Tipo[] = ["max", "desc", "res", "desc", "pot", "desc", "desc"];
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <Mitad lado={0} o={vuelve} /><Mitad lado={1} ancho={1080 - 540 * vuelve} />
    {vuelve > 0.5 && <Raya />}
    <Tira dias={vuelve > 0.5 ? IGUAL : LLENA} />
    {vuelve < 0.3 && <Envio a="tu compañero de bloques" k={f / 12} top={1200} />}
    {vuelve < 0.3 && <Pildora x={540} y={1100} t="ES UN EJEMPLO, NO UNA LEY" c="#C9D2DE" s={36} k={f - 4} />}
  </AbsoluteFill>;
};
