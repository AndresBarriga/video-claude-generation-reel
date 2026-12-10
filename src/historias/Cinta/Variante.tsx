// Piezas de la versión R (E64R, reel de prueba). Misma geometría que el original (ojo de la chapa, forma en D del mosquetón, puertas),
// otro diseño: chapa en corazón con tuerca hexagonal, mosquetones con acabado distinto (el de la cuerda anodizado), pared caliza gris
// con luz desde arriba a la derecha, sombras suaves sobre la roca y decorado de tarde para los planos generales.
import React from "react";
import { random } from "remotion";
import { PC, PERFILES, Expres, type Perfil } from "../../piezas/kit";

/** Chapa en corazón (tipo Coeur). El ojo queda en (2, 20), igual que la chapa original. */
export const ChapaR: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={14} cy={30} rx={60} ry={70} fill="#000" opacity={0.2} />
    <path d="M-44 -58 A47 47 0 0 1 48 -58 L38 22 A36 38 0 0 1 -34 22 Z" fill="#949EA9" stroke={PC.tinta} strokeWidth={10} strokeLinejoin="round" />
    <path d="M-30 -70 A34 34 0 0 1 18 -92" stroke="#E8EDF2" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d="M30 -40 L24 14" stroke="#5F6873" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
    <path d="M2 -76 L23 -64 L23 -40 L2 -28 L-19 -40 L-19 -64 Z" fill="#646E79" stroke={PC.tinta} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={2} cy={-52} r={10} fill="#B5BEC7" stroke={PC.tinta} strokeWidth={4} />
    <ellipse cx={2} cy={20} rx={20} ry={23} fill="#262A31" stroke={PC.tinta} strokeWidth={6} />
    <path d="M-12 10 Q-8 2 0 0" stroke="#7D8792" strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

/** Mosquetón en D con la misma geometría que `formaMosq` del kit; cambia el acabado. `cuerpo`/`brillo` = color del metal. */
export const mosqR = (abre: number, gatillo: "izq" | "der", cuerpo = "#D3D9E0", brillo = "#FFFFFF") => {
  const s = gatillo === "izq" ? -1 : 1, T = PC.tinta;
  const lomo = `M${-s * 6} -92 Q${-s * 62} -96 ${-s * 58} -30 L${-s * 50} 62 Q${-s * 44} 98 ${-s * 4} 94 Q${s * 44} 90 ${s * 46} 56`, nariz = `M${-s * 6} -92 Q${s * 34} -92 ${s * 48} -62`;
  return (
    <g>
      <path d={lomo} stroke={T} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={lomo} stroke={cuerpo} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={`M${-s * 50} -52 L${-s * 45} 44`} stroke={brillo} strokeWidth={6} strokeLinecap="round" opacity={0.85} />
      <path d={`M${-s * 30} 86 Q${-s * 8} 92 ${s * 18} 86`} stroke={brillo} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
      <path d={nariz} stroke={T} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={nariz} stroke={cuerpo} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d={`M${-s * 2} -94 Q${s * 24} -95 ${s * 36} -82`} stroke={brillo} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
      <g transform={`translate(${s * 46} 56) rotate(${-s * abre * 34})`}>
        <path d="M0 0 L2 -116" stroke={T} strokeWidth={24} strokeLinecap="round" /><path d="M0 0 L2 -116" stroke="#56606C" strokeWidth={13} strokeLinecap="round" />
        <path d="M-2 -14 L0 -100" stroke="#9AA6B3" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
        <circle cx={0} cy={0} r={7} fill={T} />
      </g>
    </g>
  );
};
export const MOSQ_CUERDA = "#9C86D1", MOSQ_CUERDA_BRILLO = "#E6DDFB";

/** Filtro de sombra suave (una copia oscura y desenfocada del objeto, desplazada hacia abajo a la izquierda). */
export const SombraDefs: React.FC = () => (
  <defs><filter id="r-sombra" x="-50%" y="-50%" width="200%" height="200%"><feColorMatrix type="matrix" values="0 0 0 0 0.05 0 0 0 0 0.04 0 0 0 0 0.03 0 0 0 1 0" /><feGaussianBlur stdDeviation="7" /></filter></defs>
);

