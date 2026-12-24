// E142 «Te faltan dos minutos»: tres frases enlazadas y una regla para regleta, campus y plafón.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "./comun";
import { EscCierre, EscDescanso, EscFaltan, EscNoFuerza, EscPrimera, EscQuinta } from "./Regleta";
import { EscCampus, EscEstudio } from "./Campus";
import { EscPlafon, EscRegla } from "./Plafon";
const ESCENAS: Record<string, React.FC<P>> = { quinta: EscQuinta, primera: EscPrimera, nofuerza: EscNoFuerza, faltan: EscFaltan, descanso: EscDescanso, estudio: EscEstudio, campus: EscCampus, plafon: EscPlafon, regla: EscRegla, cierre: EscCierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Cincuenta: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, desde = datos.escenas[4]?.inicio ?? 0, hasta = durationInFrames / fps - 8 / fps;
  return <AbsoluteFill style={{ background: "#17303F" }}>
    {datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} />
    {datos.escenas.map((e, i) => {
      const iniS = e.inicio ?? 0, ini = i === 0 ? 0 : Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
      const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
      const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round(p.start * fps) - ini : undefined; };
      const C = ESCENAS[e.visual ?? ""] ?? EscQuinta;
      return <Sequence key={i} from={ini} durationInFrames={d}><C e={e} d={d} pal={pal} /></Sequence>;
    })}
    {/* en el arranque el titular ES el subtítulo: no se duplica */}
    <Subtitulos palabras={datos.palabras.filter((p) => p.start >= desde - 0.01 && p.start < hasta)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
  </AbsoluteFill>;
};
