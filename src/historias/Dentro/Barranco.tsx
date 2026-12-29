// E149 · el sitio: un barranco con pinos al amanecer y la pared de caliza de perfil (misma escala que Sexta/poses: 376 px = 1 m, cara de la pared en X0, suelo en SUELO).
import React from "react";
import { CH, PRESAS, SUELO, X0, Y } from "../Sexta/poses";
import type { Vista } from "../Sexta/comun";
const az = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const n = (x: number) => x.toFixed(1);
/** Loma con pinos recortados: `d` = densidad de árboles. */
const loma = (s: number, y: number, alto: number, d: number, arbol: number) => { const p: string[] = [`M-3200 ${y + 1900}`]; for (let x = -3200; x <= 3200; x += d) { const h = y + Math.sin(x / 520 + s) * alto + Math.sin(x / 190 + s * 2.3) * alto * 0.35; if (arbol) { const a = arbol * (0.65 + 0.6 * az(x + s * 97)); p.push(`L${n(x)} ${n(h)} l${n(d * 0.2)} ${n(-a * 0.32)} h${n(-d * 0.06)} l${n(d * 0.2)} ${n(-a * 0.36)} h${n(-d * 0.05)} l${n(d * 0.16)} ${n(-a * 0.32)} l${n(d * 0.16)} ${n(a * 0.32)} h${n(-d * 0.05)} l${n(d * 0.2)} ${n(a * 0.36)} h${n(-d * 0.06)} l${n(d * 0.2)} ${n(a * 0.32)}`); } else p.push(`L${n(x)} ${n(h)}`); } return p.join(" ") + ` V${y + 1900} Z`; };
const L1 = loma(0.4, 520, 60, 130, 0), L2 = loma(1.9, 690, 70, 74, 62), L3 = loma(3.1, 880, 60, 96, 120), L4 = loma(5.2, 1130, 50, 150, 240);
/** Paredes lejanas, con la cima plana y vetas. */
const MESAS = [[-1180, 210, 560, 460], [-420, 60, 420, 620], [240, 260, 520, 420]].map(([x, y, w, h], k) => { const t: string[] = [`M${x} ${y + h}`], N = 7; t.push(`L${x + 16} ${y + 70}`); for (let i = 0; i <= N; i++) t.push(`L${n(x + 40 + ((w - 80) * i) / N)} ${n(y + az(k * 31 + i) * 46)}`); t.push(`L${x + w - 10} ${y + 90} L${x + w} ${y + h} Z`); return { d: t.join(" "), v: [...Array(9)].map((_, i) => `M${n(x + 60 + (i * (w - 110)) / 8)} ${n(y + 70 + az(k * 7 + i) * 60)} v${n(140 + az(k * 13 + i) * 190)}`).join(" "), x, y, w, h }; });
/** Cielo, sol y lomas: van más despacio que la pared al mover la cámara. */
export const Lejos: React.FC<{ v: Vista }> = ({ v }) => { const e = Math.pow(v.z, 0.28), dy = (Y(1.2) - v.y) * v.z * 0.16, dx = (380 - v.x) * v.z * 0.12; return <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, width: 1080, height: 1920 }}>
  <defs><linearGradient id="bq-c" x2="0" y2="1"><stop stopColor="#4F93B4" /><stop offset=".45" stopColor="#A9D0D2" /><stop offset=".72" stopColor="#FBE3B9" /><stop offset="1" stopColor="#F6C58E" /></linearGradient></defs>
  <rect width={1080} height={1920} fill="url(#bq-c)" />
  <g transform={`translate(${540 + dx} ${960 + dy}) scale(${e}) translate(-200 -700)`}>
    <circle cx={-330} cy={330} r={210} fill="#FFF1CF" opacity={0.55} /><circle cx={-330} cy={330} r={128} fill="#FFF7E2" />
    {([[-700, -260, 1.1], [60, -420, 0.8], [420, -120, 1.2], [-260, -640, 0.9], [300, -900, 1.2], [-600, -1180, 1]] as const).map(([x, y, s], i) => <path key={i} transform={`translate(${x} ${y}) scale(${s})`} d="M-210 20 Q-180 -14 -120 -8 Q-96 -56 -30 -46 Q20 -86 82 -44 Q150 -50 160 -4 Q210 -6 214 20 Z" fill="#fff" opacity={0.7} />)}
    <path d={L1} fill="#9DBFC3" />{MESAS.map((m) => <g key={m.x}><path d={m.d} fill="#D9A98B" /><path d={m.v} stroke="#B98570" strokeWidth={15} strokeLinecap="round" fill="none" opacity={0.75} /><path d={`M${m.x + m.w * 0.62} ${m.y + 26} L${m.x + m.w - 10} ${m.y + 90} L${m.x + m.w} ${m.y + m.h} H${m.x + m.w * 0.7} Z`} fill="#A9786F" opacity={0.55} /></g>)}
    <path d={L2} fill="#7FAE9F" /><path d="M-3200 800 H3200 V900 H-3200 Z" fill="#fff" opacity={0.16} /><path d={L3} fill="#4F8B7E" /><path d={L4} fill="#2F6863" />
  </g></svg>; };
