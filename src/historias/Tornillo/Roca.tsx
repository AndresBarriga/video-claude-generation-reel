// E141 · y falta la roca: el cono se arranca con el tornillo → los diez peores de la prueba del DAV, en la pared: 3 se salen y 2 se parten; los otros 5 se llevan la roca.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import type { P } from "../../piezas/kit";
import { Flecha, Mota, sv, tr } from "../Friend/comun";
import { cam, DIEZ, proy } from "./escena3d";
import { mezclaCam, ROJO, T, Toma } from "./comun";
import type { Cam } from "./Escena";
type Tipo = "roca" | "sale" | "parte";
const TIPOS: Tipo[] = ["roca", "sale", "roca", "roca", "parte", "sale", "roca", "parte", "sale", "roca"], UNO = 3;
/** Cuántos de su mismo grupo (roca / no roca) van antes: para que salgan en cascada. */
const TURNO = TIPOS.map((t, i) => TIPOS.slice(0, i).filter((q) => (q === "roca") === (t === "roca")).length);
/** Grietas de la roca que nacen en el seguro (hacia los lados: ni sobre la chapa, que cuelga hacia abajo, ni sobre la de arriba). k = 0–1. */
const Grietas: React.FC<{ c: Cam; y: number; z: number; k: number; i: number }> = ({ c, y, z, k, i }) => { if (k <= 0) return null; const P = (a: number, r: number) => { const q = proy([-0.03, y + Math.sin(a) * r, z + Math.cos(a) * r], c); return `${q.x.toFixed(1)} ${q.y.toFixed(1)}`; }, m = proy([0, y, z], c).m, az = (n: number) => ((Math.sin(n * 12.9898 + i * 4.1) * 43758.5453) % 1 + 1) % 1;
  const G = [-0.72, -0.3, 0.14, 0.55, 2.62].map((a0, j) => { const a = a0 + 0.2 * (az(j) - 0.5), L = j > 2 ? 0.16 : 0.24 + 0.16 * az(j + 20), r = (t: number) => (j < 2 ? 0.27 : 0.23) + L * t, b = (n: number) => a + 0.34 * (az(j * 5 + n) - 0.5) / (0.6 + n * 0.25); const p = [0, 0.22, 0.4, 0.66, 1].map((t, n) => P(b(n), r(t))); return { d: `M${p.join(" L")}`, r: `M${p[2]} L${P(b(2) + 0.32, r(0.58))} L${P(b(2) + 0.36, r(0.8))}`, w: 0.7 + 0.6 * az(j + 40) }; });
  return <g fill="none" stroke={T} strokeLinecap="round" strokeLinejoin="round">{G.map((g, j) => { const q = sv(k * 1.5 - (j % 3) * 0.22); return q > 0.02 && <g key={j}><path d={g.d} strokeWidth={Math.max(3.4, m * 0.0125 * g.w)} pathLength={1} strokeDasharray={`${q} 2`} />{q > 0.5 && <path d={g.r} strokeWidth={Math.max(2.4, m * 0.008 * g.w)} pathLength={1} strokeDasharray={`${2 * q - 1} 2`} />}</g>; })}</g>; };
