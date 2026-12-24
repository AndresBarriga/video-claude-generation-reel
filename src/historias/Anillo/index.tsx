// E139 «El anillo». Todo en 2D: rocódromo y personajes proyectados (mundo2d.tsx, cazo.tsx, planos.tsx), cortes y fichas (Perfil.tsx y una escena por archivo).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import type { P } from "../../piezas/kit";
import { Cierre } from "./Cierre";
import { Diecisiete } from "./Diecisiete";
import { Fuera } from "./Fuera";
import { Gancho } from "./Gancho";
import { Laboratorio } from "./Laboratorio";
import { Piel } from "./Piel";
import { Respuesta } from "./Respuesta";
import { Silicona } from "./Silicona";
const ESC: Record<string, React.FC<P>> = { gancho: Gancho, laboratorio: Laboratorio, respuesta: Respuesta, diecisiete: Diecisiete, piel: Piel, fuera: Fuera, silicona: Silicona, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Anillo: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, ini1 = datos.escenas[1].inicio ?? 0, iniN = datos.escenas[n - 1].inicio ?? 1e9;
  return (
    <AbsoluteFill style={{ background: "#173C44" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion, d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const Comp = ESC[e.visual ?? ""] ?? Gancho;
        return <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} /></Sequence>;
      })}
      <Grano />
      {/* gancho y cierre: el titular ya es la voz */}
      <Sequence durationInFrames={Math.max(1, Math.round(iniN * fps))}><Subtitulos palabras={datos.palabras.filter((p) => p.start >= ini1 - 0.01 && p.start < iniN - 0.01)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} /></Sequence>
    </AbsoluteFill>
  );
};
