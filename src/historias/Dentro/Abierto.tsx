// E149 · el grigri abierto en un canvas; `fantasma` superpone la mano que lo agarra, transparente, para que se vea la leva.
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { dibuja, prepara } from "./abierto3d";
import { Fondo, type Cam } from "../Bajar/Manos";
export type A = { cam?: Cam; giro: number; fase?: number; freno?: number; yF?: number; fantasma?: number; foco?: number };
export const CERCA: Cam = { pos: [2.4, 1.2, 7.4], mira: [0.42, -0.12, 0] };
export const Abierto: React.FC<{ a: A; apaga?: number }> = ({ a, apaga = 0.5 }) => {
  const ref = useRef<HTMLCanvasElement>(null), [listo, setListo] = useState(false), [h] = useState(() => delayRender("grigri abierto", { timeoutInMilliseconds: 200000 }));
  useLayoutEffect(() => {
    let vivo = true;
    const pinta = () => { if (!vivo || !ref.current) return; const c = ref.current.getContext("2d")!, o = { cam: CERCA, ...a }; c.clearRect(0, 0, 1080, 1920); c.globalAlpha = 1; c.drawImage(dibuja(o), 0, 0); if (a.fantasma) { c.globalAlpha = a.fantasma; c.drawImage(dibuja({ ...o, agarra: true }), 0, 0); } if (!listo) { setListo(true); continueRender(h); } };
    if (listo) pinta(); else prepara(staticFile("mano3d/mano-der.glb")).then(pinta);
    return () => { vivo = false; };
  });
  return <><Fondo x={-40} apaga={apaga} /><canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0 }} /></>;
};
