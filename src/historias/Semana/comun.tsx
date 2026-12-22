// E123 «Tu semana de escalador» · común. Gemelos en el arranque (Andrés 21-dic), luego un día por escena con escenario distinto.
// Hilo visual fijo: la tira de la semana L–D (se va rellenando) y la rayita de progreso.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Plano, crearVia, type Via, conMano, conManoB, type Angulos, REPARTO } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";
import { fuenteTexto } from "../../tema";
export { EscenaCtx, type P, pop, sale, suave, c01 } from "../LaPuerta/comun";
import { pop, c01 } from "../LaPuerta/comun";

export type Pt = { x: number; y: number };
export const lpt = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
export const ASPECTO = { ...REPARTO.tu, casco: null } as any;
/** En bloque y en casa: sin casco ni arnés. */
export const ASPECTO_B = { ...REPARTO.tu, casco: null, arnes: false } as any;
export const SIN = { casco: null, arnes: false } as any;
export const PIES = "#D9472F";

/** Muro de bloque desplomado (rocódromo) y muro vertical de autoseguro. */
export const WB = (y: number) => 700 + (y - 1000) * 0.6;
export const VIA_B: Via = crearVia({ perfil: WB, suelo: 4600, chapas: [], presas: [] });
export const WV = (_y: number) => 690;
export const VIA_V: Via = crearVia({ perfil: WV, suelo: 4600, chapas: [], presas: [] });

const COLS = ["#E0B63C", "#D4533F", "#4FA06F", "#4F7FD0", "#B06FC4"];
/** Presa de resina pegada al canto. */
export const Resina: React.FC<{ p: Pt; r?: number; c?: string; ang?: number }> = ({ p, r = 18, c = "#4FA06F", ang = -31 }) => (
  <g transform={`rotate(${ang} ${p.x} ${p.y})`}>
    <ellipse cx={p.x + 6} cy={p.y} rx={r} ry={r * 0.62} fill={c} stroke="#141B26" strokeWidth={3.5} />
    <ellipse cx={p.x + 3} cy={p.y - 4} rx={r * 0.5} ry={r * 0.16} fill="#fff" opacity={0.4} />
  </g>
);
/** Bloque n (0–3): cuatro líneas de colores en el muro desplomado. */
export const BLOQUES = [0, 1, 2, 3].map((n) => ({ c: COLS[n], ys: [560, 650, 745, 840, 930, 1030].map((y, i) => y + ((n * 37 + i * 13) % 30) - 15) }));
export const MuroBloque: React.FC<{ cx: number; cy: number; z: number; sh?: number; resalta?: number; children?: React.ReactNode }> = ({ cx, cy, z, sh = 0, resalta = -1, children }) => (
  <Plano via={VIA_B} cx={cx} cy={cy} z={z} sh={sh} decorado="sala" cintas={false}>
    {BLOQUES.map((b, n) => b.ys.map((y, i) => <Resina key={`${n}-${i}`} p={{ x: WB(y) + 40 + n * 70 + (i % 2) * 18, y }} c={b.c} r={resalta === n ? 22 : 15} />))}
    {children}
  </Plano>
);

/** El que entrena: cuelga de dos presas (A delante, B detrás) con la cadera en h. `tiembla` 0–1. */
export const Colgado: React.FC<{ h: Pt; ma: Pt; mb: Pt; piernas?: [[number, number], [number, number]]; cara?: string; tiembla?: number; aspecto?: any; s?: number }> = ({ h, ma, mb, piernas = [[18, -6], [-4, -10]], cara = "esfuerzo", tiembla = 0, aspecto = ASPECTO }) => {
  const f = useCurrentFrame(), j = tiembla * Math.sin(f * 2.3) * 2.2;
  let a: Angulos = { torso: -6, cabeza: -24, brazoA: [160, 178], brazoB: [150, 170], piernaA: piernas[0], piernaB: piernas[1] };
  a = conMano(a, ma.x - h.x, ma.y - h.y, true);
  a = conManoB(a, mb.x - h.x, mb.y - h.y, true);
  return <Escalador x={h.x + j} y={h.y} quien="joe" angulos={a} cara={cara as any} aspecto={aspecto} pies={PIES} bolsa="#E8E3D6" mira={1} />;
};

