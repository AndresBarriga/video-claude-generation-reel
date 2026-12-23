// E138 · del gancho a la pregunta: arnés y chapa de 1926, ¿y si se cae?, el hombro, y el mismo grado hoy.
import React from "react";
import { useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import type { Postura } from "../Giro/Espalda";
import { P as POSE, Presas, suelta } from "./Arranques";
import { Hombro } from "./Asegurar";
import { Cabo, T, type V } from "./Cabo";
import { DefsMat, SeguroAntes } from "./Materiales";
import { Canto, Muro, type Cam } from "./Muro";
import { Aro, Barrido, camL, cl, Flecha, Grava, L, mez, muelle, pop, Seguro, Titular, tr, Vivo, type P } from "./comun";
export const F0: Cam = { x: 70, y: -150, z: 1.75 }, VACIO = { borde: 232, cielo: 260 };
/** El de 1926 resbalando; u = fotogramas desde el F0. El último del vídeo es resbala(0). */
export const Resbala: React.FC<{ u: number }> = ({ u }) => {
  const busca = tr(u, 26, 12) * (1 - tr(u, 46, 5)), cae = muelle(u, 0, 7, 10) + muelle(u, 50, 7, 9), dy = 16 - 10 * cae + 1.6 * Math.sin(u * 1.7), dx = 6 + 3 * Math.sin(u / 9);
  const p = mez(POSE.resbala, { ...POSE.sube, puntaD: 12 }, 0.86 * busca), pd = { x: p.pieD.x + 9 * Math.sin(u / 4) * (1 - busca), y: p.pieD.y + 7 * Math.cos(u / 5) * (1 - busca) };
  return <><Vivo p={{ ...p, pieD: pd }} dx={dx} dy={dy} g="miedo" r={{ viejo: true }} baja={suelta} sudor /><Grava x={150} y={262} u={u + 3} s={0.8} /><Grava x={150} y={262} u={u - 49} s={0.8} /></>;
};
export const Arnes: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), a = en("Y", 1) - 2, b = en("Y", 2) - 2, c = Math.max(34, en("esto", 1) - 3);
  // plano general con el vacío → corte al nudo en cuanto se nombra (nunca más de ~2 s la misma imagen)
  if (f < a) { const cerca = f >= c, cam = cerca ? camL({ x: 4, y: 0, z: 3.1 }, { x: 4, y: 10, z: 3.6 }, tr(f, c, a - c)) : camL(F0, { x: 40, y: -116, z: 1.98 }, tr(f, 4, c)); return <><Muro cam={cam} {...VACIO}><Presas /><Resbala u={f} />{cerca ? <Flecha x={-76} y={-32} k={0.6 * pop(f, c + 1)} f={f} /> : <Flecha x={-84} y={-34} f={f} />}</Muro><Titular l={["EN 1926, ESTO", "ERA UN ARNÉS"]} /></>; }
  if (f < b) { const u = f - a, g = 2.6 * Math.sin(u / 2.6) * Math.exp(-u / 26) + 1.2 * Math.sin(u / 4), z = 1.02 + 0.1 * tr(u, 0, b - a); return <><Muro cam={{ x: 0, y: 0, z }} grieta={-10}><DefsMat /><g transform={`translate(-10 -190) scale(1.32) rotate(${g} 0 0)`}><SeguroAntes /><Cabo w={40} p={[[390, -1000], [330 - g * 5, -420], [250 - g * 4, 0], [176, 210], [150, 330], [120 + g * 4, 560], [150 + g * 6, 900], [110, 1300]] as V[]} /><SeguroAntes frente /></g><Grava x={-20} y={40} u={u - 2} s={1.6} /><Grava x={-20} y={40} u={u - 22} s={1.6} n={7} /></Muro><Titular l={["Y ESTO,", "UNA CHAPA"]} k={pop(u, 0, 7)} /></>; }
  const u = f - b, t = tr(u, 0, 9), w = Math.sin(u / 6.5) * Math.exp(-u / 60), base = mez(POSE.resbala, POSE.unaMano, t), p: Postura = { ...base, incl: base.incl + 7 * w * t, manoI: { x: base.manoI.x + 26 * w * t, y: base.manoI.y - 34 * w * t }, pieD: { x: base.pieD.x + 40 * w * t, y: base.pieD.y }, pieI: { x: base.pieI.x + 40 * w * t, y: base.pieI.y } };
  const cam = camL({ x: 60, y: -40, z: 1.4 }, { x: 70, y: 60, z: 1.16 }, tr(u, 0, d - b));
  return <><Muro cam={cam} borde={262} cielo={340} giro={-3 * tr(u, 0, d - b)}><Presas /><Seguro viejo gira={3 * w}><Vivo p={p} dx={10 * w * t} dy={26 * t + 1.6 * Math.sin(u * 1.8)} g="miedo" r={{ viejo: true }} baja={suelta} sudor /></Seguro><Grava x={-150} y={-296} u={u - 1} /><Grava x={-104} y={350} u={u - 4} /></Muro><Titular l={["¿Y SI", "SE CAE?"]} k={pop(u, 0, 7)} /></>;
};
const YB = 2700;
export const HombroE: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), v = tr(f, 0, 27), h = en("hombro.") - 3, c0: Cam = { x: 70, y: 60, z: 1.16 }, c1: Cam = { x: 10, y: YB - 40, z: 1.5 }, m = tr(f, 27, d), cam = { ...camL(c0, c1, v), z: L(1.16, 1.5, v) * (1 + 0.12 * m) };
  const ti = f < h ? 0 : Math.min(1, pop(f, h, 8)) - 0.35 * tr(f, h + 14, 14), traga = Math.sin(f / 7) * 0.12;
  return <Muro cam={cam} borde={L(262, 640, v)} cielo={340 - 500 * v} giro={-3 * (1 - v)}><Presas /><Seguro viejo><Vivo p={POSE.unaMano} dx={0} dy={26} g="miedo" r={{ viejo: true }} baja={[[26, 190], [-60, 470], [-34, 760], [-90, 1300], [-168, 1900], [-184, YB - 380]] as V[]} sudor /></Seguro>
    <g transform={`translate(0 ${YB})`}><Hombro sube={[[-184, -400]]} tiron={ti + traga * (1 - ti)} g={f > h ? "esfuerzo" : "normal"} />{f > h - 2 && <Flecha x={84} y={-262} a={135} k={pop(f, h - 2)} f={f} />}</g></Muro>;
};
/* ---- la escala de dificultad ---- */
const Grada: React.FC<{ f: number; tope: number; hoy: number; baja: number }> = ({ f, tope, hoy, baja }) => {
  const A = ["I", "II", "III", "IV", "V", "VI"], B = ["3", "4", "5", "6a", "7a", "8a", "9a"], H = 116, X = 850, Y = 1420, n = 6 * cl(f / 16), fila = (t: string, y: number, c: string, i: number, k: number) => k <= 0 ? null : <g key={t} transform={`translate(${X} ${y}) scale(${k})`}><rect x={-88} y={-50} width={176} height={100} rx={22} fill={c} stroke={T} strokeWidth={9} /><text y={25} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={70} fill={c === "#F6ECD6" ? T : c === "#FFC83D" ? T : "#fff"}>{t}</text>{i < 0 && null}</g>;
  return <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{hoy <= 0 ? A.map((t, i) => { const u = i === 5 && tope > 0; return fila(t, Y - i * H, u ? "#FFC83D" : "#F6ECD6", i, cl(n - i) * (u ? 1 + 0.22 * tope : 1)); }) : B.map((t, i) => { const y = Y - (i + 2) * H + baja * H * 2.4; return y > 1500 || y < 480 ? null : fila(t, y, t === "6a" ? "#3FAE6B" : "#F6ECD6", i, t === "6a" ? 1.18 : i > 3 ? cl(baja * 3 - (i - 4)) : 1); })}</svg>;
};
/** Paso de escalada que se repite: sube una mano, el cuerpo la sigue. */
export const paso = (f: number, per: number, am: number): { p: Postura; dy: number; dx: number } => { const c = (f % per) / per, t = tr(c, 0, 0.3) * (1 - tr(c, 0.62, 0.3)); return { p: { ...POSE.sube, manoI: { x: POSE.sube.manoI.x + 26 * t, y: POSE.sube.manoI.y - 112 * am * t }, incl: 3 + 4 * t }, dy: -26 * am * t, dx: 7 * t }; };
export const PresasMas: React.FC = () => <><Presas /><Canto x={-112} y={-420} a={46} s={2} /></>;
export const Hoy: React.FC<P> = ({ en }) => {
  const f = useCurrentFrame(), k = en("difícil") - 2, s = en("Hoy,") - 3, c = en("calientas.") - 3, z = 1.36 + 0.08 * tr(f, 0, s), cam: Cam = { x: 120, y: -30, z }, u = f - s, v = paso(f + 6, 58, 1), h = paso(Math.max(0, u), 44, 1), tem = Math.sin(f * 1.9) * 2.4;
  const antes = <Muro cam={cam}><PresasMas /><Seguro viejo><Vivo p={v.p} dx={v.dx + tem * 0.4} dy={v.dy + 8 + tem} g="esfuerzo" r={{ viejo: true }} baja={suelta} sudor /></Seguro></Muro>, ahora = <Muro cam={cam}><PresasMas /><Seguro><Vivo p={h.p} dx={h.dx} dy={h.dy} g={f > c ? "alivio" : "normal"} baja={suelta} /></Seguro></Muro>;
  return <><Barrido k={tr(f, s, 13)} antes={antes} ahora={ahora} /><Grada f={f} tope={pop(f, k)} hoy={tr(f, s + 8, 2)} baja={tr(f, s + 12, 16)} /></>;
};
/** «¿Qué ha cambiado? La roca, no.»: medio cuerpo de cada época en el mismo paso; al decir «roca» solo quedan las presas. */
export const Pregunta: React.FC<P> = ({ en, d }) => {
  const f = useCurrentFrame(), r = en("roca,") - 3, o = 1 - 0.9 * tr(f, r, 8), x = 3 + 26 * Math.sin(f / 9) * (1 - tr(f, r - 8, 8)), cam: Cam = { x: 0, y: -60, z: 1.42 + 0.12 * tr(f, 0, d) }, aro = (i: number) => pop(f, r + 5 + i * 3);
  return <Muro cam={cam}><Presas /><g opacity={o}><clipPath id="cm-a"><rect x={-900} y={-1200} width={900 + x} height={3400} /></clipPath><clipPath id="cm-b"><rect x={x} y={-1200} width={1500} height={3400} /></clipPath>
    <g clipPath="url(#cm-a)"><Vivo p={POSE.sube} dy={2 * Math.sin(f / 8)} g="alivio" baja={suelta} /></g><g clipPath="url(#cm-b)"><Vivo p={POSE.sube} dy={2 * Math.sin(f / 8)} g="miedo" r={{ viejo: true }} baja={suelta} sudor /></g>
    <path d={`M${x} -900 V1500`} stroke={T} strokeWidth={13} /><path d={`M${x} -900 V1500`} stroke="#fff" strokeWidth={7} /></g>
    {[[96, -392], [-138, -302], [134, 244], [-104, 334]].map(([a, b], i) => <Aro key={i} x={a} y={b} r={84} k={aro(i)} />)}</Muro>;
};
