// Cierre: divertirse está genial · semanas después, él la alcanza y es ella quien mira · la semana entera para guardar · vuelta al fotograma 0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { P } from "../../piezas/kit";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Cuerpo3 } from "../Altos/Cuerpo3";
import { sentado } from "../Altos/poses";
import { mezcla, type Pose } from "../Altos/esqueleto";
import { AM, Cam3, Golpe, Polvo, T, Titulo, VE, mix, pop, sv, tr } from "../Altos/piezas";
import { Bloque, Esc, Estela, ROPA, vuela } from "../Semana/Arranques";
import { Dos } from "./Inicio";
import { sentada } from "./Dias";
import { NARJ, ROJ, Rotulo, TEAL, elArriba, elPie } from "./comun";
const FILA = [["LUN", "MOVERSE BIEN", TEAL, "10–14 bloques a la 1.ª o a la 2.ª", "Muchos metros fáciles"], ["MIÉ", "A TOPE", ROJ, "5 bloques duros × 3 intentos · 2 min entre intentos, 4 entre bloques", "2–3 cerca de tu máximo · 10–15 min"], ["VIE", "AGUANTAR", NARJ, "4 seguidos × 4 rondas · 3 min entre rondas · 2–3 grados bajo tu tope", "4–6 dobles (la misma vía 2 veces) · 1 min entre subidas"]] as const;
export const PCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fg = pal("genial.") ?? 43, fp = (pal("Pero") ?? 63) - 2, fa = pal("alcanzarla,") ?? 82, fs = (pal("guárdate") ?? 116) - 3, fm = pal("mándaselo") ?? 155, fin = d - 8;
  if (f < fp) { const c = tr(f, 0, 17), y = mix(1000, 1540, c * c), g = f - 17, p = g < 0 ? vuela(y) : mezcla(vuela(1540), sentado(500), sv(tr(g, 0, 5))), b = 5 * Math.abs(Math.sin(g / 4));
    return <AbsoluteFill><Cam3 x={590} y={mix(1010, 1330, sv(tr(f, 0, 18)))} z={1.25}><Esc z={2}><Bloque t="vuela" z={2} />{g < 0 && <Estela y={y} />}<Cuerpo3 q="el" p={g < 0 ? p : { ...p, hombros: { ...p.hombros, y: p.hombros.y + b }, nod: 2, mira: 82 }} g="alivio" ropa={ROPA[1]} /><Cuerpo3 q="ella" p={{ ...sentada(890), mira: -82, nod: 4, hombros: { ...sentada(890).hombros, y: 1461 + 5 * Math.abs(Math.sin(f / 4 + 1)) } }} g="alivio" /><Polvo x={500} y={1642} g={g} s={1.5} n={12} piso c="#E9D9D4" /></Esc></Cam3><Rotulo t="ESTÁ GENIAL" k={pop(f, fg - 3, 7)} y={1290} f={VE} c={T} tam={76} /></AbsoluteFill>; }
  if (f < fs) { const t = sv(tr(f, fp + 6, fa + 2)), g = f - fa - 2, b = mezcla(elPie, elArriba, t), p: Pose = { ...b, agI: t > 0.04 && t < 0.95 ? 0.1 : 1, manoI: { ...b.manoI, n: b.manoI.n + 50 * Math.sin(t * Math.PI) } }, br = sv(tr(g, 0, 6)), s = sentada(850), arr: Pose = { ...s, mira: -82, nod: 30, fija: undefined, manoD: { x: mix(s.manoD.x, 925, br), y: mix(s.manoD.y, 1250, br), n: 330 }, manoI: { x: mix(s.manoI.x, 765, br), y: mix(s.manoI.y, 1250, br), n: 330 }, dirD: mix(112, 12, br), dirI: mix(-112, -12, br) };
    return <AbsoluteFill><Cam3 x={680} y={1085} z={1.24 + 0.001 * (f - fp)}><Esc z={0}><g transform="translate(-60 290)"><Bloque t="ella" z={0} /><Cuerpo3 q="el" p={p} g={g > 0 ? "alivio" : "esfuerzo"} /><Golpe x={444} y={440} g={g} r={74} c={AM} /><Polvo x={444} y={436} g={g} s={0.8} /></g><Cuerpo3 q="ella" p={arr} g="alivio" /></Esc></Cam3><Rotulo t="SEMANAS DESPUÉS" k={pop(f, fp, 7)} y={430} f={AM} c={T} tam={62} /></AbsoluteFill>; }
  if (f >= fin) return <AbsoluteFill><Cam3 x={690} y={1085} z={1.32}><Dos t={mix(0.5, 0.72, tr(f, fin, d))} f={0} /></Cam3><Titulo tam={122} l={[{ t: "EMPEZÓ", k: 1 }, { t: "DESPUÉS", k: 1 }, { t: "QUE TÚ", k: 0.9, c: AM }]} /></AbsoluteFill>;
  return <AbsoluteFill style={{ background: "#2D4164" }}><AbsoluteFill style={{ filter: "blur(7px) brightness(.55)" }}><Cam3 x={690} y={1085} z={1.32}><Dos t={1} f={0} /></Cam3></AbsoluteFill>
    <div style={{ position: "absolute", top: 372, left: 60, width: 960, transform: `scale(${pop(f, fs, 8)})`, fontFamily: fuenteTitulo, fontWeight: 800 }}><div style={{ textAlign: "center", fontSize: 84, lineHeight: 1.1, color: "#fff", marginBottom: 14 }}>LA SEMANA DE ELLA</div>
      {FILA.map(([dia, n, c, b, v], i) => <div key={dia} style={{ display: "flex", background: "#fff", borderRadius: 28, overflow: "hidden", border: `7px solid ${T}`, marginBottom: 14, opacity: pop(f, fs + 3 + i * 4, 7) }}><div style={{ width: 236, background: c, color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}><div style={{ fontSize: 62, lineHeight: 1 }}>{dia}</div><div style={{ fontSize: 33, lineHeight: 1.05, marginTop: 6 }}>{n}</div></div><div style={{ flex: 1, padding: "14px 24px 16px", color: T, fontFamily: fuenteTexto, fontWeight: 700, fontSize: 35, lineHeight: 1.18 }}><span style={{ color: "#7A8798", fontSize: 27, letterSpacing: 2 }}>BLOQUE</span><br />{b}<div style={{ height: 8 }} /><span style={{ color: "#7A8798", fontSize: 27, letterSpacing: 2 }}>VÍAS</span><br />{v}</div></div>)}
      <div style={{ textAlign: "center", fontFamily: fuenteTexto, fontWeight: 700, fontSize: 36, lineHeight: 1.25, color: "#fff" }}>Calienta antes. Entre medias, descanso.<br />¿Menos de 1 año escalando? Solo el lunes.</div></div>
    <Rotulo t={<>MÁNDASELO A QUIEN<br />VA A LO QUE SALGA</>} k={pop(f, fm - 2, 8)} y={1392} f={AM} c={T} tam={58} /></AbsoluteFill>;
};
