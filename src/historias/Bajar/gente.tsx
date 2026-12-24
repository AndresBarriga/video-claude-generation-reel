// E137 · los personajes de la cuenta (figura de E135) y su cuerda, vistos de lado. Escala real: 170 px = 1 m; suelo en y = 0; pared a la derecha.
import React from "react";
import type { Angulos, Cara } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
import { ikBrazo, mix } from "../../piezas/kit";
import { Figura } from "../Tablero/Figura";
export const PM = 170, M = (m: number) => -m * PM, TOPE = M(10.2), XW = 760; // XW = cara de la pared
export type Pt = { x: number; y: number };
const G = Math.PI / 180;
export const ELLA: Aspecto = { chaqueta: "#9B7FD4", chaquetaSombra: "#6E559F", pantalon: "#2F3A55", casco: null, pelo: "#2A1B16", peinado: "melena", piel: "#E6B48F", pielSombra: "#C08A66", manos: "piel" };
export const EL: Aspecto = { chaqueta: "#3F8A92", chaquetaSombra: "#2A5F66", pantalon: "#54453C", casco: null, pelo: "#2B1D16", peinado: "rizado", barba: "#2B1D16", piel: "#C99068", pielSombra: "#A06D48", manos: "piel" };
/** Más gente para el plano de los doce: mismas proporciones, otras personas. */
export const OTROS: { a: Aspecto; g: string; b: string }[] = [
  { a: ELLA, g: "#1FB5A8", b: "#E0457B" }, { a: { ...EL, chaqueta: "#E2703A", chaquetaSombra: "#A94D22", pantalon: "#38435E", peinado: "corto", barba: undefined, piel: "#8A5A3C", pielSombra: "#6B432B", pelo: "#14100E" }, g: "#F2C230", b: "#2B6CB0" },
  { a: { ...ELLA, chaqueta: "#F0E3C8", chaquetaSombra: "#C9B892", pantalon: "#7A3B5E", pelo: "#A5471F", peinado: "coleta", piel: "#F0C6A6", pielSombra: "#CC9A78" }, g: "#4F7FD0", b: "#3F8A92" }, { a: { ...EL, chaqueta: "#4F7FD0", chaquetaSombra: "#355A99", pantalon: "#3A3F33", gorro: "#E0B63C" }, g: "#E2533F", b: "#E0B63C" },
  { a: { ...ELLA, chaqueta: "#58A66B", chaquetaSombra: "#3D774C", pantalon: "#33384A", pelo: "#1B1412", peinado: "trenzas", piel: "#A9744E", pielSombra: "#855636" }, g: "#F08A3C", b: "#9B7FD4" }];
