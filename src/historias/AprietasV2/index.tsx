// E106 (prueba de apertura de E82): apertura oscura nueva, sin titular fijo, sin Honnold. Ver comun.tsx para el hilo visual. Una escena por archivo.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "../Aprietas/comun";
import { Gancho, Pregunta, Cta } from "../Aprietas/Gancho";
import { Apertura, CtaV2 } from "./Apertura";
import { Dominada } from "../Aprietas/Dominada";
import { Caida } from "../Aprietas/Caida";
import { Capitan } from "../Aprietas/Capitan";
import { Placa, Vuelta } from "../Aprietas/Placa";
import { Estudio } from "../Aprietas/Estudio";
import { Lista } from "../Aprietas/Lista";
import { Resumen } from "../Aprietas/Resumen";

const ESCENAS: Record<string, React.FC<P>> = { apertura: Apertura, gancho: Gancho, dominada: Dominada, caida: Caida, honnold: Capitan, placa: Placa, pregunta: Pregunta, estudio: Estudio, lista: Lista, resumen: Resumen, vuelta: Vuelta, cta: CtaV2 };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");

export const AprietasV2: React.FC<{ datos: Datos }> = ({ datos }) => {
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
        const Comp = ESCENAS[e.visual ?? ""] ?? Gancho;
        return <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} /></Sequence>;
      })}
      <Subtitulos palabras={datos.palabras} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
