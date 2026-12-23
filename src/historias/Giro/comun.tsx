// E127 · piezas comunes: fila de los cuatro giros, medidor de agarre, llave de quien monta las vías y rocódromo de frente.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Mano3D, type Cam } from "../../piezas/mano3d/Mano3D";
import { acerca, proyecta3, tramo, sv, Rotulo, VERDE, ROJO, TINTA } from "../Presas/comun";
import { Espalda, LP, L, Miembro, type Gesto, type Postura, type Pt } from "./Espalda";
import { CAM_GIRO, FlechaR, PresaChica, PresaR } from "./Hoja";
export { acerca, tramo, sv, Rotulo, VERDE, ROJO, TINTA, CAM_GIRO, FlechaR, LP, L };
/** Más baja en pantalla: deja libre la fila de giros y el rótulo. */
export const CAM_BAJA: Cam = { pos: [1.2, 3.35, 12], mira: [0.05, 0.55, 0.5] };
export const ORO = "#FFC83D";
export const golpe = (f: number, t0: number, a = 14) => (f >= t0 && f < t0 + 9 ? Math.sin((f - t0) * 2.6) * a * (1 - (f - t0) / 9) : 0);
/** Ease-out con rebote leve: 0 → 1. */
export const rebote = (k: number) => { const t = Math.max(0, Math.min(1, k)); return t >= 1 ? 1 : 1 - Math.pow(1 - t, 3) * Math.cos(t * 7); };

const GIROS4 = [0, -90, 180, 90], NOMBRES = ["CANTO ARRIBA", "LATERAL", "INVERTIDO", "GASTÓN"];
/** Fila fija: la misma presa en sus cuatro giros. n = giro actual; el cuarto es «?» hasta que llega. kn = entra el nombre (cuando lo dice la voz). */
export const Fila: React.FC<{ n: number; k?: number; kn?: number }> = ({ n, k = 1, kn = 0 }) => k <= 0 ? null : <>
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: k }}>
    <rect x={250} y={402} width={580} height={112} rx={56} fill="rgba(5,11,20,.86)" />
    {GIROS4.map((g, i) => { const act = i === n, hecho = i < n, mist = i === 3 && n < 3; return (
      <g key={i} transform={`translate(${330 + i * 140} 458)`} opacity={act || hecho || mist ? 1 : 0.38}>
        {mist ? <text y={19} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={56} fill="#fff">?</text>
          : <g transform={`rotate(${-g}) scale(${act ? 0.62 : 0.46})`}><path d="M-66 -30 H66 Q74 -30 71 -18 L46 32 Q42 40 32 40 H-32 Q-42 40 -46 32 L-71 -18 Q-74 -30 -66 -30 Z" fill="#F0642F" stroke={act ? "#fff" : TINTA} strokeWidth={act ? 9 : 5} strokeLinejoin="round" /><path d="M-64 -26 H64 L60 -8 H-60 Z" fill="#FFC48A" /></g>}
        {hecho && [[TINTA, 14], [VERDE, 8]].map(([c, w]) => <path key={c} d="M14 16 l9 10 l18 -22" stroke={c as string} strokeWidth={w as number} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
      </g>); })}
  </svg>
  {kn > 0 && n < 4 && <Rotulo texto={NOMBRES[n]} x={540} y={556} k={kn} tam={72} />}
</>;

/** Medidor del vídeo: cuánto aguanta la mano en cada postura (orientativo). v 0–1. */
export const Medidor: React.FC<{ v: number; k?: number }> = ({ v, k = 1 }) => {
  const h = 420, y0 = 700, c = v > 0.62 ? VERDE : v > 0.3 ? ORO : ROJO;
  return k <= 0 ? null : <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: k }}>
    <rect x={52} y={y0} width={74} height={h + 16} rx={26} fill="rgba(5,11,20,.86)" stroke="#fff" strokeWidth={5} />
    <rect x={64} y={y0 + 8 + (h - 0) * (1 - v)} width={50} height={Math.max(12, h * v)} rx={16} fill={c} />
    {[0.3, 0.62].map((t) => <path key={t} d={`M64 ${y0 + 8 + h * (1 - t)} h50`} stroke="#fff" strokeWidth={3} opacity={0.5} />)}
    <g transform={`translate(112 ${y0 + h + 62})`}><rect x={-82} y={-32} width={164} height={52} rx={18} fill="rgba(5,11,20,.86)" /><text y={8} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={36} fill="#fff">AGARRE</text></g>
  </svg>;
};

