// E152 · la cadera (hueco medido) → la bolsa de la compra (la misma palanca, en casa) → un poco más lejos y se suelta.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Muneco, type Pos } from "../Sexta/Muneco";
import { mix, pop, sv, tr } from "../Altos/piezas";
import { cae, Cam, entre, Estela, Pill } from "../Sexta/comun";
import { T } from "../Sexta/mundo";
import { agarrado, aire, colgado, dist, mezclaPos, tiron } from "./fisica";
import { Medidor } from "./Hud";
import { AM, Cordada, EL, Hueco, RO, Tira, VE } from "./Mundo";
import { CUERPO, Plano, tiembla } from "./Inicio";
export const Cadera: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), k = pal("cadera.") ?? 6, di = dist(34), z = entre(CUERPO, { x: -290, y: -215, z: 1.95 }, sv(tr(f, k - 3, k + 14)));
  return <AbsoluteFill><Plano v={z}><Cordada p={agarrado(di, { ag: 0.8, ab: 0.6, v: 0 })} g="esfuerzo" r={1} /><Hueco d={di} k={sv(tr(f, k + 2, k + 16))} c={RO} z={z.z} /></Plano>
    <Pill t="43 cm" x={300} y={1120} k={pop(f, k + 13)} f={RO} tam={84} /><Medidor kg={34} top={1290} lim={false} />
  </AbsoluteFill>; };