// ——— Pantalla (HTML) ———
export const DIAS = ["L", "M", "X", "J", "V", "S", "D"] as const;
export type Tipo = "max" | "res" | "pot" | "desc" | "igual" | "mov" | "lim" | "agu" | "";
export const TIPO: Record<Exclude<Tipo, "">, { c: string; t: string }> = {
  max: { c: "#E2533F", t: "FUERZA" }, res: { c: "#4F7FD0", t: "RESIST" }, pot: { c: "#E3A33B", t: "POTENC" }, desc: { c: "#2FA866", t: "DESC" }, igual: { c: "#8A95A6", t: "IGUAL" },
  mov: { c: "#2FA8A0", t: "MOVIM" }, lim: { c: "#E2533F", t: "LÍMITE" }, agu: { c: "#E3A33B", t: "AGUANTE" },
};
/** Tira de la semana. `dias[i]` = tipo de ese día; `k[i]` = fotogramas desde que se rellenó (para el «pop»). */
export const Tira: React.FC<{ dias: Tipo[]; k?: number[]; top?: number; o?: number; ancho?: number; left?: number }> = ({ dias, k = [], top = 430, o = 1, ancho = 980, left = 50 }) => {
  const w = ancho / 7;
  return (
    <div style={{ position: "absolute", top, left, width: ancho, height: w * 0.95, display: "flex", gap: 8, opacity: o }}>
      {DIAS.map((d, i) => {
        const tp = dias[i], e = tp ? Math.min(1, pop(k[i] ?? 99)) : 1, col = tp ? TIPO[tp].c : "#2A3342";
        return (
          <div key={d} style={{ flex: 1, borderRadius: 14, background: "#141B26", border: `5px solid ${col}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${0.85 + 0.15 * e})` }}>
            <div style={{ fontFamily: fuenteTexto, fontWeight: 900, fontSize: w * 0.32, color: "#C9D2DE", lineHeight: 1 }}>{d}</div>
            <div style={{ fontFamily: fuenteTexto, fontWeight: 800, fontSize: w * 0.16, color: col, minHeight: w * 0.22, lineHeight: 1.1 }}>{tp ? TIPO[tp].t : ""}</div>
          </div>
        );
      })}
    </div>
  );
};

