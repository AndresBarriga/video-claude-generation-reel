// E117 · Riglos, con los mallos reconocibles: el Pisón (ancho y redondo), el Puro (aguja fina) y el Firé (alto y esbelto),
// conglomerado con cantos rodados, panzas y chorreras; buitres. La cámara se desliza de lado (paralaje: matorral delante).
// En «Firé» sale el pie de gato en una ficha con su nombre; en «mallo», una línea lo une al mallo Firé, que se ilumina
// con el nombre grabado en la roca.
import React from "react";
import { interpolate, random, useCurrentFrame } from "remotion";
import { Svg, Anio, B, F, cl, c01, pop, type P } from "./comun";
import { Zapato } from "./Zapato";

type Forma = { x: number; base: number; top: number; w: number; perfil: number[]; sem: string };
const MALLO = (m: Forma, borde: string, bw: number) => {
  const n = m.perfil.length - 1, alto = m.base - m.top;
  const izq = m.perfil.map((a, i) => `${m.x - (m.w / 2) * a - random(`${m.sem}l${i}`) * 8} ${m.top + (i / n) * alto}`);
  const der = m.perfil.map((a, i) => `${m.x + (m.w / 2) * a + random(`${m.sem}r${i}`) * 8} ${m.top + (i / n) * alto}`);
  const d = `M${izq[0]} Q${m.x} ${m.top - m.w * 0.18} ${der[0]} L${der.join(" L")} L${izq.slice().reverse().join(" L")} Z`;
  return (
    <g>
      <path d={d} fill="url(#bo-ml2)" stroke={borde} strokeWidth={bw} strokeLinejoin="round" />
      <path d={`M${m.x + m.w * 0.18} ${m.top + 40} C${m.x + m.w * 0.32} ${m.top + alto * 0.4} ${m.x + m.w * 0.2} ${m.top + alto * 0.7} ${m.x + m.w * 0.3} ${m.base}`} stroke="#6C3520" strokeWidth={m.w * 0.06} opacity={0.25} fill="none" strokeLinecap="round" />
      {Array.from({ length: Math.round(m.w / 6) }).map((_, j) => { const t = random(`${m.sem}h${j}`), a = m.perfil[Math.min(n, Math.round(t * n))] ?? 1, cx = m.x + (random(`${m.sem}g${j}`) - 0.5) * m.w * a * 0.9, cy = m.top + 40 + t * (alto - 60), r = 4 + random(`${m.sem}k${j}`) * 11; return <g key={j}><ellipse cx={cx} cy={cy} rx={r} ry={r * 0.8} fill="#BD7448" stroke="#6E3A22" strokeWidth={1.6} opacity={0.8} /><ellipse cx={cx - r * 0.3} cy={cy - r * 0.3} rx={r * 0.35} ry={r * 0.22} fill="#F0BE94" opacity={0.6} /></g>; })}
      {[0.28, 0.55, 0.8].map((t, j) => <path key={j} d={`M${m.x - m.w * 0.4} ${m.top + alto * t} q${m.w * 0.4} ${-18} ${m.w * 0.8} 0`} stroke="#4E2614" strokeWidth={7} opacity={0.3} fill="none" strokeLinecap="round" />)}
    </g>
  );
};
const PISON: Forma = { x: 250, base: 1600, top: 520, w: 420, perfil: [0.55, 0.85, 0.97, 1, 0.98, 0.95, 0.97, 1, 1, 1], sem: "pi" };
const PURO: Forma = { x: 560, base: 1600, top: 640, w: 130, perfil: [0.5, 0.75, 0.85, 0.9, 0.95, 1, 1.1, 1.2, 1.35, 1.5], sem: "pu" };
export const FIRE: Forma = { x: 830, base: 1600, top: 380, w: 280, perfil: [0.5, 0.75, 0.9, 0.95, 0.92, 0.9, 0.95, 1, 1.05, 1.1, 1.15], sem: "fi" };
const Buitre: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0 Q-30 -22 0 -4 Q30 -22 60 0 Q30 -8 0 6 Q-30 -8 -60 0 Z" fill="#2A2420" /><circle cx={0} cy={-2} r={5} fill="#E9DCC6" /></g>;
/** Riglos. Entra desde el granito de El Capitán: la pared gris se aclara y se llena de cantos rodados hasta volverse
 * conglomerado, y la cámara retrocede hasta ver los mallos. Delante, el Firé (el pie de gato) apoyado en un canto;
 * en «mallo» una línea lo une al mallo Firé, que se ilumina con su nombre. */
