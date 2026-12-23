// E139 · hoja de los 3 arranques (puerta 1): fotogramas 0, 1, 2, 3 y 5 s. Solo para elegir.
import React from "react";
import { AbsoluteFill } from "remotion";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Escena, type Cam, type O } from "./Escena";
import { COL, pAnillo, proy } from "./escena3d";
const T = "#141B26", AMA = "#FFC83D", ROJO = "#FF5A4F";
type F = { o: O; t: string[]; col?: string; sub: string; foco?: boolean; extra?: (c: Cam) => React.ReactNode };
const aro = (c: Cam, n: string, sube = 0) => { const p = proy(pAnillo(n, sube), c); return { ...p, r: p.m * 0.27 }; };
const Diana: React.FC<{ x: number; y: number; r: number; c?: string }> = ({ x, y, r, c = AMA }) => <g fill="none"><circle cx={x} cy={y} r={r} stroke={T} strokeWidth={24} /><circle cx={x} cy={y} r={r} stroke={c} strokeWidth={12} /></g>;
const Brillo: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <path d={`M${x} ${y - s} Q${x + s * 0.12} ${y - s * 0.12} ${x + s} ${y} Q${x + s * 0.12} ${y + s * 0.12} ${x} ${y + s} Q${x - s * 0.12} ${y + s * 0.12} ${x - s} ${y} Q${x - s * 0.12} ${y - s * 0.12} ${x} ${y - s} Z`} fill="#fff" stroke={T} strokeWidth={5} />;
/** Marcas de goma en la pared, por debajo del apoyo, y polvo: el pie ya va hacia abajo. */
const Derrape: React.FC<{ c: Cam; x: number; y0: number; y1: number; goma?: boolean }> = ({ c, x, y0, y1, goma = true }) => <g>
  {goma && [-0.24, -0.08, 0.1, 0.26].map((d, i) => { const a = proy([x + d, y0 - i * 0.07, 0.02], c), b = proy([x + d * 1.15, y1 + (i % 2) * 0.3, 0.02], c); return <path key={i} d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke="#10252B" strokeWidth={a.m * 0.075} strokeLinecap="round" opacity={0.7} />; })}
  {Array.from({ length: 16 }, (_, i) => { const p = proy([x + 0.6 * Math.sin(i * 2.4), y0 - 0.05 + 0.3 * Math.cos(i * 1.7), 0.55 + (i % 3) * 0.2], c); return <circle key={i} cx={p.x} cy={p.y} r={p.m * (0.1 + (i % 4) * 0.045)} fill="#F7F4EC" opacity={0.42} />; })}
  {Array.from({ length: 7 }, (_, i) => { const p = proy([x + 0.85 * Math.sin(i * 2.1 + 1), y0 - 0.35 - 0.12 * (i % 4), 0.7], c); return <path key={i} d={`M${p.x} ${p.y} l${p.m * 0.07} ${p.m * 0.03} l${-p.m * 0.02} ${p.m * 0.07} l${-p.m * 0.07} ${-p.m * 0.03} Z`} fill="#F7F4EC" stroke={T} strokeWidth={3} />; })}</g>;
