// E137 «Los últimos cinco metros»: montaje. Manos y aparatos en 3D (motor3d.ts, aparato3d.ts); el rocódromo, en sala.tsx.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import type { P } from "./comun";
import { DosManos, Fallo, Gancho, Segundo } from "./Escenas1";
import { Bien, Cierre, Dato, OtraVez } from "./Escenas2";
const ESC: Record<string, React.FC<P>> = { gancho: Gancho, manos: DosManos, fallo: Fallo, segundo: Segundo, dato: Dato, bien: Bien, otravez: OtraVez, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Bajar: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, ini1 = datos.escenas[1].inicio ?? 0, iniN = datos.escenas[n - 1].inicio ?? 1e9;
  // la pista de sonido se saca aparte, sin dibujar los fotogramas en 3D
  if ((datos as any).soloAudio) return <>{datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} /></>;
  return (
    <AbsoluteFill style={{ background: "#3C4A63" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion, d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const con = datos.palabras.filter((x) => x.start < iniS && norm(x.w) === "con").pop(), dT = con ? iniS - con.start : undefined; // las tiras de los tres aparatos siguen de «dato» a «bien»
        const Comp = ESC[e.visual ?? ""] ?? Gancho;
        return <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} dT={dT} /></Sequence>;
      })}
      <Grano />
      {/* gancho y cierre: el titular ya es la voz */}
      <Subtitulos palabras={datos.palabras.filter((p) => p.start >= ini1 - 0.01 && p.start < iniN - 0.01)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
