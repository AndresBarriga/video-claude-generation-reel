// E138 «Esto era un arnés». Contraste 1926 / hoy: una línea barre la pantalla y cambia el objeto. Piezas en Cabo, Materiales, Cuerpo, Asegurar y Muro.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import { Arnes, HombroE, Hoy, Pregunta } from "./Esc1";
import { Asegura, Cintura, Cuerdas, Pies } from "./Esc2";
import { Cierre, Giro, Pared, Tres, Vuelo } from "./Esc3";
import { Precarga } from "./Muro";
import type { P } from "./comun";
const ESC: Record<string, React.FC<P>> = { arnes: Arnes, hombro: HombroE, hoy: Hoy, pregunta: Pregunta, pies: Pies, cintura: Cintura, cuerda: Cuerdas, asegura: Asegura, pared: Pared, tres: Tres, giro: Giro, vuelo: Vuelo, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
export const Cien: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length, ini1 = datos.escenas[1].inicio ?? 0;
  return (<AbsoluteFill style={{ background: "#DDD0BF" }}><Precarga />
    {datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} />
    {datos.escenas.map((e, i) => {
      const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion, d = i === n - 1 ? durationInFrames - ini : Math.max(1, Math.round(finS * fps) - ini), de = i === 0 ? 0 : ini;
      const en = (w: string, k = 1) => { const q = datos.palabras.filter((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w))[k - 1]; if (!q) throw new Error(`Palabra sin ancla: ${w} (${e.visual})`); return Math.round(q.start * fps) - de; };
      const C = ESC[e.visual ?? ""]; return <Sequence key={i} from={de} durationInFrames={d + ini - de}><C e={e} d={d + ini - de} en={en} /></Sequence>;
    })}
    <Grano />
    {/* en el gancho, el titular ya es la voz */}
    <Subtitulos palabras={datos.palabras.filter((p) => p.start >= ini1 - 0.01)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
  </AbsoluteFill>);
};
