// E131 · gancho («Claro, eres alto») y empate (él se cae, ella a la primera).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Cuerpo3 } from "./Cuerpo3";
import { mezcla, type Pose } from "./esqueleto";
import { Escenario } from "./Pared3";
import { Muro, Presa, Colchoneta, Magnesio, AZ, NA, RS } from "./muro";
import { ALTO, FRENTE, HOLD, SUELO_TOCA, SUELO_MIRA, cayendo, cuelga, dePie, pieAlto, sentado } from "./poses";
import { AM, Cam3, Cota, Golpe, LABIO, Marcador, Pill, Polvo, RO, Titulo, VE, mix, pop, puntas, sv, tr } from "./piezas";

/** Ella estirándose: empuja, tiembla y no llega. */
export const estira = (f: number, fuerza = 1): Pose => { const e = Math.max(0, Math.sin(f / 5.2)) ** 2 * 11 * fuerza, t = Math.sin(f * 2.1) * 1.3 * fuerza; return { ...FRENTE, cadera: { ...FRENTE.cadera, y: FRENTE.cadera.y - e, x: FRENTE.cadera.x + t }, hombros: { ...FRENTE.hombros, y: FRENTE.hombros.y - e, x: FRENTE.hombros.x + t * 0.6 }, talonD: e * 0.9, talonI: e * 0.9 }; };
/** El carril del paso del pie alto. */
export const Carril: React.FC<{ x: number; aro?: number }> = ({ x, aro = 0 }) => <g><Magnesio x={x} y={ALTO.mano} /><Presa x={x + ALTO.sig.dx} y={ALTO.sig.y} c={AZ[0]} s={AZ[1]} o={AZ[2]} w={0.86} /><Presa x={x} y={ALTO.mano} c={AZ[0]} s={AZ[1]} o={AZ[2]} w={1.12} /><Presa x={x + ALTO.pie.dx} y={ALTO.pie.y} c={NA[0]} s={NA[1]} o={NA[2]} pie w={1.1} aro={aro} /><Presa x={x - 66} y={ALTO.base} c={RS[0]} s={RS[1]} o={RS[2]} pie /><Presa x={x + 66} y={ALTO.base} c={RS[0]} s={RS[1]} o={RS[2]} pie /></g>;
const LE = 270, LL = 800;

