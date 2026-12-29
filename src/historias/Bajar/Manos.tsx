// E137 · las manos y el aparato en un canvas transparente, y el fondo desenfocado del rocódromo.
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { dibuja, prepara } from "./aparato3d";
export type Cam = { pos: number[]; mira: number[]; fov?: number };
/** morro 0 bloquea · 1 horizontal · 2 abierto de más | freno 0 floja – 1 cerrada | fase: dm de cuerda que han pasado | foco: lo demás se apaga. */
export type O = { cam: Cam; tipo?: "tubo" | "grigri" | "hms"; morro?: number; palanca?: number; /** GriGri+ */ plus?: boolean; freno?: number; fase?: number; guia?: boolean; /** la mano agarra el aparato entero (mal) */ agarra?: boolean; /** quien asegura es la ella del kit */ ella?: boolean; yF?: number; foco?: "guia" | "freno" | "aparato"; fk?: number };
export const Manos: React.FC<{ o: O; style?: React.CSSProperties }> = ({ o, style }) => {
  const ref = useRef<HTMLCanvasElement>(null), [listo, setListo] = useState(false), [h] = useState(() => delayRender("manos", { timeoutInMilliseconds: 200000 }));
  useLayoutEffect(() => {
    let vivo = true;
    const pinta = () => { if (!vivo || !ref.current) return; const c = ref.current.getContext("2d")!; c.clearRect(0, 0, 1080, 1920); c.drawImage(dibuja(o), 0, 0, 1080, 1920); if (!listo) { setListo(true); continueRender(h); } };
    if (listo) pinta(); else prepara(staticFile("mano3d/mano-der.glb")).then(pinta);
    return () => { vivo = false; };
  });
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0, ...style }} />;
};
export const Fondo: React.FC<{ x?: number; y?: number; s?: number; apaga?: number }> = ({ x = 0, y = 0, s = 1, apaga = 0 }) => (
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><defs><filter id="bj-d"><feGaussianBlur stdDeviation="16" /></filter><linearGradient id="bj-g" x2="0" y2="1"><stop stopColor="#EBC592" /><stop offset="1" stopColor="#C8945A" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#bj-g)" />
    <g filter="url(#bj-d)" transform={`translate(${540 + x} ${960 + y}) scale(${1.1 * s}) translate(-540 -960)`}>{[-70, 330, 730, 1130, 1530].map((v) => <path key={v} d={`M-120 ${v} H1200`} stroke="#A87440" strokeWidth={9} />)}<path d="M610 -120 V1600" stroke="#A87440" strokeWidth={9} />
      <path d="M800 330 L1130 210 L1150 650 Z" fill="#7B5BB5" /><path d="M800 330 L1150 650 L870 580 Z" fill="#503A7C" /><ellipse cx={420} cy={560} rx={95} ry={62} fill="#2F8FA8" /><ellipse cx={500} cy={130} rx={80} ry={55} fill="#D9644A" /><ellipse cx={960} cy={1010} rx={74} ry={56} fill="#E0A92E" /><ellipse cx={640} cy={1420} rx={70} ry={46} fill="#35B6A2" /><rect x={-120} y={1690} width={1320} height={400} fill="#2C7A72" /></g>
    {apaga > 0 && <rect width={1080} height={1920} fill="#141B26" opacity={apaga} />}</svg>);
