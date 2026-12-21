// E120 · escenas de lado (desplome de rocódromo): abre · gesto · porque · tira · suelta · cierre.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Plano, Envio } from "../../piezas/kit";
import { type P, cuerpo, Tu, PresasVia, VIA, MA, TAL, PIE_VUELA, W, lpt, sale, suave, c01, bolsa, type Pt } from "./comun";
import { Barra, Rotulo } from "./Hud";

const Flecha: React.FC<{ a: Pt; b: Pt; k: number; c?: string; w?: number; dash?: boolean }> = ({ a, b, k, c = "#F2C230", w = 12, dash }) => {
  const e = sale(k);
  if (e <= 0) return null;
  const f = lpt(a, b, e), g = Math.atan2(b.y - a.y, b.x - a.x), L = 26;
  return <g stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" strokeDasharray={dash ? "16 12" : undefined}>
    <path d={`M${a.x} ${a.y} L${f.x} ${f.y}`} />
    {!dash && <path d={`M${f.x - L * Math.cos(g - 0.5)} ${f.y - L * Math.sin(g - 0.5)} L${f.x} ${f.y} L${f.x - L * Math.cos(g + 0.5)} ${f.y - L * Math.sin(g + 0.5)}`} />}
  </g>;
};
const Txt: React.FC<{ p: Pt; t: string; c: string; o: number; s?: number; an?: "start" | "middle" | "end" }> = ({ p, t, c, o, s = 40, an = "middle" }) => o <= 0 ? null :
  <text x={p.x} y={p.y} opacity={o} fontFamily="Figtree" fontWeight={900} fontSize={s} fill={c} stroke="#141B26" strokeWidth={9} paintOrder="stroke" textAnchor={an} letterSpacing={1}>{t}</text>;
const Polvo: React.FC<{ p: Pt; k: number }> = ({ p, k }) => k < 0 || k > 18 ? null : (
  <g opacity={1 - k / 18}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={p.x - 10 - k * (1 + i * 0.6)} cy={p.y + (i - 2) * 6 + k * 0.8} r={5 + k * 0.4} fill="#F4F1EA" />)}</g>
);
/** Distancia cadera–pared: roja si lejos, verde si pegada. */
const Hueco: React.FC<{ h: Pt; o: number }> = ({ h, o }) => {
  const q = { x: W(h.y), y: h.y }, d = q.x - h.x, c = d > 120 ? "#E2533F" : "#2FA866";
  return o <= 0 ? null : <g opacity={o}><path d={`M${h.x + 14} ${h.y} L${q.x - 6} ${q.y}`} stroke={c} strokeWidth={8} strokeDasharray="14 10" strokeLinecap="round" /></g>;
};

const Escena: React.FC<{ cx: number; cy: number; z: number; sh?: number; brillo?: number; children?: React.ReactNode }> = ({ cx, cy, z, sh = 0, brillo = 0, children }) => (
  <Plano via={VIA} cx={cx} cy={cy} z={z} sh={sh} decorado="roca" cintas={false}><PresasVia brilloTal={brillo} />{children}</Plano>
);

