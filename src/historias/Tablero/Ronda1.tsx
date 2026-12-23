// E135 · Ronda 1: el tablero se inclina a golpes hasta que se cae · por qué cargan los brazos · «otra vez».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type Props, B, MAL, P, S_MA, S_MB, S_PA, S_PB, T_CAE, c01, cae, cuerpo, Escala, esfuerzo, golpeG, inercia, lerp, suave, type Pt } from "./comun";
import { Colega, Nube, Plano, Sombra } from "./Roco";
import { Barra, Grados, Rotulo } from "./Hud";

/** Encuadre que sigue a quien escala (deja el número arriba y la barra abajo). */
export const camara = (g: number, z = 2.25, dy = -64) => { const h = cuerpo(g, MAL).h; return { cx: h.x + 6, cy: h.y + dy, z }; };
export const temblor = (f: number, v: number) => Math.sin(f * 2.1) * 2.6 * c01((v - 0.7) / 0.25);
export const INI = 14; // el vídeo abre con el tablero en marcha (14° → 0) y acaba en ese mismo ángulo

export const Abre: React.FC<Props> = ({ pal, d }) => {
  const f = useCurrentFrame();
  const k15 = pal("Quince.") ?? 24, k30 = pal("Treinta.") ?? 46, k45 = pal("¡Cuarenta") ?? 68, kCae = Math.min(d - T_CAE - 12, k45 + 30);
  const ult = f >= k45 ? k45 : f >= k30 ? k30 : f >= k15 ? k15 : 0;
  const ang = (q: number) => INI * (1 - golpeG(q)) + 15 * (golpeG(q - k15) + golpeG(q - k30) + golpeG(q - k45)), g = ang(f);
  const v = esfuerzo(g, MAL), k = f - kCae, enAire = k > 0, imp = k - T_CAE;
  const kg = f - ult, sh = (kg < 12 ? Math.sin(kg * 2.3) * 8 * (1 - kg / 12) : 0) + (imp > 0 && imp < 14 ? Math.sin(imp * 2.2) * 16 * (1 - imp / 14) : 0);
  // a 30° se le va un pie; a 45°, primero una mano y luego todo
  const res = Math.sin(Math.PI * c01((f - k30 - 5) / 13)), sB = suave((f - kCae + 13) / 5);
  const x = { j: inercia(f - ult, 7 + 5 * c01(g / 45)) + temblor(f, v) + 3 * sB, res: Math.max(res, 0), sueltaB: sB, bal: inercia(f - ult, 34) };
  const c = enAire ? cae(45, k, x) : cuerpo(g, MAL, x);
  const c0 = camara(g), aw = suave(k / 16), cam = { cx: lerp(c0.cx, c.h.x + 40, aw), cy: lerp(c0.cy, 850, aw), z: lerp(c0.z * (1 + 0.07 * Math.exp(-kg / 5)), 1.9, aw) };
  return <AbsoluteFill>
    <Plano g={g} {...cam} sh={sh} rastro={[ang(f - 1), ang(f - 2), ang(f - 3)]} golpe={{ x: c.h.x, k: imp }}>
      <Sombra x={c.h.x} y={c.h.y} />
      {res > 0.2 && <Nube p={P(g, S_PB, 20)} k={f - k30 - 5} r={0.5} n={6} />}
      {enAire && <Nube p={P(45, S_MA, 14)} k={k} r={0.7} />}
      <Escala c={c} rojo={enAire ? 0.7 : (v - 0.3) / 0.6} cara={imp > 0 ? "dolor" : enAire || v > 0.8 || res > 0.3 ? "miedo" : v > 0.4 ? "esfuerzo" : "normal"} />
      <Nube p={{ x: c.h.x - 20, y: B.y + 24 }} k={imp} r={1.5} n={11} />
    </Plano>
    <Grados g={g} k={kg} top={265} />
    <Barra v={enAire ? 0 : v} late={enAire ? 0 : v > 0.75 ? 0.5 + 0.5 * Math.sin(f / 2) : 0} o={1 - c01(k / 5)} />
  </AbsoluteFill>;
};

const Flecha: React.FC<{ a: Pt; b: Pt; c: string; w: number }> = ({ a, b, c, w }) => { const t = Math.atan2(b.y - a.y, b.x - a.x), L = w * 2.1, q = { x: b.x - Math.cos(t) * L * 0.7, y: b.y - Math.sin(t) * L * 0.7 }; return <g>
  <path d={`M${a.x} ${a.y} L${q.x} ${q.y}`} stroke="#0D1226" strokeWidth={w + 7} strokeLinecap="round" /><path d={`M${b.x} ${b.y} L${b.x - Math.cos(t - 0.55) * L} ${b.y - Math.sin(t - 0.55) * L} L${b.x - Math.cos(t + 0.55) * L} ${b.y - Math.sin(t + 0.55) * L} Z`} fill={c} stroke="#0D1226" strokeWidth={7} paintOrder="stroke" strokeLinejoin="round" />
  <path d={`M${a.x} ${a.y} L${q.x} ${q.y}`} stroke={c} strokeWidth={w} strokeLinecap="round" /></g>; };
