// E131 · cabeza que se puede ver desde cualquier lado. Todo se coloca por longitud: phi 0 = de espaldas, 90 = mira a la derecha, 180 = de frente, −90 = izquierda.
// El pelo nace detrás de la oreja, así que nunca cruza la cara.
import React from "react";
import { REPARTO } from "../../piezas/kit";
import { A, type Gesto } from "../Giro/Espalda";
const R = Math.PI / 180, OJO = "#141B26", r = 66;
const v = (n: string, d: string) => `var(--e-${n}, ${d})`, PIEL = v("piel", A.piel!), PIELS = v("pielS", A.pielSombra!), PELO = v("pelo", A.pelo!), PELOL = v("peloL", "#5A3B28");
const GORRO = REPARTO.el.gorro ?? "#B4553C", GORROS = "#8E3F2B";
const ra = (y: number) => Math.sqrt(Math.max(0, r * r - y * y));
/** Franja de la esfera entre dos longitudes y dos alturas (solo lo que se ve). `arriba(d)` = altura del borde superior según lo lejos que está del centro (0–1). */
const gajo = (phi: number, ab: number, arriba: (d: number) => number, y1: number) => {
  const lo = Math.max(90, phi - ab), hi = Math.min(270, phi + ab); if (hi - lo < 1.5) return null;
  const N = 18, P: string[] = [], p = (l: number, y: number) => P.push(`${(ra(y) * Math.sin(l * R)).toFixed(1)} ${y.toFixed(1)}`), yt = (l: number) => arriba(Math.min(1, Math.abs(l - phi) / ab));
  for (let i = 0; i <= N; i++) { const l = lo + ((hi - lo) * i) / N; p(l, yt(l)); }
  for (let i = 1; i <= N; i++) p(hi, yt(hi) + ((y1 - yt(hi)) * i) / N);
  for (let i = 1; i <= N; i++) p(hi + ((lo - hi) * i) / N, y1);
  for (let i = 1; i < N; i++) p(lo, y1 + ((yt(lo) - y1) * i) / N);
  return `M${P.join(" L")} Z`;
};
/** `sinGorro` (E144): pelo corto a la vista, sin gorro ni barba. */
type Q = { phi: number; g?: Gesto; corto?: boolean; cae?: number; sinGorro?: boolean };
const nor = (p: number) => ((p % 360) + 360) % 360;
/** Melena por detrás de la cabeza (cuando se le ve la cara). */
export const MelenaAtras: React.FC<Q> = ({ phi, corto, cae = 0 }) => {
  const p = nor(phi); if (corto || (p < 108 || p > 252)) return null;
  const c = -Math.sin(p * R) * 20, w = 40 + 16 * Math.abs(Math.cos(p * R));
  return <path d={`M${c - w} -10 Q${c - w - 8} 70 ${c - w + 6 + cae} 128 Q${c + cae} 152 ${c + w - 6 + cae} 128 Q${c + w + 8} 70 ${c + w} -10 Z`} fill={PELO} />;
};
export const Cabeza3: React.FC<Q> = ({ phi, g = "normal", corto, cae = 0, sinGorro }) => {
  const conB = !!corto && !sinGorro;
  const p = nor(phi), s = Math.sin(p * R), front = -Math.cos(p * R), d = s >= 0 ? 1 : -1, id = React.useId().replace(/:/g, "");
  const cara = gajo(p, 84, (t) => (corto ? -30 : -36) + 20 * t ** 4, 66), barba = conB ? gajo(p, 88, (t) => 20 - 26 * t ** 2.2, 66) : null;
  const orejas = [p - 93, p + 93].filter((l) => -Math.cos(l * R) > 0.2);
  const ojos = [p - 36, p + 36].filter((l) => l > 104 && l < 256), xo = (l: number) => 50 * Math.sin(l * R), fx = (l: number) => Math.max(0.62, Math.abs(Math.cos(l * R)));
  const verCara = p > 58 && p < 302, xb = 47 * s, ab = Math.max(0.6, front);
  // melena que se ve por fuera (de espaldas o de perfil): de detrás de una oreja a la otra
  const lo = Math.max(90, p < 180 ? p + 100 : p - 260 + 0), rango: [number, number] = p <= 180 ? [Math.max(90, p + 100), Math.min(270, p + 260)] : [Math.max(90, p - 260), Math.min(270, p - 100)]; void lo;
  const xr = r * Math.sin(rango[0] * R), xl = r * Math.sin(rango[1] * R), mel = !corto && rango[1] - rango[0] > 62;
  return (
    <g>
      <defs><clipPath id={id}><circle r={r} /></clipPath></defs>
      <circle r={r} fill={PELO} />
      {verCara && !corto && Math.abs(s) > 0.25 && <circle cx={62 * s} cy={15} r={9} fill={PIEL} />}
      {verCara && corto && Math.abs(s) > 0.25 && <circle cx={63 * s} cy={12} r={10} fill={PIEL} />}
      {cara && <path d={cara} fill={PIEL} />}{cara && verCara && !conB && <path d={gajo(p, 82, (t) => 44 - 16 * t ** 2, 66)!} fill={PIELS} opacity={0.42} />}
      {barba && <path d={barba} fill={PELO} />}
      {verCara && ojos.map((l, i) => <ellipse key={i} cx={46 * Math.sin((l + (l < p ? -6 : 6)) * R)} cy={20} rx={11 * fx(l)} ry={7} fill="#E0705A" opacity={conB ? 0 : 0.28} />)}
      {/* pelo de arriba: raya y flequillo a un lado */}
      {conB
        ? <g clipPath={`url(#${id})`}><path d="M-70 -70 H70 V-16 Q0 -28 -70 -16 Z" fill={GORRO} /><path d="M-70 -34 Q0 -48 70 -34 V-12 Q0 -26 -70 -12 Z" fill={GORROS} />{[-48, -30, -10, 10, 30, 48].map((x) => <path key={x} d={`M${x} ${-37 - (1 - (x / 60) ** 2) * 6} V${-17 - (1 - (x / 60) ** 2) * 5}`} stroke={GORRO} strokeWidth={5} opacity={0.8} />)}<path d="M-52 -44 Q-30 -62 0 -64" stroke="#D9846A" strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.8} /></g>
        : cara && <path d={`M${d * 58} -34 Q${d * 30} -58 ${-d * 6} -58 Q${d * 10} -42 ${d * 30} -37 Q${d * 46} -33 ${d * 60} -26 Z`} fill={PELO} opacity={Math.abs(s) > 0.4 ? 1 : 0} />}
      {conB && <circle cy={-70} r={13} fill={GORROS} />}
      {verCara && <g strokeLinecap="round" fill="none" stroke={OJO}>
        {ojos.map((l, i) => { const m = l < p ? 1 : -1, dd = Math.abs(front) > 0.75 ? m : d; return <g key={i} transform={`translate(${xo(l)} 0) scale(${dd * fx(l)} 1)`}>
          {g === "alivio" ? <path d="M-9 5 q9 -11 18 0" strokeWidth={6} /> : <><ellipse cy={2} rx={g === "miedo" ? 9 : 7} ry={g === "miedo" ? 11.5 : 9} fill={g === "miedo" ? "#fff" : OJO} stroke={g === "miedo" ? OJO : "none"} strokeWidth={3} />{g === "miedo" ? <circle cx={2} cy={3} r={5} fill={OJO} stroke="none" /> : <circle cx={2.5} cy={-1} r={2.4} fill="#fff" stroke="none" />}</>}
          <path d={g === "esfuerzo" ? "M-13 -20 L12 -11" : g === "miedo" ? "M-12 -21 Q0 -32 12 -25" : g === "alivio" ? "M-12 -17 Q0 -24 12 -18" : "M-12 -18 Q0 -25 12 -19"} strokeWidth={7} stroke={corto ? "#2A1D15" : OJO} /></g>; })}
        <g transform={`translate(${xb} 0) scale(${d * ab} 1)`} opacity={ojos.length ? 1 : 0}>{g === "esfuerzo" ? <><rect x={-13} y={26} width={22} height={11} rx={5} fill="#fff" stroke={conB ? "none" : "#7A3B2A"} strokeWidth={3} /><path d="M-6 27 V36 M1 27 V36" stroke="#C9CDD3" strokeWidth={2.5} /></> : g === "miedo" ? <ellipse cx={conB ? -6 : -2} cy={33} rx={conB ? 8.5 : 7} ry={conB ? 9.5 : 8.5} fill="#5E1F1A" stroke={conB ? "#E8C3AC" : "none"} strokeWidth={4} /> : <path d={g === "alivio" ? "M-13 27 Q-1 42 9 28" : "M-11 30 Q-2 36 7 30"} strokeWidth={5.5} stroke={conB ? "#F0D9C8" : "#5E2B20"} />}</g></g>}
      {orejas.map((l, i) => { const x = 65 * Math.sin(l * R), f = 0.35 + 0.65 * Math.abs(Math.cos(l * R)); return verCara || p < 58 || p > 302 ? <g key={i} transform={`translate(${x} 9) scale(${f} 1)`} opacity={cara ? 1 : 0}><ellipse rx={12} ry={16} fill={PIEL} /><path d="M3 -8 Q-7 -6 -5 2 Q-3 7 2 8" stroke={PIELS} strokeWidth={4} fill="none" strokeLinecap="round" /></g> : null; })}
      {mel && (() => { const w = xr - xl, xm = (xr + xl) / 2, y0 = -14; return <g>
        <path d={`M${xl} ${y0} C${xl - 8} 44 ${xl - 4 + cae} 92 ${xl + 8 + cae} 128 Q${xm + cae} ${150 + w * 0.06} ${xr - 6 + cae} 126 C${xr + 2 + cae} 92 ${xr + 2} 52 ${xr - 1} 22 Q${xr - 4} -4 ${xr - w * 0.35} ${y0 - 22} Q${xm} ${y0 - 34} ${xl} ${y0} Z`} fill={PELO} />
        {[0.22, 0.5, 0.78].map((t, i) => <path key={i} d={`M${xl + w * t} ${-34 + 14 * Math.abs(t - 0.5)} C${xl + w * t - 4} 30 ${xl + w * t - 2 + cae * 0.8} 84 ${xl + w * (0.12 + t * 0.76) + cae} ${122 - 10 * Math.abs(t - 0.5)}`} stroke={PELOL} strokeWidth={5.5} strokeLinecap="round" fill="none" opacity={0.85} />)}</g>; })()}
    </g>);
};
