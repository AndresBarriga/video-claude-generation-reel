// E140 «¿Esto es trampa?»: la cinta larga y rígida, cuándo sacarla y cómo cambiarla. Muñecos del kit en 2D; 3D solo en los dos planos que miran al vacío.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Sonidos } from "../../Sonidos";
import { Subtitulos } from "../../Subtitulos";
import { Bola, Decide, NoLlegas, Trampa } from "./Arranque";
import { Clic } from "./Clic";
import type { Pr } from "./comun";
import { Depende, DesdeAqui, Sube } from "./Cuando";
import { Cambia, Cierre, QueTrampa } from "./Final";
const ESCENAS: Record<string, React.FC<Pr>> = { nollegas: NoLlegas, bola: Bola, decide: Decide, trampa: Trampa, clic: Clic, depende: Depende, sube: Sube, desdeaqui: DesdeAqui, cambia: Cambia, quetrampa: QueTrampa, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
export const Panic: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length;
  return <AbsoluteFill style={{ background: "#A9D8EC" }}>
    {datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} />
    {datos.escenas.map((e, i) => {
      const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion, d = i === n - 1 ? durationInFrames - ini : Math.max(1, Math.round(finS * fps) - ini);
      const en = (w: string, k = 1) => { const q = datos.palabras.filter((x) => x.start >= iniS - .01 && x.start < finS && norm(x.w) === norm(w))[k - 1]; if (!q) throw new Error(`Palabra sin ancla: ${w} (${e.visual})`); return Math.round((q.start - iniS) * fps); };
      const C = ESCENAS[e.visual ?? ""]; return <Sequence key={i} from={ini} durationInFrames={d}><C e={e} d={d} en={en} /></Sequence>;
    })}
    <Subtitulos palabras={datos.palabras} acento="#fff" estilo="arriba" maxLetras={26} claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
  </AbsoluteFill>;
};
