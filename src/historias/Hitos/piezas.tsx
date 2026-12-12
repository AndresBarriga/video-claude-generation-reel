// E104 v3 «¿A o B?»: piezas nuevas — pared del sector y mirador, niebla, migas de pan, pegatinas con rebote,
// casillas fijas de pistas, pájaro, caracol, escarabajo, banco, línea de mirada.
import React from "react";
import { interpolate, spring, random } from "remotion";
import { SUELO } from "./comun";
import { T, F, VERDE, AMA, ROJO, cl } from "../Check/comun";

/** Mundo de esta versión. F = cruce; A = hito bueno (hacia el sector, a la izquierda); B = torre del mirador (derecha). */
export const XF = 1200, XA = 990, XB = 1440, FILA_A = [660, 330, 0], SECTOR = -380, BANCO = 1700, BORDE_M = 2120;
export const TORRES_M = [1580, 1780, 1860, 1940, 2020];

/** Pared del sector (a la izquierda, lejos del cruce), con una vía marcada por chapas. */
export const ParedSector: React.FC<{ noche?: number }> = ({ noche = 0 }) => {
  const c = noche ? "#4B4A55" : "#C9A57E", c2 = noche ? "#3A3944" : "#A9845C";
  return (
    <g>
      <path d={`M${SECTOR + 120} ${SUELO(SECTOR + 120) + 10} L${SECTOR + 60} 520 Q${SECTOR - 200} 260 ${SECTOR - 700} 300 L${SECTOR - 1400} 2600 L${SECTOR + 140} 2600 Z`} fill={c} stroke={T} strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${SECTOR - 60 - i * 160} ${SUELO(SECTOR) - 20} Q${SECTOR - 30 - i * 160} 900 ${SECTOR - 80 - i * 160} 420`} stroke={c2} strokeWidth={9} fill="none" />)}
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={SECTOR - 20 + i * 4} cy={SUELO(SECTOR) - 220 - i * 170} r={8} fill="#D5DCE2" stroke={T} strokeWidth={3} />)}
    </g>
  );
};

/** Mirador: banco, cartelito con prismáticos y el borde con el valle detrás. */
export const Mirador: React.FC<{ noche?: number }> = ({ noche = 0 }) => (
  <g>
    {/* el valle tras el borde */}
    <path d={`M${BORDE_M} ${SUELO(BORDE_M) - 6} L${BORDE_M + 40} 2600 L4800 2600 L4800 ${SUELO(BORDE_M) + 40} Z`} fill={noche ? "#1A2440" : "#BFD9EE"} />
    <path d={`M${BORDE_M + 200} ${SUELO(BORDE_M) + 520} Q3000 ${SUELO(BORDE_M) + 420} 4800 ${SUELO(BORDE_M) + 560} L4800 2600 L${BORDE_M + 200} 2600 Z`} fill={noche ? "#22304A" : "#7FA07A"} />
    <path d={`M${BORDE_M} ${SUELO(BORDE_M) - 6} L${BORDE_M + 30} ${SUELO(BORDE_M) + 300} L${BORDE_M - 10} ${SUELO(BORDE_M) + 600} L${BORDE_M + 40} 2600 L${BORDE_M - 200} 2600 L${BORDE_M - 200} ${SUELO(BORDE_M)} Z`} fill="#8F8678" stroke="#5E564B" strokeWidth={8} />
    {/* banco */}
    <g transform={`translate(${BANCO} ${SUELO(BANCO)})`}>
      <rect x={-70} y={-44} width={140} height={14} rx={4} fill="#8A5A34" stroke={T} strokeWidth={4} />
      <rect x={-70} y={-80} width={140} height={12} rx={4} fill="#8A5A34" stroke={T} strokeWidth={4} />
      <path d="M-58 -30 V0 M58 -30 V0 M-60 -80 V-44 M60 -80 V-44" stroke={T} strokeWidth={8} />
    </g>
    {/* cartel «MIRADOR» */}
    <g transform={`translate(${BANCO + 140} ${SUELO(BANCO + 140)})`}><rect x={-6} y={-150} width={12} height={150} fill="#6B4425" /><rect x={-80} y={-200} width={160} height={60} rx={8} fill="#5B4A2E" stroke={T} strokeWidth={5} /><text x={0} y={-160} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill="#F2E6C8">MIRADOR</text></g>
  </g>
);

/** Senda: del cruce al sector (A) y ramal al mirador (B). Bandas de tierra pisada sobre la pedrera. */
export const Sendas: React.FC = () => {
  const pts = (a: number, b: number) => Array.from({ length: 24 }, (_, i) => { const x = a + (b - a) * i / 23; return `${i ? "L" : "M"}${x} ${SUELO(x) + 34}`; }).join(" ");
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={pts(SECTOR, XF)} stroke="#DDD4C4" strokeWidth={54} />
      <path d={pts(XF, BORDE_M - 60)} stroke="#DDD4C4" strokeWidth={40} opacity={0.85} />
      <path d={pts(XF + 300, BORDE_M - 60)} stroke="#CFC4B2" strokeWidth={70} opacity={0.5} />
    </g>
  );
};

/** Niebla: bandas blancas que entran desde la izquierda (k 0–1). */
export const Niebla: React.FC<{ k: number; f: number; x0: number; x1: number }> = ({ k, f, x0, x1 }) => k <= 0 ? null : (
  <g opacity={k} style={{ mixBlendMode: "screen" }}>
    {Array.from({ length: 9 }, (_, i) => {
      const y = SUELO((x0 + x1) / 2) - 420 + i * 70, dx = ((f * (1.5 + (i % 3) * 0.6) + i * 140) % 1200) - 600;
      return <ellipse key={i} cx={(x0 + x1) / 2 + dx} cy={y} rx={(x1 - x0) * 0.45} ry={60 + (i % 3) * 20} fill="#F4F7FA" opacity={0.42} />;
    })}
  </g>
);

/** Línea de mirada: ojo en a, línea discontinua hasta b (k 0–1 la dibuja). */
export const Mirada: React.FC<{ a: [number, number]; b: [number, number]; k: number; c?: string }> = ({ a, b, k, c = VERDE }) => {
  if (k <= 0) return null;
  const e = Math.min(1, k), bx = a[0] + (b[0] - a[0]) * e, by = a[1] + (b[1] - a[1]) * e;
  return (
    <g>
      <path d={`M${a[0]} ${a[1]} L${bx} ${by}`} stroke={T} strokeWidth={16} strokeDasharray="30 20" strokeLinecap="round" />
      <path d={`M${a[0]} ${a[1]} L${bx} ${by}`} stroke={c} strokeWidth={9} strokeDasharray="30 20" strokeLinecap="round" />
      <g transform={`translate(${a[0]} ${a[1]})`}><ellipse rx={34} ry={20} fill="#fff" stroke={T} strokeWidth={6} /><circle r={11} fill={T} /></g>
      {e >= 1 && <circle cx={b[0]} cy={b[1]} r={70} fill="none" stroke={c} strokeWidth={10} />}
    </g>
  );
};

/** Migas de pan entre dos puntos del suelo; con m > 1 cada grupo se convierte en piedra. aparece 0–1. */
export const Migas: React.FC<{ x0: number; x1: number; aparece: number; f: number }> = ({ x0, x1, aparece, f }) => {
  const n = 22;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const u = i / (n - 1); if (u > aparece) return null;
        const x = x0 + (x1 - x0) * u + (random(`mx${i}`) - 0.5) * 30, y = SUELO(x) + 30 + (random(`my${i}`) - 0.5) * 16;
        const pop = Math.min(1, (aparece - u) * 12), s = 0.6 + 0.4 * pop;
        return <ellipse key={i} cx={x} cy={y - 6 * Math.sin(f / 4 + i)} rx={10 * s} ry={7 * s} fill="#E6B873" stroke={T} strokeWidth={3} transform={`rotate(${random(`mr${i}`) * 90} ${x} ${y})`} />;
      })}
    </g>
  );
};

/** Pájaro pequeño (salta y picotea; `choca` 0–1 se da con la piedra y le salen estrellitas). */
export const Pajaro: React.FC<{ x: number; y: number; f: number; choca?: number; mira?: 1 | -1 }> = ({ x, y, f, choca = 0, mira = 1 }) => {
  const pica = Math.max(0, Math.sin(f / 3)) * 14;
  return (
    <g transform={`translate(${x} ${y - Math.abs(Math.sin(f / 5)) * 12}) scale(${mira} 1)`}>
      <ellipse cx={0} cy={-26} rx={30} ry={22} fill="#7A5C48" stroke={T} strokeWidth={5} />
      <circle cx={22} cy={-44 + pica * 0.4} r={15} fill="#7A5C48" stroke={T} strokeWidth={5} />
      <path d={`M34 ${-46 + pica * 0.4} l18 6 l-18 4 Z`} fill={AMA} stroke={T} strokeWidth={3} />
      <circle cx={26} cy={-48 + pica * 0.4} r={3} fill={T} />
      <path d="M-30 -24 l-20 -8 l4 14 Z" fill="#5E4535" stroke={T} strokeWidth={3} />
      <path d="M-6 -4 v8 M8 -4 v8" stroke="#D98A2B" strokeWidth={4} />
      {choca > 0 && [0, 1, 2].map((i) => <text key={i} x={30 + Math.cos(f / 3 + i * 2) * 34} y={-80 + Math.sin(f / 3 + i * 2) * 14} fontSize={30} fill={AMA} fontFamily={F} fontWeight={900}>★</text>)}
    </g>
  );
};

/** Caracol y escarabajo (bichos que viven bajo las piedras). */
export const Caracol: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-30 0 Q-10 -4 30 0 Q40 -10 34 -22" stroke={T} strokeWidth={5} fill="#D9C79B" />
    <circle cx={-6} cy={-20} r={20} fill="#C9874F" stroke={T} strokeWidth={5} />
    <path d="M-6 -20 m-10 0 a10 10 0 1 0 10 -10" stroke={T} strokeWidth={4} fill="none" />
    <path d="M34 -22 l6 -16 M30 -22 l-2 -16" stroke={T} strokeWidth={3} />
  </g>
);
export const Escarabajo: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => (
  <g transform={`translate(${x + Math.sin(f / 2) * 6} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-14} rx={24} ry={16} fill="#2D3A5A" stroke={T} strokeWidth={5} />
    <path d="M0 -30 V2" stroke="#4E6290" strokeWidth={3} />
    <circle cx={24} cy={-14} r={8} fill={T} />
    <path d="M-14 0 l-8 10 M0 2 v10 M14 0 l8 10" stroke={T} strokeWidth={4} />
  </g>
);

/** Pegatina con rebote (en pantalla, no en el mundo). */
export const Pegatina: React.FC<{ t: string; x: number; y: number; k: number; fps: number; c?: string; fondo?: string; rot?: number; tam?: number }> = ({ t, x, y, k, fps, c = T, fondo = AMA, rot = -6, tam = 60 }) => {
  if (k < 0) return null;
  const s = spring({ frame: k, fps, config: { damping: 9, stiffness: 180 } });
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, fontFamily: F, fontWeight: 900, fontSize: tam, color: c, background: fondo, border: `8px solid ${T}`, borderRadius: 22, padding: "8px 26px", whiteSpace: "nowrap", boxShadow: `6px 8px 0 ${T}` }}>{t}</div>
  );
};

