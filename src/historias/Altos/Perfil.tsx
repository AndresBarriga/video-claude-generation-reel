// E131 · «Mírala de perfil» + el gesto (pie, cadera, mano) + llega. El palmo se cierra porque la cadera entra, no porque movamos la cota.
import React from "react";
import { AbsoluteFill, interpolateColors, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { Cuerpo3 } from "./Cuerpo3";
import { camara, mezcla, type Pose } from "./esqueleto";
import { Escenario } from "./Pared3";
import { FRENTE, GIRADA, HD, HOLD } from "./poses";
import { estira } from "./Inicio";
import { AM, Cam3, Cota, Golpe, LABIO, Pill, Polvo, RO, T, VE, mix, pop, puntas, sv, tr } from "./piezas";
const X0 = 540, enX = (x: number, n: number) => camara(90, X0).x({ x, n });
/** Cada parte del gesto por separado: pie, cadera, mano (0–1). La mano derecha espera en la presa verde y de ahí va a la amarilla. */
export const gesto = (pie: number, cad: number, mano: number): Pose => { const p = mezcla(FRENTE, GIRADA, cad), q = mezcla(FRENTE, GIRADA, pie), m = mano, arco = Math.sin(m * Math.PI); return { ...p, pieD: q.pieD, pieGD: q.pieGD, talonD: q.talonD, nod: mix(4, p.nod ?? 0, m), manoD: { x: mix(HD.x, GIRADA.manoD.x, m), y: mix(HD.y + 4, GIRADA.manoD.y, m) - 12 * arco, n: 82 - 34 * arco * cad + 20 * arco * (1 - cad) }, agD: m < 0.12 ? 1 - m * 8 : m > 0.86 ? (m - 0.86) / 0.14 : 0, alza: mix(4, p.alza ?? 0, m), codoD: { x: mix(0.5, -1, cad), y: mix(1, 0.15, cad), n: mix(0.6, 0.15, cad) } }; };
/** El aire entre la cadera y la pared (se dibuja DETRÁS del cuerpo). */
const Aire: React.FC<{ p: Pose; k: number; f: number }> = ({ p, k, f }) => { const xh = X0 - p.cadera.n + 4, x2 = X0 - 2, y = p.cadera.y, ab = x2 - (X0 - p.cadera.n + 44), col = interpolateColors(ab, [22, 110], [VE, RO]), id = "aire3"; return k <= 0 || ab < 24 ? null : <g opacity={k * Math.min(1, (ab - 24) / 24)}><defs><clipPath id={id}><path d={`M${xh} ${y - 150} L${Math.min(x2, xh + 48)} ${y - 210} H${x2} V${y + 170} H${Math.min(x2, xh + 90)} Z`} /></clipPath></defs><g clipPath={`url(#${id})`}><rect x={xh - 20} y={y - 260} width={x2 - xh + 40} height={460} fill={col} opacity={0.34} />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${xh - 260 + i * 40 + ((f * 0.8) % 40)} ${y + 200} l260 -420`} stroke={col} strokeWidth={9} opacity={0.4} />)}</g></g>; };
const CotaAire: React.FC<{ p: Pose; k: number }> = ({ p, k }) => { const x1 = X0 - p.cadera.n + 44, x2 = X0 - 3, ab = x2 - x1; return ab < 36 ? null : <Cota a={[x2, p.cadera.y + 6]} b={[x1, p.cadera.y + 6]} c={interpolateColors(ab, [22, 110], [VE, RO])} k={k} t={26} />; };
const Palmo: React.FC<{ p: Pose; k?: number; x: number }> = ({ p, k = 1, x }) => { const y = puntas("ella", p).y; return y - LABIO < 9 ? null : <Cota a={[x, LABIO]} b={[x, y]} k={k} w={8} t={17} />; };
/** Los tres tiempos del MISMO gesto, siempre a la vista. */
const Pasos: React.FC<{ n: number; k: number; f: number; t: number }> = ({ n, k, f, t }) => <div style={{ position: "absolute", top: 412, width: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 14, opacity: k, transform: `translateY(${(1 - k) * -30}px)`, fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 50 }}>{["PIE", "CADERA", "MANO"].map((x, i) => <React.Fragment key={x}>{i > 0 && <span style={{ width: 26, height: 8, borderRadius: 4, background: i <= n ? VE : T }} />}<span style={{ padding: "7px 26px 9px", borderRadius: 40, background: i < n ? VE : i === n ? AM : "#4A5668", color: i <= n ? T : "#E6EBF1", transform: `scale(${i === n ? 1 + 0.12 * pop(f, t, 7) : 1})`, border: `5px solid ${T}` }}>{x}</span></React.Fragment>)}</div>;

export const PHueco: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), v = sv(tr(f, 3, 19)), az = 90 * v, fc = (pal("cadera") ?? 52) - 2, fp = pal("pared") ?? 68, fa = pal("aire.") ?? 86, fl = (pal("alcance") ?? 134) - 3, fd = pal("pierde.") ?? 152, p = estira(f + 40, 0.55);
  const kc = sv(tr(f, fc, fp + 2)), kl = sv(tr(f, fl - 8, fl + 10)), z = mix(1.85, 1.42, v) + 0.32 * kc - 0.1 * kl + 0.0006 * f, y = mix(1080, 1210, v) + 16 * kc - 130 * kl, x = mix(556, 470, v) - 20 * kc + 20 * kl;
  return <AbsoluteFill><Cam3 x={x} y={y} z={z}><Escenario az={az} aro={0.6} detras={az > 88 && <Aire p={p} k={kc * (1 - 0.6 * kl)} f={f} />}><Cuerpo3 q="ella" p={{ ...p, mira: 90 }} az={az} g="esfuerzo" />{az > 88 && <CotaAire p={p} k={kc * (1 - kl)} />}{(az < 10 || az > 88) && <Palmo p={p} x={az > 45 ? enX(0, 210) : HOLD.x - 108} k={az > 45 ? kl : 1 - v * 5} />}</Escenario></Cam3>
    <Pill t="AIRE" x={186} y={1390} k={pop(f, fa - 2, 8) * (1 - tr(f, fl - 8, fl - 3))} f={RO} tam={92} /><Pill t="ALCANCE PERDIDO" x={330} y={452} k={pop(f, fl, 8)} f={RO} tam={54} r={f > fd ? -2 : 0} /></AbsoluteFill>;
};
/** El pie visto desde arriba: la pared es el borde de arriba. g 0 = puntera a la pared; 1 = canto exterior. La pierna sale hacia nosotros. */
const PieArriba: React.FC<{ g: number; f: number }> = ({ g, f }) => {
  const a = -86 * g, r = (a * Math.PI) / 180, cx = 540 - 165 * g, dx = cx - 540, px = 540 + 20 * g, py = 726 - 2 * g, tob = { x: px + dx + Math.sin(-r) * 432, y: py + Math.cos(r) * 432 }, rod = { x: mix(556, 610, g), y: mix(1560, 1330, g) }, toca = sv(tr(g, 0.8, 1));
  const lim = (p: { x: number; y: number }, q: { x: number; y: number }, r1: number, r2: number) => { const L = Math.hypot(q.x - p.x, q.y - p.y), ux = (q.x - p.x) / L, uy = (q.y - p.y) / L; return `M${p.x - uy * r1} ${p.y + ux * r1} L${q.x - uy * r2} ${q.y + ux * r2} L${q.x + uy * r2} ${q.y - ux * r2} L${p.x + uy * r1} ${p.y - ux * r1} Z`; };
  return <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
    <defs><linearGradient id="pa-m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#22385499" /><stop offset=".25" stopColor="#22385400" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="#33527A" />{[1010, 1650].map((y) => <g key={y}><path d={`M0 ${y} H1080`} stroke="#243C5B" strokeWidth={9} /><path d={`M0 ${y + 18} H1080`} stroke="#4A6D9A" strokeWidth={4} strokeDasharray="22 14" /></g>)}<rect y={640} width={1080} height={600} fill="url(#pa-m)" />
    <rect width={1080} height={600} fill="#DDBE90" />{[70, 180, 290, 400, 510].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#BC9762" strokeWidth={8} />)}<rect y={586} width={1080} height={46} fill="#CBD6E0" /><rect y={586} width={1080} height={7} fill="#fff" opacity={0.6} /><rect y={632} width={1080} height={20} fill={T} opacity={0.25} />
    <g transform={`translate(${dx} 0)`}><path d="M226 632 H836 Q850 744 752 806 Q540 850 318 806 Q214 744 226 632 Z" fill="#8C3232" /><path d="M234 632 H828 Q840 728 742 784 Q540 824 326 784 Q222 728 234 632 Z" fill="#B84848" /><path d="M262 632 H800 Q808 706 722 748 Q540 780 344 748 Q254 706 262 632 Z" fill="#E86A6A" /><path d="M300 668 Q322 716 398 734" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.5} /><circle cx={540} cy={672} r={15} fill="#8C3232" />
      {[[420, 700], [470, 740], [620, 716], [680, 690]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={26} ry={9} fill="#fff" opacity={0.3} />)}</g>
    <g transform={`translate(${px + dx} ${py}) rotate(${a})`} style={{ filter: "drop-shadow(14px 22px 0 rgba(20,27,38,.38))" }}>
      {/* pie derecho: puntera arriba, meñique a la derecha */}
      <path d="M-32 -26 Q-94 20 -98 132 Q-100 232 -74 312 Q-62 402 -80 492 Q-76 590 4 596 Q84 590 86 492 Q76 402 94 302 Q114 202 98 102 Q76 0 14 -34 Q-10 -44 -32 -26 Z" fill={T} /><path d="M-26 -10 Q-80 34 -82 134 Q-84 232 -58 312 Q-48 402 -64 490 Q-58 572 4 578 Q68 572 70 490 Q60 402 78 300 Q96 202 82 108 Q62 16 12 -16 Q-8 -24 -26 -10 Z" fill="#D9472F" />
      <path d="M-62 52 Q-10 8 62 58 Q88 120 83 164 Q0 128 -81 160 Q-80 92 -62 52 Z" fill="#B23722" opacity={0.8} /><path d="M-34 22 Q-58 48 -66 88" stroke="#F0826B" strokeWidth={10} strokeLinecap="round" fill="none" />
      <path d="M-34 190 Q4 176 44 190 L40 372 Q2 388 -32 372 Z" fill="#A83420" />{[212, 262, 312].map((y) => <path key={y} d={`M-44 ${y} L50 ${y + 34} M54 ${y} L-42 ${y + 34}`} stroke="#fff" strokeWidth={12} strokeLinecap="round" />)}
      <ellipse cx={2} cy={452} rx={70} ry={92} fill="#8F2A19" /><ellipse cx={2} cy={452} rx={58} ry={78} fill="#C68F68" /><path d="M-40 412 Q2 386 44 412" stroke="#A87350" strokeWidth={8} fill="none" />
      <path d="M52 8 Q100 66 106 168 Q108 238 96 298" stroke={T} strokeWidth={40} strokeLinecap="round" fill="none" /><path d="M52 8 Q100 66 106 168 Q108 238 96 298" stroke={AM} strokeWidth={26} strokeLinecap="round" fill="none" />{toca > 0 && <path d="M52 8 Q100 66 106 168 Q108 238 96 298" stroke="#fff" strokeWidth={10} strokeLinecap="round" fill="none" opacity={toca * (0.5 + 0.5 * Math.sin(f / 2.5))} />}
    </g>
    {/* la pierna, desde el tobillo hacia la cadera (cada vez más cerca de cámara) */}
    <g style={{ filter: "drop-shadow(26px 34px 0 rgba(20,27,38,.3))" }}><path d={lim(tob, rod, 62, 118)} fill="#2F3B4C" /><circle cx={tob.x} cy={tob.y} r={62} fill="#2F3B4C" /><circle cx={rod.x} cy={rod.y} r={118} fill="#2F3B4C" /><path d={lim(rod, { x: mix(470, 350, g), y: 2150 }, 118, 175)} fill="#2F3B4C" /><path d={`M${tob.x - 40} ${tob.y + 26} Q${tob.x} ${tob.y + 62} ${tob.x + 44} ${tob.y + 20}`} stroke="#1F2937" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M${rod.x - 58} ${rod.y - 40} Q${rod.x} ${rod.y - 84} ${rod.x + 58} ${rod.y - 40} M${rod.x - 40} ${rod.y + 6} Q${rod.x} ${rod.y - 28} ${rod.x + 40} ${rod.y + 6}`} stroke="#44546A" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
  </svg>;
};
export const PGiro: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fm = pal("mano") ?? 11, f1 = (pal("uno,") ?? 60) - 2, fg = pal("gira") ?? f1 + 16, fpi = pal("pisa") ?? fg + 34, fbo = pal("borde") ?? fpi + 18, f2 = (pal("Dos,") ?? 169) - 3, fc = pal("cadera") ?? f2 + 23, fpd = pal("pared.") ?? fc + 36, f3 = (pal("Tres,") ?? 243) - 2, fe = pal("estira") ?? f3 + 38, fb = pal("brazo.") ?? d - 18;
  const n = f < f1 ? -1 : f < f2 ? 0 : f < f3 ? 1 : 2, pas = <Pasos n={n} k={sv(tr(f, f1 - 4, f1 + 5))} f={f} t={n === 0 ? f1 : n === 1 ? f2 : f3} />;
  if (f < f1) { // «sube la mano derecha»: vuelve a la verde y se señala a dónde va
    const v = sv(tr(f, 0, 12)), p0 = estira(40, 0), pg = gesto(0, 0, 0), p = mezcla(p0, { ...pg, codoD: { x: 0.8, y: 1, n: 0.7 } }, v), kk = sv(tr(f, fm + 6, fm + 26)), xg = enX(0, 82), pts = `M${xg - 34} 1072 C${xg - 58} 1030 ${xg - 60} ${HOLD.y + 74} ${xg - 26} ${HOLD.y + 26}`;
    return <AbsoluteFill><Cam3 x={458} y={1064} z={1.72 + 0.0012 * f}><Escenario az={90}><Cuerpo3 q="ella" p={{ ...p, mira: 90 }} az={90} g="normal" cae={6 * Math.sin(v * 3.14)} />
      <circle cx={xg + 8} cy={HD.y - 4} r={44 + 5 * Math.sin(f / 3)} fill="none" stroke="#fff" strokeWidth={8} opacity={tr(f, fm - 2, fm + 4)} />{kk > 0 && <><path d={pts} pathLength={100} fill="none" stroke={T} strokeWidth={19} strokeLinecap="round" strokeDasharray={`${100 * kk} 200`} /><path d={pts} pathLength={100} fill="none" stroke={AM} strokeWidth={10} strokeLinecap="round" strokeDasharray={`${100 * kk} 200`} />{kk > 0.95 && <path d={`M${xg - 60} ${HOLD.y + 30} L${xg - 20} ${HOLD.y + 22} L${xg - 32} ${HOLD.y + 62}`} fill="none" stroke={AM} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />}</>}</Escenario></Cam3>
      <Pill t="MANO DERECHA" x={290} y={470} k={pop(f, fm, 8)} tam={54} /></AbsoluteFill>;
  }
  if (f < f2) {
    const g = sv(tr(f, fg + 1, fpi + 1)), z = 1 + 0.05 * tr(f, f1, f2) + 0.05 * sv(tr(f, fbo - 3, fbo + 6)), arc = `M${540 + 120} 1390 A 620 620 0 0 0 ${948} 1010`;
    return <AbsoluteFill><AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "500px 700px" }}><PieArriba g={g} f={f} />
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>{g > 0.02 && <g opacity={1 - tr(f, fbo, fbo + 6)} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={arc} pathLength={100} stroke={T} strokeWidth={34} strokeDasharray={`${100 * g} 200`} /><path d={arc} pathLength={100} stroke="#fff" strokeWidth={20} strokeDasharray={`${100 * g} 200`} />{g > 0.9 && <><path d="M900 1052 L948 1004 L978 1064" stroke={T} strokeWidth={34} /><path d="M900 1052 L948 1004 L978 1064" stroke="#fff" strokeWidth={20} /></>}</g>}</svg></AbsoluteFill>
      <Pill t="PARED" x={930} y={506} k={pop(f, f1 + 1, 7)} tam={44} /><Pill t="BORDE DEL MEÑIQUE" x={290} y={1010} k={pop(f, fbo - 2, 8)} c={T} f={AM} tam={45} />{pas}</AbsoluteFill>;
  }
  const c = sv(tr(f, fc - 4, fpd + 1)), im = f - fpd - 1, reb = im > 0 && im < 12 ? Math.sin(im / 1.4) * 5 * Math.exp(-im / 3.5) : 0, m = sv(tr(f, fe - 1, fb + 1)), k3 = sv(tr(f, f3 - 3, f3 + 14)), p = gesto(1, c, m), g = f - fb - 1;
  return <AbsoluteFill><Cam3 x={mix(452, 462, k3) + reb} y={mix(1176, 1080, k3) - 30 * m} z={mix(1.62, 1.58, k3) + 0.16 * m}><Escenario az={90} detras={<Aire p={p} k={(1 - k3) * (1 - 0.5 * sv(tr(f, fpd + 4, fpd + 12)))} f={f} />}><Cuerpo3 q="ella" p={{ ...p, mira: 90 }} az={90} g={m > 0.9 ? "alivio" : c > 0.9 ? "normal" : "esfuerzo"} cae={8 * Math.sin(c * 3.14)} /><CotaAire p={p} k={1 - k3} />{im > 0 && <path d={`M537 ${p.cadera.y - 95 * pop(f, fpd, 8)} V${p.cadera.y + 105 * pop(f, fpd, 8)}`} stroke={VE} strokeWidth={13} strokeLinecap="round" opacity={1 - k3} />}
    {f >= fe - 3 && <Palmo p={p} x={enX(0, 186)} k={sv(tr(f, fe - 3, fe + 1))} />}<Golpe x={enX(0, 78)} y={HOLD.y} g={g} r={62} c={AM} /></Escenario></Cam3>
    <Pill t="PEGADA" x={222} y={1230} k={pop(f, fpd, 8) * (1 - k3)} c={T} f={VE} tam={80} />{pas}</AbsoluteFill>;
};
export const PLlega: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fl = pal("llega.") ?? 3, fm = pal("Mismo") ?? 22, fpa = pal("paso,") ?? 30, fa = pal("misma") ?? 53, v = sv(tr(f, fm - 8, fm + 8)), az = 90 * (1 - v), g = f - fl - 1, p: Pose = { ...gesto(1, 1, 1), nod: mix(26, 0, v) };
  return <AbsoluteFill><Cam3 x={mix(462, 540, v)} y={mix(1000, 1236, v)} z={mix(2.2, 1.25, v) + 0.0008 * f}><Escenario az={az} aro={0}><Cuerpo3 q="ella" p={{ ...p, mira: mix(90, -128, sv(tr(f, fm - 5, fm + 12))) }} az={az} g="alivio" cae={10 * Math.sin(v * 6)} />{az > 88 && <><Golpe x={enX(0, 78)} y={HOLD.y - 6} g={g} r={70} c={AM} /><Polvo x={enX(0, 70)} y={HOLD.y - 14} g={g} s={0.8} /></>}</Escenario></Cam3>
    <Pill t="LLEGA" x={260} y={620} k={pop(f, fl - 1, 8) * (1 - tr(f, fm - 10, fm - 6))} c={T} f={VE} tam={104} r={-5} />
    <Pill t="MISMO PASO" x={540} y={1525} k={pop(f, fpa - 6, 7) * (f < fa ? 1 : 0)} tam={74} /><Pill t="MISMA ALTURA: 1,58" x={540} y={1525} k={pop(f, fa, 7)} c={T} f={AM} tam={74} />{void d}</AbsoluteFill>;
};
