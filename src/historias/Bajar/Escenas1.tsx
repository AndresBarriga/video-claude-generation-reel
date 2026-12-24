// E137 · escenas 1–4: el gancho, las dos manos, el fallo y el segundo.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { AM, Capa, CM, cam3, cl, Crono, Flecha, L, pasa, Placa, Rayas, Rebobina, RO, sv, T, Titular, tr, VE, type P } from "./comun";
import { Fondo, Manos } from "./Manos";
import { BAJA, Asegura, Bajando, CAE, M, Persona, XW } from "./gente";
import { a2, ANILLA, Lado, mezC2, Num, Regla, type C2 } from "./roco2d";
import { proy } from "./motor3d";
/** Dónde cuelga ella a `h` metros (cadera) y las cámaras de lado. */
export const HX = XW - 137, AX = 330, pos = (h: number) => ({ x: HX, y: M(h) }), LEJOS: C2 = { x: 482, y: -728, z: 1.27 };
/** Ella cayendo, con dos estelas que dicen que va deprisa. */
export const Cayendo: React.FC<{ h: number; f: number; v?: number }> = ({ h, f, v = 1 }) => <>{[2, 1].map((i) => <g key={i} opacity={.13 * v * (3 - i)}><Persona h={{ x: HX - 14, y: M(h) - 34 * i * v }} a={CAE(f * .55 - i)} cara="miedo" pelo={105} /></g>)}<Bajando h={{ x: HX - 14, y: M(h) }} a={CAE(f * .55)} cara="miedo" pelo={100 + 14 * Math.sin(f * .8)} arriba={ANILLA} f={f} onda={16} /></>;
export const Gancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = (pal("Casi") ?? 33) + 2, fC = pal("cuerda") ?? 80, fE = (pal("escapa") ?? 98) + 3, fL = pal("Le") ?? 117, R = (c: C2, p: { x: number; y: number }) => a2(c, p);
  if (f < fA) { const h = 5.3 - .3 * (f / 30), c = mezC2(LEJOS, { x: 500, y: -716, z: 1.36 }, sv(f / fA)), q = R(c, { x: 90, y: M(h - .3) }); return <><Lado c={c} encima={<><Rayas f={f} k={.85} x={R(c, { x: AX + 180, y: 0 }).x} y0={R(c, { x: 0, y: -420 }).y - 260} y1={R(c, { x: 0, y: -200 }).y} an={34} /><Num x={Math.max(150, q.x)} y={q.y} t="5 m" /></>}><Regla m={h - .3} x={150} /><Asegura x={AX} arriba={ANILLA} f={f} corre={.35} /><Bajando h={pos(h)} a={BAJA(f * .32)} arriba={ANILLA} pies="pared" pelo={4 * Math.sin(f * .2)} manoA={1} /></Lado><Titular l={["CINCO", "METROS"]} k={1} /></>; }
  if (f < fE) { const k = tr(f, fC - 2, fC + 6), m = L(.95, 2, sv(k)), fr = L(1, .28, sv(tr(f, fC, fC + 7))), c = cam3(CM, { pos: [4.4, 1.2, 10.9], mira: [.58, -.3, 0] }, sv(tr(f, fC - 3, fC + 8))), g = f - fA, p = proy([1.15, -1.5, 0], c); return <><Fondo x={-g * .5} s={1 + .05 * k} /><Manos o={{ cam: c, morro: m, freno: fr, fase: pasa(g, [[0, 1.6], [fC - fA - 2, 1.6], [fC - fA + 6, 26]]) }} /><Capa><Rayas f={f} k={k} x={p.x} y0={500} y1={1750} /></Capa><Titular l={f < fC - 3 ? ["CASI", "ABAJO"] : ["LA CUERDA", "SE ESCAPA"]} col={f < fC - 3 ? AM : RO} k={f < fC - 3 ? tr(f, fA, fA + 6) : tr(f, fC - 3, fC + 4)} /></>; }
  if (f < fL) { const t = (f - fE) / 30, h = 4.98 - 1.5 * t - 2.6 * t * t; return <><Lado c={{ x: HX - 30, y: M(h + .12 - .2 * t) - 60, z: 2.35 + .25 * t }} sh={7} encima={<><Rayas f={f} k={1} x={470} y0={450} y1={1750} an={330} /><Num x={215} y={1330} t={`${Math.round(h - .3)} m`} col={RO} ink="#fff" /></>}><Cayendo h={h} f={f} v={1.2} /></Lado><Titular l={["LA CUERDA", "SE ESCAPA"]} col={RO} /></>; }
  const t = (f - fL) / (d - fL), h = L(4.25, 3.0, t * (.5 + .5 * t)), c = mezC2(LEJOS, { x: 455, y: -560, z: 1.34 }, t), q = R(c, { x: 90, y: M(h - .3) });
  return <><Lado c={c} sh={(1 - t) * 9} encima={<Num x={Math.max(150, q.x)} y={q.y} t={`${Math.round(h - .3)} m`} col={RO} ink="#fff" />}><Regla m={h - .3} x={150} /><Asegura x={AX} arriba={ANILLA} f={f} corre={1} cara="miedo" mira={1.05} /><Cayendo h={h} f={f} v={.8} /></Lado><Titular l={["¿LE DA", "TIEMPO?"]} k={tr(f, fL, fL + 6)} /></>;
};
/** «Mira sus dos manos»: rebobina, y cada mano se enciende cuando se nombra. */
export const DosManos: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fA = pal("arriba") ?? 50, fO = pal("abre") ?? 65, fB = pal("abajo") ?? 110, fF = pal("frena") ?? 122;
  const c = cam3({ pos: [5, 1, 14.5], mira: [.1, -.75, 0] }, CM, sv(tr(f, 6, 30))), m = L(0, 1, sv(tr(f, fO, fO + 14))) - .85 * sv(tr(f, fF - 2, fF + 8)), y = -2.3 + .28 * sv(tr(f, fO, fO + 14)) - .3 * sv(tr(f, fF - 3, fF + 6));
  const uno = tr(f, fA - 5, fA + 4) * (1 - tr(f, fB - 9, fB - 4)), dos = tr(f, fB - 4, fB + 5), pu = proy([1.75, .15, 0], c);
  return <><Fondo x={-f * .35} apaga={.38 * Math.max(uno, dos)} /><Manos o={{ cam: c, morro: m, freno: 1, yF: y, fase: f < 14 ? 6 - pasa(f, [[0, 14], [13, 0]]) : 6 + pasa(f, [[0, 0], [fO, 0], [fO + 12, 3.2], [fF - 4, 3.2], [fF + 5, 0]]), foco: dos > 0 ? "freno" : "guia", fk: dos > 0 ? dos : uno }} />
    <Capa>{f < fB - 6 && <><Flecha x={pu.x} y={pu.y + 80} a={-90} largo={180} k={sv(tr(f, fO, fO + 9))} /><Placa x={pu.x - 20} y={pu.y - 205} t="ABRE" k={tr(f, fO, fO + 8)} /></>}{f > fF - 3 && <><Flecha x={730} y={1440} a={90} largo={180} k={sv(tr(f, fF - 2, fF + 7))} c={VE} /><Placa x={480} y={1540} t="FRENA" col={VE} tinta="#fff" k={tr(f, fF, fF + 8)} /></>}</Capa><Rebobina f={f} /></>;
};
/** «Ha abierto de más. Y la de abajo iba floja»: la causa, a cámara lenta. */
export const Fallo: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fO = pal("abierto") ?? 6, fM = pal("más") ?? 27, fB = pal("abajo") ?? 55, fF = pal("floja") ?? 75;
  const c = cam3(cam3(CM, { pos: [4.2, 1.1, 10.6], mira: [.66, -.4, 0] }, sv(tr(f, 0, 24))), { pos: [3.7, -1.3, 6.3], mira: [.86, -2.0, 0] }, sv(tr(f, fB - 6, fB + 14)) * (1 + .05 * tr(f, fB + 14, d)));
  const k = sv(tr(f, fO, fM + 2)), m = L(1, 2, k), fr = L(1, .22, sv(tr(f, fB, fF + 4))), dos = tr(f, fB - 4, fB + 5);
  return <><Fondo x={-f * .3} y={-160 * sv(tr(f, fB - 6, fB + 14))} s={1 + .3 * sv(tr(f, fB - 6, fB + 14))} apaga={.38 * dos} /><Manos o={{ cam: c, morro: m, freno: fr, fase: pasa(f, [[0, 1.6], [fO, 1.6], [fM, 5], [fF, 11]]), foco: "freno", fk: dos }} />
    <Capa>{f < fB - 2 && <><Flecha x={proy([1.75, -.2, 0], c).x} y={proy([1.75, -.2, 0], c).y} a={-90} largo={300} k={k} c={RO} /></>}{[[400, 600], [1330, 1900]].map(([y0, y1]) => <Rayas key={y0} f={f} k={tr(f, fB, fF)} x={proy([1.1, y0 < 900 ? -1.1 : -2.9, 0], c).x} y0={y0} y1={y1} an={118} />)}{f > fF - 4 && <Placa x={380} y={1500} t="FLOJA" col={RO} tinta="#fff" k={tr(f, fF - 2, fF + 6)} />}</Capa></>;
};
/** «Cinco metros de caída son un segundo»: caída libre real (5 m en 30 fotogramas) y corte justo antes del suelo. */
export const Segundo: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fM = pal("Cinco") ?? 30, fK = pal("caída") ?? 63, f0 = (pal("segundo") ?? 88) - 18, t = Math.max(0, (f - f0) / 30);
  if (t >= .98) { const g = f - f0 - 29; return <AbsoluteFill style={{ background: "#1B2740" }}><Capa><Crono x={540} y={960} r={L(240, 300, sv(g / 10))} s={1} /><Placa x={540} y={1420} t="1 SEGUNDO" col={RO} tinta="#fff" k={cl(.4 + g / 8)} tam={104} /></Capa></AbsoluteFill>; }
  const h = 5.3 - 4.49 * t * t, k = sv(tr(f, fM, fK + 4)), c = mezC2({ x: 430, y: -590, z: 1.12 }, { x: 440, y: -540, z: 1.24 }, cl(.6 * f / f0 + .4 * t)), q = a2(c, { x: 90, y: M(h - .3) }), a = a2(c, { x: 480, y: M(5) }), b = a2(c, { x: 480, y: M(.08) });
  return <Lado c={c} sh={t > 0 ? 5 : 0} encima={<>{t === 0 && k > 0 && <Flecha x={a.x} y={a.y} a={90} largo={b.y - a.y} k={k} c={RO} w={46} />}<Rayas f={f} k={cl(t * 5)} x={a2(c, { x: HX, y: 0 }).x} y0={500} y1={1600} an={150} /><Num x={Math.max(150, q.x)} y={q.y} t={`${Math.max(0, Math.round(h - .3))} m`} col={t > 0 ? RO : AM} ink={t > 0 ? "#fff" : T} /><Crono x={425} y={565} r={112} s={t} k={tr(f, 4, 14)} /></>}><Regla m={h - .3} x={150} /><Asegura x={AX} arriba={ANILLA} f={t > 0 ? f : f * .3} corre={t > 0 ? 1 : .3} cara="miedo" /><Cayendo h={h} f={t > 0 ? f : f * .22} v={t > 0 ? 1.3 * t + .3 : 0} /></Lado>;
};
