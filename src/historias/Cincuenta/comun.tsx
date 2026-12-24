// E142 «Te faltan dos minutos» · cámara, rótulos, relojes y figuras animadas compartidas por las escenas.
import React from "react";
import { interpolate } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Escalador, type Cara, type Angulos } from "../../piezas/Escalador";
import { Espalda, type Gesto } from "../Giro/Espalda";
import { EL, ELLA, CANTO, SUELO, T, AM, RO, VE, Tono } from "./sala";
export { Svg, type P } from "../Pegue/comun";
export { cl, c01, sale, pop } from "../Miedo/comun";
import { pop, cl } from "../Miedo/comun";
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const suave = (f: number, a: number, b: number) => { const t = interpolate(f, [a, b], [0, 1], cl); return t * t * (3 - 2 * t); };
/** Cámara: (cx, cy) del mundo en el centro útil de la pantalla. */
export const Cam: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) => <g transform={`translate(540 1130) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
/** Titular del arranque: es el subtítulo de esas escenas (dice lo mismo que la voz). */
export const Titular: React.FC<{ l: string[]; c: string; k: number }> = ({ l, c, k }) => <div style={{ position: "absolute", top: 258, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 118, lineHeight: 1, color: "#fff", WebkitTextStroke: `22px ${T}`, paintOrder: "stroke fill", transform: `scale(${0.9 + 0.1 * pop(k)})` }}>{l.map((x, i) => <div key={i} style={{ color: i === l.length - 1 ? c : undefined }}>{x}</div>)}</div>;
/** Píldora de texto. */
export const Pildora: React.FC<{ t: string; y: number; k: number; x?: number; c?: string; tinta?: string; s?: number }> = ({ t, y, k, x = 540, c = T, tinta = "#fff", s = 56 }) => k <= 0 ? null : <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) scale(${pop(k)})`, fontFamily: fuenteTitulo, fontWeight: 800, fontSize: s, lineHeight: 1.08, whiteSpace: "pre", textAlign: "center", color: tinta, background: c, borderRadius: 26, padding: "10px 34px 14px", boxShadow: "0 10px 26px rgba(8,16,24,.45)" }}>{t}</div>;
/** Las cinco colgadas: n = la que va ahora. */
export const Marca: React.FC<{ n: number; k?: number }> = ({ n, k = 99 }) => <Capa>{[1, 2, 3, 4, 5].map((i) => { const on = i <= n, act = i === n; return <g key={i} transform={`translate(975 ${1010 + i * 92}) scale(${(act ? 0.72 + 0.12 * Math.max(0, 1 - k / 10) : 0.72)})`}><circle r={act ? 62 : 46} fill={i === 5 && on ? RO : on ? VE : "#33404F"} stroke="#fff" strokeWidth={act ? 10 : 5} /><Num y={act ? 22 : 17} s={act ? 62 : 48}>{i}</Num></g>; })}</Capa>;
export const Num: React.FC<{ y?: number; x?: number; s: number; children: React.ReactNode; c?: string }> = ({ y = 0, x = 0, s, children, c = "#fff" }) => <text x={x} y={y} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={s} fill={c}>{children}</text>;
/** Capa SVG de interfaz, en coordenadas de pantalla. */
export const Capa: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>{children}</svg>;
/** Reloj de tres minutos por gajos. llenos = cuántos en verde (fraccional); resto en rojo con «?». ver = gajos rojos visibles. */
export const Gajos: React.FC<{ x: number; y: number; r?: number; llenos: number; ver?: number; k?: number }> = ({ x, y, r = 200, llenos, ver = 2, k = 99 }) => {
  const q = (t: number, R = r) => `${R * Math.sin(t * 2 * Math.PI)} ${-R * Math.cos(t * 2 * Math.PI)}`;
  return <g transform={`translate(${x} ${y}) scale(${pop(k)})`}><circle r={r + 32} fill={T} stroke="#fff" strokeWidth={12} />
    {[0, 1, 2].map((i) => { const v = i < 1 ? 1 : Math.max(0, Math.min(1, ver - i + 1)), l = Math.max(0, Math.min(1, llenos - i)), m = (i + 0.5) / 3; return v <= 0 ? <path key={i} d={`M0 0 L${q(i / 3)} A${r} ${r} 0 0 1 ${q((i + 1) / 3)} Z`} fill="#33404F" stroke={T} strokeWidth={9} /> : <g key={i} transform={`scale(${0.7 + 0.3 * pop(v * 12)})`}><path d={`M0 0 L${q(i / 3)} A${r} ${r} 0 0 1 ${q((i + 1) / 3)} Z`} fill={l > 0.5 ? VE : RO} stroke={T} strokeWidth={9} /><Num x={r * 0.58 * Math.sin(m * 2 * Math.PI)} y={-r * 0.58 * Math.cos(m * 2 * Math.PI) + r * 0.15} s={r * 0.44}>{l > 0.5 ? i + 1 : "?"}</Num></g>; })}</g>;
};
/** Reloj digital con arco (k 0–1). */
export const Crono: React.FC<{ x: number; y: number; t: string; k: number; c: string; r?: number }> = ({ x, y, t, k, c, r = 130 }) => <g transform={`translate(${x} ${y})`}><circle r={r + 26} fill={T} stroke="#fff" strokeWidth={10} /><circle r={r} fill="none" stroke="#33404F" strokeWidth={22} /><circle r={r} fill="none" stroke={c} strokeWidth={22} strokeLinecap="round" strokeDasharray={`${Math.max(0.001, k) * 2 * Math.PI * r} 2000`} transform="rotate(-90)" /><Num y={r * 0.22} s={r * 0.64}>{t}</Num></g>;
/** Colgado, animado. suelta 0–1 = la mano derecha se va; cae ≥ 0 = px que ha caído (las dos manos fuera). */
export const Colgado: React.FC<{ x: number; f: number; q?: "el" | "ella"; g?: Gesto; suelta?: number; cae?: number; temblor?: number }> = ({ x, f, q = "el", g = "esfuerzo", suelta = 0, cae = 0, temblor = 0 }) => {
  const hy = CANTO + 6, sw = Math.sin(f * 0.17) * (3 + 9 * suelta), tb = Math.sin(f * 2.3) * temblor, c = { x: x + sw - 22 * suelta + tb, y: hy + 424 + 14 * suelta + cae };
  const b = 1 - Math.pow(1 - suelta, 2), mD = { x: x + 92 + 92 * b + sw * b, y: hy + 150 * b + cae - 40 * Math.sin(b * Math.PI) }, mI = cae > 0 ? { x: x - 130, y: hy + 24 + cae * 0.86 } : { x: x - 92, y: hy + 5 * suelta };
  return <Tono q={q}><Espalda gesto={g} corto={q === "el"} p={{ cadera: c, incl: sw / 9 + 9 * suelta, manoD: mD, dirD: -90 + 42 * b, manoI: mI, dirI: -90, pieD: { x: c.x + 46 + 58 * suelta + sw, y: c.y + 330 - 42 * suelta }, pieI: { x: c.x - 46 - 20 * suelta + sw * 0.7, y: c.y + 334 }, puntaD: 50, puntaI: 50, codoD: 1, codoI: -1 }} /></Tono>;
};
/** Sentado en el cajón, los dos pies en el suelo. aire = fase de la respiración; cansa 1 = hundido, brazos colgando. */
export const EnCajon: React.FC<{ x: number; f: number; q?: "el" | "ella"; cara?: Cara; cansa?: number; s?: number }> = ({ x, f, q = "el", cara = "alivio", cansa = 0, s = 2.1 }) => {
  const r = Math.sin(f * (0.16 + 0.14 * cansa)) * (1.2 + 2.4 * cansa), a: Angulos = { torso: lerp(-6, 24, cansa) + r, cabeza: lerp(4, 20, cansa) - r, brazoA: [lerp(30, 26, cansa), lerp(62, 34, cansa)], brazoB: [lerp(22, 14, cansa), lerp(54, 22, cansa)], piernaA: [88, 4], piernaB: [78, -8] };
  return <g><ellipse cx={x + 60} cy={SUELO + 22} rx={300} ry={24} fill="#08131B" opacity={0.4} /><rect x={x - 130} y={SUELO - 142} width={240} height={160} rx={16} fill="url(#ci-mad)" /><path d={`M${x - 116} ${SUELO - 132} h212`} stroke="#FFE0AE" strokeWidth={8} strokeLinecap="round" /><rect x={x - 55} y={SUELO - 88} width={90} height={28} rx={14} fill="#5A3618" />
    <Escalador x={x} y={SUELO - 172} s={s} quien="joe" angulos={a} aspecto={q === "el" ? EL : ELLA} pies="#F1F3F5" mira={1} cara={cara} /></g>;
};
export { EL, ELLA, CANTO, SUELO, T, AM, RO, VE };
