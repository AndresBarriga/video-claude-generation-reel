// E150 · la caída por la cuerda: lo que ve quien rapela al mirar abajo. Perspectiva de verdad (metros): y = altura, z = separación de la pared.
import React from "react";
import { random } from "remotion";
import { camara, type V } from "../Vertigo/mundo";
import { Lio } from "./gente";
const R = (s: string) => random(`pc${s}`), XR = 0.12, ZR = 1.02;
export const ALTO = 30, NUDO = 27.9;
const ARB = Array.from({ length: 210 }, (_, i) => { const a = R("a" + i) * Math.PI * 2, r = 5 + Math.sqrt(R("r" + i)) * 52; return { x: Math.cos(a) * r, z: Math.abs(Math.sin(a) * r) + 3.4, h: 4 + R("h" + i) * 5, q: 1.1 + R("q" + i) * 1.1, c: i % 3 }; }).filter((t) => Math.abs(t.x - 13 - t.z * 0.35) > 4.2).sort((a, b) => a.h - b.h);
const PIED = Array.from({ length: 40 }, (_, i) => ({ x: (R("px" + i) - 0.5) * 22, z: 0.5 + R("pz" + i) * 5, r: 0.12 + R("pr" + i) * 0.5 }));
const FAJAS = Array.from({ length: 26 }, (_, i) => ({ y: i * 1.25, h: 0.5 + R("fh" + i) * 0.9, x: (R("fx" + i) - 0.5) * 9, w: 1 + R("fw" + i) * 3.6, c: i % 3 }));
/** h: altura de la cámara. gira: balanceo. */
export const Picado: React.FC<{ h: number; gira?: number; lio?: boolean }> = ({ h, gira = 0, lio = true }) => {
  const c = camara({ pos: [0, h, 0.66], mira: [0.1, 0, 1.1 + h * 0.035], up: [gira, 0, -1], f: 860 }), S = (v: V) => c.p(v);
  const cuerda = [h - 0.2, h - 0.3, h - 0.45, h - 0.7, h - 1.1, h - 1.8, h - 3, h - 5, h - 9, h - 16, 0].filter((y, i, a) => y >= 0 && (i === 0 || y < a[i - 1])).map((y) => S([XR, y, ZR]));
  const banda = (ra: number) => { const q = cuerda, l = q.map((p, i) => { const b = q[Math.min(q.length - 1, i + 1)], a = q[Math.max(0, i - 1)], d = Math.hypot(b.x - a.x, b.y - a.y) || 1, w = Math.max(3.2 * (ra / 0.03), ra * p.k); return [[p.x - ((b.y - a.y) / d) * w, p.y + ((b.x - a.x) / d) * w], [p.x + ((b.y - a.y) / d) * w, p.y - ((b.x - a.x) / d) * w]]; }); return `M${[...l.map((v) => v[0]), ...l.map((v) => v[1]).reverse()].map((v) => v.map((n) => n.toFixed(1)).join(" ")).join(" L")} Z`; };
  const n = S([XR, NUDO, ZR]), ve = h - NUDO > 0.55;
  return <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><defs><radialGradient id="pc-g" cx="50%" cy="56%" r="75%"><stop stopColor="#6FA27C" /><stop offset=".6" stopColor="#4F8A72" /><stop offset="1" stopColor="#3B6A6E" /></radialGradient><linearGradient id="pc-w" x2="0" y2="1"><stop stopColor="#7E88AC" /><stop offset="1" stopColor="#B4BCD6" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#pc-g)" />
    <path d={c.poli(Array.from({ length: 26 }, (_, i): V => [13 + i * 1.2 + 2.2 * Math.sin(i * 0.8), 0, i * 3]).concat(Array.from({ length: 26 }, (_, i): V => [17.5 + (25 - i) * 1.2 + 2.2 * Math.sin((25 - i) * 0.8 + 0.4), 0, (25 - i) * 3])))} fill="#9FC4DA" stroke="#DDEBF2" strokeWidth={4} />
    <path d={c.poli([[-60, 0, 0], [60, 0, 0], [60, 0, 2.6], [20, 0, 3.4], [6, 0, 2.4], [-4, 0, 3.6], [-18, 0, 2.6], [-60, 0, 3.4]])} fill="#A39B94" />
    {PIED.map((p, i) => { const a = S([p.x, 0.1, p.z]), r = p.r * a.k; return <g key={i}><ellipse cx={a.x + r * 0.35} cy={a.y + r * 0.3} rx={r * 1.1} ry={r} fill="#3A4560" opacity={0.35} /><ellipse cx={a.x} cy={a.y} rx={r * 1.1} ry={r} fill={i % 2 ? "#C2BDBB" : "#B0A9A8"} /></g>; })}
    {ARB.map((t, i) => { if (t.h > h - 1.2) return null; const b = S([t.x, 0, t.z]), C = [["#2B5C4E", "#39745F", "#4B8C70"], ["#2F6352", "#3F7C62", "#579878"], ["#28544C", "#346B5A", "#438069"]][t.c]; return <g key={i}><ellipse cx={b.x + t.q * b.k * 0.5} cy={b.y + t.q * b.k * 0.35} rx={t.q * b.k * 1.15} ry={t.q * b.k} fill="#1F3F44" opacity={0.35} />{[0.15, 0.5, 0.82].map((u, j) => { const q = S([t.x, t.h * u, t.z]), r = t.q * (1 - u * 0.82) * q.k; return <circle key={j} cx={q.x} cy={q.y} r={r} fill={C[j]} />; })}</g>; })}
    <path d={c.poli([[-60, 0, 0], [60, 0, 0], [60, h + 4, 0], [-60, h + 4, 0]])} fill="url(#pc-w)" />
    {FAJAS.map((q, i) => q.y > h + 1 ? null : <path key={i} d={c.poli([[q.x - q.w / 2, q.y, 0], [q.x + q.w / 2, q.y + 0.1, 0], [q.x + q.w * 0.36, q.y + q.h, 0], [q.x - q.w * 0.42, q.y + q.h * 0.8, 0]])} fill={["#9AA4C4", "#6F799E", "#C3CAE0"][q.c]} opacity={0.75} />)}
    {[-2.4, -0.9, 0.7, 2.3].map((x, i) => <path key={x} d={c.poli([[x, 0, 0], [x + 0.03, 0, 0], [x * 0.9 + 0.05, h, 0], [x * 0.9, h, 0]])} fill="#56618A" opacity={0.55 + 0.1 * (i % 2)} />)}
    <path d={banda(0.045)} fill="#A83C0A" stroke="#141B26" strokeWidth={3} /><path d={banda(0.034)} fill="#FF6A1F" /><path d={banda(0.006)} fill="#A83C0A" />
    {lio && ve && <Lio x={n.x} y={n.y} s={Math.max(0.16, (n.k * 0.3) / 118)} />}
    {h - 29.2 > 0.3 && [-0.17, 0.22].map((x) => { const P = (a: V, b: V, r: number, c: string, tinta = true) => { const A = S(a), B = S(b), w = r * 2 * ((A.k + B.k) / 2); return <g strokeLinecap="round">{tinta && <path d={`M${A.x} ${A.y} L${B.x} ${B.y}`} stroke="#141B26" strokeWidth={w + 12} />}<path d={`M${A.x} ${A.y} L${B.x} ${B.y}`} stroke={c} strokeWidth={w} /></g>; };
      return <g key={x}>{h - 29.5 > 0.28 && P([x * 1.25, 29.5, 0.52], [x, 29.24, 0.27], 0.062, "#2F3B4C")}{P([x, 29.16, 0.27], [x * 1.04, 29.2, 0.05], 0.05, "#E2533F")}{P([x * 1.04, 29.21, 0.075], [x * 1.05, 29.21, 0.035], 0.046, "#2A2430", false)}{[0.15, 0.19, 0.23].map((z) => <g key={z}>{P([x - 0.024, 29.24, z], [x + 0.024, 29.24, z], 0.007, "#FFE9DC", false)}</g>)}</g>; })}
  </svg>; };
/** Líneas de velocidad que salen del centro. */
export const Fuga: React.FC<{ k: number; f: number }> = ({ k, f }) => k <= 0.02 ? null : <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g stroke="#fff" strokeLinecap="round" opacity={0.75 * k}>{Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * 6.283 + R("v" + i) * 0.2, t = (R("t" + i) + f * 0.11) % 1, r = 330 + t * 760; return <path key={i} d={`M${540 + Math.cos(a) * r} ${1040 + Math.sin(a) * r * 1.3} L${540 + Math.cos(a) * (r + 150 * t + 40)} ${1040 + Math.sin(a) * (r + 150 * t + 40) * 1.3}`} strokeWidth={4 + 9 * t} />; })}</g></svg>;
