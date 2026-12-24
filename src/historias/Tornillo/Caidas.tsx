// E141 · una caída (2 m, ~400 kg en la chapa) y seis de esas a la vez: seis personas que caen y tiran en el mismo instante.
// La cifra sale solo en el TIRÓN: seis personas quietas pesan ~480 kg, así que nunca se enseñan colgando en calma con 2.400 en pantalla.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import { mix, REPARTO, type P } from "../../piezas/kit";
import type { Aspecto } from "../../piezas/Rasgos";
import { Mota, Placa, sv, tr } from "../Friend/comun";
import { cam, ENGANCHE, engancheEn, proy } from "./escena3d";
import { AMA, Foco, Lara, LARA, mezclaCam, NAR, T, TEO, Toma, Trazo, ventana, type Gesto3, type Pose } from "./comun";
const CAE = { torso: -14, cabeza: 24, brazoA: [118, 100], brazoB: [-120, -100], piernaA: [40, -6], piernaB: [2, -26] } as any, CUELGA = { torso: -22, cabeza: 26, brazoA: [70, 108], brazoB: [-24, -8], piernaA: [62, 12], piernaB: [30, -8] } as any;
/** Altura de la cadera (dm): ya va cayendo desde encima de la chapa, caída libre, la cuerda estira y rebota. */
const caida = (f: number) => { const t = (f + 6) / 30, y = 3.4 - 49 * t * t; if (y > -7) return y; const t0 = Math.sqrt(10.4 / 49), u = t - t0; return -7 - 5.6 * Math.sin(Math.min(1, u / 0.3) * Math.PI / 2) + (u > 0.3 ? 2.3 * (1 - Math.exp(-(u - 0.3) * 5) * Math.cos((u - 0.3) * 9)) : 0); };
type Uno = { asp: Aspecto; gatos: string; col: string; x: number; y: number; vuela: any; para: any; cara: Gesto3; /** desvío y altura mientras flota (dm) */ dx?: number; alto?: number };
/** Los seis: dónde les para la cuerda (cadera, dm), cómo caen y cómo quedan en el tirón. De atrás adelante. */
const SEIS: Uno[] = [
  { asp: { ...REPARTO.nueva }, gatos: "#F2C230", col: "#8B6CF0", x: 7.6, y: -13.2, alto: 6.5, dx: 0.7, cara: "miedo", vuela: { torso: 28, cabeza: -10, brazoA: [150, 128], brazoB: [-140, -120], piernaA: [58, -10], piernaB: [-12, -50] }, para: { torso: 30, cabeza: -34, brazoA: [150, 170], brazoB: [-60, -20], piernaA: [48, 6], piernaB: [14, -20] } },
  { asp: { ...REPARTO.ase }, gatos: "#2FA7B8", col: "#3DBB6E", x: -6.6, y: -8.2, alto: 5.2, dx: -1.2, cara: "miedo", vuela: { torso: -26, cabeza: 6, brazoA: [96, 128], brazoB: [-150, -170], piernaA: [80, 30], piernaB: [44, 4] }, para: { torso: -26, cabeza: 24, brazoA: [92, 118], brazoB: [-70, -30], piernaA: [70, 20], piernaB: [40, 0] } },
  { asp: { ...REPARTO.ella, casco: null }, gatos: "#D9472F", col: "#E85D9E", x: 7.6, y: -24.8, alto: 9, dx: 0.6, cara: "miedo", vuela: { torso: 12, cabeza: -6, brazoA: [168, 150], brazoB: [-160, -176], piernaA: [30, -30], piernaB: [-20, -54] }, para: { torso: 24, cabeza: -30, brazoA: [160, 176], brazoB: [-40, -10], piernaA: [44, 2], piernaB: [10, -26] } },
  { asp: { ...REPARTO.tu, casco: null, chaqueta: "#5B8C4A", chaquetaSombra: "#3F6633" }, gatos: "#F2C230", col: "#3E8BEF", x: -6.8, y: -20.6, alto: 6.4, dx: 0.4, cara: "miedo", vuela: { torso: -32, cabeza: 10, brazoA: [70, 100], brazoB: [-110, -140], piernaA: [96, 60], piernaB: [64, 40] }, para: { torso: -24, cabeza: 24, brazoA: [98, 128], brazoB: [-50, -20], piernaA: [64, 8], piernaB: [30, -10] } },
  { asp: TEO, gatos: "#D9472F", col: "#F2C230", x: 0.3, y: -26, alto: 3, dx: 1.2, cara: "chulo", vuela: { torso: -8, cabeza: 6, brazoA: [124, 170], brazoB: [-120, -170], piernaA: [64, 0], piernaB: [36, -30] }, para: { torso: -20, cabeza: 14, brazoA: [118, 168], brazoB: [-30, -8], piernaA: [62, 10], piernaB: [30, -10] } },
  { asp: LARA, gatos: "#2FA7B8", col: NAR, x: -0.7, y: -12.4, alto: 5, dx: -2.6, cara: "miedo", vuela: { ...CAE, brazoA: [58, 34], piernaA: [66, -26], piernaB: [30, -62] }, para: { ...CUELGA, brazoA: [112, 142] } },
];
export const Caidas: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, b = w("cuatrocientos", 41) - 2, n = w("La", 83) - 1, ti = w("esas", 140) + 7, cerca = ti + 11;
  if (f < n) {
    // la caen y la paran; la cámara se queda con la chapa, la cuerda tensa y su cara
    const y = caida(f), y1 = caida(f - 1), ten = y < -7 ? sv((-7 - y) / 2) : 0, sh = f > 9 && f < 22 ? Math.sin(f * 2.6) * 0.14 * (1 - (f - 9) / 13) : 0, z = sv(tr(f, b - 8, b + 12)), z2 = sv(tr(f, b + 11, n + 4)), pen = Math.sin((f - 20) / 7.5) * sv(tr(f, 18, 30)), c = mezclaCam(mezclaCam(mezclaCam(cam(17, 27, [-2.4, 2.4, 0]), cam(17, 25, [-2.3 + sh, -4.6 + sh, 0]), sv(tr(f, 1, 17))), cam(15, 16.6, [-2.35, -3.0, 0]), z), cam(13, 12.6, [-2.1, -1.75, 0]), z2), x = -2.7 + 0.5 * sv(tr(f, 0, 9)) + 0.75 * pen, k = sv(tr(f, 9, 21)), e = proy(engancheEn(3.5 * pen * sv(tr(f, 9, 21))), c), a0 = mix(CAE, CUELGA, k), pt = Math.sin(f / 3.4) * k, pose: Pose = { a: { ...a0, torso: a0.torso - 4 * pen, brazoA: [a0.brazoA[0] + 6 * pt, a0.brazoA[1] + 14 * pt], brazoB: [a0.brazoB[0] - 9 * pt, a0.brazoB[1] - 14 * pt], piernaA: [a0.piernaA[0] + 10 * pt, a0.piernaA[1] + 14 * pt], piernaB: [a0.piernaB[0] - 12 * pt, a0.piernaB[1] - 16 * pt] } as any, cierraA: 0, cierraB: 0 };
    return <Toma o={{ cam: c, roca: { labio: true }, tornillo: {}, chapa: { giro: 0 }, cinta: true, pend: 3.5 * pen * k }} v={z > 0.5 ? ventana(c, 0.92 * sv(tr(f, b + 1, b + 11)), 0.28) : undefined} d={-60 - 6 * Math.min(f, 34)}>
      <Trazo d={`M${e.x} ${e.y} C${e.x - 14} ${e.y + 300} ${e.x - 90} ${e.y + 700} ${e.x - 70} 2000`} w={e.m * 0.115} c={NAR} />
      <Lara cam={c} x={x} y={y} pose={pose} cara="miedo" mira={[-0.2, -1]} cuerda={(q, m) => ten > 0.1 ? `M${e.x} ${e.y} L${q.x} ${q.y}` : `M${e.x} ${e.y} C${e.x - m * 0.4} ${e.y + m * 3.4} ${q.x + m * 2.2} ${q.y + m * 2.6} ${q.x} ${q.y}`} />
      {y1 - y > 0.6 && [0, 1, 2].map((i) => { const h = proy([x - 1.6 + i * 1.3, y + 9.4 + i * 0.7, 0], c); return <path key={i} d={`M${h.x} ${h.y} v${-150 - i * 30}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.75} />; })}
      <Placa x={318} y={560} t={`${Math.round(400 * sv(tr(f, b, b + 9)) / 20) * 20} kg`} k={tr(f, b, b + 8)} tam={104} />
    </Toma>;
  }
  if (f < cerca) {
    // los seis entran de uno en uno, flotan a cámara lenta y tiran a la vez
    const u = f - ti, golpe = u >= 0 ? Math.exp(-u / 4) : 0, sh = golpe * 0.5 * Math.sin(u * 2.7), c = cam(12, 53 - 3 * sv(tr(f, ti, ti + 6)), [0.2 + sh, -9.4 + sh * 0.7, 0]), e = proy(ENGANCHE, c), M = e.m;
    const cuenta = u < 0 ? 0 : Math.round((2400 * sv(tr(f, ti - 1, ti + 4))) / 100) * 100;
    return <Toma o={{ cam: c, roca: { labio: true }, tornillo: {}, chapa: { giro: 0 }, cinta: true }} d={-150 - 1.2 * (f - n) - (u > -5 ? 9 * Math.min(5, u + 5) : 0)}>
      {u >= -2 && SEIS.map((s, i) => <path key={i} d={`M${e.x} ${e.y} L${e.x + (i - 2.5) * 9} 2000`} stroke={s.col} strokeWidth={6} />)}
      {SEIS.map((s, i) => {
        const en = tr(f, n + 1 + i * 4, n + 17 + i * 4), lento = tr(f, n + 17 + i * 4, ti - 6), cae = tr(f, ti - 6, ti) ** 1.7, p = u >= 0 ? 1.7 * Math.sin(Math.min(1, u / 4) * Math.PI / 2) - 0.12 * Math.max(0, u - 4) : 0, k = sv(tr(f, ti - 4, ti + 3));
        const al = s.alto ?? 9, h = al + 2.4 + (1 - en) ** 2 * 32 - 2.4 * lento - al * cae, x = s.x + (s.dx ?? 0) * (1 - cae) + 0.25 * Math.sin(f / 7 + i * 2), y = s.y + h - p, dir = Math.sign(-s.x) || 1;
        const a = mix({ ...s.vuela, torso: s.vuela.torso + 9 * Math.sin(f / 8 + i) }, s.para, k), an = 16 * Math.sin(f / 3.2 + i * 1.7) * (1 - k); a.brazoA = [a.brazoA[0] + an, a.brazoA[1] + an]; a.brazoB = [a.brazoB[0] - an, a.brazoB[1] - an]; a.piernaA = [a.piernaA[0] + an * 0.8, a.piernaA[1]];
        return <React.Fragment key={i}><Lara cam={c} x={x} y={y} pose={{ a, cierraA: 0, cierraB: 0 }} asp={s.asp} gatos={s.gatos} cara={u >= 0 ? "miedo" : s.cara} mira={[0, 0]} col={s.col} cuerda={(q) => u >= -1 ? `M${e.x} ${e.y} L${q.x} ${q.y}` : `M${e.x} ${e.y} C${e.x + dir * -20} ${e.y + 240} ${(e.x + q.x) / 2} ${q.y + 170 + 40 * Math.sin(i * 2)} ${q.x} ${q.y}`} />
          {cae > 0 && u < 2 && [-1, 0, 1].map((j) => { const t = proy([x + j * 1.7, y + 10.5, 0], c); return <path key={j} d={`M${t.x} ${t.y} v${-130}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.8} />; })}</React.Fragment>; })}
      {u >= 0 && Array.from({ length: 12 }, (_, i) => { const g = (i / 12) * Math.PI * 2 + 0.2, r0 = 52 + 26 * tr(u, 0, 5), r1 = r0 + 54 * (1 - tr(u, 3, 10)); return <path key={i} d={`M${e.x + 6 + Math.cos(g) * r0} ${e.y - M * 2.6 + Math.sin(g) * r0} L${e.x + 6 + Math.cos(g) * r1} ${e.y - M * 2.6 + Math.sin(g) * r1}`} stroke={AMA} strokeWidth={12} strokeLinecap="round" opacity={1 - tr(u, 5, 11)} />; })}
      {u < 0 && <Foco c={c} p={[0, -0.1, 0]} r={1.5} k={sv(tr(f, n + 3, n + 12)) * (1 - tr(f, ti - 4, ti))} f={f} />}
      <Placa x={778} y={478} t={`${cuenta.toLocaleString("es-ES", { useGrouping: "always" } as any)} kg`} k={u < 0 ? 0 : tr(f, ti - 1, ti + 4)} tam={88} c={AMA} tinta={T} />
      <g opacity={tr(f, n + 2, n + 10)}><rect x={584} y={u < 0 ? 412 : 552} width={388} height={58} rx={20} fill="#fff" opacity={0.95} /><text x={778} y={u < 0 ? 452 : 592} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={33} fill={T}>Norma EN 959: 25 kN</text></g>
    </Toma>;
  }
  // y el tornillo, ni se mueve
  const u = f - cerca, c = cam(14, 3.75 - 0.15 * tr(f, cerca, d), [-0.1 + 0.035 * Math.exp(-u / 4) * Math.sin(u * 2.6), -0.42, 0]), q = proy([0, -0.12, 0], c);
  return <Toma o={{ cam: c, roca: { cerca: true, dentro: true, zc: 0 }, tornillo: {}, chapa: { giro: 0 }, cinta: true, pend: 1.6 * Math.exp(-u / 5) * Math.sin(u * 1.9) }} d={-20}><Mota x={q.x} y={q.y + 40} d={-1} t={u} n={9} s={1.1} /></Toma>;
};
