// E148 · 1) se cae y miramos la cuerda, 2) qué hay dentro y cómo se corta, 3) cuántas veces fue un filo.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { mix as mezclaA, POSE } from "../../piezas/kit";
import { Cam, golpe, mix, pop, sv, tr, T, AM, RO } from "../Toca/piezas";
import { Titular } from "../Friend/comun";
import { Aro } from "../Marcas/mundo";
import { fuenteTexto } from "../../tema";
import { Cabo } from "../Rompe/comun";
import { Mesa, Pelos, recta } from "./dibujo";
import { FB, nudoDe, type V } from "./pico";
import { Frente, TENSA_F, XC, YL } from "./Frente";
import { Lienzo } from "./Prueba3D";
import type { Est } from "./cuerda3d";
export const ALTO: V = [452, 470], G = 1.36;
export const LARGO = Math.hypot(FB[0] - nudoDe(ALTO)[0], FB[1] - nudoDe(ALTO)[1]) + 26;
export const TENSA = Math.sqrt((FB[1] + LARGO + 26 - ALTO[1]) / G);
/** Caída con física: k = fotogramas reales desde que se suelta. Tras tensar, estirón y péndulo. */
export const cae = (k: number, L = LARGO): { q: V; j: number; L: number } => { const c = Math.max(0, k), yT = FB[1] + L + 26, kT = Math.sqrt((yT - ALTO[1]) / G); if (c < kT) return { q: [ALTO[0] - 118 * sv(c / kT), ALTO[1] + G * c * c], j: -1, L }; const j = c - kT, e = 74 * Math.exp(-j / 10) * Math.sin(j / 4) + 30 * (1 - Math.exp(-j / 6)); return { q: [334 + 66 * (1 - Math.exp(-j / 26) * Math.cos(j / 13)), yT + e], j, L: L + e }; };
export const poseCae = (k: number, j: number) => (j < 0 ? mezclaA(POSE.agarre, POSE.cae, sv(k / 6)) : mezclaA(POSE.cae, POSE.colgado, sv(j / 12)));
/** Cámara y estado de la cuerda 3D: x = de lado sobre el filo, corte = cuánto ha entrado el filo. */
const est = (o: { x: number; corte: number; cristal: number; az?: number; d?: number; cx?: number; f: number; suelta?: number; mueve?: number }): Est => { const az = o.az ?? 0.9, d = o.d ?? 13, cx = o.cx ?? o.x * 0.45; return { cristal: o.cristal, x: o.x, corte: o.corte, suelta: o.suelta, tension: 1, tiembla: 0.014 * Math.sin(o.f * 2.4) * (o.mueve ?? 1), cam: [cx + d * Math.sin(az), 2.6, d * Math.cos(az)], mira: [cx, 0.15, 0.2], fov: 32 }; };
const Cielo3: React.FC<{ children: React.ReactNode; sx?: number }> = ({ children, sx = 0 }) => <AbsoluteFill style={{ background: "linear-gradient(#5E9CC4,#BFDDE8)" }}><div style={{ position: "absolute", inset: 0, transform: `translateX(${sx}px)` }}>{children}</div></AbsoluteFill>;
const X1 = -0.1, C1 = -0.8; // cómo queda al acabar el gancho
/** El vídeo arranca ya cayendo. */ export const K0 = 5;
export const Cae: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fp = pal("Pero") ?? 18, fm = pal("mira") ?? 48, fv = (pal("Va") ?? 66) - 2, fb = pal("barre") ?? 90, fc = (pal("Como") ?? 125) - 3, fa = pal("¿Aguanta?") ?? 150; void d;
  if (f < fv) { const k = f < fm ? Math.sqrt(mix(K0 * K0, TENSA_F * TENSA_F, f / fm)) : TENSA_F + (f - fm) * 0.16, z = sv(tr(f, fm - 14, fm + 10)); // tensa justo al decir «mira»
    return <AbsoluteFill><Cam x={mix(668, 430, z)} y={mix(760, 900, z)} z={mix(1.28, 1.75, z)} sy={golpe(f - fm, 16)}><Frente k={k} t={0.12 * tr(f, fm, fv)}><Aro x={XC[0] + 8} y={YL} r={62} k={sv(tr(f, fm + 3, fm + 14))} /></Frente></Cam>
      {f < fp - 2 ? <Titular l={["SE CAE"]} col={RO} /> : f < fm - 1 ? <Titular l={["NO LE MIRES", "A ÉL"]} col="#fff" k={pop(f, fp - 4, 6)} /> : <Titular l={["MIRA", "SU CUERDA"]} k={pop(f, fm - 3, 6)} />}</AbsoluteFill>; }
  if (f < fc) { const t = 0.12 + 0.88 * sv(tr(f, fb - 2, fb + 18)), g = f - fv; // se endereza de golpe y barre el filo
    return <AbsoluteFill><Cam x={mix(330, 350, tr(g, 0, fc - fv))} y={1000} z={mix(2.7, 3.1, tr(g, 0, fc - fv))} sx={golpe(f - fb, 12)}><Frente k={TENSA_F + 2 + g * 0.1} t={t} rastro={tr(f, fb, fb + 8)} tiembla={1.2 * Math.sin(f * 2.1)}><Flecha k={sv(tr(f, fb + 2, fb + 16))} /></Frente></Cam>
      <Titular l={f < fb - 3 ? ["VA TENSA"] : ["Y BARRE", "EL FILO"]} col={f < fb - 3 ? "#fff" : RO} k={f < fb - 3 ? 1 : pop(f, fb - 3, 6)} /></AbsoluteFill>; }
  const t = sv(tr(f, fc, fa - 2)), q = f >= fa - 2; // en 3D: el filo entra en la funda
  return <Cielo3 sx={golpe(f - fa, 10)}><Lienzo e={est({ f, x: mix(-1.6, X1, t), corte: mix(-1.12, C1, t), cristal: 0, az: mix(0.98, 0.92, t), d: 12.2, mueve: q ? 0.4 : 1 })} />{q ? <Titular l={["¿AGUANTA?"]} k={pop(f, fa - 3, 6)} /> : <Titular l={["COMO UN", "CUCHILLO"]} col={RO} k={pop(f, fc, 6)} />}</Cielo3>;
};
const Flecha: React.FC<{ k: number }> = ({ k }) => k <= 0 ? null : <g transform={`translate(${XC[0] + 6} ${YL + 78})`} fill="none" strokeLinecap="round" strokeLinejoin="round">{[[T, 22], [AM, 12]].map(([c, w]) => <path key={c} d={`M0 0 H${150 * k} m-20 -18 l20 18 l-20 18`} stroke={c as string} strokeWidth={w as number} />)}</g>;
export const Dentro: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fb = pal("blanco") ?? 36, fy = (pal("Y") ?? 90) - 2, fL = pal("lo") ?? 110, fa = (pal("Así") ?? 145) - 2, fn = (pal("no.") ?? 175) - 4;
  // (la rotura entra en «que no») al decir «blanco» la funda se vuelve de cristal; «y el filo…»: barre y corta; en «no» parte
  const cr = sv(tr(f, fb - 12, fb + 6)), co = f < fy ? C1 : mix(C1, 0.42, tr(f, fy + 3, fa) ** 0.85), sw = sv(tr(f, fy, fa)), x = mix(X1, 1.55, sw), ro = tr(f, fn, fn + 4), su = 2.3 * (1 - Math.exp(-Math.max(0, f - fn) / 5)) + 0.02 * Math.max(0, f - fn); void fL;
  return <Cielo3 sx={golpe(f - fn, 26) + (f > fy + 8 && f < fa ? golpe((f - fy - 8) % 14, 5) : 0)}><Lienzo e={est({ f, x, corte: mix(co, 1.4, ro), cristal: cr, suelta: f < fn ? 0 : su, az: mix(0.92, 1.04, sv(tr(f, 0, d))), d: mix(12.2, 11.2, sv(tr(f, fb - 12, fa))) + 3 * sv(tr(f, fn, fn + 14)), cx: mix(X1 * 0.45, 0.6, sw), mueve: f > fa ? 2.6 : f < fy ? 0.4 : 1 })} /><div style={{ position: "absolute", top: 0, width: 1080, height: 470, background: "linear-gradient(rgba(20,27,38,.72), rgba(20,27,38,.55) 70%, rgba(20,27,38,0))" }} /></Cielo3>;
};
/** 25 cuerdas colgando de un filo: 12 de 25 = 48 %. */
const ROTAS = [1, 3, 4, 7, 9, 11, 12, 15, 17, 20, 22, 23];
export const Dato: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fc = (pal("mitad") ?? 90) - 8, fF = pal("filo.") ?? 140; void d;
  return <AbsoluteFill><Cam x={540} y={1080} z={1 + 0.03 * tr(f, 0, d)}><Mesa>{Array.from({ length: 25 }, (_, i) => { const x = 60 + i * 40, q = ROTAS.indexOf(i), t = q < 0 ? -1 : f - (fc + q * 2.6), v = 4 * Math.sin(f / 13 + i * 0.7), y = 960 + (i * 37) % 90, cae2 = t > 0 ? 1.5 * t * t : 0, id = `d${i}`;
    return <g key={i}><clipPath id={id}><rect x={x - 40} y={400} width={80} height={(t > 0 ? y : 1430) - 400} /></clipPath><g clipPath={`url(#${id})`}><Cabo pts={recta([x, 560], [x + v, 1500], 24)} w={26} /></g>{t > 0 && <><Pelos v={[x + v * 0.4, y - 4]} a={90} w={20} l={22} n={7} /><g transform={`translate(0 ${cae2}) rotate(${t * (i % 2 ? 0.8 : -0.8)} ${x} ${y})`}><clipPath id={id + "b"}><rect x={x - 60} y={y + 6} width={120} height={1430 - y} /></clipPath><g clipPath={`url(#${id}b)`}><Cabo pts={recta([x, 560], [x + v, 1500], 24)} w={26} /></g></g></>}</g>; })}
    <path d="M-60 300 H1140 V640 L1090 660 L1030 632 L960 668 L880 636 L800 664 L700 634 L610 666 L520 636 L430 668 L330 634 L250 664 L160 636 L80 666 L-60 640 Z" fill="#A3917F" stroke="#4A3F44" strokeWidth={10} strokeLinejoin="round" /><path d="M-60 560 L140 590 L330 556 L560 596 L790 560 L1140 592 V640 L1090 660 L1030 632 L960 668 L880 636 L800 664 L700 634 L610 666 L520 636 L430 668 L330 634 L250 664 L160 636 L80 666 L-60 640 Z" fill="#6B5D57" />{/* tapa el tope de las cuerdas */}</Mesa></Cam>
    {f > fc && <div style={{ position: "absolute", inset: 0, transform: "translateY(112px)" }}><Titular l={["CASI LA MITAD", "UN FILO"].slice(0, f > fF - 4 ? 2 : 1)} col={f > fF - 4 ? RO : AM} k={pop(f, fc, 7)} tam={108} /></div>}
    <div style={{ position: "absolute", top: 1450, width: 1080, textAlign: "center", fontFamily: fuenteTexto, fontWeight: 700, fontSize: 40, lineHeight: 1.25, color: "#fff", opacity: tr(f, fc - 4, fc + 8), textShadow: `0 0 12px ${T}` }}>128 roturas conocidas, 1969–2018<br />En el 28 % no se sabe la causa · UIAA/NKF</div></AbsoluteFill>;
};
