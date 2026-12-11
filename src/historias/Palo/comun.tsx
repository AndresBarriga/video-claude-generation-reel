// E90 «La segunda, desde el suelo» (palo para chapar). Escenario propio: pared gris clara por la MAÑANA con pinar (ni la roca
// de E89 ni el atardecer de E86). Irene escala, Dani asegura. Hilo visual: la lista de 3 errores del caso (✗) que se vuelve
// los 3 pasos (✓). Detalles: palo con la cinta en la punta, cinta de lado (cuerda hacia ti ✓ / pegada a la roca ✗).
import React from "react";
import { AbsoluteFill, random } from "remotion";
import { crearVia, PERFILES, Plano, aparato, ExpresGrande, Destello, type Via } from "../../piezas/kit";
import { COL, F, pop, cl, c01, Grande, IRENE_BASE as IRENE, DANI_BASE as DANI, type P } from "../Frenada/comun";
import { Pill } from "../Maniobra/comun";
export { COL, F, pop, cl, c01, Grande, IRENE, DANI, Pill, type P };

export const T = "#050B14", ROJO = "#E5483B", VERDE = "#2FB36B";
export const VIA: Via = crearVia({ perfil: PERFILES.vertical, metros: [3, 4.5, 6, 7.5] });
export const XA = VIA.xF(VIA.pie) - 540; // cadera de quien asegura
export const AP = aparato(VIA, XA);
export const XI = VIA.xF(VIA.pie) - 190; // Irene de pie con el palo
export const FILTRO = "saturate(0.7) brightness(1.06) hue-rotate(-6deg)";

/** Fondo de mañana: cielo claro, sierra azulada y pinar cerca (paralaje). */
export const FondoPinar: React.FC<{ cx: number; cy: number; z: number }> = ({ cx, cy, z }) => {
  const px = (cx - 600) * 0.22, py = (cy - 2000) * 0.12, s = 1 + (z - 1) * 0.22;
  return (
    <g>
      <defs><linearGradient id="e90-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FD0EE" /><stop offset="0.6" stopColor="#D6EEF5" /><stop offset="1" stopColor="#EEF7F2" /></linearGradient></defs>
      <rect x={-800} y={-600} width={2800} height={3400} fill="url(#e90-cielo)" />
      <g transform={`translate(540 960) scale(${s}) translate(${-540 - px} ${-960 - py})`}>
        <path d="M-700 1150 L-400 1000 L-200 1100 L20 980 L200 1090 L380 940 L560 1070 L800 960 L1000 1080 L1250 970 L1700 1100 L1700 2600 L-700 2600 Z" fill="#9DB7D0" />
        <path d="M-700 1300 Q-300 1230 150 1270 Q420 1290 800 1280 T1700 1290 L1700 2600 L-700 2600 Z" fill="#8DB59A" />
        {Array.from({ length: 34 }).map((_, i) => { const x = -600 + random(`px${i}`) * 2200, y = 1360 + random(`py${i}`) * 380, h = 90 + random(`ph${i}`) * 90; return <g key={i}><path d={`M${x} ${y - h} L${x + 34} ${y} H${x - 34} Z`} fill={i % 3 ? "#2F5D45" : "#3B6E52"} /><rect x={x - 5} y={y} width={10} height={20} fill="#5A4030" /></g>; })}
      </g>
    </g>
  );
};
export const Pared: React.FC<{ cx: number; cy: number; z: number; sh?: number; children?: React.ReactNode }> = ({ cx, cy, z, sh, children }) => (
  <AbsoluteFill style={{ filter: FILTRO }}>
    <Plano via={VIA} cx={cx} cy={cy} z={z} sh={sh} decorado="roca" cintas={false} fondo={<FondoPinar cx={cx} cy={cy} z={z} />}>{children}</Plano>
  </AbsoluteFill>
);

