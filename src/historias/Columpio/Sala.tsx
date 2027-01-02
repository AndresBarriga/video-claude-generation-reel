// E156 · escenas en el rocódromo: él lo intenta a brazos, ella enseña los pasos, los dos fallos de la mano y él lo consigue.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import type { Gesto } from "../Giro/Espalda";
import { Pill, Titulo } from "../Altos/piezas";
import { entre, type Vista } from "../Sexta/comun";
import type { P2, Pos } from "../Sexta/Muneco";
import { mezclaPos } from "../Palanca/fisica";
import { arriba, caeA, camino, dentro, dePie, E2, en, fuera, gesto, META, SG } from "./gesto";
import { angulo, enColumpio, Juego, ParqueFondo } from "./Parque";
import { bucle } from "./Costa";
import { Lona, Nave, Tablero } from "./Roco";
import { AM, Capa, Estela, Gente, Lienzo, Meta, mix, Momento, Paso, Pila, Polvo, pop, RO, Sombra, sv, Tiza, tr, VE } from "./piezas";
type Q = "ella" | "el";
const K = (q: Q) => (q === "ella" ? E2 : 1), V: Vista = { x: -400, y: -300, z: 1.06 }, ALTA: Vista = { x: -400, y: -520, z: 1.5 }, MIRA = -735;
/** Quien escala en el tablero y quien mira desde la lona. */
export const Sala: React.FC<{ q: Q; p: Pos; v: Vista; g?: Gesto; r?: number; otro?: Pos; gOtro?: Gesto; s?: number; h?: number; hx?: number; pie2?: number; sombra?: boolean; children?: React.ReactNode }> = ({ q, p, v, g, r, otro, gOtro, s, h, hx, pie2, sombra = true, children }) => { const f = useCurrentFrame(), o: Q = q === "ella" ? "el" : "ella"; return <Lienzo s={s}><Nave v={v} f={f} /><Capa v={v} q={1}><Tablero k={K(q)} pie2={pie2} sombra={sombra ? <Sombra q={q} p={p} clip="ro-pared" /> : undefined} /><Lona hx={hx} h={h} /><ellipse cx={-300} cy={SG + 20} rx={230} ry={20} fill="#1D3E70" opacity={0.5} />{otro && <><ellipse cx={otro.cad.x + 10} cy={SG + 8} rx={110} ry={14} fill="#1D3E70" opacity={0.6} /><Gente q={o} p={otro} g={gOtro} /></>}<Gente q={q} p={p} g={g} r={r} />{children}</Capa></Lienzo>; };
const meta = (q: Q): P2 => en(K(q), META, 0.03);
/** A brazos: tira, se queda a un palmo y acaba en la lona. */
export const Palmo: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), kq = pal("queda") ?? 45, kp = pal("palmo.") ?? 62, g = f - kp - 9, t = sv(tr(f, 2, kq - 10)), l = sv(tr(f, kq - 5, kq + 7)), corto = arriba(1, 1, 0.45, 0.2);
  const p = g <= 0 ? mezclaPos(mezclaPos(fuera(1, 0.3), dentro(1, Math.sin(f * 2.1) * 3 * t), t), corto, l) : caeA(corto, g, 1, -330), hu = Math.exp(-Math.max(0, g - 13) / 5) * (g > 12 ? 1 : 0);
  const v = entre(entre({ ...V, z: 1.34, y: -440 }, { x: -430, y: -640, z: 1.85 }, sv(tr(f, kq - 6, kp - 2))), { x: -420, y: -190, z: 1.12 }, sv(tr(g, -1, 13)));
  return <AbsoluteFill><Sala q="el" p={p} v={v} g={g > 0 && g < 20 ? "miedo" : "esfuerzo"} r={0.25 + 0.75 * t} otro={dePie(MIRA, E2, { f, nod: g > 8 ? 4 : 30 })} gOtro={g > 2 ? "miedo" : "normal"} h={hu} hx={-330} s={g > 12 && g < 20 ? 10 * (1 - (g - 12) / 8) : 0}><Meta p={meta("el")} o={g < 0 ? tr(f, 2, 10) : 0} z={v.z} /><Tiza x={corto.mD.x} y={corto.mD.y} g={g} /><Polvo x={-330} y={SG} g={g - 12} /></Sala>
    <Pill t="SOLO BRAZOS" x={540} y={1450} k={f < kq ? pop(f, (pal("brazos.") ?? 20) - 2) : 1 - tr(f, kq, kq + 4)} f={RO} tam={96} /><Pill t="A UN PALMO" x={540} y={1450} k={g < 4 ? pop(f, kp - 2) : 1 - tr(g, 4, 9)} f={RO} tam={104} /></AbsoluteFill>; };
