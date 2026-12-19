// E118 «Misma vía, otro corazón» · piezas comunes: contexto de ritmo, atmósfera (viñeta/temblor), línea de pulso, corazón, pictogramas.
import React, { createContext, useContext } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { fuenteTitulo } from "../../tema";
import { type Ritmo, pulso } from "./ritmo";
import type { Escena } from "../../tipos";

export const ROJO = "#FF4D4F", VERDE = "#3FD07F", AMBAR = "#FFC83D", PICTO = "#E6EDF5", FONDO = "#0B1220", CUERDA = "#FF8A2A";
export type Capa = "dibujo" | "texto";
export type P = { e: Escena; d: number; pal: (w: string) => number | undefined; capa: Capa; ini: number };
export const RitmoCtx = createContext<Ritmo | null>(null);
export const useRitmo = () => useContext(RitmoCtx)!;
/** Tiempo absoluto (s) dentro del vídeo, desde una escena que empieza en `ini` (fotogramas). */
export const useT = (ini: number) => { const f = useCurrentFrame(), { fps } = useVideoConfig(); return (f + ini) / fps; };

export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const tramo = (f: number, a: number, b: number) => cl01((f - a) / Math.max(1, b - a));
export const sv = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
export const rebote = (k: number) => { const x = cl01(k); return x <= 0 ? 0 : 1 + 0.22 * Math.sin(x * Math.PI) * (1 - x); };
const mezcla = (a: string, b: string, k: number) => { const p = (s: string, i: number) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16); return "#" + [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * cl01(k)).toString(16).padStart(2, "0")).join(""); };
export const colorTension = (k: number) => mezcla(VERDE, ROJO, k);

export const Pantalla: React.FC<{ children: React.ReactNode; op?: number }> = ({ children, op = 1 }) => <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: op }}>{children}</svg>;