/** Palo para chapar (mundo): de la mano a la punta, telescópico, con la cinta abierta en la punta si `cinta`. */
export const PaloMundo: React.FC<{ de: { x: number; y: number }; a: { x: number; y: number }; cinta?: boolean; fantasma?: boolean; color?: string }> = ({ de, a, cinta = true, fantasma, color = "#3D7FD0" }) => {
  const segs = [0, 0.38, 0.7, 1].map((t) => ({ x: de.x + (a.x - de.x) * t, y: de.y + (a.y - de.y) * t }));
  return (
    <g opacity={fantasma ? 0.55 : 1}>
      {segs.slice(0, -1).map((p, i) => <path key={i} d={`M${p.x} ${p.y} L${segs[i + 1].x} ${segs[i + 1].y}`} stroke={T} strokeWidth={14 - i * 2} strokeLinecap="round" strokeDasharray={fantasma ? "18 14" : undefined} />)}
      {segs.slice(0, -1).map((p, i) => <path key={`c${i}`} d={`M${p.x} ${p.y} L${segs[i + 1].x} ${segs[i + 1].y}`} stroke={i % 2 ? "#E8C547" : "#C9D1D8"} strokeWidth={8 - i * 2} strokeLinecap="round" opacity={fantasma ? 0 : 1} />)}
      {cinta && <g><path d={`M${a.x} ${a.y} L${a.x - 4} ${a.y + 34}`} stroke={color} strokeWidth={11} strokeLinecap="round" /><ellipse cx={a.x} cy={a.y - 4} rx={9} ry={14} fill="none" stroke="#C9D1D8" strokeWidth={5} /><ellipse cx={a.x - 6} cy={a.y + 42} rx={9} ry={14} fill="none" stroke="#C9D1D8" strokeWidth={5} /></g>}
    </g>
  );
};

/** Cinta vista DE LADO (pantalla, para lupa): pared a la derecha. mal = cuerda pegada a la roca (al revés). */
export const CintaLado: React.FC<{ mal?: boolean }> = ({ mal }) => (
  <g>
    <rect x={110} y={-260} width={160} height={520} fill="#C9C3B6" stroke={T} strokeWidth={8} />
    <circle cx={110} cy={-170} r={16} fill="#B8C0C8" stroke={T} strokeWidth={6} />
    <path d="M100 -160 Q70 -120 60 -60" stroke="#3D7FD0" strokeWidth={22} strokeLinecap="round" fill="none" />
    <ellipse cx={58} cy={0} rx={22} ry={62} fill="none" stroke={T} strokeWidth={16} /><ellipse cx={58} cy={0} rx={22} ry={62} fill="none" stroke="#C9D1D8" strokeWidth={8} />
    {/* cuerda: viene de abajo (asegurador) y sube a tu nudo */}
    {mal
      ? <path d="M-150 260 Q-40 120 40 30 Q90 -20 96 -120 L100 -250" stroke="#E2561A" strokeWidth={22} fill="none" strokeLinecap="round" />
      : <path d="M96 260 Q90 120 70 30 Q30 -30 -160 -240" stroke="#E2561A" strokeWidth={22} fill="none" strokeLinecap="round" />}
    <text x={mal ? 40 : -150} y={mal ? -270 : -260} fontFamily={F} fontWeight={900} fontSize={34} fill={T}>{mal ? "A TU NUDO" : "A TU NUDO"}</text>
  </g>
);

/** Lista de los 3 (✗ del caso → ✓ de los pasos). estados: 0 oculto · -1 ✗ · 1 ✓. */
export const Lista: React.FC<{ items: [string, number, number][]; top?: number }> = ({ items, top = 560 }) => (
  <div style={{ position: "absolute", top, left: 40, display: "flex", flexDirection: "column", gap: 12 }}>
    {items.map(([t, est, k], i) => est === 0 ? null : (
      <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, transform: `scale(${pop(k)})`, transformOrigin: "left center" }}>
        <div style={{ width: 62, height: 62, borderRadius: 31, background: est > 0 ? VERDE : ROJO, border: `6px solid ${T}`, color: "#fff", fontFamily: F, fontWeight: 900, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>{est > 0 ? "✓" : "✗"}</div>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 42, color: "#fff", background: "rgba(5,11,20,.82)", borderRadius: 22, padding: "4px 18px 8px" }}>{t}</div>
      </div>
    ))}
  </div>
);
export const Chip: React.FC<{ t: string; k: number; top?: number }> = ({ t, k, top = 430 }) => k <= 0 ? null : (
  <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", transform: `scale(${pop(k)})` }}>
    <div style={{ fontFamily: F, fontWeight: 900, fontSize: 46, color: "#fff", background: "rgba(5,11,20,.86)", borderRadius: 34, padding: "10px 28px" }}>{t}</div>
  </div>
);
void cl; void c01; void Grande; void IRENE; void DANI; void COL;