/** Partida: el columpio y su cadera hacen lo mismo a la vez. */
export const Sincro: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), kc = pal("cadera") ?? 8, ks = pal("columpio.") ?? 26, N = 46, fase = (x: number) => (1 - Math.cos((x / N) * 2 * Math.PI)) / 2, u = fase(f), a = -17 + 36 * u, c = enColumpio(a, 0, u), e = (x: number) => gesto(E2, 1.75 * fase(x)), p = e(f);
  const vi: Vista = { x: 70 + 0.5 * c.A.x, y: -500, z: 0.84 }, vd: Vista = { x: -330, y: -350, z: 1.22 }, cola = Array.from({ length: 16 }, (_, i) => Math.max(0, f - 15 + i));
  const A = { x: 270 + (c.cadera.x - vi.x) * vi.z, y: 960 + (c.cadera.y - vi.y) * vi.z }, B = { x: 810 + (p.cad.x - vd.x) * vd.z, y: 960 + (p.cad.y - vd.y) * vd.z }, L = sv(tr(f, ks - 2, ks + 8)), lad = (i: number): React.CSSProperties => ({ position: "absolute", inset: 0, clipPath: i ? "inset(0 0 0 546px)" : "inset(0 546px 0 0)" }), ca = Math.abs(Math.sin(f / 5));
  return <AbsoluteFill><div style={lad(0)}><div style={{ position: "absolute", inset: 0, transform: `translateX(${-270 - 540 * (1 - sv(tr(f, 0, 7)))}px)` }}><Lienzo><ParqueFondo v={vi} f={f} /><Capa v={vi} q={1}><Juego a={a} p={c.p} A={c.A} f={f} g="alivio"><Estela z={vi.z} pts={cola.map((x) => enColumpio(-17 + 36 * fase(x), 0, 0).cadera)} late={ca} /></Juego></Capa></Lienzo></div></div>
    <div style={lad(1)}><div style={{ position: "absolute", inset: 0, transform: `translateX(${270 + 540 * (1 - sv(tr(f, 0, 7)))}px)` }}><Sala q="ella" p={p} v={vd} g="normal"><Estela z={vd.z} pts={cola.map((x) => e(x).cad)} late={ca} /></Sala></div></div>
    <div style={{ position: "absolute", left: 534, width: 12, height: 1920, background: "#141B26" }} />
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g fill="none" strokeLinecap="round" strokeDasharray="4 30" strokeDashoffset={-f * 3}>{[["#141B26", 24], ["#fff", 12]].map(([s, w]) => <path key={w} d={`M${A.x} ${A.y} Q540 ${Math.max(A.y, B.y) + 170} ${mix(A.x, B.x, L)} ${mix(A.y, B.y, L)}`} stroke={s as string} strokeWidth={w as number} opacity={L} />)}</g></svg>
    <Pill t="TU CADERA" x={810} y={1450} k={pop(f, kc - 2)} f={AM} c="#141B26" tam={74} /><Pill t="EL COLUMPIO" x={270} y={1450} k={pop(f, ks - 2)} f={AM} c="#141B26" tam={70} /></AbsoluteFill>; };
