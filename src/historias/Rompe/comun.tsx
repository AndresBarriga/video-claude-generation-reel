// E116 «Cuerda y arnés que se rompen por dentro». Escenario: mesa de revisar material (tapete oscuro con cuadrícula), primer plano.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
export { C, Chip, Sello, Lupa, Agarre, golpe, type P } from "../../piezas/kit";
import { C, Agarre } from "../../piezas/kit";

export const T = "#0A0F18", ROJO = "#FF4A3D", VERDE = "#3FB56B", AMBAR = "#FFC83D", ALMA = "#E9E2D0", ALMAS = "#B9AF98";
export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const tramo = (f: number, a: number, b: number) => cl01((f - a) / Math.max(1, b - a));
export const sv = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };
export const rebote = (t: number) => { const x = cl01(t); return 1 + 0.18 * Math.sin(x * Math.PI) * (1 - x); };
type Pt = [number, number];
export const linea = (p: Pt[]) => p.map((q, i) => `${i ? "L" : "M"}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" ");

export const Pantalla: React.FC<{ children: React.ReactNode; vb?: string }> = ({ children, vb = "0 0 1080 1920" }) => <svg viewBox={vb} width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>{children}</svg>;

/** Tapete de revisar material: verde petróleo oscuro, cuadrícula fina y viñeta. */
export const Mesa: React.FC = () => (
  <g>
    <defs>
      <radialGradient id="rp-mesa" cx="0.5" cy="0.52" r="0.75"><stop offset="0" stopColor="#24414A" /><stop offset="1" stopColor="#0C171C" /></radialGradient>
      <pattern id="rp-cuad" width={60} height={60} patternUnits="userSpaceOnUse"><path d="M60 0 H0 V60" fill="none" stroke="#5E8A8F" strokeWidth={1.5} opacity={0.22} /></pattern>
    </defs>
    <rect width={1080} height={1920} fill="url(#rp-mesa)" />
    <rect width={1080} height={1920} fill="url(#rp-cuad)" />
    {[300, 600, 900].map((x) => <path key={x} d={`M${x} 0 V1920`} stroke="#7FB0B4" strokeWidth={2.5} opacity={0.12} />)}
  </g>
);

/** Cuerda gruesa de primer plano con trenzado de funda (espiga) y trazador azul. */
export const Cabo: React.FC<{ pts: Pt[]; w?: number; dim?: number }> = ({ pts, w = 58, dim = 0 }) => {
  const d = linea(pts), marcas: React.ReactNode[] = [];
  let acc = 0, n = 0;
  const paso = w * 0.34, hw = w / 2;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], L = Math.hypot(x1 - x0, y1 - y0);
    if (L < 0.01) continue;
    const tx = (x1 - x0) / L, ty = (y1 - y0) / L, nx = -ty, ny = tx;
    for (let u = paso - acc; u <= L; u += paso) {
      const px = x0 + tx * u, py = y0 + ty * u, lado = n % 2 ? 1 : -1, c = n % 6 === 0 ? "#2E5FB8" : C.cuerdaS;
      const ax = px + nx * lado * hw * 0.86, ay = py + ny * lado * hw * 0.86, bx = px + tx * paso * 0.9, by = py + ty * paso * 0.9;
      marcas.push(<path key={n} d={`M${ax.toFixed(1)} ${ay.toFixed(1)} Q${(px + nx * lado * hw * 0.3 + tx * paso * 0.6).toFixed(1)} ${(py + ny * lado * hw * 0.3 + ty * paso * 0.6).toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`} stroke={c} strokeWidth={w * 0.13} strokeLinecap="round" fill="none" opacity={0.85} />);
      n++;
    }
    acc = (acc + L) % paso;
  }
  return (
    <g opacity={1 - dim * 0.6}>
      <path d={d} stroke={T} strokeWidth={w + 12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} stroke={C.cuerda} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {marcas}
      <path d={d} transform={`translate(${w * 0.06} ${w * 0.18})`} stroke="#000" strokeWidth={w * 0.3} fill="none" opacity={0.16} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} transform={`translate(${-w * 0.1} ${-w * 0.16})`} stroke="#FFE2CC" strokeWidth={w * 0.1} fill="none" opacity={0.55} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** Bucle de cuerda que sujeta un puño: `punta` 0 = U redonda (sana) · 1 = doblez en punta (alma rota). Coordenadas locales: puño en (0,0). */
export const bucle = (punta: number, r = 118, alto = 300, n = 64, g = 26, yb = 240): Pt[] => {
  const ya = -alto, apice = ya - r * 1.55, out: Pt[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n; // 0 = abajo izq → 0.5 = arriba → 1 = abajo der
    const lado = t < 0.5 ? -1 : 1, u = t < 0.5 ? t * 2 : (1 - t) * 2; // u 0 abajo → 1 arriba
    let uX: number, uY: number, vX: number, vY: number;
    if (u < 0.55) { const k = u / 0.55; const x = g + (r - g) * sv(k); uX = vX = lado * x; uY = vY = yb + (ya - yb) * k; }
    else { const k = (u - 0.55) / 0.45; uX = lado * r * Math.cos(k * Math.PI / 2); uY = ya - r * Math.sin(k * Math.PI / 2); vX = lado * r * (1 - k); vY = ya + (apice - ya) * k; }
    out.push([uX + (vX - uX) * punta, uY + (vY - uY) * punta]);
  }
  return out;
};
/** Puño (kit) que sujeta un bucle. x,y = centro del puño. */
export const ManoBucle: React.FC<{ x: number; y: number; s?: number; punta: number; aro?: number; tiembla?: number }> = ({ x, y, s = 1, punta, aro = 0, tiembla = 0 }) => {
  const f = useCurrentFrame(), pts = bucle(punta).map(([a, b]) => [x + a * s, y + b * s] as Pt), top = pts[Math.floor(pts.length / 2)];
  return (
    <g>
      <AgarreLocal x={x} y={y} s={s} tiembla={tiembla}><Cabo pts={pts.map(([a, b]) => [a - x, b - y] as Pt)} w={58 * s} /></AgarreLocal>
      {aro > 0 && <g opacity={cl01(aro * 2)}>
        <circle cx={top[0]} cy={top[1] + 10 * s} r={(150 + 8 * Math.sin(f / 4)) * s * rebote(aro)} fill="none" stroke={T} strokeWidth={34 * s} />
        <circle cx={top[0]} cy={top[1] + 10 * s} r={(150 + 8 * Math.sin(f / 4)) * s * rebote(aro)} fill="none" stroke={ROJO} strokeWidth={20 * s} />
      </g>}
    </g>
  );
};
const AgarreLocal: React.FC<{ x: number; y: number; s: number; tiembla: number; children: React.ReactNode }> = ({ x, y, s, tiembla, children }) => (
  <Agarre x={x} y={y} s={s * 1.25} rot={-6} cierra={1} piel="#C98E66" pielS="#9E6A47" manga="#3B5B8C" tiembla={tiembla}>{children}</Agarre>
);

/** Titular de dos líneas, la segunda en rojo. Está entero desde el fotograma 0. */
export const Titular: React.FC<{ a: string; b: string; top?: number; tam?: number; k?: number }> = ({ a, b, top = 470, tam = 112, k = 1 }) => {
  const st = { fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1.02, WebkitTextStroke: `${tam * 0.1}px #050B14`, paintOrder: "stroke fill" } as const;
  return (
    <div style={{ position: "absolute", top, left: 40, right: 40, textAlign: "center", opacity: cl01(k * 2), transform: `scale(${0.92 + 0.08 * cl01(k)})` }}>
      <div style={{ ...st, color: "#fff" }}>{a}</div><div style={{ ...st, color: ROJO }}>{b}</div>
    </div>
  );
};
/** Rótulo de una línea (Figtree en píldora o titular). */
export const Rotulo: React.FC<{ texto: string; top: number; k: number; color?: string; tam?: number; fondo?: string; cx?: number }> = ({ texto, top, k, color = "#fff", tam = 64, fondo = "rgba(5,11,20,.86)", cx = 540 }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top, left: cx - 540, width: 1080, display: "flex", justifyContent: "center", opacity: cl01(k * 2), transform: `scale(${rebote(k) * (0.85 + 0.15 * cl01(k))})` }}>
    <div style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, color, background: fondo, borderRadius: 26, padding: "12px 34px", whiteSpace: "nowrap", letterSpacing: 1 }}>{texto}</div>
  </div>
);
