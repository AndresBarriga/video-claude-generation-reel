// E136 · el dato, encima de la pared: once escaladores a la altura donde cayeron. Las alturas dentro de la franja 5.ª–7.ª son un esquema.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTexto } from "../../tema";
import { AM, Barras, Escena, RO, T } from "./mundo";
import { Muneco } from "./Muneco";
import { ASE, CH, SUELO, TOCA, X0, Y, aire, aseSube, mueve } from "./poses";
import { Cam, Columna, Pill, Polvo, Rot, TODO, TRES, XB, conSuelo, entre, gr, mix, pop, sv, tr } from "./comun";
/** Alturas de las once caídas: 1.ª, 2.ª y 4.ª (las tres de abajo) y ocho entre la 5.ª y la 7.ª. */
const TRES_AB: [number, number][] = [[3.1, 560], [4.1, 1240], [6.35, 1900]];
const OCHO: [number, number][] = [[10.1, 520], [9.7, 1130], [10.2, 1740], [9.75, 2330], [8.25, 420], [8.55, 1010], [8.2, 1620], [8.5, 2210]];
export const PDato: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fv = pal("veinticinco,") ?? 17, fa = pal("alemanes") ?? 62, fy = pal("austriacos,") ?? 82, fo = pal("once") ?? 112, fs = pal("suelo") ?? 143, f3 = pal("tres,") ?? 180, fb = pal("debajo") ?? 199, fq = pal("quinta.") ?? 217;
  const v = entre(TODO, conSuelo(-330, 0.268 + 0.00004 * f, 1490), sv(tr(f, 6, fa))), z = v.z, t0 = fs - 9, cu = tr(f, t0, fs + 1), vu = sv(tr(f, fs + 14, f3 - 10)), baja = cu * cu * (1 - vu), solo = 1 - tr(f, fa - 22, fa - 12), baj = sv(tr(f, 0, 16)), qu = 1 - tr(f, 2, 10), pa = (i: number) => mix(fa - 15, fo - 17, i / 7), pt = (i: number) => fo - 6 + i * 4, sep = sv(tr(f, f3 - 6, f3 + 5)), y5 = Y(CH[4]) + 60, sy = (m: number) => 960 + (Y(m) - v.y) * v.z;
  const uno = ([m, n]: [number, number], i: number, abajo: boolean) => { const f0 = abajo ? pt(i) : pa(i - 3), k = pop(f, f0, 9), c = tr(f, f0, f0 + 9), ella = i % 3 === 1, o = abajo ? 1 : 1 - 0.62 * sep, y = Y(m), dy = (-90 * (1 - sv(c)) + 16 * Math.sin(f / 9 + i)) * (1 - baja) + (SUELO - 322 - y) * baja; if (k <= 0) return null; const p = mueve(aire(m, n), dy); return <g key={i} opacity={Math.min(1, k * 2) * o}><path d={`M${X0 - n - 60} ${y - 330} v-150 M${X0 - n + 20} ${y - 350} v-190`} stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.55 * (1 - baja)} transform={`translate(0 ${dy})`} />{abajo && sep > 0 && <circle cx={X0 - n + 40} cy={y + 20 + dy} r={430 * (0.8 + 0.2 * sep)} fill={RO} fillOpacity={0.22 * sep} stroke={RO} strokeWidth={18} opacity={sep} />}<Muneco q={ella ? "ella" : "el"} p={p} g="miedo" cae={-12} /></g>; };
  const n11 = OCHO.filter((_, i) => f >= pa(i)).length + TRES_AB.filter((_, i) => f >= pt(i)).length;
  return <AbsoluteFill><Cam v={v} f={f} s={f > fs && f < fs + 9 ? 13 * Math.exp(-(f - fs) / 4) : 0}><Escena p={{ ...TOCA, nod: 10 + 9 * Math.sin(f / 6), t: -16 + 2 * Math.sin(f / 9) }} g="miedo" mano={false} e={baj < 1 ? aseSube(240 * (1 - baj)) : ASE} ge="miedo" c={0.3 * sv(tr(f, 12, 26))} soloEl={solo} w={gr(z)} fondo={qu > 0 ? <g opacity={qu}><Columna z={TODO.z} lleno={1} /><Barras x={XB} z={TODO.z} t={TRES} /></g> : undefined} />
    <rect x={-4000} y={SUELO} width={8000} height={60} fill={RO} opacity={0.9 * tr(f, fs - 3, fs + 2) * (1 - tr(f, fs + 14, fs + 30))} />
    {CH.map((m, i) => <Rot key={m} x={X0 + 300} y={Y(m) - 20} t={`${i + 1}.ª`} z={z} k={pop(f, 6 + i * 3, 8)} tam={i === 4 && f > fq - 4 ? 58 : 44} c={i === 4 && f > fb - 4 ? T : "#fff"} f={i === 4 && f > fb - 4 ? AM : "#54677F"} />)}
    {sep > 0 && <path d={`M${X0 - 20} ${y5} H${mix(X0, X0 - 2900, sv(tr(f, fb - 6, fb + 8)))}`} stroke={AM} strokeWidth={22} strokeDasharray="60 40" strokeLinecap="round" />}
    {OCHO.map((q, i) => uno(q, i + 3, false))}{TRES_AB.map((q, i) => uno(q, i, true))}{[...OCHO, ...TRES_AB].map(([, n], i) => <Polvo key={i} x={X0 - n} y={SUELO} g={f - fs - 1} s={2.6} n={7} piso c="#DCE6EF" />)}</Cam>
    <Pill t="¿PASA DE VERDAD?" x={345} y={650} k={pop(f, 1, 8) * (1 - tr(f, fa - 24, fa - 18))} c={T} f={AM} tam={62} r={-2} /><Pill t="2025" x={330} y={850} k={pop(f, fv - 14, 8) * (1 - tr(f, fo - 13, fo - 7))} c={T} f="#fff" tam={120} />
    <Pill t="ALEMANIA" x={330} y={1045} k={pop(f, fa - 3, 8) * (1 - tr(f, fo - 14, fo - 8))} tam={60} /><Pill t="Y AUSTRIA" x={330} y={1145} k={pop(f, fy - 3, 8) * (1 - tr(f, fo - 14, fo - 8))} tam={60} />
    <Pill t={`${n11}`} x={205} y={1130} k={pop(f, fo - 6, 8) * (1 - tr(f, f3 - 8, f3 - 3))} c={T} f="#fff" tam={150} />
    <Pill t="8" x={78} y={sy(9.35) - 60} k={pop(f, f3 + 6, 8)} f="#54677F" tam={88} /><Pill t="3" x={220} y={1165} k={pop(f, f3 - 3, 8)} f={RO} tam={150} />
    <div style={{ position: "absolute", top: 1506, width: 1080, textAlign: "center", opacity: tr(f, fo, fo + 10), fontFamily: fuenteTexto, fontWeight: 700, fontSize: 34, lineHeight: 1.55, color: "#fff" }}>{["DAV · KLEVER · VKAÖ, 2025", "11 casos: no dice qué chapa es peor"].map((x) => <div key={x}><span style={{ background: "rgba(20,27,38,.85)", padding: "5px 20px", borderRadius: 10 }}>{x}</span></div>)}</div>{void d}</AbsoluteFill>;
};