/* ---- pared ---- */
const REP = [{ y: PRESAS.mano, s: 1.05 }, { y: PRESAS.pd, s: 0.95 }, { y: PRESAS.pi, s: 0.9 }], OTRAS = ([[0.5, 0.5], [1.75, 0.38], [2.55, 0.62], [3.6, 0.34], [4.75, 0.55], [5.75, 0.4], [6.05, 0.3], [10.05, 0.5], [11.3, 0.4], [12.2, 0.6]] as const).map(([m, s]) => ({ y: Y(m), s }));
const PERFIL = (() => { const p: string[] = []; for (let y = -4300, i = 0; y < SUELO + 260; y += 58 + az(i) * 50, i++) { const lib = Math.min(1, Math.min(...[...CH.map((c) => Y(c) - 90), ...REP.map((r) => r.y + 20)].map((q) => Math.abs(q - y))) / 220); p.push(`${n(X0 + 2 + az(i * 3 + 1) * 11 + lib * (14 + 30 * Math.sin(y / 310) ** 2))} ${n(y)}`); }; return p; })();
const LADO = `M${PERFIL[0]} L${PERFIL.slice(1).join(" L")}`;
const repisa = (y: number, s: number) => `M${X0 + 16} ${n(y - 6 * s)} Q${n(X0 - 30 * s)} ${n(y - 12 * s)} ${n(X0 - 58 * s)} ${n(y - 5 * s)} Q${n(X0 - 80 * s)} ${n(y + 2 * s)} ${n(X0 - 70 * s)} ${n(y + 15 * s)} Q${n(X0 - 48 * s)} ${n(y + 34 * s)} ${n(X0 - 16 * s)} ${n(y + 52 * s)} L${X0 + 16} ${n(y + 78 * s)} Z`;
const FACETAS = [...Array(74)].map((_, i) => { const y = -4250 + i * 82, x = X0 + 40 + az(i * 5) * 420, w = 90 + az(i * 7) * 220, h = 46 + az(i * 11) * 84; return { d: `M${n(x)} ${n(y)} l${n(w * 0.55)} ${n(-h * 0.35)} l${n(w * 0.45)} ${n(h * 0.3)} l${n(-w * 0.14)} ${n(h * 0.62)} l${n(-w * 0.62)} ${n(h * 0.3)} Z`, c: ["#B9A9A2", "#A4958F", "#CDBDB1", "#988A88"][i % 4] }; });
const GRIETAS = [...Array(20)].map((_, i) => { const y = -4200 + i * 300, x = X0 + 30 + az(i * 17) * 60; return `M${n(x)} ${y} l${n(30 + az(i) * 40)} ${n(60 + az(i + 3) * 50)} l${n(-18 - az(i + 4) * 20)} ${n(70 + az(i + 6) * 40)} l${n(46 + az(i + 9) * 60)} ${n(64)}`; }).join(" ");
const MATAS = [[-1.0, 0.8], [3.7, 0.55], [6.9, 0.6], [11.5, 0.9], [13.2, 0.7]];
export const Pared: React.FC = () => <g>
  <path d={`${LADO} H4000 V-4300 Z`} fill="#AD9D97" />
  {FACETAS.map((f, i) => <path key={i} d={f.d} fill={f.c} opacity={0.62} />)}
  {[90, 250, 420, 640].map((d, i) => <path key={d} d={`M${X0 + d} -4300 q${26 + i * 6} 900 -8 2000 t10 2100 t-6 1900 h${54 + i * 20} V-4300 Z`} fill={["#D98F55", "#6F6468", "#D98F55", "#6F6468"][i]} opacity={[0.2, 0.17, 0.16, 0.2][i]} />)}
  <path d={GRIETAS} stroke="#7B6C6B" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" fill="none" opacity={0.7} />
  <path d={`${LADO} l34 0 L${PERFIL.slice().reverse().map((q, i) => { const [x, y] = q.split(" ").map(Number); return `${n(x + 26 + az(i * 9) * 20)} ${n(y)}`; }).join(" L")} Z`} fill="#EBDCCB" />
  <path d={`M${X0 + 700} -4300 H4000 V${SUELO} H${X0 + 700} Z`} fill="#6F6468" opacity={0.35} />
  {[...REP, ...OTRAS].map((r, i) => <g key={i}><path d={repisa(r.y, r.s)} fill="#C2B0A6" /><path d={`M${n(X0 - 74 * r.s)} ${n(r.y + 7 * r.s)} Q${n(X0 - 48 * r.s)} ${n(r.y + 34 * r.s)} ${n(X0 - 16 * r.s)} ${n(r.y + 52 * r.s)} L${X0 + 18} ${n(r.y + 78 * r.s)} L${X0 + 18} ${n(r.y + 30 * r.s)} Q${n(X0 - 34 * r.s)} ${n(r.y + 24 * r.s)} ${n(X0 - 74 * r.s)} ${n(r.y + 7 * r.s)} Z`} fill="#8D7E7D" /><path d={`M${X0 + 16} ${n(r.y - 6 * r.s)} Q${n(X0 - 30 * r.s)} ${n(r.y - 12 * r.s)} ${n(X0 - 58 * r.s)} ${n(r.y - 5 * r.s)} Q${n(X0 - 74 * r.s)} ${n(r.y - 1)} ${n(X0 - 75 * r.s)} ${n(r.y + 5 * r.s)} Q${n(X0 - 30 * r.s)} ${n(r.y + 4 * r.s)} ${X0 + 16} ${n(r.y + 8 * r.s)} Z`} fill="#F4E8DA" />{i < 3 && <ellipse cx={X0 - 46 * r.s} cy={r.y - 5} rx={22} ry={5} fill="#fff" opacity={0.85} />}</g>)}
  {MATAS.map(([m, s], i) => <g key={i} transform={`translate(${X0 + 24} ${Y(m)}) scale(${s})`}><path d="M10 10 Q-30 -10 -46 -44 Q-22 -34 -16 -18 Q-26 -60 -10 -84 Q0 -52 2 -26 Q12 -70 38 -80 Q34 -44 18 -14 Q44 -40 66 -34 Q48 -6 22 10 Z" fill="#4C8A5A" /><path d="M2 -26 Q12 -70 38 -80 Q34 -44 18 -14 Q44 -40 66 -34 Q48 -6 22 10 Z" fill="#35684A" /></g>)}