const Baja: React.FC<{ x: number; y: number; l: number; c?: string }> = ({ x, y, l, c = ROJO }) => <path d={`M${x - 26} ${y} V${y + l - 70} H${x - 66} L${x} ${y + l} L${x + 66} ${y + l - 70} H${x + 26} V${y} Z`} fill={c} stroke={T} strokeWidth={12} strokeLinejoin="round" />;
/** El peso tira del brazo hacia abajo: flecha a lo largo del antebrazo. */
const Tira: React.FC = () => <g transform="rotate(14 330 1270)"><Baja x={330} y={1270} l={330} /></g>;
/** Golpe seco donde el anillo topa con el reborde. En amarillo: en rojo parece sangre. */
const Clic: React.FC<{ c: Cam; k?: number }> = ({ c, k = 1 }) => { const p = proy([0.235, 0.13, 0.8], c); return <g transform={`translate(${p.x} ${p.y})`}>{[-62, -18, 26].map((a) => <g key={a} transform={`rotate(${a})`}><path d={`M${44 * k} 0 H${112 * k}`} stroke={T} strokeWidth={34 * k} strokeLinecap="round" /><path d={`M${44 * k} 0 H${112 * k}`} stroke={AMA} strokeWidth={17 * k} strokeLinecap="round" /></g>)}</g>; };
const Medidor: React.FC = () => <g transform="translate(150 1400)"><rect x={-10} y={-10} width={800} height={124} rx={62} fill={T} stroke="#fff" strokeWidth={8} /><rect x={22} y={22} width={150} height={60} rx={30} fill={AMA} />{[1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${22 + i * 105} 30 v44`} stroke="#fff" strokeWidth={6} opacity={0.35} />)}<text x={705} y={76} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={72} fill="#fff">? kg</text></g>;
const Cartel: React.FC = () => <g transform="translate(540 1010) rotate(-2)"><rect x={-318} y={-300} width={650} height={690} rx={30} fill="#0B1A20" opacity={0.45} /><rect x={-330} y={-330} width={660} height={690} rx={30} fill="#F4F1EA" stroke={T} strokeWidth={12} />{[[-285, -285], [285, -285], [-285, 315], [285, 315]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={17} fill="#AEB6C0" stroke={T} strokeWidth={6} /><path d={`M${x - 9} ${y - 5} L${x + 9} ${y + 5}`} stroke={T} strokeWidth={5} /></g>)}
  <g transform="translate(0 -60)"><ellipse cx={0} cy={45} rx={112} ry={118} fill="none" stroke={T} strokeWidth={56} /><ellipse cx={0} cy={45} rx={112} ry={118} fill="none" stroke={COL.oro} strokeWidth={34} /><path d="M-78 -28 A112 118 0 0 1 -10 -72" stroke="#FFF1C4" strokeWidth={11} fill="none" strokeLinecap="round" /><circle r={215} cy={30} fill="none" stroke="#D8362B" strokeWidth={40} /><path d="M-150 -122 L150 182" stroke="#D8362B" strokeWidth={40} /></g>
  <text y={300} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={86} fill={T}>SIN ANILLOS</text></g>;
const Cuadro: React.FC<{ f: F }> = ({ f }) => { const c = f.o.cam; return (
  <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", background: T }}>
    <Escena o={f.o}>{() => { const a = f.foco ? aro(c, f.o.mano as string, 0.05) : null; return <>
      {a && <><defs><mask id={`m${f.t[0].length}`}><rect width={1080} height={1920} fill="#fff" /><circle cx={a.x} cy={a.y} r={a.r * 1.05} fill="#000" /></mask></defs><rect width={1080} height={1920} fill="#0A1018" opacity={0.74} mask={`url(#m${f.t[0].length})`} /><Diana x={a.x} y={a.y} r={a.r * 1.05} /></>}{f.extra?.(c)}</>; }}</Escena>
    <div style={{ position: "absolute", top: 215, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 116, lineHeight: 1, color: "#fff", WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill" }}>{f.t.map((x, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.col ?? AMA : "#fff" }}>{x}</div>)}</div>
    <div style={{ position: "absolute", top: 236 + f.t.length * 116, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 58, color: "#fff", background: "rgba(20,27,38,.88)", borderRadius: 18, padding: "10px 30px" }}>{f.sub}</span></div>
  </div>); };
const L0 = { area: 6, luz: [0, 0, 0] }, POV: Cam = { pos: [-0.35, 2.4, 3.0], mira: [-0.4, 0.1, 1.3], fov: 72 };
const pov: O = { cam: POV, mano: "agarra", brazo: [0.5, -0.75, 0.7], apoyo: [-1.35, -5.4], pie: { p: [-1.7, -6.1, 0.6], rx: 10, ry: -30, rz: 12, pierna: [[-2.5, -3.9, 3.0], [-2.3, -1.4, 4.6]] } };
const PROF: Cam = { pos: [0.9, 3.45, 3.3], mira: [0.12, 0.4, 0.62], fov: 29 }, GOLPE: Cam = { pos: [0.9, 3.45, 3.3], mira: [0.14, 0.24, 0.72], fov: 19 }, SALE: Cam = { pos: [2.6, 2.1, 4.3], mira: [-0.2, 0.42, 0.95], fov: 33 };
const roto = [{ p: [-0.02, 0.5, 1.15], rot: [30, 20, 70], col: COL.silicona, arco: [10, 150] }, { p: [0.5, 0.34, 1.3], rot: [-20, 40, -50], col: COL.silicona, arco: [180, 330] }];
const oro = { sube: 0.05, ladea: 14 };
const chispa = (c: Cam, n: string, s = 60) => { const p = proy(pAnillo(n), c); return <Brillo x={p.x - p.m * 0.1} y={p.y + p.m * 0.02} s={s} />; };
export const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · La mano se abre. El anillo, no", d: "peligro · «¿se le va el dedo?»", f: [
    { o: pov, t: ["RESBALAS CON", "EL ANILLO"], sub: "Resbalas con el anillo puesto.", extra: (c) => { const p = proy([-1.05, -6.6, 0.9], c); return <><Derrape c={c} x={-1.45} y0={-5.7} y1={-6} goma={false} /><Baja x={p.x} y={p.y} l={210} /></>; } },
    { o: { cam: { pos: [7.5, 2.2, 8.5], mira: [-0.1, 0.15, 1.2], fov: 30 }, sinCanto: true, apoyo: [-0.1, 0.45], pie: { p: [-0.02, -0.75, 0.62], rx: 24, ry: 5, pierna: [[-0.2, 3.6, 3.9], [-0.1, 6.8, 4.6]] }, area: 8, luz: [0, 0, 0] }, t: ["RESBALAS CON", "EL ANILLO"], sub: "Resbalas con el anillo puesto.", extra: (c) => { const p = proy([0.5, -1.35, 1.7], c); return <><Derrape c={c} x={-0.05} y0={0.12} y1={-0.55} /><Baja x={p.x} y={p.y} l={260} /></>; } },
    { o: { cam: { pos: [1.2, 2.6, 5.6], mira: [-0.05, 0.12, 0.8], fov: 31 }, mano: "abre", brazo: [0.3, -1, 0.35], ...L0 }, t: ["LA MANO", "SE ABRE"], sub: "La mano se te abre." },
    { o: { cam: PROF, mano: "engancha", anillo: oro, ...L0 }, t: ["EL ANILLO,", "NO"], col: ROJO, sub: "El anillo… no.", extra: (c) => <><Clic c={c} /><Tira /></> },
    { o: { cam: GOLPE, mano: "engancha", anillo: oro, ...L0 }, t: ["¿CUÁNTO", "AGUANTA?"], sub: "¿Cuánto aguanta tu dedo?", foco: true, extra: (c) => <><Clic c={c} k={1.3} /><Medidor /></> }] },
  { n: "B · El bueno es el que se rompe", d: "comparación · «¿cuál me pondría?»", f: [
    { o: { cam: PROF, mano: "engancha", anillo: { ...oro, col: COL.silicona }, ...L0 }, t: ["ESTE ANILLO", "SE ROMPE"], sub: "Este anillo se rompe.", extra: (c) => { const a = aro(c, "engancha", 0.05); return <Diana x={a.x} y={a.y} r={a.r * 1.1} />; } },
    { o: { cam: SALE, mano: "libre", anillo: false, sueltos: roto, ...L0 }, t: ["ESTE ANILLO", "SE ROMPE"], sub: "Y tu mano sale entera." },
    { o: { cam: PROF, mano: "engancha", anillo: oro, ...L0 }, t: ["ESTE,", "NO"], col: ROJO, sub: "Este, no.", extra: (c) => { const a = aro(c, "engancha", 0.05); return <Diana x={a.x} y={a.y} r={a.r * 1.1} c={ROJO} />; } },
    { o: { cam: GOLPE, mano: "engancha", anillo: oro, ...L0 }, t: ["ESTE,", "NO"], col: ROJO, sub: "Aquí cede otra cosa.", foco: true },
    { o: { cam: { pos: [0.5, 2.5, 4.4], mira: [0, 0.28, 0.35], fov: 25 }, sinCanto: true, apoyo: [0, 0], apoyoCol: COL.canto, sueltos: [{ p: [-0.2, 0.35, 0.36], col: COL.silicona }, { p: [0.2, 0.35, 0.36] }], area: 3, luz: [0, 0, 0] }, t: ["¿CUÁL TE", "PONDRÍAS?"], sub: "¿Cuál te pondrías para escalar?" }] },
  { n: "C · ¿Te lo quitas?", d: "decisión · «¿qué hago yo?»", f: [
    { o: { cam: { pos: [0.7, 1.0, 8], mira: [-0.15, 0.1, 1], fov: 30 }, mano: "llega", brazo: [0.2, -1, 0.5], ...L0 }, t: ["¿TE LO QUITAS", "PARA ESCALAR?"], sub: "Te acabas de casar.", extra: (c) => chispa(c, "llega", 60) },
    { o: { cam: { pos: [1.0, 3.0, 5.4], mira: [-0.2, 0.2, 0.8], fov: 31 }, mano: "agarra", brazo: [0.25, -1, 0.35], ...L0 }, t: ["¿TE LO QUITAS", "PARA ESCALAR?"], sub: "¿Te lo quitas para escalar?", extra: (c) => chispa(c, "agarra", 50) },
    { o: { cam: { pos: [0, 0, 12], mira: [0, 0, 0], fov: 30 }, sinCanto: true, ...L0 }, t: ["EL CARTEL", "DICE QUE SÍ"], sub: "El cartel dice que sí.", extra: () => <Cartel /> },
    { o: { cam: { pos: [0.6, 2.2, 4.0], mira: [0, 0.3, 0.33], fov: 21 }, sinCanto: true, apoyo: [0, 0], apoyoCol: COL.canto, sueltos: [{ p: [0, 0.35, 0.34] }], area: 3, luz: [0, 0, 0] }, t: ["¿TAN GRAVE", "ES?"], sub: "¿Tan grave es?" },
    { o: pov, t: ["SOLO SI", "RESBALAS"], col: ROJO, sub: "Solo si resbalas.", extra: (c) => <Derrape c={c} x={-1.45} y0={-5.7} y1={-6} goma={false} /> }] },
];
/** `prueba`: escenas sueltas para buscar cámara (`--props`). */
export const HojaAnillo: React.FC<{ prueba?: O[] }> = ({ prueba }) => prueba ? <AbsoluteFill>{prueba.map((o, i) => <div key={i} style={{ position: "absolute", left: (i % 4) * 486, top: Math.floor(i / 4) * 868, width: 482, height: 860, overflow: "hidden" }}><div style={{ transform: "scale(.4463)", transformOrigin: "0 0", position: "relative", width: 1080, height: 1920 }}><Escena o={o} /></div></div>)}</AbsoluteFill> : (
  <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>
    {FILAS.map((r, j) => <React.Fragment key={j}>
      <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AMA, fontSize: 34 }}>· {r.d}</span></div>
      {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div><div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div></div>)}
    </React.Fragment>)}
  </AbsoluteFill>
);
