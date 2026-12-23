// E134 «El suelo se va». Estructura del reel de @cruxcoachai (17-dic-2026) con dibujo, personajes y texto propios; el alcance (Pijpers) es nuestro.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "./comun";
import { Arriba, Balcon, Cierre, Gancho, ParedBajo, Suma } from "./Altura";
import { Brazo, Pie, Sigue } from "./Alcance";
const ESCENAS: Record<string, React.FC<P>> = { gancho: Gancho, suma: Suma, balcon: Balcon, arriba: Arriba, brazo: Brazo, pared: ParedBajo, pie: Pie, sigue: Sigue, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
export const Vertigo: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length;
  return <AbsoluteFill style={{ background: "#A9BACB" }}>
    {datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} />
    {datos.escenas.map((e, i) => {
      const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion, d = i === n - 1 ? durationInFrames - ini : Math.max(1, Math.round(finS * fps) - ini);
      const en = (w: string, k = 1) => { const q = datos.palabras.filter((x) => x.start >= iniS - .01 && x.start < finS && norm(x.w) === norm(w))[k - 1]; if (!q) throw new Error(`Palabra sin ancla: ${w} (${e.visual})`); return Math.round((q.start - iniS) * fps); };
      const C = ESCENAS[e.visual ?? ""]; return <Sequence key={i} from={ini} durationInFrames={d}><C e={e} d={d} en={en} /></Sequence>;
    })}
    <Subtitulos palabras={datos.palabras} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
  </AbsoluteFill>;
};
