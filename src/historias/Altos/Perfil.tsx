// E131 · «Mírala de perfil» + el gesto (pie, cadera, mano) + llega. Un solo cuerpo en 3D: la cota se cierra porque la cadera entra, no porque la movamos.
import React from "react";
import { AbsoluteFill, interpolateColors, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { Rotulo, sv, tramo } from "../Tram/comun";
import { Cuerpo3, alcance, camara, mezcla, type Pose } from "./Cuerpo3";
import { Escenario, FRENTE, GIRADA, HOLD } from "./Pared3";
const RO = "#FF4D3D", VE = "#35C97A", AM = "#FFC83D", T = "#141B26", X0 = 540;
export const Cam3: React.FC<{ x: number; y: number; z: number; r?: number; children: React.ReactNode }> = ({ x, y, z, r = 0, children }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}><g transform={`translate(540 1010) scale(${z}) rotate(${r}) translate(${-x} ${-y})`}>{children}</g></svg>;
/** Cada parte del gesto por separado: pie, cadera, mano (0–1). */
export const gesto = (pie: number, cad: number, mano: number): Pose => { const p = mezcla(FRENTE, GIRADA, cad), q = mezcla(FRENTE, GIRADA, pie); return { ...p, pieD: q.pieD, pieGD: q.pieGD, puntaD: q.puntaD, manoD: { ...p.manoD, y: p.manoD.y + 300 * (1 - mano), x: p.manoD.x + 20 * (1 - mano), n: p.manoD.n - 14 * (1 - mano) } }; };
/** Cota entre dos puntos con topes. */
const Cota: React.FC<{ a: [number, number]; b: [number, number]; c?: string; k?: number; w?: number }> = ({ a, b, c = RO, k = 1, w = 11 }) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (k <= 0 || L < 7) return null; const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, e = [a[0] + ux * L * k, a[1] + uy * L * k], t = 24, d = `M${a[0]} ${a[1]} L${e[0]} ${e[1]} M${a[0] - uy * t} ${a[1] + ux * t} L${a[0] + uy * t} ${a[1] - ux * t} M${e[0] - uy * t} ${e[1] + ux * t} L${e[0] + uy * t} ${e[1] - ux * t}`; return <g strokeLinecap="round" fill="none"><path d={d} stroke={T} strokeWidth={w + 10} /><path d={d} stroke={c} strokeWidth={w} /></g>; };
/** Aire entre la cadera y la pared, de perfil. */
const Aire: React.FC<{ p: Pose; k: number }> = ({ p, k }) => { const x1 = X0 - p.cadera.n + 40, x2 = X0 - 4, y = p.cadera.y - 8, h = 190, ab = Math.max(0, x2 - x1), col = interpolateColors(ab, [30, 100], [VE, RO]); return ab < 4 ? null : <g opacity={k}><path d={`M${x1 + 6} ${y - h * 0.55} Q${x1 - 12} ${y} ${x1 + 16} ${y + h * 0.55} L${x2} ${y + h * 0.55} V${y - h * 0.55} Z`} fill={col} opacity={0.3} /><Cota a={[x2, y]} b={[x1, y]} c={col} k={k} /></g>; };
const Palmo: React.FC<{ p: Pose; k?: number; x: number }> = ({ p, k = 1, x }) => { const m = alcance("ella", p).y - 26, falta = m - (HOLD.y + 6); return falta < 10 ? null : <Cota a={[x, HOLD.y + 6]} b={[x, m]} k={k} />; };
/** Los tres pasos del MISMO gesto, siempre a la vista. */
const Pasos: React.FC<{ n: number; k: number }> = ({ n, k }) => <div style={{ position: "absolute", top: 440, width: 1080, display: "flex", justifyContent: "center", gap: 20, opacity: k, transform: `translateY(${(1 - k) * -30}px)`, fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 52 }}>{["PIE", "CADERA", "MANO"].map((t, i) => <span key={t} style={{ padding: "8px 30px", borderRadius: 40, background: i < n ? VE : i === n ? AM : "rgba(20,27,38,.8)", color: i <= n ? T : "#fff", transform: `scale(${i === n ? 1.1 : 1})`, border: `5px solid ${T}` }}>{t}</span>)}</div>;

