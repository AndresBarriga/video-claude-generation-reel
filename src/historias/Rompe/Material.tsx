// E116 · piezas de material: cuerda de perfil con rayos X, arnés plano, anillo del arnés de cerca.
import React from "react";
import { T, ALMA, ALMAS, AMBAR, cl01, linea } from "./comun";
import { C } from "../../piezas/kit";

const h = (n: number) => Math.abs(Math.sin(n * 91.7) * 4375.85) % 1; // pseudoaleatorio estable

/** Cuerda horizontal de primer plano (y, grosor g). `plana` 0–1 aplasta la zona en `xp`. `rx` = ventana de rayos X [x0,x1] (alma visible, rota en `xr`). `abierta` 0–1 = funda reventada en `xr`. */
export const CuerdaPerfil: React.FC<{ y: number; g?: number; plana?: number; xp?: number; rx?: [number, number]; xr?: number; abierta?: number; id: string }> = ({ y, g = 150, plana = 0, xp = 640, rx, xr = 540, abierta = 0, id }) => {
  const xs = Array.from({ length: 121 }, (_, i) => -60 + i * 10);
  const hw = (x: number) => g / 2 * (1 - 0.42 * plana * Math.exp(-(((x - xp) / 70) ** 2))) * (1 + 0.25 * abierta * Math.exp(-(((x - xr) / 60) ** 2)));
  const borde = linea(xs.map((x) => [x, y - hw(x)])) + " " + linea(xs.slice().reverse().map((x) => [x, y + hw(x)])).replace("M", "L") + " Z";
  const hebras = [-0.62, -0.38, -0.13, 0.13, 0.38, 0.62];
  const alma = (rot: number) => hebras.map((o, i) => {
    const pts = xs.map((x) => [x, y + o * g * 0.42 + Math.sin(x / 22 + i) * 5] as [number, number]);
    const izq = pts.filter(([x]) => x < xr - 6 - h(i) * 26), der = pts.filter(([x]) => x > xr + 6 + h(i + 9) * 26);
    return <g key={i}>{[izq, der].map((p, j) => <g key={j}><path d={linea(p)} stroke={ALMAS} strokeWidth={g * 0.16} fill="none" strokeLinecap="round" /><path d={linea(p)} stroke={ALMA} strokeWidth={g * 0.11} fill="none" strokeLinecap="round" /></g>)}
      {rot > 0 && [0, 1, 2].map((k) => { const x0 = j(izq), x1 = j2(der), yy = y + o * g * 0.42; return <g key={k} stroke={ALMA} strokeWidth={3.5} strokeLinecap="round"><path d={`M${x0} ${yy} l${10 + 8 * k} ${(k - 1) * 9}`} /><path d={`M${x1} ${yy} l${-10 - 8 * k} ${(1 - k) * 9}`} /></g>; })}
    </g>;
  });
  const j = (p: [number, number][]) => (p.length ? p[p.length - 1][0] : xr), j2 = (p: [number, number][]) => (p.length ? p[0][0] : xr);
  const ab = cl01(abierta);
  return (
    <g>
      <defs>
        <clipPath id={`${id}-c`}><path d={borde} /></clipPath>
        <pattern id={`${id}-t`} width={34} height={34} patternUnits="userSpaceOnUse" patternTransform="rotate(28)"><rect width={34} height={34} fill={C.cuerda} /><rect width={34} height={13} fill={C.cuerdaS} opacity={0.75} /><rect y={15} width={34} height={4} fill="#FFC59C" opacity={0.6} /></pattern>
        <pattern id={`${id}-u`} width={34} height={34} patternUnits="userSpaceOnUse" patternTransform="rotate(-28)"><rect width={34} height={11} fill="#7A2A06" opacity={0.35} /></pattern>
      </defs>
      <path d={borde} fill={T} transform={`translate(0 10)`} opacity={0.35} />
      <g clipPath={`url(#${id}-c)`}>
        <rect x={-80} y={y - g} width={1240} height={2 * g} fill={`url(#${id}-t)`} />
        <rect x={-80} y={y - g} width={1240} height={2 * g} fill={`url(#${id}-u)`} />
        <rect x={-80} y={y - g * 0.5} width={1240} height={g * 0.16} fill="#fff" opacity={0.18} />
        <rect x={-80} y={y + g * 0.28} width={1240} height={g * 0.24} fill="#000" opacity={0.18} />
        {rx && <g>
          <rect x={rx[0]} y={y - g} width={rx[1] - rx[0]} height={2 * g} fill="#0E2A3D" opacity={0.93} />
          <clipPath id={`${id}-r`}><rect x={rx[0]} y={y - g} width={rx[1] - rx[0]} height={2 * g} /></clipPath>
          <g clipPath={`url(#${id}-r)`}>{alma(1)}<rect x={-80} y={y - g} width={1240} height={2 * g} fill={`url(#${id}-t)`} opacity={0.16} /></g>
        </g>}
        {ab > 0 && <g>
          <ellipse cx={xr} cy={y} rx={95 * ab} ry={g * 0.5 * ab} fill="#3A1606" />
          <clipPath id={`${id}-a`}><ellipse cx={xr} cy={y} rx={95 * ab} ry={g * 0.48 * ab} /></clipPath>
          <g clipPath={`url(#${id}-a)`}>{alma(1)}</g>
        </g>}
      </g>
      <path d={borde} fill="none" stroke={T} strokeWidth={9} />
      {rx && <g>{rx.map((x, i) => <path key={i} d={`M${x} ${y - g * 0.8} V${y + g * 0.8}`} stroke="#7FE3FF" strokeWidth={6} opacity={0.9} />)}<rect x={rx[0]} y={y - g * 0.8} width={rx[1] - rx[0]} height={g * 1.6} fill="#7FE3FF" opacity={0.07} /></g>}
      {ab > 0 && Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * Math.PI * 2, r0 = 92 * ab; return <path key={i} d={`M${xr + Math.cos(a) * r0} ${y + Math.sin(a) * g * 0.5 * ab} l${Math.cos(a) * (14 + h(i) * 22) * ab} ${Math.sin(a) * (10 + h(i + 3) * 18) * ab}`} stroke={C.cuerda} strokeWidth={7} strokeLinecap="round" />; })}
    </g>
  );
};

