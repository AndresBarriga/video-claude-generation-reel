// E149 «Por dentro del grigri»: montaje. El aparato y las manos, en 3D (grigri3d.ts); las personas y la pared, en 2D (mundo.tsx, Barranco.tsx).
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import type { P } from "./comun";
import { DentroE, Gancho, Lento } from "./Escenas1";
import { Muerde, Otra } from "./Escenas2";
import { Porque, Suelta } from "./Escenas3";
import { Cierre, Regla } from "./Escenas4";
const ESC: Record<string, React.FC<P>> = { gancho: Gancho, dentro: DentroE, lento: Lento, muerde: Muerde, otra: Otra, porque: Porque, suelta: Suelta, regla: Regla, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Dentro: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, ini1 = datos.escenas[1].inicio ?? 0, iniN = datos.escenas[n - 1].inicio ?? 1e9;
  // la pista de sonido se saca aparte, sin dibujar los fotogramas en 3D
  if ((datos as any).soloAudio) return <>{datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} /></>;
  return (
    <AbsoluteFill style={{ background: "#7FB0BC" }}>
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
      <Subtitulos palabras={datos.palabras.filter((p) => p.start >= ini1 - 0.01 && p.start < iniN - 0.01)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
