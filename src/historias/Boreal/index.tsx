// E117 «Así resbalaban los pies de gato en Yosemite» (Boreal; ver Boreal/comun.tsx).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "./comun";
import { Gancho } from "./Gancho";
import { Dura, Goma } from "./Suela";
import { Promesa } from "./Lugares";
import { Cta } from "./Mapa";
import { Gallego } from "./Capitan";
import { Fire } from "./Riglos";
import { Giro } from "./Giro";
import { Bachar } from "./TiendaB";
import { Comparacion, Correccion } from "./Placa2";
import { Gancho3, Pregunta, Dura3, Goma3, Medi, Bachar4, Tienda3 } from "./Nuevo";

const ESCENAS: Record<string, React.FC<P>> = { gancho: Gancho, promesa: Promesa, dura: Dura, goma: Goma, gallego: Gallego, fire: Fire, giro: Giro, bachar: Bachar, cta: Cta, comparacion: Comparacion, correccion: Correccion, gancho3: Gancho3, pregunta: Pregunta, dura3: Dura3, goma3: Goma3, medi: Medi, bachar4: Bachar4, tienda3: Tienda3 };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Boreal: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length;
  return (
    <AbsoluteFill style={{ background: "#2F6E9E" }}>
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
      <Subtitulos palabras={datos.palabras} acento="#F2B33D" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
