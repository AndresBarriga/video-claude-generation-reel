// E104 v6 «¿Le pones piedra o no?». Divulgativo con estructura viral: patadón de gancho → pregunta que la gente ya tiene
// (¿se le pone piedra?) → qué es y cómo se sigue → guiño escalador (aproximación) → tradiciones (Escocia, Andes, Cruz de
// Ferro) → respuesta con matiz → bichos → CTA en pregunta.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing, spring, random } from "remotion";
import { Chip } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";
import { Paisaje, Andando, SUELO, IKER, NEREA, VERDE, AMA, ROJO, T, F, cl, type P } from "./comun";
import { Pegatina } from "./piezas";
import { HitoR, Roca, PiernaBota, TOPE_H } from "./rocas";
import { DVasBien } from "./Explica";

const HX = 1200;
const GY = SUELO(HX);
const Cam: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode; dx?: number; dy?: number }> = ({ cx, cy, z, children, dx = 0, dy = 0 }) => (
  <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={`translate(${540 + dx} ${960 + dy}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g></svg></AbsoluteFill>
);
const Stamp: React.FC<{ t: string; k: number; fps: number; top?: number; c?: string; tam?: number }> = ({ t, k, fps, top = 1420, c = ROJO, tam = 110 }) => {
  if (k < 0) return null;
  const s = spring({ frame: k, fps, config: { damping: 10, stiffness: 170 } });
  return <div style={{ position: "absolute", top, width: 1080, textAlign: "center", transform: `scale(${1.6 - 0.6 * s}) rotate(-4deg)`, opacity: Math.min(1, (k + 1) / 2) }}>
    <span style={{ fontFamily: F, fontWeight: 900, fontSize: tam, color: "#fff", background: c, border: `10px solid ${T}`, borderRadius: 26, padding: "4px 34px", boxShadow: `8px 10px 0 ${T}` }}>{t}</span>
  </div>;
};
const Rot: React.FC<{ t: string; k: number; c?: string; top?: number; tam?: number }> = ({ t, k, c = "#fff", top = 1440, tam = 96 }) => k < 0 ? null : (
  <div style={{ position: "absolute", top, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: tam, lineHeight: 1.05, color: c, WebkitTextStroke: `10px ${T}`, paintOrder: "stroke", transform: `scale(${interpolate(k, [0, 4], [0.7, 1], cl)})` }}>{t}</div>
);

/** Persona de cuerpo entero que coloca una piedra: el brazo delantero llega a `obj` (mundo) con cinemática inversa
 *  (hombro → codo → mano, largos reales) y la mano agarra la piedra. `suelta` 0–1: la deja en `obj` y recoge el brazo. */
const L1 = 52, L2 = 50, rad = (g: number) => (g * Math.PI) / 180, deg = (r: number) => (r * 180) / Math.PI;
const Colocador: React.FC<{ x: number; yb: number; obj: [number, number]; aspecto: any; quien?: "joe" | "simon"; s?: number; suelta?: number; inclina?: number; cara?: any; mochila?: string; mira?: 1 | -1; piedra?: boolean }> = ({ x, yb, obj, aspecto, quien = "joe", s = 1.25, suelta = 0, inclina = 18, cara = "normal", mochila, mira = 1, piedra = true }) => {
  const hip = yb - 128 * s;
  const hom: [number, number] = [Math.sin(rad(180 - inclina)) * 88, Math.cos(rad(180 - inclina)) * 88];
  // objetivo de la mano en coordenadas del personaje (sin escala, mirando a +x); en reposo, colgando junto a la cadera
  const tgt: [number, number] = [((obj[0] - x) / s) * mira, (obj[1] - 20 * s - hip) / s];
  const reposo: [number, number] = [hom[0] + 20, hom[1] + 96];
  const k = Easing.inOut(Easing.cubic)(Math.min(1, suelta));
  const t: [number, number] = [tgt[0] + (reposo[0] - tgt[0]) * k, tgt[1] + (reposo[1] - tgt[1]) * k];
  const dx = t[0] - hom[0], dy = t[1] - hom[1], dd = Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy));
  const phi = deg(Math.atan2(dx, dy)), alfa = deg(Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + dd * dd - L2 * L2) / (2 * L1 * dd)))));
  const a1 = phi + alfa; // codo hacia abajo/afuera
  const e: [number, number] = [hom[0] + Math.sin(rad(a1)) * L1, hom[1] + Math.cos(rad(a1)) * L1];
  const a2 = deg(Math.atan2(hom[0] + (dx / Math.hypot(dx, dy)) * dd - e[0], hom[1] + (dy / Math.hypot(dx, dy)) * dd - e[1]));
  const m: [number, number] = [e[0] + Math.sin(rad(a2)) * L2, e[1] + Math.cos(rad(a2)) * L2];
  const W = (p: [number, number]): [number, number] => [x + p[0] * s * mira, hip + p[1] * s];
  const mw = W(m), sk = aspecto.piel ?? "#E6B58F";
  return (
    <g>
      <Escalador x={x} y={hip} s={s} quien={quien} aspecto={aspecto} mira={mira} cara={cara} mochila={mochila}
        angulos={{ torso: inclina, cabeza: 18, brazoA: [a1, a2], brazoB: [-8, 4], piernaA: [12, 2], piernaB: [-6, 0] }} />
      {piedra && suelta < 1 && k < 0.05 && <g transform={`translate(${mw[0] + 2 * s * mira} ${mw[1] + 17 * s})`}><Roca rx={27 * s} ry={14 * s} seed="mano" tono="ocre" trazo={4} liquen={false} /></g>}
      {/* mano que agarra: palma por encima, pulgar delante */}
      <g transform={`translate(${mw[0]} ${mw[1]}) scale(${s * mira} ${s})`}>
        <path d="M-14 -8 Q-12 -20 2 -20 Q16 -19 16 -6 L15 8 Q11 12 8 7 L7 12 Q3 15 0 10 L-1 13 Q-5 15 -7 10 L-8 6 Q-15 4 -14 -8 Z" fill={sk} stroke={T} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M10 -6 Q20 -4 18 6" stroke={T} strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};
const EXC = { chaqueta: "#C8402E", chaquetaSombra: "#962E20", pantalon: "#3C4A5E", casco: null, pelo: "#6B4A2A", peinado: "corto", piel: "#E6B58F", pielSombra: "#C99570", manos: "piel" };

/** Montón grande de piedras (cumbre, apacheta, Cruz de Ferro). Origen = centro de la base. */
const Monton: React.FC<{ x: number; y: number; w: number; h: number; seed: string; tz?: number; tonos?: ("gris" | "caliza" | "oscura" | "ocre")[] }> = ({ x, y, w, h, seed, tz = 4, tonos = ["gris", "caliza", "oscura", "ocre"] }) => {
  const filas = 6, out: React.ReactNode[] = [];
  for (let r = 0; r < filas; r++) {
    const k = 1 - r / filas, ancho = w * (0.15 + 0.85 * k), n = Math.max(1, Math.round(7 * k + 1)), yy = y - (r / filas) * h - 10;
    for (let i = 0; i < n; i++) {
      const rr = (q: string) => random(`${seed}${r}-${i}${q}`);
      const xx = x - ancho / 2 + (ancho * (i + 0.5)) / n + (rr("x") - 0.5) * 16, rx = (w / 9) * (0.75 + rr("r") * 0.5) * (0.6 + 0.4 * k);
      out.push(<g key={`${r}-${i}`} transform={`translate(${xx} ${yy - rr("y") * 10}) rotate(${(rr("a") - 0.5) * 20})`}><Roca rx={rx} ry={rx * 0.55} seed={`${seed}${r}${i}`} tono={tonos[Math.floor(rr("t") * tonos.length)]} trazo={tz} /></g>);
    }
  }
  return <g><ellipse cx={x} cy={y + 6} rx={w * 0.58} ry={18} fill="#000" opacity={0.2} />{out}</g>;
};

/** Barra fija con las tres tradiciones: la activa crece y las pasadas llevan ✓. */
const Tradiciones: React.FC<{ activa: number; k: number }> = ({ activa, k }) => {
  const L = ["ESCOCIA", "ANDES", "CAMINO DE SANTIAGO"];
  return <div style={{ position: "absolute", top: 420, width: 1080, display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap" }}>
    {L.map((t, i) => <div key={i} style={{ fontFamily: F, fontWeight: 900, fontSize: i === activa ? 50 : 38, padding: "8px 18px", borderRadius: 18, border: `6px solid ${T}`, background: i < activa ? VERDE : i === activa ? AMA : "#F6F1E7", color: i < activa ? "#fff" : T, opacity: i > activa ? 0.6 : 1, transform: `scale(${i === activa ? interpolate(k, [0, 6], [0.8, 1], cl) : 1})`, boxShadow: `5px 6px 0 ${T}` }}>{i < activa ? "✓ " : ""}{t}</div>)}
  </div>;
};

/** Fondo de pantalla (coordenadas de pantalla). */
const Fondo: React.FC<{ cielo: [string, string]; montes: string; nieve?: boolean; suelo: string; linea?: number; children?: React.ReactNode }> = ({ cielo, montes, nieve, suelo, linea = 1250, children }) => (
  <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920}>
    <defs><linearGradient id="fcielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={cielo[0]} /><stop offset="1" stopColor={cielo[1]} /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#fcielo)" />
    <path d={`M-50 ${linea - 120} L180 ${linea - 480} L360 ${linea - 260} L560 ${linea - 560} L780 ${linea - 280} L960 ${linea - 430} L1130 ${linea - 200} L1130 ${linea} L-50 ${linea} Z`} fill={montes} />
    {nieve && <path d={`M180 ${linea - 480} L235 ${linea - 410} L200 ${linea - 400} L130 ${linea - 410} Z M560 ${linea - 560} L630 ${linea - 470} L585 ${linea - 480} L540 ${linea - 455} L495 ${linea - 480} Z`} fill="#F4F8FB" />}
    <path d={`M-50 ${linea - 30} Q540 ${linea - 90} 1130 ${linea - 20} L1130 1920 L-50 1920 Z`} fill={suelo} />
    {children}
  </svg></AbsoluteFill>
);

// 1 · «Esto en la montaña no se hace.» Frame 0 = impacto de la patada: piedras saltando, polvo, temblor.
export const KGancho: React.FC<P> = () => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), IMP = 9, t = f - IMP + 2; // fotogramas 0–8: hito entero y la pierna cogiendo carrerilla
  const pre = Math.min(1, f / IMP), ang = f < IMP ? 9 + 15 * Math.pow(pre, 2.2) : 24 + 26 * (1 - Math.exp(-t / 5));
  const g = f - IMP, sh = g >= 0 ? 16 * Math.exp(-g / 5) : 0;
  const snap = interpolate(g, [0, 3], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Cam cx={lerpN(HX - 120, HX + 60, snap)} cy={GY - 160} z={lerpN(1.75, 2.3, snap) + (g < 0 ? f * 0.01 : 0)} dx={sh * Math.sin(f * 2.3)} dy={sh * Math.cos(f * 1.7)}>
        <Paisaje cx={HX} />
        <HitoR x={HX} y={GY} s={1.6} patada={t} seed="k" />
        {g >= 0 && Array.from({ length: 9 }, (_, i) => { const a = -Math.PI * (0.1 + 0.8 * (i / 8)), u = t / 18; return <circle key={i} cx={HX + Math.cos(a) * 140 * u * 1.6 + 20} cy={GY - 6 + Math.sin(a) * 50 * u} r={(18 + i % 3 * 8) * (0.6 + u)} fill="#E8DFD0" opacity={Math.max(0, 0.75 - u * 0.6)} />; })}
        {g >= 0 && g < 7 && <path d={Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, r = i % 2 ? 40 : 95; return `${i ? "L" : "M"}${HX - 40 + Math.cos(a) * r * (1 + g * 0.12)} ${GY - 140 + Math.sin(a) * r * (1 + g * 0.12)}`; }).join(" ") + " Z"} fill="#FFE16A" stroke={T} strokeWidth={5} opacity={1 - g / 7} />}
        <PiernaBota hx={HX - 560} hy={GY - 900} largo={830} ang={ang} s={0.72} estela={g < 0 ? pre * 0.8 : Math.exp(-g / 5)} />
      </Cam>
      {g < 0 && <Pegatina t="HITO" x={760} y={700} k={f + 4} fps={fps} fondo="#fff" tam={70} rot={5} />}
      <Stamp t="✗ ESTO NO" k={g + 1} fps={fps} />
    </AbsoluteFill>
  );
};

// 2 · «¿Pero ponerle una piedra encima? Mucha gente lo hace. ¿Está bien o no? Te lo explico, y tiene más historia de lo que crees.»
export const KPregunta: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame();
  const fG = pal("gente") ?? Math.round(d * 0.3), fE = pal("bien") ?? Math.round(d * 0.45), fX = pal("historia") ?? Math.round(d * 0.75);
  const baja = interpolate(f, [2, 20], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) }), suelta = interpolate(f, [fG - 4, fG + 8], [0, 1], cl);
  const PY = GY + TOPE_H * 1.6 - 15, s = 1.25;
  // «mucha gente»: tras soltar la suya, entran más piedras de otros (manos fuera de cuadro no: caen desde la mano del que pasa, en cortes rápidos)
  const otros: number[] = [];
  const flip = f >= fE && f < fX ? Math.floor((f - fE) / 5) % 2 : -1;
  return (
    <AbsoluteFill>
      <Cam cx={HX - 40 + interpolate(f, [fG, fX], [0, 60], cl)} cy={GY - 230} z={interpolate(f, [0, d], [1.75, 2.05], cl)}>
        <Paisaje cx={HX} />
        <HitoR x={HX} y={GY} s={1.6} seed="k" />
        {suelta > 0 && <g transform={`translate(${HX + 6 + 2 * s} ${PY - 3 * s})`}><Roca rx={27 * s} ry={14 * s} seed="mano" tono="ocre" trazo={4} liquen={false} /></g>}
        {otros.map((k, i) => k > 0 ? <g key={i} transform={`translate(${HX + [-14, 18, 2][i]} ${PY - 3 * s - 26 - i * 22 - 80 * (1 - k)})`}><Roca rx={[22, 18, 14][i]} ry={[11, 10, 8][i]} seed={`otro${i}`} tono={(["gris", "caliza", "oscura"] as const)[i]} trazo={4} /></g> : null)}
        <Colocador x={HX - 190} yb={GY} obj={[HX + 6, PY - 90 * (1 - baja)]} suelta={suelta} aspecto={EXC} mochila="#5B6B3A" />
      </Cam>
      <Pegatina t="¿PIEDRA ENCIMA?" x={540} y={1250} k={f - 6} fps={fps} tam={76} rot={-4} />
      {otros.map((k, i) => k > 0 && f < fE + 4 ? <Pegatina key={i} t="+1" x={[700, 820, 760][i]} y={[760, 680, 600][i]} k={f - fG - 8 - i * 7} fps={fps} fondo="#fff" tam={60} rot={[6, -6, 3][i]} /> : null)}
      {f >= fG && f < fE && <Pegatina t="MUCHA GENTE" x={300} y={680} k={f - fG} fps={fps} fondo="#fff" tam={58} rot={-6} />}
      {flip >= 0 && <Stamp t={flip ? "✗ ¿MAL?" : "✓ ¿BIEN?"} k={2 + ((f - fE) % 5)} fps={fps} c={flip ? ROJO : VERDE} top={1430} />}
      {f >= fX && <div style={{ position: "absolute", top: 1420, width: 1080, display: "flex", justifyContent: "center", gap: 18 }}>
        {[["⛰️", "ESCOCIA"], ["🦙", "ANDES"], ["✝️", "SANTIAGO"]].map(([e, t], i) => { const k = spring({ frame: f - fX - i * 4, fps, config: { damping: 10 } }); return <div key={i} style={{ transform: `scale(${k}) rotate(${(i - 1) * 4}deg)`, background: "#F6F1E7", border: `7px solid ${T}`, borderRadius: 22, padding: "10px 16px", boxShadow: `6px 7px 0 ${T}`, textAlign: "center", fontFamily: F, fontWeight: 900, color: T }}><div style={{ fontSize: 70 }}>{e}</div><div style={{ fontSize: 30 }}>{t}</div></div>; })}
      </div>}
      {f >= fX && <Chip texto="📜 tiene historia" tam={50} k={interpolate(f, [fX, fX + 8], [0, 1], cl)} top={1690} />}
    </AbsoluteFill>
  );
};

// 3 · «Esto es un hito. Marca caminos que casi no se ven: cuando dudas, ves uno… y sabes que vas bien.»
export const KEs: React.FC<P> = (p) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame();
  return <AbsoluteFill><DVasBien {...p} />{f < p.d * 0.35 && <Pegatina t="ESTO ES UN HITO" x={540} y={760} k={f - 1} fps={fps} tam={80} rot={-3} />}</AbsoluteFill>;
};

// 6 · Re-gancho «¿Y lo de la piedra? Aquí viene lo curioso.»
export const KRe: React.FC<P> = ({ d }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Cam cx={HX - 50} cy={GY - 260} z={interpolate(f, [0, d], [1.9, 2.2], cl)}>
        <Paisaje cx={HX} />
        <HitoR x={HX} y={GY} s={1.6} seed="k" />
        <Colocador x={HX - 190} yb={GY} obj={[HX + 6, GY + TOPE_H * 1.6 - 70 - 6 * Math.sin(f / 4)]} aspecto={EXC} mochila="#5B6B3A" />
      </Cam>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 35%, rgba(10,14,24,.55) 90%)" }} />
      <Pegatina t="¿Y LA PIEDRA?" x={540} y={1420} k={f - 1} fps={fps} fondo={AMA} tam={100} rot={-3} />
      <Pegatina t="LO CURIOSO 👀" x={540} y={1600} k={f - Math.round(d * 0.45)} fps={fps} fondo="#fff" tam={60} rot={4} />
    </AbsoluteFill>
  );
};

// 7 · Escocia: cumbre con su montón; una mano sube su piedra; tarjeta con la bendición en gaélico.
export const KEscocia: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fB = pal("bendición") ?? Math.round(d * 0.3);
  const z = interpolate(f, [0, d], [1, 1.06], cl), baja = interpolate(f, [6, 30], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) }), suelta = interpolate(f, [32, 44], [0, 1], cl);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${z})` }}>
        <Fondo cielo={["#8FA9BF", "#D7E1E8"]} montes="#6F8A6A" suelo="#7E8C5A" linea={1300}>
          {/* brezo */}
          {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={random(`bx${i}`) * 1080} cy={1300 + random(`by${i}`) * 600} r={10 + random(`br${i}`) * 16} fill={i % 2 ? "#8C5A8C" : "#6E7F45"} opacity={0.8} />)}
          <path d="M690 1120 V880" stroke={T} strokeWidth={8} />
          <g transform="translate(690 880)"><rect width={130} height={86} fill="#1F5DAA" stroke={T} strokeWidth={6} /><path d="M0 0 L130 86 M130 0 L0 86" stroke="#fff" strokeWidth={14} /><rect width={130} height={86} fill="none" stroke={T} strokeWidth={6} /></g>
          <Monton x={640} y={1340} w={400} h={230} seed="esc" tonos={["gris", "oscura", "caliza"]} />
          {suelta > 0 && <g transform={`translate(${600} ${1340 - 230 - 12})`}><Roca rx={27 * 1.9} ry={14 * 1.9} seed="mano" tono="ocre" trazo={4} liquen={false} /></g>}
          <Colocador x={360} yb={1350} s={1.9} obj={[600, 1340 - 230 - 6 - 80 * (1 - baja)]} suelta={suelta} aspecto={{ ...EXC, chaqueta: "#2F5C8F", chaquetaSombra: "#1F4068", pelo: "#C9832E" }} mochila="#3A4656" />
        </Fondo>
      </AbsoluteFill>
      <Tradiciones activa={0} k={f} />
      {f >= fB && <div style={{ position: "absolute", left: 90, top: 1430, width: 900, background: "#F7F4EE", border: `10px solid ${T}`, borderRadius: 26, padding: "22px 30px", boxShadow: `8px 10px 0 ${T}`, fontFamily: F, color: T, transform: `rotate(-2deg) scale(${spring({ frame: f - fB, fps, config: { damping: 12 } })})` }}>
        <div style={{ fontWeight: 700, fontStyle: "italic", fontSize: 40 }}>«Cuiridh mi clach air do chàrn»</div>
        <div style={{ fontWeight: 900, fontSize: 50, marginTop: 8 }}>«Pondré una piedra en tu montón»</div>
      </div>}
    </AbsoluteFill>
  );
};

