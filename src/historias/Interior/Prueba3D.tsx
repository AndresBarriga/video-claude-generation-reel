// E148 · PRUEBA (29-dic): el plano que explica qué corta la cuerda. 7 s, sin voz.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { golpe, mix, pop, sv, tr, AM, RO } from "../Toca/piezas";
import { Titular } from "../Friend/comun";
import { pinta, type Est } from "./cuerda3d";
export const Lienzo: React.FC<{ e: Est }> = ({ e }) => { const r = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = r.current!.getContext("2d")!; c.clearRect(0, 0, 1080, 1920); c.drawImage(pinta(e), 0, 0); }); return <canvas ref={r} width={1080} height={1920} style={{ position: "absolute", inset: 0 }} />; };
/** Cortes por golpes: el corte avanza cuando la cuerda barre, y se frena entre tirones. */
const corteDe = (f: number) => mix(-1.12, 0.34, tr(f, 90, 186) ** 0.72);
export const Prueba3D: React.FC = () => {
  const f = useCurrentFrame(), g = sv(tr(f, 34, 62)), x = mix(-1.5, 1.7, sv(tr(f, 84, 192))), z = sv(tr(f, 0, 80)), az = mix(0.62, 1.02, z), d = mix(17, 12.4, z) - 1.6 * tr(f, 90, 200), cx = mix(-1.0, 0.35, sv(tr(f, 84, 196)));
  const cor = corteDe(f), e: Est = { cristal: g, x, corte: cor, tension: 1, tiembla: 0.012 * Math.sin(f * 2.4) * tr(f, 80, 95), cam: [cx + d * Math.sin(az), 2.6, d * Math.cos(az)], mira: [cx, 0.15, 0.2], fov: 32 };
  return <AbsoluteFill style={{ background: "linear-gradient(#5E9CC4,#BFDDE8)" }}><div style={{ position: "absolute", inset: 0, transform: `translateX(${golpe((f - 92) % 16, f > 92 && f < 186 ? 5 : 0)}px)` }}><Lienzo e={e} /></div>
    {f < 34 ? <Titular l={["TENSA", "CONTRA UN FILO"]} col="#fff" tam={104} /> : f < 84 ? <Titular l={["POR DENTRO"]} k={pop(f, 34, 7)} col={AM} /> : f < 190 ? <Titular l={["DE LADO,", "COMO UN CUCHILLO"]} col={RO} tam={100} k={pop(f, 84, 7)} /> : <Titular l={["¿AGUANTA?"]} k={pop(f, 190, 7)} />}</AbsoluteFill>;
};