/** 1 · Un pie más alto que el otro: primer plano de los pies. */
export const Pies: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), k1 = pal("alto") ?? 40, u = sv(tr(f, k1 - 14, k1 - 1)), b = fuera(E2, 0.34), a = { ...en(E2, 0.0, 0.15), a: -28 }, z = { ...b.pI }, pI = { x: mix(a.x + 26, z.x, u) - 60 * Math.sin(Math.PI * u), y: mix(a.y - 6, z.y, u) - 20 * Math.sin(Math.PI * u), a: mix(-20, -28, u) - 16 * Math.sin(Math.PI * u) }, g = f - k1 + 1;
  const v = entre({ x: -95, y: -85, z: 3.3 }, { x: -135, y: -90, z: 2.8 }, sv(tr(f, 0, k1 + 20))), q = en(E2, 0.24, 0.05), lo = en(E2, 0, 0.05);
  return <AbsoluteFill><Sala q="ella" p={{ ...b, pI }} v={v} sombra={false}><Tiza x={q.x - 10} y={q.y + 6} g={g} n={12} e={0.45} c="#F3E9D6" />{g > 0 && <g opacity={sv(g / 7)} strokeLinecap="round" fill="none">{[["#141B26", 15], [VE, 8]].map(([c, w]) => <path key={w} d={`M${lo.x - 205} ${lo.y + 16} V${mix(lo.y + 16, q.y + 4, sv(g / 9))} m-20 19 l20 -19 l20 19 M${lo.x - 232} ${lo.y + 16} h54`} stroke={c as string} strokeWidth={w as number} />)}</g>}</Sala>
    <Paso n={1} t={"UN PIE\nMÁS ALTO"} k={pop(f, 2)} /></AbsoluteFill>; };
/** 2 · Brazos estirados y cadera fuera: la luz de la cadera dibuja el camino. */
export const Dos: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kb = pal("estirados") ?? 24, kc = pal("cadera") ?? 36, t = sv(tr(f, kc - 3, kc + 16)), p0 = fuera(E2, 0.2), b = sv(tr(f, 2, kb)), p = mezclaPos(mezclaPos(p0, fuera(E2, 0.36), b), fuera(E2), t), pts = Array.from({ length: 20 }, (_, i) => mezclaPos(fuera(E2, 0.36), fuera(E2), (t * i) / 19).cad);
  const v = entre({ x: -360, y: -470, z: 1.95 }, { x: -360, y: -330, z: 1.42 }, sv(tr(f, kc - 8, kc + 8)));
  return <AbsoluteFill><Sala q="ella" p={p} v={v} otro={dePie(MIRA, 1, { f, nod: 22 })}><Estela pts={t > 0.02 ? pts : [p.cad]} z={v.z} o={tr(f, kc - 8, kc)} /></Sala><Paso n={2} t={"BRAZOS LARGOS,\nCADERA FUERA"} k={pop(f, 2)} />{void d}</AbsoluteFill>; };
/** 3 · De golpe: adentro y piernas, todo seguido. Primero a cámara lenta cerca; luego el camino completo de la cadera. */
export const Tres: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kc = pal("cadera") ?? 30, ke = pal("empuja") ?? 55, kp = pal("piernas.") ?? 75, u = f < kc - 2 ? 0.05 * Math.sin(f / 5) ** 2 : f < ke ? sv(tr(f, kc - 2, kc + 12)) : 1 + 0.93 * sv(tr(f, ke, kp + 12)), p = gesto(E2, u), fuerza = tr(f, ke - 2, ke + 8);
  const v = entre(entre({ x: -360, y: -330, z: 1.42 }, { x: -270, y: -270, z: 1.8 }, sv(tr(f, 2, kc + 10))), { x: -380, y: -430, z: 1.24 }, sv(tr(f, ke + 2, kp + 10)));
  const musl = [p.pI, p.pD].map((q) => ({ x: (q.x + p.cad.x) / 2, y: (q.y + p.cad.y) / 2 }));
  return <AbsoluteFill><Sala q="ella" p={p} v={v} g={u > 0.2 ? "esfuerzo" : "normal"} otro={dePie(MIRA, 1, { f, nod: 30 })} gOtro="normal" s={f > kc + 8 && f < kc + 14 ? 5 : 0}>
      {fuerza > 0 && musl.slice(0, 1).map((m, i) => <g key={i} opacity={fuerza} stroke={AM} strokeWidth={13 / v.z} strokeLinecap="round">{[150, 180, 210].map((a) => { const r = (a * Math.PI) / 180, q = 70 + 10 * Math.sin(f / 2); return <path key={a} d={`M${m.x + Math.cos(r) * q} ${m.y - Math.sin(r) * q} l${Math.cos(r) * 46} ${-Math.sin(r) * 46}`} />; })}</g>)}
      <Estela pts={u > 0.1 ? camino(E2, 0, u) : [p.cad]} z={v.z} /></Sala>
    <Paso n={3} t={f < ke ? "DE GOLPE,\nADENTRO" : "Y EMPUJA\nCON LAS PIERNAS"} k={pop(f, 2)} c={f < ke ? AM : VE} />{void d}</AbsoluteFill>; };