/** Llama sencilla de perfil, mirando a +x. */
const Llama: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-40, -14, 22, 46].map((lx, i) => <rect key={i} x={lx} y={-70} width={14} height={70 + (i % 2 ? Math.sin(t / 4) * 3 : 0)} rx={5} fill="#EDE3D2" stroke={T} strokeWidth={5} />)}
    <ellipse cx={4} cy={-90} rx={70} ry={40} fill="#F3EADB" stroke={T} strokeWidth={6} />
    <path d="M50 -110 Q62 -170 66 -210 L96 -210 Q92 -160 78 -100 Z" fill="#F3EADB" stroke={T} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={92} cy={-214} rx={34} ry={20} fill="#F3EADB" stroke={T} strokeWidth={6} />
    <path d="M72 -228 l-6 -30 l14 22 M86 -230 l2 -30 l8 26" fill="#F3EADB" stroke={T} strokeWidth={5} strokeLinejoin="round" />
    <circle cx={100} cy={-218} r={4} fill={T} />
    {/* borlas de colores */}
    <circle cx={74} cy={-244} r={8} fill="#D9493A" stroke={T} strokeWidth={3} /><circle cx={90} cy={-246} r={8} fill="#3A7BD5" stroke={T} strokeWidth={3} />
  </g>
);

