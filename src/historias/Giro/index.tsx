// E127 «La presa que gira»: una sola presa, cuatro giros. Primeros planos con mano 3D; el cuerpo, la escaladora de siempre de espaldas.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import type { P } from "../../piezas/kit";
import { Arriba, Gancho, Invertido, Lateral } from "./Escenas1";
import { Cierre, Gaston, Regla } from "./Escenas2";
const ESC: Record<string, React.FC<P>> = { gancho: Gancho, arriba: Arriba, lateral: Lateral, invertido: Invertido, gaston: Gaston, regla: Regla, cta: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Giro: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, iniN = datos.escenas[n - 1].inicio ?? 1e9;
  if ((datos as any).soloAudio) return <><Audio src={staticFile(datos.voz!)} /><Sonidos datos={datos} /></>;
  return (
    <AbsoluteFill style={{ background: "#D8D2C4" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion, d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const Comp = ESC[e.visual ?? ""] ?? Gancho;
        return <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} /></Sequence>;
      })}
      <Grano />
      <Subtitulos palabras={datos.palabras.filter((p) => p.start < iniN - 0.01)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