export const Fire: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fF = pal("Firé,") ?? 20, fM = pal("mallo") ?? 40, fR = pal("Riglos.") ?? 55;
  const tr = c01(f / 16), pan = interpolate(f, [0, d], [70, -70], cl), luz = c01((f - fM + 4) / 8), zap = c01((f - fF + 6) / 10);
  const z = interpolate(f, [0, 16], [2.4, 1], { ...cl, easing: (t) => 1 - Math.pow(1 - t, 3) });
  return (
    <>
      <Svg>
        <defs><linearGradient id="bo-rg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4F8FD0" /><stop offset="0.8" stopColor="#F1D6B0" /></linearGradient>
          <linearGradient id="bo-ml2" x1="0" x2="1"><stop offset="0" stopColor="#E3A06A" /><stop offset="0.5" stopColor="#C2733F" /><stop offset="1" stopColor="#8A4528" /></linearGradient></defs>
        <rect width={1080} height={1920} fill="url(#bo-rg2)" />
        <g transform={`translate(540 960) scale(${z}) translate(-540 -960)`}>
          <g transform={`translate(${pan * 0.3} 0)`}><path d="M-200 1150 Q200 1040 520 1100 T1300 1040 V1700 H-200 Z" fill="#B7A27E" opacity={0.6} /></g>
          <g transform={`translate(${pan} 0)`}>
            {MALLO(PISON, "#6E3A22", 4)}{MALLO(PURO, "#6E3A22", 4)}{MALLO(FIRE, luz > 0 ? B.ambar : "#6E3A22", 4 + 10 * luz)}
            {luz > 0 && <text x={FIRE.x} y={900} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={110} fill="#FFF3E2" opacity={luz} stroke="#6E3A22" strokeWidth={5} paintOrder="stroke" transform={`rotate(-90 ${FIRE.x} 900)`}>FIRÉ</text>}
            <path d="M-300 1560 Q300 1500 540 1560 T1400 1540 V1920 H-300 Z" fill="#7C8A4A" />
          </g>
        </g>
        {/* granito que se vuelve conglomerado */}
        {tr < 1 && <g opacity={1 - tr}><rect width={1080} height={1920} fill="#D9D3C7" />
          {Array.from({ length: 90 }).map((_, i) => { const x = random(`tg${i}`) * 1080, y = random(`th${i}`) * 1920, r = 6 + random(`ti${i}`) * 20; return <ellipse key={i} cx={x} cy={y} rx={r * tr * 1.6 + 3} ry={r * tr * 1.3 + 3} fill={tr > 0.3 ? "#BD7448" : "#6F685C"} opacity={0.7} />; })}</g>}
        {/* el pie de gato Firé delante, apoyado en un canto (paralaje rápido) */}
        {zap > 0 && <g transform={`translate(${380 + pan * 1.5} ${1500 + (1 - zap) * 260}) rotate(-6)`}>
          <path d="M-430 40 Q-200 -10 120 30 L160 120 L-460 140 Z" fill="#9C6A48" stroke={B.tinta} strokeWidth={8} />
          <g transform="translate(110 30) scale(0.75)"><Zapato viejo={false} pierna={false} /></g>
          <text x={-190} y={-180} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={120} fill="#fff" stroke={B.tinta} strokeWidth={14} paintOrder="stroke">FIRÉ</text>
        </g>}
        {luz > 0 && <path d={`M${300 + pan * 1.5} 1280 Q620 ${1060} ${FIRE.x + pan - 140} 880`} pathLength={1} stroke="#fff" strokeWidth={12} strokeDasharray={`${luz} 1`} fill="none" strokeLinecap="round" />}
        <Buitre x={180 + Math.sin(f / 30) * 40} y={330} s={1.1} /><Buitre x={540 + Math.cos(f / 26) * 50} y={270} s={0.8} />
      </Svg>
      <Anio t="RIGLOS (HUESCA)" k={f - fR + 4} color={B.ambar} />
    </>
  );
};
