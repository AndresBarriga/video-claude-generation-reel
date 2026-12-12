// Rocas con textura (silueta irregular, luz desde arriba-izquierda, cara iluminada, sombra, grietas, liquen y grano),
// el hito hecho con ellas (con física de patada), y la bota de montaña con su pierna (nunca flota: la pernera sale de cuadro).
import React from "react";
import { random } from "remotion";

const T = "#1B1F29";
const PAL: Record<string, [string, string, string]> = {
  gris: ["#9A938A", "#C4BDB2", "#6F695F"],
  caliza: ["#B9B1A3", "#DCD5C8", "#8A8274"],
  oscura: ["#7F7A72", "#A8A298", "#57534C"],
  ocre: ["#A8957A", "#CDBC9F", "#7A6A54"],
};

/** Contorno de roca redondeado e irregular (camino por puntos medios). Base algo plana para que apoye. */
const contorno = (rx: number, ry: number, seed: string, n = 9) => {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + (random(`${seed}a${i}`) - 0.5) * 0.35;
    const k = 0.82 + random(`${seed}r${i}`) * 0.26;
    let x = Math.cos(a) * rx * k, y = Math.sin(a) * ry * k;
    if (y > ry * 0.62) y = ry * 0.62 + (y - ry * 0.62) * 0.25; // base plana
    return [x, y] as const;
  });
  const mid = (p: readonly number[], q: readonly number[]) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  let d = `M${m0[0].toFixed(1)} ${m0[1].toFixed(1)}`;
  pts.forEach((p, i) => { const m = mid(p, pts[(i + 1) % n]); d += ` Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`; });
  return d + " Z";
};

/** Una roca. Origen = centro. `trazo` = grosor del contorno en unidades locales. */
export const Roca: React.FC<{ rx: number; ry: number; seed: string; tono?: keyof typeof PAL; liquen?: boolean; trazo?: number; detalle?: boolean }> = ({ rx, ry, seed, tono = "gris", liquen = true, trazo = 5, detalle = true }) => {
  const id = React.useId().replace(/:/g, "");
  const [base, luz, sombra] = PAL[tono];
  const d = contorno(rx, ry, seed);
  const r = (k: string) => random(`${seed}${k}`);
  return (
    <g>
      <defs><clipPath id={`rc${id}`}><path d={d} /></clipPath></defs>
      <path d={d} fill={base} />
      <g clipPath={`url(#rc${id})`}>
        {/* sombra abajo-derecha */}
        <ellipse cx={rx * 0.45} cy={ry * 0.75} rx={rx * 1.05} ry={ry * 0.85} fill={sombra} opacity={0.75} />
        {/* cara iluminada arriba-izquierda (faceta) */}
        <path d={`M${-rx * 1.1} ${-ry * 0.05} L${-rx * (0.35 + r("f1") * 0.2)} ${-ry * 1.2} L${rx * (0.35 + r("f2") * 0.3)} ${-ry * 1.2} L${rx * (0.05 + r("f3") * 0.25)} ${-ry * (0.25 + r("f4") * 0.2)} L${-rx * (0.2 + r("f5") * 0.2)} ${ry * 0.05} Z`} fill={luz} opacity={0.9} />
        {/* arista de la faceta */}
        <path d={`M${rx * (0.05 + r("f3") * 0.25)} ${-ry * (0.25 + r("f4") * 0.2)} L${-rx * (0.2 + r("f5") * 0.2)} ${ry * 0.05}`} stroke={sombra} strokeWidth={trazo * 0.45} opacity={0.6} strokeLinecap="round" />
        {detalle && <>
          {/* grano */}
          {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={(r(`gx${i}`) - 0.5) * rx * 1.7} cy={(r(`gy${i}`) - 0.5) * ry * 1.6} r={Math.max(1.2, rx * 0.025) * (0.6 + r(`gr${i}`))} fill={i % 3 ? sombra : luz} opacity={0.55} />)}
          {/* grieta */}
          {r("g") > 0.35 && <path d={`M${(r("c0") - 0.2) * rx} ${-ry * 0.9} l${rx * 0.12} ${ry * 0.35} l${-rx * 0.08} ${ry * 0.3} l${rx * 0.1} ${ry * 0.3}`} stroke={T} strokeWidth={trazo * 0.4} fill="none" opacity={0.45} strokeLinecap="round" strokeLinejoin="round" />}
          {/* liquen */}
          {liquen && r("l") > 0.45 && Array.from({ length: 3 }, (_, i) => <circle key={i} cx={(r(`lx`) - 0.6) * rx * 0.9 + i * rx * 0.1} cy={-ry * (0.35 + r(`ly${i}`) * 0.3) + i * 3} r={rx * (0.08 + r(`lr${i}`) * 0.07)} fill={r("lc") > 0.5 ? "#C8C46A" : "#E0A24A"} opacity={0.85} />)}
        </>}
      </g>
      <path d={d} fill="none" stroke={T} strokeWidth={trazo} strokeLinejoin="round" />
    </g>
  );
};

