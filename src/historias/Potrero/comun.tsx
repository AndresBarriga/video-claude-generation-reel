// E96 · Gobright en El Potrero Chico: pared gris de caliza de cientos de metros, desierto al fondo, luz de tarde.
// Dos personas en rápel simultáneo (perfil, mirando a la pared): cada una en un ramal de la misma cuerda, pasada por el anclaje.
import React from "react";
import { random } from "remotion";
import { crearVia, Persona, Soga, nudo, accDescolgar, cam, PC, type Pt, type Aspecto } from "../../piezas/kit";
import { F, pop, c01, T, ROJO, VERDE } from "../Reuniones/comun";
export { F, pop, c01, T, ROJO, VERDE };
export { Svg, golpe, type P } from "../../piezas/kit";

/** Pared vertical: canto en x ≈ 640. Anclaje arriba; repisa grande abajo; arbusto en un repecho entre medias. */
/** Perfil irregular de caliza: panzas y entrantes (nada de canto recto). */
const PERFIL = (y: number) => 640 + 34 * Math.sin(y / 330) + 16 * Math.sin(y / 113 + 1) + 7 * Math.sin(y / 37);
export const VP = crearVia({ perfil: PERFIL, suelo: 16000, chapas: [] });
export const ANC: Pt = { x: VP.xF(300) - 10, y: 300 };
export const REPISA = 2350, ARBUSTO = 1850;
export const MITAD_Y = 0; // reservado

/** Brad: rubio, sin casco, chaqueta azul. El compañero: casco claro, chaqueta oliva. */
export const BRAD: Aspecto = { chaqueta: "#3D6E8F", chaquetaSombra: "#2A4E66", pantalon: "#2F3238", casco: null, pelo: "#E2C27C", peinado: "corto", piel: "#E6B48F", pielSombra: "#C4906B", manos: "piel" };
export const COMP: Aspecto = { chaqueta: "#6F7F3A", chaquetaSombra: "#4F5C28", pantalon: "#3A3530", casco: "#E9E4D8", pelo: "#3E2A1C", peinado: "corto", piel: "#D6A07A", pielSombra: "#B07D59", manos: "piel" };

/** Cielo de tarde del desierto + aletas de caliza lejanas + valle (parallax con la cámara). */
export const FondoPotrero: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const px = (cx - 600) * 0.12, py = (cy - 1300) * 0.08, s = 1 + (z - 1) * 0.15;
  return (
    <g>
      <defs><linearGradient id="pt-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6FA3C8" /><stop offset="0.55" stopColor="#E9C9A0" /><stop offset="1" stopColor="#E7A86E" /></linearGradient></defs>
      <rect x={-300} y={-300} width={1700} height={2600} fill="url(#pt-cielo)" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        <circle cx={240} cy={560} r={80} fill="#FFF1C9" opacity={0.85} />
        {[[-120, 820, 380], [60, 700, 520], [260, 860, 300], [430, 760, 420]].map(([x, y, h], i) => (
          <path key={i} d={`M${x} ${y + 1300} L${x + 20} ${y - h + 330} L${x + 45} ${y - h + 250} L${x + 62} ${y - h + 300} L${x + 85} ${y - h + 200} L${x + 120} ${y - h + 320} L${x + 150} ${y + 1300} Z`} fill={i % 2 ? "#B9AFAE" : "#C7BDB6"} opacity={0.45} />
        ))}
        <path d="M-300 2050 Q200 1990 760 2030 L760 2800 L-300 2800 Z" fill="#D2B48C" opacity={0.8} />
        {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={-250 + random(`vx${i}`) * 950} cy={2080 + random(`vy${i}`) * 400} r={6 + random(`vr${i}`) * 8} fill="#7E8A55" opacity={0.6} />)}
      </g>
    </g>
  );
};