// 8 · Andes: apacheta en un paso alto, ofrenda de coca; un viajero añade su piedra; una llama mirando.
export const KAndes: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fO = pal("ofrenda") ?? Math.round(d * 0.6), fA = pal("apacheta,") ?? Math.round(d * 0.35);
  const baja = interpolate(f, [4, 26], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) }), suelta = interpolate(f, [28, 40], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Fondo cielo={["#4E8FD8", "#BFDDF5"]} montes="#9C7A5C" nieve suelo="#C2A578" linea={1300}>
        {Array.from({ length: 26 }, (_, i) => <path key={i} d={`M${random(`ix${i}`) * 1080} ${1320 + random(`iy${i}`) * 560} l-8 -40 m8 40 l4 -46 m-4 46 l12 -38`} stroke="#B49A4A" strokeWidth={5} />)}
        <Monton x={600} y={1350} w={420} h={250} seed="apa" tonos={["ocre", "gris", "caliza", "oscura"]} />
        {/* hojas de coca */}
        {f > fO - 4 && [[-60, -40], [30, -20], [90, -70], [-20, -110]].map(([dx, dy], i) => <ellipse key={i} cx={560 + dx} cy={1350 - 250 + 50 + dy * 0.3} rx={16} ry={8} transform={`rotate(${i * 40} ${560 + dx} ${1350 - 250 + 50 + dy * 0.3})`} fill="#4E8A32" stroke={T} strokeWidth={3} opacity={interpolate(f, [fO - 4 + i * 2, fO + i * 2], [0, 1], cl)} />)}
        {suelta > 0 && <g transform={`translate(${570} ${1350 - 250 - 12})`}><Roca rx={27 * 1.9} ry={14 * 1.9} seed="mano" tono="ocre" trazo={4} liquen={false} /></g>}
        <Colocador x={330} yb={1360} s={1.9} obj={[570, 1350 - 250 - 6 - 80 * (1 - baja)]} suelta={suelta} aspecto={{ ...EXC, chaqueta: "#B5332A", chaquetaSombra: "#7E2019", pelo: "#1E1A16", piel: "#B98058", pielSombra: "#94603D" }} mochila="#C8A23A" />
        <Llama x={850} y={1560} s={2.0} t={f} />
      </Fondo>
      <Tradiciones activa={1} k={f} />
      <Pegatina t="APACHETA" x={540} y={680} k={f - fA} fps={fps} tam={90} rot={-3} />
      <Pegatina t="OFRENDA A LA PACHAMAMA" x={540} y={1700} k={f - fO} fps={fps} fondo={AMA} tam={56} rot={2} />
    </AbsoluteFill>
  );
};

