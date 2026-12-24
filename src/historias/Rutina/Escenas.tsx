// E143 «Veinte dominadas… y ni un bloque»: escenas. Contradicción → aguante frente a fuerza → 5·4·3 → cada cifra → la prueba.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Tabla } from "../Cincuenta/sala";
import { Cam, Capa, Colgado, Crono, EnCajon, Num, Pildora, Svg, Titular, cl, lerp, pop, suave, AM, RO, T, VE, type P } from "../Cincuenta/comun";
import { Lance, Muro } from "../Cincuenta/Plafon";
import { Barra, Dominada, Sala, Vel } from "./piezas";
const W1: [string, string] = ["#5B4F86", "#2E2750"], W2: [string, string] = ["#2F6F66", "#173B38"], W3: [string, string] = ["#8A5A2E", "#4A2D17"], AZUL: [string, string] = ["#23506E", "#3C7BA3"];
/** Cifra gigante. */
const Cifra: React.FC<{ n: string; c: string; k: number; y?: number }> = ({ n, c, k, y = 1010 }) => k <= 0 ? null : <div style={{ position: "absolute", right: 34, top: y, fontFamily: fuenteTitulo, fontWeight: 800, fontSize: n.length > 1 ? 330 : 470, lineHeight: 0.9, color: c, WebkitTextStroke: `34px ${T}`, paintOrder: "stroke fill", transform: `scale(${1.35 - 0.35 * Math.min(1, k / 5)})`, transformOrigin: "80% 50%" }}>{n}</div>;
const FILAS: [string, string, string][] = [["5", "COLGADAS", RO], ["4", "× 3 DOMINADAS", AM], ["3", "BLOQUES", VE]];
/** Las tres cifras apiladas. tacha = fila tachada. */
const Fila: React.FC<{ k: number; top?: number; tacha?: number; extra?: number }> = ({ k, top = 640, tacha, extra = 0 }) => <div style={{ position: "absolute", left: 90, right: 90, top, display: "flex", flexDirection: "column", gap: 24 }}>
  {FILAS.map(([a, b, c], i) => <div key={a} style={{ position: "relative", transform: `scale(${pop(k - i * 3)})`, display: "flex", alignItems: "center", gap: 34, background: "rgba(20,27,38,.92)", borderRadius: 30, padding: "6px 40px 14px", fontFamily: fuenteTitulo, fontWeight: 800, color: "#fff", fontSize: 78, opacity: tacha === i ? 0.55 : 1 }}><span style={{ color: c, fontSize: 180, lineHeight: 1 }}>{a}</span>{b}{tacha === i && <span style={{ position: "absolute", left: 24, right: 24, top: "50%", height: 16, borderRadius: 8, background: RO }} />}</div>)}
  {extra > 0 && <div style={{ transform: `scale(${pop(extra)})`, textAlign: "center", background: AM, color: T, borderRadius: 30, padding: "18px 30px 26px", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 84 }}>LA PRUEBA: <span style={{ display: "inline-block", transform: `scale(${1 + 0.22 * Math.max(0, Math.sin(extra * 0.35))})` }}>?</span></div>}</div>;