/** Piedras de un hito (de abajo arriba): [dx, rx, ry, seed, tono]. */
type Pz = { dx: number; rx: number; ry: number; seed: string; tono: keyof typeof PAL };
const apilar = (ps: Omit<Pz, "seed">[], s0: string) => {
  let y = 0;
  return ps.map((p, i) => { const cy = y - p.ry * 0.85; y = cy - p.ry * 0.7; return { ...p, seed: `${s0}${i}`, cy }; });
};
export const HITO_P = apilar([
  { dx: 0, rx: 52, ry: 24, tono: "gris" }, { dx: -6, rx: 44, ry: 20, tono: "caliza" }, { dx: 7, rx: 36, ry: 17, tono: "oscura" },
  { dx: -3, rx: 28, ry: 14, tono: "gris" }, { dx: 4, rx: 19, ry: 11, tono: "caliza" },
], "h");
export const TOPE_H = HITO_P[HITO_P.length - 1].cy - HITO_P[HITO_P.length - 1].ry;
export const TORRE_P = apilar([
  { dx: 0, rx: 30, ry: 13, tono: "caliza" }, { dx: 5, rx: 22, ry: 10, tono: "gris" }, { dx: -4, rx: 18, ry: 9, tono: "ocre" }, { dx: 6, rx: 15, ry: 8, tono: "caliza" },
  { dx: -2, rx: 12, ry: 7, tono: "oscura" }, { dx: 3, rx: 10, ry: 6, tono: "gris" }, { dx: 0, rx: 8, ry: 5, tono: "caliza" },
], "t");

/** Hito con rocas texturizadas. `patada` = fotogramas desde el impacto (≤0 intacto). `extra` 0–1 baja una piedra encima. */
export const HitoR: React.FC<{ x: number; y: number; s?: number; torre?: boolean; patada?: number; extra?: number; seed?: string }> = ({ x, y, s = 1, torre, patada = -1, extra = 0, seed = "" }) => {
  const P = torre ? TORRE_P : HITO_P, tz = 5 / Math.sqrt(s);
  const top = P[P.length - 1];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={torre ? 40 : 66} ry={9} fill="#000" opacity={0.2} />
      {P.map((p, i) => {
        let px = p.dx, py = p.cy, rot = 0;
        if (patada > 0) {
          const t = patada, g = 1.3, rr = (k: string) => random(`${seed}${p.seed}${k}`);
          const alt = i / (P.length - 1);
          const vx = 3 + alt * 14 + rr("vx") * 6, vy = -(3 + alt * 9 + rr("vy") * 7), w = (rr("w") - 0.4) * 16 * (0.3 + alt);
          const yf = -p.ry * 0.85; // reposo en el suelo
          const disc = vy * vy - 2 * g * (py - yf);
          const tl = disc > 0 ? (-vy + Math.sqrt(disc)) / g : 0;
          if (t < tl) { px += vx * t; py += vy * t + 0.5 * g * t * t; rot = w * t; }
          else {
            const u = t - tl, dec = 1 - Math.exp(-u / 7);
            px += vx * tl + vx * 0.45 * 7 * dec; py = yf - Math.abs(Math.sin(u * 0.55)) * 22 * Math.exp(-u / 4) * alt; const rl = w * tl, obj = Math.round(rl / 180) * 180; rot = rl + (obj - rl) * Math.min(1, u / 6);
          }
        }
        return <g key={i} transform={`translate(${px} ${py}) rotate(${rot})`}><Roca rx={p.rx} ry={p.ry} seed={seed + p.seed} tono={p.tono} trazo={tz} /></g>;
      })}
      {extra > 0 && <g transform={`translate(${top.dx + 2} ${top.cy - top.ry * 1.45 - 90 * (1 - extra)})`}><Roca rx={16} ry={9} seed={`${seed}ex`} tono="ocre" trazo={tz} liquen={false} /></g>}
    </g>
  );
};

