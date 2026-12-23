// E135 «Cuarenta y cinco grados»: dos rondas en un tablero inclinable. Mecanismo del arranque: @cruxcoachai (Dg0YhjdPgQO); dibujo, texto y 2.ª ronda propios.
// Escenas: abre · porque · otra · brazos · cadera · pies · lado · cierre.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import { EscenaCtx, type Props } from "./comun";
import { Abre, OtraVez, Porque } from "./Ronda1";
import { Brazos, Cadera, Cierre, Lado, Pies } from "./Ronda2";

const ESCENAS: Record<string, React.FC<Props>> = { abre: Abre, porque: Porque, otra: OtraVez, brazos: Brazos, cadera: Cadera, pies: Pies, lado: Lado, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Tablero: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length;
  return (
    <AbsoluteFill style={{ background: "#33406B" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = i === 0 ? 0 : Math.round(iniS * fps);
        const finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
        const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round(p.start * fps) - ini : undefined; };
        const Comp = ESCENAS[e.visual ?? ""] ?? Abre;
        return <Sequence key={i} from={ini} durationInFrames={d}><EscenaCtx.Provider value={i}><Comp e={e} d={d} pal={pal} /></EscenaCtx.Provider></Sequence>;
      })}
      {/* en el arranque el número gigante ES el subtítulo: no se duplica */}
      <Subtitulos palabras={datos.palabras.filter((p) => p.start >= (datos.escenas[1]?.inicio ?? 0) - 0.01)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
