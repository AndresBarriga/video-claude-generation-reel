// E152 · gancho al límite → rebobina → «míralo otra vez» (el espectador busca la diferencia).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { mix, sv, tr } from "../Altos/piezas";
import { Cam, entre, Pill, pop, Titulo, type Vista } from "../Sexta/comun";
import { T } from "../Sexta/mundo";
import { agarrado, colgado, dist, LAR, mezclaPos, tiron, W } from "./fisica";
import { Medidor } from "./Hud";
import { Cordada, Fondo, Roca, Suelo, Tira, VE, AM, RO } from "./Mundo";
export const CERCANO: Vista = { x: -400, y: -415, z: 2.05 }, CUERPO: Vista = { x: -330, y: -205, z: 1.28 };
export const tiembla = (f: number, a: number) => (Math.sin(f * 2.1) + 0.6 * Math.sin(f * 3.7)) * a;
export const Plano: React.FC<{ v: Vista; s?: number; children?: React.ReactNode }> = ({ v, s = 0, children }) => { const f = useCurrentFrame(); return <Cam v={v} s={s} f={f}><Fondo px={(v.x + 330) * 0.3} /><Roca /><Suelo />{children}</Cam>; };
/** Rayas y flechas de rebobinado durante los primeros `n` fotogramas. */
export const Rebobina: React.FC<{ f: number; n: number }> = ({ f, n }) => f >= n ? null : <><AbsoluteFill style={{ background: `repeating-linear-gradient(0deg, rgba(255,255,255,.2) 0 5px, transparent 5px ${30 + (f % 3) * 9}px)` }} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(${590 - (f % 8) * 3} 620)`} fill="#fff" stroke={T} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke"><path d="M0 -64 V64 L-92 0 Z M100 -64 V64 L8 0 Z" /></g></svg></>;
/** F0 y final del vídeo: el mismo cuadro. */
export const Limite: React.FC<{ f: number; v?: Vista }> = ({ f, v = CERCANO }) => { const kg = 34 + 0.35 * sv(f / 40), ab = Math.abs(Math.sin(f / 5)) * 0.9 + 0.3; return <>
  <Plano v={v} s={1.5}><Cordada p={agarrado(dist(kg), { ag: 0.82 - 0.1 * ab, ab, v: tiembla(f, 2.2) })} g="esfuerzo" r={1} /><Tira kg={34} z={v.z} />{[0, 1, 2, 3, 4].map((i) => { const u = ((f + i * 7) % 34) / 34, o = W(LAR - 0.03, 0.02); return <path key={i} d="M-6 -4 L5 -7 L8 3 L-2 7 Z" fill={i % 2 ? "#fff" : "#E0A870"} transform={`translate(${o.x - 4 + (i - 2) * 7 * (1 + u)} ${o.y + 14 + 420 * u * u}) rotate(${u * 300 + i * 60}) scale(${0.9 - 0.1 * i})`} opacity={1 - u} />; })}</Plano><Medidor kg={34} late={Math.sin(f * 1.3) * 0.8} /></>; };
export const Abre: React.FC<P> = ({ d }) => { const f = useCurrentFrame(), t = sv(f / d); return <AbsoluteFill>
  <Limite f={f} v={{ ...CERCANO, z: CERCANO.z * (1 + 0.07 * t), y: CERCANO.y - 6 * t }} />
  <Titulo y={262} tam={128} l={[{ t: "UN KILO MÁS", k: 1, c: AM }, { t: "Y SE SUELTA", k: 1 }]} />
</AbsoluteFill>; };
const Hecho: React.FC<{ t: string; k: number; y: number }> = ({ t, k, y }) => k <= 0 ? null : <div style={{ position: "absolute", left: 90, top: y, display: "flex", alignItems: "center", gap: 22, transform: `scale(${k})`, transformOrigin: "left center", background: T, borderRadius: 50, padding: "10px 38px 12px 12px" }}><svg width={76} height={76} viewBox="0 0 76 76"><circle cx={38} cy={38} r={38} fill={VE} /><path d="M20 39 L33 52 L56 25" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg><span style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 60, color: "#fff" }}>{t}</span></div>;
/** Rebobina: 34 → 26, y las dos cosas que no han cambiado. */
export const Antes: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), t = sv(tr(f, 3, 24)), d = mix(dist(34), dist(26), t), k1 = pal("peso.") ?? 80, k2 = pal("presa.") ?? 110, reb = f > 1 && f < 27;
  const c1 = k1 - 16, c2 = k2 - 20, m = W(LAR), b = agarrado(d).cad, corte: Vista | null = f >= c2 ? { x: m.x - 20, y: m.y + 60, z: 4.1 - 0.5 * sv((f - c2) / 30) } : f >= c1 ? { x: b.x - 40, y: b.y - 105, z: 2.0 + 0.16 * sv((f - c1) / 40) } : null;
  return <AbsoluteFill><Plano v={corte ?? entre(CERCANO, { x: -385, y: -385, z: 1.7 }, sv(tr(f, 3, 30)))}><Cordada p={agarrado(d, { ag: 1, v: reb ? tiembla(f, 3) : Math.sin(f / 11) * 2 })} g={t > 0.8 ? "normal" : "esfuerzo"} r={1 - t} />{!corte && <Tira kg={tiron(d)} z={1.9} />}</Plano>
    {reb && <><AbsoluteFill style={{ background: `repeating-linear-gradient(0deg, rgba(255,255,255,.2) 0 5px, transparent 5px ${30 + (f % 3) * 9}px)` }} /><svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(${840 - (f % 8) * 3} 560)`} fill="#fff" stroke={T} strokeWidth={14} strokeLinejoin="round" paintOrder="stroke"><path d="M0 -64 V64 L-92 0 Z M100 -64 V64 L8 0 Z" /></g></svg></>}
    <Medidor kg={tiron(d)} o={corte ? 0 : 1} /><Hecho t="PESA LO MISMO" k={f < c2 ? pop(f, k1 - 4) : 0} y={1330} /><Hecho t="MISMA PRESA" k={pop(f, k2 - 6)} y={1330} />
  </AbsoluteFill>; };
/** La repetición, entera y sin señalar nada: se ve el cuerpo completo mientras el número sube. */
export const Otra: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), t = tr(f, 16, d - 8), q = sv(t), kq = pal("¿Qué") ?? 40, di = mix(dist(26), dist(34), q), kg = tiron(di), vu = sv(tr(f, 0, 12));
  return <AbsoluteFill><Plano v={CUERPO}><Cordada tensa={1 - vu} p={vu < 1 ? mezclaPos(colgado({ x: -235, y: 205 }), agarrado(di), vu) : agarrado(di, { ag: 1 - 0.2 * q, ab: q * 0.6, v: tiembla(f, 2 * q) })} g={q > 0.5 ? "esfuerzo" : "normal"} r={q} />{vu >= 1 && <Tira kg={kg} z={1.28} />}</Plano>
    <Rebobina f={f} n={13} /><Medidor kg={kg} top={1290} lim={false} o={tr(f, 6, 14)} late={kg > 33 ? Math.sin(f * 1.3) * 0.6 : 0} /><Pill t="¿QUÉ HA CAMBIADO?" x={540} y={1165} k={pop(f, kq - 2)} c={T} f={AM} tam={64} />
  </AbsoluteFill>; };
export { RO };
