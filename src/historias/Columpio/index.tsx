// E156 «Se va hacia atrás»: la cadera lanza, los brazos no.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import type { P } from "../../piezas/kit";
import { Sonidos } from "../../Sonidos";
import { Subtitulos } from "../../Subtitulos";
import { Atras, Flota } from "./Costa";
import { Ahora, Cierre, Dos, Fallos, Palmo, Pies, Rebota, Sincro, Tres } from "./Sala";
import { Parado } from "./Parque";
const ESCENAS: Record<string, React.FC<P>> = { atras: Atras, palmo: Palmo, parado: Parado, sincro: Sincro, pies: Pies, dos: Dos, tres: Tres, rebota: Rebota, flota: Flota, fallos: Fallos, ahora: Ahora, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Columpio: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, en = (i: number) => datos.escenas[i].inicio ?? 0;
  return <AbsoluteFill style={{ background: "#B98BB0" }}>
    {datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} />
    {datos.escenas.map((e, i) => { const iniS = e.inicio ?? 0, ini = i ? Math.round(iniS * fps) : 0, finS = i === n - 1 ? datos.duracion : en(i + 1), d = Math.max(1, (i === n - 1 ? durationInFrames : Math.round(finS * fps)) - ini);
      // pal("cadera#2") = la segunda vez que se dice en la escena
      const pal = (w: string) => { const [v, k] = w.split("#"), p = datos.palabras.filter((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(v))[Number(k ?? 1) - 1]; return p ? Math.round(p.start * fps) - ini : undefined; };
      const C = ESCENAS[e.visual ?? ""] ?? Atras; return <Sequence key={i} from={ini} durationInFrames={d}><C e={e} d={d} pal={pal} /></Sequence>; })}
    {/* en el gancho y en el cierre, el título grande ES el subtítulo */}
    <Subtitulos palabras={datos.palabras.filter((p) => p.start >= en(1) - 0.01 && p.start < en(n - 1) - 0.01)} acento="#fff" estilo="arriba" maxLetras={24} claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
  </AbsoluteFill>; };
