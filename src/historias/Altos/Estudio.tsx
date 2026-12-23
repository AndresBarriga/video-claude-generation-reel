// E131 · el estudio, contado con 44 personas (no con barras): por altura no sale ningún dibujo; por lo que entrenan, sí.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTitulo } from "../../tema";
import { Cuerpo3 } from "./Cuerpo3";
import { Muro, Colchoneta } from "./muro";
import { deFrente } from "./poses";
import { AM, Cam3, Cota, Fuente, Pill, RO, T, VE, mix, pop, sv, tr } from "./piezas";
const N = 44, az = (i: number) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
/** Datos de ESQUEMA (el resumen del estudio no publica los individuales): nivel sin relación con la altura (r ≈ 0) y relacionado con lo entrenado (r ≈ 0,77). */
export const GENTE = (() => {
  const nivel = Array.from({ length: N }, (_, i) => i / (N - 1)); let s = 1; const rnd = () => az(s++);
  const corr = (a: number[], b: number[]) => { const m = (x: number[]) => x.reduce((p, q) => p + q, 0) / x.length, A = m(a), B = m(b); return a.reduce((t, x, i) => t + (x - A) * (b[i] - B), 0) / Math.sqrt(a.reduce((t, x) => t + (x - A) ** 2, 0) * b.reduce((t, x) => t + (x - B) ** 2, 0)); };
  const alt = Array.from({ length: N }, (_, i) => i / (N - 1)); let niv = nivel; for (let k = 0; k < 400; k++) { const c = [...nivel].sort(() => rnd() - 0.5); if (Math.abs(corr(alt, c)) < 0.04) { niv = c; break; } }
  const ent = niv.map((n) => n * 0.77 + 0.23 * rnd() * 1.25), ord = [...ent].sort((a, b) => a - b), rk = ent.map((e) => ord.indexOf(e) / (N - 1));
  return Array.from({ length: N }, (_, i) => ({ alt: alt[i], niv: niv[i], ent: rk[i], h: 0.76 + 0.44 * alt[i], c: ["#C9A23C", "#3F7F86", "#B4553C", "#8E7CC3", "#5C8F6A", "#C76C7E"][Math.floor(az(i + 90) * 6)], piel: ["#D9A57C", "#C99068", "#9C6845", "#E3B48E", "#7A4E33"][Math.floor(az(i + 40) * 5)], pelo: ["#3A2418", "#201713", "#7A3B1E", "#B98A4A", "#1E1612"][Math.floor(az(i + 7) * 5)], largo: az(i + 300) > 0.5, casco: az(i + 500) > 0.72, f: az(i + 700) * 6 }));
})();
const osc = (h: string, k: number) => "#" + [1, 3, 5].map((i) => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");
/** Personita de espaldas, en el estilo de siempre. trepa 0 = de pie, 1 = agarrada a la pared. */
const Mini: React.FC<{ g: (typeof GENTE)[number]; x: number; y: number; trepa: number; f: number; k: number; luz?: string }> = ({ g, x, y, trepa: t, f, k, luz }) => { const s = g.h * k, a = Math.sin(f / 3 + g.f) * t, m = (u: number, v: number) => mix(u, v, t); return k <= 0.02 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round" fill="none">
    <ellipse cx={m(0, 9)} cy={m(2, -30)} rx={m(20, 17)} ry={m(5, 34)} fill="#46505F" opacity={0.28} />
    {luz && <circle cy={-46} r={50} fill={luz} opacity={0.5} />}
    <path d={`M-6 -42 L${m(-8, -17)} ${m(-22, -28 + 5 * a)} L${m(-8, -12)} ${m(-3, -7 + 9 * a)}`} stroke="#2F3B4C" strokeWidth={10} /><path d={`M6 -42 L${m(8, 17)} ${m(-22, -28 - 5 * a)} L${m(8, 12)} ${m(-3, -7 - 9 * a)}`} stroke="#2F3B4C" strokeWidth={10} />
    <path d={`M${m(-11, -13)} ${m(-1, -4 + 9 * a)} h5 M${m(6, 9)} ${m(-1, -4 - 9 * a)} h5`} stroke="#D9472F" strokeWidth={8} />
    <path d={`M-11 -68 L${m(-17, -21)} ${m(-54, -78 - 6 * a)} L${m(-15, -15)} ${m(-41, -98 - 10 * a)}`} stroke={g.c} strokeWidth={8.5} /><path d={`M11 -68 L${m(17, 21)} ${m(-54, -78 + 6 * a)} L${m(15, 15)} ${m(-41, -98 + 10 * a)}`} stroke={g.c} strokeWidth={8.5} />
    <circle cx={m(-15, -15)} cy={m(-39, -101 - 10 * a)} r={5} fill={g.piel} /><circle cx={m(15, 15)} cy={m(-39, -101 + 10 * a)} r={5} fill={g.piel} />
    <rect x={-15} y={-76} width={30} height={40} rx={11} fill={g.c} /><path d="M5 -76 Q15 -75 15 -65 V-46 Q15 -36 6 -36 Q11 -56 5 -76 Z" fill={osc(g.c, 0.74)} /><rect x={-15} y={-46} width={30} height={12} rx={6} fill="#2F3B4C" /><rect x={-5} y={-48} width={10} height={11} rx={3} fill="#E8E3D6" />
    <circle cy={-89} r={14.5} fill={g.piel} /><path d="M-14.5 -89 A14.5 14.5 0 0 1 14.5 -89 V-83 Q0 -74 -14.5 -83 Z" fill={g.pelo} />{g.largo && <path d="M-11 -88 Q-14 -66 -7 -58 Q0 -54 7 -58 Q14 -66 11 -88 Z" fill={g.pelo} />}{g.casco && <><path d="M-16 -88 A16 16 0 0 1 16 -88 Z" fill="#E9E4D8" /><path d="M-16 -88 H16" stroke="#B9B3A3" strokeWidth={3} /></>}
  </g>); };
