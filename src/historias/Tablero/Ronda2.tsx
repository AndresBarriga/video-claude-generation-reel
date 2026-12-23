// E135 · Ronda 2: un gesto en cada parada (brazos, cadera, pies), los tres a la vez y aguanta · lado a lado · cierre en bucle.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type Props, B, BIEN, MAL, P, S_PA, S_PB, T_CAE, type Tecnica, c01, cae, cuerpo, Escala, esfuerzo, golpeG, inercia, lerp, pop, suave } from "./comun";
import { Colega, Nube, Plano, Sombra } from "./Roco";
import { Barra, Ficha, Grados, Progreso, Rotulo } from "./Hud";
import { camara, INI, temblor } from "./Ronda1";

const golpeCam = (f: number) => (f < 12 ? Math.sin(f * 2.3) * 8 * (1 - f / 12) : 0);
const rojo = (v: number) => (v - 0.3) / 0.6;

/** 15°: estira los brazos. Al decir «doblados» los vuelve a doblar (rojo) y los estira otra vez. */
export const Brazos: React.FC<Props> = ({ pal, d }) => {
  const f = useCurrentFrame(), kE = pal("estira") ?? 22, kD = pal("Doblados,") ?? d * 0.55, kF = pal("antes.") ?? d * 0.9;
  const g = 15 * golpeG(f), mal = suave((f - kD + 3) / 8) * (1 - suave((f - kF + 2) / 9)), b = suave((f - kE) / 11) * (1 - mal);
  const t: Tecnica = { ...MAL, brazo: b }, v = esfuerzo(g, t) + 0.34 * mal, c = cuerpo(g, t, { j: mal * Math.sin(f * 2) * 2 + inercia(f, 9), bal: inercia(f, 26) }), cam = camara(g, 2.05, 0);
  return <AbsoluteFill>
    <Plano g={g} {...cam} sh={golpeCam(f)}><Sombra x={c.h.x} y={c.h.y} /><Escala c={c} rojo={Math.max(rojo(v), mal * 0.9)} cara={mal > 0.5 ? "dolor" : b > 0.7 ? "alivio" : "serio"} />
    </Plano>
    <Grados g={g} k={f} top={400} tam={190} /><Progreso n={f > kE + 8 ? 1 : 0} k={f - kE - 8} />
    <Ficha n={1} t="BRAZOS LARGOS" k={f - kE - 3} /><Barra v={v} />
  </AbsoluteFill>;
};
/** 30°: gira la cadera hacia la pared; la distancia cadera–pared se encoge. */
export const Cadera: React.FC<Props> = ({ pal, d }) => {
  const f = useCurrentFrame(), kG = pal("gira") ?? 22, kA = pal("Acercas") ?? d * 0.6;
  const g = 15 + 15 * golpeG(f), q = suave((f - kG) / 16), t: Tecnica = { brazo: 1, cadera: q, pies: 0 }, v = esfuerzo(g, t), c = cuerpo(g, t, { j: inercia(f, 11), bal: inercia(f, 28) }), cam = camara(g, 2.05, 0);
  const r = (g * Math.PI) / 180, n = (B.x - c.h.x) * Math.cos(r) - (B.y - c.h.y) * Math.sin(r), w = { x: c.h.x + Math.cos(r) * (n - 4), y: c.h.y - Math.sin(r) * (n - 4) }, cl = q > 0.6 ? "#58E08A" : "#FF5B45";
  return <AbsoluteFill>
    <Plano g={g} {...cam} sh={golpeCam(f)}><Sombra x={c.h.x} y={c.h.y} /><Escala c={c} rojo={rojo(v)} cara={q > 0.7 ? "alivio" : "esfuerzo"} />
      <g opacity={c01((f - 10) / 6)}><circle cx={c.h.x} cy={c.h.y} r={13 + 3 * Math.sin(f / 4)} fill={cl} stroke="#0D1226" strokeWidth={5} /><path d={`M${c.h.x} ${c.h.y} L${w.x} ${w.y}`} stroke="#0D1226" strokeWidth={17} strokeLinecap="round" /><path d={`M${c.h.x} ${c.h.y} L${w.x} ${w.y}`} stroke={cl} strokeWidth={10} strokeLinecap="round" /></g>
      {q > 0 && f < kG + 30 && <g transform={`translate(${c.h.x} ${c.h.y}) rotate(${-70 + 110 * q})`} opacity={c01((kG + 30 - f) / 8)}><path d="M-58 0 A58 58 0 0 1 41 -41" stroke="#0D1226" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M-58 0 A58 58 0 0 1 41 -41" stroke="#58E08A" strokeWidth={10} fill="none" strokeLinecap="round" /><path d="M58 -22 L30 -58 L20 -22 Z" fill="#58E08A" stroke="#0D1226" strokeWidth={4} strokeLinejoin="round" /></g>}
      {f > kA && f < kA + 24 && <circle cx={c.h.x} cy={c.h.y} r={20 + (f - kA) * 3.2} fill="none" stroke="#58E08A" strokeWidth={7} opacity={1 - (f - kA) / 24} />}
    </Plano>
    <Grados g={g} k={f} top={400} tam={190} /><Progreso n={f > kG + 8 ? 2 : 1} k={f - kG - 8} />
    <Ficha n={2} t="CADERA DENTRO" k={f - kG - 3} /><Barra v={v} />
  </AbsoluteFill>;
};
/** 45°: tira con los pies (plano cerrado de los pies) → los tres a la vez: tiembla y aguanta. */
export const Pies: React.FC<Props> = ({ pal, d }) => {
  const f = useCurrentFrame(), kT = pal("tira") ?? 34, k3 = pal("tres") ?? d * 0.62, kA = pal("aguantas.") ?? d * 0.88;
  const g = 30 + 15 * golpeG(f), q = suave((f - kT) / 14), t: Tecnica = { brazo: 1, cadera: 1, pies: q }, tens = c01((f - k3) / 8) * (1 - c01((f - kA) / 5)), v = esfuerzo(g, t) + 0.16 * tens;
  const res = c01((f - 14) / 5) * (1 - suave((f - kT + 3) / 11)), vaiven = Math.sin((f - 14) * 0.42) * 13 * Math.exp(-Math.max(0, f - 14) / 16), tir0 = f - kT - 11, tiron = tir0 > 0 && f < k3 ? Math.pow(Math.sin((tir0 / 19) * Math.PI), 2) : 0; // tras el golpe se le va el pie; al tirar, lo clava
  const c = cuerpo(g, t, { j: tens * Math.sin(f * 2.3) * 3 + inercia(f, 12) + 5 * res, res, vaiven, tiron, bal: inercia(f, 28) + 6 * Math.sin(f / 9) }), c0 = camara(g, 2.05, 0), cer = suave((f - 6) / 9) * (1 - suave((f - k3 + 6) / 8)), pie = P(g, 232, 34);
  const cam = { cx: lerp(c0.cx, pie.x - 26, cer), cy: lerp(c0.cy, pie.y + 12, cer), z: lerp(c0.z, 4.6 + 0.5 * c01((f - kT) / 50), cer) }, ok = f - kA;
  const tir = [0, 1].map((i) => { const u = ((tir0 / 19 + i * 0.4) % 1 + 1) % 1, an = Math.PI * 1.25, o = P(g, S_PB - 2, 54), x = o.x + Math.cos(an) * u * 34, y = o.y + Math.sin(an) * u * 34; return tir0 < 0 ? null : <g key={i} transform={`translate(${x} ${y}) rotate(225)`} opacity={cer * Math.sin(u * Math.PI)}><path d="M-9 -11 L5 0 L-9 11" stroke="#0D1226" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-9 -11 L5 0 L-9 11" stroke="#58E08A" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; }); // el pie tira de la presa hacia el cuerpo
  return <AbsoluteFill>
    <Plano g={g} {...cam} luz={1 - 0.75 * cer} sh={golpeCam(f)}><Sombra x={c.h.x} y={c.h.y} /><Escala c={c} rojo={Math.max(rojo(v), tens * 0.55) * (ok > 4 ? 0.4 : 1)} cara={ok > 3 ? "risa" : tens > 0.3 ? "esfuerzo" : q > 0.8 ? "serio" : "miedo"} />
      {f > kT + 3 && [S_PA, S_PB].map((s, i) => { const q = P(g, s + 4, 8), u = c01((f - kT - 7 - i * 4) / 14); return u > 0 && u < 1 && <circle key={i} cx={q.x} cy={q.y} r={10 + 34 * u} fill="none" stroke="#58E08A" strokeWidth={6 * (1 - u) + 1} opacity={1 - u} />; })}
      {f > kT && tir}
      {ok > 0 && ok < 26 && [0, 1].map((i) => <circle key={i} cx={c.h.x} cy={c.h.y - 30} r={60 + (ok - i * 5) * 9} fill="none" stroke="#58E08A" strokeWidth={10} opacity={c01(1 - (ok - i * 5) / 20)} />)}
    </Plano>
    <div style={{ opacity: 1 - cer }}><Grados g={g} k={f} top={400} tam={lerp(190, 230, c01(ok / 6))} c={ok > 0 ? "#58E08A" : undefined} /></div>
    <Progreso n={f > kT + 8 ? 3 : 2} k={f - kT - 8} />
    {f < k3 && <Ficha n={3} t="TIRA CON LOS PIES" k={f - kT - 3} />}<Barra v={v} late={tens * (0.5 + 0.5 * Math.sin(f / 2))} />
    <Rotulo t="¡AGUANTA!" k={ok} top={1190} tam={150} c="#58E08A" />
  </AbsoluteFill>;
};
/** Lado a lado: izquierda, ronda 1 (cae); derecha, ronda 2 (sigue). Debajo, los tres gestos para guardar. */
export const Lado: React.FC<Props> = ({ pal, d }) => {
  const f = useCurrentFrame(), kO = pal("Otra") ?? d * 0.55, kB = pal("brazos.") ?? d * 0.45, v = esfuerzo(45, MAL), k = f - kB - 4;
  const izq = k > 0 ? cae(45, k) : cuerpo(45, MAL, temblor(f, v)), der = cuerpo(45, BIEN, Math.sin(f / 7) * 1.2), z = 1.45;
  const lado = (c: typeof izq, der2: boolean) => <div style={{ position: "absolute", left: der2 ? 545 : 0, top: 0, width: 535, height: 1920, overflow: "hidden" }}><div style={{ position: "absolute", left: der2 ? -272 : -222, top: 0, width: 1080, height: 1920 }}>
    <Plano g={45} cx={385} cy={925} z={z} golpe={der2 ? undefined : { x: c.h.x, k: k - T_CAE }}><Sombra x={c.h.x} y={c.h.y} /><Escala c={c} rojo={der2 ? 0.25 : k > 0 ? 0.6 : 1} cara={der2 ? "alivio" : k > T_CAE ? "dolor" : "miedo"} />{!der2 && <Nube p={{ x: c.h.x - 20, y: B.y + 24 }} k={k - T_CAE} r={1.4} />}</Plano></div></div>;
  const G = [["1", "Brazos largos"], ["2", "Cadera dentro"], ["3", "Tira con los pies"]];
  return <AbsoluteFill style={{ background: "#0D1226" }}>
    {lado(izq, false)}{lado(der, true)}
    {[["RONDA 1", "#FF5B45", 0], ["RONDA 2", "#58E08A", 545]].map(([t, c, x]) => <div key={t as string} style={{ position: "absolute", left: x as number, width: 535, top: 440, textAlign: "center" }}><span style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 62, color: "#0D1226", background: c as string, borderRadius: 40, padding: "4px 34px 8px" }}>{t}</span></div>)}
    <div style={{ position: "absolute", top: 1190, left: 130, width: 820, boxSizing: "border-box", padding: "16px 44px", borderRadius: 40, background: "#0D1226", boxShadow: "0 0 0 6px #35B871", transform: `translateY(${(1 - suave((f - kO + 8) / 8)) * 900}px)` }}>{G.map(([n, t], i) => { const e = pop(f - kO - i * 7); return <div key={n} style={{ display: "flex", alignItems: "center", gap: 30, height: 104, transform: `scale(${e})`, transformOrigin: "left center" }}><div style={{ width: 88, height: 88, borderRadius: 44, background: "#35B871", color: "#fff", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 60, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</div><div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 74, color: "#fff" }}>{t}</div></div>; })}</div>
  </AbsoluteFill>;
};
/** Cierre: la colega celebra; el tablero vuelve hacia vertical y la cámara acaba en el encuadre del fotograma 0. */
export const Cierre: React.FC<Props> = ({ pal, d }) => {
  const f = useCurrentFrame(), r = suave((f - (d - 26)) / 24), g = lerp(45, INI, r), t: Tecnica = { brazo: 1 - r, cadera: 1 - r, pies: 1 - r }, c = cuerpo(g, t), fin = camara(INI);
  return <AbsoluteFill>
    <Plano g={g} cx={lerp(400, fin.cx, r)} cy={lerp(700, fin.cy, r)} z={lerp(1.35, fin.z, r)} detras={<g opacity={1 - c01((r - 0.05) / 0.3)}><Colega alegre={1} /></g>}><Sombra x={c.h.x} y={c.h.y} /><Escala c={c} cara={r > 0.5 ? "normal" : "risa"} rojo={0} /></Plano>
    <div style={{ opacity: 1 - c01(r * 4) }}><Rotulo t={"A QUIEN ODIA\nLOS DESPLOMES"} k={f - (pal("quien") ?? 14)} top={420} tam={112} c="#FFD23F" /></div>
    <div style={{ opacity: c01((r - 0.6) / 0.4) }}><Grados g={g} top={265} /><Barra v={esfuerzo(g, MAL)} /></div>
  </AbsoluteFill>;
};