export const PGancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fe = pal("eres") ?? 19, ft = pal("alto.") ?? 26, fv = (pal("Vale.") ?? 46) - 1, fy = pal("¿Y") ?? 60, fp = pal("paso?") ?? 73, fa = (pal("Pie") ?? 80) - 1, fr = pal("arriba.") ?? 96;
  if (f < fv) {
    const a = sv(tr(f, fe - 9, ft - 4)), entra = sv(tr(f, fe - 7, ft)), toque = f - ft, p = estira(f, 1 - 0.8 * tr(f, ft, ft + 6)), pt = puntas("ella", p);
    const el: Pose = { ...SUELO_TOCA, manoI: { x: mix(790, SUELO_TOCA.manoI.x, entra), y: mix(1160, SUELO_TOCA.manoI.y, entra) - 40 * Math.sin(entra * Math.PI) * 0.6, n: 120 - 38 * entra }, agI: sv(tr(f, ft - 4, ft + 1)), dirI: -14 * (1 - entra), nod: 0 };
    const zz = f < fe - 9 ? 2.2 + 0.012 * f : mix(2.2 + 0.012 * (fe - 9), 1.25, a) + 0.0016 * Math.max(0, f - ft), gol = toque > 0 && toque < 10 ? Math.sin(toque * 1.6) * 6 * Math.exp(-toque / 4) : 0;
    return <AbsoluteFill><Cam3 x={mix(552, 634, a) + gol} y={mix(1000, 1236, a)} z={zz}><Escenario az={0} aro={0.55 + 0.45 * Math.sin(f / 3)}>
      <Cuerpo3 q="ella" p={{ ...p, mira: 90, nod: mix(22, 8, sv(tr(f, ft + 1, ft + 7))) }} g={toque > 1 ? "miedo" : "esfuerzo"} />
      <Cota a={[HOLD.x - 108, LABIO]} b={[HOLD.x - 108, pt.y]} k={1 - tr(f, fe - 6, fe)} w={7} t={15} />
      {f > fe - 8 && <Cuerpo3 q="el" p={el} g={toque > 0 ? "alivio" : "normal"} />}<Golpe x={600} y={890} g={toque} r={78} /><Polvo x={612} y={894} g={toque} s={0.8} /></Escenario></Cam3>
      <Titulo l={[{ t: "CLARO,", k: 0.86 + 0.14 * pop(f, 0, 6) }, { t: "ERES ALTO", k: pop(f, fe - 1, 8), c: AM }]} />
      <Pill t="UN PALMO" x={210} y={600} k={1 - tr(f, fe - 9, fe - 5)} f={RO} tam={56} /></AbsoluteFill>;
  }
  if (f < fa) {
    const g = f - fv, z = 1.0 + 0.0012 * g, r = Math.max(0, 1 - g / 5);
    return <AbsoluteFill><Cam3 x={566 + 170 * r ** 2} y={1016} z={z}><Muro /><Colchoneta /><Carril x={LE} aro={0.5 + 0.5 * Math.sin(f / 3)} /><Carril x={LL} aro={0.5 + 0.5 * Math.sin(f / 3)} />
      <Cuerpo3 q="el" p={{ ...cuelga(LE, "el"), mira: mix(90, 100, tr(f, fp, fp + 5)), nod: -8 - 10 * sv(tr(f, fy, fy + 8)) }} g="normal" /><Cuerpo3 q="ella" p={{ ...cuelga(LL, "ella"), nod: -8 - 10 * sv(tr(f, fy + 2, fy + 10)) }} g="normal" /></Cam3>
      <Titulo l={[{ t: "¿Y ESTE PASO?", k: pop(f, fy - 4, 8), c: AM }]} tam={108} /><Marcador v={[1, 0]} k={pop(f, fv + 1, 8)} y={1420} /></AbsoluteFill>;
  }
  const s = sv(tr(f, fa + 3, fr + 6)), res = tr(f, fr + 8, d), tem = Math.sin(f * 2.2) * 2.4 * tr(f, fr, fr + 6), p = mezcla(cuelga(540, "el"), pieAlto(540, "el"), s);
  const q: Pose = { ...p, cadera: { ...p.cadera, x: p.cadera.x + tem, y: p.cadera.y + 10 * res }, hombros: { ...p.hombros, x: p.hombros.x + tem * 0.6 }, pieD: { ...p.pieD, x: p.pieD.x + 20 * res, y: p.pieD.y - 80 * Math.sin(s * Math.PI) * 0.5 + 10 * res, n: p.pieD.n + 50 * Math.sin(s * Math.PI) }, nod: -8 - 14 * s };
  return <AbsoluteFill><Cam3 x={590} y={846} z={1.32 + 0.0035 * (f - fa)}><Muro /><Colchoneta /><Carril x={540} aro={0.5 + 0.5 * Math.sin(f / 2.5)} /><Cuerpo3 q="el" p={q} g={s > 0.6 ? "miedo" : "esfuerzo"} />
    {res > 0 && <g stroke={RO} strokeWidth={9} strokeLinecap="round" opacity={0.6 + 0.4 * Math.sin(f * 1.9)}><path d="M800 952 l34 -16 M808 986 h38 M798 1020 l32 18" /></g>}</Cam3>
    <Titulo l={[{ t: "PIE ARRIBA", k: pop(f, fa, 8), c: AM }]} tam={124} /></AbsoluteFill>;
};