/** Por qué: al inclinarse, el peso (plomada desde la cadera) se aleja de los pies y pasa a los brazos. */
export const Porque: React.FC<Props> = ({ pal, d }) => {
  const f = useCurrentFrame(), kI = pal("inclina") ?? d * 0.45, kPie = pal("pies") ?? d * 0.7, kBr = pal("brazos.") ?? d * 0.92, kP = pal("presas.") ?? 8, kE = pal("escalador.") ?? 30;
  const g = 45 * suave((f - kI + 14) / Math.max(20, kBr - kI)), v = esfuerzo(g, MAL), c = cuerpo(g, MAL, { j: temblor(f, v), bal: 8 * Math.sin(f / 9) }), kMe = pal("menos") ?? kPie - 30, kMas = (pal("más") ?? 0) > kPie ? pal("más")! : (pal("cuelgas") ?? kPie + 28) - 7;
  const plano = f < kMe - 3 ? 0 : f < kMas - 2 ? 1 : f < kBr - 2 ? 2 : 3, pp = P(g, 238, 26), pm = P(g, 440, 40), u1 = c01((f - kMe) / 45), u2 = c01((f - kMas) / 30);
  const cam = plano === 1 ? { cx: pp.x - 10, cy: pp.y + 14, z: 4.3 + 0.5 * u1 } : plano === 2 ? { cx: pm.x - 14, cy: pm.y + 6, z: 3.7 + 0.5 * u2 } : camara(g, 1.95, 17);
  const tira = c01(g / 45);
  const oP = plano === 1 || plano === 2 ? 0 : c01((f - kE - 4) / 8), pie = P(g, (S_PA + S_PB) / 2, 20), y = c.h.y + 165;
  const sep = Math.abs(pie.x - c.h.x), cl = g > 24 ? "#FF5B45" : g > 9 ? "#FFD23F" : "#58E08A", br = c01((f - kBr + 6) / 6); void sep;
  return <AbsoluteFill>
    <Plano g={g} {...cam} luz={plano === 1 || plano === 2 ? 0.3 : f > kP - 6 && f < kP + 16 ? 1 + 0.9 * Math.abs(Math.sin((f - kP) / 4)) : 1}>
      <Sombra x={c.h.x} y={c.h.y} />
      <Escala c={c} rojo={(v - 0.3) / 0.6} cara={v > 0.8 ? "miedo" : v > 0.4 ? "esfuerzo" : "normal"} />
      <g opacity={oP}><path d={`M${pie.x} ${pie.y + 22} V${y}`} stroke="#fff" strokeWidth={4} strokeDasharray="9 8" />
        <Flecha a={{ x: c.h.x, y: c.h.y + 6 }} b={{ x: c.h.x, y: y - 6 }} c="#fff" w={9} />
        <path d={`M${pie.x} ${y + 8} H${c.h.x}`} stroke="#0D1226" strokeWidth={18} strokeLinecap="round" /><path d={`M${pie.x} ${y + 8} H${c.h.x}`} stroke={cl} strokeWidth={11} strokeLinecap="round" />
        <text x={c.h.x - 14} y={c.h.y + 78} textAnchor="end" fontFamily="Figtree" fontWeight={700} fontSize={25} fill="#fff" stroke="#0D1226" strokeWidth={7} paintOrder="stroke">TU PESO</text></g>
      {plano === 1 && (() => { const w = 58 * (1 - 0.78 * tira), o = P(g, S_PB - 26, 34); return <Flecha a={{ x: o.x - 8, y: o.y - w * 0.4 }} b={{ x: o.x - 8, y: o.y + w * 0.6 }} c="#FFD23F" w={5 + 5 * (1 - tira)} />; })()}
      {plano === 2 && (() => { const w = 22 + 60 * tira, o = P(g, S_MB + 6, -66); return <Flecha a={{ x: o.x + 14, y: o.y }} b={{ x: o.x + 14, y: o.y + w }} c="#FF5B45" w={6 + 6 * tira} />; })()}
    </Plano>
    <Grados g={g} top={400} tam={190} />
    <Rotulo t="MENOS PIES" k={plano === 1 ? f - kPie + 6 : 0} top={1215} tam={112} c="#FFD23F" /><Rotulo t="MÁS BRAZOS" k={plano === 2 ? f - kMas - 2 : 0} top={1215} tam={112} c="#FF5B45" />
    <Barra v={v} late={br * (0.5 + 0.5 * Math.sin(f / 2))} />
  </AbsoluteFill>;
};

/** Otra vez: plano abierto; la colega pulsa el mando y el tablero vuelve a vertical. */
export const OtraVez: React.FC<Props> = ({ pal, d }) => {
  const f = useCurrentFrame(), g = 45 * (1 - golpeG(f - 8)), kT = pal("tres") ?? d * 0.7, z = lerp(1.3, 1.4, f / d);
  const c = cuerpo(g, MAL, { j: inercia(f - 8, 12), bal: inercia(f - 8, 30) });
  return <AbsoluteFill>
    <Plano g={g} cx={430} cy={690} z={z} sh={f > 12 && f < 24 ? Math.sin(f * 2.3) * 7 * (1 - (f - 12) / 12) : 0} detras={<Colega pulsa={c01(1 - Math.abs(f - 9) / 8)} />}>
      <Sombra x={c.h.x} y={c.h.y} /><Escala c={c} cara={f < 14 ? "miedo" : "serio"} rojo={(esfuerzo(g, MAL) - 0.3) / 0.6} />
    </Plano>
    <Rotulo t="RONDA 2" k={f + 2} c="#FFD23F" top={410} tam={150} /><Rotulo t={"0 / 3"} k={f - kT} top={590} tam={120} />
  </AbsoluteFill>;
};