/** PRIMER PLANO del palo (pantalla): la cabeza del palo sube con la cinta (cuerda ya pasada por el mosquetón de abajo),
 *  la cuelga de la chapa («clac») y el palo baja y se va. k = fotogramas; kClip = cuándo engancha. */
export const PaloCerca: React.FC<{ k: number; kClip: number }> = ({ k, kClip }) => {
  const s = 0.95, F = { x: 470, y: 1270 }, sube = Math.min(1, Math.max(0, k / kClip)), e = 1 - Math.pow(1 - sube, 3);
  const baja = Math.max(0, k - kClip - 10), off = { x: 160 * (1 - e), y: 520 * (1 - e) };
  const D = k < kClip ? { x: F.x + off.x, y: F.y + off.y } : F;
  const cab = k < kClip ? { x: D.x + 8 * s, y: D.y - 470 * s } : { x: F.x + 8 * s + baja * 6, y: F.y - 470 * s + baja * 26 };
  const hang = { x: F.x + 18 * s, y: F.y - 590 * s };
  return (
    <AbsoluteFill style={{ background: "#D9D4C8" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M${random(`rx${i}`) * 1080} ${random(`ry${i}`) * 1920} q${60 + random(`rw${i}`) * 120} ${-20 + random(`rh${i}`) * 40} ${160 + random(`rl${i}`) * 200} 0`} stroke="#B9B2A3" strokeWidth={8} fill="none" strokeLinecap="round" />)}
        {k < kClip && <g transform={`translate(${hang.x} ${hang.y}) scale(${s})`}><rect x={-46} y={-40} width={92} height={96} rx={18} fill="#B8C0C8" stroke={T} strokeWidth={10} /><circle cx={0} cy={-8} r={20} fill="#6E7782" stroke={T} strokeWidth={8} /><circle cx={0} cy={30} r={15} fill="#2B3039" /></g>}
        <ExpresGrande x={D.x} y={D.y} s={s} cuerda pared={k >= kClip} abre={0} />
        {/* el palo: tramos telescópicos desde abajo a la derecha hasta la cabeza */}
        {k < kClip + 40 && (() => {
          const base = { x: cab.x + 520, y: 2100 }, pts = [0, 0.33, 0.66, 1].map((t) => ({ x: base.x + (cab.x + 40 - base.x) * t, y: base.y + (cab.y + 60 - base.y) * t }));
          return <g>
            {pts.slice(0, -1).map((p, i) => <g key={i}><path d={`M${p.x} ${p.y} L${pts[i + 1].x} ${pts[i + 1].y}`} stroke={T} strokeWidth={46 - i * 8} strokeLinecap="round" /><path d={`M${p.x} ${p.y} L${pts[i + 1].x} ${pts[i + 1].y}`} stroke={i % 2 ? "#E8C547" : "#C9D1D8"} strokeWidth={30 - i * 8} strokeLinecap="round" /></g>)}
            {/* cabeza: horquilla que sujeta el mosquetón */}
            <g transform={`translate(${cab.x + 40} ${cab.y + 60}) rotate(-15)`}>
              <path d="M-14 0 L-14 -70 Q-14 -96 -40 -96 M14 0 L14 -70 Q14 -96 40 -96" stroke={T} strokeWidth={26} fill="none" strokeLinecap="round" />
              <path d="M-14 0 L-14 -70 Q-14 -96 -40 -96 M14 0 L14 -70 Q14 -96 40 -96" stroke="#3A3F48" strokeWidth={14} fill="none" strokeLinecap="round" />
            </g>
          </g>;
        })()}
        <Destello x={hang.x} y={hang.y} k={k - kClip} r={110} />
      </svg>
    </AbsoluteFill>
  );
};
