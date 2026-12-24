// Los tres días de ella, el descanso y el aviso.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { Cuerpo3 } from "../Altos/Cuerpo3";
import { cayendo, deFrente, sentado } from "../Altos/poses";
import { mezcla, type Pose } from "../Altos/esqueleto";
import { AM, Cam3, Polvo, RO, T, VE, cl, mix, pop, sv, tr } from "../Altos/piezas";
import { Bloque, El, Esc, Estela, Suelo, X, n3, vuela } from "../Semana/Arranques";
import { Casa } from "../Semana/Casa";
import { fuenteTitulo } from "../../tema";
import { NARJ, Puntos, ROJ, Reloj, Rotulo, Semana3, TEAL, Trepa3, Via, apoyo, elArriba, elPie, presa, trepa } from "./comun";
const camY = (p: number) => 1290 - p * 100;
/** Redondel con él, el mismo día, a lo que salga. */
const Mientras: React.FC<{ k: number; z: number; r?: number; f: number; t?: "vuela" | "estira" }> = ({ k, z, r = 0, f, t = "vuela" }) => k <= 0 ? null : <div style={{ position: "absolute", left: 56, top: 850, width: 330, height: 330, transform: `scale(${k})` }}><div style={{ width: 330, height: 330, borderRadius: 165, overflow: "hidden", border: `10px solid ${T}`, boxSizing: "border-box" }}><svg width={330} height={330} viewBox="0 0 330 330"><g transform={`translate(165 165) scale(.46) translate(-560 ${-960})`}><Esc z={z}><Bloque t={t} z={z} />{t === "vuela" && <Estela y={960 + 4 * f} />}<El t={t} y={960 + 4 * f} g="alivio" r={r} sombra={false} /></Esc></g></svg></div><div style={{ position: "absolute", left: 105, top: -26, background: "#3F7F86", color: "#fff", border: `6px solid ${T}`, borderRadius: 18, padding: "0 24px 4px", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 48 }}>TÚ</div></div>;
export const sentada = (x: number): Pose => ({ ...sentado(x), hombros: n3(x - 4, 1461, 325), manoD: n3(x + 128, 1628, 366), manoI: n3(x - 136, 1628, 366), pieD: n3(x + 176, 1632, 150), pieI: n3(x - 180, 1632, 150) });

export const PLunes: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fd = pal("diez") ?? 56, fb = pal("bloques") ?? 76, fp = pal("primera") ?? 110, fs = pal("segunda.") ?? 134;
  const cortes = [0, fd - 3, fd + 11, fb + 5, fp - 6], i = cortes.filter((c) => f >= c).length - 1, z = [3, 1, 2, 0, 3][i], g = f - cortes[i], p = [0.9, 2, 1, 3, 2][i] + g / 15, n = Math.max(1, Math.min(14, Math.round(mix(1, 14, tr(f, fd - 3, fp - 8)))));
  return <AbsoluteFill><Cam3 x={540 + [0, 20, -20, 15, 0][i]} y={camY(p) + 20} z={1.36} r={[0, 2, -2, 2, 0][i]}><Esc z={z} esp={i % 2 === 1}><Via z={z} a={16} /><Trepa3 p={p} g="alivio" /></Esc></Cam3>
    {f >= fd - 3 && f < fp - 4 && <Rotulo t={<>BLOQUE <span style={{ color: AM }}>{n}</span></>} k={pop(f, fd - 3, 7)} y={1195} tam={72} />}<Rotulo t="A LA 1.ª O A LA 2.ª" k={pop(f, fp - 4, 7)} y={1195} f={TEAL} />
    <Mientras k={pop(f, fs - 2, 7)} z={1} f={f - fs} /><Semana3 ab={[1, 0, 0]} on={0} />{void d}</AbsoluteFill>;
};