// 9 · Cruz de Ferro: poste alto con la cruz de hierro sobre un gran montón; un peregrino lanza su piedra traída de casa.
export const KFerro: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fC = pal("casa.") ?? Math.round(d * 0.8), fF = pal("ferro,") ?? Math.round(d * 0.4);
  const u = interpolate(f, [fC - 14, fC + 4], [0, 1], cl), px = lerpN(300, 560, u), py = 1150 - Math.sin(u * Math.PI) * 220 + u * (1060 - 1150);
  return (
    <AbsoluteFill>
      <Fondo cielo={["#F2A65A", "#FCE3B8"]} montes="#7A6A80" suelo="#8D8A5E" linea={1330}>
        <Monton x={600} y={1360} w={640} h={300} seed="fer" />
        <rect x={588} y={760} width={24} height={340} fill="#7A4A2A" stroke={T} strokeWidth={6} />
        <g transform="translate(600 760)"><path d="M-6 -110 H6 V-60 H50 V-48 H6 V20 H-6 V-48 H-50 V-60 H-6 Z" fill="#3A3A40" stroke={T} strokeWidth={6} strokeLinejoin="round" /></g>
        {/* peregrino de espaldas (guiño: Nerea con la concha) */}
        <g transform={`translate(${230 - 1000} ${1490 - SUELO(1000)})`}><Andando x={1000} aspecto={NEREA} quien="simon" paso={0} quieto mira={1} mochila="#5B6B3A" /><g transform={`translate(${1000 - 70} ${SUELO(1000) - 190})`}><path d="M0 0 q20 -34 40 0 q-20 12 -40 0 Z" fill="#F2D38A" stroke={T} strokeWidth={4} /></g></g>
        {u > 0 && u < 1 && <g transform={`translate(${px} ${py}) rotate(${u * 400})`}><Roca rx={20} ry={11} seed="casa" tono="ocre" trazo={4} liquen={false} /></g>}
        {u >= 1 && <g transform="translate(560 1060)"><Roca rx={20} ry={11} seed="casa" tono="ocre" trazo={4} liquen={false} /></g>}
      </Fondo>
      <Tradiciones activa={2} k={f} />
      <Pegatina t="CRUZ DE FERRO · LEÓN" x={540} y={1620} k={f - fF} fps={fps} tam={62} rot={-3} />
      <Pegatina t="🏠 → PIEDRA DE CASA" x={540} y={1780} k={f - fC + 6} fps={fps} fondo={AMA} tam={60} rot={2} />
    </AbsoluteFill>
  );
};
const lerpN = (a: number, b: number, t: number) => a + (b - a) * t;

