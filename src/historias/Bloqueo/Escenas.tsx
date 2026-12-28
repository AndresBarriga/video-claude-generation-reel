// E146 «Se te abre el brazo»: la pared, la prueba y los dos entrenos.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
import { BY } from "../Rutina/piezas";
import { AM, Cam, Capa, Crono, Num, Pildora, RO, Svg, T, Titular, VE, c01, cl, lerp, pop, suave, type P } from "../Cincuenta/comun";
import { Desplome, ELLA } from "./Pared";
import { BarraL, Cajon, Figura, PISO, Sala } from "./piezas";
const EL: Aspecto = { chaqueta: "#5B6FD6", chaquetaSombra: "#3F4FA6", pantalon: "#2B2F3A", casco: null, pelo: "#17110D", peinado: "corto", piel: "#8A5A3C", pielSombra: "#6B432B", manos: "piel", arnes: false };
/** Interpola una lista de [fotograma, valor] con entrada y salida suaves. */
const pistas = (f: number, k: [number, number][]) => { let v = k[0][1]; for (let i = 1; i < k.length; i++) if (f >= k[i - 1][0]) v = lerp(k[i - 1][1], k[i][1], suave(f, k[i - 1][0], k[i][0])); return v; };
const tiembla = (f: number, a: number) => Math.sin(f * 2.1) * a;
const Bar: React.FC<{ v?: 0 | 1; z?: number; cx?: number; cy?: number; children: React.ReactNode }> = ({ v = 0, z = 1.24, cx = 540, cy = 800, children }) => <Svg><Cam cx={cx} cy={cy} z={z}><Sala caja={false} v={v} /><BarraL />{children}</Cam></Svg>;
const Etiqueta: React.FC<{ t: string; c: string; k: number }> = ({ t, c, k }) => <Pildora t={t} y={500} k={k} c={c} s={60} tinta={c === VE ? T : "#fff"} />;
const Reloj: React.FC<{ n: number; de: number; c: string; x?: number; y?: number; r?: number }> = ({ n, de, c, x = 880, y = 1330, r = 120 }) => <Capa><Crono x={x} y={y} t={`${Math.floor(n)}`} k={c01(n / de)} c={c} r={r} /></Capa>;
/** Primer plano de la pared: f = 0 es también el último fotograma del vídeo (bucle). */
export const Gancho: React.FC<{ f: number; a: number; c?: number }> = ({ f, a, c = 42 }) => { const ab = lerp(0.1, 0.62, c01(f / (a - 10))) + 0.38 * suave(f, a - 10, a + 4), cerca = f >= c; return <><Svg><Cam cx={cerca ? 545 : 560} cy={cerca ? 1050 : 1090} z={cerca ? 1.62 + 0.002 * (f - c) : 1.22 + 0.0024 * f}><Desplome abre={ab} cerca={cerca} mano={0.35 + 0.65 * suave(f, 0, 22)} tb={tiembla(f, 2 + 4 * ab)} marca={f > a} /></Cam></Svg><Titular l={["SE TE ABRE", "EL BRAZO"]} c={RO} k={12} /></>; };
export const EscAbre: React.FC<P> = ({ pal }) => <Gancho f={useCurrentFrame()} a={pal("abre.") ?? 72} c={pal("el") ?? 42} />;
export const EscBloqueo: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), b = pal("bloqueo:") ?? 19, g = pal("aguantar") ?? 40, t = suave(f, g, g + 14);
  return <><Svg><Cam cx={lerp(590, 580, t)} cy={lerp(1030, 1030, t)} z={lerp(2.4, 1.85, t) + 0.001 * f}><Desplome cerca abre={1 - t} mano={1 - 0.5 * t} tb={tiembla(f, 4 * (1 - t))} /></Cam></Svg><Pildora t="BLOQUEO" y={1500} k={f - b + 2} c={VE} tinta={T} s={110} /></>;
};
export const EscComo: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), c = pal("caliente:") ?? 22, b = pal("barbilla") ?? 41, y = pal("y") ?? 87, a = pal("aguanta.") ?? 97, sube = suave(f, y, y + 9), cerca = f >= b - 3 && f < y - 3;
  return <><Bar z={cerca ? 1.75 + 0.002 * f : 1.02} cx={cerca ? 810 : 540} cy={cerca ? 640 : 880}><Cajon x={270} /><Cajon x={810} />{cerca && <path d={`M640 ${BY - 34} H980`} stroke={VE} strokeWidth={9} strokeDasharray="22 16" strokeLinecap="round" />}<Figura q="el" x={270} t={1} caja={1 - sube} tb={f > a ? tiembla(f, 2) : 0} /><Figura q="ella" x={810} t={1} caja={1 - sube} g={cerca ? "normal" : "esfuerzo"} /></Bar>
    {f < b - 3 && <Pildora t="EN CALIENTE" y={520} k={f - c + 5} c={AM} tinta={T} s={66} />}{cerca && <Pildora t="BARBILLA ARRIBA" y={1430} k={f - b + 3} c={VE} tinta={T} s={72} />}
    {f >= y - 3 && <Reloj n={interpolate(f, [a, d], [0, 9], cl)} de={20} c={AM} x={540} y={1240} r={105} />}</>;
};
export const EscRojo: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), v = pal("veinte") ?? 12, s = (pal("Súbete") ?? 40) - 1, c = pal("cajón,") ?? 61, ag = pal("aguanta") ?? 83, b = pal("baja") ?? 124, r = pal("Cinco") ?? 160, tr = pal("tres") ?? 188;
  // cuatro planos con corte: se suelta · sube con el cajón y aguanta · baja lento · la serie
  const p = f < s ? 0 : f < b ? 1 : f < r ? 2 : 3, tension = p === 1 ? suave(f, ag, ag + 8) : 0;
  const t = [pistas(f, [[v - 2, 1], [v + 16, 0.12]]), pistas(f, [[s + 4, 0.15], [c + 6, 1]]), 1 - c01((f - b) / (r - b)), 1 - 0.95 * c01((f - r - 10) / (d - r - 10))][p], mal = p === 0 && f > v;
  return <><Bar z={[1.24, 1.14 + 0.18 * tension, 1.36, 1.05][p]} cy={[800, 850 - 70 * tension, 790, 840][p]} cx={p === 2 ? 500 : 540}>{p > 0 && <Cajon x={p === 1 ? 540 : 130} />}<Figura q="el" t={t} caja={p === 1 ? 1 - tension : 0} g={mal ? "miedo" : "esfuerzo"} tb={mal ? tiembla(f, 5) : tension > 0.9 ? tiembla(f, 2) : 0} />{p >= 2 && <g stroke={AM} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={p === 2 ? "M285 640 V870 M245 830 L285 874 L325 830" : "M790 640 V870 M750 830 L790 874 L830 830"} /></g>}</Bar>
    {p < 3 ? <Etiqueta t="MENOS DE 20 s" c={RO} k={f - v + 6} /> : <><Pildora t="5 VECES" x={f < tr - 2 ? 540 : 310} y={505} k={f - r + 6} c={RO} s={76} /><Pildora t="3 SERIES" x={770} y={505} k={f - tr + 3} c={RO} s={76} /></>}
    {p === 0 && <Reloj n={interpolate(f, [0, v + 1], [9, 14], cl)} de={20} c={f > v ? RO : AM} />}
    {p === 1 && f >= ag - 2 && <Reloj n={interpolate(f, [ag, b - 4], [0, 5.01], cl)} de={5} c={VE} />}{p === 2 && <Reloj n={interpolate(f, [b, r - 3], [0, 5.01], cl)} de={5} c={AM} />}</>;
};
/** Las tres paradas: altura de cada una. */
const PAR = [1, 0.5, 0.2];
export const EscVerde: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), v = pal("veinte?") ?? 8, s = pal("Sube") ?? 28, p1 = pal("para") ?? 44, o1 = pal("Otra,") ?? 97, m = pal("mitad.") ?? 130, ca = pal("casi") ?? 173, h = pal("Hasta") ?? 202, tr = pal("tres") ?? 236;
  // «Otra» = baja del todo y vuelve a subir; el final es una bajada lenta con temblor, nunca una caída
  const t = pistas(f, [[v + 3, 1], [s - 1, 0], [s + 13, 1], [o1 - 14, 1], [o1 - 2, 0], [o1 + 11, 1], [o1 + 13, 1], [m - 6, 0.5], [m + 15, 0.5], [m + 22, 0], [m + 32, 1], [m + 34, 1], [ca + 5, 0.2], [h, 0.2], [h + 14, 0.95], [d - 2, 0.05]]);
  const paradas: [number, number][] = [[p1, o1 - 14], [m - 6, m + 15], [ca + 5, h]], act = paradas.findIndex(([a, b]) => f >= a && f <= b), y0 = (x: number) => 744 - 252 * x, fin = f > h + 14;
  return <><Bar v={1} z={1.26 + 0.0004 * f} cy={800}><Figura q="ella" t={t} g={fin ? "miedo" : "esfuerzo"} tb={fin ? tiembla(f, 5) : act >= 0 ? tiembla(f, 1.6) : 0} rayas={false} />
      {f >= s - 2 && <g><path d={`M800 ${y0(1)} V${y0(0)}`} stroke={T} strokeWidth={22} strokeLinecap="round" /><path d={`M800 ${y0(t)} V${y0(0)}`} stroke={VE} strokeWidth={11} strokeLinecap="round" />{PAR.map((x, i) => { const on = f >= paradas[i][0], e = act === i ? 1.35 : 1; return <g key={i} transform={`translate(800 ${y0(x)}) scale(${e})`}><circle r={33} fill={on ? VE : "#33404F"} stroke="#fff" strokeWidth={6} /><Num y={14} s={40} c={on ? T : "#fff"}>{i + 1}</Num></g>; })}</g>}</Bar>
    {f < tr - 2 ? <Etiqueta t="MÁS DE 20 s" c={VE} k={f - v + 6} /> : <Pildora t="3 SERIES" y={505} k={f - tr + 6} c={VE} tinta={T} s={76} />}
    {f < s - 2 && <Reloj n={interpolate(f, [0, v + 3], [17, 23], cl)} de={23} c={f > 5 ? VE : AM} />}
    {act >= 0 && <Reloj n={interpolate(f, [paradas[act][0], paradas[act][1] - 2], [0, 4.01], cl)} de={4} c={VE} />}</>;
};
const Sentado: React.FC<{ x: number; a: Aspecto; f: number; mira: 1 | -1 }> = ({ x, a, f, mira }) => { const r = Math.sin(f * 0.22) * 2; return <g><rect x={x - 125} y={PISO - 142} width={250} height={166} rx={16} fill="#D8A35E" /><path d={`M${x - 110} ${PISO - 132} h220`} stroke="#FFE0AE" strokeWidth={8} strokeLinecap="round" /><rect x={x - 45} y={PISO - 88} width={90} height={28} rx={14} fill="#5A3618" /><Escalador x={x} y={PISO - 172} s={2.1} quien="joe" mira={mira} aspecto={a} pies="#E2533F" cara="alivio" angulos={{ torso: 8 + r, cabeza: 6 - r, brazoA: [28, 58], brazoB: [20, 50], piernaA: [88, 4], piernaB: [78, -8] }} /></g>; };
export const EscDescanso: React.FC<P> = ({ d }) => { const f = useCurrentFrame(); return <><Bar z={1.16} cy={1060}><Sentado x={215} a={EL} f={f} mira={1} /><Sentado x={865} a={ELLA} f={f + 9} mira={-1} /></Bar><Capa><g transform={`translate(540 920) scale(${pop(f + 2)})`}><Crono x={0} y={0} t="5:00" k={c01(f / (d * 0.75))} c={AM} r={185} /></g></Capa></>; };
export const EscCierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), me = pal("un") ?? 29, y = (pal("Y") ?? 39) - 1, av = pal("ver") ?? 98, ag = pal("aguanta") ?? 131;
  if (f >= d - 6) return <Gancho f={0} a={72} />;
  if (f < y) return <><Svg><Cam cx={570} cy={1010} z={1.3 + 0.001 * f}><Desplome abre={0} mano={suave(f, 6, 18)} llega={suave(f, 6, 18)} /></Cam></Svg><Pildora t="EN UN MES" y={1500} k={f - me + 8} c={VE} tinta={T} s={96} /></>;
  // los dos con los pies en el cajón; en «a ver» los levantan a la vez y él cede el primero
  const sube = suave(f, av, av + 8), cede = suave(f, ag + 6, d - 9);
  return <><Bar v={1} z={1.06 + 0.0006 * (f - y)} cy={870}><Cajon x={285} /><Cajon x={795} /><Figura q="el" x={285} t={1 - 0.16 * cede} caja={1 - sube} tb={f > ag ? tiembla(f, 5) : 0} rayas={false} g={f < av - 2 ? "normal" : "esfuerzo"} /><Figura q="ella" x={795} t={1} caja={1 - sube} g={f < av - 2 ? "normal" : f > ag + 12 ? "alivio" : "esfuerzo"} /></Bar>
    {f >= av - 2 && <Reloj n={interpolate(f, [av + 4, d - 8], [0, 31], cl)} de={40} c={AM} x={540} y={1180} r={118} />}</>;
};
