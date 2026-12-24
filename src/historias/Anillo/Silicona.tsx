// E139 «El anillo» · silicona
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { AMA, L, Mueve, Placa, rebote, sac, Sello, sv, T, tr } from "./piezas";
import { camara, ManoP, NOVATO, type V } from "./mundo2d";
import { Lienzo } from "./planos";
import { Perfil } from "./Perfil";
export const Silicona: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, si = w("silicona:", 10), el = w("el", 30) - 3, bu = w("bueno", 50), ro = w("rompe.", 88) - 2;
  if (f < el) { const c = camara({ pos: [0, 0, 3], mira: [0, 0, 0], f: 6600 }), k = tr(f, si - 4, si + 4), fu = tr(f, si - 6, si + 6), sube = rebote(tr(f, 0, 8)), m: V = [-0.012, -0.186 - 0.14 * (1 - sube), 0], a = c.p([0.021, -0.001, 0]);
    return <Lienzo fondo="#E9795B"><rect width={1080} height={1920} fill="#E9795B" />{Array.from({ length: 16 }, (_, i) => { const r = (i * 22.5 * Math.PI) / 180 + f / 90; return <path key={i} d={`M540 1000 L${540 + Math.cos(r) * 1500} ${1000 + Math.sin(r) * 1500} L${540 + Math.cos(r + 0.19) * 1500} ${1000 + Math.sin(r + 0.19) * 1500} Z`} fill="#F08B6E" />; })}
      <path d={`M${326} 1920 L${408} ${1378 + 300 * (1 - sube)} H${622} L${700} 1920 Z`} fill={NOVATO.piel} /><path d={`M${600} 1920 L${566} ${1468 + 300 * (1 - sube)} L${632} ${1458 + 300 * (1 - sube)} L${700} 1920 Z`} fill={NOVATO.pielS} opacity={0.6} /><path d={`M250 1920 L286 ${1690 + 300 * (1 - sube)} H748 L790 1920 Z`} fill={NOVATO.top} /><path d={`M286 ${1690 + 300 * (1 - sube)} H748 L754 ${1736 + 300 * (1 - sube)} H280 Z`} fill={NOVATO.topS} />
      <ManoP c={c} m={m} h={{ u: [0, 1, 0], s: [-1, 0, 0], dob: [3, 2, 3, 5, 6], abre: 9 + 2 * Math.sin(f / 4), k: 1.3, anillo: fu <= 0 ? true : k > 0.3 ? "silicona" : false }} t={NOVATO} esc={1.5} />
      {fu > 0 && fu < 1 && <g transform={`translate(${a.x + 480 * fu} ${a.y - 380 * fu + 240 * fu * fu}) rotate(${200 * fu})`}><ellipse rx={66} ry={26} fill="none" stroke="#6E4300" strokeWidth={34} /><ellipse rx={66} ry={26} fill="none" stroke="#FFC23A" strokeWidth={21} /></g>}
      {k > 0.3 && f < si + 14 && Array.from({ length: 8 }, (_, i) => { const e = tr(f, si - 1, si + 13), r = (i * Math.PI) / 4; return <circle key={i} cx={a.x + Math.cos(r) * (80 + 110 * e)} cy={a.y + Math.sin(r) * (80 + 110 * e)} r={15 * (1 - e)} fill="#fff" />; })}
      <Placa x={540} y={540} t="SILICONA" w={640} k={tr(f, si, si + 8)} tam={104} c="#DCE4EA" tinta={T} /></Lienzo>; }
  const g = sv(tr(f, el + 6, ro)), r = f - ro, sh = sac(f, el + 6, 10) + sac(f, ro, 20) + 2.5 * g * (r < 0 ? 1 : 0) * Math.sin(f * 1.8);
  return <Mueve x={sh} s={1.02 + 0.2 * g * (r < 0 ? 1 : Math.max(0, 1 - r / 8))} ox={500} oy={880}><Lienzo><Perfil espejo sil fondo={["#CFE6D8", "#E6F4EA"]} goma={g} tira={0.3 + 0.7 * g} marca={tr(f, el + 5, el + 9) * (f < el + 22 ? 1 : 0)} flecha={r < 0 ? 0.95 + 0.12 * Math.sin(f / 2) : 0} roto={r >= 0} sale={sv(tr(f, ro + 1, ro + 12))} />
    {r >= 0 && [[-1, -1.3, 0], [1, -1.0, 150]].map(([vx, vy, a], i) => <g key={i} transform={`translate(${482 + vx * r * 17} ${800 + vy * r * 24 + 1.25 * r * r}) rotate(${a + r * 21 * vx})`} fill="none" strokeLinecap="round"><path d="M-52 26 Q-46 -40 14 -40 Q50 -36 56 -8" stroke="#4A5560" strokeWidth={42} /><path d="M-52 26 Q-46 -40 14 -40 Q50 -36 56 -8" stroke="#C3CCD4" strokeWidth={26} /></g>)}
    {r >= 0 && r < 12 && <g strokeLinecap="round" opacity={1 - tr(r, 6, 12)}>{[[T, 34], [AMA, 17]].map(([c, W]) => [0, 45, 90, 135, 180, 225, 270, 315].map((q) => { const z = (q * Math.PI) / 180, R = 70 + r * 13; return <path key={`${c}${q}`} d={`M${482 + Math.cos(z) * R} ${800 + Math.sin(z) * R} l${Math.cos(z) * 64} ${Math.sin(z) * 64}`} stroke={c as string} strokeWidth={W as number} />; }))}</g>}
    <Sello x={250} y={1120} k={tr(f, bu - 2, bu + 7) * (r < 0 ? 1 : 0)} ok r={74} /><Sello x={540} y={600} k={tr(f, ro + 5, ro + 12)} ok r={100} /></Lienzo></Mueve>;
  void d;
};
