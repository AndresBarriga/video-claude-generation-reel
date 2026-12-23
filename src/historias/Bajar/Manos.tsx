// E137 · las manos y el aparato en un canvas transparente.
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { dibuja, prepara } from "./aparato3d";
export type Cam = { pos: number[]; mira: number[]; fov?: number };
export type O = { cam: Cam; morro: number; freno?: number; fase?: number; guia?: boolean };
export const Manos: React.FC<{ o: O }> = ({ o }) => {
  const ref = useRef<HTMLCanvasElement>(null), [listo, setListo] = useState(false), [h] = useState(() => delayRender("manos", { timeoutInMilliseconds: 200000 }));
  useLayoutEffect(() => {
    let vivo = true;
    const pinta = () => { if (!vivo || !ref.current) return; const c = ref.current.getContext("2d")!; c.clearRect(0, 0, 1080, 1920); c.drawImage(dibuja(o), 0, 0); if (!listo) { setListo(true); continueRender(h); } };
    if (listo) pinta(); else prepara(staticFile("mano3d/mano-der.glb")).then(pinta);
    return () => { vivo = false; };
  });
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0 }} />;
};