/** Rayita de progreso (línea que sube o se queda plana), en pantalla. v 0–1 = cuánto ha subido. */
export const Progreso: React.FC<{ x: number; y: number; w: number; v: number; c: string; texto?: string }> = ({ x, y, w, v, c, texto = "PROGRESO" }) => (
  <svg style={{ position: "absolute", left: x, top: y - 120 }} width={w} height={170}>
    <rect x={0} y={0} width={w} height={170} rx={16} fill="#141B26" opacity={0.85} />
    <text x={18} y={34} fontFamily="Figtree" fontWeight={800} fontSize={24} letterSpacing={2} fill="#C9D2DE">{texto}</text>
    <path d={`M18 140 L${18 + (w - 36) * 0.33} ${140 - 6 * v} L${18 + (w - 36) * 0.66} ${140 - 40 * v} L${w - 18} ${140 - 90 * v}`} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Ficha del día, arriba al centro (como las claves del talón). */
export const Ficha: React.FC<{ dia: string; t: string; c: string; k: number; top?: number; donde?: string }> = ({ dia, t, c, k, top = 590, donde }) => {
  const e = pop(k);
  if (e <= 0) return null;
  return (
    <div style={{ position: "absolute", top, width: "100%", textAlign: "center", transform: `scale(${e})` }}>
      <div style={{ display: "inline-block", background: "#141B26", borderLeft: `12px solid ${c}`, borderRadius: 16, padding: "10px 34px 14px" }}>
        <div style={{ fontFamily: fuenteTexto, fontWeight: 800, fontSize: 28, letterSpacing: 4, color: "#C9D2DE" }}>{dia}</div>
        <div style={{ fontFamily: fuenteTexto, fontWeight: 900, fontSize: 72, color: c, lineHeight: 1.05 }}>{t}</div>
        {donde && <div style={{ fontFamily: fuenteTexto, fontWeight: 900, fontSize: 34, color: "#fff", letterSpacing: 2, marginTop: 4 }}>{donde}</div>}
      </div>
    </div>
  );
};
/** Píldora pequeña con texto (reloj, contador, avisos). */
export const Pildora: React.FC<{ x: number; y: number; t: string; c?: string; k?: number; s?: number }> = ({ x, y, t, c = "#fff", k = 99, s = 48 }) => {
  const e = pop(k);
  if (e <= 0) return null;
  return <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${e})`, background: "#141B26", borderRadius: 50, padding: "8px 28px", fontFamily: fuenteTexto, fontWeight: 900, fontSize: s, color: c, whiteSpace: "nowrap" }}>{t}</div>;
};
/** Barra horizontal con etiqueta (pump / recuperado), sin cifra. */
export const Barra: React.FC<{ v: number; t: string; c: string; top?: number }> = ({ v, t, c, top = 1360 }) => (
  <div style={{ position: "absolute", top, left: 70, width: 430, background: "#141B26", borderRadius: 18, padding: "12px 22px 16px", borderLeft: `10px solid ${c}` }}>
    <div style={{ fontFamily: fuenteTexto, fontWeight: 800, fontSize: 26, letterSpacing: 3, color: "#C9D2DE", marginBottom: 8 }}>{t}</div>
    <div style={{ height: 24, borderRadius: 12, background: "#2A3342", overflow: "hidden" }}><div style={{ width: `${c01(v) * 100}%`, height: "100%", background: c }} /></div>
  </div>
);

const lpN = (a: number, b: number, t: number) => a + (b - a) * t;
const degN = (r: number) => (r * 180) / Math.PI;
/** IK de pierna (copiada de Talon): ángulos [muslo, espinilla] para llevar el pie a (dx,dy) desde la cadera. */
export const ikPierna = (dx: number, dy: number, dobla: 1 | -1): [number, number] => {
  const L1 = 66, L2 = 64, d = Math.min(L1 + L2 - 0.5, Math.hypot(dx, dy));
  const base = Math.atan2(dx, dy), al = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d))));
  const a1 = base + dobla * al, kx = Math.sin(a1) * L1, ky = Math.cos(a1) * L1;
  return [degN(a1), degN(Math.atan2(dx - kx, dy - ky))];
};
const ease = (v: number) => { const x = Math.max(0, Math.min(1, v)); return x * x * (3 - 2 * x); };
/** Escalada natural: p = movimientos hechos (0…n). Mano A en presas pares, B en impares; la cadera empuja antes de que llegue la mano, los pies suben uno a uno.
 *  `muro(y)` = canto de la pared a esa altura. `esf` 0–1 = cuánto le cuesta (temblor, cadera pegada, cara). */
export const posTrepa = (muro: (y: number) => number, presas: Pt[], p: number, sep = 46) => {
  const n = presas.length, m = Math.max(0, Math.min(n - 3, Math.floor(p))), u = Math.max(0, Math.min(1, p - m));
  const sube = ease(u / 0.6), alcanza = ease((u - 0.25) / 0.55);
  const A0 = presas[m], A1 = presas[m + 1], A2 = presas[m + 2];
  const vuela = { x: lpN(A0.x, A2.x, alcanza) - 46 * Math.sin(Math.PI * alcanza), y: lpN(A0.y, A2.y, alcanza) };
  const par = m % 2 === 0;
  const ma = par ? vuela : A1, mb = par ? A1 : vuela;
  const mid0 = (A0.y + A1.y) / 2, mid1 = (A1.y + A2.y) / 2;
  const hy = lpN(mid0, mid1, sube) + 235, hx = muro(hy) - sep;
  const pa = (k: number) => { const y = k + 80; return { x: muro(y) + 4, y }; };
  const pieA = lpN(mid0, mid1, ease((u - 0.02) / 0.3)) + 235, pieB = lpN(mid0, mid1, ease((u - 0.68) / 0.3)) + 235;
  return { h: { x: hx, y: hy }, ma, mb, fa: pa(pieA - 12), fb: pa(pieB + 14), u };
};
export const Trepa: React.FC<{ muro: (y: number) => number; presas: Pt[]; p: number; esf?: number; cara?: string; sep?: number; aspecto?: any; quien?: "joe" | "simon" }> = ({ muro, presas, p, esf = 0, cara, sep, aspecto = ASPECTO, quien = "joe" }) => {
  const f = useCurrentFrame(), s = posTrepa(muro, presas, p, sep), j = esf * Math.sin(f * 2.1) * 2.4;
  const h = { x: s.h.x + j, y: s.h.y };
  let a: Angulos = { torso: 6 + 8 * esf, cabeza: -26, brazoA: [160, 178], brazoB: [150, 170], piernaA: [90, 0], piernaB: [80, 0] };
  a = conMano(a, s.ma.x - h.x, s.ma.y - h.y, true);
  a = conManoB(a, s.mb.x - h.x, s.mb.y - h.y, true);
  a.piernaA = ikPierna(s.fa.x - h.x, s.fa.y - h.y, 1);
  a.piernaB = ikPierna(s.fb.x - h.x, s.fb.y - h.y, 1);
  const c = cara ?? (esf > 0.6 ? "esfuerzo" : esf > 0.2 ? "serio" : "normal");
  return <Escalador x={h.x} y={h.y} quien={quien} angulos={a} cara={c as any} aspecto={aspecto} pies={PIES} bolsa="#E8E3D6" mira={1} />;
};
/** Presas en zigzag por el canto (para Trepa). */
export const zigzag = (muro: (y: number) => number, y0: number, paso: number, n: number, dx = 26): Pt[] =>
  Array.from({ length: n }, (_, i) => { const y = y0 - i * paso; return { x: muro(y) + 18 + (i % 2) * dx, y }; });
/** Las presas de la vía propia que dibuja la `Sala` del kit (mismo cálculo), para que Trepa agarre lo que se ve. */
export const presasSala = (muro: (y: number) => number, suelo: number): Pt[] =>
  Array.from({ length: 30 }, (_, i) => { const y = suelo - 150 - i * 84 - (i % 3) * 10; return { x: muro(y) + 36 + (i % 2) * 14, y }; });
export const viaB = (suelo: number) => crearVia({ perfil: WB, suelo, chapas: [], presas: [] });
export const viaV = (suelo: number) => crearVia({ perfil: WV, suelo, chapas: [], presas: [] });