export const RocaFalla: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, ro = w("roca.", 25), pr = w("Probaron", 34) - 2, du = w("dudosos,", 66), di = w("diez", 101), pe = w("peores,", 108), mi = w("mitad", 135);
  if (f < pr) { const c = mezclaCam(cam(14, 3.0, [0.05, 0, 0]), cam(12, 4.4, [0.35, 0, 0]), sv(tr(f, 0, pr))), k = sv(tr(f, ro - 12, pr - 2)), P = (x: number, y: number) => { const q = proy([x, y, 0.01], c); return `${q.x} ${q.y}`; }; return <Toma o={{ cam: c, roca: { cerca: true, dentro: true, zc: 0 }, tornillo: { sin: true } }}>{[1, -1].map((s) => <g key={s} fill="none" strokeLinecap="round" strokeLinejoin="round">{[[T, 20], [ROJO, 11]].map(([q, W]) => <path key={q} d={`M${P(0.55, 0.05 * s)} L${P(0.42, 0.16 * s)} L${P(0.33, 0.2 * s)} L${P(0.2, 0.42 * s)} L${P(0.1, 0.47 * s)} L${P(0.02, 0.68 * s)}`} stroke={q as string} strokeWidth={W as number} pathLength={1} strokeDasharray={`${k} 2`} opacity={k > 0.02 ? 1 : 0} />)}</g>)}</Toma>; }
  // primero uno, de cerca, del que tiran cada vez más; corte a la pared con los diez
  const zo = di - 11, z = f < zo ? 0 : 1, [y0, z0] = DIEZ[UNO], ten = tr(f, pr + 6, zo), cae0 = (i: number) => (TIPOS[i] === "roca" ? mi - 1 + TURNO[i] * 4 : pe + 3 + TURNO[i] * 3);
  const golpe = TIPOS.reduce((s, _, i) => { const u = f - cae0(i); return u >= 0 && u < 9 ? s + (TIPOS[i] === "roca" ? 0.05 : 0.02) * Math.exp(-u / 3) * Math.sin(u * 2.5) : s; }, 0);
  const c = mezclaCam(mezclaCam(cam(36, 2.35, [-0.24, y0 - 0.22, z0], 4), cam(42, 2.05, [-0.28, y0 - 0.2, z0], 4), sv(tr(f, pr, zo))), cam(57, 7.9 + 0.65 * sv(tr(f, zo, di + 8)) - 0.3 * tr(f, pe, d), [-0.1 + golpe, 0.2 + golpe, -0.42], 4), z);
  const prueba = DIEZ.map(([y, zz], i) => { const t0 = cae0(i), u = f - t0, roca = TIPOS[i] === "roca", tira = (i === UNO ? 0.2 + 0.8 * ten : tr(f, di - 4, di + 6)) * (u < 0 ? 1 : 0), tiembla = tira * 0.012 * Math.sin(f * 2.1 + i * 2), s = u < 0 ? 0 : 1 - Math.exp(-u / 4), v = Math.max(0, u - (roca ? 7 : 3)) / 30, g = roca ? 7 : 22;
    return { y, z: zz, esc: i === UNO || z ? 1 : 0, tipo: TIPOS[i], giro: -36 + ((i * 29) % 17) - 8 + tira * 3 * Math.sin(f * 1.7 + i), oxido: 0.35 + ((i * 7) % 5) * 0.14, roto: u >= 0, ido: g * v * v > 9, sal: 0.02 * tira + tiembla + s * (roca ? 0.62 : 0.5) + v * 0.5, cae: [g * v * v, -(roca ? 0.45 : 0.5) * s - v * (roca ? 2.2 : 4 + (i % 3)), v * ((i % 2 ? 1 : -1) * (roca ? 0.8 : 2))] }; });
  const q0 = proy([-0.45, y0 - 0.02, z0], c), fl = sv(tr(f, pr + 5, pr + 15)) * (f < zo ? 1 : 0);
  return <Toma o={{ cam: c, roca: { cerca: true, zc: 3.2, atras: -2.7, pts: DIEZ, tono: 0.35 }, prueba }} d={-40 - 0.35 * (f - pr)}>
    {DIEZ.map(([y, zz], i) => { const u = f - cae0(i), roca = TIPOS[i] === "roca", q = proy([-0.03, y, zz], c); return <React.Fragment key={i}>
      {u < 0 && roca && <Grietas c={c} y={y} z={zz} i={i} k={i === UNO ? tr(f, du - 14, zo) : tr(f, di + 2, mi - 6)} />}
      {roca && u >= 4 && (() => { const e = sv(tr(u, 4, 10)), h = proy([-0.03, y, zz + 0.46], c), R = Math.abs(h.x - q.x), Ry = q.m * 0.46; return <g fill="none" opacity={e}><ellipse cx={q.x} cy={q.y} rx={R * (1.3 - 0.3 * e)} ry={Ry * (1.3 - 0.3 * e)} stroke={T} strokeWidth={18} /><ellipse cx={q.x} cy={q.y} rx={R * (1.3 - 0.3 * e)} ry={Ry * (1.3 - 0.3 * e)} stroke={ROJO} strokeWidth={9} /></g>; })()}
      <Mota x={q.x} y={q.y} d={-1} t={u} n={roca ? 14 : 5} s={roca ? 1 : 0.6} /></React.Fragment>; })}
    {fl > 0 && <Flecha x={q0.x - 20 + 6 * Math.sin(f * 1.9) * ten} y={q0.y} a={180} largo={150 + 130 * ten} k={fl} c={ROJO} />}
    <g opacity={tr(f, pr + 5, pr + 13)}><rect x={200} y={392} width={680} height={64} rx={22} fill="#fff" opacity={0.94} /><text x={540} y={436} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={34} fill={T}>DAV, 2020 · 148 seguros dudosos</text></g>
  </Toma>;
};
