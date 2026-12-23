// E130 · la fisura y el friend en un canvas transparente (detrás va el cielo y el valle).
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { dibuja, prepara } from "./escena3d";
export type Cam = { pos: number[]; mira: number[]; fov?: number };
export type O = { cam: Cam; lejos?: boolean; mano?: boolean | number[]; laja?: number; solo?: "roca" | "friend"; friend?: { cierra?: number; abre?: number; baja?: number; cinta?: number[][]; mosq?: number[]; cuerda?: number[][]; fuera?: number[]; rz?: number } };
export const Escena: React.FC<{ o: O; op?: number }> = ({ o, op = 1 }) => {
  const ref = useRef<HTMLCanvasElement>(null), [listo, setListo] = useState(false), [h] = useState(() => delayRender("fisura", { timeoutInMilliseconds: 200000 }));
  useLayoutEffect(() => {
    let vivo = true;
    const pinta = () => { if (!vivo || !ref.current) return; const c = ref.current.getContext("2d")!; c.clearRect(0, 0, 1080, 1920); c.drawImage(dibuja(o), 0, 0); if (!listo) { setListo(true); continueRender(h); } };
    if (listo) pinta(); else prepara(staticFile("mano3d/mano-der.glb")).then(pinta);
    return () => { vivo = false; };
  });
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: op }} />;
};