export const PHueco: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), v = sv(tramo(f, 3, 24)), az = 90 * v, fc = pal("cadera") ?? 45, fa = pal("aire.") ?? 80, fl = pal("alcance") ?? 120, p: Pose = { ...FRENTE, hombros: { ...FRENTE.hombros, y: FRENTE.hombros.y + 3 * Math.sin(f / 5) } };
  const kc = sv(tramo(f, fc, fc + 10)), kl = sv(tramo(f, fl - 6, fl + 14)), z = 1.42 - 0.12 * v + 0.42 * sv(tramo(f, fc - 6, fc + 16)) - 0.42 * kl + 0.03 * Math.sin(f / 40), y = 1130 + 110 * v - 40 * sv(tramo(f, fc - 6, fc + 16)) - 90 * kl;
  return <AbsoluteFill><Cam3 x={530 - 95 * v + 20 * kl} y={y} z={z}><Escenario az={az}><Cuerpo3 q="ella" p={p} az={az} g="esfuerzo" />{az > 88 && <Aire p={p} k={kc} />}<Palmo p={p} x={camara(az, X0).x({ x: 560, n: 0 }) + (az > 45 ? -150 : 130)} k={az > 60 ? kl : 1 - v} /></Escenario></Cam3>
    <Rotulo texto="AIRE" x={300} y={1440} k={tramo(f, fa - 2, fa + 6) * (1 - kl)} color="#fff" fondo={RO} tam={76} /><Rotulo texto="ALCANCE PERDIDO" x={400} y={440} k={tramo(f, fl, fl + 7)} fondo={RO} tam={58} />{void d}</AbsoluteFill>;
};
/** El pie visto desde arriba: la pared es el borde de arriba. giro 0 = puntera a la pared; 1 = canto exterior. */
const PieArriba: React.FC<{ g: number; f: number }> = ({ g, f }) => {
  const a = -84 * g, toca = sv(tramo(g, 0.85, 1));
  return <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
    <rect width={1080} height={1920} fill="#2C4668" />{[1180, 1560].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#25395400" strokeWidth={6} />)}{Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={900 + ((i * 137) % 1000)} r={5} fill="#3D5F8C" />)}
    <rect width={1080} height={640} fill="#D9B98A" />{[90, 230, 370, 510].map((y) => <path key={y} d={`M0 ${y} H1080`} stroke="#B8935F" strokeWidth={9} />)}<rect y={604} width={1080} height={44} fill="#C4D0DA" /><rect y={648} width={1080} height={26} fill={T} opacity={0.28} />
    <g transform={`translate(${-190 * g} 0)`}><g><path d="M250 648 H800 Q812 740 730 806 Q520 846 330 806 Q244 740 250 648 Z" fill="#B84848" /><path d="M276 648 H774 Q780 716 712 766 Q520 800 350 766 Q276 716 276 648 Z" fill="#E86A6A" /><path d="M320 690 Q340 740 410 756" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.5} /></g>
    <g transform={`translate(${528 - 20 * g} ${742 - 4 * g}) rotate(${a})`} style={{ filter: "drop-shadow(18px 26px 0 rgba(20,27,38,.4))" }}>
      {/* zapato derecho, planta 620 px: puntera arriba, meñique a la derecha */}
      <g transform="translate(0 -30)"><path d="M-34 0 Q-92 40 -96 150 Q-98 250 -72 330 Q-62 420 -78 510 Q-74 610 4 616 Q82 610 84 510 Q74 420 92 320 Q112 220 96 120 Q74 20 14 -10 Q-12 -18 -34 0 Z" fill={T} /><path d="M-28 16 Q-78 54 -80 152 Q-82 250 -56 330 Q-48 420 -62 508 Q-56 592 4 598 Q66 592 68 508 Q58 420 76 318 Q94 220 80 126 Q60 36 12 8 Q-10 0 -28 16 Z" fill="#D9472F" />
        <path d="M-60 70 Q-10 30 60 78 Q84 140 80 180 Q0 150 -78 176 Q-78 110 -60 70 Z" fill="#B23722" opacity={0.75} /><path d="M-46 220 L52 262 M56 220 L-44 262 M-42 290 L48 330 M52 290 L-40 330" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
        <ellipse cx={3} cy={470} rx={76} ry={92} fill="#8F2A19" /><ellipse cx={3} cy={474} rx={64} ry={78} fill="#1F2937" /><ellipse cx={-4} cy={462} rx={50} ry={60} fill={"#2F3B4C"} /><path d="M-36 430 Q0 400 30 432" stroke="#46566C" strokeWidth={9} fill="none" strokeLinecap="round" />
        <path d="M40 24 Q96 80 104 190 Q104 260 94 316" stroke={AM} strokeWidth={26} strokeLinecap="round" fill="none" opacity={0.35 + 0.65 * Math.max(toca, 0.5 + 0.5 * Math.sin(f / 4))} /></g>
    </g>
    </g>
    {g > 0.04 && g < 0.97 && <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth={20}><path d="M650 1330 Q880 1240 900 1010" transform="translate(-20 60)" strokeDasharray={`${420 * g} 600`} /></g>}
  </svg>;
};
export const PGiro: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), f1 = (pal("uno,") ?? 58) - 2, fg = pal("gira") ?? f1 + 12, fp = pal("pisa") ?? fg + 34, f2 = (pal("Dos,") ?? 170) - 3, fc = pal("cadera") ?? f2 + 20, fpd = pal("pared.") ?? fc + 34, f3 = (pal("Tres,") ?? 244) - 2, fe = pal("estira") ?? f3 + 36, fb = pal("brazo.") ?? d - 12;
  const n = f < f1 ? -1 : f < f2 ? 0 : f < f3 ? 1 : 2, pas = <Pasos n={n} k={sv(tramo(f, f1 - 2, f1 + 7))} />;
  if (f >= f1 && f < f2) { const g = 1.0 * sv(tramo(f, fg + 2, fp + 4)); return <AbsoluteFill><AbsoluteFill style={{ transform: `scale(${1.02 + 0.08 * tramo(f, f1, f2)})`, transformOrigin: "540px 760px" }}><PieArriba g={g} f={f} /></AbsoluteFill><Rotulo texto="PARED" x={200} y={556} k={tramo(f, f1 + 2, f1 + 8)} tam={44} /><Rotulo texto="BORDE DEL MEÑIQUE" x={440} y={1360} k={tramo(f, fp + 4, fp + 11)} color={T} fondo={AM} tam={58} />{pas}</AbsoluteFill>; }
  if (f < f1) { const p = gesto(0, 0, 1 - 0.42 * sv(tramo(f, 2, 12)) + 0.42 * sv(tramo(f, 18, 34))); return <AbsoluteFill><Cam3 x={440} y={1010 + 0.6 * f} z={1.72 + 0.002 * f}><Escenario az={90}><Cuerpo3 q="ella" p={p} az={90} g="esfuerzo" /><circle cx={490} cy={alcance("ella", p).y} r={62} fill="none" stroke="#fff" strokeWidth={9} opacity={0.9 * tramo(f, 12, 18)} /></Escenario></Cam3><Rotulo texto="MANO DERECHA" x={360} y={440} k={tramo(f, 12, 19)} tam={58} /></AbsoluteFill>; }
  const c = sv(tramo(f, fc - 4, fpd + 3)), rebote = f > fpd + 3 && f < fpd + 14 ? Math.sin((f - fpd - 3) / 1.8) * 5 * Math.exp(-(f - fpd - 3) / 5) : 0, m = sv(tramo(f, fe - 2, fb + 2)), p = gesto(1, c, m), k3 = sv(tramo(f, f3 - 4, f3 + 16));
  return <AbsoluteFill><Cam3 x={440 - 4 * c + 15 * k3 + rebote} y={1165 - 140 * k3} z={1.7 - 0.12 * k3 + 0.1 * m}><Escenario az={90}><Cuerpo3 q="ella" p={p} az={90} g={m > 0.9 ? "alivio" : "normal"} /><Aire p={p} k={1 - k3} />{k3 > 0 && <Palmo p={p} x={390} k={k3} />}</Escenario></Cam3>
    <Rotulo texto="PEGADA" x={330} y={1330} k={tramo(f, fpd + 2, fpd + 8) * (1 - k3)} color={T} fondo={VE} tam={72} />{pas}</AbsoluteFill>;
};
export const PLlega: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fl = pal("llega.") ?? 5, fm = pal("Mismo") ?? 22, fa = pal("misma") ?? 50, cierra = sv(tramo(f, 0, fl + 5)), v = sv(tramo(f, fm - 8, fm + 20)), az = 90 * (1 - v), g = f - fl - 5, on = g > 0 ? Math.exp(-g / 9) : 0, p = { ...gesto(1, 1, 1), hombros: { ...GIRADA.hombros, y: GIRADA.hombros.y - 5 * cierra + 6 * on * Math.sin(g / 2) } };
  return <AbsoluteFill><Cam3 x={455 + 70 * v} y={920 + 230 * v} z={2.1 - 0.8 * v}><Escenario az={az}><Cuerpo3 q="ella" p={p} az={az} g="alivio" />{g > 0 && g < 16 && <g stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={1 - g / 16}>{[200, 235, 270, 305, 340].map((a) => <path key={a} d={`M${480 + Math.cos(a / 57.3) * (110 + g * 5)} ${890 + Math.sin(a / 57.3) * (110 + g * 5)} l${Math.cos(a / 57.3) * 46} ${Math.sin(a / 57.3) * 46}`} />)}</g>}</Escenario></Cam3>
    <Rotulo texto="MISMO PASO" x={540} y={410} k={tramo(f, fm, fm + 6) * (1 - tramo(f, fa - 2, fa + 3))} tam={64} /><Rotulo texto="1,58 · MISMA ALTURA" x={540} y={410} k={tramo(f, fa, fa + 6)} color={T} fondo={AM} tam={64} /></AbsoluteFill>;
};
