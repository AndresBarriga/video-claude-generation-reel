// E115 «Fermín, parte dos: el desplome» (drop knee + cadera). Formato de @climb_at_life «hips hang below your hands».
// Escenas: abre · promesa · porque · pasos · llega · ejercicio · cierre. Hilo visual: la distancia cadera–pared (DE LADO).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import { type P, EscenaCtx } from "./comun";
import { setVariante } from "../LaPuerta/comun";
import { Abre, Promesa } from "./Inicio";
import { Porque } from "./Porque";
import { Llega, Pasos } from "./Arreglo";
import { Cierre, Ejercicio } from "./Final";

const ESCENAS: Record<string, React.FC<P>> = { abre: Abre, promesa: Promesa, porque: Porque, pasos: Pasos, llega: Llega, ejercicio: Ejercicio, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Desplome: React.FC<{ datos: Datos }> = ({ datos }) => {
  setVariante("");
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length;
  return (
    <AbsoluteFill style={{ background: "#ECE6DC" }}>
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
      <Subtitulos palabras={datos.palabras} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
