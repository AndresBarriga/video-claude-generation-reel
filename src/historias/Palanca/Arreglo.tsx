// E152 · gira la cadera (36 → 26) → que te miren el hueco y te griten → cierre que sube por la cuerda hasta el fotograma 0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { mix, pop, sv, tr } from "../Altos/piezas";
import { Cam, entre, Flecha, Pill, Titulo, type Vista } from "../Sexta/comun";
import { T } from "../Sexta/mundo";
import { agarrado, asegura, colgado, dist, LEJOS, CERCA, mezclaPos, tiron, W } from "./fisica";
import { Medidor } from "./Hud";
import { AM, Cordada, Fondo, Hueco, Roca, Suelo, Tira, VE, RO } from "./Mundo";
import { CERCANO, CUERPO, Limite, Plano, tiembla } from "./Inicio";
const ASE_X = 30;
export const Gira: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kg0 = pal("gira") ?? 60, k26 = pal("Veintiséis.") ?? 105, kd = pal("Diez") ?? 125, reb = f < 15, vu = sv(tr(f, 2, 14)), q = sv(tr(f, kg0, k26 - 2)), di = mix(dist(34), CERCA, q); // rebobina a justo antes de soltarse
  const p = vu < 1 ? mezclaPos(colgado({ x: -235, y: 205 }), agarrado(dist(34), { ag: 0.8 }), vu) : agarrado(di, { gi: q, ag: 0.8 + 0.2 * q, v: tiembla(f, 2.4 * (1 - q)) }), v = entre({ x: -300, y: 20, z: 1.12 }, CUERPO, sv(tr(f, 2, 18))), c1 = W(0.98, di + 0.62), c2 = W(0.98, di + 0.26);
  return <AbsoluteFill><Plano v={{ ...v, z: v.z * (1 + 0.12 * sv(tr(f, kg0 - 8, k26))) }}><Cordada p={p} g={q > 0.75 ? "alivio" : q > 0.1 ? "normal" : "esfuerzo"} r={vu * (1 - q)} tensa={1 - vu} />{vu >= 1 && <><Hueco d={di} c={q > 0.6 ? VE : RO} z={v.z} /><Tira kg={tiron(di)} z={v.z} /></>}
      {f > kg0 - 4 && f < k26 + 6 && <Flecha a={[c1.x, c1.y]} b={[c2.x, c2.y]} k={sv(tr(f, kg0 - 4, kg0 + 8))} c={VE} z={v.z} w={17} />}</Plano>
    {reb && <AbsoluteFill style={{ background: `repeating-linear-gradient(0deg, rgba(255,255,255,.2) 0 5px, transparent 5px ${30 + (f % 3) * 9}px)` }} />}
    <Medidor kg={tiron(di)} top={1240} datos late={q < 0.1 && !reb ? Math.sin(f * 1.3) * 0.5 : 0} /><Pill t="GIRA LA CADERA" x={540} y={1110} k={f < k26 ? pop(f, kg0) : 1 - tr(f, k26, k26 + 4)} f={VE} c={T} tam={70} /><Pill t="10 kg MENOS QUE AL SOLTARSE" x={540} y={1120} k={pop(f, kd - 2)} f={VE} c={T} tam={54} />
  </AbsoluteFill>; };
const Bocata: React.FC<{ k: number; x: number; y: number }> = ({ k, x, y }) => k <= 0 ? null : <div style={{ position: "absolute", left: x, top: y, transform: `scale(${k})`, transformOrigin: "20% 100%" }}><div style={{ background: "#fff", border: `12px solid ${T}`, borderRadius: 54, padding: "12px 44px 20px", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 128, lineHeight: 1, color: RO }}>¡CADERA!</div><svg width={120} height={90} style={{ position: "absolute", left: 70, top: "calc(100% - 15px)" }}><path d="M8 0 L26 78 L96 0" fill="#fff" stroke={T} strokeWidth={12} strokeLinejoin="round" /><rect x={10} y={-8} width={84} height={12} fill="#fff" /></svg></div>;
const E2 = 1.65 / 1.78;
/** Otra pareja: ella escala, él asegura y mira el hueco. */
export const MiraHueco: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kh = pal("hueco") ?? 30, ka = pal("abre,") ?? 90, kg = pal("griten:") ?? 110, kc = pal("¡cadera!#2") ?? kg + 14, ab = sv(tr(f, ka - 16, ka + 8)), q = sv(tr(f, kc + 7, kc + 19)), di = mix(mix(0.24, LEJOS, ab), CERCA, q), c = di > 0.36 ? RO : VE;
  const p = agarrado(di, { k: E2, gi: Math.max(1 - ab, q), ag: 1 - 0.2 * ab * (1 - q), v: tiembla(f, 2 * ab * (1 - q)) });
  const ver: Vista = { x: -285, y: -215, z: 1.75 }, abajo: Vista = { x: 20, y: 1290, z: 1.5 }, todo: Vista = { x: -130, y: 600, z: 0.6 };
  const v = f < kg - 2 ? { ...ver, z: 1.75 + 0.12 * sv(f / kg) } : f < kc + 5 ? { ...abajo, z: 1.5 + 0.1 * tr(f, kg, kc + 5) } : todo, abre = f >= kg - 2 && f < kc + 5;
  return <AbsoluteFill><Cam v={v} s={f >= kc && f < kc + 6 ? 6 : 0} f={f}><Fondo /><Roca k={E2} /><Suelo /><Cordada q="ella" p={p} g={q > 0.7 ? "alivio" : ab > 0.5 ? "esfuerzo" : "normal"} r={ab * (1 - q)} ase={asegura(ASE_X, f >= kc ? 1 : 0)} gAse={f >= kc && f < kc + 24 ? "miedo" : "normal"} />{!abre && <Hueco d={di} e={E2} k={sv(tr(f, kh - 8, kh + 4))} c={c} z={v.z} />}</Cam>
    {f < kg - 2 && <Pill t={ab > 0.5 ? "SE ABRE" : "EL HUECO"} x={540} y={1330} k={ab > 0.5 ? pop(f, ka - 4) : pop(f, kh - 2)} f={c} tam={92} />}
    {abre ? <Bocata k={pop(f, kc - 2)} x={330} y={440} /> : f >= kc + 5 && <Bocata k={0.55} x={470} y={1010} />}
  </AbsoluteFill>; };
/** Quien asegura mira arriba; la cámara sube por la cuerda y llega al mismo cuadro del principio. */
export const Cierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), s0 = d - 24, s = sv(tr(f, s0, d - 5)), v = entre({ x: 60, y: 1290 - 20 * sv(f / s0), z: 1.3 + 0.16 * sv(f / s0) }, CERCANO, s), kq = pal("quien") ?? 12;
  return s >= 1 ? <AbsoluteFill><Limite f={0} /><Titulo y={262} tam={128} l={[{ t: "UN KILO MÁS", k: 1, c: AM }, { t: "Y SE SUELTA", k: 1 }]} /></AbsoluteFill> : <AbsoluteFill><Plano v={v}><Cordada p={agarrado(0.434, { ag: 0.8 })} g="esfuerzo" r={1} ase={asegura(ASE_X)} /></Plano>
    <div style={{ opacity: 1 - tr(f, s0 - 2, s0 + 4) }}><Titulo y={300} tam={112} l={[{ t: "MÁNDASELO", k: pop(f, (pal("Mándaselo") ?? 0) - 4) }, { t: "A QUIEN", k: pop(f, kq - 2) }, { t: "TE ASEGURA", k: pop(f, kq + 3), c: AM }]} /></div></AbsoluteFill>; };
