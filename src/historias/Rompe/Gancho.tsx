// E116 · gancho: dos manos doblan la cuerda; sana haría una U, esta se queda en punta. Destello de rayos X en «rota.».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type P, Pantalla, Mesa, Cabo, bucle, Titular, Agarre, golpe, tramo, sv, cl01, ROJO, T, ALMA, ALMAS, rebote, linea } from "./comun";

type Pt = [number, number];
const CX = 540, CY = 1450, W = 80;
/** Estado del plano: punta 0 U / 1 punta · abre 0 doblada / 1 casi recta · aro, titulo, rayos 0–1 · f para el pulso de las manos. */
export type Estado = { f: number; punta: number; abre?: number; aro?: number; titulo?: number; rayos?: number; dx?: number; z?: number };

const Rayos: React.FC<{ pts: Pt[]; k: number }> = ({ pts, k }) => {
  const m = Math.floor(pts.length / 2), [ax, ay] = pts[m], R = 105;
  const nrm = (i: number): Pt => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; };
  const hebra = (o: number, i0: number, i1: number) => linea(Array.from({ length: i1 - i0 + 1 }, (_, j) => { const i = i0 + j, n = nrm(i); return [pts[i][0] + n[0] * o, pts[i][1] + n[1] * o] as Pt; }));
  return (
    <g opacity={cl01(k * 1.5)}>
      <clipPath id="rp-rx"><circle cx={ax} cy={ay + 20} r={R} /></clipPath>
      <circle cx={ax} cy={ay + 20} r={R} fill="#0E2A3D" />
      <g clipPath="url(#rp-rx)">
        {[-22, -8, 8, 22].map((o, j) => <g key={j}>{[[m - 16, m - 2 - (j % 2)], [m + 2 + (j % 2), m + 16]].map(([a, b], q) => <g key={q}><path d={hebra(o, a, b)} stroke={ALMAS} strokeWidth={13} fill="none" strokeLinecap="round" /><path d={hebra(o, a, b)} stroke={ALMA} strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}</g>)}
      </g>
      <circle cx={ax} cy={ay + 20} r={R} fill="none" stroke="#7FE3FF" strokeWidth={8} />
    </g>
  );
};

export const PlanoGancho: React.FC<Estado> = ({ f, punta, abre = 0, aro = 1, titulo = 1, rayos = 0, dx = 0, z = 1 }) => {
  const pulso = 6 * Math.sin(f / 6) * (1 - abre);
  const loc = bucle(punta, 110 + 170 * abre, 330 - 150 * abre + pulso, 64, 250, 700);
  const pts = loc.map(([a, b]) => [CX + a, CY + b] as Pt), m = Math.floor(pts.length / 2);
  const enY = (lado: number) => { const lst = lado < 0 ? pts.slice(0, m) : pts.slice(m); let best = lst[0]; for (const p of lst) if (Math.abs(p[1] - CY) < Math.abs(best[1] - CY)) best = p; const i = pts.indexOf(best), a = pts[Math.max(0, i - 2)], b = pts[Math.min(pts.length - 1, i + 2)]; const [ux, uy] = lado < 0 ? [b[0] - a[0], b[1] - a[1]] : [a[0] - b[0], a[1] - b[1]]; return { x: best[0], ang: (Math.atan2(ux, -uy) * 180) / Math.PI }; };
  const izq = enY(-1), der = enY(1), [ax, ay] = pts[m];
  const mano = (lado: number, x: number, ang: number) => (
    <Agarre x={x} y={CY} s={1.45} rot={ang} espejo={lado > 0} cierra={1} piel="#C98E66" pielS="#9E6A47" manga="#3B5B8C">
      <g transform={`translate(${-x} ${-CY})`}><Cabo pts={lado < 0 ? pts.slice(0, m + 1) : pts.slice(m)} w={W} /></g>
    </Agarre>
  );
  return (
    <AbsoluteFill>
      <Pantalla><Mesa />
        <g transform={`translate(${dx} 0) translate(${CX} ${CY - 300}) scale(${z}) translate(${-CX} ${-CY + 300})`}>
          {mano(-1, izq.x, izq.ang)}{mano(1, der.x, der.ang)}
          {rayos > 0 && <Rayos pts={pts} k={rayos} />}
          {aro > 0 && <g opacity={cl01(aro * 2)}>
            <circle cx={ax} cy={ay + 20} r={(160 + 8 * Math.sin(f / 4)) * rebote(aro)} fill="none" stroke={T} strokeWidth={34} />
            <circle cx={ax} cy={ay + 20} r={(160 + 8 * Math.sin(f / 4)) * rebote(aro)} fill="none" stroke={ROJO} strokeWidth={20} />
          </g>}
        </g>
      </Pantalla>
      <Titular a="PARECE NUEVA." b="ESTÁ ROTA." k={titulo} />
    </AbsoluteFill>
  );
};

/** F0 = cuerda ya en punta. «así» → las manos sueltan (casi recta) y vuelven a doblar → «punta» se queda en punta → «rota.» rayos X. */
export const PGancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("así,") ?? Math.round(d * 0.4), fP = pal("punta,") ?? Math.round(d * 0.6), fR = pal("rota.") ?? Math.round(d * 0.85);
  const suelta = sv(tramo(f, fA - 14, fA - 2)), dobla = sv(tramo(f, fA, fP + 2));
  const abre = suelta * (1 - dobla), punta = f < fA - 2 ? 1 : 0.15 + 0.85 * (dobla < 0.7 ? 0 : sv((dobla - 0.7) / 0.3));
  const aro = f < fA - 14 ? 1 : f < fP ? 1 - suelta : tramo(f, fP, fP + 8);
  const rayos = f < fR - 2 ? 0 : 1 - 0.5 * tramo(f, fR + 14, fR + 24);
  return (
    <AbsoluteFill style={{ transform: `translate(${golpe(f, fP, 10) + golpe(f, fR, 8)}px, 0)` }}>
      <PlanoGancho f={f} punta={punta} abre={abre} aro={aro} rayos={rayos} z={1 + 0.06 * sv(tramo(f, 0, d))} />
    </AbsoluteFill>
  );
};