/** Viñeta de túnel: se cierra con la tensión. Va entre el dibujo y el texto, así nunca tapa letras. */
export const Vineta: React.FC<{ k: number }> = ({ k }) => {
  const r0 = 78 - 40 * k;
  return <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse 62% 54% at 50% 52%, rgba(0,0,0,0) ${r0}%, rgba(2,4,9,${0.25 + 0.6 * k}) ${r0 + 26}%, rgba(2,4,9,${0.4 + 0.55 * k}) 100%)` }} />;
};

/** Línea de pulso (ECG) que corre de derecha a izquierda; los picos son los latidos. */
export const Ecg: React.FC<{ y: number; amp?: number; t: number; op?: number; grosor?: number; tension?: number; latidos?: number[]; x0?: number; x1?: number; cintas?: boolean }> = ({ y, amp = 150, t, op = 1, grosor = 8, tension, latidos, x0 = 0, x1 = 1080, cintas }) => {
  const r = useRitmo(), V = 2.6, n = 240, lats = latidos ?? r.latidos, W = x1 - x0;
  const g = (a: number, s: number) => Math.exp(-(a * a) / (2 * s * s));
  const val = (tau: number) => {
    let v = 0;
    for (const b of lats) {
      const a = tau - b;
      if (a < -0.3) break;
      if (a > 0.6) continue;
      const k = tension ?? r.tension(b), s = 0.012 + 0.05 * (1 - k), A = amp * (0.25 + 0.75 * k);
      v += A * (g(a, s) - 0.3 * g(a - 0.05, s * 1.3)) + 0.22 * A * g(a - 0.26, 0.05);
    }
    return v;
  };
  const pts = Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (i / n) * W, tau = t - ((x1 - x) / W) * V; return `${i ? "L" : "M"}${x.toFixed(1)} ${(y - val(tau)).toFixed(1)}`; }).join(" ");
  const col = colorTension(tension ?? r.tension(t));
  return (
    <g opacity={op}>
      <path d={pts} stroke={col} strokeWidth={grosor * 2.6} fill="none" opacity={0.18} strokeLinejoin="round" />
      <path d={pts} stroke={col} strokeWidth={grosor} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x1} cy={y - val(t)} r={grosor * 1.4} fill="#fff" />
      {cintas && lats.filter((b) => b <= t && t - b < V * 0.97).map((b) => { const x = x1 - ((t - b) / V) * W, yy = y - val(b) - 26; return <g key={b} transform={`translate(${x} ${yy - 70})`}><ellipse rx={12} ry={21} fill="none" stroke="#050B14" strokeWidth={13} /><ellipse rx={12} ry={21} fill="none" stroke={AMBAR} strokeWidth={6} /><rect x={-6} y={19} width={12} height={22} rx={5} fill="#4A90E2" stroke="#050B14" strokeWidth={4} /><ellipse cy={58} rx={13} ry={22} fill="none" stroke="#050B14" strokeWidth={13} /><ellipse cy={58} rx={13} ry={22} fill="none" stroke={AMBAR} strokeWidth={6} /></g>; })}
    </g>
  );
};

/** Corazón que late con el ritmo del vídeo. */
export const Corazon: React.FC<{ x: number; y: number; s?: number; t: number; color?: string; latidos?: number[] }> = ({ x, y, s = 1, t, color = ROJO, latidos }) => {
  const r = useRitmo(), p = pulso(latidos ? { ...r, latidos } : r, t), z = s * (1 + 0.16 * p);
  return (
    <g transform={`translate(${x} ${y}) scale(${z})`}>
      <defs><radialGradient id="rp-halo"><stop offset="0" stopColor={color} stopOpacity={0.35} /><stop offset="1" stopColor={color} stopOpacity={0} /></radialGradient></defs>
      <circle r={190} fill="url(#rp-halo)" opacity={p} />
      <path d="M0 70 C-40 40 -120 -10 -120 -70 C-120 -120 -70 -140 -40 -130 C-20 -124 -6 -108 0 -95 C6 -108 20 -124 40 -130 C70 -140 120 -120 120 -70 C120 -10 40 40 0 70 Z" transform="translate(0 30) scale(1.0)" fill={color} stroke="#050B14" strokeWidth={10} />
      <path d="M-78 -60 C-82 -92 -58 -110 -38 -104" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.55} />
      
    </g>
  );
};

/** Titular de dos líneas (la segunda en rojo), entero desde el fotograma 0. */
export const Titular: React.FC<{ a: string; b: string; top?: number; tam?: number; k?: number; colorB?: string }> = ({ a, b, top = 470, tam = 108, k = 1, colorB = ROJO }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top, left: 30, right: 30, textAlign: "center", opacity: cl01(k * 2) }}>
    {[a, b].map((s, i) => <div key={i} style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1.02, color: i ? colorB : "#fff", WebkitTextStroke: `${tam * 0.1}px #050B14`, paintOrder: "stroke fill" }}>{s}</div>)}
  </div>
);
/** Rótulo en píldora. */
export const Rotulo: React.FC<{ texto: string; top: number; k: number; color?: string; tam?: number; cx?: number; fondo?: string }> = ({ texto, top, k, color = "#fff", tam = 60, cx = 540, fondo = "rgba(5,11,20,.88)" }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top, left: cx - 540, width: 1080, display: "flex", justifyContent: "center", opacity: cl01(k * 2.5), transform: `scale(${rebote(k)})` }}>
    <div style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, color, background: fondo, borderRadius: 24, padding: "10px 30px", whiteSpace: "nowrap" }}>{texto}</div>
  </div>
);
/** Cifra grande con golpe seco. */
export const Numero: React.FC<{ texto: string; top: number; k: number; color?: string; tam?: number; cx?: number; sub?: string }> = ({ texto, top, k, color = ROJO, tam = 230, cx = 540, sub }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top, left: cx - 540, width: 1080, textAlign: "center", opacity: cl01(k * 4), transform: `scale(${1.35 - 0.35 * sv(k * 2.5)})` }}>
    <div style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1, color, WebkitTextStroke: `${tam * 0.06}px #050B14`, paintOrder: "stroke fill", textShadow: `0 0 50px ${color}66` }}>{texto}</div>
    {sub && <div style={{ fontFamily: "Figtree", fontWeight: 800, fontSize: 40, letterSpacing: 3, color: "#D5DCE6", marginTop: 6 }}>{sub}</div>}
  </div>
);

