// E120 «Talón en el desplome» (estructura del reel del talón de @betaclimblab, decisión de Andrés 21-dic).
// Escenas: abre · gesto · porque · tira · suelta · clave1 · clave2 · clave3 · cierre. Hilo visual: barra «PESO EN LAS MANOS» sin cifra.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import { type P, EscenaCtx } from "./comun";
import { Abre, Gesto, Porque, Tira, Suelta, Cierre } from "./Lado";
import { Clave1, Clave2, Clave3 } from "./Claves";

const ESCENAS: Record<string, React.FC<P>> = { abre: Abre, gesto: Gesto, porque: Porque, tira: Tira, suelta: Suelta, clave1: Clave1, clave2: Clave2, clave3: Clave3, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Talon: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length;
  return (
    <AbsoluteFill style={{ background: "#2E3948" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps);
        const finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
        const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const Comp = ESCENAS[e.visual ?? ""] ?? Abre;
        return <Sequence key={i} from={ini} durationInFrames={d}><EscenaCtx.Provider value={i}><Comp e={e} d={d} pal={pal} /></EscenaCtx.Provider></Sequence>;
      })}
      <Subtitulos palabras={datos.palabras} acento="#F2C230" estilo="caja" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
