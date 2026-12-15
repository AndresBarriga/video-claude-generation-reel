// E41 «Factor de caída». Una escena por archivo; aquí solo se encadenan.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import { C, type P, setVariante, EscenaCtx, V } from "./comun";
import { Gancho } from "./Gancho";
import { Donde } from "./Donde";
import { CuerdaE } from "./CuerdaE";
import { Muelle } from "./Muelle";
import { Regla } from "./Regla";
import { Seguro } from "./Seguro";
import { Rocodromo } from "./Rocodromo";
import { Cierre } from "./Cierre";

const ESCENAS: Record<string, React.FC<P>> = { gancho: Gancho, donde: Donde, cuerda: CuerdaE, muelle: Muelle, factor: Regla, seguro: Seguro, rocodromo: Rocodromo, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");

export const Factor: React.FC<{ datos: Datos }> = ({ datos }) => {
  setVariante(datos.id);
  const { fps, durationInFrames } = useVideoConfig();
  const n = datos.escenas.length;
  return (
    <AbsoluteFill style={{ background: "#050B14" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps);
        const finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
        const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const Comp = ESCENAS[e.visual ?? ""] ?? Gancho;
        return <Sequence key={i} from={ini} durationInFrames={d}><EscenaCtx.Provider value={i}><Comp e={e} d={d} pal={pal} /></EscenaCtx.Provider></Sequence>;
      })}
      <Grano />
      <Subtitulos palabras={datos.palabras} acento={V.acento ?? C.cuerda} estilo="contorno" />
    </AbsoluteFill>
  );
};