/** Candado: abierto 0–1 (el arco sube y gira). */
export const Candado: React.FC<{ x: number; y: number; s?: number; abierto?: number; color?: string }> = ({ x, y, s = 1, abierto = 0, color = "#AEB8C6" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(${32 * sv(abierto)} ${-26 * sv(abierto)}) rotate(${28 * sv(abierto)} 40 -40)`}>
      <path d="M-40 -10 V-50 A40 40 0 0 1 40 -50 V-10" stroke="#050B14" strokeWidth={30} fill="none" /><path d="M-40 -10 V-50 A40 40 0 0 1 40 -50 V-10" stroke={color} strokeWidth={16} fill="none" />
    </g>
    <rect x={-62} y={-20} width={124} height={100} rx={20} fill={abierto > 0.5 ? VERDE : color} stroke="#050B14" strokeWidth={10} />
    <circle cx={0} cy={22} r={13} fill="#050B14" /><rect x={-5} y={24} width={10} height={28} rx={4} fill="#050B14" />
  </g>
);

/** Persona (icono de rejilla). */
export const Persona: React.FC<{ x: number; y: number; s?: number; color: string }> = ({ x, y, s = 1, color }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}><circle cx={0} cy={-22} r={13} /><path d="M-22 22 Q-22 -4 0 -4 Q22 -4 22 22 Z" /></g>
);

/** Escalador pictograma (un color) chapando: mano izquierda en presa, la derecha sube la cuerda a la cinta. Cuerda atada al arnés. Origen = pelvis. */
export const Escalador: React.FC<{ x: number; y: number; s?: number; color?: string; chapa?: number }> = ({ x, y, s = 1, color = PICTO, chapa = 1 }) => {
  const mano: [number, number] = [70 + 4 * chapa, -300 - 20 * chapa];
  const L = (d: string, w = 34) => <><path d={d} stroke="#050B14" strokeWidth={w + 12} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[[-120, -300], [-80, 175], [70, 200]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={26} ry={17} fill="#7D8899" stroke="#050B14" strokeWidth={6} />)}
      <path d="M90 -440 v26" stroke="#050B14" strokeWidth={18} /><circle cx={90} cy={-446} r={14} fill="#AEB8C6" stroke="#050B14" strokeWidth={6} />
      <ellipse cx={90} cy={-388} rx={16} ry={30} fill="none" stroke="#050B14" strokeWidth={14} /><ellipse cx={90} cy={-388} rx={16} ry={30} fill="none" stroke={AMBAR} strokeWidth={7} />
      <rect x={82} y={-362} width={16} height={40} rx={7} fill="#4A90E2" stroke="#050B14" strokeWidth={5} />
      <ellipse cx={90} cy={-300} rx={18} ry={32} fill="none" stroke="#050B14" strokeWidth={14} /><ellipse cx={90} cy={-300} rx={18} ry={32} fill="none" stroke={AMBAR} strokeWidth={7} />
      {L("M-24 4 L-70 76 L-80 168")}{L("M24 4 L62 100 L68 192")}
      {L("M0 0 L0 -150", 58)}
      {L(`M-26 -140 L-90 -210 L-118 -292`, 30)}
      {L(`M26 -140 L${(26 + mano[0]) / 2 + 30} ${(-140 + mano[1]) / 2 + 10} L${mano[0]} ${mano[1]}`, 30)}
      <circle cx={0} cy={-205} r={38} fill={color} stroke="#050B14" strokeWidth={10} />
      <rect x={-34} y={-14} width={68} height={22} rx={8} fill="#5B6B80" stroke="#050B14" strokeWidth={5} />
      <path d={`M0 0 Q40 -60 ${mano[0]} ${mano[1] + 6}`} stroke="#050B14" strokeWidth={18} fill="none" /><path d={`M0 0 Q40 -60 ${mano[0]} ${mano[1] + 6}`} stroke={CUERDA} strokeWidth={9} fill="none" />
      <path d="M0 0 Q-20 140 -40 420" stroke="#050B14" strokeWidth={18} fill="none" /><path d="M0 0 Q-20 140 -40 420" stroke={CUERDA} strokeWidth={9} fill="none" />
      <circle cx={0} cy={0} r={10} fill={CUERDA} stroke="#050B14" strokeWidth={4} />
    </g>
  );
};
export { useCurrentFrame };