const ENC = [0, 1, 2, 3, 4, 5];
/** Tablero de entreno a oscuras: rejilla de presas y las del bloque encendidas. */
const Tablero: React.FC<{ on: number }> = ({ on }) => <g><rect x={-1600} y={-1200} width={4400} height={2900} fill="#10151F" /><rect x={120} y={360} width={840} height={1250} rx={10} fill="#2B241D" stroke="#0A0D14" strokeWidth={10} />
  {Array.from({ length: 11 * 16 }, (_, i) => { const x = 170 + (i % 11) * 74, y = 410 + Math.floor(i / 11) * 76; return <path key={i} d={`M${x - 15} ${y - 6} q14 -13 28 1 q0 16 -15 17 q-15 -2 -13 -18 Z`} fill={(i * 7) % 3 ? "#8D8067" : "#4B463F"} />; })}
  {ENC.map((i) => { const e = cl((on - i * 2) / 5); return e <= 0 ? null : [presa(i), ...(i < 4 ? [apoyo(i)] : [])].map((q, j) => { const c = j ? "#3EA7FF" : i < 2 ? "#3BE07A" : i === 5 ? "#FF4A4A" : "#3EA7FF", w = j ? 0.75 : 1; return <g key={`${i}${j}`} opacity={e} transform={`translate(${q.x} ${q.y}) scale(${w})`}><circle r={74} fill={c} opacity={0.22} /><circle r={56} fill="none" stroke={c} strokeWidth={9} /><path d="M-42 -8 Q0 -22 42 -8 Q40 22 0 24 Q-40 22 -42 -8 Z" fill="#E6D8B4" /><path d="M-42 -8 Q0 6 42 -8 Q40 22 0 24 Q-40 22 -42 -8 Z" fill="#B9A67C" /></g>; }); })}</g>;
export const PMiercoles: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fm = pal("miércoles,") ?? 6, ft = pal("tope:") ?? 31, fc = pal("cinco") ?? 51, f3 = pal("tres") ?? 94, fu = pal("uno") ?? 127, f2 = pal("dos") ?? 143, fe = pal("entre") ?? 178;
  // tres intentos: cada uno llega un poco más arriba
  const T0 = [ft - 4, f3 - 4, fu - 11], TC = [fc + 26, f3 + 14, f2 - 6], PM = [2.55, 3.2, 3.7], i = f < T0[1] ? 0 : f < T0[2] ? 1 : 2, u = tr(f, T0[i], TC[i]), p = i === 0 ? PM[0] * u : mix(1.4, PM[i], u), g = f - TC[i], y0 = trepa(PM[i]).cadera.y, c = tr(g, 0, 8), y = mix(y0, 1560, c * c), suelo = g >= 8;
  const cae: Pose = mezcla(trepa(PM[i]), cayendo(X + 10, y), sv(tr(g, 0, 3))), cy = g > 0 ? mix(camY(PM[i]) + 60, 1450, sv(tr(g, 0, 10))) : camY(p) + 60;
  const pose = suelo ? mezcla(cayendo(X + 10, 1560), sentada(X), sv(tr(g, 8, 13))) : cae, calma = sv(tr(f, f2, f2 + 30));
  return <AbsoluteFill style={{ background: "#10151F" }}><Cam3 x={540} y={cy + (suelo && g < 15 ? 10 * Math.sin(g * 2.4) * Math.exp(-(g - 8) / 3) : 0)} z={1.34}><Tablero on={f - fm + 2} /><Suelo />
    {g > 0 && !suelo && <Estela y={y} />}{g <= 0 ? <Trepa3 p={p} g="esfuerzo" esf={0.4 + 0.6 * u} /> : <Cuerpo3 q="ella" p={{ ...pose, nod: suelo ? mix(26, 8, calma) + 2 * Math.sin(f / 6) : 4 }} g={suelo ? "normal" : "esfuerzo"} cae={suelo ? 0 : -16} />}<Polvo x={X} y={1642} g={g - 7} s={1.4} n={12} piso c="#E9D9D4" /></Cam3>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 50% at 50% 48%, rgba(0,0,0,0) 55%, rgba(6,9,14,.75) 100%)" }} />
    {f < fc - 4 && <Rotulo t="ANTES, CALIENTA" k={pop(f, fm + 8, 7)} y={1195} f={AM} c={T} />}{f >= fc - 2 && f < f3 - 4 && <Rotulo t="5 BLOQUES MUY DUROS" k={pop(f, fc - 2, 7)} y={1195} f={ROJ} />}
    {f >= f3 - 4 && f < f2 - 4 && <Puntos t="INTENTO" n={i + 1} de={3} c={ROJ} />}
    {f >= f2 - 4 && <Reloj min={2} k={pop(f, f2 - 4, 8) * (1 - tr(f, fe + 2, fe + 6))} v={tr(f, f2 + 4, fe + 6)} y={720} />}<Rotulo t="4 MIN ENTRE BLOQUES" k={pop(f, fe + 6, 7)} y={1195} f={VE} c={T} tam={54} />
    <Semana3 ab={[1, tr(f, fm - 4, fm + 6), 0]} on={1} /></AbsoluteFill>;
};