/* ---- la llave ---- */
const GU = "#3E7C8C", GUS = "#275463", MANGA = "#2B3A55", MANGAS = "#1B2740", ACERO = "#C9D2DC", ACEROS = "#8993A1";
const girado = (g: number, r: number, x: number, y: number) => { const a = (-g * Math.PI) / 180; return { x: x + Math.cos(a) * r, y: y + Math.sin(a) * r }; };
/** Llave allen en el tornillo y guante de quien monta las vías. x,y = tornillo; ang = ángulo del mango (grados, 0 = derecha, positivo sube). sale 0–1: se retira. */
export const Llave: React.FC<{ x: number; y: number; ang: number; s?: number; sale?: number }> = ({ x, y, ang, s = 1, sale = 0 }) => {
  const dx = 620 * sale, dy = 380 * sale, B = { x: x + dx, y: y + dy }, p = girado(ang, 285 * s, B.x, B.y), fuera = { x: 1330 + dx, y: Math.max(p.y + 330, 1500) + dy }, codo = LP(p, fuera, 0.5);
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <g style={{ filter: "drop-shadow(34px 44px 0 rgba(70,74,98,.45))" }}>
      <g transform={`translate(${B.x} ${B.y}) rotate(${-ang}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 0 H470" stroke={TINTA} strokeWidth={46} /><path d="M0 0 H470" stroke={ACERO} strokeWidth={31} /><path d="M6 8 H468" stroke={ACEROS} strokeWidth={11} /><path d="M20 -8 H250" stroke="#fff" strokeWidth={5} opacity={0.8} />
        <path d="M-27 -15 L0 -31 L27 -15 V15 L0 31 L-27 15 Z" fill={ACERO} stroke={TINTA} strokeWidth={8} /><path d="M-13 -7 L0 -15 L13 -7 V7 L0 15 L-13 7 Z" fill={ACEROS} />
      </g>
      <Miembro a={fuera} j={codo} b={LP(p, fuera, 0.16)} q={[[0, 118], [0.5, 104], [1, 82]]} c={TINTA} s={TINTA} />
      <Miembro a={fuera} j={codo} b={LP(p, fuera, 0.17)} q={[[0, 110], [0.5, 96], [1, 74]]} c={MANGA} s={MANGAS} />
      {/* puño cerrado sobre el mango: dorso, cuatro dedos encima y pulgar */}
      <g transform={`translate(${p.x} ${p.y}) rotate(${-ang}) scale(${s * 1.15})`} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
        <path d="M-84 -20 Q-96 58 -52 98 Q18 136 78 92 Q104 40 86 -22 Z" fill={GU} /><path d="M-70 62 Q-20 108 74 78 Q60 118 4 118 Q-52 108 -70 62 Z" fill={GUS} stroke="none" />
        {[-62, -21, 20, 60].map((q, i) => <g key={q}><rect x={q - 21} y={[-58, -66, -64, -52][i]} width={43} height={[104, 116, 112, 94][i]} rx={21} fill={GU} /><path d={`M${q - 8} ${[-40, -48, -46, -36][i]} q8 -8 17 0`} stroke="#8FC1CC" strokeWidth={6} fill="none" /></g>)}
        <path d="M-88 34 Q-118 4 -92 -22 Q-66 -38 -40 -8 Q-22 14 -44 34 Q-64 50 -88 34 Z" fill={GU} /><path d="M-60 72 H52" stroke={ORO} strokeWidth={13} />
      </g>
    </g>
  </svg>;
};
/** «CLIC» junto al tornillo. */
export const Clic: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 || k >= 1 ? null : <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={`translate(${x} ${y - 30 * k}) rotate(-7) scale(${0.6 + 0.4 * rebote(k * 2)})`} opacity={k > 0.75 ? (1 - k) * 4 : 1}><text textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={104} fill={ORO} stroke={TINTA} strokeWidth={22} paintOrder="stroke" strokeLinejoin="round">¡CLIC!</text></g></svg>;

const TORN = [0.6, -0.36, 0.5];
export const tornillo = (giro: number, cam: Cam) => { const a = (giro * Math.PI) / 180; return proyecta3([TORN[0] * Math.cos(a) - TORN[1] * Math.sin(a), TORN[0] * Math.sin(a) + TORN[1] * Math.cos(a), TORN[2]], cam); };
/** Desplazamiento en pantalla (dm) → marco de la presa girada. */
export const caeLocal = (giro: number, dx: number, dy: number) => { const a = (-giro * Math.PI) / 180; return { dx: dx * Math.cos(a) - dy * Math.sin(a), dy: dx * Math.sin(a) + dy * Math.cos(a) }; };
/** La llave gira la presa sola, de g0 a g1, en dos tirones con clic. */
export const Gira: React.FC<{ f: number; d: number; g0: number; g1: number; cam?: Cam }> = ({ f, d, g0, g1, cam = CAM_BAJA }) => {
  const a = Math.round(d * 0.16), m = Math.round(d * 0.44), z = Math.round(d * 0.82), k = 0.5 * rebote(tramo(f, a, m)) + 0.5 * rebote(tramo(f, m + 1, z)), g = g0 + (g1 - g0) * k, c = acerca(cam, 0.1 + 0.05 * tramo(f, 0, d)), t = tornillo(g, c);
  return <AbsoluteFill style={{ transform: `translate(${golpe(f, a + 3, 5) + golpe(f, m + 4, 7)}px,0)` }}><Mano3D tipo="canto" sin giro={g} cam={c} /><Llave x={t.x} y={t.y} ang={-18 + 58 * k * (g1 < g0 ? -1 : 1)} /><Clic x={270} y={690} k={tramo(f, a + 3, m + 4)} /></AbsoluteFill>;
};

/* ---- rocódromo de frente ---- */
export const Muro: React.FC = () => <g>
  <rect x={-400} y={-700} width={1900} height={3300} fill="#D8D2C4" />
  {[-10, 430, 870, 1310].map((x) => <path key={x} d={`M${x} -700 V2600`} stroke="#BFB7A5" strokeWidth={5} />)}{[-440, 60, 560, 1060, 1560].map((y) => <path key={y} d={`M-400 ${y} H1500`} stroke="#BFB7A5" strokeWidth={5} />)}
  {Array.from({ length: 280 }, (_, k) => <circle key={k} cx={-380 + (k % 14) * 140 + (Math.floor(k / 14) % 2) * 70} cy={-620 + Math.floor(k / 14) * 126} r={7} fill="#8E897F" />)}
  <g style={{ filter: "drop-shadow(26px 32px 0 rgba(70,74,98,.55))" }} stroke={TINTA} strokeWidth={6} strokeLinejoin="round"><path d="M700 1500 L860 1310 L990 1510 Z" fill="#8FA3B8" /><path d="M860 1310 L990 1510 L850 1440 Z" fill="#667A92" /><path d="M700 1500 L850 1440 L990 1510 Z" fill="#A9BACB" /></g>
  <g style={{ filter: "drop-shadow(22px 26px 0 rgba(70,74,98,.55))" }} stroke={TINTA} strokeWidth={6} strokeLinejoin="round"><path d="M700 170 L890 220 L780 350 Z" fill="#A9BACB" /><path d="M890 220 L780 350 L800 260 Z" fill="#667A92" /></g>
  {([[90, 520, "#7A55D6", 0.8, 20], [900, 560, "#3FA76A", 0.9, 30], [905, 1010, "#7A55D6", 0.7, -20], [60, 1330, "#3FA76A", 0.85, 10], [300, 1590, "#7A55D6", 0.7, 0], [200, 60, "#3FA76A", 0.8, 12], [860, 40, "#7A55D6", 0.8, -14], [760, 1650, "#3FA76A", 0.8, 8]] as const).map(([x, y, c, s, r], i) => <PresaR key={i} x={x} y={y} c={c} s={s} r={r} />)}
</g>;
const num = (a: number | undefined, b: number | undefined, t: number, x: number) => L(a ?? x, b ?? x, t);
/** Mezcla de posturas. `pies` y `mano` permiten que los pies o la otra mano vayan a otro ritmo que el cuerpo (y se despeguen un poco al moverse). */
export const mezclaP = (a: Postura, b: Postura, t: number, pies = t, mano = t): Postura => {
  const mueve = (p: Pt, q: Pt, k: number): Pt => { const r = LP(p, q, k); return Math.hypot(p.x - q.x, p.y - q.y) < 8 ? r : { x: r.x, y: r.y - 34 * Math.sin(Math.PI * k) }; };
  return { ...(t < 0.5 ? a : b), cadera: LP(a.cadera, b.cadera, t), incl: L(a.incl, b.incl, t), manoD: LP(a.manoD, b.manoD, t), manoI: mueve(a.manoI, b.manoI, mano), pieD: mueve(a.pieD, b.pieD, sv(Math.min(1, pies * 2))), pieI: mueve(a.pieI, b.pieI, sv(Math.max(0, pies * 2 - 1))), dirD: num(a.dirD, b.dirD, t, -90), dirI: num(a.dirI, b.dirI, t, -90), codoDP: a.codoDP && b.codoDP ? LP(a.codoDP, b.codoDP, t) : undefined, palmaD: a.palmaD ?? b.palmaD };
};
export type Vista = { x: number; y: number; w: number };
export const mezclaV = (a: Vista, b: Vista, t: number): Vista => ({ x: L(a.x, b.x, t), y: L(a.y, b.y, t), w: L(a.w, b.w, t) });
/** Vista: x,y = esquina de arriba a la izquierda; w = ancho visible (alto = w·16/9). */
export const V_BAJA: Vista = { x: 30, y: 45, w: 930 }, V_ALTA: Vista = { x: 10, y: -190, w: 930 }, V_LADO: Vista = { x: -70, y: -47, w: 960 };
export const Roco: React.FC<{ v: Vista; p: Postura; gesto?: Gesto; giro: number; azules: [number, number][]; children?: React.ReactNode; tiembla?: number; brilla?: number }> = ({ v, p, gesto, giro, azules, children, tiembla = 0, brilla = 0 }) => {
  const f = useCurrentFrame(), r = Math.sin(f / 11) * 3, t = Math.sin(f * 2.2) * 4 * tiembla, q: Postura = { ...p, cadera: { x: p.cadera.x + t, y: p.cadera.y + r } };
  return <svg width={1080} height={1920} viewBox={`${v.x} ${v.y} ${v.w} ${(v.w * 16) / 9}`} style={{ position: "absolute", inset: 0 }}>
    <defs><radialGradient id="luzG" cx=".42" cy=".42" r=".75"><stop offset=".4" stopColor="#fff" stopOpacity={0.12} /><stop offset="1" stopColor="#2A2F45" stopOpacity={0.5} /></radialGradient></defs>
    <Muro />{azules.map(([x, y], k) => <PresaR key={k} x={x} y={y} c="#2F7DE0" />)}
    <PresaChica x={540} y={700} giro={giro} />
    {brilla > 0 && <g transform={`translate(540 700) rotate(${-giro}) scale(1.12)`}><path d="M-68 -12 H68" stroke="#fff" strokeWidth={26} strokeLinecap="round" opacity={brilla * (0.55 + 0.35 * Math.sin(f / 2.5))} /><path d="M-58 -46 L-74 -76 M0 -50 V-86 M58 -46 L74 -76" stroke={ORO} strokeWidth={13} strokeLinecap="round" opacity={brilla} /></g>}
    <Espalda p={q} gesto={gesto} /><rect x={v.x} y={v.y} width={v.w} height={(v.w * 16) / 9} fill="url(#luzG)" />
    {children}
  </svg>;
};
/** Flecha que crece con k y empuja con un vaivén. */
export const Fuerza: React.FC<{ x: number; y: number; ang: number; c?: string; k: number }> = ({ x, y, ang, c = ORO, k }) => { const f = useCurrentFrame(), v = 8 * Math.sin(f / 3), a = (ang * Math.PI) / 180, e = 1.15 * rebote(k); return k <= 0 ? null : <g transform={`translate(${x + Math.cos(a) * v} ${y + Math.sin(a) * v}) rotate(${ang}) scale(${e}) rotate(${-ang})`}><FlechaR x={0} y={0} ang={ang} c={c} /></g>; };
