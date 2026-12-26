// Primer plano 3D de una mano en una presa (tinta + color plano). Solo primeros planos: el cuerpo entero va con el kit.
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { dibuja, mezcla, pose, prepara, separa } from "./escena";
import type { Tipo } from "./estados";

export type Cam = { pos: number[]; mira: number[]; fov?: number };
export const CAM: Cam = { pos: [1.9, 3.2, 9.2], mira: [0.05, -0.75, 0.5] };
/** `de` → `a` con `t` 0–1: estados de estados.ts. `giro` = grados que gira la presa con la mano (E127). `dx/dy/dz` = temblor o arrastre (dm). `sin` = no dibujar la mano. */
export const Mano3D: React.FC<{ tipo: Tipo; roca?: boolean; de?: string; a?: string; t?: number; dx?: number; dy?: number; dz?: number; cam?: Cam; sin?: boolean; giro?: number; giroMano?: number; circulo?: { x: number; y: number; r: number }; /** colores a medida (E144) */ colores?: { presa?: string; pared?: string; manga?: string; piel?: string; tuerca?: string } }> = ({ tipo, roca = false, de = "agarra", a = de, t = 0, dx = 0, dy = 0, dz = 0, cam = CAM, sin, giro = 0, giroMano = giro, circulo, colores }) => {
  const ref = useRef<HTMLCanvasElement>(null), [listo, setListo] = useState(false), [h] = useState(() => delayRender(`mano ${tipo}`, { timeoutInMilliseconds: 120000 }));
  useLayoutEffect(() => {
    let vivo = true;
    const pinta = () => {
      if (!vivo || !ref.current) return;
      let p = null as any;
      if (!sin) { p = separa(mezcla(pose(tipo, roca, de), pose(tipo, roca, a), t), tipo, roca); p = { ...p, pos: [p.pos[0] + dx, p.pos[1] + dy, p.pos[2] + dz] }; }
      const c2 = ref.current.getContext("2d", { willReadFrequently: true })!; c2.imageSmoothingQuality = "high"; c2.drawImage(dibuja({ tipo, roca, p, cam, giro, giroMano, ...colores } as any), 0, 0, 1080, 1920);
      if (!listo) { setListo(true); continueRender(h); }
    };
    if (listo) pinta(); else prepara(staticFile("mano3d/mano-der.glb")).then(pinta);
    return () => { vivo = false; };
  });
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0, width: 1080, height: 1920, clipPath: circulo ? `circle(${circulo.r}px at ${circulo.x}px ${circulo.y}px)` : undefined }} />;
};
