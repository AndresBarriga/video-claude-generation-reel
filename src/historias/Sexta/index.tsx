// E136 «La sexta chapa también es suelo».
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import type { P } from "../../piezas/kit";
import { PGancho } from "./Inicio";
import { PSuma, PQuita } from "./Suma";
import { PDato } from "./Dato";
import { PRepite } from "./Repite";
import { PRegla, PCierre } from "./Regla";
const ESCENAS: Record<string, React.FC<P>> = { gancho: PGancho, suma: PSuma, quita: PQuita, dato: PDato, repite: PRepite, regla: PRegla, cierre: PCierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Sexta: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, fin = datos.palabras.find((p) => norm(p.w) === "mandaselo")?.start ?? 1e9, ini1 = datos.escenas[1]?.inicio ?? 0;
  return (
    <AbsoluteFill style={{ background: "#A9BACA" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
        const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const Comp = ESCENAS[e.visual ?? ""]; return Comp ? <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} /></Sequence> : null;
      })}
      <Grano />
      <Subtitulos palabras={datos.palabras.filter((p) => p.start >= ini1 - 0.01 && p.start < fin - 0.01)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
