// E91 Kalymnos: la reunión que parecía normal. Ver comun.tsx.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "./comun";
import { KGancho } from "./Gancho";
import { KRebobina, KAcero, KAcero2, KGrieta, KNormal } from "./Pasado";
import { KLista1, KLista2, KLista3, KFinal } from "./Consejos";
import { KCae, KKaly, KNada, KIsla, KFin, KT1, KT3, KRebolt } from "./Muro";
import { KGrieta2, KEdad, KTitanio, KL1, KL2, KL3, KVe, KT2, KPerno, KT2b } from "./Lecciones2";

const ESCENAS: Record<string, React.FC<P>> = { kGancho: KGancho, kRebobina: KRebobina, kAcero: KAcero, kAcero2: KAcero2, kGrieta: KGrieta, kNormal: KNormal, kLista1: KLista1, kLista2: KLista2, kLista3: KLista3, kFinal: KFinal, kCae: KCae, kKaly: KKaly, kNada: KNada, kIsla: KIsla, kFin: KFin, kGrieta2: KGrieta2, kEdad: KEdad, kTitanio: KTitanio, kL1: KL1, kL2: KL2, kL3: KL3, kVe: KVe, kT1: KT1, kT2: KT2, kT3: KT3, kRebolt: KRebolt, kPerno: KPerno, kT2b: KT2b };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");

export const Kalymnos: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const n = datos.escenas.length;
  return (
    <AbsoluteFill style={{ background: "#E9E2D0" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps);
        const finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
        const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const Comp = ESCENAS[e.visual ?? ""] ?? KGancho;
        return <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} /></Sequence>;
      })}
      <Subtitulos palabras={datos.palabras} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
