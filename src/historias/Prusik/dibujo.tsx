// E150 «No sueltes la mano de abajo» · piezas de los bocetos: rapelador con o sin cordino, lío en la cuerda y primeros planos.
import React from "react";
import type { Cara } from "../../piezas/Escalador";
import { REPARTO } from "../../piezas/kit";
import type { Aspecto } from "../../piezas/Rasgos";
import { Ella, Sogas, type P } from "../Panic/perfil";
import { Mano } from "../Panic/cinta";
import { Gorda, QUIEN, T, Tope } from "../Navaja/dibujo";
export const CORD = "#3FD0C9", CORDS = "#15807C";
/** Cuerda hecha un lío: vueltas sueltas cruzadas. */
export const Lio: React.FC<{ v: P; s?: number }> = ({ v, s = 1 }) => <g transform={`translate(${v[0]} ${v[1]}) scale(${s})`}>
  <Sogas w={17} d="M0 -90 C-70 -60 -84 10 -20 30 C50 50 84 -10 40 -44 C0 -72 -70 -20 -52 40 C-36 92 50 84 62 30 C72 -20 10 -50 -18 -6 C-40 34 10 60 0 110" />
  <Sogas w={17} d="M-66 -14 C-20 -40 40 20 74 -8" /></g>;
/** Cordino enrollado a la cuerda (machard: vueltas y los dos cabos al arnés). */
export const Vueltas: React.FC<{ v: P; s: number; a?: number; arnes?: P; /** vueltas */ n?: number }> = ({ v, s, a = 30, arnes, n = 5 }) => <g strokeLinecap="round">
  {arnes && [[-9, CORDS, 6], [-9, CORD, 3.4], [9, CORDS, 6], [9, CORD, 3.4]].map(([d, c, w], i) => <path key={i} d={`M${arnes[0]} ${arnes[1]} L${v[0] - 9 * s * Math.cos(a * Math.PI / 180) - (d as number) * s * Math.sin(a * Math.PI / 180)} ${v[1] - 9 * s * Math.sin(a * Math.PI / 180) + (d as number) * s * Math.cos(a * Math.PI / 180)}`} stroke={c as string} strokeWidth={(w as number) * s} />)}
  <g transform={`translate(${v[0]} ${v[1]}) rotate(${a}) scale(${s})`}>{Array.from({ length: n }, (_, i) => -9 + (i * 18) / (n - 1)).map((y) => <g key={y}><path d={`M-9 ${y + 1.5} L9 ${y - 1.5}`} stroke={CORDS} strokeWidth={6} /><path d={`M-9 ${y + 1.5} L9 ${y - 1.5}`} stroke={CORD} strokeWidth={3.4} /></g>)}</g></g>;
