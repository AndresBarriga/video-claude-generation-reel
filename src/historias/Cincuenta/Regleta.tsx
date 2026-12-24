// E142 · arranque de tres frases y la respuesta: quinta · primera · nofuerza · faltan · descanso. También el cierre (vuelve al F0).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Fondo, Tabla } from "./sala";
import { Cam, Capa, Colgado, Crono, EnCajon, Gajos, Marca, Pildora, Svg, Titular, cl, pop, suave, AM, RO, SUELO, VE, T, type P } from "./comun";
const Quinta: React.FC<{ f: number; z: number; cy: number; cae?: number; k?: number }> = ({ f, z, cy, cae = 0, k = 99 }) => <>
  <Svg><Cam cx={590} cy={cy} z={z}><Fondo /><Tabla x={540} /><Colgado x={540} f={f} suelta={0.72 + 0.28 * suave(f, 0, 9)} cae={cae} g="miedo" temblor={3} />
    {[0, 1, 2].map((i) => { const t = (f / 13 + i / 3) % 1; return <circle key={i} cx={640 + i * 22 + t * 26} cy={600 + t * 150} r={9 - 5 * t} fill="#fff" opacity={0.85 * (1 - t)} />; })}</Cam></Svg>
  <Marca n={5} k={k} /></>;
export const EscQuinta: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), a = pal("se") ?? 26, z = 1.45 + 0.05 * suave(f, 0, a) + 0.62 * suave(f, a - 3, a + 5), kc = Math.max(0, f - (d - 9));
  return <><Quinta f={f} z={z} cy={830 - 150 * suave(f, a - 3, a + 5)} cae={kc ? 6 + 3.4 * kc * kc : 0} k={f} /><Titular l={f < a - 1 ? ["QUINTA", "COLGADA"] : ["SE TE ABREN", "LOS DEDOS"]} c={RO} k={f < a - 1 ? 12 : f - a + 5} /></>;
};
export const EscPrimera: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  return <><Svg><Cam cx={570} cy={830} z={interpolate(f, [0, d], [1.36, 1.46], cl)}><Fondo /><Tabla x={540} /><Colgado x={540} f={f} g="alivio" /></Cam></Svg><Marca n={1} k={f} /><Titular l={["Y LA PRIMERA,", "PERFECTA"]} c={VE} k={f + 4} /></>;
};
export const EscNoFuerza: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  return <><Svg><Cam cx={600} cy={1330} z={interpolate(f, [0, d], [1.5, 1.66], cl)}><Fondo /><EnCajon x={500} f={f * 1.6} cansa={1} cara="dolor" /></Cam></Svg><Titular l={["NO TE FALTA", "FUERZA"]} c={AM} k={f + 4} /></>;
};
export const EscFaltan: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), a = pal("dos") ?? 14;
  return <><Svg><Cam cx={interpolate(f, [0, d], [600, 615], cl)} cy={1270} z={1.22}><Fondo /><EnCajon x={410} f={f} cansa={1 - 0.75 * suave(f, 4, 16)} cara="normal" /></Cam></Svg><Capa><Gajos x={770} y={830} llenos={1} k={f + 6} ver={f < a ? 0 : f < a + 6 ? 1 : 2} /></Capa><Titular l={["TE FALTAN", "DOS MINUTOS"]} c={RO} k={f + 4} /></>;
};
export const EscDescanso: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), a = pal("uno") ?? 28, b = pal("tres.") ?? d - 14;
  const l = f < b - 4 ? 1 : f < b + 3 ? 2 : 3, late = 1 + 0.08 * Math.max(0, 1 - Math.abs(f - a) / 5);
  return <><Svg><Cam cx={interpolate(f, [0, d], [590, 620], cl)} cy={1270} z={1.22 + 0.05 * suave(f, 0, d)}><Fondo /><EnCajon x={410} f={f} cansa={0.25 - 0.25 * suave(f, 0, b)} cara={l === 3 ? "alivio" : "sopla"} /></Cam></Svg>
    <Capa><g transform={`translate(770 830) scale(${late})`}><Gajos x={0} y={0} llenos={l} /></g></Capa>
    <Pildora t={l === 3 ? "3 MIN ✓" : "1 MIN"} x={770} y={1120} k={l === 3 ? f - b + 4 : f - a + 3} c={l === 3 ? VE : RO} s={66} /></>;
};
/** Cierre: ella, colgada otra vez, con la botella llena en el suelo; ficha para guardar; los últimos fotogramas son el F0. */
export const EscCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), b = pal("beber.") ?? 70;
  if (f >= d - 8) return <><Quinta f={0} z={1.45} cy={830} k={0} /><Titular l={["QUINTA", "COLGADA"]} c={RO} k={12} /></>;
  const ficha = f - (pal("regleta") ?? b) - 4;
  return <><Svg><Cam cx={560} cy={interpolate(f, [0, 30], [960, 1010], cl)} z={0.98}><Fondo /><Tabla x={540} /><Colgado x={540} f={f} q="ella" temblor={2.5} />
    <g transform={`translate(860 ${SUELO})`}><ellipse cy={8} rx={70} ry={12} fill="#08131B" opacity={0.4} /><rect x={-40} y={-190} width={80} height={192} rx={22} fill="#4FB3D9" /><rect x={-40} y={-190} width={26} height={192} rx={13} fill="#A7E0F4" opacity={0.6} /><rect x={-24} y={-226} width={48} height={42} rx={9} fill="#F1F3F5" />{f > b - 14 && <path d="M66 -170 l34 -22 M72 -110 h42 M66 -50 l34 22" stroke={AM} strokeWidth={11} strokeLinecap="round" />}</g></Cam></Svg>
    {ficha <= 0 && <Capa><Crono x={210} y={1180} t={`${1 + Math.floor(f / 5)}ª`} k={(f % 5) / 5} c={RO} r={96} /></Capa>}
    {ficha > 0 && <div style={{ position: "absolute", left: 90, right: 90, top: 900, transform: `scale(${pop(ficha)})`, background: "#FFF8EA", borderRadius: 34, border: `8px solid ${T}`, padding: "26px 44px 32px", fontFamily: "Figtree", fontWeight: 700, fontSize: 54, lineHeight: 1.32, color: T }}>
      <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 70, color: "#C23A22" }}>REGLETA, EN CALIENTE</div>5 × 10 s sin llegar a soltarte<br />3 min de descanso<br />Canto de 20 mm o más grande<br />¿Te duele un dedo? Para</div>}</>;
};