/** Puntos de progreso en columna. */
const Puntos: React.FC<{ n: number; de: number; mal?: number[] }> = ({ n, de, mal = [] }) => <Capa>{Array.from({ length: de }, (_, i) => { const on = i < n, act = i === n - 1; return <g key={i} transform={`translate(975 ${850 + i * 118}) scale(${act ? 1 : 0.86})`}><circle r={48} fill={on ? (mal.includes(i) ? RO : VE) : "#3A2A33"} stroke="#fff" strokeWidth={act ? 9 : 5} /><Num y={18} s={50}>{on && mal.includes(i) ? "✕" : i + 1}</Num></g>; })}</Capa>;
const vaiven = (f: number, p: number) => 0.5 - 0.5 * Math.cos((f / p) * 2 * Math.PI);
const EnBarra: React.FC<{ t: number; z?: number; vel?: boolean; cx?: number; cy?: number }> = ({ t, z = 1.4, vel, cx = 620, cy = 830 }) => <Svg><Cam cx={cx} cy={cy} z={z}><Sala /><Barra />{vel && <Vel />}<Dominada t={t} g={t > 0.45 ? "esfuerzo" : "normal"} /></Cam></Svg>;
const sube = (k: number) => (k < 0 ? 0 : k < 8 ? 1 - Math.pow(1 - k / 8, 2.4) : 1);
/** Intento en un muro. corto = no llega y cae. espejo = el paso al otro lado. */
const Intento: React.FC<{ k: number; corto?: boolean; w: [string, string]; espejo?: boolean; z?: number; aguanta?: number }> = ({ k, corto, w, espejo, z = 1.25, aguanta = 6 }) => { const v = Math.max(0, k - 8 - aguanta), L = <><Muro w={w} suelo={AZUL} /><Lance q="ella" t={sube(k)} falta={corto ? 112 + (v ? 0 : 5 * Math.sin(k * 1.7)) : 0} cae={corto ? 2.6 * v * v : 0} g={corto && k > 6 ? "miedo" : k > 9 ? "alivio" : "esfuerzo"} /></>; return <Svg><Cam cx={espejo ? 520 : 600} cy={820} z={z}>{espejo ? <g transform="translate(1120 0) scale(-1 1)">{L}</g> : L}</Cam></Svg>; };
export const EscGancho: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), a = (pal("y") ?? 27) - 2, bl = pal("bloque.") ?? a + 26; // cae justo al decir «bloque»
  if (f < a) return <><EnBarra t={1 - vaiven(f, 15)} vel={vaiven(f, 15) < 0.4} z={1.4 + 0.004 * f} /><Cifra n="20" c={AM} k={9} /><Titular l={["VEINTE", "DOMINADAS"]} c={AM} k={12} /></>;
  const k = f - a;
  return <><Intento k={k + 4} corto w={W1} z={1.3} aguanta={Math.max(3, bl - a - 7)} /><Cifra n="0" c={RO} k={f - bl + 4} /><Titular l={["Y NI", "UN BLOQUE"]} c={RO} k={k + 6} /></>;
};
/** Dos barras sin cifra: aguante lleno, fuerza corta. */
export const EscAguante: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), b = pal("fuerza.") ?? 34, B = ({ y, t, v, c }: { y: number; t: string; v: number; c: string }) => <g transform={`translate(90 ${y})`}><rect width={900} height={136} rx={34} fill={T} stroke="#fff" strokeWidth={8} /><rect x={16} y={16} width={Math.max(0, 868 * v)} height={104} rx={22} fill={c} /><text x={42} y={90} fontFamily={fuenteTitulo} fontWeight={800} fontSize={72} fill="#fff" stroke={T} strokeWidth={12} paintOrder="stroke">{t}</text></g>;
  return <><EnBarra t={vaiven(f, 22)} cx={540} cy={800} z={1.25} /><Capa><B y={1190} t="AGUANTE" v={0.12 + 0.86 * suave(f, 4, 26)} c={AM} /><B y={1360} t="FUERZA" v={0.1 + 0.16 * suave(f, b - 2, b + 8)} c={RO} /></Capa></>;
};
export const EscNumeros: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), a = pal("cinco") ?? 40, b = pal("cuatro") ?? 52, c = pal("tres.") ?? 64;
  if (f < a - 1) return <><Svg><Cam cx={540} cy={830} z={1.15 + 0.003 * f}><Sala /><Tabla x={540} /><Colgado x={540} f={f} q="ella" /></Cam></Svg><Capa>{[0, 1, 2].map((i) => { const e = pop(f - (pal("tres") ?? 20) - i * 3 + 3); return <g key={i} transform={`translate(${260 + i * 280} 1330) scale(${e})`}><rect x={-115} y={-130} width={230} height={260} rx={40} fill={T} stroke="#fff" strokeWidth={9} /><Num y={62} s={180} c={[RO, AM, VE][i]}>?</Num></g>; })}</Capa></>;
  if (f < b - 1) return <><Svg><Cam cx={620} cy={830} z={1.4}><Sala /><Tabla x={540} /><Colgado x={540} f={f} q="ella" temblor={2} /></Cam></Svg><Cifra n="5" c={RO} k={f - a + 2} /></>;
  if (f < c - 1) return <><EnBarra t={sube(f - b + 2)} vel /><Cifra n="4" c={AM} k={f - b + 2} /></>;
  return <><Intento k={f - c + 5} w={W1} z={1.2} /><Cifra n="3" c={VE} k={f - c + 2} /></>;
};
export const EscPromesa: React.FC<P> = ({ pal }) => { const f = useCurrentFrame(); return <><Svg><Cam cx={540} cy={900} z={1 + 0.001 * f}><Sala /><Tabla x={540} /><Colgado x={540} f={f} q="ella" /></Cam><rect width={1080} height={1920} fill={T} opacity={0.35} /></Svg><Fila k={f + 6} extra={f - (pal("prueba") ?? 20) + 3} /></>; };
export const EscColgadas: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), a = pal("Diez") ?? 44, m = pal("algo") ?? 110, r = pal("Y") ?? 130;
  if (f >= r - 2) { const s = interpolate(f, [r, d - 6], [180, 0], cl); return <><Svg><Cam cx={610} cy={1270} z={1.24}><Sala /><EnCajon x={420} f={f} q="ella" cara="alivio" /></Cam></Svg><Capa><Crono x={780} y={830} t={`${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`} k={s / 180} c={VE} r={165} /></Capa></>; }
  const n = Math.min(5, 1 + Math.floor(Math.max(0, f) / Math.max(1, (a - 4) / 5))), t = interpolate(f, [a, m], [0, 10], cl);
  return <><Svg><Cam cx={590} cy={lerp(850, 760, suave(f, a - 2, a + 8))} z={1.3 + 0.35 * suave(f, a - 2, a + 8)}><Sala /><Tabla x={540} /><Colgado x={540} f={f} q="ella" temblor={f > a ? 1.5 : 0} g={f > m ? "alivio" : "esfuerzo"} /></Cam></Svg>
    {f < a - 2 ? <><Puntos n={n} de={5} /><Pildora t="YA EN CALIENTE" x={400} y={1480} k={f - (pal("caliente.") ?? 26) + 4} c={RO} s={66} /></> : <Capa><Crono x={860} y={1330} t={`${Math.floor(t)} s`} k={t / 10} c={RO} r={135} /></Capa>}
    <Pildora t={"TE SOBRAN 2–3 s"} x={380} y={1480} k={f - m + 2} c={VE} tinta={T} s={62} /></>;
};
export const EscDominadas: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), a = pal("Sube") ?? 58, b = pal("baja") ?? 80, n = Math.min(4, 1 + Math.floor(f / Math.max(1, a / 4)));
  if (f < a - 2) return <><EnBarra t={vaiven(f, 14)} vel={vaiven(f, 14) > 0.6} /><Puntos n={n} de={4} /><Pildora t="4 × 3" x={330} y={1470} k={f - (pal("tres") ?? 20) + 3} c={AM} tinta={T} s={96} /></>;
  const baja = f >= b - 2, t = baja ? 1 - suave(f, b, d - 5) : sube(f - a);
  return <><EnBarra t={t} vel={!baja} cx={600} z={1.5} cy={800} /><Capa><g transform="translate(905 1250)" stroke={baja ? VE : RO} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round">{baja ? <path d="M0 -150 V150 M-70 80 L0 150 L70 80" strokeDasharray="60 46" /> : <path d={`M0 150 V${150 - 300 * sube(f - a + 2)} M-70 ${220 - 300 * sube(f - a + 2)} L0 ${150 - 300 * sube(f - a + 2)} L70 ${220 - 300 * sube(f - a + 2)}`} />}</g></Capa><Pildora t="3 MIN ENTRE SERIES" x={400} y={1500} k={f - b - 6} c={T} s={56} /></>;
};
export const EscBloques: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), a = pal("Cuatro") ?? 74, r = pal("descansando") ?? 118, p = a / 3;
  if (f < a - 2) { const i = Math.min(2, Math.floor(f / p)), k = f - i * p; return <><Intento k={k - 3} corto w={[W1, W2, W3][i]} espejo={i === 1} aguanta={4} z={1.12} /><Pildora t={`BLOQUE ${i + 1}`} x={250} y={1480} k={k + 3} c={T} s={62} /></>; }
  if (f < r - 2) { const p2 = (r - a) / 4, i = Math.min(3, Math.floor((f - a + 2) / p2)), k = f - a + 2 - i * p2; return <><Intento k={k + 1} corto={i < 3} w={W1} aguanta={1} /><Puntos n={i + 1} de={4} mal={[0, 1, 2]} /></>; }
  const s = interpolate(f, [r, d - 4], [150, 0], cl);
  return <><Svg><Cam cx={610} cy={1270} z={1.2}><Muro w={W1} suelo={AZUL} /><EnCajon x={420} f={f} q="ella" cara="sopla" /></Cam></Svg><Capa><Crono x={780} y={830} t={`${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`} k={s / 150} c={VE} r={165} /></Capa></>;
};
/** La primera y la última, iguales: mismo gesto, mismo segundo. */
export const EscPrueba: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), a = pal("última") ?? 24, b = pal("igual") ?? 44, dos = f >= a - 3, t = Math.min(10, 4 + (f - a) / 7);
  return <><Svg><Cam cx={540} cy={890} z={dos ? 0.98 : 1.2}><Sala />{dos ? <><Tabla x={275} /><Tabla x={805} /><Colgado x={275} f={f} q="ella" /><Colgado x={805} f={f} q="ella" /><path d="M540 300 V1640" stroke="#fff" strokeWidth={9} strokeDasharray="26 20" /></> : <><Tabla x={540} /><Colgado x={540} f={f} q="ella" /></>}</Cam></Svg>
    {dos && <><Pildora t="1ª" x={280} y={1440} k={f - a + 3} c={T} s={92} /><Pildora t="5ª" x={800} y={1440} k={f - a + 6} c={T} s={92} /><Pildora t={`${Math.max(4, Math.floor(t))} s`} x={280} y={560} k={f - a} c={VE} tinta={T} s={56} /><Pildora t={`${Math.max(4, Math.floor(t))} s`} x={800} y={560} k={f - a} c={VE} tinta={T} s={56} /></>}<Pildora t="=" x={540} y={1130} k={f - b + 3} c={VE} tinta={T} s={190} /></>;
};
export const EscNovato: React.FC<P> = ({ pal }) => { const f = useCurrentFrame(), a = pal("Sin") ?? 40; return <><Svg><Cam cx={600} cy={1300} z={1.05}><Sala /><EnCajon x={440} f={f} q="ella" cara="normal" /></Cam><rect width={1080} height={1920} fill={T} opacity={0.4} /></Svg><Fila k={f + 6} tacha={f >= a ? 0 : undefined} /></>; };
export const EscCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), b = pal("presume") ?? 24;
  if (f >= d - 7) return <><EnBarra t={1} vel /><Cifra n="20" c={AM} k={9} /><Titular l={["VEINTE", "DOMINADAS"]} c={AM} k={12} /></>;
  const L: [string, string, string][] = [["5", "colgadas de 10 s, con margen y sin arquear del todo", "#C23A22"], ["4", "series de 3 dominadas", "#A9720A"], ["3", "bloques · 4 intentos a cada uno", "#1F7F52"]];
  return <><EnBarra t={vaiven(f, 18)} cx={540} cy={860} z={1.1} />{f > b && <div style={{ position: "absolute", left: 70, right: 70, top: 760, transform: `scale(${pop(f - b)})`, background: "#FFF8EA", borderRadius: 34, border: `8px solid ${T}`, padding: "18px 38px 28px", fontFamily: "Figtree", fontWeight: 700, fontSize: 50, lineHeight: 1.2, color: T }}>
    {L.map(([n, t, c]) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 28 }}><span style={{ fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 134, lineHeight: 1.05, color: c, width: 86 }}>{n}</span>{t}</div>)}
    <div style={{ borderTop: `5px solid ${T}`, marginTop: 14, paddingTop: 16, fontSize: 46 }}>En caliente · 3 min de descanso<br />1–2 días por semana, 48 h entre medias<br />¿Menos de un año escalando? Sin colgadas<br />¿Te duele un dedo? Para</div></div>}</>;
};
