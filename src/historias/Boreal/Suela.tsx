// E117 · la suela en corte sobre el granito, muy de cerca (lo que pasa en 1 cm de suela).
// Dura (años 70): el peso baja por flechas, la suela no se deforma y toca solo 3 puntas: ahí se concentra la presión
// (rojo que late + ondas), la barra de contacto se queda mínima y, en «agarraba», la suela patina hacia un lado.
// Blanda (Villena): la goma se hunde poco a poco y abraza los cristales (contacto verde que crece, barra que sube); al
// final la cámara se aleja: el corte se encoge en una lupa sobre la puntera, y se ve el pie entero aguantando en la placa.
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Svg, Cartel, Anio, B, cl, c01, type P } from "./comun";
import { Placa, ARISTA, ROT } from "./Gancho";
import { Zapato } from "./Zapato";

export const X0 = -40, X1 = 1120, Y = 1180, N = 300;
const DIENTES = Array.from({ length: 12 }, (_, i) => ({ c: X0 + 60 + i * 95 + random(`dc${i}`) * 40, h: i === 3 || i === 7 || i === 10 ? 175 : 40 + random(`dh${i}`) * 90, w: 60 + random(`dw${i}`) * 30 }));
const roca = (x: number) => { let y = Y + 150; for (const d of DIENTES) { const u = 1 - Math.abs(x - d.c) / d.w; if (u > 0) y = Math.min(y, Y + 150 - d.h * Math.pow(u, 0.8)); } return y + 4 * Math.sin(x / 7); };
const xs = Array.from({ length: N + 1 }, (_, i) => X0 + ((X1 - X0) * i) / N), ys = xs.map(roca), cima = Math.min(...ys);

