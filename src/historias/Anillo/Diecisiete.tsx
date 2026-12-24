// E139 «El anillo» · diecisiete: colgado de una mano, en la tabla de dedos
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { AMA, cl, Fuente, L, Placa, sv, T, tr } from "./piezas";
import { ManoEnganchada, muneca } from "./cazo";
import { camara, Cuerpo, NOVATO, posar, sum, type V } from "./mundo2d";
import { Lienzo } from "./planos";
export const Diecisiete: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, un = w("una", 44), es = w("ese", 64), de = w("dedo", 72), di = w("diecisiete.", 110), z = sv(tr(f, es - 8, de + 6)), g = Math.exp(Math.log(2150) + (Math.log(8200) - Math.log(2150)) * z) * (1 + 0.0012 * Math.min(f, es)), c = camara({ pos: [L(0, 0.13, z), L(2.7, 5.55, z), L(5.2, 3.75, z)], mira: [L(0, 0.1, z), L(2.7, 3.475, z), L(0, 0.16, z)], f: g });
  const s = 1.5, bal = Math.sin(f / 9) * 0.05, p: V = [0.05, 3.62, 0.1], m = muneca(p, s, 0, "canto"), hip: V = [-0.13 + bal, 2.47, 0.3], suelta = tr(f, un - 14, un - 4), mI: V = [L(-0.17, -0.4, suelta), L(1.0, 0.26, suelta), L(-0.06, 0.16, suelta)], k = { mD: sum(m, hip, -1), mI, pD: [0.1 - bal, -0.86, 0.02] as V, pI: [-0.1 - bal * 1.4, -0.855, 0.05] as V, cara: [0.55, 0.42, -0.4] as V, rodD: [0.2, 0, 1] as V, rodI: [-0.2, 0, 1] as V };
  const q = (x0: number, y0: number, x1: number, y1: number, zz: number): V[] => [[x0, y0, zz], [x1, y0, zz], [x1, y1, zz], [x0, y1, zz]], dd = [-0.047, -0.0235, 0, 0.022].map((x) => c.p(sum(p, [x, 0.004, 0.02], s))), b = { x: 440, y: 1320 }, sube = sv(tr(f, de, de + 16));
  return <Lienzo fondo="#E8C9A0"><rect width={1080} height={1920} fill="#5A4370" />
    {Array.from({ length: 24 }, (_, i) => Array.from({ length: 12 }, (_, j) => { const x = -2.4 + j * 0.42 + (i % 2) * 0.21, y = 1.05 + i * 0.17; return <path key={`${i}${j}`} d={c.poli(q(x, y, x + 0.4, y + 0.155, -0.1))} fill={(i * 7 + j * 3) % 5 === 0 ? "#6E5488" : (i + j) % 4 ? "#64497C" : "#5F4676"} />; }))}<path d={c.poli(q(-4, -1, 4, 1.05, -0.1))} fill="#38294A" />
    <path d={c.poli(q(1.0, 1.7, 1.5, 2.5, -0.09))} fill="#F4EFE2" /><path d={c.poli([[1.06, 1.85, -0.08], [1.2, 2.3, -0.08], [1.28, 2.08, -0.08], [1.35, 2.2, -0.08], [1.44, 1.85, -0.08]])} fill="#2C7A80" /><path d={c.poli(q(-1.5, 1.9, -1.12, 2.44, -0.09))} fill="#2F4A6B" /><path d={c.poli(q(-1.45, 2.1, -1.17, 2.2, -0.08))} fill="#F2B705" />
    {/* viga y tabla de dedos */}
    <path d={c.poli(q(-3, 3.36, 3, 4.1, -0.05))} fill="#7E5633" /><path d={c.poli(q(-3, 4.04, 3, 4.1, -0.04))} fill="#9A6D44" />{[-1.7, -0.95, 0.95, 1.7].map((x) => <circle key={x} cx={c.p([x, 3.73, 0]).x} cy={c.p([x, 3.73, 0]).y} r={0.028 * c.p([x, 3.7, 0]).k} fill="#3B2A1A" />)}
    <path d={c.poli(q(-0.62, 3.4, 0.62, 3.95, 0))} fill="#33415C" /><path d={c.poli(q(-0.62, 3.4, 0.62, 3.43, 0.002))} fill="#232E44" />{[[-0.55, 3.78, -0.3, 3.88], [0.3, 3.78, 0.55, 3.88], [-0.16, 3.78, 0.16, 3.88]].map((r, i) => <path key={i} d={c.poli(q(r[0], r[1], r[2], r[3], 0.003))} fill="#1C2536" />)}
    <path d={c.poli(q(-0.6, 3.515, 0.6, 3.62, 0.1))} fill="#4A5B7C" /><path d={c.poli([[-0.6, 3.62, 0], [0.6, 3.62, 0], [0.6, 3.62, 0.1], [-0.6, 3.62, 0.1]])} fill="#7488AD" /><path d={c.poli(q(-0.6, 3.515, 0.6, 3.53, 0.101))} fill="#2C3850" />
    <Cuerpo c={c} o={hip} k={k} giro={0} t={NOVATO} g="normal" ojos={[0.3, 0.6]} incl={2} sinMano mD={{ u: [0, 1, 0], s: [-1, 0, 0] }} mI={{ u: suelta < 0.5 ? [0, 0.9, -0.3] : [-0.1, -1, 0.1], s: [1, 0, 0], abre: 9, iz: true }} />
    <ManoEnganchada c={c} p={p} s={s} t={NOVATO} agarra="canto" codo={sum(hip, posar(k).eD)} labio={<path d={c.poli(q(-0.6, 3.515, 0.6, 3.619, 0.1))} fill="#4A5B7C" />} />
    {f > de - 2 && [0, 1, 3, 2].map((i) => { const an = i === 2, x = L(b.x, dd[i].x, sube), y = L(b.y, dd[i].y, sube); return <g key={i} opacity={an ? 1 : 1 - 0.55 * tr(f, di - 8, di)}><path d={`M${b.x} ${b.y} L${x} ${y}`} stroke={T} strokeWidth={an ? 27 : 20} strokeLinecap="round" /><path d={`M${b.x} ${b.y} L${x} ${y}`} stroke={an ? AMA : "#fff"} strokeWidth={an ? 15 : 9} strokeLinecap="round" /><circle cx={x} cy={y} r={an ? 21 : 14} fill={an ? AMA : "#fff"} stroke={T} strokeWidth={7} /></g>; })}
    <Placa x={b.x} y={b.y + 20} t="70 kg" k={tr(f, de - 6, de + 3)} tam={74} />
    {f > di - 3 && <g><path d={`M${dd[2].x + 20} ${dd[2].y - 10} L${dd[2].x + 170} ${dd[2].y - 30}`} stroke={T} strokeWidth={14} strokeLinecap="round" opacity={cl(tr(f, di - 3, di + 2) * 2)} /><Placa x={Math.min(830, dd[2].x + 300)} y={dd[2].y - 40} w={350} t="≈ 17 kg" k={tr(f, di - 2, di + 7)} tam={80} c={AMA} tinta={T} /></g>}
    <foreignObject x={0} y={0} width={1080} height={1920}><Fuente k={tr(f, di, di + 8)} l={["Cálculo: 70 kg entre 4 dedos, a partes iguales"]} y={1470} /></foreignObject></Lienzo>;
};
