// E153 · la roca de fondo (pintada una vez) y quien asegura, de frente y mirándote. Todo lo que se mueve entra por props de 0 a 1.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { fuenteTitulo } from "../../tema";
import { Cuerpo3 } from "../Altos/Cuerpo3";
import { mezcla, type Pose, type V3 } from "../Altos/esqueleto";
import type { Gesto } from "../Giro/Espalda";
import { Nota } from "./Roca";
export const T = "#141B26", VE = "#45C08A", AM = "#FFC83D", RO = "#FF4B3A";
export const X = 540, Y0 = 1632, y = (d: number) => Y0 - d;
const v3 = (a: number, b: number, n: number): V3 => ({ x: a, y: b, n });
export const BASE: Pose = { cadera: v3(X, y(336), 120), hombros: v3(X, y(508), 120), giro: 180, mira: 180, nod: 0, manoD: v3(X - 84, y(262), 210), manoI: v3(X + 70, y(520), 230), dirD: 190, dirI: 10, agD: 1, agI: 1, pieD: v3(X - 58, Y0, 130), pieI: v3(X + 58, Y0, 130), pieGD: 140, pieGI: -140, codoD: v3(-1, 0.3, 0.2), codoI: v3(1, 0.5, 0.2), alza: 0, alzaI: 0 };
export const CHARLA: Pose = { ...BASE, mira: 92, manoI: v3(X + 168, y(560), 200), dirI: 40, agI: 0 }, MOVIL: Pose = { ...BASE, mira: 148, manoI: v3(X + 118, y(470), 240), dirI: 6 }, SUELTA: Pose = { ...BASE, manoD: v3(X - 196, y(628), 200), dirD: -14, agD: 0, codoD: v3(-1, 0.6, 0.2) };
export { mezcla };
type P2 = [number, number];
const L = (a: number, b: number, t: number) => a + (b - a) * t, LP = (a: P2[], b: P2[], t: number) => a.map((p, i): P2 => [L(p[0], b[i][0], t), L(p[1], b[i][1], t)]);
const suave = (p: P2[]) => p.map(([a, b], i) => { if (!i) return `M${a} ${b}`; const o = p[Math.max(0, i - 2)], q = p[i - 1], n = p[Math.min(p.length - 1, i + 1)], k = 1 / 6; return `C${q[0] + (a - o[0]) * k} ${q[1] + (b - o[1]) * k} ${a - (n[0] - q[0]) * k} ${b - (n[1] - q[1]) * k} ${a} ${b}`; }).join(" ");
export const Soga: React.FC<{ d: string; w?: number; corre?: number; luz?: string }> = ({ d, w = 15, corre = 0, luz }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round">{luz && <path d={d} stroke={luz} strokeWidth={w * 3.4} opacity={0.55} />}<path d={d} stroke={T} strokeWidth={w * 1.75} /><path d={d} stroke="#B8460E" strokeWidth={w * 1.25} /><path d={d} stroke="#FF6A1F" strokeWidth={w * 0.85} /><path d={d} stroke="#FFC29A" strokeWidth={w * 0.2} strokeDasharray="9 12" strokeDashoffset={corre} /></g>;
export type A = { p?: Pose; g?: Gesto; /** cuerda floja hasta el suelo */ floja?: number; /** cabo de freno sin mano */ suelta?: number; /** la mano guía ya no lleva la cuerda */ guia?: number; movil?: number; brilla?: number; n?: number | string; /** salto de la nota */ sn?: number; menos?: string; km?: number; corre?: number; /** se aparta a un lado de la línea de caída */ lado?: number; luz?: string; aroMano?: number; colMano?: string; sub?: React.ReactNode };
const Puno: React.FC<{ a: number; b: number; k?: number }> = ({ a, b, k = 1 }) => k < 0.5 ? null : <rect x={a - 24} y={b - 20} width={48} height={38} rx={17} fill="#B97E55" stroke={T} strokeWidth={5} />;
export const Aseg: React.FC<{ a: A }> = ({ a }) => {
  const p = a.p ?? BASE, fl = a.floja ?? 0, su = a.suelta ?? 0, gu = a.guia ?? 1, ap: P2 = [X + 6, y(322)], mi: P2 = [p.manoI.x, p.manoI.y], fr: P2 = [p.manoD.x, p.manoD.y], TX = X + 200 - 200 * (a.lado ?? 0) * 0;
  const tensa: P2[] = [ap, [L(X + 30, L(ap[0], mi[0], 0.5), gu), L(y(430), (ap[1] + mi[1]) / 2, gu)], [L(X + 62, mi[0], gu), L(y(540), mi[1], gu)], [X + 92, y(700)], [X + 118, y(900)], [X + 144, y(1100)], [X + 172, y(1400)], [TX, -900]], bolsa: P2[] = [ap, [X + 100, y(190)], [X + 128, y(10)], [X + 262, y(-40)], [X + 312, y(20)], [X + 292, y(420)], [X + 272, y(1000)], [X + 236, -900]];
  const sube = suave(LP(tensa, bolsa, fl)), freno = suave(LP([[ap[0] - 12, ap[1] + 8], fr, [fr[0] - 14, fr[1] + 110], [X - 130, y(40)], [X - 210, y(-12)]], [[ap[0] - 12, ap[1] + 12], [X - 34, y(230)], [X - 62, y(130)], [X - 120, y(20)], [X - 200, y(-14)]], su));
  return <g><ellipse cx={X} cy={Y0 + 4} rx={170} ry={26} fill={T} opacity={0.35} /><g transform={`translate(${X - 250} ${Y0 + 2})`}>{[0, 1, 2, 3].map((i) => <Soga key={i} d={`M-74 ${-i * 15} q74 26 148 0 q-74 -26 -148 0`} w={12} corre={a.corre} />)}</g>
    <Cuerpo3 q="el" p={p} g={a.g ?? "normal"} az={0} sombra={false} />
    <rect x={ap[0] - 24} y={ap[1] - 22} width={48} height={50} rx={13} fill="#2F6FD0" stroke={T} strokeWidth={7} /><circle cx={ap[0]} cy={ap[1] - 30} r={13} fill="none" stroke="#DDE5EC" strokeWidth={8} />
    <Soga d={sube} corre={a.corre} luz={a.luz} /><Soga d={freno} corre={a.corre} /><Puno a={fr[0]} b={fr[1]} k={1 - su * 4} /><Puno a={mi[0]} b={mi[1]} k={gu * (1 - fl)} />
    {(a.movil ?? 0) > 0.02 && <g transform={`translate(${mi[0] + 2} ${mi[1] - 52}) rotate(8) scale(${a.movil})`}><rect x={-44} y={-78} width={88} height={156} rx={15} fill={T} /><rect x={-36} y={-68} width={72} height={136} rx={9} fill="#9BE3FF" />{[0, 1, 2].map((i) => <rect key={i} x={-28} y={-60 + (((i * 46 - (a.brilla ?? 0)) % 138) + 138) % 138 * 0.85} width={56} height={26} rx={5} fill={["#FF8A4C", "#45C08A", "#4C8DDB"][i]} />)}<rect x={-50} y={34} width={60} height={40} rx={18} fill="#B97E55" stroke={T} strokeWidth={5} /></g>}
    {(a.aroMano ?? 0) > 0.02 && <g><circle cx={fr[0]} cy={fr[1]} r={70 * (a.aroMano ?? 0)} fill="none" stroke={T} strokeWidth={22} /><circle cx={fr[0]} cy={fr[1]} r={70 * (a.aroMano ?? 0)} fill="none" stroke={a.colMano ?? RO} strokeWidth={12} /></g>}
    {a.n !== undefined && <g transform={`translate(${X - 20} ${y(708) - 176}) scale(${(a.sn ?? 1) * 0.82}) translate(${-(X - 20)} ${-(y(708) - 176)})`}><Nota x={X - 20} y={y(708) - 176} n={a.n} /></g>}
    {a.menos && (a.km ?? 0) > 0 && <text x={X + 214} y={y(708) - 130 - 60 * (1 - Math.min(1, a.km ?? 0)) } textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={150 * Math.min(1, a.km ?? 0)} fill={a.menos.startsWith("+") ? VE : RO} stroke={T} strokeWidth={24} paintOrder="stroke" strokeLinejoin="round">{a.menos}</text>}{a.sub}</g>;
};
/** Plano: cámara sobre la roca (con algo de paralaje) y la figura. (x, y) = punto del muñeco que queda en el centro útil. */
export const Plano: React.FC<{ cx?: number; cy?: number; z?: number; sx?: number; dx?: number; rojo?: number; encima?: React.ReactNode; children: React.ReactNode }> = ({ cx = X, cy = 1184, z = 1.18, sx = 0, dx = 0, rojo = 0, encima, children }) => { const k = 1 + (z / 1.18 - 1) * 0.55; return <AbsoluteFill style={{ background: T, overflow: "hidden" }}>
  <div style={{ position: "absolute", inset: 0, transform: `translate(${Math.max(-18, Math.min(18, sx * 0.6)) - (cx - X) * 0.5 * k}px, ${(1184 - cy) * 0.5 * k}px) scale(${Math.max(1.04, k)})`, transformOrigin: "50% 72%" }}><Img src={staticFile("piezas/diez/roca.jpg")} style={{ width: 1080, height: 1920 }} /></div>
  <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><defs><linearGradient id="dz-t" x2="0" y2="1"><stop stopColor={T} stopOpacity=".55" /><stop offset="1" stopColor={T} stopOpacity="0" /></linearGradient></defs><g transform={`translate(${X + sx} 1302) scale(${z}) translate(${-cx + dx} ${-cy})`}>{children}</g><rect width={1080} height={620} fill="url(#dz-t)" />{rojo > 0 && <rect width={1080} height={1920} fill={RO} opacity={rojo} />}{encima}</svg></AbsoluteFill>; };
