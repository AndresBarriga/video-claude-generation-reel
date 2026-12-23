// E141 · una caída (2 m, ~400 kg en la chapa) y seis de esas a la vez: pesas de hierro que se apilan. Nunca seis personas: quietas pesan 480 kg.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import { mix, type P } from "../../piezas/kit";
import { Placa, rebote, sv, tr } from "../Friend/comun";
import { cam, ENGANCHE, engancheEn, proy } from "./escena3d";
import { AMA, Foco, Lara, mezclaCam, NAR, T, Toma, Trazo, type Pose } from "./comun";
const CAE = { torso: -14, cabeza: 24, brazoA: [118, 100], brazoB: [-120, -100], piernaA: [40, -6], piernaB: [2, -26] } as any, CUELGA = { torso: -22, cabeza: 26, brazoA: [70, 108], brazoB: [-24, -8], piernaA: [62, 12], piernaB: [30, -8] } as any;
/** Altura de la cadera (dm): ya va cayendo desde encima de la chapa, caída libre, la cuerda estira y rebota. */
const caida = (f: number) => { const t = (f + 6) / 30, y = 3.4 - 49 * t * t; if (y > -7) return y; const t0 = Math.sqrt(10.4 / 49), u = t - t0; return -7 - 5.6 * Math.sin(Math.min(1, u / 0.3) * Math.PI / 2) + (u > 0.3 ? 2.3 * (1 - Math.exp(-(u - 0.3) * 5) * Math.cos((u - 0.3) * 9)) : 0); };
const Pesa: React.FC<{ x: number; y: number; m: number; k: number }> = ({ x, y, m, k }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y - (1 - rebote(k)) * m * 2.2}) scale(${m})`} strokeLinejoin="round" opacity={Math.min(1, k * 4)}>
    <circle cx={0} cy={0.42} r={0.36} fill="none" stroke={T} strokeWidth={0.36} /><circle cx={0} cy={0.42} r={0.36} fill="none" stroke="#C9D2DB" strokeWidth={0.2} />
    <path d="M-0.95 0.86 H0.95 L1.72 3.3 Q1.76 3.62 1.44 3.62 H-1.44 Q-1.76 3.62 -1.72 3.3 Z" fill="#46536B" stroke={T} strokeWidth={0.13} /><path d="M0.3 0.92 H0.95 L1.66 3.3 Q1.7 3.55 1.44 3.55 H0.72 Z" fill="#33405A" /><path d="M-0.86 1.06 L-1.44 3" stroke="#8292AE" strokeWidth={0.13} strokeLinecap="round" />
    <text x={0} y={2.72} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={1.12} fill="#fff">400</text><text x={0} y={3.3} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={0.56} fill={AMA}>KILOS</text>
  </g>);
export const Caidas: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, b = w("cuatrocientos", 41) - 2, n = w("La", 83), ag = w("aguantar", 106), ve = w("vez.", 154);
  if (f < b) {
    const y = caida(f), y1 = caida(f - 1), ten = y < -7 ? sv((-7 - y) / 2) : 0, sh = f > 9 && f < 22 ? Math.sin(f * 2.6) * 0.14 * (1 - (f - 9) / 13) : 0, c = mezclaCam(cam(17, 27, [-2.4, 2.4, 0]), cam(17, 25, [-2.3 + sh, -4.6 + sh, 0]), sv(tr(f, 1, 17))), x = -2.7 + 0.5 * sv(tr(f, 0, 9)), k = sv(tr(f, 9, 21)), e = proy(ENGANCHE, c), pose: Pose = { a: mix(CAE, CUELGA, k), cierraA: 0, cierraB: 0 };
    return <Toma o={{ cam: c, roca: { labio: true }, tornillo: {}, chapa: { giro: 0 }, cinta: true }} d={-60 - 6 * f}>
      <Trazo d={`M${e.x} ${e.y} C${e.x - 14} ${e.y + 300} ${e.x - 90} ${e.y + 700} ${e.x - 70} 2000`} w={e.m * 0.115} c={NAR} />
      <Lara cam={c} x={x} y={y} pose={pose} cara="miedo" mira={[-0.2, -1]} cuerda={(q, m) => ten > 0.1 ? `M${e.x} ${e.y} L${q.x} ${q.y}` : `M${e.x} ${e.y} C${e.x - m * 0.4} ${e.y + m * 3.4} ${q.x + m * 2.2} ${q.y + m * 2.6} ${q.x} ${q.y}`} />
      {y1 - y > 0.6 && [0, 1, 2].map((i) => { const h = proy([x - 1.6 + i * 1.3, y + 9.4 + i * 0.7, 0], c); return <path key={i} d={`M${h.x} ${h.y} v${-150 - i * 30}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.75} />; })}
    </Toma>;
  }
  // una pesa en su lugar → la cámara se aleja y caen otras cinco
  const z = sv(tr(f, n - 2, ag + 6)), c = mezclaCam(cam(18, 11.5, [-0.75, -2.6, 0]), cam(18, 38, [-2.6, -8.2, 0]), z), pen = 5.5 * Math.exp(-(f - b) / 26) * Math.cos((f - b) / 5.2) + 0.9 * Math.sin(f / 9) * z, e = proy(engancheEn(pen), c), M = e.m, paso = (ve - ag - 2) / 5, kDe = (i: number) => i === 0 ? 1 : tr(f, ag + (i - 1) * paso, ag + (i - 1) * paso + 7), n6 = [0, 1, 2, 3, 4, 5].filter((i) => kDe(i) > 0.35).length, ult = [0, 1, 2, 3, 4, 5].reduce((a, i) => (kDe(i) > 0.35 ? (i === 0 ? b : ag + (i - 1) * paso + 3) : a), 0), bote = 0.12 * Math.exp(-(f - ult) / 5) * Math.sin((f - ult) * 1.1);
  return <Toma o={{ cam: c, roca: { labio: true }, tornillo: {}, chapa: { giro: 0 }, cinta: true, pend: pen }} d={-240 + 120 * z}>
    <g transform={`rotate(${-pen} ${e.x} ${e.y})`}>{[5, 4, 3, 2, 1, 0].map((i) => <Pesa key={i} x={e.x} y={e.y - M * 0.18 + M * (3.02 * i + bote * (i + 1))} m={M * 0.834} k={kDe(i)} />)}</g>
    <Foco c={c} p={[0, -0.1, 0]} r={1.1} k={sv(tr(f, ag - 8, ag + 4))} f={f} />
    <Placa x={322} y={690} t={`${(400 * n6).toLocaleString("es-ES", { useGrouping: "always" } as any)} kg`} k={tr(f, b + 3, b + 12)} tam={92} c={n6 === 6 ? AMA : T} tinta={n6 === 6 ? T : "#fff"} />
    {f > n && <g opacity={tr(f, n, n + 8)}><rect x={122} y={784} width={400} height={58} rx={20} fill="#fff" opacity={0.94} /><text x={322} y={824} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={33} fill={T}>Norma EN 959: 25 kN</text></g>}
  </Toma>;
};
