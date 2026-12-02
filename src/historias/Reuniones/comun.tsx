// E93 «¿Qué reunión tengo arriba?» (abierta / cerrada / estado). Planos cerrados sobre roca clara, trazo grueso T.
import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import { COL, F, pop, cl, c01, Grande, IRENE, Pill, type P } from "../Nudo/comun";
export { Paso, Chip } from "../Nudo/comun";
export { COL, F, pop, cl, c01, Grande, IRENE, Pill, type P };

export const T = "#050B14", ROJO = "#E5483B", VERDE = "#2FB36B", ACERO = "#C9D1D8", ACERO_S = "#8A96A3", OXIDO = "#B5651D", CUERDA = "#E2561A", CUERDA_C = "#FF9A4A";

/** Fondo de roca clara con manchas; sin degradados oscuros (anti-skip). */
export const Roca: React.FC<{ children?: React.ReactNode; tono?: string }> = ({ children, tono = "#E9E2D0" }) => (
  <AbsoluteFill style={{ background: tono }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      {Array.from({ length: 14 }).map((_, i) => <ellipse key={i} cx={(i * 197) % 1080} cy={(i * 331) % 1920} rx={150 + (i % 4) * 40} ry={90 + (i % 3) * 30} fill="#D8CFB8" opacity={0.55} />)}
      {children}
    </svg>
  </AbsoluteFill>
);

/** Anilla de acero colgada de su chapa. (x,y) centro; `mal` 0–1 = óxido + surco. */
export const Anilla: React.FC<{ x: number; y: number; r?: number; w?: number; mal?: number; chapa?: boolean }> = ({ x, y, r = 120, w = 42, mal = 0, chapa = true }) => {
  const col = mal > 0.5 ? "#A9602C" : ACERO, yi = y + r - w / 2;
  return (
    <g>
      {chapa && <g><ellipse cx={x} cy={y - r - w / 2 - 22} rx={46} ry={26} fill={ACERO_S} stroke={T} strokeWidth={8} /><circle cx={x} cy={y - r - w / 2 - 22} r={9} fill="#5B6672" stroke={T} strokeWidth={4} /></g>}
      <circle cx={x} cy={y} r={r} fill="none" stroke={T} strokeWidth={w + 14} />
      <circle cx={x} cy={y} r={r} fill="none" stroke={col} strokeWidth={w} />
      {mal <= 0.5 && <path d={`M${x - r * 0.8} ${y - r * 0.55} A${r} ${r} 0 0 1 ${x + r * 0.2} ${y - r}`} stroke="#fff" strokeWidth={7} fill="none" opacity={0.7} strokeLinecap="round" />}
      {mal > 0 && <g opacity={Math.min(1, mal * 1.4)}>
        {[[-0.9, -0.2, 20], [0.8, 0.45, 16], [-0.4, -0.85, 14], [0.55, -0.8, 18], [-0.75, 0.5, 13]].map(([ux, uy, rr], i) => <circle key={i} cx={x + ux * r} cy={y + uy * r} r={rr} fill="#6E3512" opacity={0.75} />)}
        <path d={`M${x - 52} ${yi - 4} L${x - 16} ${yi + w * 0.45} L${x - 6} ${yi + w * 0.2} L${x + 8} ${yi + w * 0.62} L${x + 54} ${yi - 4} Z`} fill={T} />
        <path d={`M${x - 52} ${yi - 4} L${x - 16} ${yi + w * 0.45} L${x - 6} ${yi + w * 0.2} L${x + 8} ${yi + w * 0.62} L${x + 54} ${yi - 4}`} stroke="#fff" strokeWidth={4} fill="none" strokeLinejoin="round" />
        {[[-70, 8], [66, 4], [-30, -12], [26, -10]].map(([dx, dy], i) => <path key={i} d={`M${x + dx} ${yi + dy - 14} l${i % 2 ? 14 : -14} 22`} stroke={T} strokeWidth={4} strokeLinecap="round" />)}
      </g>}
    </g>
  );
};

/** Reunión cerrada: dos anillas en la pared unidas por una cadena. (cx,cy) = centro del conjunto. */
export const Reunion2: React.FC<{ cx: number; cy: number; sep?: number; r?: number; mal?: number; f?: number }> = ({ cx, cy, sep = 520, r = 120, mal = 0, f = 0 }) => {
  const xl = cx - sep / 2, xr = cx + sep / 2, n = 5, a = xl + r, b = xr - r, col = mal > 0.5 ? "#A9602C" : ACERO;
  const sw = Math.sin(f / 7) * 6;
  return (
    <g>
      {Array.from({ length: n }).map((_, i) => { const px = a + ((i + 0.5) / n) * (b - a), flat = i % 2 === 0; return (
        <g key={i} transform={`translate(${px} ${cy + sw * (1 - Math.abs(i - 2) / 3)})`}>
          <ellipse rx={flat ? 40 : 18} ry={flat ? 18 : 26} fill="none" stroke={T} strokeWidth={22} />
          <ellipse rx={flat ? 40 : 18} ry={flat ? 18 : 26} fill="none" stroke={col} strokeWidth={10} />
        </g>); })}
      <Anilla x={xl} y={cy} r={r} mal={mal} /><Anilla x={xr} y={cy} r={r} mal={mal} />
    </g>
  );
};

/** Cuerno de bajada: anilla de anclaje y gancho en G con la punta curvada hacia dentro, sin cerrar. (x,y) = anclaje. */
const FORMA_CUERNO = "M40 40 L40 200 Q40 295 -50 295 Q-135 295 -135 215 L-135 165 Q-135 125 -92 125";
export const Cuerno: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={40} cy={0} r={34} fill="none" stroke={T} strokeWidth={30} /><circle cx={40} cy={0} r={34} fill="none" stroke={ACERO} strokeWidth={16} />
    <path d={FORMA_CUERNO} stroke={T} strokeWidth={56} fill="none" strokeLinecap="round" />
    <path d={FORMA_CUERNO} stroke={ACERO} strokeWidth={38} fill="none" strokeLinecap="round" />
    <path d="M34 80 L34 190" stroke="#fff" strokeWidth={7} opacity={0.65} strokeLinecap="round" />
  </g>
);
/** Fondo del cuerno (dónde queda la cuerda): relativo al anclaje. */
export const FONDO_CUERNO = { x: -48, y: 292 - 30 };

