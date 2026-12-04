// E92 «¿Lo terminaste?» (nudo a medias). Ver comun.tsx.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "./comun";
import { NCae, NCaso, NGancho, NSuelta, NSube, NHill } from "./Inicio";
import { NPuntos, NPares, NCola, NArriba, NCierre2 } from "./Lecciones";
import { NVeterano, NReglas, NCheck, NCierre } from "./Final";

const ESCENAS: Record<string, React.FC<P>> = { nCae: NCae, nCaso: NCaso, nPuntos: NPuntos, nPares: NPares, nCola: NCola, nArriba: NArriba, nGancho: NGancho, nSuelta: NSuelta, nSube: NSube, nHill: NHill, nVeterano: NVeterano, nReglas: NReglas, nCheck: NCheck, nCierre: NCierre, nCierre2: NCierre2 };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");

export const Nudo: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const n = datos.escenas.length;
  return (
    <AbsoluteFill style={{ background: "#E8F2FC" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps);
        const finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
        const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const Comp = ESCENAS[e.visual ?? ""] ?? NGancho;
        return <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} /></Sequence>;
      })}
      <Subtitulos palabras={datos.palabras} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
