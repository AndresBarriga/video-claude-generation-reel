// E137 · escenas 1–4: el gancho, las dos manos, el fallo y el segundo.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { alta, AM, Capa, CM, cam3, cl, Crono, Flecha, gen, L, Metros, pasa, Placa, Rayas, Rebobina, RO, sv, T, Titular, tr, VE, type P } from "./comun";
import { Fondo, Manos } from "./Manos";
import { Sala } from "./sala";
import { proy } from "./motor3d";
export const Gancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = (pal("Casi") ?? 33) + 2, fC = pal("cuerda") ?? 80, fE = (pal("escapa") ?? 98) + 3, fL = pal("Le") ?? 117;
  if (f < fA) { const h = 5.3 - .16 * (f / 30); return <><Sala cam={alta(h + .02, -.35 * (f / fA))} q={[{ x: 0, h }]} metros={h - .3} f={f} /><Capa><Rayas f={f} k={.9} x={735} y0={430} y1={760} an={46} /><Placa x={200} y={1010} t="5 m" /></Capa><Titular l={["CINCO", "METROS"]} k={1} /></>; }
  if (f < fE) { const k = tr(f, fC - 2, fC + 6), m = L(.95, 2, sv(k)), fr = L(1, .28, sv(tr(f, fC, fC + 7))), c = cam3(CM, { pos: [4.4, 1.2, 10.9], mira: [.58, -.3, 0] }, sv(tr(f, fC - 3, fC + 8))), g = f - fA, p = proy([1.15, -1.5, 0], c); return <><Fondo x={-g * .5} s={1 + .05 * k} /><Manos o={{ cam: c, morro: m, freno: fr, fase: pasa(g, [[0, 1.6], [fC - fA - 2, 1.6], [fC - fA + 6, 26]]) }} /><Capa><Rayas f={f} k={k} x={p.x} y0={500} y1={1750} /></Capa><Titular l={f < fC - 3 ? ["CASI", "ABAJO"] : ["LA CUERDA", "SE ESCAPA"]} col={f < fC - 3 ? AM : RO} k={f < fC - 3 ? tr(f, fA, fA + 6) : tr(f, fC - 3, fC + 4)} /></>; }
  if (f < fL) { const t = (f - fE) / 30, h = 4.98 - 1.5 * t - 2.6 * t * t; return <><Sala cam={alta(h + .1 * t, .1)} q={[{ x: 0, h, cae: cl(t * 5), g: "miedo" }]} metros={h - .3} f={f} /><Capa><Rayas f={f} k={1} x={560} y0={450} y1={1500} an={330} /><Placa x={200} y={1010} t={`${Math.round(h - .3)} m`} col={RO} tinta="#fff" /></Capa><Titular l={["LA CUERDA", "SE ESCAPA"]} col={RO} /></>; }
  const t = (f - fL) / (d - fL), h = L(4.25, 3.0, t * (.5 + .5 * t)), sh = (1 - t) * 5;
  return <AbsoluteFill style={{ transform: `translate(${Math.sin(f * 2.1) * sh}px, ${Math.cos(f * 2.7) * sh}px)` }}><Sala cam={gen(3.5, .05 + .06 * t)} q={[{ x: 0, h, cae: 1, g: "miedo", ga: "miedo" }]} metros={h - .3} f={f}>{(c) => <Metros c={c} m={h - .3} />}</Sala><Titular l={["¿LE DA", "TIEMPO?"]} k={tr(f, fL, fL + 6)} /></AbsoluteFill>;
};
/** «Mira sus dos manos»: rebobina, y cada mano se enciende cuando se nombra. */
export const DosManos: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fA = pal("arriba") ?? 50, fO = pal("abre") ?? 65, fB = pal("abajo") ?? 110, fF = pal("frena") ?? 122;
  const c = cam3({ pos: [5, 1, 14.5], mira: [.1, -.75, 0] }, CM, sv(tr(f, 6, 30))), m = L(0, 1, sv(tr(f, fO, fO + 14))) - .85 * sv(tr(f, fF - 2, fF + 8)), y = -2.3 + .28 * sv(tr(f, fO, fO + 14)) - .3 * sv(tr(f, fF - 3, fF + 6));
  const uno = tr(f, fA - 5, fA + 4) * (1 - tr(f, fB - 9, fB - 4)), dos = tr(f, fB - 4, fB + 5), pu = proy([1.75, .15, 0], c);
  return <><Fondo x={-f * .35} apaga={.38 * Math.max(uno, dos)} /><Manos o={{ cam: c, morro: m, freno: 1, yF: y, fase: f < 14 ? 6 - pasa(f, [[0, 14], [13, 0]]) : 6 + pasa(f, [[0, 0], [fO, 0], [fO + 12, 3.2], [fF - 4, 3.2], [fF + 5, 0]]), foco: dos > 0 ? "freno" : "guia", fk: dos > 0 ? dos : uno }} />
    <Capa>{f < fB - 6 && <><Flecha x={pu.x} y={pu.y + 40} a={-90} largo={190} k={sv(tr(f, fO, fO + 9))} /><Placa x={pu.x - 20} y={pu.y - 260} t="ABRE" k={tr(f, fO, fO + 8)} /></>}{f > fF - 3 && <><Flecha x={730} y={1440} a={90} largo={180} k={sv(tr(f, fF - 2, fF + 7))} c={VE} /><Placa x={480} y={1540} t="FRENA" col={VE} tinta="#fff" k={tr(f, fF, fF + 8)} /></>}</Capa><Rebobina f={f} /></>;
};
/** «Ha abierto de más. Y la de abajo iba floja»: la causa, a cámara lenta. */
export const Fallo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fO = pal("abierto") ?? 6, fM = pal("más") ?? 27, fB = pal("abajo") ?? 55, fF = pal("floja") ?? 75;
  const c = cam3(cam3(CM, { pos: [4.2, 1.1, 10.6], mira: [.66, -.4, 0] }, sv(tr(f, 0, 24))), { pos: [3.7, -1.3, 6.3], mira: [.86, -2.0, 0] }, sv(tr(f, fB - 6, fB + 14)) * (1 + .05 * tr(f, fB + 14, d)));
  const k = sv(tr(f, fO, fM + 2)), m = L(1, 2, k), fr = L(1, .22, sv(tr(f, fB, fF + 4))), dos = tr(f, fB - 4, fB + 5);
  return <><Fondo x={-f * .3} y={-160 * sv(tr(f, fB - 6, fB + 14))} s={1 + .3 * sv(tr(f, fB - 6, fB + 14))} apaga={.38 * dos} /><Manos o={{ cam: c, morro: m, freno: fr, fase: pasa(f, [[0, 1.6], [fO, 1.6], [fM, 5], [fF, 11]]), foco: "freno", fk: dos }} />
    <Capa>{f < fB - 2 && <><Flecha x={proy([1.75, -.2, 0], c).x} y={proy([1.75, -.2, 0], c).y} a={-90} largo={300} k={k} c={RO} /></>}{[[400, 600], [1330, 1900]].map(([y0, y1]) => <Rayas key={y0} f={f} k={tr(f, fB, fF)} x={proy([1.1, y0 < 900 ? -1.1 : -2.9, 0], c).x} y0={y0} y1={y1} an={80} />)}{f > fF - 4 && <Placa x={420} y={1500} t="FLOJA" col={RO} tinta="#fff" k={tr(f, fF - 2, fF + 6)} />}</Capa></>;
};
/** «Cinco metros de caída son un segundo»: caída libre real (5 m en 30 fotogramas) y corte justo antes del suelo. */
export const Segundo: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fM = pal("Cinco") ?? 30, fK = pal("caída") ?? 63, f0 = (pal("segundo") ?? 88) - 18, t = Math.max(0, (f - f0) / 30);
  if (t >= .98) { const g = f - f0 - 29; return <AbsoluteFill style={{ background: "#1B2740" }}><Capa><Crono x={540} y={960} r={L(240, 300, sv(g / 10))} s={1} /><Placa x={540} y={1420} t="1 SEGUNDO" col={RO} tinta="#fff" k={cl(.4 + g / 8)} tam={104} /></Capa></AbsoluteFill>; }
  const h = 5.3 - 4.905 * t * t, late = t > 0 ? 0 : Math.sin(f * .9) * .01;
  return <><Sala cam={gen(L(3.6, 2.9, sv(t)), .06 + .05 * tr(f, 0, f0) + .1 * t)} q={[{ x: 0, h: h + late, cae: 1, g: "miedo", ga: "miedo" }]} metros={h - .3} f={t > 0 ? f : f * .25}>{(c) => { const a = c.p([-.56, 4.95, .3]), b = c.p([-.56, .05, .3]), k = sv(tr(f, fM, fK + 4)); return <>{t === 0 && k > 0 && <Flecha x={a.x + 8} y={a.y + 30} a={90} largo={b.y - a.y - 30} k={k} c={RO} w={44} />}<Metros c={c} m={h - .3} /></>; }}</Sala><Capa><Rayas f={f} k={cl(t * 5)} x={600} y0={500} y1={1500} an={190} /><Crono x={800} y={760} r={128} s={t} k={tr(f, 4, 14)} /></Capa></>;
};