// 10 · «Pero eso son montones rituales. ¿Y en un hito de camino? Ni una.»: primero las tres tradiciones agrupadas como
//      RITUALES; luego el excursionista con la piedra en alto sobre un hito de camino y el sello «NI UNA ✗».
export const KEntonces: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fH = pal("hitos") ?? Math.round(d * 0.5), fN = pal("tocan.") ?? Math.round(d * 0.85);
  if (f < fH - 3) return (
    <AbsoluteFill style={{ background: "#2E3A48" }}>
      <Tradiciones activa={3} k={f} />
      {[["ESCOCIA", "⛰️"], ["ANDES", "🦙"], ["CRUZ DE FERRO", "✝️"]].map(([t, e], i) => <Pegatina key={i} t={`${e} ${t}`} x={540} y={760 + i * 170} k={f - i * 3} fps={fps} fondo="#F6F1E7" tam={64} rot={i % 2 ? 3 : -3} />)}
      {f >= 10 && <div style={{ position: "absolute", top: 1310, width: 1080, textAlign: "center", transform: `scale(${(1.5 - 0.5 * spring({ frame: f - 10, fps, config: { damping: 9, stiffness: 170 } })) * (1 + 0.03 * Math.sin(f / 3))}) rotate(-5deg)` }}>
        <span style={{ fontFamily: F, fontWeight: 900, fontSize: 118, color: T, background: "linear-gradient(#FFE27A, #F2B233)", border: `10px solid ${T}`, borderRadius: 999, padding: "10px 60px", boxShadow: `0 0 60px #FFD54A, 8px 10px 0 ${T}` }}>✨ RITUALES ✨</span>
      </div>}
    </AbsoluteFill>
  );
  const g = f - fH + 3;
  return (
    <AbsoluteFill>
      <Cam cx={HX - 50} cy={GY - 230} z={interpolate(g, [0, d - fH], [1.75, 1.95], cl)}>
        <Paisaje cx={HX} />
        <Senda x0={HX - 900} x1={HX + 900} />
        <HitoR x={HX} y={GY} s={1.6} seed="k" />
        <Colocador x={HX - 190} yb={GY} obj={[HX + 6, GY + TOPE_H * 1.6 - 70 - 6 * Math.sin(f / 4)]} aspecto={EXC} mochila="#5B6B3A" />
      </Cam>
      <Pegatina t="HITO DE CAMINO" x={540} y={600} k={g} fps={fps} fondo="#fff" tam={70} rot={-3} />
      <Stamp t="✗ NO SE TOCAN" k={f - fN} fps={fps} top={1400} />
    </AbsoluteFill>
  );
};
const Senda: React.FC<{ x0: number; x1: number; a?: number }> = ({ x0, x1, a = 1 }) => {
  const n = 24, pts = Array.from({ length: n }, (_, i) => x0 + (x1 - x0) * i / (n - 1));
  return <path d={`M${pts.map((x) => `${x} ${SUELO(x) + 30}`).join(" L")}`} stroke="#DDD4C4" strokeWidth={50} strokeLinecap="round" fill="none" opacity={a} />;
};