/** Líneas de velocidad junto a los pies que se escapan (F0). */
const Rayas: React.FC<{ p: Pt; o: number }> = ({ p, o }) => o <= 0 ? null : (
  <g opacity={o} stroke="#F4F1EA" strokeWidth={7} strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M${p.x + 34 + i * 6} ${p.y - 46 + i * 26} l34 -18`} />)}</g>
);
/** 0–5 s: los pies se escapan (F0 ya en marcha) → antebrazos de cerca → plano del desplome entero. */
export const Abre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  const escapa = c01(0.12 + f / 28), sh = f > 4 && f < 15 ? Math.sin(f * 2.4) * 10 * (1 - (f - 4) / 11) : 0;
  const { h, a } = cuerpo(0, { escapa });
  const tramo = f < 60 ? 0 : f < 105 ? 1 : 2;
  const cam = [{ cx: 500, cy: 870, z: 2.35 }, { cx: 440, cy: 780, z: 3.6 }, { cx: 640, cy: 960, z: 1.2 }][tramo];
  return <AbsoluteFill>
    <Escena {...cam} sh={sh}>
      <Polvo p={PIE_VUELA} k={f + 4} />
      <Tu h={h} a={a} cara="miedo" />
      <Rayas p={PIE_VUELA} o={tramo === 0 ? 1 - c01((f - 14) / 10) : 0} />
    </Escena>
    <Barra v={1} pulso={tramo === 1 ? 0.6 + 0.4 * Math.sin(f / 3) : 0} />
  </AbsoluteFill>;
};

/** 5–8 s: el pie sube a la presa alta; «EL TALÓN». */
export const Gesto: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kT = pal("talón.") ?? Math.round(d * 0.6);
  const { h, a } = cuerpo(0, { pieA: suave((f - 6) / (kT - 6)) * 0.92 });
  return <AbsoluteFill>
    <Escena cx={580} cy={880} z={2.0} brillo={c01((f - kT + 10) / 8)}><Tu h={h} a={a} /></Escena>
    <Barra v={1} /><Rotulo t="EL TALÓN" k={f - kT} c="#F2C230" />
  </AbsoluteFill>;
};

/** 8–13 s: la gravedad te despega; la barra a tope. */
export const Porque: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kD = pal("despega") ?? 20, kM = pal("manos") ?? Math.round(d * 0.7);
  const { h, a } = cuerpo(0);
  return <AbsoluteFill>
    <Escena cx={540} cy={930} z={1.85}>
      <Tu h={h} a={a} />
      <Flecha a={{ x: h.x, y: h.y + 10 }} b={{ x: h.x, y: h.y + 190 }} k={(f - 6) / 12} w={14} />
      <Txt p={{ x: h.x + 26, y: h.y + 175 }} t="GRAVEDAD" c="#F2C230" o={c01((f - 12) / 6)} an="start" />
      <Hueco h={h} o={c01((f - kD) / 8)} />
      <Txt p={{ x: h.x + 120, y: h.y + 50 }} t="TE DESPEGA" c="#E2533F" o={c01((f - kD - 4) / 6)} s={36} />
    </Escena>
    <Barra v={1} pulso={f > kM ? 0.6 + 0.4 * Math.sin(f / 3) : 0} />
  </AbsoluteFill>;
};

/** 13–20 s: engancha el talón, la pierna tira, la cadera entra y la barra baja. */
export const Tira: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kT = pal("tira") ?? Math.round(d * 0.35), kD = pal("descansan.") ?? Math.round(d * 0.8);
  const pieA = c01(0.9 + f / 30), t = suave((f - kT) / 30);
  const { h, a } = cuerpo(t, { pieA });
  return <AbsoluteFill>
    <Escena cx={590} cy={880} z={2.2} brillo={c01(1 - f / 20)}>
      <Tu h={h} a={a} />
      <Hueco h={h} o={1} />
      <Flecha a={{ x: TAL.x - 10, y: TAL.y + 20 }} b={{ x: h.x + 10, y: h.y + 10 }} k={(f - kT) / 14} c="#2FA866" w={14} />
      <Txt p={{ x: TAL.x + 30, y: TAL.y + 96 }} t="TIRA DE LA CADERA" c="#5FD3C2" o={c01((f - kT - 6) / 6)} s={34} />
    </Escena>
    <Barra v={1 - 0.55 * suave((f - kT - 10) / (kD - kT))} />
  </AbsoluteFill>;
};

/** 20–23 s: suelta una mano y se pone magnesio (la mano baja a la bolsa y sale una nube blanca). */
export const Suelta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kS = pal("soltar") ?? 15;
  const s = suave((f - kS + 4) / 14), { h, a } = cuerpo(1, { suelta: s }), b = bolsa(h, a.torso), nube = f - kS - 12;
  return <AbsoluteFill>
    <Escena cx={540} cy={860} z={2.4}>
      <Tu h={h} a={a} cara={s > 0.5 ? "contento" : "esfuerzo"} />
      {nube > 0 && nube < 30 && <g opacity={1 - nube / 30}>{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={b.x - 6 + Math.cos(i * 1.1) * nube * 1.2} cy={b.y - 10 - nube * 0.9 + Math.sin(i * 1.7) * 6} r={6 + nube * 0.35} fill="#fff" />)}</g>}
      <circle cx={b.x} cy={b.y} r={34} fill="none" stroke="#2FA866" strokeWidth={6} strokeDasharray="10 8" opacity={c01((f - kS - 6) / 6)} />
      <Txt p={{ x: b.x + 10, y: b.y + 80 }} t="MANO LIBRE" c="#2FA866" o={c01((f - kS - 6) / 6)} an="start" />
    </Escena>
    <Barra v={0.3} />
  </AbsoluteFill>;
};

/** Cierre: envío y fundido al F0 (bucle). */
export const Cierre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), vuelve = c01((f - (d - 14)) / 12);
  const { h, a } = cuerpo(1 - vuelve, { escapa: vuelve > 0.9 ? 0.4 : 1, pieA: 1 - vuelve });
  return <AbsoluteFill>
    <Escena cx={500} cy={880} z={1.85}><Tu h={h} a={a} cara={vuelve > 0.5 ? "miedo" : "contento"} /></Escena>
    <Barra v={0.4 + 0.6 * vuelve} />
    {vuelve < 0.3 && <Envio a="quien va colgado de los brazos" k={f / 12} top={560} />}
  </AbsoluteFill>;
};
export { MA };
