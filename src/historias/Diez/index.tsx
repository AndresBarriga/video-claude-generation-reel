// E153 «Tu asegurador empieza con un diez»: un fallo por segundo, el cero, y cómo se vuelve al diez.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Sonidos } from "../../Sonidos";
import type { P } from "../../piezas/kit";
import { Titular } from "../Friend/comun";
import { Dicho, golpe, mix, pop, sv, tr } from "../Toca/piezas";
import { Nota } from "./Roca";
import { AM, Aseg, BASE, CHARLA, mezcla, MOVIL, Plano, RO, SUELTA, T, VE, X, Y0, y } from "./mundo";
const vivo = (f: number) => 3 * Math.sin(f / 9);
/** Latigazo entre cortes: entra desplazado y frena. */
const lat = (g: number, s = 1) => (g < 0 || g > 6 ? 0 : s * 190 * (1 - g / 6) ** 3);
const salto = (g: number) => (g < 0 ? 1 : 1 + 0.42 * Math.exp(-g / 3) * Math.cos(g * 0.9));
const NotaF: React.FC<P> = ({ pal }) => { const f = useCurrentFrame(), fd = (pal("diez.") ?? 44) - 2, z = mix(1.5, 1.18, sv(tr(f, fd - 12, fd + 2))) + 0.03 * tr(f, 0, 30), p = { ...BASE, manoI: { ...BASE.manoI, y: BASE.manoI.y + vivo(f) * 2 } };
  return <><Plano z={z} cy={mix(1130, 1184, sv(tr(f, fd - 12, fd + 2)))} sx={golpe(f - fd, 10)}><Aseg a={{ p, n: 10, sn: f < fd ? 1 : salto(f - fd), corre: vivo(f) * 2 }} /></Plano>{f < fd ? <Titular l={["ESTE TIENE", "TU VIDA"]} col={RO} /> : <Titular l={["NOTA: 10"]} col={VE} tam={150} k={pop(f, fd - 2, 6)} />}</>; };
