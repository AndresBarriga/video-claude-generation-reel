// E134 · escenas de altura: gancho, suma, balcón, arriba, pared, cierre.
import React from "react";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import { AM, ARR, BASE, CotaV, Ficha, L, LAT, LC, LV, pop, RO, s01, Sudor, T, tr, Via, type P } from "./comun";
import { Cap, camara, Figura, posar, type Cam, type Contactos, type Traje, type V } from "./mundo";
const ABAJO: V = [.52, .16, .74];
const tiembla = (f: number, a = 1): Contactos => ({ ...BASE, pI: [BASE.pI[0], BASE.pI[1] + Math.sin(f * 1.5) * .012 * a, BASE.pI[2]] });
/** t<0: la mano aún va hacia la presa. El último fotograma del vídeo acaba igual que empieza este. */
export const mira = (f: number): Contactos => ({ ...tiembla(f), mD: LV([.61, .62, -.3], BASE.mD, tr(f, 0, 9)), cara: LV(BASE.cara, ABAJO, tr(f, 13, 11)) });
const alturaGancho = (f: number, va: number) => 8 + 15 * s01((f - va) / 34) + Math.max(0, f - va - 34) * .05;
export const Gancho: React.FC<P> = ({ en }) => {
  const f = useCurrentFrame(), H = alturaGancho(f, en("el") - 3);
  return <Via cam={ARR(H, tr(f, 0, 70) * .12)} H={H} k={mira(f)} ojos={[.07 * tr(f, 13, 9), .12 * tr(f, 13, 9)]} />;
};
export const Suma: React.FC<P> = ({ en, e }) => {
  const f = useCurrentFrame(), g = f + Math.round((e.inicio ?? 0) * 30), H = alturaGancho(g, 33) , a = en("sesenta") - 2, n = Math.round(60 * tr(f, a, 16)), o = pop(f, a), sac = f > a && f < a + 8 ? Math.sin(f * 2.4) * 7 * (1 - (f - a) / 8) : 0;
  const c = camara(ARR(H, .12)), q = c.p([.62, .5, 1.25]);
  return <AbsoluteFill style={{ transform: `translate(${sac}px, ${-sac}px)` }}><Via cam={ARR(H, .12 + tr(f, 0, 70) * .1)} H={H} k={{ ...mira(99), pI: tiembla(f).pI }} ojos={[.07, .12]} />
    {o > 0 && <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><path d={`M${q.x - 46} ${q.y - 10} L470 1530`} stroke={T} strokeWidth={14} strokeLinecap="round" opacity={o} /><g transform={`translate(330 1470) scale(${o}) rotate(-4)`}><rect x={-265} y={-135} width={530} height={270} rx={52} fill={RO} stroke={T} strokeWidth={16} /><text y={66} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={190} fill="#fff">+{n}%</text></g></svg>}</AbsoluteFill>;
};
/* ---- balcón ---- */
const GENTE: Traje = { top: "#5B7FC7", topS: "#3F5C97", malla: "#6A4A3A", mallaS: "#4C3428", pelo: "#C9542F", peloL: "#E88A5C", piel: "#EBC3A0", pielS: "#C99A76", arnes: "#6A4A3A" };
const Edificio: React.FC<{ c: ReturnType<typeof camara>; H: number }> = ({ c, H }) => {
  const e = H / 8, top = H + 3.4, caja = (x0: number, x1: number, y0: number, y1: number, z: number, f: string, k?: string) => <path key={k} d={c.poli([[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]])} fill={f} />;
  return <g>
    <path d={c.poli([[-60, 0, -40], [60, 0, -40], [60, 0, 30], [-60, 0, 30]])} fill="#C9A98A" />{Array.from({ length: 12 }, (_, i) => <path key={i} d={c.poli([[-20, .005, i * 1.1], [20, .005, i * 1.1], [20, .005, i * 1.1 + .05], [-20, .005, i * 1.1 + .05]])} fill="#A98769" />)}
    {[-9, -6.4, 7.5].map((x, i) => { const q = c.p([x, 0, -3]); return <g key={x} transform={`translate(${q.x} ${q.y}) scale(${q.k / 100})`}><rect x={-14} y={-170} width={28} height={175} fill="#6B4A38" /><circle cy={-240} r={115} fill={i % 2 ? "#5F8F6B" : "#6FA277"} /><circle cx={42} cy={-205} r={70} fill="#4D7A5A" /></g>; })}
    <path d={c.poli([[2.6, 0, 0], [2.6, top, 0], [2.6, top, -4], [2.6, 0, -4]])} fill="#B9705A" />{caja(-2.6, 2.6, 0, top, 0, "#E2997A")}{caja(-2.6, 2.6, 0, 1.1 * e, .003, "#C97F63")}{caja(-2.75, 2.75, top - .22, top, .12, "#F2D8BE")}
    {Array.from({ length: 5 }, (_, r) => [-1.65, 0, 1.65].map((x) => { const y = (r * 2.45 + .95) * e; if (y > top - 1.4 || (x === 0 && Math.abs(y - H) < 2)) return null; return <g key={r + "" + x}>{caja(x - .5, x + .5, y - .08, y + 1.25, .006, "#F2D8BE")}{caja(x - .4, x + .4, y, y + 1.15, .009, "#4C6480")}{caja(x - .4, x - .05, y + .1, y + 1.05, .011, "#7E9BB5")}</g>; }))}
    {caja(-.62, .62, H, H + 2.2, .006, "#F2D8BE")}{caja(-.5, .5, H, H + 2.1, .01, "#3A4C63")}
    <path d={c.poli([[-1.1, H - .28, .02], [1.1, H - .28, .02], [1.1, H - .28, 1.05], [-1.1, H - .28, 1.05]])} fill="#7E4B3B" /><path d={c.poli([[1.1, H - .28, 0], [1.1, H, 0], [1.1, H, 1.05], [1.1, H - .28, 1.05]])} fill="#C08A6E" /><path d={c.poli([[-1.1, H, 0], [1.1, H, 0], [1.1, H, 1.05], [-1.1, H, 1.05]])} fill="#D9B79A" /></g>;
};
const Baranda: React.FC<{ c: ReturnType<typeof camara>; H: number }> = ({ c, H }) => { const R = "#33415A", b = (a: V, z: V, r = .022) => <Cap c={c} a={a} b={z} ra={r} rb={r} col={R} />; return <g><path d={c.poli([[-1.1, H - .28, 1.05], [1.1, H - .28, 1.05], [1.1, H, 1.05], [-1.1, H, 1.05]])} fill="#E8C6A8" />{Array.from({ length: 12 }, (_, i) => <g key={i}>{b([-1.05 + i * .19, H, 1], [-1.05 + i * .19, H + .95, 1], .014)}</g>)}{Array.from({ length: 5 }, (_, i) => <g key={i}>{b([1.05, H, i * .2 + .1], [1.05, H + .95, i * .2 + .1], .014)}</g>)}{b([-1.08, H + .97, 1], [1.08, H + .97, 1], .032)}{b([1.05, H + .97, 0], [1.05, H + .97, 1], .032)}</g>; };
export const Balcon: React.FC<P> = ({ en, e }) => {
  const f = useCurrentFrame(), a = en("parecieron") - 2, H = 8 + 4.5 * L(tr(f, a, 32), pop(f, a + 20), .0), n = H.toFixed(1).replace(".", ",").replace(",0", "");
  const cer: Cam = { pos: [3.6, H + 1.6, 4.4], mira: [.1, H + .75, .7], f: 1350 }, lej: Cam = { pos: [7.4, H - 2.6, 12.4], mira: [-.25, H - 2.15, 0], f: 1600 }, cam = LC(cer, lej, tr(f, en("balcón") - 10, 26)), c = camara(cam), as = tr(f, 2, 14);
  const o: V = [0, H + .93 - .02 * as, .72], p = posar({ mD: [.24, .08, .29], mI: [-.24, .08, .29], pD: [.12, -.86, -.02], pI: [-.12, -.86, 0], cara: LV([.5, .1, .8], [.2, -.85, .6], as), codoD: [1, .3, -.3], codoI: [-1, .3, -.3], rodD: [.1, 0, 1], rodI: [-.1, 0, 1] });
  const inc = .3 * as, q = { ...p, hD: [.19, .46, inc - .02] as V, hI: [-.19, .46, inc - .02] as V, cab: [0, .68, inc * 1.75] as V, eD: [.42, .22, .16] as V, eI: [-.42, .22, .16] as V };
  const x = -3.1, oc = tr(f, en("ocho") - 5, 10), rojo = f > a + 18;
  return <AbsoluteFill style={{ background: "linear-gradient(#5E8FB8,#A9C7D3 45%,#F6DDBB 75%)" }}><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    {[[200, 620, 1], [820, 760, .8]].map(([u, v, k], i) => <g key={i} transform={`translate(${u + f * .35} ${v}) scale(${k})`} fill="#fff" opacity={.75}><ellipse rx={150} ry={34} /><circle cx={-40} cy={-24} r={46} /><circle cx={36} cy={-34} r={58} /></g>)}
    <Edificio c={c} H={H} /><Figura c={c} o={o} p={q} t={GENTE} g={as > .5 ? "miedo" : "normal"} /><Baranda c={c} H={H} />
    <CotaV a={c.p([x, 0, .3])} b={c.p([x, H, .3])} t={`${n} m`} o={oc} col={rojo ? RO : AM} yc={1060} k={1 + (rojo ? .14 * pop(f, a + 18) : 0)} /></svg>
    <Ficha t="Balcón de 8 m · Stefanucci y Proffitt, 2009" o={tr(f, en("ocho") + 8, 10)} y={1500} /></AbsoluteFill>;
};
export const Arriba: React.FC<P> = ({ en }) => {
  const f = useCurrentFrame(), H = 12.5, k0 = en("arriba") - 2, ce = tr(f, k0, 12), k: Contactos = { ...tiembla(f, 1.4), cara: LV([.7, -.6, .4], [.75, -.12, .75], ce) };
  const cam = LC({ pos: [5.2, H + .6, 7.2], mira: [-.1, H - .75, 0], f: 1500 }, { pos: [1.7, H + 1.05, 1.95], mira: [.03, H + .56, .3], f: 1330 }, ce); cam.pos = [cam.pos[0], cam.pos[1], cam.pos[2] - tr(f, k0 + 12, 60) * .12];
  const c = camara(cam), q = c.p([0, H + .73, .4]); const j = Math.sin(f * 1.9) * 3 * ce;
  return <AbsoluteFill style={{ transform: `translateX(${j}px)` }}><Via cam={cam} H={H} k={k} lado ojos={[.03 * Math.sin(f / 5), .07]} encima={() => ce > .6 && <Sudor x={q.x} y={q.y} r={.15 * q.k} f={f} />} /></AbsoluteFill>;
};
export const ParedBajo: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), cam: Cam = { pos: [1.9, .62, 5.1 - tr(f, 0, d) * .25], mira: [.12, 4.35, 0], f: 940 };
  return <Via cam={cam} H={8} k={{ ...BASE, cara: [.5, -.6, .5] }} lado detras vin={.4} encima={(c) => <CotaV a={c.p([-1.5, 0, .1])} b={c.p([-1.5, 8, .1])} t="8 m" o={tr(f, en("no") - 6, 14)} yc={1080} />} />;
};
export const Cierre: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), corte = en("bloqueado") - 3;
  if (f < corte) { const cam = LAT(8, 1.03 - tr(f, 0, corte) * .06), s = pop(f, 5); return <Via cam={cam} H={8} k={{ ...tiembla(f), cara: [.7, -.6, .4] }} lado detras encima={(c) => { const q = c.p([.62, 1.75, 1.25]), sx = 860, sy = q.y - 60; return <g transform={`translate(${sx} ${sy}) scale(${s})`}><path d="M-150 -90 H150 Q180 -90 180 -60 V60 Q180 90 150 90 H-90 L-190 130 L-140 60 Q-150 -90 -150 -90 Z" fill="#fff" stroke={T} strokeWidth={12} strokeLinejoin="round" /><path d="M-70 -6 L78 -56 L30 62 L4 14 Z M4 14 L78 -56" fill={AM} stroke={T} strokeWidth={10} strokeLinejoin="round" /></g>; }} />; }
  const u = f - corte, fin = d - corte; // vuelve al fotograma 0
  const k: Contactos = { ...tiembla(u), mD: LV(BASE.mD, [.61, .62, -.3], tr(u, fin - 9, 9)), cara: LV(ABAJO, BASE.cara, tr(u, 5, 12)) }; if (u >= fin - 1) k.pI = BASE.pI;
  return <Via cam={ARR(8, .1 * (1 - tr(u, 0, fin - 1)))} H={8} k={k} />;
};
void random;