/** Rebotar tres veces solo vacía los brazos. */
export const Rebota: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), kr = pal("rebotar") ?? 30, kc = pal("cansa.") ?? 55, n = tr(f, 2, kc + 4) * 3, u = (0.85 * (1 - Math.cos(n * 2 * Math.PI))) / 2, r = sv(tr(f, 10, kc)), v = entre({ x: -380, y: -400, z: 1.3 }, { x: -430, y: -470, z: 1.75 }, sv(tr(f, kr, kc + 4))), p = gesto(1, u);
  return <AbsoluteFill><Sala q="el" p={{ ...p, cad: { x: p.cad.x + Math.sin(f * 2.2) * 4 * r, y: p.cad.y } }} v={v} g={f > kc ? "miedo" : "esfuerzo"} r={r} otro={dePie(MIRA, E2, { f })}>{r > 0.5 && [0, 1, 2].map((i) => { const t = (f * 1.4 + i * 9) % 26; return <path key={i} d={`M${p.cad.x - 150 - i * 34 - t * 3} ${p.cad.y - 250 - i * 20 + t * t * 0.22} q-13 20 0 27 q13 -7 0 -27 Z`} fill="#BFE8FF" stroke="#141B26" strokeWidth={4} />; })}</Sala>
    <Pila v={1 - 0.88 * (Math.floor(n) + sv((n % 1) * 1.4)) / 3} k={pop(f, 3)} /></AbsoluteFill>; };
/** Dos fallos rápidos: suelta pronto y no llega; suelta tarde y ya va para abajo. */
export const Fallos: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), k2 = (pal("Después,") ?? 45) - 2, b = f >= k2, h = b ? f - k2 : f, ks = b ? 22 : 17, corto = arriba(1, 1, 0.1, 0.34), alto = arriba(1, 0), bajo = arriba(1, 0.75, 0.25, 0.16);
  const p = b ? (h < 9 ? mezclaPos(dentro(1), alto, sv(h / 9)) : h < ks ? mezclaPos(alto, bajo, sv((h - 10) / 11)) : caeA(bajo, h - ks, 1, -330)) : h < 3 ? mezclaPos(fuera(1, 0.45), dentro(1), sv(h / 3)) : h < ks ? mezclaPos(dentro(1), corto, sv((h - 3) / 9)) : caeA(corto, h - ks, 1, -350), g = h - ks, v: Vista = entre({ x: -400, y: -440, z: 1.42 }, { x: -410, y: -230, z: 1.16 }, sv(tr(g, 0, 12)));
  return <AbsoluteFill><Sala q="el" p={p} v={v} g={g > 0 ? "miedo" : "esfuerzo"} r={0.4} otro={dePie(MIRA, E2, { f, nod: g > 6 ? 6 : 30 })} gOtro={g > 2 ? "miedo" : "normal"} h={g > 12 ? Math.exp(-(g - 13) / 5) : 0} hx={b ? -330 : -350} s={g > 12 && g < 18 ? 9 : 0}><Tiza x={b ? bajo.mD.x : corto.mD.x} y={b ? bajo.mD.y : corto.mD.y} g={g} n={14} /><Polvo x={b ? -330 : -350} y={SG} g={g - 12} /></Sala>
    <Momento u={b ? mix(0.5, 0.86, sv((h - 8) / 12)) : mix(0.04, 0.17, sv(h / 8))} k={1} /></AbsoluteFill>; };