/** ARNÉS plano sobre la mesa (vista frontal). Centro del anillo en (cx, cy). `fallo` 0–1 = encordamiento deshilachado. */
export const ArnesPlano: React.FC<{ cx: number; cy: number; s?: number; fallo?: number; color?: string; mono?: string }> = ({ cx, cy, s = 1, fallo = 0, color = "#2F5E91", mono }) => {
  const banda = (d: string, w: number, c: string) => <g><path d={d} stroke={T} strokeWidth={w + 14} fill="none" strokeLinecap="round" /><path d={d} stroke={mono ?? c} strokeWidth={w} fill="none" strokeLinecap="round" />{!mono && <path d={d} stroke="#fff" strokeWidth={3} fill="none" strokeDasharray="10 10" opacity={0.35} />}</g>;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      {banda("M-380 -230 Q-200 -120 -60 -110", 92, color)}{banda("M380 -230 Q200 -120 60 -110", 92, color)}
      {banda("M-390 -230 Q-200 -120 -60 -110", 26, "#1B2F4A")}{banda("M390 -230 Q200 -120 60 -110", 26, "#1B2F4A")}
      <rect x={-430} y={-280} width={80} height={70} rx={10} fill={mono ?? "#C8D0D9"} stroke={T} strokeWidth={10} transform="rotate(30 -390 -245)" />
      {[-1, 1].map((l) => <g key={l}>{banda(`M${l * 40} 150 C${l * 40} 330 ${l * 330} 360 ${l * 330} 200 C${l * 330} 80 ${l * 120} 90 ${l * 40} 150`, 64, color)}</g>)}
      {banda("M-56 -112 Q0 -150 56 -112", 30, "#1B2F4A")}
      {banda("M-40 150 Q0 120 40 150", 30, "#1B2F4A")}
      <rect x={-44} y={-110} width={88} height={270} rx={44} fill="none" stroke={T} strokeWidth={48} />
      <rect x={-44} y={-110} width={88} height={270} rx={44} fill="none" stroke={mono ?? "#9AA3AE"} strokeWidth={34} />
      {!mono && [-1, 1].map((l) => <path key={l} d={`M${l * 44} -40 v60 M${l * 44} 40 v60`} stroke="#5B6470" strokeWidth={5} strokeDasharray="6 7" />)}
      {fallo > 0 && <Fibras x={0} y={-128} n={16} k={fallo} ancho={90} />}
      {fallo > 0 && <Fibras x={0} y={136} n={14} k={fallo} ancho={80} />}
    </g>
  );
};
/** Pelos de fibra rota (deshilachado). */
export const Fibras: React.FC<{ x: number; y: number; n?: number; k: number; ancho?: number; color?: string }> = ({ x, y, n = 14, k, ancho = 80, color = "#F3F0E6" }) => (
  <g stroke={color} strokeWidth={4} strokeLinecap="round" opacity={cl01(k * 2)}>
    {Array.from({ length: n }, (_, i) => { const xx = x - ancho / 2 + (ancho * i) / (n - 1), a = -Math.PI / 2 + (h(i) - 0.5) * 2.2; const l = (16 + h(i + 5) * 26) * cl01(k); return <path key={i} d={`M${xx} ${y} q${Math.cos(a) * l * 0.5 + 6} ${Math.sin(a) * l * 0.5} ${Math.cos(a) * l} ${Math.sin(a) * l}`} fill="none" />; })}
  </g>
);

