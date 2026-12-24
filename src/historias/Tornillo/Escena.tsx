// E141 · la roca en un canvas transparente. `ventana`: la roca se vuelve transparente en un círculo irregular y deja ver el corte por el centro del tornillo.
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { dibuja, prepara } from "./escena3d";
export type Cam = { pos: number[]; mira: number[]; fov?: number; roll?: number };
export type O = { cam: Cam; roca?: { zc?: number; labio?: boolean | "desplome" | "cueva"; cerca?: boolean; dentro?: boolean; atras?: number; /** puntos [y, z] donde la pared es lisa */ pts?: number[][]; /** 0–1: roca más oscura, para que destaque el metal */ tono?: number } | null; prueba?: any[]; tornillo?: any; chapa?: any; cinta?: boolean; /** giro de la cinta en grados (0 = hacia −y) */ pend?: number; mueve?: number[]; escala?: number; mano?: any };
export type Ventana = { x: number; y: number; r: number; fantasma?: number; borde?: number };
const cont = (c: CanvasRenderingContext2D, v: Ventana) => { c.beginPath(); for (let i = 0; i <= 90; i++) { const a = (i / 90) * Math.PI * 2, r = v.r * (1 + 0.045 * Math.sin(a * 3 + 1) + 0.035 * Math.sin(a * 7 + 2) + 0.02 * Math.sin(a * 13)); c[i ? "lineTo" : "moveTo"](v.x + Math.cos(a) * r, v.y + Math.sin(a) * r); } c.closePath(); };
export const Escena: React.FC<{ o: O; ventana?: Ventana }> = ({ o, ventana: v }) => {
  const ref = useRef<HTMLCanvasElement>(null), [listo, setListo] = useState(false), [h] = useState(() => delayRender("roca", { timeoutInMilliseconds: 300000 }));
  useLayoutEffect(() => {
    let vivo = true;
    const pinta = () => { if (!vivo || !ref.current) return; const c = ref.current.getContext("2d")!; c.clearRect(0, 0, 1080, 1920);
      const R = o.roca === null ? null : { zc: 2.1, ...o.roca }; c.drawImage(dibuja({ ...o, roca: R }), 0, 0);
      if (v && v.r > 0) { const b = document.createElement("canvas"); b.width = 1080; b.height = 1920; const q = b.getContext("2d")!; cont(q, v); q.clip(); q.clearRect(0, 0, 1080, 1920); const f = document.createElement("canvas"); f.width = 1080; f.height = 1920; f.getContext("2d")!.drawImage(ref.current, 0, 0);
        c.save(); cont(c, v); c.clip(); c.clearRect(0, 0, 1080, 1920); c.drawImage(dibuja({ ...o, roca: { ...R, zc: 0, dentro: true } }), 0, 0); if (v.fantasma) { c.globalAlpha = v.fantasma; c.drawImage(f, 0, 0); } c.restore();
        // borde solo donde hay roca
        c.save(); c.globalCompositeOperation = "source-atop"; cont(c, v); c.lineWidth = (v.borde ?? 12) + 10; c.strokeStyle = "#141B26"; c.stroke(); c.lineWidth = v.borde ?? 12; c.strokeStyle = "#fff"; c.stroke(); c.restore();
        c.drawImage(dibuja({ ...o, roca: null, escala: R?.cerca ? 1 : 0, tornillo: o.tornillo && { ...o.tornillo, fuera: true } }), 0, 0); }
      if (!listo) { setListo(true); continueRender(h); } };
    if (listo) pinta(); else prepara(staticFile("mano3d/mano-der.glb")).then(pinta);
    return () => { vivo = false; };
  });
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0 }} />;
};