// v7 (E107) · APERTURA nueva (palanca de alcance, informe 13-dic): primer plano cerrado de la mano con la piedra encima del hito,
// el resto oscurecido (un solo sujeto, sin ruido) y «NO LA PONGAS» grande desde el fotograma 0. La mano baja despacio: no llega.
export const KApertura: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame();
  const fQ = pal("quites") ?? Math.round(d * 0.3), fS = pal("siguiente") ?? Math.round(d * 0.6);
  const atras = Easing.inOut(Easing.cubic)(interpolate(f, [fS - 6, fS + 18], [0, 1], cl));
  const z = 3.0 - 0.25 * Math.min(1, f / Math.max(1, fS)) - 1.55 * atras, cx = HX - 20 + 520 * atras, cy = GY - 150 - 60 * atras;
  const sube = interpolate(f, [fQ - 2, fQ + 8], [0, 1], cl); // al decir «quites», la mano se aparta con la piedra
  const viene = interpolate(f, [fS, d], [HX + 980, HX + 760], cl);
  const vela = 1 - atras * 0.85;
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={cy} z={z}>
        <Paisaje cx={HX + 400} />
        <Senda x0={HX - 900} x1={HX + 1500} />
        <HitoR x={HX} y={GY} s={1.6} seed="k" />
        <HitoR x={HX + 520} y={SUELO(HX + 520) + 30} s={1.1} seed="k2" />
        <HitoR x={HX + 900} y={SUELO(HX + 900) + 30} s={0.9} seed="k3" />
        <Colocador x={HX - 190} yb={GY} obj={[HX + 6 - 40 * sube, GY + TOPE_H * 1.6 - 70 - 6 * Math.sin(f / 4) - 90 * sube]} aspecto={EXC} mochila="#5B6B3A" />
        {atras > 0 && <Andando x={viene} aspecto={NEREA} quien="simon" paso={f * 0.42} mira={-1} mochila="#5B6B3A" />}
      </Cam>
      <div style={{ position: "absolute", inset: 0, opacity: vela, background: "radial-gradient(circle at 50% 45%, rgba(10,14,24,0) 28%, rgba(10,14,24,.88) 62%)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1290, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 116, lineHeight: 1, color: "#fff", WebkitTextStroke: "8px #0A0E18", paintOrder: "stroke fill" }}>{f < fQ ? "NO LA PONGAS" : "NI LA QUITES"}</div>
      {f >= fS && <Pegatina t="EL SIGUIENTE VA POR AQUÍ →" x={540} y={1490} k={f - fS} fps={fps} fondo={AMA} tam={58} rot={-2} />}
      {f < fS && <Stamp t="✗" k={f < fQ ? f - 2 : f - fQ} fps={fps} top={1440} tam={90} />}
    </AbsoluteFill>
  );
};

