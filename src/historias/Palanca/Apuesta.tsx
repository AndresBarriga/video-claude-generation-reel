// E152 · arranque «¿Cuál se cae?»: dos iguales, una diferencia; el espectador apuesta. Y el final: la prueba que haces tú solo y el cierre en bucle.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { mix, pop, sv, tr } from "../Altos/piezas";
import { Cam, entre, Estela, Pill, Titulo, type Vista } from "../Sexta/comun";
import { T } from "../Sexta/mundo";
import { caer } from "./Causa";
import { agarrado, CERCA, colgado, LAR, mezclaPos, W } from "./fisica";
import { Plano, Rebobina, tiembla } from "./Inicio";
import { AM, Cordada, Fondo, Hueco, Roca, RO, Suelo, VE } from "./Mundo";
const AZUL = { top: "#3D86D6", topS: "#28609E" }, AZ = "#3D86D6", MO = "#8C4FA3", E2 = 1.65 / 1.78;
/** Un lado de la pantalla partida. `x0` = desplazamiento del corte (px). */
const Lado: React.FC<{ der?: boolean; v: Vista; s?: number; corte?: number; children: React.ReactNode }> = ({ der, v, s = 0, corte = 540, children }) => { const f = useCurrentFrame(); return <div style={{ position: "absolute", inset: 0, clipPath: der ? `inset(0 0 0 ${corte + 6}px)` : `inset(0 ${1080 - corte + 6}px 0 0)` }}><div style={{ position: "absolute", inset: 0, transform: `translateX(${der ? corte - 270 : corte / 2 - 540}px)` }}><Cam v={v} s={s} f={f}><Fondo /><Roca /><Suelo />{children}</Cam></div></div>; };
const V0: Vista = { x: -322, y: -235, z: 1.14 };
/** k 0–1 = cuánto se le ha ido la cadera al morado. Los dos parten casi igual: la diferencia crece mientras apuestas. */
const Par: React.FC<{ f: number; k: number; v?: Vista; corte?: number }> = ({ f, k, v = V0, corte = 540 }) => <>
  <Lado v={v} corte={corte}><Cordada p={agarrado(mix(0.39, 0.5, k), { ag: 0.9 - 0.35 * k, ab: 0.4 + 1.4 * k, v: tiembla(f, 1.6 + 2.2 * k) })} g="esfuerzo" r={0.5 + 0.5 * k} /></Lado>
  {corte < 1074 && <Lado der v={v} corte={corte}><Cordada p={agarrado(0.21, { gi: 0.8, v: tiembla(f + 9, 1.1) })} g="esfuerzo" r={0.35} ropa={AZUL} /></Lado>}
  {corte < 1074 && <div style={{ position: "absolute", left: corte - 6, width: 12, height: 1920, background: T }} />}</>;
export const Cual: React.FC<P> = ({ pal, d }) => { const f = useCurrentFrame(), kc = pal("¿Cuál?") ?? 50, k = sv(tr(f, 6, d)), q = f >= kc - 2; return <AbsoluteFill>
  <Par f={f} k={k} v={{ ...V0, z: V0.z * (1 + 0.1 * sv(f / d)) }} />
  {q ? <Titulo y={300} tam={170} l={[{ t: "¿CUÁL?", k: pop(f, kc - 3), c: AM }]} /> : <Titulo y={262} tam={122} l={[{ t: "UNO SE VA", k: 1 }, { t: "A CAER", k: 1, c: AM }]} />}
  <Pill t="EL MORADO" x={270} y={1330} k={pop(f, kc + 4)} f={MO} tam={62} /><Pill t="EL AZUL" x={810} y={1330} k={pop(f, kc + 9)} f={AZ} tam={62} />
</AbsoluteFill>; };
export const ElMorado: React.FC<P> = ({ pal }) => { const f = useCurrentFrame(), g = f - 1, c = caer(Math.max(0, g)), kp = pal("mismo,") ?? 40, kq = pal("presa.") ?? 62, v = { ...V0, z: V0.z * 1.1 }, bj = { ...v, y: mix(v.y, -90, sv(tr(g, 2, 16))) }, m = W(LAR), aro = (o: number) => <circle cx={m.x - 6} cy={m.y + 6} r={74 + 6 * Math.sin(f / 4)} fill="none" stroke={AM} strokeWidth={15} opacity={o} />;
  return <AbsoluteFill>
    <Lado v={bj} s={g > 13 && g < 22 ? 9 * (1 - (g - 13) / 9) : 0}>{g > 0 && <Estela x={c.x} y={c.y - 100} v={c.caida * (1 - tr(g, 13, 17))} z={v.z} />}<Cordada p={c.p} g={g < 28 ? "miedo" : "normal"} r={0.7} tensa={sv(tr(g, 9, 15))} cae={c.caida * (1 - tr(g, 15, 22)) * 0.7} />{f > kq - 6 && aro(tr(f, kq - 6, kq))}</Lado>
    <Lado der v={bj}><Cordada p={agarrado(0.21, { gi: 0.8, v: tiembla(f + 9, 1) })} g={f > 14 && f < 40 ? "miedo" : "normal"} r={0.3} ropa={AZUL} />{f > kq - 6 && aro(tr(f, kq - 6, kq))}</Lado>
    <div style={{ position: "absolute", left: 534, width: 12, height: 1920, background: T }} />
    {[270, 810].map((x, i) => <Pill key={x} t="70 kg" x={x} y={1380} k={pop(f, kp - 8 + i * 4)} f={i ? AZ : MO} tam={84} />)}
  </AbsoluteFill>; };
