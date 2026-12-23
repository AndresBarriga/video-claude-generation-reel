// E130 «¿Te colgarías de esto?» (el friend). Friend, fisura y mano en 3D (escena3d.ts); ella, de espaldas con el dibujo de la cuenta.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import type { P } from "../../piezas/kit";
import { Dentro, Gancho, Logica } from "./Escenas1";
import { Cierre, Cifra, Dedos, Roca, Tijera } from "./Escenas2";
const ESC: Record<string, React.FC<P>> = { gancho: Gancho, logica: Logica, dentro: Dentro, escalera: Tijera, cifra: Cifra, dedos: Dedos, roca: Roca, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Friend: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, ini1 = datos.escenas[1].inicio ?? 0, iniN = datos.escenas[n - 1].inicio ?? 1e9;
  // tools/tramos: la pista de sonido se saca aparte, sin dibujar los fotogramas en 3D
  if ((datos as any).soloAudio) return <><Audio src={staticFile(datos.voz!)} /><Sonidos datos={datos} /></>;
  return (
    <AbsoluteFill style={{ background: "#16233A" }}>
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