type R = { v: P; pared: number; s?: number; id: string; cara?: Cara; cabeza?: number; quien?: Aspecto; prusik?: boolean; libres?: boolean; /** dedos abriéndose en la mano de freno */ abre?: boolean; lio?: number; fin?: number; arriba?: number };
/** Colgado en rápel. `libres`: las dos manos en el aire; la cuerda cuelga del cordino. `lio`: px bajo la mano. */
export const Rapelador: React.FC<R> = ({ v, pared, s = 2.3, id, cara = "serio", cabeza = 30, quien = QUIEN, prusik, libres, abre, lio = 420, fin = 1990, arriba = -40 }) => {
  const [x, y] = v, dev: P = [x + 38 * s, y - 42 * s], fr: P = [x + 6 * s, y + 10 * s], pk: P = [x + 25 * s, y - 12 * s], ar: P = [x + 6 * s, y - 8 * s], w = 8 * s;
  const mL: P = [x + 34 * s, y - 158 * s], mR: P = [x - 118 * s, y - 118 * s], li: P = [pk[0] - 6 * s, fr[1] + lio], h = 90 * 0.48 * s;
  return <g><Sogas w={w} d={`M${pared - 30 * s} ${arriba} L${dev[0]} ${dev[1]}`} />
    {!libres && <><Sogas w={w} d={`M${fr[0]} ${fr[1]} C${fr[0] - 6 * s} ${fr[1] + 50 * s} ${fr[0]} ${fr[1] + lio * 0.6} ${fr[0]} ${fr[1] + lio - h * 0.9}`} /><Sogas w={w} d={`M${fr[0]} ${fr[1] + lio + h * 1.1} Q${fr[0] + 14} ${(fr[1] + lio + fin) / 2} ${fr[0] - 8} ${fin}`} /><Lio v={[fr[0], fr[1] + lio]} s={s * 0.48} /></>}
    <Ella id={id} cad={v} torso={-20} cabeza={cabeza} s={s} mA={libres ? mL : [dev[0] - 2, dev[1] - 34 * s]} mB={libres ? mR : fr} pA={[pared - 4, y + 6 * s]} pB={[pared - 4, y + 46 * s]} cara={cara} aspecto={quien} />
    {libres ? <><Sogas w={w} d={`M${dev[0]} ${dev[1]} L${pk[0]} ${pk[1]} Q${li[0]} ${pk[1] + 30 * s} ${li[0]} ${li[1] - h * 0.9}`} /><Sogas w={w} d={`M${li[0]} ${li[1] + h * 1.1} Q${li[0] + 14} ${(li[1] + fin) / 2} ${li[0] - 8} ${fin}`} /><Lio v={li} s={s * 0.48} /><Tope v={[li[0] + 3 * s, pk[1] + 52 * s]} s={s * 0.5} /></>
      : <Sogas w={w} d={`M${dev[0]} ${dev[1]} Q${pk[0] + 3 * s} ${pk[1]} ${fr[0]} ${fr[1]}`} />}
    <path d={`M${ar[0]} ${ar[1]} L${dev[0]} ${dev[1]}`} stroke={T} strokeWidth={9 * s} strokeLinecap="round" /><path d={`M${ar[0]} ${ar[1]} L${dev[0]} ${dev[1]}`} stroke="#8A5BC7" strokeWidth={5 * s} strokeLinecap="round" />
    <rect x={dev[0] - 11 * s} y={dev[1] - 11 * s} width={22 * s} height={22 * s} rx={6 * s} fill="#B8C0C8" stroke={T} strokeWidth={3.4 * s} />
    {prusik && <Vueltas v={pk} s={s * 0.95} a={32} arnes={ar} />}
    {abre && [-62, -28, 8, 44].map((g) => { const r = (g * Math.PI) / 180, q = `M${fr[0]} ${fr[1]} L${fr[0] + Math.cos(r) * 25 * s} ${fr[1] + Math.sin(r) * 25 * s}`; return <g key={g} strokeLinecap="round"><path d={q} stroke={T} strokeWidth={9.5 * s} /><path d={q} stroke={quien.piel} strokeWidth={6.5 * s} /></g>; })}
    {(libres ? [mL, mR] : [fr]).map((m, i) => <circle key={i} cx={m[0]} cy={m[1]} r={11 * s} fill={quien.piel} stroke={quien.pielSombra} strokeWidth={1.6 * s} />)}</g>; };
export const ELLA: Aspecto = { ...REPARTO.ella, chaqueta: "#B8477E", chaquetaSombra: "#86305A" };
/** Primer plano: mano cerrada en la cuerda de freno. */
export const Puño: React.FC<{ v: P; s?: number }> = ({ v, s = 1.35 }) => <g><g transform={`translate(${v[0]} ${v[1]}) scale(${s})`}><Mano detras brazo={[-460, -420]} /></g><Gorda w={78} d={`M${v[0]} -20 V1940`} /><g transform={`translate(${v[0]} ${v[1]}) scale(${s})`}><Mano /></g></g>;
