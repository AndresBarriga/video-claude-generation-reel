// E112 «Test de escalador: dos pruebas y un cronómetro» (ver TestDedos/comun.tsx).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "./comun";
import { Gancho, ReglaEsc, Promesa } from "./Inicio";
import { Prueba1, Elite, Descanso, Prueba2 } from "./Pruebas";
import { Cta } from "./Cta";
import { Gancho4, Promesa4, Pasos4, Estudio4, Niveles4, Cta4 } from "./Uno";

const ESCENAS: Record<string, React.FC<P>> = { gancho: Gancho, regla: ReglaEsc, promesa: Promesa, prueba1: Prueba1, elite: Elite, descanso: Descanso, prueba2: Prueba2, cta: Cta, gancho4: Gancho4, promesa4: Promesa4, pasos4: Pasos4, estudio4: Estudio4, niveles4: Niveles4, cta4: Cta4 };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const TestDedos: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length;
  return (
    <AbsoluteFill style={{ background: "#2C3542" }}>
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
      <Subtitulos palabras={datos.palabras} acento="#4CC9F0" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