/** Bota de montaña de perfil, mirando a +x. Origen = bajo el talón. Largo ~220. */
export const Bota2: React.FC = () => (
  <g>
    {/* caña acolchada */}
    <path d="M-10 -200 L70 -200 Q86 -200 84 -180 L80 -110 L-6 -100 Z" fill="#5A3A22" stroke={T} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-12 -206 Q30 -222 74 -206 L72 -188 Q30 -200 -10 -190 Z" fill="#2F3A4A" stroke={T} strokeWidth={6} strokeLinejoin="round" />
    {/* empeine */}
    <path d="M-6 -104 L80 -112 Q120 -96 160 -74 Q205 -60 214 -36 L214 -18 L-14 -18 Q-22 -60 -6 -104 Z" fill="#8A5A33" stroke={T} strokeWidth={7} strokeLinejoin="round" />
    {/* panel de refuerzo */}
    <path d="M-12 -40 Q30 -62 70 -48 Q110 -34 150 -30 L214 -30 L214 -18 L-14 -18 Z" fill="#6B4226" />
    {/* puntera de goma */}
    <path d="M160 -70 Q206 -58 216 -32 L216 -18 L150 -18 Q148 -48 160 -70 Z" fill="#2B2B2B" stroke={T} strokeWidth={6} strokeLinejoin="round" />
    {/* cordones y ganchos */}
    {[0, 1, 2, 3, 4].map((i) => <g key={i}><circle cx={74 + i * 18} cy={-176 + i * 22 + (i > 2 ? 0 : 0)} r={5} fill="#C9CED6" stroke={T} strokeWidth={3} /></g>)}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${66 + i * 18} ${-168 + i * 22} L${92 + i * 18} ${-158 + i * 22}`} stroke="#D9493A" strokeWidth={7} strokeLinecap="round" />)}
    <path d="M72 -180 q-20 -18 -6 -30 M72 -180 q14 -22 26 -14" stroke="#D9493A" strokeWidth={6} fill="none" strokeLinecap="round" />
    {/* costuras */}
    <path d="M-2 -96 Q60 -104 112 -92" stroke="#E0B98C" strokeWidth={3} strokeDasharray="8 7" fill="none" />
    {/* entresuela y suela con tacos */}
    <path d="M-18 -20 L218 -20 L218 -6 L-18 -6 Z" fill="#E8E2D6" stroke={T} strokeWidth={6} />
    <path d={`M-18 -6 L218 -6 L216 12 ${Array.from({ length: 10 }, (_, i) => `L${200 - i * 22} 12 L${196 - i * 22} 20 L${186 - i * 22} 20 L${182 - i * 22} 12`).join(" ")} L-16 12 Z`} fill="#24262B" stroke={T} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/** Pierna con bota: la cadera está fuera de cuadro (arriba-izquierda); `ang` grados de la pierna (0 = vertical). */
export const PiernaBota: React.FC<{ hx: number; hy: number; largo: number; ang: number; s?: number; estela?: number }> = ({ hx, hy, largo, ang, s = 0.6, estela = 0 }) => {
  const a = (ang * Math.PI) / 180, bx = hx + Math.sin(a) * largo, by = hy + Math.cos(a) * largo, w = 150 * s;
  return (
    <g>
      {estela > 0 && [1, 2, 3].map((k) => { const a2 = ((ang - k * 9) * Math.PI) / 180; return <path key={k} d={`M${hx + Math.sin(a2) * largo * 0.9} ${hy + Math.cos(a2) * largo * 0.9} A${largo} ${largo} 0 0 0 ${hx + Math.sin(a2 + 0.12) * largo} ${hy + Math.cos(a2 + 0.12) * largo}`} stroke="#fff" strokeWidth={10 - k * 2} opacity={estela * (0.7 - k * 0.15)} fill="none" strokeLinecap="round" />; })}
      <path d={`M${hx} ${hy} L${bx} ${by}`} stroke={T} strokeWidth={w + 14} />
      <path d={`M${hx} ${hy} L${bx} ${by}`} stroke="#3C4A5E" strokeWidth={w} />
      <path d={`M${hx + Math.cos(a) * w * 0.25} ${hy - Math.sin(a) * w * 0.25} L${bx + Math.cos(a) * w * 0.25} ${by - Math.sin(a) * w * 0.25}`} stroke="#4C5D75" strokeWidth={w * 0.25} />
      <g transform={`translate(${bx} ${by}) rotate(${-ang}) scale(${s}) translate(-30 205)`}><Bota2 /></g>
    </g>
  );
};