/** Caliza gris de cerca: estratos anchos, chorreras verticales, agujeros alargados y luz desde arriba a la derecha. */
export const ParedR: React.FC<{ seed?: string }> = ({ seed = "m" }) => {
  const sd = "r" + seed;
  return (
    <g>
      <defs>
        <linearGradient id="r-roca" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E7E4DD" /><stop offset="0.5" stopColor="#C6C0B5" /><stop offset="1" stopColor="#8F887D" /></linearGradient>
        <radialGradient id="r-luz" cx="0.72" cy="0.18" r="0.55"><stop offset="0" stopColor="#FFF6E2" stopOpacity="0.55" /><stop offset="1" stopColor="#FFF6E2" stopOpacity="0" /></radialGradient>
      </defs>
      <rect x={-2400} y={-2400} width={6000} height={7000} fill="url(#r-roca)" />
      {Array.from({ length: 6 }).map((_, i) => { const y = -700 + i * 560 + random(sd + "y" + i) * 240; return <path key={i} d={`M-2400 ${y} q1100 ${40 + random(sd + "q" + i) * 70} 2300 -50 t2400 40`} stroke="#7C766B" strokeWidth={10 + random(sd + "s" + i) * 10} fill="none" opacity={0.32} />; })}
      {Array.from({ length: 9 }).map((_, i) => { const x = -600 + random(sd + "vx" + i) * 2400, y = -900 + random(sd + "vy" + i) * 1800, l = 900 + random(sd + "vl" + i) * 900; return <path key={i} d={`M${x} ${y} q${-30 + random(sd + "vq" + i) * 60} ${l / 2} ${10} ${l}`} stroke={i % 3 ? "#5E6670" : "#B07A52"} strokeWidth={14 + random(sd + "vw" + i) * 26} fill="none" opacity={0.1} strokeLinecap="round" />; })}
      {Array.from({ length: 26 }).map((_, i) => { const x = -700 + random(sd + "ax" + i) * 2500, y = -500 + random(sd + "ay" + i) * 2900, r = 18 + random(sd + "ar" + i) * 34; return <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.42} fill="#5A544B" opacity={0.65} /><path d={`M${x - r} ${y - 2} Q${x} ${y - r * 0.7} ${x + r} ${y - 2}`} stroke="#4A453D" strokeWidth={6} fill="none" opacity={0.45} /><path d={`M${x - r * 0.8} ${y + 6} Q${x} ${y + r * 0.6} ${x + r * 0.8} ${y + 6}`} stroke="#FAF6EC" strokeWidth={4} fill="none" opacity={0.55} /></g>; })}
      {Array.from({ length: 140 }).map((_, i) => <circle key={i} cx={-700 + random(sd + "gx" + i) * 2500} cy={-500 + random(sd + "gy" + i) * 2900} r={1.5 + random(sd + "gr" + i) * 3.5} fill={i % 3 ? "#6E685E" : "#FBF8F1"} opacity={0.45} />)}
      <rect x={-2400} y={-2400} width={6000} height={7000} fill="url(#r-luz)" />
    </g>
  );
};

/** Fondo de tarde: cielo cálido, sol bajo a la derecha, sierra violácea y pinar oscuro (mismo paralaje que el de día). */
export const FondoTarde: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const px = (cx - 600) * 0.25, py = (cy - 1300) * 0.18, s = 1 + (z - 1) * 0.25;
  return (
    <g>
      <defs><linearGradient id="r-tarde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6F86BE" /><stop offset="0.6" stopColor="#E9B791" /><stop offset="1" stopColor="#F7DDB0" /></linearGradient></defs>
      <rect x={-200} y={-200} width={1480} height={2400} fill="url(#r-tarde)" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        <circle cx={450} cy={1060} r={160} fill="#FFE2A8" opacity={0.35} /><circle cx={450} cy={1060} r={100} fill="#FFD48C" opacity={0.95} />
        {[[120, 620, 1.1], [520, 700, 0.9]].map(([x, y, k], i) => <g key={i} opacity={0.8}><ellipse cx={x} cy={y} rx={140 * k} ry={22 * k} fill="#FBE1D2" /><ellipse cx={x + 50 * k} cy={y - 16 * k} rx={80 * k} ry={20 * k} fill="#FBE1D2" /></g>)}
        <path d="M-200 1150 L90 1060 L230 1140 L380 1000 L520 1110 L640 1050 L760 1160 L760 2200 L-200 2200 Z" fill="#9A8EB0" />
        <path d="M-200 1310 Q160 1260 360 1320 T760 1300 L760 2200 L-200 2200 Z" fill="#7C8C68" />
        {Array.from({ length: 30 }).map((_, i) => { const x = -180 + random(`tx${i}`) * 900, y = 1370 + random(`ty${i}`) * 420, h = 70 + random(`th${i}`) * 50; return <path key={i} d={`M${x} ${y - h} L${x + 24} ${y} H${x - 24} Z`} fill={i % 3 ? "#44523A" : "#56664A"} />; })}
      </g>
    </g>
  );
};