// 10b · «Si lo modificas, puedes confundir a quien venga detrás: puede seguir un camino equivocado pensando que está
//       siguiendo una señal.» El hito cambia de forma (piedras añadidas que lo ladean y apuntan fuera del camino); luego
//       una excursionista llega, lo «lee» y se va por donde no es, hacia un cortado.
export const KLia: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fC = pal("confundir") ?? Math.round(d * 0.25), fE = pal("equivocado") ?? Math.round(d * 0.6);
  const mod = interpolate(f, [2, fC], [0, 1], cl);
  const u = Easing.inOut(Easing.quad)(interpolate(f, [fC + 4, d - 6], [0, 1], cl));
  const xN = HX - 520 + u * 1400, cx = HX + 120 + u * 620;
  return (
    <AbsoluteFill>
      <Cam cx={cx} cy={GY - 220} z={1.35}>
        <Paisaje cx={HX + 300} />
        {/* el camino bueno sigue a la izquierda-abajo; a la derecha, un cortado */}
        <Senda x0={HX - 1100} x1={HX + 200} />
        <path d={`M${HX + 200} ${SUELO(HX + 200) + 30} Q${HX + 500} ${SUELO(HX + 500) + 140} ${HX + 900} ${SUELO(HX + 900) + 260}`} stroke="#DDD4C4" strokeWidth={50} strokeLinecap="round" fill="none" />
        <path d={`M${HX + 980} ${SUELO(HX + 980) - 10} L${HX + 1000} 2600 L${HX + 2600} 2600 L${HX + 2600} ${SUELO(HX + 980) - 10} Z`} fill="#8FA7B8" />
        <HitoR x={HX} y={GY} s={1.6} seed="k" />
        {/* piedras añadidas: el hito «apunta» ahora hacia la derecha */}
        {/* piedras puestas en el suelo en fila desde el hito hacia el ramal malo: ahora «señala» fuera del camino */}
        {[130, 220, 310, 400].map((dx, i) => { const t0 = 0.1 + i * 0.2, k = Math.max(0, Math.min(1, (mod - t0) * 6)); const x = HX + dx, y = SUELO(x) + 30 + dx * 0.12; return mod > t0 ? <g key={i} transform={`translate(${x} ${y - 14 - 60 * (1 - k) * (1 - k)})`}><Roca rx={36} ry={18} seed={`mod${i}`} tono="caliza" /></g> : null; })}
        <Andando x={xN} aspecto={NEREA} quien="simon" paso={f * 0.42} quieto={u >= 1} cara={u >= 1 ? "miedo" : "normal"} mochila="#5B6B3A" />
      </Cam>
      <Pegatina t="MODIFICADO" x={540} y={600} k={f - 4} fps={fps} fondo="#fff" tam={70} rot={-4} />
      {f >= fE && <Stamp t="✗ CAMINO EQUIVOCADO" k={f - fE} fps={fps} top={1420} tam={80} />}
      {/* El cortado, dibujado en pantalla para que se lea: el suelo se acaba a la derecha y debajo, vacío y árboles diminutos. */}
      {u > 0.55 && (() => { const a = interpolate(u, [0.55, 0.8], [0, 1], cl), tr = (1 - a) * 300; return (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, transform: `translateX(${tr}px)` }}>
          <defs><linearGradient id="abismo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9DB4C6" /><stop offset="1" stopColor="#4C6275" /></linearGradient></defs>
          <path d="M772 1345 L1080 1345 L1080 1920 L772 1920 Z" fill="url(#abismo)" />
          {[840, 880, 930, 985, 1040].map((x, i) => <path key={i} d={`M${x} 1870 l-10 24 h20 Z`} fill="#3E5A3A" opacity={0.8} />)}
          <path d="M740 1345 L776 1345 L790 1400 L770 1470 L796 1560 L778 1660 L800 1780 L784 1920 L740 1920 Z" fill="#7A6A58" stroke={T} strokeWidth={8} strokeLinejoin="round" />
          {[0, 1, 2].map((i) => { const y = 1360 + ((f * 9 + i * 170) % 520); return <circle key={i} cx={815 + i * 14} cy={y} r={7 - i * 2} fill="#8C7A66" opacity={0.85} />; })}
          
        </svg>); })()}
      {u > 0.85 && <Pegatina t="⚠ CORTADO" x={800} y={740} k={Math.round((u - 0.85) * 60)} fps={fps} fondo={ROJO} c="#fff" tam={64} rot={4} />}
    </AbsoluteFill>
  );
};

// 11 · «Así que añadir una piedra a uno que ya existe… es tradición. Lo que no: moverlos, tirarlos o hacer torres nuevas,
//      porque el siguiente que pase puede seguirlas.»
export const KRespuesta: React.FC<P> = ({ d, pal }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame();
  const fT = pal("tradición.") ?? Math.round(d * 0.25), fN = pal("no:") ?? Math.round(d * 0.35);
  const f1 = pal("moverlos,") ?? fN + 8, f2 = pal("tirarlos") ?? f1 + 10, f3 = pal("torres") ?? f2 + 10, fS = pal("siguiente") ?? Math.round(d * 0.8);
  const ext = interpolate(f, [4, fT], [0, 1], cl);
  const Item: React.FC<{ t: string; k: number; y: number }> = ({ t, k, y }) => k < 0 ? null : <text x={330} y={y} fontFamily={F} fontWeight={900} fontSize={56} fill={T} opacity={Math.min(1, k / 4)}>✗ {t}</text>;
  return (
    <AbsoluteFill style={{ background: "#2E3A48" }}>
      <div style={{ position: "absolute", left: 90, top: 330, width: 900, height: 560, background: "#F6F1E7", border: `10px solid ${T}`, borderRadius: 36, boxShadow: `10px 12px 0 ${T}`, overflow: "hidden" }}>
        <svg viewBox="0 0 900 560" width={880} height={540}>
          <rect y={430} width={900} height={130} fill="#C9BFAE" />
          <HitoR x={200} y={440} s={1.9} extra={ext} seed="r" />
          <text x={400} y={130} fontFamily={F} fontWeight={900} fontSize={64} fill={T}>+1 PIEDRA</text>
          <text x={400} y={210} fontFamily={F} fontWeight={900} fontSize={50} fill={T}>a uno que</text>
          <text x={400} y={270} fontFamily={F} fontWeight={900} fontSize={50} fill={T}>ya existe</text>
          {f >= fT && <text x={400} y={390} fontFamily={F} fontWeight={900} fontSize={66} fill={VERDE}>✓ TRADICIÓN</text>}
        </svg>
      </div>
      {f >= fN - 2 && <div style={{ position: "absolute", left: 90, top: 960, width: 900, height: 620, background: "#F6F1E7", border: `10px solid ${T}`, borderRadius: 36, boxShadow: `10px 12px 0 ${T}`, overflow: "hidden", transform: `scale(${spring({ frame: f - fN + 2, fps, config: { damping: 12 } })})` }}>
        <svg viewBox="0 0 900 620" width={880} height={600}>
          <text x={40} y={90} fontFamily={F} fontWeight={900} fontSize={60} fill={ROJO}>LO QUE NO:</text>
          <Item t="MOVERLOS" k={f - f1} y={220} />
          <Item t="TIRARLOS" k={f - f2} y={330} />
          <Item t="TORRES NUEVAS" k={f - f3} y={440} />
          <g transform="translate(160 520)"><HitoR x={0} y={0} s={2.6} torre seed="rt" /></g>
          {f >= fS && <text x={330} y={560} fontFamily={F} fontWeight={900} fontSize={48} fill={ROJO}>→ otros las siguen</text>}
        </svg>
      </div>}
    </AbsoluteFill>
  );
};

