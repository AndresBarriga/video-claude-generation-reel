// E109 «Dónde te pones al asegurar». Un solo mensaje: cada paso atrás es cuerda de más, y en las primeras chapas lo que
// sobra es suelo. Usa el KIT de cuerda (src/piezas/kit). Escala real: 170 px = 1 m. Rocódromo vertical, 1.ª chapa a 3 m.
import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { crearVia, PERFILES, REPARTO, POSE, aparato, Plano as PlanoKit, Asegurador, Persona, Presas, Cintas, type Angulos, type Cara } from "../../piezas/kit";
export { C, Etiqueta, clamp, golpe, type P, nudo, mano, conMano, mix, suave } from "../../piezas/kit";
export type { Angulos, Cara };

export const VIA = crearVia({ perfil: PERFILES.vertical, metros: [3, 4.5, 6, 7.5, 9] });
export const PM = 170;
export const MURO = VIA.xF(VIA.suelo); // ≈ 640
export const CERCA = MURO - 85;   // 0,5 m de la pared (cadera)
export const LEJOS = MURO - 510;  // 3 m
export const ELLA = REPARTO.ella, EL = REPARTO.el;
export const AG = POSE.agarreMira;

/** Tramo aparato → 1.ª chapa (px) para quien asegura con la cadera en x. */
export const tramo = (x: number) => { const a = aparato(VIA, x), m = VIA.mos(0); return Math.hypot(m.x - a.x, m.y - a.y); };
/** Metros de caída de más por estar en x en vez de pegado (lo que la cuerda recupera al arrastrarle hacia la pared). */
export const deMas = (x: number) => Math.max(0, (tramo(x) - tramo(CERCA)) / PM);
export const fmt = (m: number) => `+${m.toFixed(1).replace(".", ",")} m`;

export const Plano: React.FC<{ cx: number; cy: number; z: number; sh?: number; children: React.ReactNode }> = ({ cx, cy, z, sh = 0, children }) => (
  <PlanoKit via={VIA} cx={cx} cy={cy} z={z} sh={sh} decorado="sala" mundo={<g><Presas via={VIA} /><Cintas via={VIA} /><Metros /></g>}>{children}</PlanoKit>
);
/** Metros dibujados en la pared (escala real, patrón E63). */
export const Metros: React.FC = () => (
  <g>{[1, 2, 3].map((m) => <g key={m}><path d={`M${MURO - 4} ${VIA.aM(m)} h26`} stroke="#fff" strokeWidth={6} opacity={0.7} /><text x={MURO + 30} y={VIA.aM(m) + 12} fontFamily="Figtree" fontWeight={800} fontSize={34} fill="#fff" opacity={0.7}>{m} m</text></g>)}</g>
);
export const Aseg: React.FC<{ x: number; dy?: number; cara?: Cara; comba?: number; feed?: number; paso?: number; alza?: number; vuelo?: number; cuerda?: boolean }> = (p) => <Asegurador via={VIA} aspecto={EL} {...p} />;
export const Ella: React.FC<{ p: { x: number; y: number }; ang: Angulos; cara?: Cara; rot?: number }> = ({ p, ang, cara = "miedo", rot = 0 }) => <Persona p={p} ang={ang} aspecto={ELLA} cara={cara} rot={rot} sombra={VIA.suelo} />;

/** Medidor «CAE DE MÁS» (pantalla): cifra calculada + aviso de la comba. */
export const CaeDeMas: React.FC<{ m: number; comba?: boolean; k?: number; top?: number }> = ({ m, comba, k = 99, top = 1650 }) => {
  const { fps } = useVideoConfig(), f = useCurrentFrame();
  if (k < 0) return null;
  const s = spring({ frame: k, fps, config: { damping: 12 } }), late = 1 + 0.03 * Math.sin(f / 3);
  return <div style={{ position: "absolute", top, width: 1080, display: "flex", justifyContent: "center", transform: `scale(${s * late})` }}>
    <div style={{ background: "#E5483B", border: "10px solid #050B14", borderRadius: 30, padding: "10px 34px 16px", boxShadow: "8px 10px 0 #050B14", textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, color: "#fff" }}>
      <div style={{ fontSize: 40, letterSpacing: 3 }}>CAE DE MÁS</div>
      <div style={{ fontSize: 110, lineHeight: 1 }}>{fmt(m)}{comba ? <span style={{ fontSize: 56 }}> + la comba</span> : null}</div>
    </div>
  </div>;
};
export const fade = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
