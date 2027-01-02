// E150 «No sueltes la mano de abajo»: rápel, cordino y la prueba que falla.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Sonidos } from "../../Sonidos";
import type { P } from "../../piezas/kit";
import { Dicho } from "../Toca/piezas";
import { DudaE, Freno, Gancho, LioE, PrusikE } from "./Esc1";
import { Ahora, Cta, Falla, Hace, Muerde } from "./Esc2";
const ESCENAS: Record<string, React.FC<P>> = { gancho: Gancho, freno: Freno, lio: LioE, duda: DudaE, prusik: PrusikE, hace: Hace, falla: Falla, muerde: Muerde, ahora: Ahora, cta: Cta };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const PrusikV: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), f = useCurrentFrame(), n = datos.escenas.length, ini1 = datos.escenas[1]?.inicio ?? 0, fin = datos.palabras.find((p) => norm(p.w) === "mandaselo")?.start ?? 1e9;
  return <AbsoluteFill style={{ background: "#8FA3D6" }}>
    {datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} />
    {datos.escenas.map((e, i) => {
      const iniS = e.inicio ?? 0, ini = i === 0 ? 0 : Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion;
      const d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
      const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round(p.start * fps) - ini : undefined; };
      const C = ESCENAS[e.visual ?? ""]; return C ? <Sequence key={i} from={ini} durationInFrames={d}><C e={e} d={d} pal={pal} /></Sequence> : null;
    })}
    {/* gancho y envío llevan titular grande: lo que dice la voz va abajo */}
    {f / fps < ini1 - 0.03 && <Dicho corte={/[.!?:]$/} palabras={datos.palabras.filter((p) => p.start < ini1 - 0.01)} t={f / fps} />}
    {f / fps < fin - 0.17 && <Subtitulos maxLetras={24} palabras={datos.palabras.filter((p) => p.start >= ini1 - 0.01 && p.start < fin - 0.2)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />}
  </AbsoluteFill>;
};
