// E104 «Hitos»: montaje.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "./comun";
import { DGancho, DEs, DVasBien, DSeLeen, DAprox, DBajada, DPero, DApilar, DBichos, DFinal, DCta } from "./Explica";

import { KGancho, KPregunta, KEs, KRe, KEscocia, KAndes, KFerro, KEntonces, KLia, KRespuesta, KCta, KApertura, KRe7, KCta7, KEs7 } from "./Piedra";

const ESCENAS: Record<string, React.FC<any>> = { kGancho: KGancho, kPregunta: KPregunta, kEs: KEs, kRe: KRe, kEscocia: KEscocia, kAndes: KAndes, kFerro: KFerro, kEntonces: KEntonces, kLia: KLia, kRespuesta: KRespuesta, kCta: KCta, kApertura: KApertura, kRe7: KRe7, kCta7: KCta7, kEs7: KEs7, dGancho: DGancho, dEs: DEs, dVasBien: DVasBien, dSeLeen: DSeLeen, dAprox: DAprox, dBajada: DBajada, dPero: DPero, dApilar: DApilar, dBichos: DBichos, dFinal: DFinal, dCta: DCta };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");

export const Hitos: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const n = datos.escenas.length;
  return (
    <AbsoluteFill style={{ background: "#8EC5EC" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps);
        const finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
        const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const Comp = ESCENAS[e.visual ?? ""] ?? KGancho;
        return <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} ini={ini / 30} /></Sequence>;
      })}
      <Subtitulos palabras={datos.palabras} acento="#FFC83D" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