const Bolsa: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-34 78 Q-30 0 0 0 Q30 0 34 78" stroke="#D8D2C2" strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M30 60 L44 6 Q60 -14 70 8 L60 74 Z" fill="#E0B070" /><path d="M-58 76 Q-74 22 -44 30 Q-36 2 -16 30 L-10 78 Z" fill="#5FA04E" /><path d="M-72 72 H72 L62 236 Q0 250 -62 236 Z" fill="#F4EEDF" /><path d="M24 72 H72 L62 236 Q44 242 20 244 Z" fill="#CFC6B2" /><path d="M-28 130 a28 28 0 1 1 56 0 q0 30 -28 46 q-28 -16 -28 -46 Z" fill="#D9574A" /></g>;
/** Cocina sencilla; suelo en y = 0. */
const Cocina: React.FC = () => <g><rect x={-1600} y={-1500} width={3200} height={1500} fill="#F3D9B4" />{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${-1500 + i * 130} -820 V-350`} stroke="#DDBB8E" strokeWidth={5} />)}{[-820, -703, -586, -469].map((y) => <path key={y} d={`M-1600 ${y} H1600`} stroke="#DDBB8E" strokeWidth={5} />)}
  <rect x={-1600} y={-1420} width={1050} height={400} fill="#3E7D79" /><path d="M-1080 -1420 V-1020 M-820 -1420 V-1020" stroke="#2E625F" strokeWidth={8} /><rect x={-1600} y={-1034} width={1050} height={16} fill="#2E625F" /><g transform="translate(560 -1130)"><rect x={-170} y={-190} width={340} height={380} rx={12} fill="#fff" /><rect x={-148} y={-168} width={296} height={336} fill="#9CCFE4" /><path d="M-148 90 L-40 -20 L40 60 L90 20 L148 70 V168 H-148 Z" fill="#7FB08A" /><path d="M0 -168 V168 M-148 0 H148" stroke="#fff" strokeWidth={14} /></g>
  <rect x={-1600} y={-352} width={3200} height={352} fill="#3E7D79" /><rect x={-1600} y={-376} width={3200} height={34} fill="#FBF6EA" /><rect x={-1600} y={-344} width={3200} height={10} fill="#2E625F" />{[-900, -520, -140, 240, 620].map((x) => <g key={x}><path d={`M${x} -330 V-20`} stroke="#2E625F" strokeWidth={8} /><rect x={x + 60} y={-290} width={90} height={13} rx={6} fill="#E9B44C" /></g>)}
  <g transform="translate(-300 -376)"><path d="M-50 0 L-60 -90 H60 L50 0 Z" fill="#D9574A" /><path d="M0 -90 Q-70 -170 -90 -220 M0 -90 Q0 -180 10 -250 M0 -90 Q60 -150 90 -190" stroke="#4E8F47" strokeWidth={16} strokeLinecap="round" /></g>
  <rect x={-1600} y={0} width={3200} height={900} fill="#C98E5E" /><path d="M-1600 8 H1600" stroke="#A56F44" strokeWidth={16} />{[170, 360, 560].map((y) => <path key={y} d={`M-1600 ${y} H1600`} stroke="#B27B4E" strokeWidth={7} />)}</g>;
const pie = (r: number, v: number): Pos => { // r 0 = bolsa pegada, 1 = brazo estirado al frente
  const c = { x: -60 - 22 * r, y: -332 }, h = { x: mix(c.x + 76, c.x + 262, r), y: mix(c.y - 30, c.y - 190 + 24 * Math.abs(v), r) };
  return { cad: c, t: mix(0, -9, r), mira: 90, nod: 2, mD: { ...h, x: h.x + v * 3, y: h.y + v * 5, a: mix(75, 82, r) }, mI: { x: c.x + 30, y: c.y + 40, a: 176, ag: 0.5 }, pD: { x: -50, y: -7 }, pI: { x: 10, y: -7 }, codoD: { x: -1, y: 1 }, codoI: { x: -1, y: 0.4 } }; };
export const Palanca: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), k = pal("Con") ?? d * 0.55, kn = pal("no") ?? d * 0.8, r = sv(tr(f, k, k + 13)), v = r * tiembla(f, 0.35 + 0.65 * tr(f, k + 8, d)), p = pie(r, v), m = p.mD, baja = 26 * tr(f, kn, d) * r;
  const q = { ...p, mD: { ...m, y: m.y + baja } }, h = q.mD, col = r > 0.5 ? RO : VE, yc = -745;
  return <AbsoluteFill><Cam v={{ x: 20 + 30 * r, y: -470, z: 1.42 + 0.08 * sv(f / d) }}><Cocina /><ellipse cx={-10} cy={6} rx={170} ry={16} fill="#7C4F2E" opacity={0.35} /><Muneco q="el" p={q} g={r > 0.5 ? "esfuerzo" : "normal"} col={EL} sinGorro calle entre={<Bolsa x={h.x + 14} y={h.y - 4} r={v * 2} />} />
      <g strokeLinecap="round"><path d={`M${p.cad.x + 10} ${yc} H${h.x + 14}`} stroke={T} strokeWidth={28} /><path d={`M${p.cad.x + 10} ${yc} H${h.x + 14}`} stroke={col} strokeWidth={15} />{[p.cad.x + 10, h.x + 14].map((x) => <path key={x} d={`M${x} ${yc - 26} v52`} stroke={T} strokeWidth={20} />)}</g></Cam>
    <Pill t={r > 0.5 ? "LEJOS" : "CERCA"} x={540} y={1450} k={r > 0.5 ? pop(f, k + 7) : pop(f, (pal("pegada") ?? 30) - 2)} f={col} tam={92} />
  </AbsoluteFill>; };
/** Pasa del límite: las manos se abren y la cuerda le para medio metro más abajo. */
export const Suelta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), k36 = pal("seis.") ?? 40, ks = k36 + 10, kl = pal("más") ?? 12, t = 0.42 * sv(tr(f, kl, k36 - 10)) + 0.58 * sv(tr(f, k36 - 2, k36 + 8)), di = mix(dist(34), 0.5, t), base = agarrado(di, { ag: 0.8 - 0.25 * t, ab: 0.6 + t, v: tiembla(f, 2 + 2 * t) });
  const g = f - ks, c0 = agarrado(0.5).cad, fin = { x: -235, y: 205 }, caida = tr(g, 0, 15), y = g < 15 ? cae(g, 0, 15, c0.y, fin.y + 46) : fin.y + 46 * Math.exp(-(g - 15) / 7) * Math.cos((g - 15) / 3.2), x = mix(c0.x, fin.x, sv(tr(g, 3, 24))) + 26 * Math.exp(-Math.max(0, g - 22) / 22) * Math.sin(Math.max(0, g - 22) / 9);
  const p = g <= 0 ? base : g < 6 ? mezclaPos(agarrado(0.5, { ag: 0.4 }), aire({ x, y }), sv(g / 6)) : mezclaPos(aire({ x, y }), colgado({ x, y }), sv(tr(g, 14, 30)));
  const v = entre(CUERPO, { x: -300, y: 20, z: 1.12 }, sv(tr(g, -2, 16)));
  return <AbsoluteFill><Plano v={v} s={g > 13 && g < 22 ? 9 * (1 - (g - 13) / 9) : 0}>{g > 0 && <Estela x={x} y={y - 100} v={caida * (1 - tr(g, 13, 17))} z={v.z} />}<Cordada p={p} g={g > 0 && g < 26 ? "miedo" : g > 25 ? "alivio" : "esfuerzo"} r={g > 20 ? 0.5 : 1} tensa={sv(tr(g, 9, 15))} cae={caida * (1 - tr(g, 15, 22)) * 0.7} />{g < 0 && <><Hueco d={di} c={RO} z={v.z} /><Tira kg={tiron(di)} z={v.z} /></>}</Plano>
    <Medidor kg={g > 0 ? 36.4 : tiron(di)} top={1240} datos o={1 - tr(g, 8, 16)} late={g < 0 ? Math.sin(f * 1.4) * t : 0} />
    <Pill t="SE SUELTA" x={540} y={1400} k={pop(g, 16)} f={RO} tam={104} /></AbsoluteFill>; };
export { AM };
