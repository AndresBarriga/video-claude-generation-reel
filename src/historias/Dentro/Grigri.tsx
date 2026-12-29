// E149 · el grigri en un canvas transparente. `velo`: opacidad de la tapa (1 cerrado – 0 abierto) y, con `agarra`, de la mano que lo aprieta.
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { dibuja, prepara } from "./grigri3d";
export type Cam = { pos: number[]; mira: number[]; fov?: number };
export type A = { cam: Cam; giro?: number; ap?: number; fase?: number; freno?: number; yF?: number; mano?: number[]; bal?: number; velo?: number; sale?: number; agarra?: boolean; /** opacidad de la mano que aprieta cuando la tapa ya no está */ fantasma?: number; tiembla?: number; foco?: number | number[]; fk?: number };
export const Grigri: React.FC<{ a: A; style?: React.CSSProperties }> = ({ a, style }) => {
  const ref = useRef<HTMLCanvasElement>(null), [listo, setListo] = useState(false), [h] = useState(() => delayRender("grigri", { timeoutInMilliseconds: 230000 }));
  useLayoutEffect(() => {
    let vivo = true;
    const pinta = () => { if (!vivo || !ref.current) return; const c = ref.current.getContext("2d")!, v = a.velo ?? 0, con = { ...a, tapa: true }; c.clearRect(0, 0, 1080, 1920); c.globalAlpha = 1; c.drawImage(dibuja(v >= 0.995 ? con : { ...a, tapa: false, agarra: false }), 0, 0, 1080, 1920); if (a.fantasma && v < 0.995) { c.globalAlpha = a.fantasma; c.drawImage(dibuja({ ...a, tapa: false, agarra: true }), 0, 0, 1080, 1920); } if (v > 0.005 && v < 0.995) { c.globalAlpha = v; c.drawImage(dibuja(con), 0, 0, 1080, 1920); c.globalAlpha = 1; } if (!listo) { setListo(true); continueRender(h); } };
    if (listo) pinta(); else prepara(staticFile("mano3d/mano-der.glb")).then(pinta);
    return () => { vivo = false; };
  });
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0, ...style }} />;
};
