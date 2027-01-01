// E149 · por qué no para (la mano aprieta el aparato) y la tercera: nadie sujeta la cuerda de freno.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { NUDO, X0, Y, cuelga, mezclaPos, vuela } from "../Sexta/poses";
import { ABAJO, AM, Aparato, Aro, Cartel, CERCA, Estela, MEDIO, Partido, type P, RO, Rayos, Rebobina, Trazo, VE, bote, cam, en, golpeA, mix, pop, px, sv, tr } from "./comun";
import { EJE, mundo } from "./grigri3d";
import { Escena } from "./mundo";
import { TENSA } from "./Escenas2";
const CAIENDO: React.FC<{ m: number; f: number; z?: number; g?: "miedo" | "alivio"; q?: number; v?: number }> = ({ m, f, z = 0.6, g = "miedo", q = 0, v = 1 }) => <Escena v={en(440, m - 0.05, z)} f={f} p={q > 0 ? mezclaPos(vuela(m, f), cuelga(m), q) : vuela(m, f)} g={g} c={m > TENSA ? 0.4 : 0} w={11} detras={<Estela x={X0 - 290} y={Y(m)} v={v} z={z} />} />;
/** Arco de giro de la leva: lo que querría hacer. */
const arco = (c: any, ap: number, r = 0.43) => [0, 1, 2, 3, 4, 5].map((i) => { const a = (84 - i * 13) / 57.3; return px(mundo(ap)(EJE[0] + Math.cos(a) * r, EJE[1] + Math.sin(a) * r, 0.2), c); });
/** Flecha por la cuerda de freno, hacia el aparato. */
const sube = (c: any, dy: number, x = 1.46, y = -0.85) => [0, 1, 2].map((i) => px([x, y + dy + i * 0.33, 0.05], c));
export const Porque: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fm = pal("mano") ?? 16, fh = pal("ha") ?? 28, fl = (pal("leva") ?? 96) - 8, fn = pal("no") ?? 106, fs = (pal("Y") ?? 138) - 2, k = sv(tr(f, fs - 2, fs + 10)), corre = tr(f, fs, d + 4);
  const c = cam({ pos: [2.7, 1.3, 8.6], mira: [0.42, -0.05, 0] }, { pos: [2, 1.05, 5.9], mira: [0.46, 0.08, 0] }, sv(tr(f, fh, fl))), aprieta = Math.sin(f * 0.5) * 0.4, ap = 1 + 1.6 * Math.sin(f * 1.7) * tr(f, fl, fl + 10) * (1 - 0.5 * k) + aprieta, h = px([0.12, 0.2, 0.3], c), intenta = tr(f, fl + 12, fn + 2), x = px(mundo(ap)(EJE[0] + 0.43 * Math.cos(0.6), EJE[1] + 0.43 * Math.sin(0.6), 0.2), c);
  return <AbsoluteFill><Partido k={k} arriba={<CAIENDO m={mix(4.6, 2.35, corre)} f={f} />}>
    <Aparato a={{ cam: c, velo: 1 - sv(tr(f, fl, fl + 13)), agarra: true, fantasma: 0.5, giro: f > fl ? 0.1 + 0.07 * Math.sin(f * 1.9) : 0.08, ap, fase: 0.5 * tr(f, 0, fs) + 5.5 * corre, tiembla: 0.03 * Math.sin(f * 2.3) }} dy={300 * k} f={f} s={k > 0 ? 3 : 0}>
      <Aro x={h.x + 20} y={h.y + 20} rx={330} ry={225} k={sv(tr(f, fm - 4, fm + 10))} o={1 - tr(f, fh + 14, fh + 22)} />
      <Trazo p={arco(c, ap)} k={0.6 * sv(intenta) + 0.03 * Math.sin(f * 1.9) * intenta} c={AM} w={22} o={1 - tr(f, fs - 4, fs + 3)} />
      {intenta > 0.5 && <g transform={`translate(${x.x + 14} ${x.y}) scale(${pop(f, fn, 8)})`} opacity={1 - tr(f, fs - 4, fs + 3)} strokeLinecap="round"><path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke="#141B26" strokeWidth={36} /><path d="M-34 -34 L34 34 M34 -34 L-34 34" stroke={RO} strokeWidth={20} /></g>}
      <Trazo p={sube(c, 0.06 * Math.sin(f * 0.8), 0.98, -0.98)} k={sv(tr(f, fs + 6, fs + 16))} c={RO} /></Aparato></Partido>
    <Cartel t="SIGUE" k={pop(f, (pal("sigue") ?? 162) - 2, 8)} c={RO} icono="no" /></AbsoluteFill>;
};
export const Suelta: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fn = (pal("Nadie") ?? 22) - 2, fp = pal("pero") ?? 68, fj = pal("sujeta") ?? 90, fb = pal("abajo") ?? 130, ff = (pal("Frena") ?? 144) - 2, fsi = (pal("Puede") ?? 160) - 1, fno = (pal("no") ?? 208) - 9, fm = pal("Esa") ?? 216, fay = pal("ayuda") ?? 234, fgi = pal("girar") ?? 270;
  // la franja de arriba: rebobina, se va, vuelve con la pregunta y se va cuando vuelve la mano
  const k = f < ff - 10 ? 1 - sv(tr(f, fn - 4, fn + 8)) : sv(tr(f, ff - 9, ff + 1)) * (1 - sv(tr(f, fm, fm + 12)));
  const m = f < fn + 8 ? mix(2.4, NUDO, sv(tr(f, 0, fn - 3))) : f < fno ? mix(5.4, 4.6, 1 - (1 - tr(f, ff - 9, fsi + 14)) ** 2) : mix(5.2, 2.5, tr(f, fno, fm + 12) ** 1.1), q = f >= fsi && f < fno ? sv(tr(f, fsi + 10, fsi + 22)) : 0;
  // la mano: abierta y fuera; luego vuelve y tira
  const va = sv(tr(f, fp + 2, fj + 6)), vu = sv(tr(f, fm + 1, fay + 2)), fuera = va * (1 - vu), fr = mix(1, 0, tr(f, fp - 2, fp + 8)) + tr(f, fay - 8, fay + 2), mano = [-2.3 * Math.max(0, fuera - 0.12) * 1.14, -0.95 * fuera, 0.55 * Math.min(1, fuera * 3)], hay = f < fj + 7 || f > fm + 1;
  const tira = sv(tr(f, fay, fay + 14)), corre = tr(f, fno + 2, fm + 12), muerde = tr(f, fay + 8, fgi - 2);
  const giro = f < fsi ? 0.05 : f < fno ? sv(tr(f, fsi, fsi + 13)) : f < fay ? mix(1, 0.2, sv(tr(f, fno, fno + 5))) + 0.07 * Math.sin(f * 1.6) * tr(f, fno + 4, fno + 8) : mix(0.2, 0.86, sv(muerde)) + 0.14 * tr(f, fgi - 3, fgi);
  const c = cam(cam(cam(MEDIO, CERCA, 0.1), ABAJO, sv(tr(f, fp, fj - 4)) * (1 - sv(tr(f, fb - 6, ff - 2)))), cam(MEDIO, CERCA, 0.34), sv(tr(f, fb - 6, ff)) * (1 - 0.55 * sv(tr(f, fm - 8, fay)))), ap = (f > fsi ? 4 * bote(f, fsi, 0.5, 0.14) : 0) + 1.6 * bote(f, fgi, 0.8, 0.2), pt = px(mundo(ap)(0.6, 0.23, 0.1), c);
  const cuelgaL = px([1.2, -1.15, 0], c);
  return <AbsoluteFill><Partido k={k} arriba={<><CAIENDO m={m} f={f < fsi && f > ff - 10 ? ff + (f - ff) * 0.2 : f} q={q} g={q > 0.5 ? "alivio" : "miedo"} v={f < fn + 8 ? 0 : f < fsi || f >= fno ? 1 : 1 - q} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><Rebobina f={f} n={fn + 2} y={780} /></svg></>}>
    <Aparato a={{ cam: c, giro, ap, freno: hay ? Math.min(1, fr) : undefined, mano, yF: -1 - 0.07 * tira, bal: 0.1 * Math.sin((f - fj) / 6) * tr(f, fj, fj + 8) * (1 - vu) * Math.exp(-Math.max(0, f - fj) / 60), fase: 0.25 * tr(f, fsi, fsi + 13) + 5.4 * corre + 0.35 * muerde, tiembla: corre > 0 && corre < 1 ? 0.03 * Math.sin(f * 2.2) : 0 }} dy={300 * k} f={f} s={14 * golpeA(f, fsi + 12, 7) * (f < fno ? 1 : 0) + 18 * golpeA(f, fgi, 10) + (corre > 0 && corre < 1 ? 3 : 0)}>
      <Aro x={cuelgaL.x} y={cuelgaL.y + 40} rx={135} ry={235} rot={3} k={sv(tr(f, fj, fj + 12))} o={1 - tr(f, fb - 8, fb)} />
      <Rayos x={pt.x} y={pt.y} g={f < fno ? f - fsi - 12 : f - fgi} c={AM} r={90} />
      <Trazo p={sube(c, 0.05 * Math.sin(f * 0.8), 0.98, -0.98)} k={sv(tr(f, fno + 5, fno + 14))} o={1 - tr(f, fm - 1, fm + 5)} c={RO} />
      <Trazo p={[0, 1, 2].map((i) => px([0.98, 0.0 - i * 0.24, 0.05], c))} k={sv(tr(f, fay + 1, fay + 12))} c={AM} /></Aparato></Partido>
    <Cartel t="¿FRENA?" k={pop(f, ff, 8) * (f < fsi + 6 ? 1 : 0)} c={AM} /><Cartel t="SÍ" k={f < fno ? pop(f, fsi + 13, 7) : 0} c={VE} icono="si" /><Cartel t="NO" k={pop(f, (pal("no") ?? 208) - 5, 7) * (1 - tr(f, fm + 1, fm + 7))} c={RO} icono="no" /></AbsoluteFill>;
};
