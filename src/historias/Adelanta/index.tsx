// «Empezó después que tú» (E123 v7).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import type { P } from "../../piezas/kit";
import { PGancho, PPista } from "./Inicio";
import { PLunes, PMiercoles, PViernes, PDescanso, PAviso } from "./Dias";
import { PCierre } from "./Final";
const ESCENAS: Record<string, React.FC<P>> = { gancho: PGancho, pista: PPista, lunes: PLunes, miercoles: PMiercoles, viernes: PViernes, descanso: PDescanso, aviso: PAviso, cierre: PCierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Adelanta: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, fin = datos.palabras.find((p) => norm(p.w) === "mandaselo")?.start ?? 1e9, ini1 = datos.escenas[1]?.inicio ?? 0;
  return (
    <AbsoluteFill style={{ background: "#C4D0DA" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
        const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const Comp = ESCENAS[e.visual ?? ""]; return Comp ? <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} /></Sequence> : null;
      })}
      <Grano />
      {/* el gancho y el envío llevan su propio texto grande */}
      {/* sombra suave detrás de los subtítulos: en las paredes claras no se leían */}
      <Sequence from={Math.round(ini1 * fps)} durationInFrames={Math.max(1, Math.round((fin - ini1) * fps))}><AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(20,27,38,.5) 0%, rgba(20,27,38,.62) 15%, rgba(20,27,38,.5) 20%, rgba(20,27,38,0) 29%)" }} /></Sequence>
      <Subtitulos palabras={datos.palabras.filter((p) => p.start >= ini1 - 0.01 && p.start < fin - 0.01)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