/** Sentada en el arnés, pies en la pared. `paso` anda con los pies. */
export const BAJA = (paso = 0): Angulos => ({ torso: -24, cabeza: 6, brazoA: [118, 176], brazoB: [58, 104], piernaA: [86 + 7 * Math.sin(paso), 64 + 6 * Math.sin(paso)], piernaB: [70 - 7 * Math.sin(paso), 50 - 6 * Math.sin(paso)] });
/** Se le va: brazos arriba buscando la cuerda, piernas que patalean. `j` = agitación (rad). */
export const CAE = (j = 0): Angulos => ({ torso: -30 + 4 * Math.sin(j), cabeza: -4, brazoA: [142 + 12 * Math.sin(j), 168 + 16 * Math.sin(j + 1)], brazoB: [-128 - 12 * Math.sin(j + 2), -152 + 14 * Math.sin(j)], piernaA: [62 + 12 * Math.sin(j * 1.1), 6 + 14 * Math.sin(j + 2)], piernaB: [26 - 12 * Math.sin(j * 1.1), -26 + 12 * Math.sin(j)] });
export const PIE = (t = 0): Angulos => ({ torso: 1, cabeza: -4, brazoA: [22 - 16 * Math.sin(t), 40], brazoB: [-14 + 16 * Math.sin(t), 14], piernaA: [5 + 20 * Math.sin(t), 2 - 14 * Math.max(0, -Math.sin(t))], piernaB: [-6 - 20 * Math.sin(t), -4 - 14 * Math.max(0, Math.sin(t))] });
export { mix };
const giraP = (h: Pt, a: number, x: number, y: number, m = 1): Pt => ({ x: h.x + m * (x * Math.cos(a * G) - y * Math.sin(a * G)), y: h.y + x * Math.sin(a * G) + y * Math.cos(a * G) });
/** Donde se ata: anilla del arnés. */
export const nudo = (h: Pt, torso: number, m = 1) => giraP(h, torso, 27, -20, m);
export const cu = (d: string, w = 8, col = "#FF6A1F", som = "#A63F0B") => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={som} strokeWidth={w + 4} /><path d={d} stroke={col} strokeWidth={w} /><path d={d} stroke="#22304A" strokeWidth={w * .32} strokeDasharray="3 15" opacity={.55} /></g>;
/** Cuerda entre dos puntos; `onda` = px de serpenteo (cuando se escapa), `comba` = floja. */
export const Cuerda: React.FC<{ a: Pt; b: Pt; f?: number; onda?: number; comba?: number }> = ({ a, b, f = 0, onda = 0, comba = 0 }) => { const n = 26, p = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return `${a.x + (b.x - a.x) * t + Math.sin(t * 17 - f * .9) * onda * Math.sin(t * Math.PI) - comba * Math.sin(t * Math.PI)} ${a.y + (b.y - a.y) * t}`; }); return cu("M" + p.join(" L")); };
export type Ella = { h: Pt; a: Angulos; cara?: Cara; pelo?: number; pies?: "pared" | "aire" | "suelo"; asp?: Aspecto; gatos?: string; arnes?: string; m?: 1 | -1; manoA?: number; manoB?: number; /** manga larga */ manga?: boolean; fase?: number };
export const Persona: React.FC<Ella> = ({ h, a, cara = "normal", pelo = 0, pies = "aire", asp = ELLA, gatos = "#1FB5A8", arnes = "#E0457B", m = 1, manoA = 0, manoB = 0, manga, fase = 40 }) => <g transform={`translate(${h.x} ${h.y}) scale(${m} 1)`}><Figura h={{ x: 0, y: 0 }} a={a} asp={asp} cara={cara} arnes={arnes} pelo={pelo} gatos={gatos} bolsa="#F0E3C8" bal={-pelo * .5} piel={manga ? [asp.chaqueta!, asp.chaquetaSombra!] : [asp.piel!, asp.pielSombra!]} fase={fase} puntera={pies === "pared" ? { A: 168, B: 160 } : pies === "suelo" ? { A: 90, B: 90 } : undefined} manoA={manoA} manoB={manoB} /></g>;
/** Quien baja a la otra: aparato en la anilla, mano guía en la cuerda y mano de freno SIEMPRE en el cabo. `corre` 0–1 = la cuerda sale disparada. */
export const Asegura: React.FC<{ x: number; arriba: Pt; cara?: Cara; f?: number; corre?: number; mira?: number; floja?: number; m?: 1 | -1; puno?: number }> = ({ x, arriba, cara = "normal", f = 0, corre = 0, mira = 1, floja = 0, puno = 0 }) => {
  const h = { x, y: M(0) - 138 }, to = -7, ap = { x: x + 46, y: h.y - 30 }, gu = { x: x + 68, y: h.y - 18 }, fr = { x: x + 66 + Math.sin(f * 1.7) * 3 * corre, y: h.y + 30 + Math.cos(f * 1.4) * 3 * corre }, pila = { x: x + 108, y: -8 };
  const pn = { x: x + 96, y: h.y - 74 }, a: Angulos = { torso: to, cabeza: -30 * mira, brazoA: ikBrazo(to, fr.x - x, fr.y - h.y, -1), brazoB: puno > 0 ? ikBrazo(to, gu.x + (pn.x - gu.x) * puno - x, gu.y + (pn.y - gu.y) * puno - h.y, -1) : ikBrazo(to, gu.x - x, gu.y - h.y, -1), piernaA: [13, -2], piernaB: [-12, -7] };
  const lazo = `M${fr.x} ${fr.y} C${fr.x + 26} ${fr.y + 60} ${pila.x + 34} ${pila.y - 62 - 40 * corre} ${pila.x + 10} ${pila.y - 16}`;
  return <g><ellipse cx={x + 6} cy={4} rx={86} ry={11} fill="#0E1A1C" opacity={.35} /><ellipse cx={pila.x} cy={2} rx={84} ry={12} fill="#0E1A1C" opacity={.35} />
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`rotate(${[-4, 5, -2, 7, -6][i] + Math.sin(f * 1.1 + i) * 5 * corre} ${pila.x} ${pila.y - i * 6})`}><ellipse cx={pila.x + [0, 7, -6, 4, -2][i]} cy={pila.y - i * 6 - Math.abs(Math.sin(f * .9 + i)) * 7 * corre} rx={64 - i * 4} ry={15} fill="none" stroke="#A63F0B" strokeWidth={12} /><ellipse cx={pila.x + [0, 7, -6, 4, -2][i]} cy={pila.y - i * 6 - Math.abs(Math.sin(f * .9 + i)) * 7 * corre} rx={64 - i * 4} ry={15} fill="none" stroke="#FF6A1F" strokeWidth={8} /></g>)}
    <Cuerda a={arriba} b={{ x: ap.x + 4, y: ap.y - 6 }} f={f} onda={12 * corre} comba={60 * floja} />
    <Persona h={h} a={a} asp={EL} cara={cara} pies="suelo" gatos="#D9573F" arnes="#C2338A" manga fase={12} manoA={1} manoB={puno > .3 ? 1 : 1} />
    {cu(`M${ap.x + 4} ${ap.y - 4} Q${gu.x + 2} ${ap.y - 14} ${gu.x} ${gu.y} L${fr.x} ${fr.y}`)}{cu(lazo)}
    <path d={`M${x + 28} ${h.y - 18} L${ap.x} ${ap.y}`} stroke="#A9B4C2" strokeWidth={7} strokeLinecap="round" /><path d={`M${ap.x - 9} ${ap.y - 9} L${ap.x + 17} ${ap.y - 12 - 6 * corre} L${ap.x + 18} ${ap.y - 3 - 6 * corre} L${ap.x + 2} ${ap.y + 9} L${ap.x - 9} ${ap.y + 4} Z`} fill="#D3DAE2" stroke="#141B26" strokeWidth={3.4} strokeLinejoin="round" />
    {[fr, puno > 0 ? null : gu].map((p, i) => p && <g key={i} transform={`translate(${p.x} ${p.y})`}><rect x={-11} y={-10} width={21} height={20} rx={8} fill={EL.piel} /><path d="M-9 -4 H8 M-9 1 H9 M-9 6 H8" stroke={EL.pielSombra} strokeWidth={2.4} strokeLinecap="round" /></g>)}</g>;
};
/** Quien baja con su cuerda hasta la reunión. */
export const Bajando: React.FC<Ella & { arriba: Pt; f?: number; onda?: number; comba?: number }> = ({ arriba, f = 0, onda = 0, comba = 0, ...e }) => { const n = nudo(e.h, e.a.torso, e.m ?? 1); return <g><Cuerda a={arriba} b={n} f={f} onda={onda} comba={comba} /><Persona {...e} /><circle cx={n.x} cy={n.y} r={8} fill="#FF6A1F" stroke="#A63F0B" strokeWidth={3.5} /></g>; };