// 13 · CTA: Iker y Nerea en la cima de la vía junto al hito; Iker con su piedra en alto. «¿Tú le pones piedra?»
export const KCta: React.FC<P> = ({ d }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Cam cx={HX + 60} cy={GY - 250} z={1.7}>
        <Paisaje cx={HX} />
        <HitoR x={HX} y={GY} s={1.4} seed="k" />
        <Colocador x={HX - 175} yb={GY} obj={[HX + 4, GY + TOPE_H * 1.4 - 70 - 8 * Math.sin(f / 4)]} aspecto={IKER} />
        <Colocador x={HX + 175} yb={GY} mira={-1} quien="simon" piedra={false} inclina={14} obj={[HX + 34, GY + TOPE_H * 1.4 - 50 - 8 * Math.sin(f / 4)]} aspecto={NEREA} mochila="#5B6B3A" />
        
      </Cam>
      <Pegatina t="¿AÑADÍAS PIEDRAS" x={540} y={520} k={f - 1} fps={fps} fondo={AMA} tam={72} rot={-3} /><Pegatina t="SIN SABERLO?" x={540} y={640} k={f - 4} fps={fps} fondo={AMA} tam={72} rot={2} />
      <Pegatina t="SÍ 🪨" x={330} y={1460} k={f - 8} fps={fps} fondo={VERDE} c="#fff" tam={90} rot={-5} />
      <Pegatina t="NO 🙅" x={750} y={1460} k={f - 12} fps={fps} fondo={ROJO} c="#fff" tam={90} rot={5} />
      <Chip texto="Dímelo en comentarios 👇" tam={54} k={interpolate(f, [Math.round(d * 0.4), Math.round(d * 0.4) + 8], [0, 1], cl)} top={1640} />
    </AbsoluteFill>
  );
};

// v7 (E107) · re-gancho a mitad: «Y aun así, en tres sitios del mundo se hace a propósito.» Mismo plano que KRe.
export const KRe7: React.FC<P> = ({ d }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Cam cx={HX - 50} cy={GY - 260} z={interpolate(f, [0, d], [1.9, 2.2], cl)}>
        <Paisaje cx={HX} />
        <HitoR x={HX} y={GY} s={1.6} seed="k" />
        <Colocador x={HX - 190} yb={GY} obj={[HX + 6, GY + TOPE_H * 1.6 - 70 - 6 * Math.sin(f / 4)]} aspecto={EXC} mochila="#5B6B3A" />
      </Cam>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 35%, rgba(10,14,24,.55) 90%)" }} />
      <Pegatina t="3 SITIOS DEL MUNDO" x={540} y={1420} k={f - 1} fps={fps} fondo={AMA} tam={88} rot={-3} />
      <Pegatina t="A PROPÓSITO 👀" x={540} y={1590} k={f - Math.round(d * 0.5)} fps={fps} fondo="#fff" tam={64} rot={4} />
    </AbsoluteFill>
  );
};
// v7 (E107) · cierre con envío: Iker con su piedra en alto, Nerea le para la mano; «Mándaselo a quien siempre le añade una piedra.»
export const KCta7: React.FC<P> = ({ d }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Cam cx={HX + 60} cy={GY - 250} z={1.7}>
        <Paisaje cx={HX} />
        <HitoR x={HX} y={GY} s={1.4} seed="k" />
        <Colocador x={HX - 175} yb={GY} obj={[HX + 4, GY + TOPE_H * 1.4 - 70 - 8 * Math.sin(f / 4)]} aspecto={IKER} />
        <Colocador x={HX + 175} yb={GY} mira={-1} quien="simon" piedra={false} inclina={14} obj={[HX + 34, GY + TOPE_H * 1.4 - 50 - 8 * Math.sin(f / 4)]} aspecto={NEREA} mochila="#5B6B3A" />
      </Cam>
      <Pegatina t="✗ NI PONER NI QUITAR" x={540} y={560} k={f - 1} fps={fps} fondo={ROJO} c="#fff" tam={80} rot={-3} />
      <Chip texto="Mándaselo a quien siempre añade una piedra" tam={40} k={interpolate(f, [4, 12], [0, 1], cl)} top={1520} />
    </AbsoluteFill>
  );
};

// v7 (E107) · «Marca caminos que casi no se ven…» con la etiqueta «ESTO ES UN HITO» solo cuando el hito ya está en pantalla.
export const KEs7: React.FC<P> = (p) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame(), fH = p.pal("hito.") ?? Math.round(p.d * 0.85);
  return <AbsoluteFill><DVasBien {...p} />{f >= fH - 2 && <Pegatina t="ESTO ES UN HITO" x={540} y={760} k={f - fH + 2} fps={fps} tam={80} rot={-3} />}</AbsoluteFill>;
};
