// E150 · el lienzo del primer plano 3D.
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { dibuja, dibujaManos, prepara } from "./cordino3d";
export type C3 = { pos: number[]; mira: number[]; fov?: number };
export type O = { cam: C3; n?: number; aprieta?: number; y?: number; largo?: number; fase?: number; mano?: { k: number; y: number }; /** la otra mano, que aprieta el nudo */ mano2?: { k: number; y: number }; aparato?: number; brilla?: number; nudo?: { y: number; k: number }; /** primera persona: solo las dos manos abiertas */ libres?: boolean; manga?: string; piel?: string };
export const Cerca: React.FC<{ o: O }> = ({ o }) => {
  const ref = useRef<HTMLCanvasElement>(null), [listo, setListo] = useState(false), [h] = useState(() => delayRender("cordino", { timeoutInMilliseconds: 200000 }));
  useLayoutEffect(() => { let vivo = true; const pinta = () => { if (!vivo || !ref.current) return; const c = ref.current.getContext("2d")!; c.clearRect(0, 0, 1080, 1920); c.drawImage(o.libres ? dibujaManos(o) : dibuja(o), 0, 0); if (!listo) { setListo(true); continueRender(h); } };
    if (listo) pinta(); else prepara(staticFile("mano3d/mano-der.glb")).then(pinta); return () => { vivo = false; }; });
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0 }} />;
};
export const PruebaCerca: React.FC<{ i?: number }> = ({ i = 0 }) => { const b = { pos: [3.2, 0.6, 9], mira: [-0.1, 0, 0] }; const t: O[] = [
  { cam: b, n: 4, aprieta: 1, mano: { k: 1, y: -1.5 } }, { cam: b, n: 3, aprieta: 0, mano: { k: 0.2, y: -1.5 } }, { cam: { pos: [1.5, 0.3, 4.2], mira: [-0.15, 0, 0] }, n: 4, aprieta: 1, brilla: 1, aparato: 9 }, { cam: b, n: 2.6, aprieta: 0.2, aparato: 2.1, nudo: { y: -1.3, k: 0 } }, { cam: b, n: 4, aprieta: 1, nudo: { y: -1.3, k: 1 } }];
  return <div style={{ position: "absolute", inset: 0, background: "#7E8FC0" }}><Cerca o={t[i]} /></div>; };
