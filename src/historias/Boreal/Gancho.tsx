// E117 · gancho, en macro y en diagonal: placa de granito en perspectiva (cristales más grandes abajo), el gato de 1978
// entra desde arriba a la izquierda y apoya la puntera en una arista. Carga peso, se desliza con aceleración dejando
// marcas y polvo, y la cámara lo sigue con sacudidas. En «Hasta» se congela, rebobina a la arista y el MISMO zapato se
// transforma (barrido desde la puntera: suela negra y empeine nuevo); en «esto» la goma se aplasta y se queda pegada.
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Svg, Cartel, Anio, B, cl, c01, type P } from "./comun";
import { Zapato } from "./Zapato";

export const ARISTA = { x: 700, y: 1060 }, ROT = 34, V = { x: -0.22, y: 1 };
/** Placa de granito en perspectiva: arriba más lejos (cristales pequeños, más claro), abajo más cerca (grandes). */
/** El vacío: el valle de Yosemite muy abajo (pinos diminutos, río, bruma). Va detrás de la placa. */
export const Vacio: React.FC = () => (
  <g>
    <defs><linearGradient id="bo-vac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B9D2E4" /><stop offset="1" stopColor="#6F8F7A" /></linearGradient></defs>
    <rect x={-800} y={-800} width={2800} height={3600} fill="url(#bo-vac)" />
    <path d="M-800 1500 Q-300 1420 100 1480 T1200 1440 V1700 H-800 Z" fill="#8FA6B5" opacity={0.7} /><path d="M-800 1900 Q-200 1760 200 1840 T1200 1800 V2800 H-800 Z" fill="#4E6B52" />
    <path d="M-700 2050 Q-200 1990 200 2060 T1100 2040" stroke="#8DB7D0" strokeWidth={14} fill="none" />
    {Array.from({ length: 70 }).map((_, i) => { const x = -760 + random(`vx${i}`) * 1700, y = 1840 + random(`vy${i}`) * 300, s = 1 + (y - 1840) / 150; return <path key={i} d={`M${x} ${y} l${7 * s} ${-22 * s} l${7 * s} ${22 * s} Z`} fill="#2F4A3A" />; })}
    <rect x={-800} y={-800} width={2800} height={3600} fill="#DCE8F0" opacity={0.25} />
  </g>
);
/** Borde de la placa: lo que queda por debajo-izquierda de esta línea es aire. */
export const BORDE = "M-600 780 L1100 2300";
export const Placa: React.FC<{ marcas?: number; hasta?: number }> = ({ marcas = 0, hasta = 0 }) => (
  <g>
    <defs><clipPath id="bo-placa"><path d="M-600 -600 H1700 V2700 H1100 L1100 2300 L-600 780 Z" /></clipPath></defs>
    <g clipPath="url(#bo-placa)">
    <defs>
      <linearGradient id="bo-pl" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#DAD5CB" /><stop offset="0.55" stopColor="#BDB6A9" /><stop offset="1" stopColor="#8F877A" /></linearGradient>
      <radialGradient id="bo-vig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.45" /></radialGradient>
    </defs>
    <rect x={-600} y={-600} width={2300} height={3200} fill="url(#bo-pl)" />
    {Array.from({ length: 260 }).map((_, i) => {
      const y = -500 + random(`gy${i}`) * 2900, s = 3 + Math.max(0, (y + 500) / 2900) * 26 * (0.4 + random(`gs${i}`)), x = -500 + random(`gx${i}`) * 2100;
      const c = i % 4 === 0 ? B.cristal : i % 4 === 1 ? "#F2F3F4" : i % 4 === 2 ? "#C9A99A" : "#9A9286";
      return <g key={i}><path d={`M${x} ${y - s} L${x + s} ${y - s * 0.2} L${x + s * 0.4} ${y + s * 0.8} L${x - s * 0.9} ${y + s * 0.3} Z`} fill={c} opacity={0.75} /><path d={`M${x} ${y - s} L${x + s} ${y - s * 0.2}`} stroke="#fff" strokeWidth={Math.max(1, s / 8)} opacity={0.5} /></g>;
    })}
    {/* la arista donde apoya la puntera */}
    <path d={`M${ARISTA.x - 260} ${ARISTA.y + 70} Q${ARISTA.x - 40} ${ARISTA.y + 14} ${ARISTA.x + 300} ${ARISTA.y - 40}`} stroke="#F6F4EF" strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d={`M${ARISTA.x - 260} ${ARISTA.y + 84} Q${ARISTA.x - 40} ${ARISTA.y + 28} ${ARISTA.x + 300} ${ARISTA.y - 26}`} stroke="#5E574C" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} />
    {marcas > 0 && [0, 1, 2, 3].map((i) => { const x0 = ARISTA.x - 30 + i * 18, y0 = ARISTA.y + 20; return <path key={i} d={`M${x0} ${y0} L${x0 + V.x * hasta} ${y0 + V.y * hasta}`} stroke={i % 2 ? "#7A3A2C" : B.rojo} strokeWidth={9 - i} strokeLinecap="round" opacity={0.75 * marcas} />; })}
    </g>
    <path d={BORDE} stroke="#F2EFE8" strokeWidth={16} /><path d={BORDE} stroke={B.tinta} strokeWidth={6} transform="translate(-10 8)" />
  </g>
);
const Polvo: React.FC<{ x: number; y: number; f: number; o: number }> = ({ x, y, f, o }) => o <= 0 ? null : (
  <g>{Array.from({ length: 14 }).map((_, i) => { const t = ((f * 0.07 + i / 14) % 1), a = random(`pa${i}`) * Math.PI - Math.PI * 0.1; return <circle key={i} cx={x + Math.cos(a) * 140 * t} cy={y - 20 + Math.sin(a) * 60 * t + 90 * t * t} r={4 + 9 * random(`pr${i}`) * (1 - t)} fill="#F3F1EC" opacity={o * (1 - t)} />; })}</g>
);
export const Gancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fH = (pal("Hasta") ?? 70) - 2, fE = pal("esto.") ?? 95;
  const viejo = f < fH, fR = fH + 8, fT = fR + 14; // rebobina 8 frames, barrido 14 frames
  // 0–10: la pierna tiembla sobre la arista; luego pierde adherencia y acelera; al congelar, rebobina
  const tS = c01((f - 10) / Math.max(1, fH - 10)), dist = viejo ? 560 * tS * tS : interpolate(f, [fH, fR], [560, 0], cl);
  const caeRot = viejo ? 14 * tS * tS : interpolate(f, [fH, fR], [14, 0], cl);
  const tiembla = viejo && f < 12 ? Math.sin(f * 2.6) * 3 : 0;
  const barrido = c01((f - fR) / (fT - fR)), ap = interpolate(f, [fE - 4, fE + 8], [0, 1], cl);
  const sac = viejo && f > 10 ? Math.sin(f * 2.1) * 9 * tS : 0, carga = viejo ? Math.min(1, f / 10) : 0;
  const camY = -dist * 0.5, z = interpolate(f, [0, d], [1.05, 1.16], cl);
  const toe = { x: ARISTA.x + V.x * dist, y: ARISTA.y + V.y * dist };
  const congelado = f >= fH && f < fR;
  const zapato = (dd: number, o: number) => { const p = { x: ARISTA.x + V.x * dd, y: ARISTA.y + V.y * dd }; return <g opacity={o} transform={`translate(${p.x + tiembla} ${p.y}) rotate(${ROT + caeRot * (dd / Math.max(1, dist)) + tiembla * 0.5}) scale(1.2)`}><Zapato viejo aplasta={carga * 0.25} /></g>; };
  return (
    <>
      <Svg>
        <defs><filter id="bo-gris"><feColorMatrix type="saturate" values="0.15" /></filter></defs>
        <g filter={congelado ? "url(#bo-gris)" : undefined}>
          <g transform={`translate(540 960) scale(${1 + (z - 1) * 0.3}) translate(-540 ${-960 + camY * 0.25})`}><Vacio /></g>
          <g transform={`translate(540 960) scale(${z}) translate(-540 ${-960 + camY}) translate(${sac} ${sac * 0.6})`}>
            <Placa marcas={c01(tS * 3) * (viejo ? 1 : c01((fR - f) / 8))} hasta={dist} />
            {viejo && tS > 0.2 && <>{zapato(dist * 0.72, 0.18)}{zapato(dist * 0.86, 0.3)}</>}
            <g transform={`translate(${toe.x + tiembla} ${toe.y}) rotate(${ROT + caeRot + tiembla * 0.5}) scale(1.2)`}>
              <Zapato viejo aplasta={carga * 0.25} />
              {!viejo && barrido > 0 && <g>
                <defs><clipPath id="bo-barr"><rect x={-600 * barrido - 20} y={-700} width={600 * barrido + 60} height={800} /></clipPath></defs>
                <g clipPath="url(#bo-barr)"><Zapato viejo={false} aplasta={ap} halo={c01((f - fE + 4) / 6)} /></g>
                {barrido < 1 && <path d={`M${-600 * barrido - 20} -700 V100`} stroke="#fff" strokeWidth={10} opacity={0.9} />}
              </g>}
            </g>
            <Polvo x={toe.x} y={toe.y} f={f} o={viejo ? c01(tS * 4) : 0} />
            {!viejo && ap > 0 && <ellipse cx={ARISTA.x - 10} cy={ARISTA.y + 14} rx={70 * ap} ry={14 * ap} fill={B.verde} opacity={0.5} />}
          </g>
        </g>
        <rect x={-10} y={-10} width={1100} height={1940} fill="url(#bo-vig)" />
        {congelado && <rect width={1080} height={1920} fill="#fff" opacity={0.12} />}
      </Svg>
      <Anio t={viejo ? "1978 · YOSEMITE" : "VILLENA (ALICANTE)"} k={viejo ? 12 : f - fR + 2} color={viejo ? B.ambar : B.verde} />
      {viejo && f > 14 && <Cartel t="✗ RESBALA" x={760} y={1380} k={f - 14} fondo={B.rojo} color="#fff" tam={70} rot={-4} />}
      {!viejo && f >= fE && <Cartel t="✓ PEGA" x={760} y={1380} k={f - fE + 2} fondo={B.verde} color="#fff" tam={76} rot={-4} />}
      {congelado && <div style={{ position: "absolute", left: 60, top: 1400, fontFamily: "Bricolage Grotesque", fontWeight: 900, fontSize: 72, color: "#fff", WebkitTextStroke: "12px #0B1624", paintOrder: "stroke fill" }}>◀◀</div>}
    </>
  );
};
