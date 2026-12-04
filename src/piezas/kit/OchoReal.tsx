// OCHO REAL (4-dic): nudo de ocho calcado de un dibujo técnico (forma real, no el número «8»), con cruces por encima/debajo
// alternos y el repaso (ocho por seno / follow-through) como segunda cuerda paralela. Coordenadas locales: el nudo ocupa
// ~ x −130…120, y −235…235; abajo sale el bucle al arnés y arriba la cuerda que sube.
import React from "react";
import { C } from "./base";

type Pt = { x: number; y: number };
// Línea central del ocho sencillo (calcada a 2× y escalada 0,42), desde la salida de abajo hasta la cuerda de arriba.
const RAW: [number, number][] = [[385, 1120], [392, 980], [400, 880], [440, 760], [490, 640], [535, 520], [565, 400], [545, 290], [480, 210], [400, 170], [300, 152], [190, 160], [100, 220], [70, 310], [110, 395], [210, 455], [340, 495], [450, 545], [545, 600], [620, 670], [645, 760], [605, 840], [500, 885], [380, 885], [270, 830], [210, 720], [215, 600], [260, 500], [305, 400], [330, 270], [335, 140], [335, 0]];
const BASE: Pt[] = RAW.map(([x, y]) => ({ x: (x - 370) * 0.55, y: (y - 560) * 0.55 }));

const catmull = (p: Pt[], n = 14): Pt[] => {
  const o: Pt[] = [];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)];
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      o.push({
        x: 0.5 * (2 * b.x + (-a.x + c.x) * t + (2 * a.x - 5 * b.x + 4 * c.x - d.x) * t2 + (-a.x + 3 * b.x - 3 * c.x + d.x) * t3),
        y: 0.5 * (2 * b.y + (-a.y + c.y) * t + (2 * a.y - 5 * b.y + 4 * c.y - d.y) * t2 + (-a.y + 3 * b.y - 3 * c.y + d.y) * t3),
      });
    }
  }
  o.push(p[p.length - 1]);
  return o;
};
/** Reparte los puntos a distancia constante (`paso` px). */
const remuestra = (a: Pt[], paso: number): Pt[] => {
  const o: Pt[] = [a[0]]; let resto = 0;
  for (let i = 1; i < a.length; i++) {
    let p = a[i - 1]; const q = a[i]; let l = Math.hypot(q.x - p.x, q.y - p.y);
    while (resto + l >= paso) { const t = (paso - resto) / l; p = { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t }; o.push(p); l = Math.hypot(q.x - p.x, q.y - p.y); resto = 0; }
    resto += l;
  }
  o.push(a[a.length - 1]);
  return o;
};
/** Suaviza la línea central (quita los quiebros del calco) sin mover los extremos. */
const suaviza = (a: Pt[], veces: number): Pt[] => {
  let p = a.map((q) => ({ ...q }));
  for (let v = 0; v < veces; v++) {
    const q = p.map((r) => ({ ...r }));
    for (let i = 6; i < p.length - 6; i++) q[i] = { x: (p[i - 1].x + 2 * p[i].x + p[i + 1].x) / 4, y: (p[i - 1].y + 2 * p[i].y + p[i + 1].y) / 4 };
    p = q;
  }
  return p;
};
const C0 = remuestra(suaviza(remuestra(catmull(BASE, 24), 3), 160), 3);
const W = 24; // media separación: las dos cuerdas del repaso, paralelas a ±W de la línea central
const normal = (a: Pt[], i: number) => {
  const p = a[Math.max(0, i - 3)], q = a[Math.min(a.length - 1, i + 3)], dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1;
  return { x: -dy / l, y: dx / l };
};
const off = (a: Pt[], d: number) => a.map((p, i) => { const n = normal(a, i); return { x: p.x + n.x * d, y: p.y + n.y * d }; });
const S1 = off(C0, -W), S2 = off(C0, W);
const near = (q: [number, number]) => { const t = { x: (q[0] - 370) * 0.55, y: (q[1] - 560) * 0.55 }; let b = 0, bd = 1e9; C0.forEach((p, i) => { const d = Math.hypot(p.x - t.x, p.y - t.y); if (d < bd) { bd = d; b = i; } }); return b; };
const dOf = (a: Pt[], i0 = 0, i1 = a.length - 1) => a.slice(Math.max(0, i0), Math.min(a.length, i1 + 1)).map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
// Tramos que van POR ENCIMA en cada cruce (alternos, como en el nudo real). Empiezan y acaban en tramos rectos, lejos del cruce.
const ENCIMA: [number, number][] = [[near([328, 300]), near([335, 60])], [near([170, 435]), near([380, 510])], [near([445, 740]), near([545, 470])], [near([530, 878]), near([320, 860])]].map(([a, b]) => [Math.min(a, b), Math.max(a, b)] as [number, number]);

