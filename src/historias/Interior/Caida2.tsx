// E148 · 4) rebobina hasta la cinta corta, 5) cinta larga y misma caída, 6) la pega y 7) cierre.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import { mix as mezclaA, POSE, type P } from "../../piezas/kit";
import { Cam, golpe, mix, pop, sv, tr, T, AM, RO, VE } from "../Toca/piezas";
import { Titular } from "../Friend/comun";
import { Aro } from "../Marcas/mundo";
import { ALTO, cae, G, poseCae, TENSA } from "./Caida1";
import { K0 } from "./Caida1";
import { img } from "../Marcas/mundo";
import { Frente, TENSA_F } from "./Frente";
import { A, FA, LABIO, tramo, Vista, FB, type V } from "./pico";
const entre = (a: V, b: V, t: number): V => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
const Tic: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${s * k})`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M-24 2 L-6 22 L28 -24" stroke={T} strokeWidth={28} /><path d="M-24 2 L-6 22 L28 -24" stroke={VE} strokeWidth={15} /></g>;
const Cinta2: React.FC<{ f: number }> = ({ f }) => <AbsoluteFill><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><rect width={1080} height={1920} fill="#1C3A66" opacity={0.22} />{Array.from({ length: 7 }, (_, i) => <rect key={i} x={0} y={(i * 311 + f * 67) % 1920} width={1080} height={10 + (i % 3) * 14} fill="#fff" opacity={0.22} />)}<g transform="translate(540 1420)" fill="#fff" stroke={T} strokeWidth={14} strokeLinejoin="round"><path d="M10 -70 L-100 0 L10 70 Z M120 -70 L10 0 L120 70 Z" /></g></svg></AbsoluteFill>;
export const Rebobina: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fl = (pal("La") ?? 22) - 2, fc = pal("cinta:") ?? 45, fd = pal("dobla") ?? 80, fp = pal("filo.") ?? 100;
  const k = mix(TENSA + 40, 0, sv(tr(f, 2, fl))), c = cae(k), z = sv(tr(f, fl - 2, fc)), y = sv(tr(f, fd - 8, fd + 6));
  if (f < fl) return <AbsoluteFill><Cam x={mix(480, 668, sv(tr(f, 2, fl)))} y={mix(860, 720, sv(tr(f, 2, fl)))} z={1.28}><Frente k={mix(TENSA_F + 34, 0, sv(tr(f, 2, fl - 1)))} /></Cam><Cinta2 f={f} /></AbsoluteFill>; // de frente, hacia atrás; después, de perfil
  return <AbsoluteFill><Cam x={mix(mix(480, 560, z), 510, y)} y={mix(mix(860, 1130, z), 1050, y)} z={mix(1.15, 2.5, z) - 0.2 * y}><Vista q={c.q} fa={FA(false)} ang={k < 1 ? POSE.agarre : poseCae(k, c.j)} L={c.L} cara={k < 6 ? "normal" : "miedo"}><Aro x={572} y={1146} r={56} c={AM} k={sv(tr(f, fc - 6, fc + 5)) * (1 - tr(f, fd - 6, fd))} /><Aro x={LABIO[0]} y={LABIO[1]} r={50} c={RO} k={sv(tr(f, fd, fd + 10))} /></Vista></Cam>
    {void d}{void fp}</AbsoluteFill>;
};
export const Larga: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fm = pal("más") ?? 45, fF = pal("fuera.") ?? 85, fM = (pal("Misma") ?? 100) - 2, fn = pal("ni") ?? 130;
  if (f < fM) { const t = sv(tr(f, fm - 6, fm + 12)), fa = entre(FA(false), FA(true), t), ok = pop(f, fF - 4, 8); return <AbsoluteFill><Cam x={510} y={1060} z={2.3 - 0.12 * tr(f, 0, fM)}><Vista q={ALTO} fa={fa} ang={POSE.agarre} L={cae(0).L} cara="normal" verde={t}><Aro x={LABIO[0]} y={LABIO[1]} r={50} c={ok > 0 ? VE : RO} k={1} /><Tic x={LABIO[0] + 66} y={LABIO[1] - 56} k={ok} s={0.8} /></Vista></Cam></AbsoluteFill>; }
  const g = f - fM, k = g, c = cae(k), z = sv(tr(f, fn - 6, fn + 6)), ok = pop(f, fn + 4, 8); // a velocidad real
  return <AbsoluteFill><Cam x={mix(470, 500, z)} y={mix(860, 1030, z)} z={mix(1.2, 1.95, z)} sy={golpe(k - TENSA, 15)}><Vista q={[c.q[0] - 84 * sv(tr(k, 4, TENSA + 6)), c.q[1]]} fa={FA(true)} ang={poseCae(k, c.j)} L={c.L} cara={c.j > 14 ? "normal" : "miedo"} verde={1}><Aro x={LABIO[0]} y={LABIO[1]} r={56} c={VE} k={sv(tr(f, fn - 2, fn + 8))} /><Tic x={LABIO[0] + 78} y={LABIO[1] - 62} k={ok} s={0.9} /></Vista></Cam>{void d}</AbsoluteFill>;
};
const REP = "M660 1896 L604 1912 L430 1918 L322 1932 L300 1966 L366 2006 L462 2030 L548 2096 L602 2230";
const Repisa: React.FC = () => <g><clipPath id="rp"><path d={`${REP.replace("M660 1896 L604", "M604")} Z`} /></clipPath><g clipPath="url(#rp)"><image href={img("roca.jpg")} x={200} y={1700} width={1000} height={1194} /><path d="M660 1960 L430 1966 L300 1970 V2300 H660 Z" fill="#2B2430" opacity={0.35} /></g><path d="M604 1912 L430 1918 L322 1932 L300 1966 L366 2006 L462 2030 L548 2096 L602 2230" fill="none" stroke="#4A3F44" strokeWidth={9} strokeLinejoin="round" /><path d="M596 1918 L430 1925 L328 1938" fill="none" stroke="#F4E9D6" strokeWidth={9} strokeLinecap="round" /></g>;
/* La pega: se cae sin haber chapado la de arriba. Cuelga de A; la cinta queda vertical. */
const INI: V = [404, 800], FL: V = [A[0] - 22, A[1] + 160], CORTO = 1622, LARGOY = 1694;
export const Pega: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fs = pal("caes") ?? 18, fx = (() => { const m = pal("poco"); return m ?? 90; })(), fr = pal("repisa") ?? 135, fM = (pal("Mira") ?? 112) - 2;
  const k = Math.max(0, f - fs), kT = Math.sqrt((LARGOY - INI[1]) / G), j = k - kT, e = j > 0 ? 26 * Math.exp(-j / 9) * Math.sin(j / 4) : 0, y = j < 0 ? INI[1] + G * k * k : LARGOY + e, t = sv(k / kT), x = mix(INI[0], 512, sv(tr(k, kT * 0.5, kT + 14)));
  const fa = entre([470, 1214], FL, sv(tr(k, kT - 6, kT))), z = sv(tr(f, fM - 4, fM + 14)), L = 420; void t;
  const Raya: React.FC<{ y: number; c: string; txt: string; k: number }> = ({ y: yy, c, txt, k: kk }) => kk <= 0 ? null : <g opacity={Math.min(1, kk * 2)}><path d={`M212 ${yy} H${212 + 250 * kk}`} stroke={T} strokeWidth={18} strokeLinecap="round" /><path d={`M212 ${yy} H${212 + 250 * kk}`} stroke={c} strokeWidth={9} strokeLinecap="round" strokeDasharray="22 16" /><text x={212} y={yy + (c === "#fff" ? -20 : 58)} fontFamily={fuenteTitulo} fontWeight={800} fontSize={46} fill={c} stroke={T} strokeWidth={12} paintOrder="stroke" strokeLinejoin="round">{txt}</text></g>;
  return <AbsoluteFill><Cam x={mix(480, 500, z)} y={mix(1290, 1610, z)} z={mix(0.98, 1.42, z)} sy={golpe(j, 14)}><Vista q={[x, y]} fa={fa} ang={k < 1 ? POSE.agarre : j < 0 ? mezclaA(POSE.agarre, POSE.cae, sv(k / 6)) : mezclaA(POSE.cae, POSE.colgado, sv(j / 12))} L={L + (j > 0 ? e : 0)} sinB verde={1} atras={<Repisa />} cara={f > fr ? "miedo" : k > 0 && j < 16 ? "miedo" : "normal"}>
    {sv(tr(f, fx, fx + 11)) > 0 && <g fill="none" strokeLinecap="round" strokeLinejoin="round">{[[T, 24], [AM, 13]].map(([c, w]) => <path key={c} d={`M392 ${CORTO + 8} V${mix(CORTO + 8, LARGOY - 10, sv(tr(f, fx, fx + 11)))} m-18 -18 l18 18 l18 -18`} stroke={c as string} strokeWidth={w as number} />)}</g>}<Raya y={CORTO} c="#fff" txt="cinta corta" k={sv(tr(f, fx - 6, fx + 5))} /><Raya y={LARGOY} c={AM} txt="cinta larga" k={sv(tr(f, fx, fx + 11))} /><Aro x={440} y={1936} r={110} c={RO} k={sv(tr(f, fr - 5, fr + 7))} /></Vista></Cam>{void d}</AbsoluteFill>;
};
export const Cierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fm = pal("mira") ?? 25, fc = pal("cuerda.") ?? 65, fq = (pal("Mándaselo") ?? 80) - 3;
  if (f < fq) { const k = sv(tr(f, fm, fc)), s = sv(tr(f, fc - 12, fc)), fa = entre([A[0] - 14, A[1] + 44], FA(true), s), via = tramo(entre(FA(false), FA(true), s), FB), D = "M" + [...via, [470, 420]].map((p) => p.join(" ")).join(" L");
    return <AbsoluteFill><Cam x={490} y={1120 - 60 * tr(f, 0, fq)} z={1.36}><Vista q={[486, 1384]} fa={fa} ang={POSE.agarreMira} sinB L={250} cara="normal" verde={s}><path d={D} fill="none" stroke={T} strokeWidth={22} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} opacity={0.5} /><path d={D} fill="none" stroke={s > 0.9 ? VE : AM} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} /></Vista></Cam></AbsoluteFill>; }
  return <AbsoluteFill><Cam x={668} y={760} z={mix(1.4, 1.28, sv(tr(f, fq, d)))}><Frente k={mix(4.4, K0, tr(f, fq, d))} /></Cam><Titular l={["MÁNDASELO A QUIEN", "ESCALA CONTIGO"]} k={pop(f, fq, 7)} tam={92} /></AbsoluteFill>;
};