/** Arbusto pegado a la pared (x = canto). `sacude` 0–1 mueve las hojas. */
export const Arbusto: React.FC<{ y: number; s?: number; sacude?: number }> = ({ y, s = 1, sacude = 0 }) => {
  const x = VP.xF(y);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 L-110 0 L-90 24 L0 24 Z" fill="#9C978F" stroke={T} strokeWidth={5} />
      {[[-80, -40, 46], [-40, -70, 54], [-10, -36, 40], [-110, -20, 34], [-60, -10, 40]].map(([bx, by, r], i) => (
        <circle key={i} cx={bx + Math.sin(i + sacude * 9) * 6 * sacude} cy={by} r={r} fill={i % 2 ? "#5E7A3E" : "#6F8C48"} stroke={T} strokeWidth={4} />
      ))}
    </g>
  );
};
/** Pita (agave) para las repisas. */
const Pita: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>{[-60, -35, -10, 15, 40, 62].map((a, i) => <path key={i} d={`M0 0 Q${a * 0.5} -60 ${a} ${-110 + Math.abs(a) * 0.6}`} stroke={i % 2 ? "#6D8A5A" : "#7E9C69"} strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>
);

/** Pared gris de caliza (mundo): vetas verticales, chorreras, repisa grande con pitas, arbusto en el repecho. */
export const ParedPotrero: React.FC<{ arbusto?: number; hasta?: number }> = ({ arbusto = 0, hasta = 16000 }) => {
  const ys = Array.from({ length: Math.ceil((hasta + 600) / 60) }, (_, i) => -600 + i * 60), cara = ys.map((y) => `${VP.xF(y)} ${y}`).join(" L");
  return (
    <g>
      <defs><linearGradient id="pt-roca" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#DAD6CC" /><stop offset="0.25" stopColor="#BDB8AE" /><stop offset="1" stopColor="#8F8A82" /></linearGradient></defs>
      <path d={`M${cara} L1800 ${hasta} L1800 -600 Z`} fill="url(#pt-roca)" />
      {Array.from({ length: 14 }).map((_, i) => { const x0 = 700 + random(`px${i}`) * 900, y0 = -600 + random(`py${i}`) * hasta, l = 500 + random(`pl${i}`) * 1400; return <path key={i} d={`M${x0} ${y0} q${-30 + random(`pq${i}`) * 60} ${l / 2} ${-12} ${l}`} stroke={i % 3 ? "#6E6A66" : "#A58C6A"} strokeWidth={18 + random(`pw${i}`) * 30} opacity={0.22} fill="none" strokeLinecap="round" />; })}
      {Array.from({ length: 50 }).map((_, i) => { const y = -500 + random(`hy${i}`) * hasta, x = VP.xF(y) + 50 + random(`hx${i}`) * 900, r = 6 + random(`hr${i}`) * 10; return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#5D5852" opacity={0.6} />; })}
      {Array.from({ length: Math.ceil(hasta / 520) }).map((_, i) => { const y = -400 + i * 520 + random(`ty${i}`) * 200, x = VP.xF(y), l = 260 + random(`tl${i}`) * 360; return <g key={i}><path d={`M${x} ${y} L${x + 18} ${y - 26} L${x + l} ${y - 40}`} stroke="#5D5852" strokeWidth={9} fill="none" opacity={0.55} strokeLinecap="round" /><path d={`M${x} ${y} l-26 6 l2 16 l${26} -4 Z`} fill="#A9A399" stroke={T} strokeWidth={4} /></g>; })}
      <path d={`M${cara}`} stroke="#F3EFE6" strokeWidth={9} fill="none" opacity={0.7} />
      <path d={`M${cara}`} stroke={PC.tinta} strokeWidth={4} fill="none" opacity={0.5} />
      {/* repisa grande: sobresale a la izquierda */}
      <path d={`M${VP.xF(REPISA)} ${REPISA - 6} L${VP.xF(REPISA) - 340} ${REPISA + 4} Q${VP.xF(REPISA) - 380} ${REPISA + 40} ${VP.xF(REPISA) - 320} ${REPISA + 70} L${VP.xF(REPISA)} ${REPISA + 90} Z`} fill="#A9A399" stroke={T} strokeWidth={6} />
      <Pita x={VP.xF(REPISA) - 290} y={REPISA + 6} s={0.7} /><Pita x={VP.xF(REPISA) - 90} y={REPISA} s={0.6} />
      <Arbusto y={ARBUSTO} s={1.1} sacude={arbusto} />
    </g>
  );
};

/** Plano con cámara y el decorado de Potrero. */
export const PlanoP: React.FC<{ cx: number; cy: number; z: number; sh?: number; arbusto?: number; children?: React.ReactNode }> = ({ cx, cy, z, sh = 0, arbusto, children }) => (
  <div style={{ position: "absolute", inset: 0, transform: `translate(${sh}px, ${Math.abs(sh) * 0.7}px)` }}>
    <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <FondoPotrero cx={cx} cy={cy} z={z} />
      <g transform={cam(cx, cy, z)}><ParedPotrero arbusto={arbusto} />{children}</g>
    </svg>
  </div>
);

/** Anclaje: dos chapas con anillas en la pared. */
export const Anclaje: React.FC = () => (
  <g>{[-40, 40].map((dy, i) => <g key={i}><rect x={ANC.x - 2} y={ANC.y + dy - 22} width={18} height={44} rx={6} fill="#AEB8C4" stroke={T} strokeWidth={5} /><circle cx={ANC.x - 6} cy={ANC.y + dy + 28} r={16} fill="none" stroke="#AEB8C4" strokeWidth={8} /></g>)}</g>
);

/** Quien rapela: cadera a la altura y (pegado a la pared), aparato en el arnés. Devuelve también el punto del aparato. */
export const rapel = (y: number, t = 0) => { const a = accDescolgar(VP, y, y, t); return { ...a, ap: nudo(a.p) }; };
/** Aparato pequeño en el arnés. */
export const Aparato: React.FC<{ p: Pt }> = ({ p }) => <rect x={p.x - 12} y={p.y - 8} width={24} height={34} rx={8} fill="#7E8B99" stroke={T} strokeWidth={4} />;

/** Una persona rapelando con su ramal: anclaje → aparato → cola hasta `fin` (punto final de la cuerda). */
export const Rapelador: React.FC<{ y: number; t?: number; aspecto: Aspecto; fin: Pt; cara?: any; sinCola?: boolean; o?: number }> = ({ y, t = 0, aspecto, fin, cara = "normal", sinCola, o = 1 }) => {
  const r = rapel(y, t);
  return (
    <g opacity={o}>
      <Soga pts={[ANC, { ...r.ap, sag: 4 }]} />
      {!sinCola && <Soga pts={[r.ap, { x: r.ap.x - 6, y: fin.y - 50, sag: 6 }, fin]} />}
      <Persona p={r.p} ang={r.ang} aspecto={aspecto} cara={cara} />
      <Aparato p={r.ap} />
    </g>
  );
};

/** Punta de cuerda: suelta (deshilachada) o con nudo. */
export const Punta: React.FC<{ x: number; y: number; nudoFin?: boolean; s?: number }> = ({ x, y, nudoFin, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {nudoFin ? <><circle r={20} fill={T} /><circle r={15} fill="#FF6A1F" /></> : [-6, 0, 6].map((dx) => <path key={dx} d={`M${dx} 0 q${dx} 12 ${dx * 1.8} 20`} stroke="#FF8A4A" strokeWidth={4} strokeLinecap="round" fill="none" />)}
  </g>
);

/** Rótulo grande con contorno (pantalla). */
export const Rotulo: React.FC<{ t: string; top: number; k: number; tam?: number; col?: string }> = ({ t, top, k, tam = 96, col = "#fff" }) => {
  const e = pop(k);
  return e <= 0 ? null : <div style={{ position: "absolute", top, left: 0, right: 0, textAlign: "center", fontFamily: F, fontWeight: 800, fontSize: tam, color: col, WebkitTextStroke: "10px #050B14", paintOrder: "stroke fill", transform: `scale(${e})`, lineHeight: 1.05 }}>{t}</div>;
};
export const BAJO_COMP = 1100, BAJO_BRAD = 1300;
void c01;