const Tramo: React.FC<{ pts: Pt[]; claro?: boolean; w?: number; cap?: "round" | "butt" }> = ({ pts, claro, w = 34, cap = "round" }) => {
  const d = dOf(pts), brillo = dOf(off(pts, -w * 0.2));
  return (
    <g>
      <path d={d} stroke={C.cuerdaS} strokeWidth={w + 10} fill="none" strokeLinecap={cap} strokeLinejoin="round" />
      <path d={d} stroke={claro ? "#FF9A4A" : C.cuerda} strokeWidth={w} fill="none" strokeLinecap={cap} strokeLinejoin="round" />
      <path d={brillo} stroke={claro ? "#FFD7B8" : "#FFB688"} strokeWidth={w * 0.24} fill="none" strokeLinecap={cap} strokeLinejoin="round" opacity={0.9} />
    </g>
  );
};
const linea = (d: string): Pt[] => { // tramo sencillo a partir de una curva cúbica «M x y C ...»
  const n = d.match(/-?[\d.]+/g)!.map(Number), P = [{ x: n[0], y: n[1] }, { x: n[2], y: n[3] }, { x: n[4], y: n[5] }, { x: n[6], y: n[7] }], o: Pt[] = [];
  for (let k = 0; k <= 40; k++) { const t = k / 40, m = 1 - t; o.push({ x: m * m * m * P[0].x + 3 * m * m * t * P[1].x + 3 * m * t * t * P[2].x + t * t * t * P[3].x, y: m * m * m * P[0].y + 3 * m * m * t * P[1].y + 3 * m * t * t * P[2].y + t * t * t * P[3].y }); }
  return o;
};

/** Punto (local) donde acaba el repaso `t` (0–1), para colgar la punta suelta. */
export const puntoReal = (t: number): Pt => S2[Math.round(Math.min(1, Math.max(0, t)) * (S2.length - 1))];
/** Centros de los cinco pares paralelos (local), en orden de lectura. */
export const paresReal = (): Pt[] => [[300, 155], [560, 340], [395, 520], [212, 690], [640, 740]].map((q) => C0[near(q as [number, number])]);

/** `repaso` 0–1 = cuánto del ocho está repasado (1 = terminado). `cola` = largo de la punta que sobra arriba (solo si repaso = 1).
 *  `falta` marca en rojo discontinuo lo que queda por repasar. `arriba` = largo de la cuerda que sube. */
export const OchoReal: React.FC<{ x: number; y: number; s?: number; repaso?: number; cola?: number; falta?: boolean; arriba?: number; arnes?: string; bucle?: boolean; dy?: number; lazo?: number; banda?: boolean; rot?: number }> = ({ x, y, s = 1, repaso = 1, cola = 120, falta, arriba = 260, arnes = "#3A4150", bucle = true, dy = 0, lazo = 90, banda = true, rot = 0 }) => {
  const n = S1.length - 1, iR = Math.round(Math.min(1, Math.max(0, repaso)) * n);
  const a0 = S1[0], b0 = S2[0], top = S1[n], top2 = S2[n];
  const lz = linea(`M${a0.x} ${a0.y} C${a0.x} ${a0.y + lazo * 1.33} ${b0.x} ${b0.y + lazo * 1.33} ${b0.x} ${b0.y}`);
  const sube = linea(`M${top.x} ${top.y} C${top.x} ${top.y - arriba * 0.5} ${top.x + 10} ${top.y - arriba * 0.8} ${top.x + 16} ${top.y - arriba}`);
  const tail = linea(`M${top2.x} ${top2.y} C${top2.x} ${top2.y - cola * 0.6} ${top2.x + cola * 0.1} ${top2.y - cola * 0.9} ${top2.x + cola * 0.25} ${top2.y - cola}`);
  return (
    <g transform={`translate(${x} ${y + dy}) rotate(${rot}) scale(${s})`}>
      {bucle && banda && <rect x={(a0.x + b0.x) / 2 - 130} y={a0.y + 40} width={260} height={46} rx={18} fill={arnes} stroke="#050B14" strokeWidth={8} />}
      <Tramo pts={[...(repaso >= 1 ? [...tail].reverse() : []), ...S2.slice(0, Math.max(1, iR) + 1).reverse(), ...(bucle ? [...lz].reverse() : []), ...S1, ...sube]} />
      {iR > 1 && <Tramo pts={[...S2.slice(0, iR + 1), ...(repaso >= 1 ? tail : [])]} claro cap="butt" />}
      {ENCIMA.map(([i0, i1], k) => <g key={k}><Tramo pts={S1.slice(i0, i1 + 1)} cap="butt" />{iR >= i1 && <Tramo pts={S2.slice(i0, i1 + 1)} claro cap="butt" />}</g>)}
      {falta && repaso < 1 && <path d={dOf(S2, iR, n)} stroke="#E5483B" strokeWidth={16} fill="none" strokeDasharray="16 14" strokeLinecap="round" opacity={0.9} />}
    </g>
  );
};
