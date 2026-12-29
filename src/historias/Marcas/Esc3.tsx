// E147 · 8) en roca no se ven, 9) uno-dos-tres-cuatro, 10) la marca que engaña y 11) cierre con lámina y vuelta al principio.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Postura } from "../Giro/Espalda";
import type { P } from "../../piezas/kit";
import { Cam, golpe, mix, pop, sv, tr, T, AM, RO, VE } from "../Toca/piezas";
import { Titular } from "../Friend/comun";
import { APOYOS, Aro, busca, img, MANOS, mezcla, PISA12, PISA34, RocaM, RocoM } from "./mundo";
import { Quien } from "./dibujo";
export const EnRoca: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fr = pal("roca") ?? 6, fh = (pal("hay") ?? 45) - 3, fp = pal("pequeños") ?? 60, A = APOYOS[1];
  // roco ↔ roca con la cámara quieta y ella en el mismo sitio
  const roco = f < fr - 1 || (f >= fr + 7 && f < fr + 14); const z = sv(tr(f, fh, fp + 8)), M = roco ? RocoM : RocaM;
  return <AbsoluteFill><Cam x={mix(556, A.x, z)} y={mix(1080, A.y, z)} z={mix(1.3, 4.3, z)}><M><Quien p={roco ? PISA12 : busca(f)} g={roco ? "alivio" : "miedo"} /></M></Cam>{void d}</AbsoluteFill>;
};
export const Cuatro: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), w = [pal("Uno.") ?? 4, pal("Dos.") ?? 16, pal("Tres.") ?? 28, pal("cuatro.") ?? 44], k = w.map((a) => sv(tr(f, a - 3, a + 6)));
  const p0 = mezcla(busca(20), PISA12, { c: tr(f, w[0], w[1] + 6), pI: tr(f, w[0] + 1, w[0] + 11), pD: tr(f, w[1] + 1, w[1] + 11) }), p = f < w[2] - 2 ? p0 : mezcla(PISA12, PISA34, { c: tr(f, w[2] + 4, w[3] + 12), mD: tr(f, w[3] - 6, w[3] + 8), mI: 1, pI: tr(f, w[2] + 1, w[2] + 13), pD: tr(f, w[3] - 1, w[3] + 12) });
  return <AbsoluteFill><Cam x={560} y={mix(1110, 985, sv(tr(f, w[2], w[3] + 14)))} z={mix(1.5, 1.3, sv(tr(f, w[2], w[3] + 14)))}><RocaM>{APOYOS.map((a, i) => <Aro key={i} x={a.x} y={a.y} k={k[i]} n={String(i + 1)} />)}<Quien p={p} g={f > w[3] + 6 ? "alivio" : "normal"} /></RocaM></Cam>{void d}</AbsoluteFill>;
};
const FALSA = { x: 812, y: 1262 };
export const Engana: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fc = pal("cayó") ?? 25, fs = (pal("Si") ?? 70) - 2, fo = pal("prueba") ?? 90, ft = pal("también") ?? 40;
  const base = { ...PISA12, pieD: { x: FALSA.x, y: FALSA.y - 6 } }, falsa = <image href={img("pared-goma.png")} x={FALSA.x - 95} y={FALSA.y - 70} width={190} height={190} />;
  if (f < fs) { const e = sv(tr(f, fc - 9, fc)), c = Math.max(0, f - fc), y = 1.5 * c * c, fuera = Math.min(y, 1500);
    const p = c <= 0 ? { ...base, pieD: { x: FALSA.x + 6 * e, y: FALSA.y - 6 + 120 * e }, puntaD: 34 * e, incl: 4 * e } : { ...base, cadera: { x: 548 - 0.6 * c, y: 1092 + fuera }, incl: 4 - 0.7 * Math.min(c, 14), manoD: { x: 690, y: 760 + fuera }, manoI: { x: 402, y: 800 + fuera }, dirD: -60, dirI: -120, pieD: { x: FALSA.x - 40, y: 1382 + fuera }, pieI: { x: 420, y: 1420 + fuera }, puntaD: 34, puntaI: 20 };
    return <AbsoluteFill><Cam x={580} y={1104} z={1.5} sy={golpe(f - fc - 20, 14)}><RocaM>{falsa}<Quien q="el" p={p} g={c > 0 || e > 0.3 ? "miedo" : "normal"} /><Aro x={FALSA.x} y={FALSA.y} r={104} c={RO} k={sv(tr(f, ft, ft + 9))} />{f > ft + 7 && <path d={`M${FALSA.x + 66} ${FALSA.y - 112} l44 44 m0 -44 l-44 44`} stroke={RO} strokeWidth={17} strokeLinecap="round" />}</RocaM></Cam></AbsoluteFill>; }
  const t = tr(f, fs + 9, fs + 21), p = mezcla({ ...base, incl: 0 }, PISA12, { c: t, pD: t, pI: 1 }); const ok = pop(f, fo - 1, 8);
  return <AbsoluteFill><Cam x={mix(600, 580, t)} y={1110} z={1.5}><RocaM>{falsa}<Quien q="el" p={p} g={ok > 0 ? "alivio" : "normal"} />{ok > 0 && <><Aro x={APOYOS[1].x} y={APOYOS[1].y} k={ok} c={VE} /><path d={`M${APOYOS[1].x + 54} ${APOYOS[1].y + 100} l22 24 l44 -54`} stroke={VE} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" /></>}</RocaM></Cam>{void d}</AbsoluteFill>;
};
/** De pie en la colchoneta, leyendo el bloque. t = hacia dónde señala (0 manos, 1 pies); s = brazo levantado. */
const lee = (f: number, s: number, t: number): Postura => ({ cadera: { x: 176, y: 1446 + 2 * Math.sin(f / 11) }, incl: 1.5, manoD: { x: mix(262, mix(368, 392, t), s), y: mix(1490, mix(1096, 1226, t), s) }, dirD: mix(80, mix(-46, -8, t), s), manoI: { x: 96, y: 1476 }, dirI: 96, pieD: { x: 226, y: 1770 }, pieI: { x: 124, y: 1772 }, codoD: 1, codoI: 1, mira: 1 });
export const Cierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fa = pal("antes") ?? 34, fb = pal("blanco,") ?? 60, fl = (pal("manos.") ?? 72) + 4, fn = pal("negro,") ?? 85, fm = (pal("Mándaselo") ?? 110) - 3;
  if (f < fm) return <AbsoluteFill><Cam x={mix(500, 540, sv(tr(f, 0, fb)))} y={mix(1330, 1250, sv(tr(f, 0, fb)))} z={mix(1.12, 1.06, sv(tr(f, 0, fb)))}><RocaM>
    <Quien p={lee(f, sv(tr(f, fa, fa + 14)), sv(tr(f, fl, fn)))} g="normal" />
    {MANOS.slice(0, 2).map((m, i) => <Aro key={i} x={m.x} y={m.y - 4} r={88} c="#fff" k={sv(tr(f, fb - 6 + i * 5, fb + 6 + i * 5))} />)}
    {APOYOS.map((a, i) => <Aro key={i} x={a.x} y={a.y} r={72} k={sv(tr(f, fn - 6 + i * 4, fn + 5 + i * 4))} />)}</RocaM></Cam></AbsoluteFill>;
  const g = f - fm; // vuelve al plano del fotograma 0
  return <AbsoluteFill><Cam x={556} y={1094} z={mix(1.54, 1.42, sv(tr(f, fm, d)))}><RocaM><Quien p={busca(f - d)} g="esfuerzo" /></RocaM></Cam><Titular l={["AL QUE SOLO", "MIRA LAS MANOS"]} k={pop(g, 2, 7)} tam={104} /></AbsoluteFill>;
};