/** ANILLO del arnés de cerca (cinta cosida vertical). Coordenadas locales (centro 0,0). `gasto` 0–1 marca dónde roza (arriba) · `rompe` 0–1 abre el anillo por el lado izquierdo. */
export const AnilloCerca: React.FC<{ gasto?: number; rompe?: number; color?: string; cuerpo?: boolean }> = ({ gasto = 0, rompe = 0, color = "#9AA3AE", cuerpo = true }) => {
  const r = cl01(rompe), w = 64, caida = 150 * r * r;
  const arriba = "M-70 -40 L-70 -120 Q-70 -200 0 -200 Q70 -200 70 -120 L70 60", abajo = `M70 60 L70 120 Q70 200 0 200 Q-70 200 -70 120 L-70 ${-10 + 40 * (1 - r)}`;
  const cinta = (d: string, dy = 0) => <g transform={`translate(0 ${dy})`}><path d={d} stroke={T} strokeWidth={w + 14} fill="none" /><path d={d} stroke={color} strokeWidth={w} fill="none" /><path d={d} stroke="#6E7782" strokeWidth={4} strokeDasharray="12 9" fill="none" transform="translate(0 0)" /></g>;
  return (
    <g>
      {cuerpo && <path d="M-260 -230 Q0 -170 260 -230 L260 -150 Q0 -100 -260 -150 Z" fill="#1E2C40" stroke={T} strokeWidth={10} />}
      {cinta(arriba)}
      {cinta(abajo, caida)}
      {cuerpo && <path d="M-200 236 Q0 200 200 236 L200 300 Q0 270 -200 300 Z" fill="#1E2C40" stroke={T} strokeWidth={10} transform={`translate(0 ${caida})`} />}
      {gasto > 0 && <g>
        <Fibras x={-70} y={-150} n={9} k={gasto} ancho={58} />
        <Fibras x={70} y={-150} n={9} k={gasto} ancho={58} />
        <path d="M-102 -170 v58 M102 -170 v58" stroke={AMBAR} strokeWidth={8} opacity={cl01(gasto * 2) * 0.9} strokeLinecap="round" />
      </g>}
      {r > 0 && <g><Fibras x={-70} y={-40} n={10} k={r} ancho={60} /><g transform={`translate(0 ${caida}) scale(1 -1) translate(0 ${10})`}><Fibras x={-70} y={-(-10 + 40 * (1 - r)) + 10} n={10} k={r} ancho={60} /></g></g>}
    </g>
  );
};