</g>;
/* ---- suelo ---- */
const HIERBA = [...Array(70)].map((_, i) => { const x = -1500 + i * 32 + az(i) * 20, h = 16 + az(i * 3) * 24; return `M${n(x)} ${SUELO + 6} q${n(-4 - az(i) * 8)} ${n(-h * 0.6)} ${n(-10 + az(i * 2) * 8)} ${n(-h)} M${n(x + 6)} ${SUELO + 6} q3 ${n(-h * 0.5)} ${n(8 + az(i * 5) * 8)} ${n(-h * 0.8)}`; }).join(" ");
const PIEDRAS = [[-820, 40, 1.2], [-420, 96, 0.8], [60, 130, 1.1], [420, 70, 0.7], [610, 26, 1.5], [250, 210, 1.4], [-640, 240, 1.5], [-120, 330, 1]];
export const Suelo: React.FC = () => <g>
  <path d={`M-4000 ${SUELO} H4000 V5200 H-4000 Z`} fill="#8C7A5C" /><path d={`M-4000 ${SUELO - 4} H4000 V${SUELO + 26} Q3000 ${SUELO + 44} 2000 ${SUELO + 24} T0 ${SUELO + 30} T-2000 ${SUELO + 26} T-4000 ${SUELO + 30} Z`} fill="#6E9A5B" /><path d={`M-4000 ${SUELO + 420} Q-1000 ${SUELO + 360} 700 ${SUELO + 430} T4000 ${SUELO + 420} V5200 H-4000 Z`} fill="#6B5B46" />
  <path d={HIERBA} stroke="#4C7D4A" strokeWidth={6} strokeLinecap="round" fill="none" />
  {PIEDRAS.map(([x, d, s], i) => <g key={i} transform={`translate(${x} ${SUELO + d}) scale(${s})`}><path d="M-44 14 Q-46 -16 -14 -26 Q26 -32 42 -4 Q50 16 34 20 H-34 Z" fill="#B7A798" /><path d="M42 -4 Q50 16 34 20 H-34 Q-42 18 -44 8 Q-6 10 42 -4 Z" fill="#8F8077" /></g>)}
  {/* mochila apoyada en una piedra */}
  <g transform={`translate(-330 ${SUELO})`}><path d="M-70 2 Q-76 -120 -46 -150 Q0 -176 44 -150 Q74 -118 68 2 Z" fill="#B4553C" /><path d="M20 -162 Q74 -140 68 2 H28 Q40 -90 20 -162 Z" fill="#82392A" /><path d="M-50 2 V-62 Q0 -80 48 -62 V2 Z" fill="#C96A4E" /><path d="M-50 -40 H48" stroke="#82392A" strokeWidth={6} /><path d="M-24 -158 q24 -34 46 0" stroke="#2B313B" strokeWidth={9} fill="none" /></g>
</g>;