export const PEmpate: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fs = pal("suelo.") ?? 18, fe = (pal("Ella,") ?? 35) - 2, fpr = pal("primera.") ?? 56, fu = (pal("Uno") ?? 76) - 3, fu2 = pal("uno.") ?? 88;
  if (f < fe) {
    // se le va el pie, se abre como una puerta y cae sentado; la cámara baja con él
    const s = sv(tr(f, 0, 5)), c = tr(f, 5, fs - 1), y = mix(1090, 1530, c * c), a0 = pieAlto(540, "el"), a: Pose = { ...a0, pieD: { ...a0.pieD, x: a0.pieD.x + 70, y: a0.pieD.y + 110, n: 110 }, cadera: { ...a0.cadera, y: 1110 } };
    const imp = f - fs, p = f <= 5 ? mezcla(a0, a, s) : f < fs ? mezcla(a, cayendo(540, y), sv(tr(f, 4, 7))) : mezcla(cayendo(540, 1540), sentado(540), sv(tr(f, fs, fs + 5))), bote = imp > 0 && imp < 12 ? Math.sin(imp * 1.1) * 14 * Math.exp(-imp / 4) : 0;
    const P2: Pose = f < fs ? p : { ...p, cadera: { ...p.cadera, y: p.cadera.y - bote }, hombros: { ...p.hombros, y: p.hombros.y - bote * 1.4 } }, cy = mix(846, 1370, sv(tr(f, 4, fs + 1)));
    return <AbsoluteFill><Cam3 x={570} y={cy + (imp > 0 && imp < 8 ? Math.sin(imp * 2.4) * 12 * Math.exp(-imp / 3) : 0)} z={1.42 - 0.12 * sv(tr(f, 4, fs))}><Muro /><Colchoneta /><Carril x={540} />
      {f < fs && c > 0.1 && <g stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.55}>{[-150, -60, 60, 150].map((x, i) => <path key={x} d={`M${520 + x} ${y - 420 - i * 22} v-${90 + 60 * c}`} />)}</g>}
      <Polvo x={540} y={1642} g={imp} s={1.5} n={12} piso c="#DCE6EF" /><Cuerpo3 q="el" p={P2} g="miedo" cae={f < fs ? -10 : 0} /></Cam3>
      <Pill t="¡PUM!" x={300} y={640} k={pop(f, fs, 6) * (1 - tr(f, fe - 5, fe))} f={RO} tam={84} r={-7} /></AbsoluteFill>;
  }
  if (f < fu) {
    const s1 = sv(tr(f, fe + 2, fe + 11)), s2 = sv(tr(f, fe + 14, fpr + 1)), a = mezcla(cuelga(540, "ella"), pieAlto(540, "ella"), s1), p = s2 > 0 ? mezcla(a, dePie(540), s2) : a, g = f - fpr - 1;
    const arco = Math.sin(s1 * Math.PI) * 34, q: Pose = { ...p, pieD: { ...p.pieD, y: p.pieD.y - arco, n: p.pieD.n + arco }, manoI: { ...p.manoI, n: p.manoI.n + 50 * Math.sin(s2 * Math.PI) }, agI: s2 > 0.05 && s2 < 0.92 ? 0.15 : 1, agD: 1 };
    return <AbsoluteFill><Cam3 x={556} y={mix(846, 752, s2)} z={1.34}><Muro /><Colchoneta /><Carril x={540} aro={1 - s1} /><Cuerpo3 q="ella" p={q} g={g > 0 ? "alivio" : "normal"} cae={14 * Math.sin(s2 * Math.PI)} /><Golpe x={444} y={440} g={g} r={74} c={AM} /><Polvo x={444} y={436} g={g} s={0.8} /></Cam3>
      <Pill t="A LA PRIMERA" x={540} y={1440} k={pop(f, fpr - 2, 7)} f={VE} c="#141B26" tam={80} /></AbsoluteFill>;
  }
  const g = f - fu, k = sv(tr(f, fu, fu + 8));
  return <AbsoluteFill><Cam3 x={540} y={mix(1130, 1122, k)} z={mix(0.96, 0.9, k)}><Muro /><Colchoneta /><Carril x={LE} /><Carril x={LL} /><Cuerpo3 q="ella" p={{ ...dePie(LL), mira: mix(90, -140, sv(tr(f, fu + 3, fu + 12))), nod: 0 }} g="alivio" /><Cuerpo3 q="el" p={{ ...sentado(LE + 20), nod: 18 + 3 * Math.sin(g / 5) }} g="normal" /></Cam3>
    <Marcador v={[1, f >= fu2 - 2 ? 1 : 0]} salto={f >= fu2 - 2 ? Math.exp(-(f - fu2 + 2) / 4) : 0} y={1500} />{void d}{void SUELO_MIRA}</AbsoluteFill>;
};
