// E59 «La segunda chapa». Una escena por archivo; aquí solo se encadenan.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import { C, setVariante, ACENTO, LUZ, type P } from "./comun";
import { Gancho } from "./Gancho";
import { CuerdaE } from "./CuerdaE";
import { Igual } from "./Igual";
import { Peligrosa } from "./Peligrosa";
import { Boca } from "./Boca";
import { Cintura } from "./Cintura";
import { Asegura } from "./Asegura";
import { Cierre } from "./Cierre";

const ESCENAS: Record<string, React.FC<P>> = { gancho: Gancho, cuerda: CuerdaE, igual: Igual, peligrosa: Peligrosa, boca: Boca, cintura: Cintura, asegura: Asegura, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");

export const Chapa: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const n = datos.escenas.length;
  setVariante(datos.id);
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
        return <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} /></Sequence>;
      })}
      {LUZ && <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse 90% 70% at 30% 75%, rgba(255,200,140,.10) 0%, rgba(255,200,140,0) 55%), radial-gradient(ellipse 120% 95% at 50% 50%, rgba(0,0,0,0) 62%, rgba(20,10,10,.32) 100%)" }} />}
      <Grano />
      <Subtitulos palabras={datos.palabras} acento={ACENTO ?? C.cuerda} estilo="contorno" />
    </AbsoluteFill>
  );
};
