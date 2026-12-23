// E139 · diecisiete, piel, fuera, silicona, bueno y cierre.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { Escena, type Cam } from "./Escena";
import { COL, pAnillo, pDedo, proy } from "./escena3d";
import { AMA, camL, cl, Clic, Diana, Escala, Flecha, FRENTE, Fuente, GOLPE, L, L0, ORO, pasa, Placa, Polvo, POV, primera, PROF, rebote, Sello, SIL, Sv, sv, T, tembl, Titular, tr } from "./comun";
import { Bolsillo } from "./Bolsillo";
const COLGADA = [0.08, -1, 0.2];
/** 70 kg repartidos en cuatro dedos; se resalta solo el del anillo. */
export const Diecisiete: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, ma = w("mano,", 40), co = w("colgado", 22), de = w("dedo", 54), di = w("diecisiete.", 92), na = w("nada.", 140);
  const cam = camL({ ...FRENTE, pos: [0.6, 1.4, 9.4], mira: [-0.15, -0.75, 0.9] }, { ...FRENTE, mira: [-0.2, -0.5, 0.9] }, sv(tr(f, de - 8, di))), bal = Math.sin(f / 8) * Math.exp(-f / 70), m = { de: "agarra", d: [0.025 * bal, -0.02 * Math.abs(bal), 0] }, col = [COLGADA[0] + 0.16 * bal, COLGADA[1], COLGADA[2]];
  const sube = sv(tr(f, co + 8, de + 4));
  return <><Escena o={{ cam, mano: m, brazo: col, ...L0 }}>{() => { const o0 = proy([0.12 + 0.3 * bal, -2.2, 1.75], cam), o = { x: o0.x, y: Math.min(1370, o0.y) }; return <>
    {f > co + 4 && ["index", "middle", "ring", "pinky"].map((n, i) => { const q = proy(pDedo(m, n, 0, 0.35, 0.1), cam), an = n === "ring", x = L(o.x, q.x, sube), y = L(o.y, q.y, sube); return <g key={n} opacity={an ? 1 : 1 - 0.75 * tr(f, de + 6, de + 16)}><path d={`M${o.x} ${o.y} L${x} ${y}`} stroke={T} strokeWidth={an ? 25 : 19} strokeLinecap="round" /><path d={`M${o.x} ${o.y} L${x} ${y}`} stroke={an ? AMA : "#fff"} strokeWidth={an ? 14 : 9} strokeLinecap="round" /><circle cx={x} cy={y} r={an ? 19 : 13} fill={an ? AMA : "#fff"} stroke={T} strokeWidth={6} />{void i}</g>; })}
    <Placa x={o.x} y={o.y + 20} t="70 kg" k={tr(f, co, co + 9)} tam={70} />
    {f > de && <Diana c={cam} m={m} k={tr(f, de, de + 9)} sube={0} r={0.24} />}
    <Escala v={L(50, 17, sv(tr(f, de, di + 6)))} marcas={[{ kg: 17, k: tr(f, di, di + 9), t: "≈ 17 kg" }]} />
    <Sello x={860} y={1180} k={tr(f, na - 2, na + 7)} ok />
  </>; }}</Escena><Fuente k={tr(f, di, di + 8)} l={["Cálculo: 70 kg entre 4 dedos, a partes iguales"]} /></>;
  void d;
};
/** Por dentro: al agarrar, la fuerza va por el tendón; el anillo arrastra la piel. Corte seco. */
export const Piel: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, te = w("tendones.", 28), an = w("El", 44) - 2, pi = w("piel.", 74), ce = w("cede,", 118), fin = w("se", 126) - 1;
  if (f < an) { const cam = camL({ ...FRENTE, mira: [-0.2, -0.5, 0.9] }, { ...FRENTE, pos: [0.6, 1.8, 6.7], mira: [0.05, -0.5, 0.9] }, sv(f / an)), k = sv(tr(f, 0, 12)), z = tr(f, 8, te + 4); return <Escena o={{ cam, mano: "agarra", brazo: COLGADA, rx: { k, tendon: z }, limpio: true, ...L0 }}>{() => { const a = proy([0.2, -1.5, 1.6], cam); return <><Flecha x={a.x + 150} y={a.y - 60} a={90} largo={300} k={sv(tr(f, 10, 20))} c="#27E0C8" w={54} /><Placa x={760} y={1330} t="TENDÓN" w={350} k={tr(f, te - 2, te + 7)} tam={62} c="#27E0C8" tinta={T} /></>; }}</Escena>; }
  if (f < fin) {
    const t = tr(f, an, pi), u = tr(f, pi, ce), z = tr(f, ce - 10, fin), sh = tembl(f, an, 0.03) + (u > 0 ? 0.006 * u * Math.sin(f * 2.1) : 0) + 0.014 * z * Math.sin(f * 2.7), g = camL(PROF, GOLPE, 0.35 + 0.65 * sv(tr(f, an, ce))), cam: Cam = { ...g, mira: [g.mira[0] + sh, g.mira[1] + sh, g.mira[2]], fov: (g.fov ?? 30) - 1.5 * z };
    const aro = { sube: 0.03 + 0.05 * sv(t) + 0.03 * u, ladea: 6 + 12 * sv(t) + 5 * u, piel: sv(tr(f, an + 4, pi)) };
    return <Escena o={{ cam, mano: "engancha", anillo: aro, rx: { k: 0.55 * (1 - sv(tr(f, an, an + 14))) }, ...L0 }}>{() => { const p = proy(pAnillo("engancha", aro.sube), cam), q = proy(pDedo("engancha", "ring", 1, 0.9, 0.1), cam), ang = (Math.atan2(q.y - p.y, q.x - p.x) * 180) / Math.PI, r = ((ang + 90) * Math.PI) / 180, s = p.m * 0.2; return <><Clic c={cam} k={tr(f, an, an + 16)} />{[-1, 1].map((e) => <Flecha key={e} x={p.x + Math.cos(r) * s * e} y={p.y + Math.sin(r) * s * e} a={ang} largo={p.m * 0.42} k={sv(tr(f, pi - 14, pi - 2)) * (0.9 + 0.1 * Math.sin(f / 2.5))} c={AMA} w={46} />)}<Placa x={760} y={1330} t="PIEL" w={240} k={tr(f, pi - 2, pi + 7)} tam={66} c={AMA} tinta={T} /></>; }}</Escena>;
  }
  const k = tr(f, fin, fin + 5); return <AbsoluteFill style={{ background: "#16233A" }}><Sv>{Array.from({ length: 14 }, (_, i) => { const a = i * 25.7 + 9, r0 = 300 + (i % 3) * 60, r1 = r0 + 420 * k; return <path key={i} d={`M${540 + r0 * Math.cos((a * Math.PI) / 180)} ${900 + r0 * Math.sin((a * Math.PI) / 180)} L${540 + r1 * Math.cos((a * Math.PI) / 180)} ${900 + r1 * Math.sin((a * Math.PI) / 180)}`} stroke={i % 2 ? "#22406A" : "#2B4F80"} strokeWidth={16 + (i % 4) * 7} strokeLinecap="round" />; })}<text x={540} y={940} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={168 * (0.86 + 0.14 * rebote(k))} fill="#fff" stroke={T} strokeWidth={26} paintOrder="stroke">SE ACABÓ</text></Sv></AbsoluteFill>;
  void d;
};
export const Fuera: React.FC<P> = ({ pal, d }) => { const f = useCurrentFrame(); return <Bolsillo f={f} d={d} cae={pal("fuera") ?? 12} />; };
/** Mismo resbalón, con silicona: salta el anillo y la mano sale entera. */
export const Silicona: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), w = (x: string, y: number) => pal(x) ?? y, si = w("Silicona:", 32), se = si + 17, ro = Math.max(se + 9, w("rompía,", 54)), ci = w("cinco", 96), di = w("diez", 116);
  if (f < se) { const p = rebote(tr(f, si, si + 8)), cam: Cam = { pos: [0.7, 1.0, 8 - 1.6 * sv(tr(f, 0, si))], mira: [-0.05, -0.48, 1.4], fov: 28 }, m = { de: "llega", d: [0.02 * Math.sin(f / 7), 0.05 * Math.sin(f / 9), 0] }; return <Escena o={{ cam, mano: m, anillo: f < si ? {} : { col: COL.silicona }, brazo: [0.2, -1, 0.5], ...L0 }}>{() => { const q = proy(pAnillo(m), cam), e = tr(f, si, si + 12); return <>{e > 0 && e < 1 && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={q.x + Math.cos(i * 0.63) * q.m * (0.2 + 0.4 * e)} cy={q.y + Math.sin(i * 0.63) * q.m * (0.2 + 0.4 * e)} r={11 * (1 - e)} fill="#fff" stroke={T} strokeWidth={3} />)}<Diana c={cam} m={m} k={f < si ? tr(f, 4, 13) : p} sube={0} col={f < si ? AMA : "#fff"} r={0.28} /></>; }}</Escena>; }
  const fu = ro + 17;
  if (f >= fu) { // la mano, entera: los cinco dedos se separan y se juntan. Nunca en puño: visto por detrás parecen cortados
    const k = sv(tr(f, fu, fu + 10)), cam: Cam = { pos: [0.7, 1.0, 8.4 - 0.5 * tr(f, fu, d)], mira: [-0.62, -0.42, 1.4], fov: 28 }, mu = 0.5 - 0.5 * Math.cos((f - fu) / 5.5), m = { de: "llega", a: "abierta", t: mu, d: [0.05, 0.1 - 0.5 * (1 - k) + 0.03 * Math.sin(f / 8), 0] }, kg = L(0, 10, sv(tr(f, ci - 4, di + 4)));
    return <><Escena o={{ cam, mano: m, anillo: false, brazo: [0.2, -1, 0.5], ...L0 }}>{() => <><Escala v={kg} k={tr(f, fu, fu + 11)} marcas={[{ kg: 10, k: tr(f, ci, ci + 9), t: f < di - 2 ? "5 kg" : "5–10 kg", c: "#DCE4EA" }]} /><Sello x={900} y={560} k={tr(f, fu + 4, fu + 13)} ok /></>}</Escena>
      <Fuente k={tr(f, fu, fu + 8)} l={["Jewett 2021 · 5 kg con la mano abierta,", "10 kg con el puño cerrado (medias)"]} /></>;
  }
  const im = se + 6, sh = tembl(f, im, 0.04) + tembl(f, ro, 0.05), g = camL(PROF, GOLPE, 0.3 * sv(tr(f, im, ro)) - 0.0), cam: Cam = { ...g, mira: [g.mira[0] + sh, g.mira[1] + sh, g.mira[2]] }, r = tr(f, ro, ro + 26), v = f - ro;
  const mano = f < im ? pasa("abre", "engancha", 0.4 + 0.6 * tr(f, se, im), 0.3) : f < ro ? "engancha" : (() => { const q = pasa("engancha", "libre", sv(tr(f, ro, ro + 18)), 0.55) as any; return { ...q, d: [q.d[0], q.d[1] - 0.25 * sv(r), q.d[2] + 0.1 * r] }; })();
  const trozo = (x: number, y: number, z: number, rot: number[], arco: number[], vx: number, vy: number) => ({ p: [x + vx * v * 0.03, y + vy * v * 0.045 - 0.0021 * v * v, z + 0.02 * v], rot: rot.map((q, i) => q + v * [9, 5, 13][i]), col: COL.silicona, arco });
  return <><Escena o={{ cam, mano, anillo: f < ro ? { ...SIL, sube: 0.05 + 0.03 * tr(f, im, ro) } : false, sueltos: f < ro || v > 34 ? [] : [trozo(0.02, 0.2, 0.82, [-50, 0, 20], [10, 150], -0.8, 1), trozo(0.2, 0.16, 0.86, [-50, 0, -30], [185, 335], 1, 0.85)], ...L0 }}>{() => <><Clic c={cam} k={tr(f, im, im + 14)} /><Clic c={cam} k={tr(f, ro, ro + 18)} z={1.4} /></>}</Escena></>;
  void d;
};
/** El roto es el bueno. */
export const Bueno: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), bu = pal("bueno") ?? 20, ro = pal("rompe.") ?? 48, t = sv(f / d), cam: Cam = { pos: [0.5 - 0.35 * t, 2.5, 4.4], mira: [0, 0.2, 0.35], fov: 19 - 2.5 * t }, s = tr(f, ro - 6, ro + 4), a = 0.07 * rebote(s);
  return <Escena o={{ cam, sinCanto: true, apoyo: [0, 0], apoyoCol: COL.canto, sueltos: [...(s <= 0 ? [{ p: [-0.2, 0.35, 0.36], col: COL.silicona }] : [{ p: [-0.2 - a * 0.6, 0.35, 0.36 - a * 0.4], rot: [0, 24 * s, 0], col: COL.silicona, arco: [12, 172] }, { p: [-0.2 + a * 0.5, 0.35, 0.36 + a * 0.5], rot: [0, -20 * s, 0], col: COL.silicona, arco: [190, 350] }]), { p: [0.2, 0.35, 0.36] }], area: 3, luz: [0, 0, 0] }}>{() => { const p = proy([-0.2, 0.35, 0.36], cam), q = proy([0.2, 0.35, 0.36], cam); return <><Sello x={p.x} y={p.y + 270} k={tr(f, bu, bu + 9)} ok r={108} /><Sello x={q.x} y={q.y + 270} k={tr(f, ro + 2, ro + 11)} ok={false} r={84} /></>; }}</Escena>;
};
/** El que empieza: va a por la presa con el anillo puesto, el pie aún está bien… y vuelve el fotograma 0. */
export const Cierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), ya = pal("aún") ?? 48, em = (pal("acaba") ?? 36) + 2, t = sv(tr(f, 4, 32)), u = tr(f, d - 13, d - 1) ** 1.4, mano = t < 1 ? { de: "llega", a: "agarra", t, d: [0, 0.18 * Math.sin(Math.PI * t), 0.25 * Math.sin(Math.PI * t)] } : "agarra", cam: Cam = { ...POV, pos: [POV.pos[0], POV.pos[1] + 0.12 * (1 - t), POV.pos[2] + 0.15 * (1 - t)] };
  if (f >= em && f < d - 20) { const k = tr(f, em, d - 20), c: Cam = { pos: [1.0, 3.0, 5.4 - 0.7 * sv(k)], mira: [-0.05, 0.12, 0.8], fov: 28 }, a = 0.5 - 0.5 * Math.cos(f / 5), m = { de: "agarra", a: "abre", t: 0.16 * a, d: [0, -0.02 * a, 0] }; return <><Escena o={{ cam: c, mano: m, brazo: [0.25, -1, 0.35], ...L0 }}>{() => <Diana c={c} m={m} k={tr(f, ya + 2, ya + 11)} sube={0} r={0.25} />}</Escena><Titular l={f < ya - 2 ? ["MÁNDASELO A QUIEN", "ACABA DE EMPEZAR"] : ["Y AÚN ESCALA", "CON ANILLO"]} k={f < ya - 2 ? 1 : tr(f, ya - 2, ya + 4)} tam={f < ya - 2 ? 96 : 112} /></>; }
  return <><Escena o={primera(u, mano, cam)}>{() => <Polvo c={cam} p={[-1.45, -5.7, 0.55]} k={0.12 * u} />}</Escena><Titular l={f < ya - 2 ? ["MÁNDASELO A QUIEN", "ACABA DE EMPEZAR"] : ["Y AÚN ESCALA", "CON ANILLO"]} k={f < ya - 2 ? tr(f, 0, 6) : tr(f, ya - 2, ya + 4)} tam={f < ya - 2 ? 96 : 112} /></>;
  void cl;
};