export const PViernes: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fp = pal("peor:") ?? 18, fv = pal("viernes.") ?? 41, fa = (pal("aguantar:") ?? 68) - 14, fc = pal("cuatro") ?? 88, fs = pal("seguidos,") ?? 115, f3 = pal("tres") ?? 130, fy = (pal("así") ?? 186) - 12, fr = pal("rondas.") ?? 205;
  const sem = <Semana3 ab={[1, 1, tr(f, fv - 3, fv + 7)]} on={2} />;
  if (f < fa) { // él prueba la presa de ella y se queda a nada
    const t = 0.62 * sv(tr(f, 2, fp + 4)), g = f - fp - 8, c = tr(g, 0, 13), y = mix(950, 1540, c * c), b = mezcla(elPie, elArriba, t), p: Pose = g < 0 ? { ...b, agI: t > 0.05 ? 0 : 1, cadera: { ...b.cadera, x: b.cadera.x + Math.sin(f * 2.2) * 2.5 } } : g < 13 ? mezcla(b, vuela(y), sv(tr(g, 0, 4))) : mezcla(vuela(1540), sentado(X + 30), sv(tr(g, 13, 18)));
    return <AbsoluteFill><Cam3 x={560} y={g < 0 ? 830 : mix(830, 1430, sv(tr(g, 0, 14)))} z={1.32}><Esc z={0}><Bloque t="ella" z={0} aro={g < 0 ? 0.5 + 0.5 * Math.sin(f / 3) : 0} />{g > 1 && g < 13 && <Estela y={y} />}<Cuerpo3 q="el" p={p} g={g < 18 ? "esfuerzo" : "normal"} /><Polvo x={X + 20} y={1642} g={g - 12} s={1.5} n={12} piso c="#E9D9D4" /></Esc></Cam3>{sem}</AbsoluteFill>;
  }
  const desc = f >= f3 - 3 && f < fy, ron = f >= fy, paso = Math.max(5, (fr + 8 - fy) / 4), r = ron ? Math.min(4, 1 + Math.floor((f - fy) / paso)) : 1;
  const cor = [fa, fc + 6, fc + 17, fs], bi = Math.max(1, cor.filter((c) => f >= c).length), k = ron ? r - 1 : bi - 1, ini = ron ? fy + (r - 1) * paso : cor[bi - 1], z = [0, 1, 2, 3][k], pump = ron ? mix(0.35, 1, tr(f, fy, fr + 10)) : desc ? mix(0.4, 0.2, tr(f, f3, fy)) : mix(0, 0.4, tr(f, fa, f3)), p = [1, 2, 1, 3][k] + (f - ini) / (ron ? 12 : 14);
  return <AbsoluteFill>{desc ? <Cam3 x={540} y={1450} z={1.34}><Esc z={3}><Via z={3} a={8} /><Cuerpo3 q="ella" p={{ ...sentada(X), nod: 14 + 4 * Math.sin(f / 5) }} g="normal" /></Esc></Cam3>
    : <Cam3 x={540} y={camY(p) + 40} z={1.36} r={[0, 2, -2, 2][k]}><Esc z={z} esp={k % 2 === 1}><Via z={z} a={16} /><Trepa3 p={p} g={pump > 0.55 ? "esfuerzo" : "normal"} esf={pump > 0.5 ? pump : 0.1} /></Esc></Cam3>}
    {!desc && !ron && f < fc - 3 && <Rotulo t="2–3 GRADOS POR DEBAJO DE TU TOPE" k={pop(f, fa + 6, 7)} y={1195} f={AM} c={T} tam={46} />}{!desc && !ron && f >= fc - 3 && <Puntos t="BLOQUE" n={bi} de={4} c={NARJ} />}
    {desc && <Reloj min={3} k={pop(f, f3 - 3, 8)} v={tr(f, f3 + 6, fy - 4)} y={720} />}{ron && <Puntos t="RONDA" n={r} de={4} c={NARJ} />}
    {f >= fa + 6 && <div style={{ position: "absolute", left: 52, top: 560, width: 92, height: 500, borderRadius: 46, border: `9px solid ${T}`, background: "#fff", overflow: "hidden" }}><div style={{ position: "absolute", bottom: 0, width: "100%", height: `${100 * pump}%`, background: pump > 0.6 ? RO : NARJ }} /></div>}{f >= fa + 6 && <div style={{ position: "absolute", left: 18, top: 1072, width: 178, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 32, color: "#fff", WebkitTextStroke: `9px ${T}`, paintOrder: "stroke fill" }}>CANSANCIO</div>}{sem}</AbsoluteFill>;
};

