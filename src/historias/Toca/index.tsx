// E144 «La tocas y se te va»: por qué rozas una presa y te caes. El momento cero.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "../../piezas/kit";
import { Dicho } from "./piezas";
import { EscGancho, EscLento } from "./EscGancho";
import { EscCero } from "./EscCero";
import { EscCae5 } from "./EscMano";
import { EscPiernas, EscSubiendo } from "./EscElla";
import { EscMedido } from "./EscMedido";
import { EscAhora, EscRegla } from "./EscRegla";
import { EscCierre } from "./EscCierre";
const ESCENAS: Record<string, React.FC<P>> = { gancho: EscGancho, lento: EscLento, cero: EscCero, cae5: EscCae5, piernas: EscPiernas, subiendo: EscSubiendo, medido: EscMedido, ahoraEl: EscAhora, regla: EscRegla, cierre: EscCierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Toca: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), f = useCurrentFrame(), n = datos.escenas.length, ini1 = datos.escenas[1]?.inicio ?? 0, fin = datos.palabras.find((p) => norm(p.w) === "mandaselo")?.start ?? 1e9;
  return <AbsoluteFill style={{ background: "#38365F" }}>
    {datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} />
    {datos.escenas.map((e, i) => {
      const iniS = e.inicio ?? 0, ini = i === 0 ? 0 : Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
      const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
      const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round(p.start * fps) - ini : undefined; };
      const C = ESCENAS[e.visual ?? ""]; return C ? <Sequence key={i} from={ini} durationInFrames={d}><C e={e} d={d} pal={pal} /></Sequence> : null;
    })}
    {/* gancho y envío llevan titular grande: lo que dice la voz va abajo */}
    {f / fps < ini1 - 0.03 && <Dicho palabras={datos.palabras.filter((p) => p.start < ini1 - 0.01)} t={f / fps} />}
    {f / fps < fin - 0.17 && <Subtitulos maxLetras={24} palabras={datos.palabras.filter((p) => p.start >= ini1 - 0.01 && p.start < fin - 0.2)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />}
  </AbsoluteFill>;
};