/** Casillas fijas «PISTA 1 / PISTA 2» arriba; cada una se marca con ✓ verde y rebote. */
export const Pistas: React.FC<{ k: number; m1: number; m2: number; fps: number }> = ({ k, m1, m2, fps }) => {
  if (k < 0) return null;
  const s = spring({ frame: k, fps, config: { damping: 12 } });
  const caja = (n: number, m: number) => {
    const sm = m >= 0 ? spring({ frame: m, fps, config: { damping: 8, stiffness: 200 } }) : 0;
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,.95)", border: `6px solid ${T}`, borderRadius: 20, padding: "10px 20px", boxShadow: `4px 6px 0 ${T}` }}>
        <div style={{ width: 56, height: 56, borderRadius: 12, border: `6px solid ${T}`, background: sm > 0 ? VERDE : "#fff", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.3 * Math.max(0, 1 - m / 6) * (m >= 0 ? 1 : 0)})` }}>
          {sm > 0 && <span style={{ fontFamily: F, fontWeight: 900, fontSize: 48, color: "#fff", transform: `scale(${sm})` }}>✓</span>}
        </div>
        <span style={{ fontFamily: F, fontWeight: 900, fontSize: 40, color: T }}>PISTA {n}</span>
      </div>
    );
  };
  return (
    <div style={{ position: "absolute", top: 440, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 30, transform: `scale(${s})` }}>
      {caja(1, m1)}{caja(2, m2)}
    </div>
  );
};

/** Letra en círculo sobre un hito (mundo). */
export const Letra: React.FC<{ x: number; y: number; t: string; k: number; c?: string; marca?: number; tacha?: number }> = ({ x, y, t, k, c = "#fff", marca = 0, tacha = 0 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${Math.min(1, k)})`}>
    <circle r={58} fill={marca > 0 ? VERDE : c} stroke={T} strokeWidth={9} />
    <text y={24} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={72} fill={marca > 0 ? "#fff" : T}>{t}</text>
    {tacha > 0 && <path d={`M-50 -50 L${-50 + 100 * tacha} ${-50 + 100 * tacha}`} stroke={ROJO} strokeWidth={14} strokeLinecap="round" />}
  </g>
);
void interpolate; void cl;