/** Pared de roca gris para los planos generales (misma geometría que `Roca` del kit: perfil, suelo, cintas, magnesio). */
export const RocaR: React.FC<{ xF?: Perfil; suelo?: number; cintas?: number[]; magnesio?: number[]; cinta: string }> = ({ xF = PERFILES.vertical, suelo = 2650, cintas = [], magnesio = [], cinta }) => {
  const ys = Array.from({ length: 60 }, (_, i) => -300 + i * 52), cara = ys.map((y) => `${xF(y)} ${y}`).join(" L");
  return (
    <g>
      <defs><linearGradient id="r-rocaG" x1="0" y1="0" x2="1" y2="0.15"><stop offset="0" stopColor="#F1E2CC" /><stop offset="0.18" stopColor="#D2CBBF" /><stop offset="0.7" stopColor="#ABA398" /><stop offset="1" stopColor="#867F75" /></linearGradient></defs>
      <path d={`M${cara} L1600 ${suelo + 400} L1600 -300 Z`} fill="url(#r-rocaG)" />
      {Array.from({ length: 8 }).map((_, i) => { const y = 160 + i * 330 + random(`gy${i}`) * 110; return <path key={i} d={`M${xF(y) + 8} ${y} q300 ${20 + random(`gq${i}`) * 30} 620 ${-20 - random(`gw${i}`) * 30} t480 10`} stroke="#7C766B" strokeWidth={5 + random(`gs${i}`) * 6} fill="none" opacity={0.45} />; })}
      {Array.from({ length: 10 }).map((_, i) => { const y0 = random(`gvy${i}`) * 2200, x0 = xF(y0) + 120 + random(`gvx${i}`) * 520, l = 500 + random(`gvl${i}`) * 600; return <path key={i} d={`M${x0} ${y0} q${-14 + random(`gvq${i}`) * 28} ${l / 2} ${6} ${l}`} stroke={i % 3 ? "#5E6670" : "#B07A52"} strokeWidth={16 + random(`gvw${i}`) * 22} fill="none" opacity={0.2} strokeLinecap="round" />; })}
      {Array.from({ length: 34 }).map((_, i) => { const y = random(`gay${i}`) * 2700, x = xF(y) + 70 + random(`gax${i}`) * 740, r = 8 + random(`gar${i}`) * 14; return <g key={i}><ellipse cx={x} cy={y} rx={r} ry={r * 0.45} fill="#5A544B" opacity={0.7} /><path d={`M${x - r * 0.8} ${y + 4} Q${x} ${y + r * 0.6} ${x + r * 0.8} ${y + 4}`} stroke="#FAF6EC" strokeWidth={3} fill="none" opacity={0.55} /></g>; })}
      <path d={`M${cara}`} stroke="#FFE6C4" strokeWidth={12} fill="none" opacity={0.75} />
      <path d={`M${cara}`} stroke={PC.tinta} strokeWidth={4} fill="none" opacity={0.55} />
      {magnesio.map((y, i) => <g key={i}><ellipse cx={xF(y) + 12} cy={y} rx={22} ry={9} fill="#7C766B" /><ellipse cx={xF(y) + 12} cy={y - 4} rx={18} ry={6} fill="#fff" opacity={0.75} /></g>)}
      <path d={`M-400 ${suelo + 14} Q300 ${suelo - 12} 900 ${suelo} L1600 ${suelo} L1600 3200 L-400 3200 Z`} fill="#7A6650" />
      <path d={`M-400 ${suelo + 14} Q300 ${suelo - 12} 900 ${suelo}`} stroke="#7D8F5A" strokeWidth={16} fill="none" />
      {Array.from({ length: 22 }).map((_, i) => { const x = -350 + i * 62 + random(`ggx${i}`) * 30; return <path key={i} d={`M${x} ${suelo + 6} l-6 -34 M${x + 10} ${suelo + 6} l8 -30 M${x + 18} ${suelo + 6} l10 -22`} stroke="#6A7C4A" strokeWidth={6} strokeLinecap="round" />; })}
      {[[-120, 46, 70], [300, 36, 52], [980, 24, 100]].map(([x, dy, r], i) => <ellipse key={i} cx={x} cy={suelo + dy} rx={r} ry={r * 0.42} fill="#9E968A" stroke="#5A544B" strokeWidth={5} />)}
      {cintas.map((y, i) => <Expres key={i} x={xF(y)} y={y} color={cinta} />)}
    </g>
  );
};