/** Cuerda con funda: contorno, color y trenzado. Grosor realista (~30). `p` 0–1 = cuánto se ha dibujado. */
export const Hilo: React.FC<{ d: string; w?: number; color?: string; p?: number }> = ({ d, w = 30, color = CUERDA, p = 1 }) => {
  if (p <= 0) return null;
  const da = p < 1 ? { pathLength: 1, strokeDasharray: `${p} 1.01` } : {};
  return (
    <g><path d={d} stroke={T} strokeWidth={w + 10} fill="none" strokeLinecap="round" strokeLinejoin="round" {...da} /><path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" {...da} />
      {p >= 1 && <path d={d} stroke="#fff" strokeWidth={w * 0.4} strokeDasharray="5 13" fill="none" opacity={0.55} />}</g>
  );
};

/** Calavera con tibias cruzadas. */
export const Calavera: React.FC<{ x: number; y: number; s?: number; k: number }> = ({ x, y, s = 1, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${pop(k) * s})`}>
    {[35, -35].map((a) => <g key={a} transform={`rotate(${a})`}><rect x={-130} y={50} width={260} height={30} rx={15} fill="#F4F1EA" stroke={T} strokeWidth={8} /></g>)}
    <circle cx={0} cy={-10} r={90} fill="#F4F1EA" stroke={T} strokeWidth={9} /><rect x={-48} y={50} width={96} height={52} rx={14} fill="#F4F1EA" stroke={T} strokeWidth={9} />
    <circle cx={-34} cy={-8} r={24} fill={T} /><circle cx={34} cy={-8} r={24} fill={T} /><path d="M0 18 L-10 40 L10 40 Z" fill={T} />
    {[-24, -8, 8, 24].map((tx) => <path key={tx} d={`M${tx} 70 L${tx} 100`} stroke={T} strokeWidth={5} />)}
  </g>
);

/** Cuchillo (filo hacia abajo). (x,y) = punta de la hoja. */
export const Cuchillo: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M0 0 L-34 -150 L34 -150 Z" fill="#E6EBF0" stroke={T} strokeWidth={8} strokeLinejoin="round" /><path d="M0 -6 L-22 -140" stroke="#fff" strokeWidth={6} />
    <rect x={-42} y={-290} width={84} height={140} rx={20} fill="#7A4A26" stroke={T} strokeWidth={8} />
  </g>
);

/** Cinta (aro de cinta plana) entre dos puntos. */
export const Cinta: React.FC<{ x1: number; y1: number; x2: number; y2: number }> = ({ x1, y1, x2, y2 }) => (
  <g><path d={`M${x1} ${y1} L${x2} ${y2}`} stroke={T} strokeWidth={50} strokeLinecap="round" /><path d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#F4F1EA" strokeWidth={34} strokeLinecap="round" /><path d={`M${x1} ${y1} L${x2} ${y2}`} stroke="#9FB0C2" strokeWidth={34} strokeDasharray="4 22" /></g>
);

export const Tick: React.FC<{ x: number; y: number; ok: boolean; k: number; s?: number }> = ({ x, y, ok, k, s = 1 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${pop(k) * s})`}>
    <circle r={64} fill={ok ? VERDE : ROJO} stroke={T} strokeWidth={8} />
    <path d={ok ? "M-30 4 L-8 28 L32 -22" : "M-26 -26 L26 26 M26 -26 L-26 26"} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
export const mezcla = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], cl);

/** Cámara: zoom suave en torno a (cx,cy). */
export const Cam: React.FC<{ z: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({ z, cx = 540, cy = 960, dx = 0, dy = 0, children }) => (
  <g transform={`translate(${dx} ${dy}) translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>
);
export const sacude = (f: number, f0: number, n = 9, a = 14) => f >= f0 && f < f0 + n ? { dx: Math.sin((f - f0) * 3.1) * a, dy: Math.cos((f - f0) * 2.3) * a * 0.6 } : { dx: 0, dy: 0 };
export const FIBRAS_X = [[-12, 0], [-4, -9], [6, -4], [13, 7], [0, 12], [-9, 10]];