export const Roca: React.FC = () => (
  <g>
    <path d={`M${X0} 1900 ${xs.map((x, i) => `L${x} ${ys[i]}`).join(" ")} L${X1} 1900 Z`} fill="#BEB7AA" stroke={B.tinta} strokeWidth={7} strokeLinejoin="round" />
    {DIENTES.map((d, i) => <path key={i} d={`M${d.c - d.w * 0.95} ${roca(d.c - d.w * 0.95)} L${d.c} ${roca(d.c)} L${d.c + d.w * 0.2} ${roca(d.c) + d.h * 0.7} Z`} fill={i % 3 === 0 ? "#E8E4DC" : i % 3 === 1 ? "#5A5F69" : "#C9A99A"} opacity={0.75} />)}
    {Array.from({ length: 90 }).map((_, i) => { const x = X0 + random(`cr${i}`) * (X1 - X0), y = roca(x) + 50 + random(`cy${i}`) * 520, r = 10 + random(`cs${i}`) * 26; return <g key={i}><path d={`M${x} ${y - r} L${x + r} ${y - r * 0.2} L${x + r * 0.3} ${y + r * 0.8} L${x - r * 0.9} ${y + r * 0.2} Z`} fill={i % 3 === 0 ? B.cristal : i % 3 === 1 ? "#E9E6E0" : "#A89C8A"} opacity={0.7} /><path d={`M${x} ${y - r} L${x + r} ${y - r * 0.2}`} stroke="#fff" strokeWidth={3} opacity={0.5} /></g>; })}
  </g>
);
/** La suela. dx = patina; baja = cuánto se hunde la goma (0 dura). */
export const Suela: React.FC<{ vieja: boolean; baja: number; dx?: number; f: number }> = ({ vieja, baja, dx = 0, f }) => {
  const plano = cima - 1, fondo = xs.map((x, i) => Math.min(roca(x - dx) - 1, plano + baja));
  const borde = xs.map((x, i) => `L${x} ${fondo[i]}`).join(" ");
  const toca = xs.filter((x, i) => roca(x - dx) - fondo[i] < 2.5);
  return (
    <g>
      <path d={`M${X0} ${plano - 260} H${X1} V${fondo[N]} ${xs.slice().reverse().map((x, j) => `L${x} ${fondo[N - j]}`).join(" ")} Z`} fill={vieja ? B.suelaVieja : B.goma} stroke={B.tinta} strokeWidth={7} strokeLinejoin="round" />
      {!vieja && Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M${X0} ${plano - 220 + i * 40 + baja * 0.3 * i / 5} ${xs.filter((_, j) => j % 10 === 0).map((x) => `L${x} ${plano - 220 + i * 40 + (Math.min(roca(x - dx) - 1, plano + baja) - plano) * (i / 6)}`).join(" ")}`} stroke="#2A303B" strokeWidth={3} fill="none" opacity={0.7} />)}
      <rect x={X0} y={plano - 400} width={X1 - X0} height={144} fill={vieja ? B.cuero : B.nuevo} stroke={B.tinta} strokeWidth={7} />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M${X0 + 80 + i * 130} ${plano - 380} v100`} stroke={vieja ? B.cueroS : "#1F7368"} strokeWidth={7} opacity={0.6} />)}
      {vieja ? toca.map((x, i) => <g key={i}><circle cx={x} cy={roca(x - dx) - 2} r={13 + 4 * Math.sin(f * 0.6)} fill={B.rojo} stroke={B.tinta} strokeWidth={3} />{[1, 2].map((k) => <circle key={k} cx={x} cy={roca(x - dx)} r={((f * 2 + k * 18) % 40) + 18} fill="none" stroke={B.rojo} strokeWidth={4} opacity={1 - (((f * 2 + k * 18) % 40) / 40)} />)}</g>)
        : <path d={`M${X0} 0 ${xs.map((x, i) => (roca(x - dx) - fondo[i] < 2.5 ? `${i && roca(xs[i - 1] - dx) - fondo[i - 1] < 2.5 ? "L" : "M"}${x} ${fondo[i] + 2}` : "")).join(" ")}`.replace(`M${X0} 0 `, "")} stroke={B.verde} strokeWidth={12} fill="none" strokeLinecap="round" />}
    </g>
  );
};
const Flechas: React.FC<{ k: number; y: number }> = ({ k, y }) => (
  <g opacity={Math.min(1, k * 2)}>{[260, 540, 820].map((x) => <path key={x} d={`M${x} ${y - 160 - 80 * k} V${y - 40} m-34 -40 l34 40 l34 -40`} stroke={B.tinta} strokeWidth={14 + 6 * k} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
    <text x={540} y={y + 80} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={900} fontSize={50} fill="#fff" stroke={B.tinta} strokeWidth={10} paintOrder="stroke">TU PESO</text></g>
);
/** Barra «superficie de contacto» (sin cifras inventadas: solo poca / mucha). */
const Barra: React.FC<{ v: number; color: string; k: number }> = ({ v, color, k }) => k <= 0 ? null : (
  <g opacity={Math.min(1, k / 6)}>
    <text x={540} y={1455} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={900} fontSize={40} fill={B.tinta}>SUPERFICIE DE CONTACTO</text>
    <rect x={140} y={1480} width={800} height={56} rx={14} fill="#fff" stroke={B.tinta} strokeWidth={6} />
    <rect x={150} y={1490} width={780 * v} height={36} rx={8} fill={color} />
  </g>
);
export const Dura: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fD = pal("dura:") ?? 30, fP = pal("placa,") ?? 55, fA = pal("agarraba.") ?? 80;
  const k = c01((f - 4) / 14), dx = interpolate(f, [fA - 2, fA + 14], [0, -70], cl);
  return (
    <>
      <Svg><rect width={1080} height={1920} fill="#EFE6D6" />
        <g transform={`translate(540 1100) scale(${interpolate(f, [0, 60], [1.12, 1], cl)}) translate(-540 -1100)`}>
          <Roca /><g transform={`translate(${dx} 0)`}><Suela vieja baja={0} dx={dx} f={f} /></g><Flechas k={k} y={cima - 400} />
        </g>
        <Barra v={0.05} color={B.rojo} k={f - fP} />
      </Svg>
      <Anio t="AÑOS 70 · 1 cm DE SUELA 🔍" k={f + 6} />
      <Cartel t="SUELA DURA" x={540} y={650} k={f - fD + 2} fondo={B.papel} tam={60} />
      {f >= fA && <Cartel t="PATINA ✗" x={800} y={1000} k={f - fA + 2} fondo={B.rojo} color="#fff" tam={60} rot={-4} />}
    </>
  );
};
export const Goma: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fB = pal("blanda,") ?? 40, fAp = pal("aplasta") ?? 80, fAg = pal("agarra.") ?? 100;
  const baja = interpolate(f, [fB - 4, fAg + 4], [0, 120], cl), aleja = c01((f - (d - 34)) / 22);
  const contacto = 0.05 + 0.6 * c01(baja / 120);
  return (
    <>
      <Svg><rect width={1080} height={1920} fill="#E2ECF0" />
        {aleja < 1 && <g opacity={1 - aleja} transform={`translate(${540 + (ARISTA.x - 540) * aleja} ${1100 + (ARISTA.y + 20 - 1100) * aleja}) scale(${1 - 0.86 * aleja}) translate(-540 -1100)`}>
          <Roca /><Suela vieja={false} baja={baja} f={f} /><Flechas k={c01((f - 4) / 14)} y={cima - 400} />
        </g>}
        {aleja > 0 && <g opacity={aleja}>
          <g transform={`translate(540 960) scale(${1.05 + 0.4 * (1 - aleja)}) translate(-540 -960)`}>
            <Placa />
            <g transform={`translate(${ARISTA.x} ${ARISTA.y}) rotate(${ROT}) scale(1.2)`}><Zapato viejo={false} aplasta={1} halo={1} /></g>
            <circle cx={ARISTA.x - 6} cy={ARISTA.y + 14} r={120} fill="none" stroke={B.tinta} strokeWidth={14} />
            <circle cx={ARISTA.x - 6} cy={ARISTA.y + 14} r={120} fill="none" stroke={B.verde} strokeWidth={7} />
            <path d={`M${ARISTA.x + 80} ${ARISTA.y + 100} l90 90`} stroke={B.tinta} strokeWidth={26} strokeLinecap="round" />
          </g>
        </g>}
        {aleja < 0.5 && <Barra v={contacto} color={B.verde} k={f - fB + 6} />}
      </Svg>
      <Anio t="VILLENA · GOMA BLANDA" k={f + 4} color={B.verde} />
      {f >= fAp && aleja < 0.5 && <Cartel t={f >= fAg ? "SE APLASTA Y AGARRA ✓" : "SE APLASTA…"} x={540} y={650} k={f - fAp + 2} fondo={f >= fAg ? B.verde : B.papel} color={f >= fAg ? "#fff" : B.tinta} tam={50} />}
    </>
  );
};
