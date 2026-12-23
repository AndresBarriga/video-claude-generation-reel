// E128 «La culpa es de un árbol». Un solo mundo 3D (pared ↔ croquis) y una cámara con claves atadas a las palabras de la voz.
import React from "react";
import { AbsoluteFill, Audio, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { Datos } from "../../tipos";
import { Subtitulos } from "../../Subtitulos";
import { Grano } from "../../piezas/Grano";
import { Sonidos } from "../../Sonidos";
import { fuenteTitulo } from "../../tema";
import { Pared, type Cam, type Ola } from "./Pared";
import { ARBOL, BARRIGA, BASES, D, proy, via } from "./malla";
import { AMBAR, Arbol, atascada, Cuerda, DE_PIE, El, Ella, Ficha, Plaquetas, ROJO, subiendo, T, Titulo, VERDE, type V } from "./actores";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-zñ0-9]/g, "");
const cl = (v: number) => Math.max(0, Math.min(1, v)), sv = (t: number) => { const x = cl(t); return x * x * (3 - 2 * x); };
/** 0→1 desde el fotograma `a` durante `d`. */
const sube = (f: number, a: number, d = 9) => sv((f - a) / d);
type K = { f: number; c: Cam; d?: number };
/** Cámara: cada clave empieza a moverse en `f` y tarda `d` fotogramas; entre claves, empuja despacio hacia su objetivo. */
const camara = (f: number, ks: K[]): Cam => {
  const mezcla = (a: Cam, b: Cam, t: number): Cam => ({ pos: a.pos.map((v, i) => v + (b.pos[i] - v) * t), mira: a.mira.map((v, i) => v + (b.mira[i] - v) * t) });
  const deriva = (k: K): Cam => { const t = Math.max(0, f - k.f) * 0.00055; return { mira: k.c.mira, pos: k.c.pos.map((v, i) => v + (k.c.mira[i] - v) * t) }; };
  let c = deriva(ks[0]); for (const k of ks.slice(1)) if (f >= k.f) c = mezcla(c, deriva(k), k.d === 0 ? 1 : sv((f - k.f) / (k.d ?? 24)));
  return c;
};
const X1 = via(1, 8.2), Y1 = 8.2;
const CERCA: Cam = { pos: [X1 + 2.1, 5.7, 12.2], mira: [X1 + .05, 8.35, .5] };
const SONRISA = (x: number) => BARRIGA[1] + .25 + BARRIGA[4] * (x - BARRIGA[0]) ** 2;
/** La sonrisa del croquis en pantalla, sobre la roca (dx = −D en el sector sin barriga). */
const sonrisa = (c: V, dx: number, dz = .3) => { const pt = (x: number, y: number) => { const q = proy(x + dx, y, dz, c.cam, c.o); return `${q.x.toFixed(1)} ${q.y.toFixed(1)}`; }, w = 1.75, x0 = BARRIGA[0]; let d = ""; for (let i = 0; i <= 24; i++) { const x = x0 - w + (2 * w * i) / 24; d += (i ? " L" : "M") + pt(x, SONRISA(x)); } for (let i = 1; i < 8; i++) { const x = x0 - w + (2 * w * i) / 8; d += ` M${pt(x, SONRISA(x))} L${pt(x, SONRISA(x) + .85)}`; } return d; };
const Visto: React.FC<{ x: number; y: number; k: number; mal?: boolean }> = ({ x, y, k, mal }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k * (1 + .25 * Math.sin(Math.PI * k))})`} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle r={56} fill={mal ? ROJO : VERDE} stroke={T} strokeWidth={10} /><path d={mal ? "M-20 -20 L20 20 M20 -20 L-20 20" : "M-26 2 L-7 22 L27 -20"} stroke={mal ? "#fff" : T} strokeWidth={16} /></g>;
/** Panel del juego: una ventana al mismo mundo. */
const Ventana: React.FC<{ x: number; k: number; t: string; cam: Cam; o: Ola; children?: React.ReactNode }> = ({ x, k, t, cam, o, children }) => <div style={{ position: "absolute", left: x, top: 470 + 60 * (1 - k), width: 500, height: 960, borderRadius: 30, overflow: "hidden", border: `9px solid ${T}`, boxSizing: "border-box", opacity: Math.min(1, k * 1.6) }}><div style={{ position: "absolute", left: -299, top: -489 }}><div style={{ position: "relative", width: 1080, height: 1920 }}><Pared cam={cam} o={o} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg></div></div><div style={{ position: "absolute", top: 0, left: 0, right: 0, padding: "12px 0", textAlign: "center", background: T, color: "#fff", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 54 }}>{t}</div></div>;

const Mundo: React.FC<{ datos: Datos }> = ({ datos }) => {
  const f = useCurrentFrame(), { fps, durationInFrames: N } = useVideoConfig(), E = datos.escenas;
  const ini = (v: string) => Math.round((E.find((e) => e.visual === v)?.inicio ?? 0) * fps);
  /** Fotograma en que se dice la palabra `w` (aparición n) en la escena v. */
  const w = (v: string, p: string, n = 0) => { const i = E.findIndex((e) => e.visual === v), a = E[i].inicio ?? 0, b = E[i + 1]?.inicio ?? datos.duracion, q = datos.palabras.filter((x) => x.start >= a - .01 && x.start < b && norm(x.w) === norm(p))[n]; return Math.round((q?.start ?? a) * fps); };
  const g = { bajar: w("gancho", "bajar"), mat: w("gancho", "material"), todo: w("gancho", "Todo"), arbol: w("gancho", "árbol") };
  const q = { ini: ini("croquis"), claro: w("croquis", "clarísimo"), arbol: w("croquis", "árbol"), seg: w("croquis", "segunda") };
  const p = { ini: ini("pared"), roca: w("pared", "roca"), chapas: w("pared", "chapas"), desde: w("pared", "Desde"), una: w("pared", "una"), dos: w("pared", "dos"), arriba: w("pared", "arriba") };
  const j = { ini: ini("juego"), pared: w("juego", "pared"), lo: w("juego", "Lo") };
  const s = { ini: ini("pista"), asi: w("pista", "Así"), des: w("pista", "desplome"), una: w("pista", "una"), roca: w("pista", "roca") };
  const r = { ini: ini("giro"), barriga: w("giro", "barriga"), equi: w("giro", "equivocó"), arbol: w("giro", "árbol"), bueno: w("giro", "bueno"), otro: w("giro", "otro") };
  const a = { ini: ini("pago"), arbol: w("pago", "Árbol"), barriga: w("pago", "barriga"), seg: w("pago", "segunda"), esa: w("pago", "Esa") };
  const z = { ini: ini("cierre"), arbol: w("cierre", "árbol"), roca: w("cierre", "roca"), man: w("cierre", "Mándaselo"), es: w("cierre", "es") };

  const cam = camara(f, [
    { f: 0, c: CERCA }, { f: g.bajar - 4, c: { pos: [-6.3, 3.6, 31], mira: [-6.6, 4.9, .5] }, d: 26 }, { f: g.mat - 8, c: { pos: [-5, 5, 15], mira: [-5.8, 7, .5] }, d: 24 }, { f: g.todo + 4, c: { pos: [-10, 2.4, 20], mira: [-10.9, 3.9, .8] }, d: 26 },
    { f: q.ini + 6, c: { pos: [-7.6, 6, 38.5], mira: [-7.6, 6, 0] }, d: 34 }, { f: p.roca - 12, c: { pos: [-6, 3.7, 37], mira: [-7.5, 5.9, .5] }, d: 50 }, { f: p.arriba - 8, c: { pos: [-4.8, 3.2, 21], mira: [-5.9, 4.3, .5] }, d: 34 },
    { f: s.ini, c: { pos: [6.3, 9.4, 15], mira: [6.3, 9.4, 0] }, d: 0 }, { f: s.una - 8, c: { pos: [10, 5.6, 18.5], mira: [6.3, 9.2, .9] }, d: 40 },
    { f: r.ini, c: { pos: [X1 + 2.2, 6, 16.5], mira: [X1 + .1, 9, .5] }, d: 0 }, { f: r.equi - 6, c: { pos: [-2.2, 6.4, 77], mira: [-2.5, 6.9, .5] }, d: 26 }, { f: a.ini - 8, c: { pos: [5.2, 4, 39], mira: [4.15, 6.4, .5] }, d: 26 },
    { f: a.esa, c: { pos: [5.4, 4.3, 35], mira: [4.5, 6.7, .5] }, d: 40 }, { f: z.man - 10, c: CERCA, d: 34 },
  ]);
  const base = { x: -7.6, y: 0 }, tr = { x: ARBOL, y: 2 };
  const o: Ola = f < q.ini + 2 ? { ...tr, r: 90 } : f < p.roca - 10 ? { ...tr, r: 26 * (1 - sube(f, q.ini + 2, 34)) } : f < s.ini ? { ...base, r: 32 * sube(f, p.roca - 10, 46) } : f < r.ini ? { x: BARRIGA[0], y: 10.2, r: 34 * Math.pow(cl((f - s.una + 4) / 62), 1.6) } : { ...tr, r: 90 };
  const c: V = { cam, o };

  // ella: atascada en el gancho, el giro y el cierre; mismo ciclo contado desde el final para que el último fotograma sea el F0
  const fase = f >= r.ini ? f - N : f, ciclo = 46, u = (((fase % ciclo) + ciclo) % ciclo) / ciclo, busca = u < .42 ? sv(u / .42) : u < .55 ? 1 : 1 - sv((u - .55) / .3), resbala = u > .5 && u < .95 ? Math.sin(((u - .5) / .45) * Math.PI) : 0;
  const pega = f < q.ini + 30 || f >= r.ini, dy = -34 * busca + 14 * resbala, op1 = f < q.ini ? 1 : f < r.ini ? 1 - sube(f, q.ini + 6, 14) : 1;
  const escala = f >= p.desde - 14 && f < j.ini, h = 1.05 + 2.3 * cl((f - p.arriba) / 62), op2 = sube(f, p.desde - 14, 10);
  const h2 = 1.9 + 3.1 * cl((f - a.esa) / (z.man - a.esa)), late = (w0: number) => 1 + .3 * Math.sin(Math.PI * cl((f - w0) / 14));
  const luz = (v: number) => f < p.ini || f >= j.ini ? (v === 4 && f >= a.ini ? cl((f - a.seg + 2) / 16) : 0) : v === 0 ? cl((f - p.una + 2) / 12) * (1 - .55 * sube(f, p.dos, 8)) : v === 1 ? cl((f - p.dos + 2) / 12) : 0;
  const pop = (v: number, i: number) => f < p.chapas - 6 || f > p.chapas + 60 ? 0 : Math.sin(Math.PI * cl((f - p.chapas + 6 - (v % 3) * 5 - i * 2) / 12));
  const en = (x: number, y: number, dz = .4) => proy(x, y, dz, cam, o), arb = (n: number) => en(ARBOL + n * D, 4), pie = (v: number, y = 1.2) => en(via(v, y), y);
  const juego = f >= j.ini && f < s.ini, papelFin = f >= q.ini && f < p.ini + 20, vaiven = 2.2 * Math.sin(f / 9) * (f > g.todo && f < q.ini ? 1 : .35);
  const pj: Cam = { pos: [-8.15, 5.7, 71], mira: [-8.15, 5.7, 0] }, pc: Cam = { pos: [-8.15 + D, 5.7, 71], mira: [-8.15 + D, 5.7, 0] }, vj: V = { cam: pj, o: { ...tr, r: 90 } }, queda = cl((f - j.lo - 8) / Math.max(1, s.ini - j.lo - 10));
  const viaDib = (v: number, k: number) => { let d = ""; const n = Math.round(46 * k); for (let i = 0; i <= n; i++) { const y = .4 + (15 * i) / 46, t = en(via(v, y), y, .12); d += `${i ? "L" : "M"}${t.x.toFixed(1)} ${t.y.toFixed(1)} `; } return d; };

  if (juego) return (
    <AbsoluteFill style={{ background: "#E9D3AE" }}>
      <Ventana x={30} k={sube(f, j.ini, 9)} t="CROQUIS" cam={pc} o={{ ...tr, r: 0 }} />
      <Ventana x={550} k={sube(f, j.ini + 16, 9)} t="PARED" cam={pj} o={vj.o}><Plaquetas c={vj} /><Arbol n={0} c={vj} mueve={vaiven} /></Ventana>
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: sube(f, j.lo, 8) }}><rect x={140} y={1476} width={800} height={52} rx={26} fill={T} /><rect x={150} y={1486} width={780 * (1 - queda)} height={32} rx={16} fill={AMBAR} /></svg>
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <Pared cam={cam} o={o} />
      <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <Plaquetas c={c} luz={luz} pop={pop} />
        {f >= a.ini - 2 && f < z.man + 16 && <><path d={viaDib(4, sube(f, a.seg, 24))} fill="none" stroke={T} strokeWidth={24} strokeLinecap="round" /><path d={viaDib(4, sube(f, a.seg, 24))} fill="none" stroke={VERDE} strokeWidth={13} strokeLinecap="round" /></>}
        <Arbol n={0} c={c} mueve={vaiven} halo={f > g.arbol - 4 && f < q.ini + 10 ? sube(f, g.arbol - 4) : f >= p.desde && f < j.ini ? sube(f, p.desde) * (1 - sube(f, p.arriba, 10)) : f >= r.arbol && f < a.ini + 20 ? sube(f, r.arbol) : 0} tono={f >= r.ini ? ROJO : AMBAR} />
        <Arbol n={1} c={c} mueve={vaiven} halo={f >= r.bueno && f < a.ini ? sube(f, r.bueno) : f >= a.ini && f < z.man ? 1 : 0} tono={VERDE} />
        {pega && <><El v={1} c={c} op={op1} /><Cuerda v={1} n={3} y={Y1} dy={dy} c={c} op={op1} marca={f >= g.mat - 2 && f < g.todo + 14 ? (f - g.mat + 2) / 30 : 0} /><Ella v={1} y={Y1} c={c} p={atascada(busca, resbala)} g={resbala > .35 ? "miedo" : "esfuerzo"} agarres op={op1} /></>}
        {escala && (f < p.arriba - 2 ? <Ella v={1} y={0} c={c} p={DE_PIE} g="alivio" suelo op={op2} /> : <><El v={1} c={c} op={sube(f, p.arriba - 2, 6)} /><Cuerda v={1} n={h > 2.35 ? 1 : 0} y={h} c={c} /><Ella v={1} y={h} c={c} p={subiendo(h)} g="alivio" /></>)}
        {f >= a.esa - 4 && f < z.man + 14 && <g opacity={sube(f, a.esa - 4, 8)}><El v={4} c={c} /><Cuerda v={4} n={h2 > 4.5 ? 2 : h2 > 2.35 ? 1 : 0} y={h2} c={c} /><Ella v={4} y={h2} c={c} p={subiendo(h2)} g="alivio" /></g>}
        {f >= g.mat - 2 && f < g.todo + 10 && (() => { const t = en(via(1, 6.7), 6.7); return <Ficha x={t.x + 300} y={t.y + 60} t="SE QUEDA" k={sube(f, g.mat + 4) * (1 - sube(f, g.todo, 8))} tam={70} />; })()}
        {papelFin && (() => { const t = en(BASES[1], -1.45, 0), k = sube(f, q.claro - 2, 16); return <ellipse cx={t.x} cy={t.y} rx={190} ry={78} fill="none" stroke={ROJO} strokeWidth={13} strokeLinecap="round" strokeDasharray={`${880 * k} 1000`} transform={`rotate(-4 ${t.x} ${t.y})`} opacity={k <= 0 ? 0 : 1 - sube(f, p.ini, 10)} />; })()}
        {papelFin && <><circle cx={arb(0).x} cy={arb(0).y} r={190} fill="none" stroke={AMBAR} strokeWidth={18} strokeDasharray={`${1200 * sube(f, q.arbol - 2, 14)} 1300`} opacity={1 - sube(f, p.ini, 12)} />{[0, 1].map((v) => <Ficha key={v} x={pie(v, 2.6 + 1.2).x} y={pie(v, 1.35).y} t={String(v + 1)} c={v ? AMBAR : "#fff"} k={sube(f, q.seg - 12 + v * 12, 7) * (1 - sube(f, p.ini, 12))} />)}</>}
        {f >= p.una - 4 && f < j.ini && [0, 1].map((v) => <Ficha key={v} x={pie(v).x} y={pie(v, 3.6).y} t={String(v + 1)} c={v ? AMBAR : "#fff"} k={sube(f, v ? p.dos - 3 : p.una - 3, 7) * (1 - sube(f, p.arriba - 4, 8))} />)}
        {f >= s.des - 2 && f < r.ini && <Ficha x={en(BARRIGA[0], 9.2, .6).x} y={1330} t="DESPLOME" c="#fff" k={sube(f, s.des) * (1 - sube(f, s.una - 6, 8))} tam={92} />}
        {f >= s.una + 14 && f < r.ini && <path d={sonrisa(c, 0, .5)} stroke={AMBAR} strokeWidth={20} fill="none" strokeLinecap="round" opacity={sube(f, s.una + 14, 14)} />}
        {f >= r.ini && f < r.equi + 8 && <g opacity={sube(f, r.ini + 2) * (1 - sube(f, r.equi - 6, 9))}><path d={sonrisa(c, -D)} stroke={T} strokeWidth={30} fill="none" strokeLinecap="round" /><path d={sonrisa(c, -D)} stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeDasharray="30 26" /></g>}
        {f >= r.ini && f < r.equi + 8 && <Visto x={en(BARRIGA[0] - D, 10.25).x} y={en(BARRIGA[0] - D, 10.25).y} k={sube(f, r.barriga - 2) * (1 - sube(f, r.equi - 6, 8))} mal />}
        {f >= r.bueno && f < z.man + 14 && <path d={sonrisa(c, 0)} stroke={f >= a.barriga && f < z.man ? VERDE : AMBAR} strokeWidth={cam.pos[2] > 55 ? 9 : 12} fill="none" strokeLinecap="round" opacity={sube(f, r.bueno)} />}
        {f >= r.arbol - 2 && f < a.ini + 12 && <g opacity={1 - sube(f, a.ini - 8, 9)}><Visto x={arb(0).x} y={arb(0).y} k={1.15 * sube(f, r.arbol, 7)} mal /><Ficha x={Math.max(205, arb(0).x)} y={en(ARBOL, 0).y + 90} t="ESTE NO" c={ROJO} k={sube(f, r.arbol + 3, 7)} tam={62} /><Visto x={arb(1).x} y={arb(1).y} k={1.15 * sube(f, r.bueno, 7)} /><Ficha x={arb(1).x} y={en(ARBOL + D, 0).y + 90} t="ESTE SÍ" c={VERDE} k={sube(f, r.bueno + 3, 7)} tam={62} /></g>}
        {f >= a.ini && f < z.man + 12 && <g opacity={1 - sube(f, z.man - 8, 10)}><Visto x={arb(1).x} y={arb(1).y} k={sube(f, a.arbol - 1, 7) * late(z.arbol)} /><Visto x={en(BARRIGA[0], 10.5).x} y={en(BARRIGA[0], 10.5).y} k={sube(f, a.barriga - 1, 7) * late(z.roca)} /><Ficha x={pie(3).x} y={pie(3, 3.4).y} t="1" c="#fff" k={sube(f, a.seg - 12, 6) * (1 - sube(f, a.esa - 6, 7))} /><Ficha x={pie(4).x} y={pie(4, 3.4).y} t="2" c={VERDE} k={sube(f, a.seg - 2, 6) * (1 - sube(f, a.esa - 6, 7))} /></g>}
      </svg>
      <Titulo t={["VÍA", "EQUIVOCADA"]} y={1290} k={1 - sube(f, g.bajar - 6, 8)} col={ROJO} tam={126} />
      <Titulo t={["¿UN ÁRBOL?"]} y={1330} k={sube(f, g.arbol + 4) * (1 - sube(f, q.ini - 2, 8))} />
      <Titulo t={["MÁNDASELO", "a quien siempre dice", "«es esta, seguro»"]} y={1275} k={sube(f, z.man - 2)} tam={86} />
    </AbsoluteFill>
  );
};
export const Croquis: React.FC<{ datos: Datos }> = ({ datos }) => { const n = datos.escenas.length, cierre = datos.escenas[n - 1], man = datos.palabras.find((q) => q.start >= (cierre.inicio ?? 0) && norm(q.w) === "mandaselo")?.start ?? 1e9; return (
  <AbsoluteFill style={{ background: "#EFE4CE" }}>
    {datos.voz && <Audio src={staticFile(datos.voz)} />}
    <Sonidos datos={datos} />
    <Mundo datos={datos} />
    <Grano />
    <Subtitulos palabras={datos.palabras.filter((q) => q.start < man - .01)} acento="#fff" estilo="arriba" claves={datos.escenas.flatMap((e) => e.claves ?? [])} />
  </AbsoluteFill>
); };