export const PDescanso: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fd = pal("descanso.") ?? 34, fs = pal("sofá") ?? 76, r = sv(tr(f, 6, d - 12)), re = 3 * Math.sin(f / 14), b = deFrente(X, "ella", 128);
  const p: Pose = { ...b, cadera: n3(X, 1360, 90), hombros: n3(X, 1217 + re, 96), manoD: n3(X - 62, 1352, 190), manoI: n3(X + 62, 1352, 190), dirD: 170, dirI: 190, agD: 0.6, agI: 0.6, pieD: n3(X - 46, 1476, 250), pieI: n3(X + 46, 1476, 250), rodD: n3(-0.25, -0.5, 1), rodI: n3(0.25, -0.5, 1), nod: 0 };
  return <AbsoluteFill style={{ background: "#B98A5A" }}><AbsoluteFill style={{ transform: `translateY(-250px) scale(${1.12 + 0.0007 * f})`, transformOrigin: "480px 1250px" }}><Casa sofa><g transform={`translate(470 1400) scale(1.5) translate(${-X} -1368)`}><Cuerpo3 q="ella" p={p} g="alivio" sombra={false} /></g></Casa></AbsoluteFill>
    <div style={{ position: "absolute", top: 440, left: 70, width: 500, background: "rgba(20,27,38,.94)", borderRadius: 26, padding: "14px 26px 22px", fontFamily: fuenteTitulo, fontWeight: 800, color: "#fff", fontSize: 42, transform: `scale(${pop(f, fd - 6, 8)})` }}>RECUPERADA<div style={{ height: 34, borderRadius: 17, background: "#3A4658", overflow: "hidden", marginTop: 8 }}><div style={{ height: "100%", width: `${15 + 85 * r}%`, background: VE }} /></div></div>
    <Rotulo t="EL SOFÁ TAMBIÉN CUENTA" k={pop(f, fs, 7)} y={1195} f={AM} c={T} tam={54} /><Semana3 ab={[1, 1, 1]} /></AbsoluteFill>;
};
export const PAviso: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fa = pal("año") ?? 25, fq = pal("Quédate") ?? 51, fl = pal("lunes.") ?? 71, p = 1 + f / 20;
  return <AbsoluteFill><Cam3 x={540} y={camY(p) + 20} z={1.3}><Esc z={1}><Via z={1} a={14} /><Trepa3 p={p} g="alivio" /></Esc></Cam3>
    {f < fl - 5 ? <Rotulo t="¿MENOS DE 1 AÑO?" k={pop(f, fa - 8, 7)} y={1190} tam={64} /> : <Rotulo t="SOLO EL LUNES" k={pop(f, fl - 5, 7)} y={1190} f={TEAL} tam={72} />}<Semana3 ab={[1, 1, 1]} on={f >= fq ? 0 : -1} apaga={sv(tr(f, fq, fq + 10))} /></AbsoluteFill>;
};
