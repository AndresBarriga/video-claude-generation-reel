// E136 · qué hacer si aseguras: tensa hasta la quinta; luego, que no baje del arnés; da y recoge. Y el envío, que vuelve al F0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { AM, Cuerda, Escena, RO, T, VE, Vertigo } from "./mundo";
import { ASE, CH, CHAPA, SUELO, X0, Y, chapando, mezclaPos, mueve } from "./poses";
import { Cam, Pill, Rot, Titulo, conSuelo, en, entre, gr, mix, pop, sv, tr } from "./comun";
/** Ella da (k 0→1) o recoge: la mano guía sube y la de freno acompaña, siempre en la cuerda. */
const manos = (k: number) => { const s = Math.sin(Math.max(0, Math.min(1, k)) * Math.PI); return mezclaPos(ASE, { ...ASE, mI: { ...ASE.mI, y: ASE.mI.y - 70, x: ASE.mI.x - 24 }, mD: { ...ASE.mD, y: ASE.mD.y + 34, x: ASE.mD.x - 16 } }, s); };
const Tic: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : <svg viewBox="-60 -60 120 120" style={{ position: "absolute", left: x - 60, top: y - 60, width: 120, height: 120, transform: `scale(${k})` }}><circle r={48} fill={VE} stroke={T} strokeWidth={8} /><path d="M-20 2 L-5 18 L22 -16" stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>;
export const PRegla: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), P = (w: string, x: number) => pal(w) ?? x, fq = P("quinta,", 38), fna = P("nada", 50), ff = P("floja.", 79), fl = P("Luego,", 96) - 2, fno = P("no", 115), fba = P("baje", 125), far = P("arnés.", 140), fd = P("Le", 157) - 3, fda = P("das", 160), fcu = P("cuanto", 195), fch = P("chapa,", 201), fr = P("recoges.", 215);
  if (f < fl) { // hasta la quinta
    const dy = (9.1 - 6.4) * 376, r = sv(tr(f, fna - 2, fna + 12)), v = entre(conSuelo(420, 1.0, 1490), conSuelo(330, 0.362 + 0.0002 * f, 1530), sv(tr(f, 7, 30))), z = v.z, sub = sv(tr(f, 6, 40)), p = mueve(chapando(0.25 + 0.75 * sub), dy);
    return <AbsoluteFill><Cam v={v} f={f}><Escena p={p} g="normal" ult={2} larga={2.3} c={0.42 * (1 - r)} e={manos(tr(f, fna - 4, fna + 14))} ge={r > 0.6 ? "alivio" : "normal"} luz={r > 0.5 ? VE : RO} kl={f > fna - 12 ? 0.9 : 0} w={gr(z)} sala={{ fuera: [3.9, 7.0], dy }} encima={CH.slice(0, 5).map((m, i) => <Rot key={m} x={X0 + 170} y={Y(m) - 14} t={`${i + 1}.ª`} z={z} k={pop(f, 24 + i * 4, 7)} tam={48} c={i === 4 ? T : "#fff"} f={i === 4 && f > fq - 4 ? AM : "#54677F"} />)} /></Cam>
      <Pill t="¿CUÁNTA PUEDES DEJAR?" x={440} y={585} k={pop(f, 1, 8) * (1 - tr(f, fq - 12, fq - 6))} c={T} f={AM} tam={56} r={-2} /><Pill t="TENSA" x={250} y={1200} k={pop(f, fna + 8, 8)} c={T} f={VE} tam={84} /><Tic x={250} y={1125} k={pop(f, ff - 2, 8)} /></AbsoluteFill>;
  }
  if (f < fd) { // que no baje del arnés
    const sub = sv(tr(f, fba - 4, far - 2)), caeB = sv(tr(f, fl + 4, fno)), c = mix(mix(0.04, 0.42, caeB), 0.04, sub), v = entre(conSuelo(430, 1.2, 1470), conSuelo(430, 1.42, 1500), sv(tr(f, fl, fl + 18))), ok = sub > 0.85, yl = SUELO - 346;
    return <AbsoluteFill><Cam v={v} f={f}><Escena p={CHAPA} soloElla e={manos(sub)} ge={ok ? "alivio" : "normal"} c={c} luz={ok ? VE : RO} kl={ok ? 1 : 0.95 * caeB} w={8.5} fondo={<path d={`M${X0 - 560} ${yl} H${X0 - 4}`} stroke={ok ? VE : "#fff"} strokeWidth={8} strokeDasharray="26 17" opacity={tr(f, fl + 6, fl + 14)} />} /></Cam>
      <Pill t="MEDIO METRO" x={700} y={1265} k={pop(f, far - 1, 8)} c={T} f={VE} tam={60} /><Tic x={700} y={1185} k={pop(f, far + 3, 8)} /></AbsoluteFill>;
  }
  // da para chapar, clic, recoge: él arriba, ella abajo
  const sub = sv(tr(f, fda - 2, fch - 8)), ch = f >= fch - 1, g = f - fch + 1, rec = sv(tr(f, fr - 6, fr + 9)), cEl = mezclaPos(chapando(sub), { ...chapando(0), mD: { ...chapando(0).mD, x: X0 - 150, y: chapando(0).mD.y - 60 } }, ch ? sv(tr(f, fch + 4, fch + 16)) : 0), c = ch ? mix(0.3, 0.04, rec) : mix(0.04, 0.3, sv(tr(f, fda, fda + 9))) * (1 - 0.35 * sv(tr(f, fcu - 14, fch - 6)));
  const ent = sv(tr(f, fd, fd + 7)), Panel: React.FC<{ y: number; h: number; children: React.ReactNode }> = ({ y, h, children }) => <div style={{ position: "absolute", left: 0, top: y, width: 1080, height: h, overflow: "hidden" }}><div style={{ position: "absolute", top: -y, width: 1080, height: 1920 }}>{children}</div></div>;
  return <AbsoluteFill style={{ background: T }}>
    <Panel y={0} h={900}><Cam v={{ ...en(430, 7.1, 0.98), y: Y(8.75) + (960 - 560) / 0.98 }} f={f}><Escena p={cEl} g={ch ? "alivio" : "esfuerzo"} mano={!ch} chapada={ch} w={9} aro={ch ? 1 : 0.8} sala={{ colAro: ch ? VE : AM }} encima={ch && g < 12 ? <circle cx={X0 - 17} cy={Y(9.1) - 10} r={58 + g * 9} fill="none" stroke={VE} strokeWidth={10 * (1 - g / 12)} /> : undefined} /></Cam></Panel>
    <div style={{ position: "absolute", left: 0, top: mix(1920, 900, ent), width: 1080, height: 1020 }}><Panel y={0} h={1020}><Cam v={{ x: 420, y: SUELO - (600 - 960) / 0.86, z: 0.86 }} f={f}><Escena p={CHAPA} soloElla e={ch ? manos(tr(f, fr - 8, fr + 10)) : manos(tr(f, fda - 2, fda + 16))} ge={rec > 0.7 ? "alivio" : "normal"} c={c} luz={ch ? VE : AM} kl={0.85} w={9} /></Cam></Panel><div style={{ position: "absolute", top: 0, width: 1080, height: 12, background: T }} /></div>
    <Pill t="DA" x={205} y={1080} k={pop(f, fda - 1, 7) * (ch ? 0 : 1)} c={T} f={AM} tam={92} /><Pill t="CHAPA" x={270} y={640} k={pop(f, fch - 2, 7)} c={T} f={VE} tam={74} /><Pill t="RECOGE" x={215} y={1080} k={pop(f, fr - 4, 7)} c={T} f={VE} tam={78} /><Tic x={215} y={1240} k={pop(f, fr + 8, 8)} />{void d}{void Cuerda}</AbsoluteFill>;
};
export const PCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fa = pal("a") ?? 14, fas = pal("asegura.") ?? 26, t = sv(tr(f, 9, d - 12)), z = Math.exp(mix(Math.log(3.1), 0, t)), ax = 640, ay = 1520, tem = Math.sin(f / 4) * 3, cy = mix(960, ay, 0.0), px = mix(400, ax, t), py = mix(1010, ay, t); void cy; void fa;
  const p0 = chapando(0.9), p = { ...p0, mD: { ...p0.mD, y: p0.mD.y + tem * t } };
  return <AbsoluteFill><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}><g transform={`translate(${px - ax * z} ${py - ay * z}) scale(${z})`}><Vertigo p={p} g="esfuerzo" ge={f > fas - 8 && f < d - 10 ? "alivio" : "normal"} km={tr(f, d - 14, d - 5)} aro={0.65} /></g></svg>
    <div style={{ position: "absolute", left: mix(0, -205, t), top: 600 * t, width: 1080, opacity: 1 - tr(f, d - 7, d - 2) }}><Titulo l={[{ t: "MÁNDASELO A", k: pop(f, 3, 6) }, { t: "QUIEN TE", k: pop(f, 14, 7), c: AM }, { t: "ASEGURA", k: pop(f, fas - 5, 7), c: AM }]} y={300} tam={mix(118, 88, t)} /></div></AbsoluteFill>;
};
