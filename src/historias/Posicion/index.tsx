// E109 «Dónde te pones al asegurar». Una escena por archivo; aquí solo se encadenan. Sin subtítulos sobre la lámina final.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import { C, type P } from "./comun";
import { PGancho, PRebobina, PPeor, PPartida } from "./Gancho";
import { PPegado, PPara, PDav, PArriba } from "./Medio";
import { PGolpe, PLamina } from "./Final";

const ESCENAS: Record<string, React.FC<P>> = { gancho: PGancho, rebobina: PRebobina, peor: PPeor, partida: PPartida, pegado: PPegado, para: PPara, dav: PDav, arriba: PArriba, golpe: PGolpe, lamina: PLamina };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");

export const Posicion: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const n = datos.escenas.length, iniLamina = datos.escenas[n - 1].inicio ?? datos.duracion;
  return (
    <AbsoluteFill style={{ background: "#050B14" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps);
        const finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
        const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const Comp = ESCENAS[e.visual ?? ""] ?? PGancho;
        return <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} /></Sequence>;
      })}
      <Grano />
      <Subtitulos palabras={datos.palabras.filter((p) => p.start < iniLamina)} acento={C.cuerda} estilo="contorno" />
    </AbsoluteFill>
  );
};
