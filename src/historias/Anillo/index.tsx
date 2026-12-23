// E139 «El anillo». Mano, alianza, canto con muesca, pie de gato y banco de pesas en 3D (escena3d.ts); el bolsillo, en 2D.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import type { P } from "../../piezas/kit";
import { Gancho, Laboratorio, Medidor } from "./Escenas1";
import { Bueno, Cierre, Diecisiete, Fuera, Piel, Silicona } from "./Escenas2";
const ESC: Record<string, React.FC<P>> = { gancho: Gancho, medidor: Medidor, laboratorio: Laboratorio, diecisiete: Diecisiete, piel: Piel, fuera: Fuera, silicona: Silicona, bueno: Bueno, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Anillo: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, ini1 = datos.escenas[1].inicio ?? 0, iniN = datos.escenas[n - 1].inicio ?? 1e9;
  const ac = datos.palabras.findIndex((p) => norm(p.w) === "acabo"); // «se acabó» ya va en grande
  if ((datos as any).soloAudio) return <>{datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} /></>; // la pista, aparte, sin dibujar el 3D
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
      <Sequence durationInFrames={Math.max(1, Math.round(iniN * fps))}><Subtitulos palabras={datos.palabras.filter((p, i) => i !== ac && i !== ac - 1 && p.start >= ini1 - 0.01 && p.start < iniN - 0.01)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} /></Sequence>
    </AbsoluteFill>
  );
};