/** La prueba: de frente → gira → la mano se descarga. Todo en la misma presa, con los pies puestos. */
export const Prueba: React.FC<P> = ({ pal, d }) => { const f = useCurrentFrame(), kf = pal("frente.") ?? 45, kg = pal("gira") ?? 65, kn = pal("¿Lo") ?? 95, q = sv(tr(f, kg - 2, kg + 18)), di = mix(0.43, CERCA, q), m = W(LAR * E2), cerca = f >= kn - 3, c = di > 0.33 ? RO : VE;
  const v: Vista = cerca ? { x: m.x - 60, y: m.y + 160, z: 3 + 0.25 * sv((f - kn) / 40) } : { x: -310, y: -225, z: 1.5 + 0.18 * sv(f / kn) };
  return <AbsoluteFill><Cam v={v}><Fondo /><Roca k={E2} /><Suelo /><Cordada q="ella" p={agarrado(di, { k: E2, gi: q, v: tiembla(f, 1.4 * (1 - q)) })} g={q > 0.8 ? "alivio" : f > kf - 10 && q < 0.2 ? "esfuerzo" : "normal"} r={(1 - q) * 0.6 * tr(f, 10, kf)} />{!cerca && <Hueco d={di} e={E2} k={sv(tr(f, kf - 8, kf + 4))} c={c} z={v.z} />}</Cam>
    {!cerca && f < kg - 2 && <Pill t="1 · DE FRENTE" x={540} y={1330} k={pop(f, kf - 6)} f={RO} tam={84} />}{!cerca && <Pill t="2 · GIRA LA CADERA" x={540} y={1330} k={pop(f, kg - 1)} f={VE} c={T} tam={84} />}<Pill t="¿LO NOTAS?" x={540} y={1330} k={pop(f, kn)} f={AM} c={T} tam={96} />
  </AbsoluteFill>; };
/** Colgado de la cuerda, mirándose las manos; rebobina y entra el azul: el mismo cuadro del principio. */
export const Culpa: React.FC<P> = ({ pal, d }) => { const f = useCurrentFrame(), s0 = d - 20, s = sv(tr(f, s0, d - 4)), kc = pal("culpa") ?? 28, mira = colgado({ x: -240, y: 205 + 5 * Math.sin(f / 12) }), ve = { ...mira, nod: 14, mD: { x: mira.cad.x + 96, y: mira.cad.y - 196, a: 18, ag: 0.25 + 0.2 * Math.sin(f / 6) } };
  if (s >= 1) return <AbsoluteFill><Par f={0} k={0} /><Titulo y={262} tam={122} l={[{ t: "UNO SE VA", k: 1 }, { t: "A CAER", k: 1, c: AM }]} /></AbsoluteFill>;
  const corte = mix(1080, 540, s), v = entre({ x: -215, y: -10, z: 1.62 + 0.12 * sv(f / s0) }, V0, s);
  return <AbsoluteFill>{s > 0 ? <><Lado v={v} corte={corte}><Cordada p={mezclaPos(ve, agarrado(0.39, { ag: 0.9 }), s)} g="esfuerzo" r={0.5 * s} tensa={1 - s} /></Lado><Lado der v={V0} corte={corte}><Cordada p={agarrado(0.21, { gi: 0.8 })} g="esfuerzo" r={0.35} ropa={AZUL} /></Lado><div style={{ position: "absolute", left: corte - 6, width: 12, height: 1920, background: T }} /><Rebobina f={f - s0} n={16} /></> : <Plano v={v}><Cordada p={ve} g="esfuerzo" r={0.3} tensa={1} /></Plano>}
    <div style={{ opacity: 1 - tr(f, s0 - 2, s0 + 3) }}><Titulo y={262} tam={104} l={[{ t: "MÁNDASELO A QUIEN", k: pop(f, 0) }, { t: "CULPA A SUS DEDOS", k: pop(f, kc - 3), c: AM }]} /></div></AbsoluteFill>; };