const BASE = 1420, TOPE = 640, X = (u: number) => 112 + u * 806, Y = (u: number) => BASE - 96 - u * (BASE - TOPE - 190);
export const PEstudio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fq = pal("quién") ?? 28, ff = pal("fácil?") ?? 47, f1 = (pal("Midieron") ?? 64) - 3, fc = pal("cuarenta") ?? 80, fes = pal("escaladores.") ?? 96, fs = (pal("Ser") ?? 132) - 2, fal = pal("alto") ?? 136, fb = pal("brazos") ?? 169, fcs = pal("casi") ?? 193, fm = pal("mejor.") ?? 241, fe = pal("entrena,") ?? 271, fl = fe - 13, fsi = pal("sí.") ?? 288;
  if (f < f1) { // los dos, de frente, medidos
    const k = pop(f, 2, 10), q = f > ff - 4 ? 1 : 0;
    return <AbsoluteFill><Cam3 x={540} y={1300} z={1.12 + 0.0012 * f}><Muro otras={false} /><Colchoneta />
      <Cuerpo3 q="ella" p={deFrente(322, "ella", mix(180, 118, sv(tr(f, fq - 4, fq + 6))))} g={q ? "alivio" : "normal"} /><Cuerpo3 q="el" p={deFrente(752, "el", mix(180, 242, sv(tr(f, fq, fq + 10))))} g={q ? "miedo" : "normal"} />
      <Cota a={[168, 1636]} b={[168, 1074]} c={AM} k={k} w={9} /><Cota a={[930, 1636]} b={[930, 954]} c="#7FD0D8" k={k} w={9} /></Cam3>
      <Pill t="1,58" x={210} y={620} k={pop(f, 6, 8)} f="#8A6C22" tam={62} /><Pill t="1,90" x={888} y={486} k={pop(f, 9, 8)} f="#285860" tam={62} />
      <div style={{ position: "absolute", left: -18, width: 1080, top: 700, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 210, color: AM, WebkitTextStroke: `26px ${T}`, paintOrder: "stroke fill", opacity: Math.min(1, pop(f, fq, 8) * 3), transform: `scale(${pop(f, fq, 8)}) rotate(${5 * Math.sin(f / 6)}deg)` }}>?</div></AbsoluteFill>;
  }
  const g = f - f1, cuenta = Math.min(N, Math.round(N * sv(tr(f, f1 + 2, fes + 2)))), sube = tr(f, fb - 2, fcs + 16), ent = sv(tr(f, fl, fe + 6)), ej = ent > 0.5;
  return <AbsoluteFill>
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform="translate(0 -70)"><Muro otras={false} /></g>
      <path d={`M0 ${BASE + 8} H1080 V1920 H0 Z`} fill="#2C4668" /><rect y={BASE + 8} width={1080} height={26} fill="#41648F" /><path d={`M0 ${BASE + 48} H1080`} stroke="#1F3552" strokeWidth={5} strokeDasharray="26 14" />
      {/* escala de nivel, como cintas pegadas en la pared */}
      {[0, 0.25, 0.5, 0.75, 1].map((u) => <path key={u} d={`M78 ${Y(u) - 40} H${78 + 900 * sv(tr(f, fs, fs + 16))}`} stroke="#8296AA" strokeWidth={5} strokeDasharray="20 14" opacity={0.8} />)}
      {/* sin relación: la media es plana · con relación: rampa */}
      {sube >= 1 && ent < 0.4 && <path d={`M96 ${Y(0.5) - 40} H964`} stroke={T} strokeWidth={24} strokeLinecap="round" opacity={(1 - ent * 2.5) * sv(tr(f, fcs + 14, fcs + 24))} />}{sube >= 1 && ent < 0.4 && <path d={`M96 ${Y(0.5) - 40} H${mix(96, 964, sv(tr(f, fcs + 14, fcs + 28)))}`} stroke={RO} strokeWidth={13} strokeLinecap="round" opacity={1 - ent * 2.5} />}
      {ent > 0.75 && (() => { const t = sv(tr(f, fe + 1, fsi + 4)), x2 = mix(X(0.02), X(0.98), t), y2 = mix(Y(0.12), Y(0.9), t) - 40; return <g fill="none" strokeLinecap="round"><path d={`M${X(0.02)} ${Y(0.12) - 40} L${x2} ${y2}`} stroke={T} strokeWidth={26} /><path d={`M${X(0.02)} ${Y(0.12) - 40} L${x2} ${y2}`} stroke={VE} strokeWidth={15} /></g>; })()}
      {[...GENTE.keys()].sort((a, b) => (sube > 0 ? GENTE[b].niv - GENTE[a].niv : (a % 2) - (b % 2) || a - b)).map((i) => { const p = GENTE[i], ap = pop(f, f1 + 2 + (i / N) * (fes - f1), 7), t = sv((sube * 1.35 - 0.35 * az(i + 5)) / 1), x = mix(X(p.alt), X(p.ent), ent), y = mix(BASE - (i % 2 ? 0 : 0) + (i % 2 ? 20 : -14), Y(p.niv), t); return <Mini key={i} g={p} x={x} y={y - (1 - ap) * 30} trepa={sv(t * 5)} f={(t > 0.02 && t < 0.98) || (ent > 0.02 && ent < 0.98) ? f : 0} k={ap * mix(1.12, 0.84, t)} />; })}
    </svg>
    {/* contador */}
    <Pill t={`${cuenta}`} x={540} y={620} k={pop(f, f1 + 1, 8) * (1 - tr(f, fs - 2, fs + 5))} tam={210} c={AM} /><Pill t="ESCALADORES" x={540} y={905} k={pop(f, fes - 3, 8) * (1 - tr(f, fs - 2, fs + 5))} tam={66} />
    {/* ejes */}
    {!ej ? <><Pill t="BAJOS" x={170} y={1476} k={pop(f, fal - 6, 8)} tam={46} f="#8A6C22" /><Pill t="ALTOS" x={860} y={1476} k={pop(f, fal - 2, 8)} tam={46} f="#285860" /></> : <><Pill t="POCA FUERZA Y AGUANTE" x={330} y={1476} k={pop(f, fe - 3, 8)} tam={40} f="#4A5668" /><Pill t="MUCHA" x={860} y={1476} k={pop(f, fe, 8)} tam={46} c={T} f={VE} /></>}
    <Pill t="ESCALAN MEJOR ↑" x={262} y={526} k={pop(f, fs + 6, 8)} tam={40} f="#4A5668" />
    <Pill t="CASI NADA QUE VER" x={540} y={1010} k={pop(f, fcs + 18, 8) * (1 - tr(f, fl - 2, fl + 4))} f={RO} tam={72} r={-3} /><Pill t="ESTO SÍ" x={330} y={740} k={pop(f, fsi - 2, 8)} f={VE} c={T} tam={96} r={-4} />
    <Fuente t="Mermier y otros, 2000 · 44 escaladores · esquema" k={tr(f, fc, fc + 8)} y={1572} />{void g}{void d}{void fm}{void Cota}
  </AbsoluteFill>;
};
