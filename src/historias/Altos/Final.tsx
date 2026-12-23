// E131 · vuelta al palmo («y no está en el brazo») y cierre con el envío.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { Cuerpo3 } from "./Cuerpo3";
import { base, type Pose } from "./esqueleto";
import { Escenario } from "./Pared3";
import { Presa, AZ } from "./muro";
import { GIRADA, HOLD, SUELO_MIRA, SUELO_TOCA, deFrente } from "./poses";
import { estira } from "./Inicio";
import { gesto } from "./Perfil";
import { AM, Cam3, Cota, Golpe, LABIO, Pill, Polvo, RO, T, VE, mix, pop, puntas, sv, tr } from "./piezas";

export const PPalmo: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fp = pal("palmo") ?? 8, fe = pal("entrena.") ?? 68, fn = (pal("Y") ?? 0) > 60 ? pal("Y")! : (pal("no") ?? 91) - 5, fb = pal("brazo.") ?? 111, p = estira(f + 6, f > fn ? 0.35 : 1), pt = puntas("ella", p), a = sv(tr(f, fn - 6, fn + 10));
  const b = base(p, 0.83), h = { x: b.hD.x * 0.83, y: b.hD.y * 0.83 }, c = { x: b.aD.j.x * 0.83, y: b.aD.j.y * 0.83 }, m = { x: b.aD.b.x * 0.83, y: b.aD.b.y * 0.83 }, br = `M${h.x} ${h.y} L${c.x} ${c.y} L${m.x} ${m.y}`, kb = sv(tr(f, fn, fb - 4));
  return <AbsoluteFill><Cam3 x={mix(640, 560, a)} y={mix(1100, 1075, a)} z={mix(1.44, 1.95, a) + 0.0008 * f}><Escenario az={0} aro={0.6 + 0.4 * Math.sin(f / 4)}><g transform={`translate(${190 * a} 0)`}><Cuerpo3 q="el" p={{ ...SUELO_MIRA, mira: -90, cadera: { ...SUELO_MIRA.cadera, x: 836 }, hombros: { ...SUELO_MIRA.hombros, x: 836 }, manoI: { ...SUELO_MIRA.manoI, x: 778 }, manoD: { ...SUELO_MIRA.manoD, x: 908 }, pieD: { ...SUELO_MIRA.pieD, x: 890 }, pieI: { ...SUELO_MIRA.pieI, x: 782 } }} g="normal" /></g>
    {kb > 0 && <path d={br} pathLength={100} fill="none" stroke="#fff" strokeWidth={64} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${100 * kb} 200`} />}<Cuerpo3 q="ella" p={{ ...p, mira: 90 }} g="esfuerzo" sombra={kb < 0.05} /><Cota a={[HOLD.x - 108, LABIO]} b={[HOLD.x - 108, pt.y]} k={sv(tr(f, fp - 4, fp + 5))} w={8} t={17} />
    {f > fb - 4 && <g transform={`translate(${mix(h.x, m.x, 0.8)} ${mix(h.y, m.y, 0.8)}) scale(${pop(f, fb - 4, 7)})`} strokeLinecap="round"><path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke={T} strokeWidth={32} /><path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke={RO} strokeWidth={19} /></g>}</Escenario></Cam3>
    <Pill t="UN PALMO" x={210} y={524} k={f < fe - 4 ? pop(f, fp, 8) : 0} f={RO} tam={56} /><Pill t="SE ENTRENA" x={210} y={524} k={pop(f, fe - 4, 8) * (1 - tr(f, fn - 4, fn + 2))} f={VE} c={T} tam={50} />
    <Pill t="BRAZO: A TOPE" x={800} y={1110} k={pop(f, fn + 5, 8)} tam={52} /></AbsoluteFill>;
};
export const PCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fs = pal("sí") ?? 8, fa = pal("altura.") ?? 29, f2 = (pal("Pero") ?? 46) - 2, fc = pal("cadera.") ?? 73, f3 = (pal("Mándaselo") ?? 90) - 3, fam = pal("amigo") ?? 113, fl = pal("llega") ?? 128, ft = pal("todo.") ?? 140;
  if (f < f2) { // «a veces sí es la altura»: él llega a una que está mucho más arriba
    const s = sv(tr(f, 2, fs + 8)), el: Pose = { ...SUELO_TOCA, mira: -112, nod: 12, manoI: { x: mix(742, 742, s), y: mix(1392, 827, s), n: mix(150, 82, s) }, dirI: mix(176, 0, sv(s * 2)), agI: s > 0.95 ? 1 : 0.2, hombros: { ...SUELO_TOCA.hombros, x: 796, y: 1125 - 14 * s }, cadera: { ...SUELO_TOCA.cadera, y: 1296 - 14 * s }, talonD: 14 * s, talonI: 14 * s, alzaI: 26 * s, codoI: { x: -1, y: 0.2, n: 0.3 } };
    return <AbsoluteFill><Cam3 x={634} y={1236} z={1.25 + 0.0012 * f}><Escenario az={0} detras={<Presa x={742} y={822} c={AZ[0]} s={AZ[1]} o={AZ[2]} w={0.9} />}><Cuerpo3 q="ella" p={{ ...GIRADA, mira: mix(-128, -158, sv(tr(f, 6, 16))), nod: 0 }} g="normal" /><Cuerpo3 q="el" p={el} g={s > 0.9 ? "alivio" : "normal"} /><Golpe x={742} y={800} g={f - fs - 8} r={70} c={AM} /></Escenario></Cam3><Pill t="A VECES, SÍ" x={290} y={392} k={pop(f, fa - 8, 8)} tam={64} /></AbsoluteFill>;
  }
  if (f < f3) { // el gesto entero, de una vez
    const c = sv(tr(f, fc - 20, fc - 2)), m = sv(tr(f, fc - 8, fc + 6)), p = gesto(sv(tr(f, fc - 24, fc - 12)), c, m), g = f - fc - 6;
    return <AbsoluteFill><Cam3 x={534} y={1170} z={1.42 + 0.001 * (f - f2)}><Escenario az={0} aro={1 - m}><Cuerpo3 q="ella" p={{ ...p, mira: mix(90, -118, c) }} g={m > 0.9 ? "alivio" : "esfuerzo"} cae={16 * Math.sin(c * 3.14)} />{c > 0.05 && <g transform={`translate(${p.cadera.x + 26} ${p.cadera.y - 6})`} opacity={1 - tr(f, f3 - 6, f3)}><circle r={mix(40, 128, tr(f, fc - 6, fc + 8))} fill="none" stroke={VE} strokeWidth={11} opacity={1 - tr(f, fc + 2, fc + 12)} /></g>}<Golpe x={560} y={HOLD.y - 10} g={g} r={78} c={AM} /><Polvo x={560} y={HOLD.y - 14} g={g} s={0.8} /></Escenario></Cam3><Pill t="PRUEBA LA CADERA" x={540} y={420} k={pop(f, fc - 6, 8)} f={VE} c={T} tam={72} /></AbsoluteFill>;
  }
  // envío: le llega al móvil, y vuelta al encuadre del principio con la mano YA en la presa
  const fin = d - 22, z = sv(tr(f, fin - 4, d - 3)), k = pop(f, f3 + 1, 8), v = tr(f, fam - 6, fl + 2), lee = sv(tr(f, fl - 6, fl + 3)), av = f >= fl + 2, b0 = deFrente(806, "el", 180), mv = { x: 734, y: mix(1262, 1206, lee) }, zum = av ? Math.sin(f * 2.6) * 3 * Math.exp(-(f - fl - 2) / 7) : 0;
  const el: Pose = { ...b0, mira: mix(236, 204, lee), nod: 0, manoD: { x: mv.x + 10, y: mv.y + 34, n: 200 }, dirD: mix(112, 8, lee), agD: 1, codoD: { x: -1, y: 0.7, n: 0.2 } };
  return <AbsoluteFill><Cam3 x={mix(634, 552, z)} y={mix(1236, 990, z)} z={mix(1.25, 2.2, z)}><Escenario az={0}><Cuerpo3 q="ella" p={{ ...GIRADA, mira: mix(-128, -146, lee), nod: 0 }} g="alivio" /><Cuerpo3 q="el" p={el} g={av ? "miedo" : "normal"} />
      {lee > 0.3 && <g transform={`translate(${mv.x + zum} ${mv.y - 14}) rotate(-8) scale(${sv((lee - 0.3) / 0.5)})`}><rect x={-34} y={-58} width={68} height={116} rx={13} fill={T} /><rect x={-27} y={-49} width={54} height={98} rx={7} fill={av ? "#DDF3FF" : "#5F738B"} />{av && <><path d="M-17 -30 H15 Q20 -30 20 -25 V-8 Q20 -3 15 -3 H-4 L-13 6 V-3 H-17 Q-21 -3 -21 -8 V-25 Q-21 -30 -17 -30 Z" fill={AM} /><path d="M-18 22 H16 M-18 34 H4" stroke="#8FB6CC" strokeWidth={6} strokeLinecap="round" /></>}<path d="M-34 30 h-8 M-34 12 h-9 M-34 -6 h-8" stroke="#C99068" strokeWidth={14} strokeLinecap="round" />{av && <g transform={`translate(32 -56) scale(${pop(f, fl + 2, 8)})`}><circle r={21} fill={RO} stroke="#fff" strokeWidth={5} /><path d="M0 -10 V3 M0 10 v.1" stroke="#fff" strokeWidth={6} strokeLinecap="round" /></g>}</g>}</Escenario></Cam3>
    <AbsoluteFill style={{ opacity: 1 - z * 1.6 }}><div style={{ position: "absolute", top: 262, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 112, lineHeight: 1.04, color: "#fff", WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}><div style={{ transform: `scale(${k})` }}>MÁNDASELO</div><div style={{ color: AM, fontSize: 82, opacity: Math.min(1, 3 * pop(f, fam - 6, 8)), transform: `scale(${pop(f, fam - 6, 8)})` }}>AL QUE LLEGA A TODO</div></div>
      {v > 0 && v < 1 && <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{(() => { const xy = (u: number) => ({ x: mix(250, 676, u), y: mix(560, 880, u) - 190 * Math.sin(u * 3.14) * (1 - u * 0.4) }), u = sv(v), q = xy(u), q2 = xy(Math.min(1, u + 0.03)), an = Math.atan2(q2.y - q.y, q2.x - q.x) * 57.3; return <><path d={`M${Array.from({ length: 14 }, (_, i) => xy(Math.max(0, u - i * 0.028))).map((c) => `${c.x} ${c.y}`).join(" L")}`} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="4 20" strokeLinecap="round" /><g transform={`translate(${q.x} ${q.y}) rotate(${an}) scale(1.15)`}><path d="M-52 -34 L60 0 L-52 34 L-30 0 Z" fill="#fff" stroke={T} strokeWidth={9} strokeLinejoin="round" /><path d="M-30 0 H40" stroke={T} strokeWidth={7} /></g></>; })()}</svg>}</AbsoluteFill>
    {void ft}</AbsoluteFill>;
};
