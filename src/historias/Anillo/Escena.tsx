// E139 · la escena 3D en un canvas a pantalla completa, con una capa SVG encima (los hijos se piden cuando la mano ya está cargada).
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { dibuja, prepara } from "./escena3d";
export type Cam = { pos: number[]; mira: number[]; fov?: number; arriba?: number[] };
export type M = string | { de: string; a?: string; t?: number; d?: number[] };
export type O = { cam: Cam; mano?: M; anillo?: boolean | { sube?: number; ladea?: number; col?: string; piel?: number }; rx?: { k?: number; tendon?: number }; lab?: { p: number[]; baja?: number; discos?: { r: number; h: number; c: string; x?: number; dy?: number }[] }; brazo?: number[]; pie?: { p: number[]; rx?: number; ry?: number; rz?: number; pierna?: number[][] }; apoyo?: number[]; apoyoCol?: string; sueltos?: { p: number[]; rot?: number[]; col?: string; arco?: number[] }[]; clavos?: number[][]; sinCanto?: boolean; limpio?: boolean; /** 1 = tinta negra; menos = contorno del propio color, para casar con el 2D plano */ tinta?: number; luz?: number[]; area?: number };
export const Escena: React.FC<{ o: O; children?: () => React.ReactNode; filtro?: string }> = ({ o, children, filtro }) => {
  const ref = useRef<HTMLCanvasElement>(null), [listo, setListo] = useState(false), [h] = useState(() => delayRender("anillo", { timeoutInMilliseconds: 300000 }));
  useLayoutEffect(() => {
    let vivo = true;
    const pinta = () => { if (!vivo || !ref.current) return; ref.current.getContext("2d")!.drawImage(dibuja(o), 0, 0); if (!listo) { setListo(true); continueRender(h); } };
    if (listo) pinta(); else prepara(staticFile("mano3d/mano-der.glb")).then(pinta);
    return () => { vivo = false; };
  });
  return <><canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: filtro }} />{listo && children && <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children()}</svg>}</>;
};
