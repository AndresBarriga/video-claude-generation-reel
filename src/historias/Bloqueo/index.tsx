// E146 «Se te abre el brazo»: test de bloqueo y el entreno que te toca.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "../Cincuenta/comun";
import { EscAbre, EscBloqueo, EscCierre, EscComo, EscDescanso, EscRojo, EscVerde } from "./Escenas";
const ESCENAS: Record<string, React.FC<P>> = { abre: EscAbre, bloqueo: EscBloqueo, como: EscComo, rojo: EscRojo, verde: EscVerde, descanso: EscDescanso, cierre: EscCierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Bloqueo: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, desde = datos.escenas[1]?.inicio ?? 0, hasta = (durationInFrames - 6) / fps;
  return <AbsoluteFill style={{ background: "#274843" }}>
    {datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} />
    {datos.escenas.map((e, i) => {
      const iniS = e.inicio ?? 0, ini = i === 0 ? 0 : Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
      const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
      const pal = (w: string) => { const ps = datos.palabras.filter((x) => x.start >= iniS - 0.01 && x.start < finS), p = ps.find((x) => x.w === w) ?? ps.find((x) => norm(x.w) === norm(w)); return p ? Math.round(p.start * fps) - ini : undefined; };
      const C = ESCENAS[e.visual ?? ""] ?? EscAbre;
      return <Sequence key={i} from={ini} durationInFrames={d}><C e={e} d={d} pal={pal} /></Sequence>;
    })}
    <Subtitulos palabras={datos.palabras.filter((p) => p.start >= desde - 0.01 && p.start < hasta)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
  </AbsoluteFill>;
};
