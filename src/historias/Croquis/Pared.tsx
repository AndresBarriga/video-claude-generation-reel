// La pared del croquis en un canvas: `cam` y la ola `o` (centro y radio en metros) mandan.
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender } from "remotion";
import { dibuja, prepara } from "./malla";
export type Cam = { pos: number[]; mira: number[]; fov?: number };
export type Ola = { x: number; y: number; r: number };
export const Pared: React.FC<{ cam: Cam; o: Ola }> = ({ cam, o }) => {
  const ref = useRef<HTMLCanvasElement>(null), [listo, setListo] = useState(false), [h] = useState(() => delayRender("pared", { timeoutInMilliseconds: 200000 }));
  useLayoutEffect(() => {
    let vivo = true;
    const pinta = () => { if (!vivo || !ref.current) return; ref.current.getContext("2d")!.drawImage(dibuja(cam, o), 0, 0); if (!listo) { setListo(true); continueRender(h); } };
    if (listo) pinta(); else prepara().then(pinta);
    return () => { vivo = false; };
  });
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0 }} />;
};