const Fallos: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), f1 = pal("dos.") ?? 20, f2 = (pal("El") ?? 36) - 2, g1 = f2 + Math.max(16, (pal("Cuerda") ?? 75) - 2 - f2 - 14), f3 = (pal("Cuerda") ?? 75) - 2, g2 = pal("cuatro.") ?? 110;
  if (f < f2) { const t = sv(tr(f, 2, 9)), p = mezcla(BASE, CHARLA, t), m = { ...p, manoI: { ...p.manoI, x: p.manoI.x + 26 * Math.sin(f / 2.4) * t }, dirI: 40 * t + 14 * Math.sin(f / 2.4) * t }; return <><Plano sx={golpe(f - f1, 14)}><Aseg a={{ p: m, guia: 1 - t, n: f < f1 ? 10 : 8, sn: salto(f - f1), menos: "−2", km: f < f1 ? 0 : pop(f, f1 - 2, 6) }} /></Plano><Titular l={["¿CHARLA?"]} tam={150} k={pop(f, -3, 6)} /></>; }
  if (f < f3) { const g = f - f2, t = sv(tr(g, 1, 7)), p = mezcla(BASE, MOVIL, t); return <><Plano z={1.34} cy={1060} sx={lat(g) + golpe(f - g1, 14)}><Aseg a={{ p, guia: 1 - t, movil: pop(g, 2, 7), brilla: g * 5, n: f < g1 ? 8 : 6, sn: salto(f - g1), menos: "−2", km: f < g1 ? 0 : pop(f, g1 - 2, 6) }} /></Plano><Titular l={["¿EL MÓVIL?"]} tam={138} k={pop(g, -3, 6)} /></>; }
  const g = f - f3, c = sv(tr(g, 3, 15)), b = c + 0.05 * Math.sin(g / 2.2) * Math.exp(-g / 16); return <><Plano z={1.1} cy={1170} sx={lat(g, -1) + golpe(f - g2, 22)}><Aseg a={{ p: BASE, g: "alivio", floja: b, luz: c > 0.8 ? RO : undefined, n: f < g2 ? 6 : 2, sn: salto(f - g2), menos: "−4", km: f < g2 ? 0 : pop(f, g2 - 2, 6) }} /></Plano><Titular l={["¿CUERDA", "AL SUELO?"]} col={RO} tam={124} k={pop(g, -3, 6)} /></>;
};
const Cero: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fs = (pal("Suelta") ?? 32) - 2, fa = (pal("abajo?") ?? 56) + 6, fc = (pal("Cero.") ?? 72) - 2, fd = (pal("Da") ?? 92) - 2, z = sv(tr(f, fs - 9, fs + 2)), t = sv(tr(f, fa, fa + 5)), al = sv(tr(f, fc - 4, fc + 3)), corre = f < fa ? 0 : -(f - fa) * 46, tem = f > fa ? Math.sin(f * 2.3) * 6 : 0;
  const p = mezcla(BASE, SUELTA, t), ov = f >= fc;
  return <><Plano cx={mix(mix(X, X - 70, z), X - 10, al)} cy={mix(mix(1184, 1350, z), 1184, al)} z={mix(mix(1.18, 1.95, z), 1.18, al)} sx={tem * (ov ? 0.6 : 1) + golpe(f - fc, 34)} rojo={f >= fc && f < fc + 9 ? 0.5 * (1 - (f - fc) / 9) : 0}><Aseg a={{ p, g: f < fa ? "normal" : f < fc ? "alivio" : "miedo", suelta: t, corre, aroMano: f < fa ? pop(f, fs - 3, 8) * (1 + 0.06 * Math.sin(f / 2)) : 0, n: ov ? 0 : z > 0.1 ? undefined : 2, sn: ov ? salto(f - fc) * 1.15 : 1 }} /></Plano>
    {f < fs ? <Titular l={["Y FALTA", "LO PEOR"]} col={RO} tam={132} k={pop(f, -3, 6)} /> : f < fc ? <Titular l={["¿SUELTA LA", "MANO DE ABAJO?"]} tam={104} k={pop(f, fs - 2, 6)} /> : f < fd ? <Titular l={["CERO"]} col={RO} tam={210} k={pop(f, fc - 2, 6)} /> : <Titular l={["DA IGUAL", "LO DEMÁS"]} col={RO} tam={126} k={pop(f, fd - 2, 6)} />}</>;
};
/** La línea por la que caería quien escala. */
const Linea: React.FC<{ k: number; c: string }> = ({ k, c }) => k <= 0 ? null : <g strokeLinecap="round">{[[T, 26], [c, 13]].map(([s, w]) => <path key={s} d={`M${X} -700 V${mix(-700, Y0 + 30, k)}`} stroke={s as string} strokeWidth={w as number} strokeDasharray="34 30" />)}<ellipse cx={X} cy={Y0 + 34} rx={120 * k} ry={20 * k} fill="none" stroke={c} strokeWidth={10} /></g>;
const DiezF: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fm = (pal("Te") ?? 20) - 2, h1 = pal("mira.") ?? 26, fj = (pal("Cuerda") ?? 40) - 2, h2 = pal("justa.") ?? 48, fl = (pal("Cerca,") ?? 62) - 2, fp = pal("paso") ?? 80, h3 = pal("lado.") ?? 92, fy = (pal("Y") ?? 105) - 2 > fp ? (pal("Y") ?? 105) - 2 : h3 + 14, h4 = pal("nunca.") ?? 140, h5 = (pal("Diez.") ?? 155) - 2, fe = (pal("esa") ?? 112) - 4;
  void fy; const n = f >= h5 ? 10 : f >= h4 ? 10 : f >= h3 ? 8 : f >= h2 ? 6 : f >= h1 ? 3 : 0, u = [h1, h2, h3, h4].filter((h) => f >= h).pop() ?? 99999, menos = f >= h5 ? undefined : n === 3 ? "+3" : n === 6 ? "+3" : n === 8 ? "+2" : n === 10 ? "+2" : undefined, km = f - u < 14 ? pop(f, u - 2, 6) : 0, sn = salto(f - (f >= h5 ? h5 : u));
  if (f < fm) return <><Plano sx={lat(f)}><Aseg a={{ p: mezcla(SUELTA, BASE, sv(tr(f, 2, 12))), suelta: 1 - sv(tr(f, 4, 12)), n: 0 }} /></Plano><Titular l={["OTRA VEZ"]} col="#fff" tam={140} k={pop(f, -3, 6)} /></>;
  if (f < fj) { const t = sv(tr(f, fm, h1)); return <><Plano z={1.62} cy={1070} sx={lat(f - fm, -1)}><Aseg a={{ p: mezcla({ ...BASE, mira: 92 }, BASE, t), n, sn, menos, km }} /></Plano><Titular l={["TE MIRA"]} col={VE} tam={150} k={pop(f, fm - 3, 6)} /></>; }
  if (f < fl) { const t = sv(tr(f, fj + 1, h2 + 2)); return <><Plano z={1.14} cy={1175} sx={lat(f - fj)}><Aseg a={{ p: { ...BASE, manoI: { ...BASE.manoI, y: BASE.manoI.y - 46 * Math.sin(Math.PI * t) } }, floja: 0.95 * (1 - t), luz: t > 0.9 ? VE : RO, n, sn, menos, km }} /></Plano><Titular l={["CUERDA", "JUSTA"]} col={VE} tam={132} k={pop(f, fj - 3, 6)} /></>; }
  if (f < fe) { const t = sv(tr(f, fp - 2, h3 + 2)), paso = Math.sin(Math.PI * t), q = { ...BASE, pieD: { ...BASE.pieD, y: Y0 - 34 * paso } }; return <><Plano z={1.06} cy={1165} sx={lat(f - fl, -1)}><Linea k={sv(tr(f, fl, fl + 9))} c={t > 0.9 ? VE : RO} /><g transform={`translate(${-190 * t} 0)`}><Aseg a={{ p: q, n, sn, menos, km }} /></g></Plano><Titular l={f < fp - 3 ? ["CERCA…"] : ["…Y UN PASO", "AL LADO"]} col={VE} tam={f < fp - 3 ? 150 : 120} k={pop(f, f < fp - 3 ? fl - 3 : fp - 3, 6)} /></>; }
  const z = sv(tr(f, fe, fe + 9)) * (1 - sv(tr(f, h5 - 6, h5 + 2))); return <><Plano cx={mix(X, X - 50, z)} cy={mix(1184, 1352, z)} z={mix(1.18, 1.72, z)} sx={golpe(f - h5, 12)} encima={z > 0.1 ? <g opacity={Math.min(1, z * 2)}><g transform={`translate(262 840) scale(${sn * 0.9}) translate(-262 -840)`}><Nota x={262} y={840} n={n} /></g></g> : undefined}><Aseg a={{ p: { ...BASE, manoD: { ...BASE.manoD, y: BASE.manoD.y + 8 * Math.sin(f / 5) } }, g: f >= h5 ? "alivio" : "normal", aroMano: f < h5 ? pop(f, fe, 8) : 0, colMano: VE, n: z > 0.1 ? undefined : n, sn, menos: z > 0.1 ? undefined : menos, km, corre: vivo(f) * 3 }} /></Plano>{f < h5 ? <Titular l={["ESTA MANO,", "NUNCA"]} col={VE} tam={124} k={pop(f, fe - 2, 6)} /> : <Titular l={["DIEZ"]} col={VE} tam={200} k={pop(f, h5 - 2, 6)} />}</>;
};
const Cierre: React.FC<P> = ({ d, pal }) => { const f = useCurrentFrame(), fm = (pal("Mándaselo.") ?? 36) - 2, fs = (pal("Sin") ?? 56) - 2, v = sv(tr(f, d - 9, d)), n = f > d - 7 ? 10 : "?";
  return <><Plano z={mix(mix(1.18, 1.22, sv(tr(f, 0, d - 9))), 1.5, v)} cy={mix(1184, 1130, v)}><Aseg a={{ p: BASE, g: f >= fs && f < d - 9 ? "alivio" : "normal", n, sn: f > d - 7 ? 1 : 1 + 0.05 * Math.sin(f / 4) }} /></Plano>{f < fm ? <Titular l={["¿QUÉ NOTA", "SACA EL TUYO?"]} tam={112} k={pop(f, -3, 6)} /> : f < fs ? <Titular l={["MÁNDASELO"]} tam={140} k={pop(f, fm - 2, 6)} /> : f < d - 7 ? <Titular l={["SIN DECIR", "NADA"]} tam={140} col="#fff" k={pop(f, fs - 2, 6)} /> : <Titular l={["ESTE TIENE", "TU VIDA"]} col={RO} />}</>; };
