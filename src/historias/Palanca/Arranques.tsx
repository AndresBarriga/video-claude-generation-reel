// E152 · hoja de los 3 arranques (puerta 1): 0, 1, 2, 3 y 5 s. Solo para elegir; el escenario definitivo está por hacer.
// A escala: 153 px = 1 m. Cadera a 20 cm = 26 kg · 32 cm = 30 · 41 cm = 33 · 46 cm = 35 · 50 cm = 36 (cuenta en la propuesta).
import React from "react";
import { AbsoluteFill } from "remotion";
import type { Cara } from "../../piezas/Escalador";
import { Mano3D } from "../../piezas/mano3d/Mano3D";
import type { Aspecto } from "../../piezas/Rasgos";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { col, cuerpo, P, S_MA, S_MB, S_PA, S_PB } from "../Tablero/comun";
import { Figura } from "../Tablero/Figura";
const T = "#141B26", AM = "#FFC83D", RO = "#FF5A3C", VE = "#4CC38A", G = 30;
const ELLA: Aspecto = { chaqueta: "#2E9CCA", chaquetaSombra: "#1F6F94", pantalon: "#3A3550", casco: null, arnes: false, pelo: "#1A1210", peinado: "coleta", piel: "#9A6242", pielSombra: "#75462C", manos: "piel" };
const EL: Aspecto = { chaqueta: "#E9A23B", chaquetaSombra: "#B87820", pantalon: "#2F4A45", casco: null, arnes: false, pelo: "#5A3420", peinado: "rizado", piel: "#E3B48F", pielSombra: "#BC8A66", manos: "piel" };
const MET = 153, cm = (kg: number) => ((kg * 1.7) / 70 - 0.45) / Math.cos(Math.PI / 6);
type Q = { kg: number; asp?: Aspecto; cara?: Cara; suelta?: number; hueco?: boolean };
type V = { x: number; y: number; z: number };
const Escena: React.FC<{ q: Q; v: V }> = ({ q, v }) => {
  const { kg, asp = ELLA, cara = "esfuerzo", suelta = 0, hueco } = q, cerca = kg < 28, n = cm(kg) * MET;
  const t = { brazo: 1, cadera: cerca ? 1 : 0, pies: 0 }, base = cerca ? 46.7 : 82, c = cuerpo(G, t, { j: n - base, sueltaB: suelta });
  const rojo = Math.max(0, (kg - 26) / 10), pt = (s: number, k = 0) => { const p = P(G, s, k); return `${p.x} ${p.y}`; };
  const s0 = 332, a = P(G, s0, 3), b = P(G, s0, n);
  return <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <rect width={1080} height={1920} fill="#BFE0EA" /><g transform={`translate(540 960) scale(${v.z}) translate(${-v.x} ${-v.y})`}>
      <path d="M-900 980 L-520 800 L-300 890 L-60 760 L160 900 L420 820 L1500 960 V2400 H-900 Z" fill="#8FBBC4" /><path d="M-900 1130 L-420 1030 L60 1120 L1500 1060 V2400 H-900 Z" fill="#6E9C90" />
      <path d={`M${pt(1500)} L${pt(700, 9)} L${pt(610, -5)} L${pt(520, 4)} L${pt(440)} L${pt(360, -3)} L${pt(290, 2)} L${pt(180)} L${pt(60, 8)} L${pt(-90, -6)} L${pt(-900, 20)} L2400 2400 L2400 -900 Z`} fill="#D9A877" />
      <path d={`M${pt(1500, -46)} L${pt(700, -38)} L${pt(520, -52)} L${pt(360, -40)} L${pt(180, -50)} L${pt(-90, -44)} L${pt(-900, -40)} L2400 2400 L2400 -900 Z`} fill="#C4905F" />
      {[620, 405, 150, 10].map((s) => <path key={s} d={`M${pt(s, -60)} L${pt(s - 30, -190)} L${pt(s + 12, -260)}`} stroke="#A87646" strokeWidth={6} fill="none" strokeLinejoin="round" />)}
      {[S_MA, S_MB, S_PA, S_PB].map((s, i) => { const p = P(G, s); return <path key={i} transform={`translate(${p.x} ${p.y}) rotate(${-G})`} d="M4 -11 L-13 -7 Q-18 0 -12 6 L4 11 Z" fill="#B57F4E" stroke="#8A5C33" strokeWidth={2} />; })}
      <path d={`M${c.h.x + 14} ${c.h.y - 22} Q${P(G, 250, 60).x} ${P(G, 250, 60).y} ${pt(200, 12)} L${P(G, 200, 14).x - 6} 2400`} stroke="#FF6A1F" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M${pt(214, -2)} L${pt(200, 12)}`} stroke={T} strokeWidth={9} strokeLinecap="round" />
      <Figura h={c.h} a={c.a} asp={asp} cara={cara} g={G} puntera={c.puntera} curva={c.curva} manoA={c.manoA} manoB={c.manoB} giro={c.giro} fase={20} bal={c.bal} gatos="#D8467A" bolsa="#F2F0E8" arnes="#2B3350" sudor={rojo > 0.5 ? 1 : 0} piel={[col(asp.piel!, "#E8442E", rojo * 0.7), col(asp.pielSombra!, "#A92A1B", rojo * 0.7)]} />
      {hueco && <><path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={T} strokeWidth={15} strokeLinecap="round" /><path d={`M${a.x} ${a.y} L${b.x} ${b.y}`} stroke={cerca ? VE : RO} strokeWidth={8} strokeLinecap="round" /></>}
      {hueco && <><circle cx={b.x} cy={b.y} r={12} fill={T} /><circle cx={b.x} cy={b.y} r={7} fill={AM} /></>}
    </g></svg>;
};
const borde = (w: number) => ({ WebkitTextStroke: `${w}px ${T}`, paintOrder: "stroke fill" as const });
const tono = (kg: number) => (kg >= 33 ? RO : kg >= 29 ? AM : VE);
/** Medidor: tirón hacia fuera en los dedos, con el límite de esta escaladora. */
const Medidor: React.FC<{ kg: number; lim?: boolean; top?: number }> = ({ kg, lim, top = 1170 }) => <div style={{ position: "absolute", left: 80, top, width: 920, boxSizing: "border-box", background: T, borderRadius: 40, padding: "22px 44px 40px", color: "#fff", fontFamily: fuenteTitulo, fontWeight: 800 }}>
  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}><span style={{ fontFamily: fuenteTexto, fontSize: 42, lineHeight: 1.15, whiteSpace: "nowrap" }}>TIRÓN HACIA FUERA<br /><span style={{ fontSize: 32, color: "#B9C4D8" }}>dos manos · modelo simple</span></span><span style={{ fontSize: 190, lineHeight: 1, whiteSpace: "nowrap", color: tono(kg) }}>{kg}<span style={{ fontSize: 84 }}> kg</span></span></div>
  <div style={{ position: "relative", height: 54, borderRadius: 27, background: "#39435A", marginTop: 12 }}><div style={{ height: 54, borderRadius: 27, width: `${(kg / 40) * 100}%`, background: tono(kg) }} />{lim && <><div style={{ position: "absolute", left: "87.5%", top: -16, width: 12, height: 86, background: "#fff", borderRadius: 6 }} /></>}</div>
  {lim && <div style={{ textAlign: "right", fontSize: 50, marginTop: 20 }}>SE SUELTA A 35</div>}
</div>;
const Chapa: React.FC<{ x: number; kg: number; y?: number }> = ({ x, kg, y = 1210 }) => <div style={{ position: "absolute", left: x, top: y, width: 420, textAlign: "center", background: T, borderRadius: 36, padding: "6px 0 16px", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 170, lineHeight: 1, color: tono(kg) }}>{kg}<span style={{ fontSize: 76 }}> kg</span></div>;
type F = { q?: Q[]; v?: V; mano?: number; x?: React.ReactNode; t: string[]; c?: string; sub: string };
const CERCA: V = { x: 470, y: 668, z: 4.3 }, MEDIO: V = { x: 470, y: 690, z: 3.4 }, TODO: V = { x: 478, y: 745, z: 2.9 }, DOS: V = { x: 466, y: 735, z: 2.05 };
const Cuadro: React.FC<{ f: F }> = ({ f }) => <div style={{ position: "relative", width: 1080, height: 1920, overflow: "hidden", background: T }}>
  {f.q?.map((q, i) => <div key={i} style={{ position: "absolute", inset: 0, ...(f.q!.length > 1 ? { clipPath: i ? "inset(0 0 0 546px)" : "inset(0 546px 0 0)" } : {}) }}><div style={{ position: "absolute", inset: 0, transform: f.q!.length > 1 ? `translateX(${i ? 270 : -270}px)` : undefined }}><Escena q={q} v={f.v!} /></div></div>)}
  {f.mano !== undefined && <Mano3D tipo="regleta" roca colores={{ piel: "#9A6242", pared: "#C4905F", manga: "#2E9CCA" }} de="agarra" a="fuera" t={f.mano} cam={{ pos: [3.3, 1.7, 7.2 - f.mano * 3], mira: [0, -0.35, 0.5] }} />}
  {f.x}
  <div style={{ position: "absolute", top: 250, width: 1080, textAlign: "center", fontFamily: fuenteTitulo, fontWeight: 800, fontSize: 112, lineHeight: 1, ...borde(22) }}>{f.t.map((l, i) => <div key={i} style={{ color: i === f.t.length - 1 ? f.c ?? AM : "#fff" }}>{l}</div>)}</div>
  <div style={{ position: "absolute", top: 1630, width: 1080, textAlign: "center" }}><span style={{ fontFamily: fuenteTexto, fontWeight: 700, fontSize: 54, color: "#fff", background: "rgba(20,27,38,.9)", borderRadius: 18, padding: "8px 26px" }}>{f.sub}</span></div>
</div>;
const FILAS: { n: string; d: string; f: F[] }[] = [
  { n: "A · Se suelta a 35", d: "cuenta atrás · «¿de dónde salen esos kilos?»", f: [
    { q: [{ kg: 30 }], v: CERCA, x: <Medidor kg={30} lim />, t: ["SE SUELTA", "A 35 KILOS"], sub: "A treinta y cinco kilos de tirón, se suelta." },
    { q: [{ kg: 31 }], v: { ...CERCA, z: 4.6 }, x: <Medidor kg={31} lim />, t: ["SE SUELTA", "A 35 KILOS"], sub: "A treinta y cinco kilos de tirón, se suelta." },
    { q: [{ kg: 32 }], v: { ...CERCA, z: 4.9 }, x: <Medidor kg={32} lim />, t: ["VA POR", "32"], sub: "Va por treinta y dos." },
    { mano: 0.12, x: <Medidor kg={33} lim />, t: ["Y SIGUE", "SUBIENDO"], c: RO, sub: "Y sigue subiendo." },
    { q: [{ kg: 34, cara: "miedo" }], v: CERCA, x: <Medidor kg={34} lim />, t: ["NO HA COGIDO", "PESO"], sub: "No ha cogido peso." }] },
  { n: "B · Diez kilos más", d: "misterio · «¿qué ha cambiado?»", f: [
    { mano: 0, x: <Medidor kg={26} />, t: ["26 KILOS"], c: VE, sub: "Le tiran veintiséis kilos." },
    { mano: 0.06, x: <Medidor kg={30} />, t: ["30"], sub: "Le tiran veintiséis kilos." },
    { mano: 0.14, x: <Medidor kg={36} />, t: ["AHORA", "36"], c: RO, sub: "Y ahora, treinta y seis." },
    { mano: 0.2, x: <Medidor kg={36} />, t: ["MISMA", "PRESA"], sub: "La misma presa." },
    { q: [{ kg: 36, cara: "miedo" }], v: CERCA, x: <Medidor kg={36} />, t: ["¿QUÉ HA", "CAMBIADO?"], sub: "¿Qué ha cambiado?" }] },
  { n: "C · Pesan lo mismo", d: "comparación · «¿por qué ella no sufre?»", f: [
    { q: [{ kg: 36, asp: EL }, { kg: 26, cara: "normal" }], v: DOS, t: ["PESAN", "LO MISMO"], sub: "Los dos pesan setenta kilos." },
    { q: [{ kg: 36, asp: EL }, { kg: 26, cara: "normal" }], v: { ...DOS, z: 2.15 }, t: ["PESAN", "LO MISMO"], sub: "Los dos pesan setenta kilos." },
    { q: [{ kg: 36, asp: EL, cara: "miedo" }], v: MEDIO, x: <Chapa x={330} kg={36} y={1380} />, t: ["A ÉL", "36"], c: RO, sub: "A él le tiran treinta y seis." },
    { q: [{ kg: 26, cara: "normal" }], v: MEDIO, x: <Chapa x={330} kg={26} y={1380} />, t: ["A ELLA", "26"], c: VE, sub: "A ella, veintiséis." },
    { q: [{ kg: 36, asp: EL, suelta: 0.8, cara: "miedo" }, { kg: 26, cara: "normal" }], v: DOS, x: <><Chapa x={60} kg={36} y={1400} /><Chapa x={600} kg={26} y={1400} /></>, t: ["¿POR QUÉ?"], sub: "¿Por qué?" }] },
  { n: "Después (igual en los tres)", d: "la causa, la cuenta y el arreglo", f: [
    { q: [{ kg: 34, cara: "miedo", hueco: true }], v: TODO, t: ["MIRA", "MÁS ABAJO"], sub: "Mira más abajo: la cadera." },
    { q: [{ kg: 36, cara: "miedo", hueco: true }], v: TODO, x: <><Chapa x={40} kg={36} y={1370} /><div style={{ position: "absolute", left: 490, top: 1410, width: 560, color: "#fff", background: T, borderRadius: 24, padding: "14px 24px", boxSizing: "border-box", fontFamily: fuenteTexto, fontWeight: 700, fontSize: 40, lineHeight: 1.2 }}>Modelo simple: 70 kg, pared a 30°, pies a 1,7 m de las manos</div></>, t: ["A 50 CM"], c: RO, sub: "Más lejos, más palanca." },
    { q: [{ kg: 36, cara: "miedo", suelta: 1, hueco: true }], v: TODO, t: ["SE ACABÓ"], c: RO, sub: "Treinta y seis. Se acabó." },
    { q: [{ kg: 26, cara: "normal", hueco: true }], v: TODO, x: <Chapa x={330} kg={26} y={1380} />, t: ["A 20 CM"], c: VE, sub: "Gira la cadera hacia la pared." },
    { q: [{ kg: 36, hueco: true }, { kg: 26, cara: "normal", hueco: true }], v: DOS, x: <><Chapa x={60} kg={36} y={1400} /><Chapa x={600} kg={26} y={1400} /></>, t: ["10 KG MENOS", "DE TIRÓN"], c: VE, sub: "Con los mismos dedos." }] },
];
export const HojaPalanca: React.FC = () => <AbsoluteFill style={{ background: T, fontFamily: fuenteTitulo }}>{FILAS.map((r, j) => <React.Fragment key={j}>
  <div style={{ position: "absolute", left: 24, top: 18 + j * 760, color: "#fff", fontSize: 46, fontWeight: 800 }}>{r.n} <span style={{ color: AM, fontSize: 34 }}>· {r.d}</span></div>
  {r.f.map((f, i) => <div key={i} style={{ position: "absolute", left: 24 + i * 384, top: 86 + j * 760, width: 368, height: 654, overflow: "hidden", borderRadius: 14 }}><div style={{ transform: "scale(.3407)", transformOrigin: "0 0" }}><Cuadro f={f} /></div>{j < 3 && <div style={{ position: "absolute", left: 10, top: 10, background: T, color: "#fff", fontSize: 26, padding: "2px 12px", borderRadius: 10 }}>{[0, 1, 2, 3, 5][i]} s</div>}</div>)}
</React.Fragment>)}</AbsoluteFill>;
