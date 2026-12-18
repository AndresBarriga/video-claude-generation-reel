// E117 v2 · escenas de técnica: Comparacion (pantalla partida: A cadera pegada y talón alto, el pie patina; B cadera
// separada y talón bajo, aguanta) y Correccion (continuo: del error al acierto, causa → efecto, y la cámara termina en macro
// del pie: la goma se aplasta y el contacto crece).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Cartel, B, cl, c01, type P } from "./comun";
import { PlacaLado, Escalador, piePos } from "./PlacaCuerpo";

const ease = (t: number) => t * t * (3 - 2 * t);
const Fondo: React.FC = () => <g><defs><linearGradient id="bo-cie" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7FB0DA" /><stop offset="1" stopColor="#D7E7F2" /></linearGradient></defs><rect x={-2000} y={-2000} width={6000} height={6000} fill="url(#bo-cie)" /></g>;
const Mitad: React.FC<{ x: number; mala: boolean; f: number }> = ({ x, mala, f }) => {
  const res = mala ? 90 * ease(c01((f - 18) / 50)) : 0, p = piePos(res);
  return (
    <g>
      <defs><clipPath id={`bo-mit${x}`}><rect x={x} y={0} width={540} height={1920} /></clipPath></defs>
      <g clipPath={`url(#bo-mit${x})`}><g transform={`translate(${x + 300} 1180) scale(0.92) translate(${-p.x + 10} ${-p.y + 230})`}>
        <Fondo /><PlacaLado marcas={mala ? c01((f - 18) / 50) : 0} s0={300 - res} />
        <Escalador fuera={mala ? 0 : 1} talon={mala ? 0 : 1} resbala={res} tiembla={mala ? Math.sin(f * 2.2) * 3 : 0} flecha={c01((f - 8) / 8)} />
      </g></g>
    </g>
  );
};
export const Comparacion: React.FC<P> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Svg><Mitad x={0} mala f={f} /><Mitad x={540} mala={false} f={f} /><path d="M540 0 V1920" stroke={B.tinta} strokeWidth={10} /></Svg>
      <Cartel t={"CADERA PEGADA\nTALÓN ALTO"} x={270} y={560} k={f + 4} fondo={B.rojo} color="#fff" tam={40} />
      <Cartel t={"CADERA FUERA\nTALÓN BAJO"} x={810} y={560} k={f + 8} fondo={B.verde} color="#fff" tam={40} />
    </>
  );
};
export const Correccion: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), t = (a: number, b: number) => ease(c01((f - a * d) / ((b - a) * d)));
  const fuera = t(0.05, 0.35), talon = t(0.3, 0.55), carga = t(0.5, 0.7), sube = t(0.68, 0.92);
  const p = piePos(0);
  // cámara: cuerpo entero → macro del pie
  const z = interpolate(f, [0, 0.6 * d, 0.95 * d], [0.95, 1, 2.1], { ...cl, easing: ease });
  const cx = interpolate(f, [0, 0.6 * d, 0.95 * d], [p.x - 40, p.x - 40, p.x - 30], cl), cy = interpolate(f, [0, 0.6 * d, 0.95 * d], [p.y - 300, p.y - 300, p.y - 40], cl);
  return (
    <>
      <Svg><g transform={`translate(540 1000) scale(${z}) translate(${-cx} ${-cy})`}>
        <Fondo /><PlacaLado />
        <Escalador fuera={fuera} talon={talon} sube={sube} tiembla={Math.sin(f * 2.2) * 3 * (1 - fuera)} flecha={1} />
        {carga > 0 && <ellipse cx={p.x - 40} cy={p.y + 18} rx={30 + 60 * carga * talon} ry={10} fill={B.verde} opacity={0.55 * carga} transform={`rotate(-65 ${p.x - 40} ${p.y + 18})`} />}
      </g></Svg>
      {f < 0.33 * d && <Cartel t="1 · SEPARA LA CADERA" x={540} y={1480} k={f - 0.05 * d + 4} fondo={B.papel} tam={50} />}
      {f >= 0.33 * d && f < 0.52 * d && <Cartel t="2 · BAJA EL TALÓN" x={540} y={1480} k={f - 0.33 * d + 4} fondo={B.papel} tam={50} />}
      {f >= 0.52 * d && <Cartel t="3 · CARGA POCO A POCO" x={540} y={1480} k={f - 0.52 * d + 4} fondo={B.verde} color="#fff" tam={50} />}
    </>
  );
};
