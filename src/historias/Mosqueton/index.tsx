// E94 «¿Cuánto aguanta? El mosquetón» — prototipo de animación (6-dic): banco de pruebas plano estilo betaclimblab.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "../Kalymnos/comun";
import { MCoche, MCoche2, MPunta } from "./Banco";
import { MTres, MUno, MDos, MNariz, MGesto, MFinal } from "./Escenas";
import { MParte, MParteB, MRebobina, MPartes } from "./V5a";
import { MCuando, MMira, MCierre } from "./V5b";
import { MKn } from "./V5c";

const ESCENAS: Record<string, React.FC<P>> = { mCoche: MCoche, mCoche2: MCoche2, mPunta: MPunta, mTres: MTres, mUno: MUno, mDos: MDos, mNariz: MNariz, mGesto: MGesto, mFinal: MFinal, mParte: MParte, mParteB: MParteB, mRebobina: MRebobina, mPartes: MPartes, mKn: MKn, mCuando: MCuando, mMira: MMira, mCierre: MCierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");

export const Mosqueton: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const n = datos.escenas.length;
  return (
    <AbsoluteFill style={{ background: "#2B2F36" }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      {datos.escenas.map((e, i) => {
        const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps);
        const finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
        const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
        const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
        const Comp = ESCENAS[e.visual ?? ""] ?? MCoche;
        return <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} /></Sequence>;
      })}
      <Subtitulos palabras={datos.palabras} acento="#FFC83D" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
