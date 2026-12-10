// E103 · pared de frente vista desde detrás del escalador: presas de la vía, cintas exprés, cuerda de primero desde abajo.
// Coreografías: BIEN (chico, preciso: cadera primero, luego un apoyo cada vez, cada uno a la primera) y TÚ (busca el pie,
// marca la pared con la goma, tiembla). Sin rótulos: se ve en el movimiento.
import React from "react";
import { Soga } from "../../piezas/kit/Cuerda";
import { DeEspaldas, PresaF, K, type Postura, type Pt, type Aspecto } from "./Espalda";

const T = "#0E1116";
const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
const lerp = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/** Línea de chapas: a la derecha de la vía, lejos de los pies. La de abajo ya está chapada; la de arriba aún no. */
export const CHAPAS = [{ x: 770, y: 1330 }, { x: 790, y: 300 }];
const MOSQ = (c: Pt) => ({ x: c.x, y: c.y + 86 });

/** Pose de salida (todas las presas a mano y pie, todo alcanzable). */
const S0: Postura = { cad: { x: 545, y: 1000 }, MI: { x: 445, y: 620 }, MD: { x: 650, y: 640 }, PI: { x: 455, y: 1255 }, PD: { x: 630, y: 1225 } };

type Paso = { f: number; dur: number; que: "cad" | "MI" | "MD" | "PI" | "PD"; a: Pt; tapa?: boolean };
/** Encadena los pasos: cada uno parte de donde quedó el anterior. */
const montar = (base: Postura, pasos: Omit<Paso, "f" | "dur" | "tapa">[], t0: number, durs: number[], solape = 0) => {
  let f = t0; return pasos.map((p, i) => { const q: Paso = { ...p, f, dur: durs[i % durs.length] }; f += q.dur - solape; return q; });
};
const postura = (base: Postura, pasos: Paso[], f: number): Postura => {
  const p: Postura = { cad: { ...base.cad }, MI: { ...base.MI }, MD: { ...base.MD }, PI: { ...base.PI }, PD: { ...base.PD } };
  for (const s of pasos) {
    const desde = p[s.que], u = ease((f - s.f) / s.dur);
    if (u <= 0) continue;
    let q = lerp(desde, s.a, u);
    if (s.que !== "cad") {
      // arco: los pies se despegan hacia atrás/arriba y bajan justo encima de la presa; las manos salen hacia fuera y entran
      const lado = s.que.endsWith("I") ? -1 : 1, b = Math.sin(Math.PI * u);
      q = s.que.startsWith("P") ? { x: q.x + lado * 10 * b, y: q.y - 26 * b } : { x: q.x + lado * 22 * b, y: q.y - 18 * b };
    }
    p[s.que] = q;
  }
  return p;
};

// ── BIEN: pie, pie, mano, mano, pie… y un movimiento largo y lento a una presa lejana ──
const PASOS_BIEN = [
  { que: "cad" as const, a: { x: 560, y: 975 } },
  { que: "PI" as const, a: { x: 470, y: 1120 } },
  { que: "PD" as const, a: { x: 625, y: 1085 } },
  { que: "cad" as const, a: { x: 535, y: 900 } },
  { que: "MD" as const, a: { x: 640, y: 520 } },
  { que: "MI" as const, a: { x: 470, y: 560 } },
  { que: "PI" as const, a: { x: 480, y: 1010 } },
  { que: "PD" as const, a: { x: 610, y: 985 } },
];
/** Presas de la vía (las de BIEN y la lejana del movimiento largo). */
export const LEJOS: Pt = { x: 370, y: 375 };
export const RUTA = {
  manos: [S0.MI, S0.MD, { x: 640, y: 520 }, { x: 470, y: 560 }, LEJOS],
  pies: [S0.PI, S0.PD, { x: 470, y: 1120 }, { x: 625, y: 1085 }, { x: 480, y: 1010 }, { x: 610, y: 985 }],
};
/** Postura de BIEN en el fotograma f desde t0. `rapido` = solo los primeros pasos para la pantalla partida. */
export const posBien = (f: number, t0: number, ritmo = 15): Postura => {
  const pasos = montar(S0, PASOS_BIEN, t0, [ritmo], 3);
  const fin = pasos[pasos.length - 1].f + pasos[pasos.length - 1].dur;
  // movimiento largo: la cadera sube y se pega al muro mientras la mano izquierda viaja despacio hasta la lejana
  pasos.push({ que: "cad", a: { x: 515, y: 765 }, f: fin - 2, dur: 34 }, { que: "MI", a: LEJOS, f: fin + 4, dur: 34 });
  return postura(S0, pasos, f);
};
export const finBien = (t0: number, ritmo = 15) => t0 + PASOS_BIEN.length * (ritmo - 3) + 40;

