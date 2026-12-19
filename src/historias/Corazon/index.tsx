// E118 «Misma vía, otro corazón» — diapositivas al ritmo de la voz y un arco de sensación: tensión 0→«entrena», respiro, calma, vuelve al F0.
// Capas: fondo → dibujo de las escenas (tiembla y se desatura) → viñeta → texto de las escenas (nunca tiembla ni se oscurece) → subtítulos.
import React, { useMemo } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import { type P, type Capa, RitmoCtx, Vineta, Pantalla, Ecg, FONDO } from "./comun";
import { ritmo, pulso, type Ritmo } from "./ritmo";
import { PGancho, PPromesa, PEstudio, PPeor } from "./EscenasA";
import { PBisagra, PTrucos, PCierre } from "./EscenasB";

const ESCENAS: Record<string, React.FC<P>> = { gancho: PGancho, promesa: PPromesa, estudio: PEstudio, peor: PPeor, bisagra: PBisagra, trucos: PTrucos, cierre: PCierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
const CON_LINEA_PROPIA = new Set(["gancho", "bisagra", "cierre"]);

const Escenas: React.FC<{ datos: Datos; capa: Capa }> = ({ datos, capa }) => {
  const { fps, durationInFrames } = useVideoConfig(), n = datos.escenas.length;
  return <>{datos.escenas.map((e, i) => {
    const iniS = e.inicio ?? 0, ini = Math.round(iniS * fps);
    const finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
    const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
    const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round((p.start - iniS) * fps) : undefined; };
    const Comp = ESCENAS[e.visual ?? ""] ?? PGancho;
    return <Sequence key={i} from={ini} durationInFrames={d}><Comp e={e} d={d} pal={pal} capa={capa} ini={ini} /></Sequence>;
  })}</>;
};

const Atmosfera: React.FC<{ datos: Datos; r: Ritmo }> = ({ datos, r }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), t = f / fps, k = r.tension(t);
  const esc = [...datos.escenas].reverse().find((e) => (e.inicio ?? 0) <= t + 1e-6)?.visual ?? "gancho";
  const amp = 3 * Math.max(0, (k - 0.4) / 0.6) * pulso(r, t), dx = amp * Math.sin(f * 12.9), dy = amp * Math.cos(f * 7.3);
  return (
    <>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 45%, #182640 0%, ${FONDO} 75%)` }} />
      {!CON_LINEA_PROPIA.has(esc) && <Pantalla><Ecg y={1650} amp={90} t={t} op={0.35} grosor={6} /></Pantalla>}
      <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px)`, filter: `saturate(${1 - 0.45 * k})` }}><Escenas datos={datos} capa="dibujo" /></AbsoluteFill>
      <Vineta k={k} />
      <Escenas datos={datos} capa="texto" />
    </>
  );
};

export const Corazon: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const r = useMemo(() => ritmo(datos, fps, durationInFrames), [datos, fps, durationInFrames]);
  return (
    <AbsoluteFill style={{ background: FONDO }}>
      {datos.voz && <Audio src={staticFile(datos.voz)} />}
      <Sonidos datos={datos} />
      <RitmoCtx.Provider value={r}><Atmosfera datos={datos} r={r} /></RitmoCtx.Provider>
      <Grano />
      <Subtitulos palabras={datos.palabras} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
    </AbsoluteFill>
  );
};
