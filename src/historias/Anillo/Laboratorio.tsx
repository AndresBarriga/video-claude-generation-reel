// E139 «El anillo» · laboratorio
import React from "react";
import { useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { AMA, cl, Fuente, L, rebote, ROJO, sac, Sello, sv, T, tr, VERDE } from "./piezas";
import { camara, Cuerpo, ManoP, NOVATO, type Traje, type V } from "./mundo2d";
import { Lienzo } from "./planos";
const Y0 = 1440, PX = 9.6, yKg = (kg: number) => Y0 - kg * PX;
const Escala: React.FC<{ v: number; k?: number; marcas: { kg: number; k: number; t?: string; c?: string; apaga?: number }[] }> = ({ v, k = 1, marcas }) => <g transform={`translate(${-260 * (1 - rebote(k))} 0)`}>
  <rect x={86} y={yKg(80) - 30} width={88} height={80 * PX + 60} rx={44} fill={T} /><clipPath id="tubo"><rect x={100} y={yKg(80) - 16} width={60} height={80 * PX + 32} rx={30} /></clipPath><g clipPath="url(#tubo)"><rect x={100} y={0} width={60} height={1920} fill="#33435A" /><rect x={100} y={yKg(v)} width={60} height={v * PX + 60} fill={v > 60 ? VERDE : AMA} /><rect x={110} y={yKg(v) + 12} width={11} height={Math.max(0, v * PX)} rx={5} fill="#fff" opacity={0.4} /></g>
  {[0, 10, 20, 30, 40, 50, 60, 70, 80].map((q) => <path key={q} d={`M${q % 20 ? 144 : 132} ${yKg(q)} H160`} stroke="#fff" strokeWidth={5} opacity={0.6} />)}
  {marcas.map(({ kg, k: q, t, c = AMA, apaga = 1 }) => q <= 0 ? null : <g key={kg} transform={`translate(182 ${yKg(kg)}) scale(${rebote(q)})`} opacity={apaga}><path d="M0 0 L30 -40 H226 Q246 -40 246 -20 V20 Q246 40 226 40 H30 Z" fill={c} stroke={T} strokeWidth={9} strokeLinejoin="round" /><text x={136} y={21} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={60} fill={T}>{t ?? `${kg} kg`}</text></g>)}</g>;
const MANIQUI: Traje = { ...NOVATO, piel: "#8FA6B5", pielS: "#6B8494", una: "#C9D8E0" };
export const Laboratorio: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, di = w("dieciséis", 46), de = w("dedo.", 122), ot = w("otro,", 140), ce = w("cedió", 152), ci = w("cincuenta.", 172), tu = w("Tú", 194), ma = w("más.", 212);
  const kg = f < ot - 4 ? 16 * sv(tr(f, di - 8, di + 8)) : f < tu - 4 ? 16 + 34 * sv(tr(f, ce - 6, ci + 2)) : 50 + 20 * rebote(tr(f, tu + 4, tu + 14)), k = 1000, c = camara({ pos: [0, 0, 3], mira: [0, 0, 0], f: 3000 });
  const mx = 660, sh = sac(f, di + 2, 5) + sac(f, ci - 2, 9) + sac(f, tu + 6, 13, 20) + (kg > 1 ? Math.sin(f * 1.7) * 1.2 : 0), my = 575, m: V = [(mx + sh - 540) / k, (960 - my) / k, 0], ax = mx + sh + 24, ay = my + 215, hy = 990 + kg * 0.35, en = tr(f, tu, tu + 8), discos = Math.round(kg / 5), fuera = f >= tu - 2, me = w("media", 84);
  // tres encuadres: la mano → el conjunto → la mano otra vez al perderse el dedo → los discos → él
  const zo = f < di - 6 ? L(1.75, 1, sv(tr(f, 6, di - 8))) : f < ot - 3 ? L(1, 1.8, sv(tr(f, me - 2, de - 16))) : f < tu - 2 ? L(1.06, 1.16, sv(tr(f, ot, tu))) : L(1.1, 1, sv(tr(f, tu, ma))), foY = f < ot - 3 ? 800 : 1080;
  const cc = camara({ pos: [0, 0, 5], mira: [0, 0, 0], f: 1750 }), kk = 350, bal = Math.sin((f - tu) / 5) * 0.06 * Math.exp(-(f - tu) / 40), hip: V = [(ax - 540) / kk + bal, (960 - hy - 60) / kk - 1.05 - 1.1 * (1 - sv(en)), 0];
  return <Lienzo fondo="#CFE0E3"><g transform={`translate(${ax} ${foY + 150 * Math.max(0, zo - 1.16)}) scale(${zo}) translate(${-ax} ${-foY})`}><rect x={-600} y={-600} width={2400} height={3200} fill="#CFE0E3" /><rect width={1080} height={1920} fill="#CFE0E3" />
    {/* sala: azulejo, estante con frascos y mesa */}
    {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0 ${140 + i * 150} H1080`} stroke="#B9CFD3" strokeWidth={5} />)}{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${60 + i * 150} 0 V1500`} stroke="#B9CFD3" strokeWidth={5} />)}
    <rect y={1590} width={1080} height={330} fill="#7E98A6" /><rect x={-600} y={1590} width={2400} height={1000} fill="#7E98A6" /><rect x={-600} y={1590} width={2400} height={26} fill="#A9BEC8" />
    <g><rect x={900} y={820} width={220} height={18} fill="#6E8794" />{[[930, 74, "#8F6FE6"], [1000, 96, "#5BC8A6"], [1058, 60, "#F2795A"]].map(([x, h, q]) => <g key={x as number}><rect x={(x as number) - 24} y={820 - (h as number)} width={48} height={h as number} rx={9} fill="#EAF3F5" /><rect x={(x as number) - 24} y={820 - (h as number) * 0.55} width={48} height={(h as number) * 0.55} rx={9} fill={q as string} /><rect x={(x as number) - 15} y={808 - (h as number)} width={30} height={16} rx={4} fill="#4C6270" /></g>)}</g>
    {/* bastidor */}
    <rect x={930} y={470} width={44} height={1130} fill="#5C7280" /><rect x={930} y={470} width={14} height={1130} fill="#7F96A3" /><rect x={mx - 160} y={450} width={474} height={48} rx={10} fill="#4C6270" /><rect x={mx - 160} y={450} width={474} height={15} rx={7} fill="#7F96A3" /><rect x={820} y={1570} width={250} height={34} rx={8} fill="#4C6270" />
    {/* cable (por detrás) y mano de maniquí: nada de aspecto de cadáver */}
    <path d={`M${ax - 30} ${ay} L${ax} ${hy - 50}`} stroke="#2B3A46" strokeWidth={8} />
    <ManoP c={c} m={m} h={{ u: [0, -1, 0], s: [-1, 0, 0], dob: [4, 3, 3, 6, 6], abre: 9, k: 1.3, anillo: true, iz: true }} t={MANIQUI} esc={2.25} />
    <rect x={mx - 92 + sh * 0.2} y={486} width={184} height={104} rx={18} fill="#33464F" /><rect x={mx - 92 + sh * 0.2} y={486} width={184} height={26} rx={13} fill="#5C7280" />{[-56, 56].map((q) => <g key={q}><circle cx={mx + q} cy={548} r={15} fill="#C9D2DB" /><path d={`M${mx + q - 8} 548 h16`} stroke="#4C6270" strokeWidth={5} /></g>)}
    <path d={`M${ax + 30} ${ay} L${ax} ${hy - 50}`} stroke="#3B4D5A" strokeWidth={8} /><circle cx={ax} cy={hy - 40} r={17} fill="none" stroke="#2B3A46" strokeWidth={10} />
    {!fuera && <g><path d={`M${ax} ${hy - 24} V${hy + 404}`} stroke="#5C7280" strokeWidth={16} strokeLinecap="round" />{Array.from({ length: 10 }, (_, i) => { const kg0 = (i + 1) * 5, q = cl((kg - kg0 + 3) / 3); if (q <= 0 || i >= discos + 1) return null; const y = hy + 362 - i * 38 - 260 * (1 - q) ** 2, r = 150 - (i % 2) * 14; return <g key={i} opacity={cl(q * 3)}><rect x={ax - r} y={y} width={r * 2} height={34} rx={10} fill={["#E5484D", "#2F6DB5"][i % 2]} /><rect x={ax - r} y={y} width={r * 2} height={12} rx={6} fill="#fff" opacity={0.28} /><rect x={ax - 30} y={y + 4} width={60} height={26} rx={7} fill={T} opacity={0.35} /></g>; })}<rect x={ax - 60} y={hy + 398} width={120} height={18} rx={9} fill="#4C6270" /></g>}
    {fuera && <g><path d={`M${ax} ${hy - 24} L${ax - 92} ${hy + 38} M${ax} ${hy - 24} L${ax + 92} ${hy + 38}`} stroke="#3B4D5A" strokeWidth={8} /><Cuerpo c={cc} o={hip} esc={1} k={{ mD: [0.17, 0.96, 0.02], mI: [-0.17, 0.96, 0.02], pD: [0.1 + bal, -0.86, 0.04], pI: [-0.1 + bal * 1.5, -0.855, 0.06], rodD: [0.2, 0, 1], rodI: [-0.2, 0, 1], cara: [-0.25, 0.1, 1], codoD: [1, 0, 0.1], codoI: [-1, 0, 0.1] }} t={NOVATO} g={f > ma ? "duda" : "miedo"} ojos={[-0.4, 0.7]} mD={{ u: [0, 1, 0.1], s: [-1, 0, 0], dob: [10, 10, 10, 10, 20] }} mI={{ u: [0, 1, 0.1], s: [1, 0, 0], dob: [10, 10, 10, 10, 20], iz: true }} />
      <rect x={ax - 118} y={hy + 30 - 0 + 200 * 0} width={236} height={24} rx={12} fill="#33464F" /></g>}
    <Sello x={ax + 118} y={ay - 70} k={tr(f, de - 2, de + 6) * (f < ot - 3 ? 1 : 0)} ok={false} r={46} /><Sello x={ax + 175} y={ay - 40} k={tr(f, ci + 6, ci + 14) * (f < tu ? 1 : 0)} ok={false} r={62} />
    {f >= me + 14 && f < ot - 3 && (() => { const q = tr(f, me + 14, me + 22), z = 1 + 0.06 * Math.sin(f / 2.4); return <ellipse cx={ax + 6} cy={ay + 70} rx={52 * z * (1.5 - 0.5 * q)} ry={128 * z * (1.5 - 0.5 * q)} fill="none" stroke={ROJO} strokeWidth={11} opacity={q} />; })()}</g>
    <Escala v={kg} k={tr(f, di - 16, di - 6)} marcas={[{ kg: 16, k: tr(f, di, di + 9), apaga: f > ce ? 0.75 : 1 }, { kg: 50, k: tr(f, ci, ci + 9), apaga: 1 }, { kg: 70, k: tr(f, tu + 6, tu + 14), t: "TÚ", c: VERDE }]} />
    <foreignObject x={0} y={0} width={1080} height={1920}><div style={{ position: "relative", width: 1080, height: 1920 }}>{f < ot - 2 ? <Fuente k={tr(f, 10, 18)} l={["Kupfer 1999, dedos de cadáver · media al", "perder el dedo: 16 kg (entre 4 y 35)"]} y={1496} /> : f < tu + 2 ? <Fuente k={tr(f, ot - 2, ot + 6)} l={["Jewett 2021 · media hasta que se rompe", "la piel o se sale el anillo: 50 kg"]} y={1496} /> : null}</div></foreignObject>
  </Lienzo>;
};