/** Ahora él, a velocidad real. */
export const Ahora: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), k0 = (pal("él.") ?? 10) + 4, a = tr(f, k0, k0 + 16), u = f < k0 + 19 ? 0 : f < k0 + 26 ? tr(f, k0 + 19, k0 + 26) : f < k0 + 34 ? 1 + tr(f, k0 + 26, k0 + 34) : 2 + tr(f, k0 + 33, k0 + 39), p = u <= 0 ? fuera(1, mix(0.3, 0.58, sv(a))) : gesto(1, u), g = f - k0 - 39, rec = g > 0 ? 18 * Math.exp(-g / 5) * Math.sin(g / 2) : 0;
  const v = entre(entre({ ...V, y: -400, z: 1.2 }, { x: -370, y: -440, z: 1.45 }, sv(tr(f, 0, k0 + 18))), { x: -420, y: -500, z: 1.3 }, sv(tr(f, k0 + 20, k0 + 38))), q = meta("el");
  return <AbsoluteFill><Sala q="el" p={{ ...p, cad: { x: p.cad.x + rec, y: p.cad.y }, pD: { ...p.pD, x: p.pD.x + rec * 3 } }} v={v} g={g > 0 ? "alivio" : "esfuerzo"} r={0.15} otro={dePie(MIRA, E2, { f, alza: sv(tr(g, 1, 8)) })} gOtro={g > 0 ? "alivio" : "normal"} s={g > 0 && g < 6 ? 8 : 0}><Estela pts={u > 0.1 ? camino(1, 0, Math.min(2, u)) : [p.cad]} z={v.z} o={1 - tr(g, 2, 10)} /><Meta p={q} o={g > 0 ? 0 : 1} z={v.z} /><Tiza x={q.x} y={q.y} g={g} n={30} e={1.4} /></Sala>
    <Pill t="¡LLEGA!" x={540} y={1450} k={pop(g, 2)} f={VE} c="#141B26" tam={120} /></AbsoluteFill>; };
/** Cuelga contento, ella lo celebra; el mar entra por abajo y enlaza con el principio. */
export const Cierre: React.FC<P> = ({ pal, d }) => { const f = useCurrentFrame(), w = sv(tr(f, d - 11, d - 2)), p = arriba(1, 1), b = Math.sin(f / 8), v = entre({ x: -420, y: -500, z: 1.3 }, { x: -520, y: -330, z: 1.02 }, sv(f / (d - 12)));
  return <AbsoluteFill><div style={{ position: "absolute", inset: 0, transform: `translateY(${-w * 500}px)` }}><Sala q="el" p={{ ...p, nod: 26 - 22 * sv(tr(f, 6, 18)), pD: { ...p.pD, x: p.pD.x + 18 * b }, mI: f > 14 ? { x: p.cad.x - 90 + 26 * Math.sin(f / 3), y: p.cad.y - 330, a: -24, ag: 0.1 } : p.mI }} v={v} g="alivio" otro={dePie(MIRA, E2, { f: f * 3, alza: 1 - sv(tr(f, 30, 44)) })} gOtro="alivio" /><Titulo y={230} tam={92} l={[{ t: "MÁNDASELO A QUIEN", k: pop(f, 0) }, { t: "LO ARREGLA TODO", k: pop(f, (pal("quien") ?? 12) + 2) }, { t: "TIRANDO", k: pop(f, (pal("tirando.") ?? 45) - 3), c: AM }]} /></div>{w > 0 && bucle(w)}</AbsoluteFill>; };