// ── TÚ: el pie izquierdo busca: toca tres sitios que no son (marca de goma), luego la presa; la cadera se hunde, tiembla ──
export const MALOS: Pt[] = [{ x: 515, y: 1150 }, { x: 405, y: 1095 }, { x: 500, y: 1065 }];
export const posTu = (f: number, t0: number, per = 15): { p: Postura; marcas: Pt[] } => {
  const p: Postura = { ...S0, cad: { ...S0.cad }, PI: { ...S0.PI } }, g = f - t0, marcas: Pt[] = [];
  const objetivo = { x: 470, y: 1120 }, puntos = [S0.PI, ...MALOS, objetivo];
  if (g > 0) {
    const i = Math.min(puntos.length - 2, Math.floor(g / per)), u = Math.min(1, ((g - i * per) / per) / 0.6);
    const a = puntos[i], b = puntos[i + 1], e = ease(u), arco = Math.sin(Math.PI * e);
    p.PI = { x: a.x + (b.x - a.x) * e - 14 * arco, y: a.y + (b.y - a.y) * e - 30 * arco };
    // a cada toque fallido le sigue un resbalón corto hacia abajo
    if (i < MALOS.length + 1 && i > 0 && u < 0.25) p.PI = { x: a.x, y: a.y + 14 * (u / 0.25) };
    for (let k = 0; k < Math.min(MALOS.length, i + (u >= 1 ? 1 : 0)); k++) marcas.push(MALOS[k]);
    const busca = Math.min(1, g / 20) * (g < per * 4 ? 1 : Math.max(0, 1 - (g - per * 4) / 10));
    p.cad = { x: S0.cad.x - 10 * busca, y: S0.cad.y + 22 * busca };
    p.tiembla = busca * Math.sin(f * 2.3) * 4;
  }
  return { p, marcas };
};

/** Cinta exprés de frente: chapa, mosquetón de arriba, cinta, mosquetón de abajo (por donde pasa la cuerda si está chapada). */
const CintaF: React.FC<{ c: Pt; color?: string }> = ({ c, color = "#3D7FD0" }) => (
  <g>
    <circle cx={c.x} cy={c.y} r={15} fill="#B8C0C8" stroke={T} strokeWidth={5} />
    <ellipse cx={c.x} cy={c.y + 20} rx={10} ry={18} fill="none" stroke="#D5DCE2" strokeWidth={6} />
    <rect x={c.x - 8} y={c.y + 32} width={16} height={36} rx={5} fill={color} stroke={T} strokeWidth={4} />
    <ellipse cx={c.x} cy={c.y + 84} rx={11} ry={20} fill="none" stroke="#D5DCE2" strokeWidth={6} />
  </g>
);

/** Pared (mundo). Paneles de contrachapado, insertos, algunas presas de otras vías lejos de la nuestra. */
export const MuroFrente: React.FC = () => (
  <g>
    <rect x={-1500} y={-2500} width={4100} height={6500} fill="#D9C6A5" />
    {Array.from({ length: 14 }, (_, i) => <path key={"v" + i} d={`M${-1500 + i * 300} -2500 V4000`} stroke="#BBA481" strokeWidth={4} />)}
    {Array.from({ length: 22 }, (_, i) => <path key={"h" + i} d={`M-1500 ${-2500 + i * 300} H2600`} stroke="#BBA481" strokeWidth={4} />)}
    <g fill="#9C8664">{Array.from({ length: 30 * 50 }, (_, k) => { const i = k % 30, j = Math.floor(k / 30); const x = -700 + i * 75 + (j % 2) * 37, y = -1200 + j * 75; return <circle key={k} cx={x} cy={y} r={3.5} />; })}</g>
    {[[150, 820, "#6E8FB5", 1], [210, 1340, "#6E8FB5", 2], [120, 420, "#6E8FB5", 0], [930, 980, "#B57EA8", 1], [960, 560, "#B57EA8", 0], [900, 1480, "#B57EA8", 2], [260, 120, "#6E8FB5", 1], [980, 140, "#B57EA8", 2]].map(([x, y, c, fo], i) =>
      <PresaF key={i} x={x as number} y={y as number} c={c as string} forma={fo as number} s={0.8} o={0.85} />)}
  </g>
);

/** Escena completa de frente: muro + vía + cintas + cuerda (por detrás del cuerpo: va al nudo, que mira a la pared) + escalador.
 *  cam = centro del encuadre en el mundo; z = zoom. */
export const EscenaFrente: React.FC<{ p: Postura; a: Aspecto; color: string; cam: Pt; z: number; marcas?: Pt[]; extra?: Pt[] }> = ({ p, a, color, cam, z, marcas = [], extra = [] }) => {
  const m = MOSQ(CHAPAS[0]), nudo = { x: p.cad.x + (p.tiembla ?? 0), y: p.cad.y - 6 };
  return (
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(540 960) scale(${z}) translate(${-cam.x} ${-cam.y})`}>
        <MuroFrente />
        {marcas.map((q, i) => <ellipse key={i} cx={q.x + 4} cy={q.y + 14} rx={26} ry={7} fill="#2A2A2A" opacity={0.55} transform={`rotate(-8 ${q.x} ${q.y})`} />)}
        {RUTA.manos.concat(extra).map((q, i) => <PresaF key={"m" + i} x={q.x} y={q.y} c={color} forma={i % 3} />)}
        {RUTA.pies.map((q, i) => <PresaF key={"p" + i} x={q.x} y={q.y + 18} c={color} forma={(i + 1) % 3} s={0.62} />)}
        {CHAPAS.map((c, i) => <CintaF key={i} c={c} color={i ? "#E07A2E" : "#3D7FD0"} />)}
        {/* cuerda: sube desde quien asegura (abajo, fuera de cuadro), pasa por el mosquetón de la cinta chapada y va al nudo */}
        <Soga pts={[{ x: m.x - 140, y: m.y + 1400 }, { x: m.x - 40, y: m.y + 500, sag: 30 }, { x: m.x, y: m.y + 14 }, { ...nudo, sag: 40, sx: 30 }]} />
        <DeEspaldas p={p} a={a} />
      </g>
    </svg>
  );
};
void K;
