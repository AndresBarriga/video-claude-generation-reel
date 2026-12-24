// «Empezó después que tú» (E123 v7) · semana de ella, medidores y escalada continua con los personajes con volumen (Altos/Cuerpo3).
import React from "react";
import { useCurrentFrame } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Presa } from "../Altos/muro";
import { Cuerpo3 } from "../Altos/Cuerpo3";
import { cuelga, dePie, pieAlto } from "../Altos/poses";
import { mezcla, type Pose } from "../Altos/esqueleto";
import { AM, T, VE, cl, mix, pop, sv, tr } from "../Altos/piezas";
import { X, ZONA, n3 } from "../Semana/Arranques";
import type { Gesto } from "../Giro/Espalda";
export const TEAL = "#2FA8A0", ROJ = "#E2533F", NARJ = "#E3A33B";
export const SEM = [{ d: "LUN", t: "MOVERSE BIEN", c: TEAL }, { d: "MIÉ", t: "A TOPE", c: ROJ }, { d: "VIE", t: "AGUANTAR", c: NARJ }];
/** Semana de ella: cada día está tapado con «?» y se destapa. `ab[i]` = 0 tapado … 1 abierto; `on` = día activo. */
export const Semana3: React.FC<{ ab: number[]; on?: number; y?: number; quien?: string; k?: number; apaga?: number }> = ({ ab, on = -1, y = 1330, quien = "ELLA", k = 1, apaga = 0 }) => { const f = useCurrentFrame(); return <div style={{ position: "absolute", top: y, left: 50, width: 980, opacity: cl(k * 3), transform: `translateY(${(1 - k) * 60}px)`, fontFamily: fuenteTitulo, fontWeight: 800, display: "flex", gap: 14, alignItems: "stretch" }}>
  <div style={{ width: 150, borderRadius: 24, background: T, color: "#fff", fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>{quien}</div>
  {SEM.map((s, i) => { const a = ab[i], ver = a > 0.5, gx = Math.abs(1 - 2 * cl(a)), b = on === i ? 1 + 0.03 * Math.sin(f / 4) : 1; return <div key={i} style={{ flex: 1, height: 196, borderRadius: 24, overflow: "hidden", border: `7px solid ${on === i ? AM : T}`, background: ver ? "#fff" : "#8FA0B5", textAlign: "center", transform: `scale(${Math.max(0.04, gx) * b}, ${b})`, opacity: i > 0 ? 1 - 0.75 * apaga : 1 }}><div style={{ background: ver ? s.c : "#5B6B83", color: "#fff", fontSize: 38, height: 56, lineHeight: "56px" }}>{s.d}</div><div style={{ height: 126, display: "flex", alignItems: "center", justifyContent: "center", fontSize: ver ? 43 : 92, lineHeight: 1.02, color: ver ? T : "#fff" }}>{ver ? s.t : "?"}</div></div>; })}
</div>; };
/** Semana de él: los tres días, lo mismo. */
export const SemanaTu: React.FC<{ y?: number; n?: number; k?: number; t?: string; quien?: string; c?: string }> = ({ y = 1110, n = 3, k = 1, t = "ROCO", quien = "TÚ", c = "#3F7F86" }) => <div style={{ position: "absolute", top: y, left: 50, width: 980, opacity: cl(k * 3), transform: `translateY(${(1 - k) * 60}px)`, fontFamily: fuenteTitulo, fontWeight: 800, display: "flex", gap: 14 }}><div style={{ width: 150, borderRadius: 24, background: T, color: "#fff", fontSize: 46, display: "flex", alignItems: "center", justifyContent: "center" }}>{quien}</div>{["LUN", "MIÉ", "VIE"].map((d, i) => <div key={d} style={{ flex: 1, height: 196, borderRadius: 24, overflow: "hidden", border: `7px solid ${T}`, background: "#fff", textAlign: "center", opacity: i < n ? 1 : 0.35 }}><div style={{ background: c, color: "#fff", fontSize: 38, height: 56, lineHeight: "56px" }}>{d}</div><div style={{ height: 126, display: "flex", alignItems: "center", justifyContent: "center", fontSize: t.length > 6 ? 43 : 60, lineHeight: 1.02, color: T }}>{i < n ? t : ""}</div></div>)}</div>;
export const Rotulo: React.FC<{ t: React.ReactNode; k: number; y?: number; c?: string; f?: string; tam?: number }> = ({ t, k, y = 1210, c = "#fff", f = "rgba(20,27,38,.94)", tam = 60 }) => k <= 0 ? null : <div style={{ position: "absolute", top: y, width: 1080, textAlign: "center", opacity: cl(k * 3), transform: `scale(${0.75 + 0.25 * k})` }}><span style={{ display: "inline-block", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: tam, lineHeight: 1.1, color: c, background: f, border: `6px solid ${T}`, borderRadius: 24, padding: "10px 34px 14px" }}>{t}</span></div>;
/** Reloj de descanso que se vacía. */
export const Reloj: React.FC<{ min: number; v: number; k: number; x?: number; y?: number }> = ({ min, v, k, x = 820, y = 640 }) => k <= 0 ? null : <svg style={{ position: "absolute", left: x - 150, top: y - 150, transform: `scale(${k})` }} width={300} height={300} viewBox="-150 -150 300 300"><circle r={132} fill="#fff" stroke={T} strokeWidth={14} /><circle r={98} fill="none" stroke={VE} strokeWidth={34} pathLength={100} strokeDasharray={`${100 * (1 - v)} 200`} transform="rotate(-90)" /><text textAnchor="middle" y={18} fontFamily={fuenteTitulo} fontWeight={800} fontSize={70} fill={T}>{min}</text><text textAnchor="middle" y={54} fontFamily={fuenteTitulo} fontWeight={800} fontSize={32} fill={T}>MIN</text></svg>;
export const Puntos: React.FC<{ n: number; de: number; y?: number; c?: string; t?: string; k?: number }> = ({ n, de, y = 1215, c = AM, t, k = 1 }) => <div style={{ position: "absolute", top: y, width: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 12, opacity: cl(k * 3) }}><div style={{ background: "rgba(20,27,38,.94)", borderRadius: 40, padding: "12px 28px", display: "flex", gap: 12, alignItems: "center", fontFamily: fuenteTitulo, fontWeight: 800, color: "#fff", fontSize: 46 }}>{t}{Array.from({ length: de }, (_, i) => <span key={i} style={{ width: 44, height: 44, borderRadius: 22, background: i < n ? c : "#4A5668", transform: `scale(${i === n - 1 ? 1.15 : 1})` }} />)}</div></div>;

// ——— Escalada continua de ella: presas en zigzag; cada mano salta una y el pie de ese lado la sigue.
export const PASO = 100, BASE = 1130;
export const presa = (i: number) => ({ x: X + (i % 2 ? 84 : -84) + ((i * 53) % 37) - 18, y: BASE - i * PASO });
export const apoyo = (i: number) => ({ x: X + (i % 2 ? 78 : -78) + ((i * 31) % 27) - 13, y: BASE - i * PASO + 450 });
export const trepa = (p: number, esf = 0, f = 0): Pose => {
  const m = Math.floor(p), u = p - m, s = sv(tr(u, 0.05, 0.75)), h = sv(tr(u, 0.12, 0.72)), q = sv(tr(u, 0.3, 0.92)), par = ((m % 2) + 2) % 2 === 0, A = presa(m), B = presa(m + 1), C = presa(m + 2), a = apoyo(m), b = apoyo(m + 1), c = apoyo(m + 2);
  const mv = { x: mix(A.x, C.x, h), y: mix(A.y, C.y, h) - 14 * Math.sin(h * Math.PI), n: 82 + 56 * Math.sin(h * Math.PI) }, pv = { x: mix(a.x, c.x, q), y: mix(a.y, c.y, q) - 20, n: 52 + 60 * Math.sin(q * Math.PI) }, fijaM = { ...B, n: 82 }, fijaP = { x: b.x, y: b.y - 20, n: 52 };
  const my = mix((A.y + B.y) / 2, (B.y + C.y) / 2, s), t = esf * Math.sin(f * 2.1) * 2.5, lado = (par ? 1 : -1) * 16 * Math.sin(s * Math.PI), y = my + 294;
  return { cadera: n3(X + lado + t, y, 122), hombros: n3(X + lado * 0.4 + t * 0.6, y - 142, 106), giro: 0, mira: par ? -96 : 96, nod: 12, manoI: par ? mv : fijaM, manoD: par ? fijaM : mv, agI: par && h > 0.05 && h < 0.9 ? 0.15 : 1, agD: !par && h > 0.05 && h < 0.9 ? 0.15 : 1, pieI: par ? pv : fijaP, pieD: par ? fijaP : pv, codoD: n3(1, 0.7, 0.5), codoI: n3(-1, 0.7, 0.5) };
};
export const Trepa3: React.FC<{ p: number; g?: Gesto; esf?: number }> = ({ p, g = "normal", esf = 0 }) => { const f = useCurrentFrame(); return <Cuerpo3 q="ella" p={trepa(p, esf, f)} g={g} cae={10 * Math.sin(p * Math.PI * 2)} />; };
export const Via: React.FC<{ z: number; de?: number; a?: number }> = ({ z, de = -1, a = 24 }) => { const c = ZONA[z].b; return <g>{Array.from({ length: a - de }, (_, j) => j + de).map((i) => <g key={i}><Presa x={apoyo(i).x} y={apoyo(i).y} c={c[0]} s={c[1]} o={c[2]} pie w={0.55} /><Presa x={presa(i).x} y={presa(i).y} c={c[0]} s={c[1]} o={c[2]} w={0.72} /></g>)}</g>; };
// ——— El paso de ella (y el que él intenta)
export const sacaPaso = (t: number): Pose => mezcla(pieAlto(X, "ella"), dePie(X), t);
export const elPie = pieAlto(X, "el");
export const elArriba: Pose = { ...cuelga(X, "el"), cadera: n3(X + 74, 846, 112), hombros: n3(X + 40, 676, 100), mira: 90, nod: 12, manoD: n3(X + 40, 641, 82), manoI: n3(X - 96, 457, 82), pieD: n3(X + 170, 980, 52), pieGD: -30, rodD: n3(1, -0.1, 0.3), pieI: n3(X - 10, 1130, 70), pieGI: 60, rodI: n3(-1, 0, 0.4), codoD: n3(1, 0.4, 0.6), alzaI: 10 };
void pop;
