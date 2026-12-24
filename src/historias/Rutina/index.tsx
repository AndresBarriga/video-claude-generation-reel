// E143 «Veinte dominadas… y ni un bloque»: la sesión 5-4-3.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "../Cincuenta/comun";
import { EscAguante, EscBloques, EscCierre, EscColgadas, EscDominadas, EscGancho, EscNovato, EscNumeros, EscPromesa, EscPrueba } from "./Escenas";
const ESCENAS: Record<string, React.FC<P>> = { gancho: EscGancho, aguante: EscAguante, numeros: EscNumeros, promesa: EscPromesa, colgadas: EscColgadas, dominadas: EscDominadas, bloques: EscBloques, prueba: EscPrueba, novato: EscNovato, cierre: EscCierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Rutina: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, desde = datos.escenas[1]?.inicio ?? 0, hasta = (durationInFrames - 7) / fps;
  return <AbsoluteFill style={{ background: "#55282A" }}>
    {datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} />
    {datos.escenas.map((e, i) => {
      const iniS = e.inicio ?? 0, ini = i === 0 ? 0 : Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
      const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
      // con mayúscula inicial o punto, distingue «Y»/«y» y «tres»/«tres.»
      const pal = (w: string) => { const ps = datos.palabras.filter((x) => x.start >= iniS - 0.01 && x.start < finS), p = ps.find((x) => x.w === w) ?? ps.find((x) => norm(x.w) === norm(w)); return p ? Math.round(p.start * fps) - ini : undefined; };
      const C = ESCENAS[e.visual ?? ""] ?? EscGancho;
      return <Sequence key={i} from={ini} durationInFrames={d}><C e={e} d={d} pal={pal} /></Sequence>;
    })}
    <Subtitulos palabras={datos.palabras.filter((p) => p.start >= desde - 0.01 && p.start < hasta)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
  </AbsoluteFill>;
};
