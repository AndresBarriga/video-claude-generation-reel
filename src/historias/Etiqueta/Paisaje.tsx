// E140 · el paisaje pintado como fondo de un plano (canvas quieto; se pinta una vez por cámara).
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender } from "remotion";
import type { Cam } from "../Vertigo/mundo";
import { pinta, type Sitio } from "./roca";
const MEMO = new Map<string, HTMLCanvasElement>();
const pintado = (cam: Cam, sitio: Sitio | undefined, paso: number) => { const k = JSON.stringify([cam, sitio, paso]); if (!MEMO.has(k)) MEMO.set(k, pinta(cam, sitio, paso)); return MEMO.get(k)!; };
export const Paisaje: React.FC<{ cam: Cam; sitio?: Sitio; paso?: number; blur?: number }> = ({ cam, sitio, paso = 1, blur = 0 }) => {
  const ref = useRef<HTMLCanvasElement>(null), [h] = useState(() => delayRender("paisaje", { timeoutInMilliseconds: 280000 }));
  useLayoutEffect(() => { const c = ref.current!; c.getContext("2d")!.drawImage(pintado(cam, sitio, paso), 0, 0, 1080, 1920); continueRender(h); }, []);
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: blur ? `blur(${blur}px)` : undefined, transform: blur ? "scale(1.03)" : undefined }} />;
};