void y; void AM;
const ESCENAS: Record<string, React.FC<P>> = { nota: NotaF, fallos: Fallos, cero: Cero, diez: DiezF, cierre: Cierre };
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
export const Diez: React.FC<{ datos: Datos }> = ({ datos }) => {
  const { fps, durationInFrames } = useVideoConfig(), f = useCurrentFrame(), n = datos.escenas.length;
  return <AbsoluteFill style={{ background: T }}>
    {datos.voz && <Audio src={staticFile(datos.voz)} />}<Sonidos datos={datos} />
    {datos.escenas.map((e, i) => {
      const iniS = e.inicio ?? 0, ini = i === 0 ? 0 : Math.round(iniS * fps), finS = i === n - 1 ? datos.duracion : datos.escenas[i + 1].inicio ?? datos.duracion, d = i === n - 1 ? Math.max(1, durationInFrames - ini) : Math.max(1, Math.round(finS * fps) - ini);
      const pal = (w: string) => { const p = datos.palabras.find((x) => x.start >= iniS - 0.01 && x.start < finS && norm(x.w) === norm(w)); return p ? Math.round(p.start * fps) - ini : undefined; };
      const C = ESCENAS[e.visual ?? ""]; return C ? <Sequence key={i} from={ini} durationInFrames={d}><C e={e} d={d} pal={pal} /></Sequence> : null;
    })}
    <Dicho corte={/[.!?:]$/} palabras={datos.palabras} t={f / fps} />
  </AbsoluteFill>;
};
