// E142 «Cincuenta segundos» · cuarto de entreno: pared oscura con foco, tabla de madera con volumen, colchoneta. Acabado 2D con volumen.
import React from "react";
import { Escalador, type Cara } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
import { REPARTO } from "../../piezas/kit";
import { Espalda, type Gesto } from "../Giro/Espalda";
export const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C", VE = "#4CC38A";
/** Canto donde van las manos y suelo. */
export const CANTO = 560, SUELO = 1640;
export const ELLA: Aspecto = { ...REPARTO.ella, chaqueta: "#E9B23C", chaquetaSombra: "#B98420", pantalon: "#2E5E63", casco: null, arnes: false, manos: "piel" };
export const EL: Aspecto = { ...REPARTO.el, chaqueta: "#D8543F", chaquetaSombra: "#A53A2A", pantalon: "#39424F", casco: null, arnes: false, manos: "piel", pelo: "#2A1D15", gorro: undefined, barba: undefined, peinado: "corto" };
const css = (a: Aspecto, malla: string) => ({ "--e-top": a.chaqueta, "--e-topS": a.chaquetaSombra, "--e-malla": a.pantalon, "--e-mallaS": malla, "--e-piel": a.piel, "--e-pielS": a.pielSombra, "--e-pelo": a.pelo } as React.CSSProperties);
/** Degradado de la madera (tabla y cajón). */
export const Madera: React.FC = () => <linearGradient id="ci-mad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#EDBE7E" /><stop offset="1" stopColor="#B97F43" /></linearGradient>;
export const Fondo: React.FC = () => <g>
  <defs>
    <linearGradient id="ci-pared" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24465A" /><stop offset="1" stopColor="#17303F" /></linearGradient>
    <radialGradient id="ci-foco"><stop offset="0" stopColor="#FFE3A8" stopOpacity={0.55} /><stop offset="1" stopColor="#FFE3A8" stopOpacity={0} /></radialGradient>
    <Madera />
    <linearGradient id="ci-col" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D4603E" /><stop offset="1" stopColor="#8E3520" /></linearGradient>
  </defs>
  <rect x={-1600} y={-1200} width={4400} height={2900} fill="url(#ci-pared)" />
  {[-1240, -620, 0, 1080, 1700].map((x) => <path key={x} d={`M${x} -1200 V${SUELO}`} stroke="#122733" strokeWidth={8} />)}
  <ellipse cx={540} cy={700} rx={1050} ry={1000} fill="url(#ci-foco)" />
  <rect x={-1600} y={SUELO} width={4400} height={1200} fill="url(#ci-col)" /><rect x={-1600} y={SUELO} width={4400} height={30} fill="#EF8661" />
</g>;
/** Tabla de madera con un canto; el borde donde se agarra está en y = CANTO. */
export const Tabla: React.FC<{ x: number; w?: number }> = ({ x, w = 430 }) => <g transform={`translate(${x} ${CANTO})`}>
  <rect x={-w / 2 + 16} y={-118} width={w} height={210} rx={20} fill="#0B1A23" opacity={0.45} />
  <rect x={-w / 2} y={-140} width={w} height={210} rx={20} fill="url(#ci-mad)" />
  <path d={`M${-w / 2 + 14} -128 H${w / 2 - 14}`} stroke="#FFE0AE" strokeWidth={8} strokeLinecap="round" />
  <rect x={-w / 2 + 34} y={-44} width={w - 68} height={44} rx={8} fill="#5A3618" /><rect x={-w / 2 + 34} y={-4} width={w - 68} height={18} rx={7} fill="#F6CF94" />
  {[-1, 1].map((l) => <circle key={l} cx={l * (w / 2 - 28)} cy={44} r={9} fill="#6E4520" />)}
</g>;
/** Viste a la figura de espaldas con los colores de él o de ella. */
export const Tono: React.FC<{ q: "el" | "ella"; children: React.ReactNode }> = ({ q, children }) => <g style={css(q === "el" ? EL : ELLA, q === "el" ? "#262D37" : "#1E4347")}>{children}</g>;
/** Colgado de la tabla, de espaldas. resb 0–1 = las manos se van y un brazo se suelta. arde = antebrazos al rojo. */
export const Cuelga: React.FC<{ x: number; q?: "el" | "ella"; g?: Gesto; resb?: number; arde?: number; bal?: number }> = ({ x, q = "ella", g = "esfuerzo", resb = 0, arde = 0, bal = 0 }) => {
  const a = q === "el" ? EL : ELLA, hy = CANTO + 6, c = { x: x + bal, y: hy + 424 + 22 * resb };
  const mI = { x: x - 92, y: hy }, mD = resb > 0.5 ? { x: x + 190, y: hy + 150 } : { x: x + 92, y: hy + 16 * resb };
  return <g style={css(a, q === "el" ? "#262D37" : "#1E4347")}>
    <Espalda gesto={g} corto={q === "el"} p={{ cadera: c, incl: bal / 14 + 9 * resb, manoD: mD, dirD: resb > 0.5 ? -50 : -90, manoI: mI, dirI: -90, pieD: { x: c.x + 46 + 60 * resb, y: c.y + 330 - 40 * resb }, pieI: { x: c.x - 46 - 24 * resb, y: c.y + 334 }, puntaD: 50, puntaI: 50, codoD: 1, codoI: -1 }} />
    {arde > 0 && resb < 0.5 && [mI, mD].map((m, i) => <g key={i} opacity={arde}>{[0, 1, 2].map((j) => <path key={j} d={`M${m.x + (i ? 66 : -66) + (i ? 1 : -1) * j * 30} ${m.y + 40 + j * 34} q${i ? 26 : -26} -14 ${i ? 20 : -20} -46`} stroke={RO} strokeWidth={12} strokeLinecap="round" fill="none" />)}</g>)}
    {resb > 0.5 && <path d={`M${x + 100} ${hy + 34} l10 40 M${x + 60} ${hy + 40} l-2 40 M${x + 136} ${hy + 22} l28 32`} stroke={AM} strokeWidth={11} strokeLinecap="round" />}
  </g>;
};
/** Sentado en la colchoneta, de perfil, en un cajón de madera. */
export const Sentado: React.FC<{ x: number; q?: "el" | "ella"; cara?: Cara; s?: number }> = ({ x, q = "ella", cara = "alivio", s = 2.1 }) => <g>
  <ellipse cx={x + 60} cy={SUELO + 26} rx={330} ry={26} fill="#5E2213" opacity={0.55} />
  <Escalador x={x} y={SUELO - 170 - 12 * s} s={s} quien="joe" pose="sentadoSuelo" aspecto={q === "el" ? EL : ELLA} pies="#F1F3F5" mira={1} cara={cara} />
  <rect x={x - 130} y={SUELO - 172} width={250} height={192} rx={16} fill="url(#ci-mad)" /><path d={`M${x - 116} ${SUELO - 162} h222`} stroke="#FFE0AE" strokeWidth={8} strokeLinecap="round" /><rect x={x - 50} y={SUELO - 110} width={90} height={30} rx={15} fill="#5A3618" />
</g>;
