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
import { Mesa, Pelada, Pelos, recta } from "./dibujo";
import { FA, FB, LABIO, LabioVivo, nudoDe, Vista, type V } from "./pico";
export const ALTO: V = [452, 470], G = 1.36;
export const LARGO = Math.hypot(FB[0] - nudoDe(ALTO)[0], FB[1] - nudoDe(ALTO)[1]) + 26;
export const TENSA = Math.sqrt((FB[1] + LARGO + 26 - ALTO[1]) / G);
/** Caída con física: k = fotogramas reales desde que se suelta. Tras tensar, estirón y péndulo. */
export const cae = (k: number, L = LARGO): { q: V; j: number; L: number } => { const c = Math.max(0, k), yT = FB[1] + L + 26, kT = Math.sqrt((yT - ALTO[1]) / G); if (c < kT) return { q: [ALTO[0] - 118 * sv(c / kT), ALTO[1] + G * c * c], j: -1, L }; const j = c - kT, e = 74 * Math.exp(-j / 10) * Math.sin(j / 4) + 30 * (1 - Math.exp(-j / 6)); return { q: [334 + 66 * (1 - Math.exp(-j / 26) * Math.cos(j / 13)), yT + e], j, L: L + e }; };
export const poseCae = (k: number, j: number) => (j < 0 ? mezclaA(POSE.agarre, POSE.cae, sv(k / 6)) : mezclaA(POSE.cae, POSE.colgado, sv(j / 12)));
export const Cae: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fp = pal("Pero") ?? 18, fm = pal("mira") ?? 48, fv = (pal("Va") ?? 66) - 2, fr = pal("resbala") ?? 90, fi = pal("pico.") ?? 115, fa = pal("¿Aguanta?") ?? 135;
  if (f < fv) { // cámara lenta: tensa justo al decir «mira»
    const k = f < fm ? mix(3.2, TENSA, (f / fm) ** 1.15) : TENSA + (f - fm) * 0.42, c = cae(k), z = sv(tr(f, fp + 6, fm + 10));
    return <AbsoluteFill><Cam x={mix(500, 500, z)} y={mix(760, 1010, z)} z={mix(1.32, 1.95, z)} sy={golpe(f - fm, 16)}><Vista q={c.q} fa={FA(false)} ang={poseCae(k + 4, c.j)} L={c.L} rot={-5 * tr(f, 0, 20) * (1 - tr(f, fm, fm + 10))} cara="miedo"><Aro x={LABIO[0]} y={LABIO[1]} r={62} k={sv(tr(f, fm + 3, fm + 14))} /></Vista></Cam>
      {f < fp - 2 ? <Titular l={["SE CAE"]} col={RO} /> : f < fm - 1 ? <Titular l={["NO LE MIRES", "A ÉL"]} col="#fff" k={pop(f, fp - 4, 6)} /> : <Titular l={["MIRA", "SU CUERDA"]} k={pop(f, fm - 3, 6)} />}</AbsoluteFill>; }
  const g = f - fv, corre = 150 * sv(tr(f, fv, fr)) + 230 * sv(tr(f, fr, fa - 4)), ab = sv(tr(f, fi - 4, fi + 12)), co = tr(f, fa - 3, fa + 5);
  return <AbsoluteFill><Cam x={mix(640, 610, tr(g, 0, d - fv))} y={1000} z={mix(1.25, 1.62, sv(tr(g, 0, d - fv)))} sx={golpe(f - fa, 12)}><LabioVivo abre={ab > 0.02 ? 0.35 + 0.65 * ab : 0} corta={co} corre={corre} tiembla={f < fa - 3 ? 1.6 * Math.sin(f * 1.9) : 0} /></Cam>
    {f < fa - 3 ? <Titular l={["VA TENSA", "Y RESBALA"].slice(0, f < fr - 2 ? 1 : 2)} col={f < fr - 2 ? "#fff" : RO} /> : <Titular l={["¿AGUANTA?"]} k={pop(f, fa - 3, 6)} />}</AbsoluteFill>;
};
export const Dentro: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fb = pal("blanco") ?? 36, fL = pal("Lo") ?? 0, fy = (pal("Y") ?? 90) - 2, fh = pal("hilo") ?? 120, fa = (pal("Así") ?? 145) - 2, fq = pal("puede") ?? 165; void fL;
  if (f < fy) { const z = sv(tr(f, fb - 12, fb + 8)); return <AbsoluteFill><Cam x={540} y={mix(1080, 960, z)} z={mix(0.98, 1.72, z) + 0.05 * tr(f, fb, fy)}><Mesa><Pelada x={540} y={1290} k={0.04 + 0.96 * sv(tr(f, 2, 20))} /></Mesa></Cam></AbsoluteFill>; }
  // hilo a hilo: salta uno por golpe de voz; en «puede que no» solo queda uno
  const paso = [fy + 10, fh - 1, fh + 8, fa + 2], n = paso.reduce((a, p) => a + tr(f, p, p + 4), 0), ult = Math.max(...paso.map((p) => golpe(f - p, 13)).map(Math.abs));
  return <AbsoluteFill><Cam x={612} y={1000} z={mix(1.45, 1.9, sv(tr(f, fy, fq)))} sx={ult}><LabioVivo abre={1} corta={n} corre={90 * sv(tr(f, fy, fa))} tiembla={n >= 3.9 ? 2.4 * Math.sin(f * 2.3) : 1.2 * Math.sin(f * 1.7)} /></Cam>{void d}</AbsoluteFill>;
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
