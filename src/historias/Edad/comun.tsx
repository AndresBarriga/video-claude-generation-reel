// E111 «Dos formas de llegar a los 68». Un mensaje: lo que te rompe a los 70 es caerte; lo que te sostiene (agarre,
// equilibrio, levantar tu peso) es lo que entrena escalar. Escenas de pared con el KIT (Plano, roca de día) y salón propio en pantalla.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { crearVia, PERFILES, Plano, Persona, POSE, mix, accEscalar, type Angulos, type Aspecto, type Cara } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";
export { C, Etiqueta, clamp, golpe, type P, Chip, Partida, Foco, mix, POSE, type Angulos } from "../../piezas/kit";

export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const tramo = (f: number, a: number, b: number) => cl01((f - a) / Math.max(1, b - a));
export const sv = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };

/** Reparto: los dos de 68 (mismo pelo gris), Ian, el nieto y «tú» en la prueba. */
const GRIS = "#C9CDD3";
export const VIEJO: Aspecto = { chaqueta: "#8C7B66", chaquetaSombra: "#6A5B49", pantalon: "#55565C", casco: null, pelo: GRIS, peinado: "corto", gafas: true, arnes: false, piel: "#E2B48E", pielSombra: "#BF8F69", manos: "piel" };
export const SHEFTEL: Aspecto = { chaqueta: "#C8402E", chaquetaSombra: "#8E2A1F", pantalon: "#2B3442", casco: null, pelo: GRIS, peinado: "corto", barba: GRIS, piel: "#D9A57C", pielSombra: "#B6835C", manos: "piel", arnes: true };
export const IAN: Aspecto = { chaqueta: "#3F8F5C", chaquetaSombra: "#2C6842", pantalon: "#3A3530", casco: null, gorro: "#2F4B6E", pelo: GRIS, peinado: "corto", barba: GRIS, piel: "#C99068", pielSombra: "#A46F4C", manos: "piel", arnes: true };
export const NIETO: Aspecto = { chaqueta: "#F2C230", chaquetaSombra: "#C79A1C", pantalon: "#3D7BE0", casco: null, pelo: "#6B4A2E", peinado: "rizado", piel: "#E9B990", pielSombra: "#C9926A", manos: "piel", arnes: false };
export const TU: Aspecto = { chaqueta: "#3F7F86", chaquetaSombra: "#2A5A60", pantalon: "#2B2F3A", casco: null, pelo: "#7A3B1E", peinado: "rizado", piel: "#B9825A", pielSombra: "#94613E", manos: "piel", arnes: false };

/* ---------------- pared (mundo del kit) ---------------- */
export const VIA = crearVia({ perfil: PERFILES.desplomeFuerte, metros: [3, 4.5, 6, 7.5, 9] });
export const VIA_V = crearVia({ perfil: PERFILES.vertical, metros: [3, 4.5, 6, 7.5, 9] });
/** Escalador mayor subiendo un desplome; t 0–1 a lo largo de la escena. */
export const Pared: React.FC<{ t: number; quien?: Aspecto; vertical?: boolean; z?: number; dy?: number; extra?: (p: { x: number; y: number }, a: Angulos) => React.ReactNode; cara?: Cara }> = ({ t, quien = SHEFTEL, vertical, z = 1.55, dy = 0, extra, cara = "esfuerzo" }) => {
  const via = vertical ? VIA_V : VIA, y0 = via.suelo - 1250, y1 = via.suelo - 1550;
  const { p, ang } = accEscalar(via, y0, y1, t, 4);
  return (
    <Plano via={via} cx={p.x + 70} cy={p.y + 60 + dy} z={z} decorado="roca">
      <Persona p={p} ang={ang} aspecto={quien} cara={cara} />
      {extra?.(p, ang)}
    </Plano>
  );
};

/* ---------------- salón (pantalla) ---------------- */
export const SUELO = 1430, SOFA = { x: 700, y: 1180 };
export const Salon: React.FC<{ sofa?: boolean; children?: React.ReactNode }> = ({ sofa = true, children }) => (
  <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
    <rect width={1080} height={1920} fill="#E9DCC3" />
    <rect y={0} width={1080} height={120} fill="#E2D3B7" />
    {/* ventana con luz de tarde */}
    <rect x={110} y={420} width={330} height={470} rx={10} fill="#BFD7E8" stroke="#F7F1E4" strokeWidth={22} />
    <path d="M275 420 V890 M110 655 H440" stroke="#F7F1E4" strokeWidth={14} />
    <path d="M110 890 L-80 1430 H420 L440 890 Z" fill="#FFF3D1" opacity={0.25} />
    {/* cuadro y lámpara */}
    <rect x={560} y={500} width={220} height={160} rx={6} fill="#7C8F6A" stroke="#5B4632" strokeWidth={12} />
    <path d="M585 640 L640 570 L680 610 L720 560 L760 640 Z" fill="#B9C9A0" />
    <path d="M960 1180 V640" stroke="#5B4632" strokeWidth={10} /><path d="M900 640 h120 l-24 -110 h-72 Z" fill="#F2C98A" />
    {/* rodapié y suelo de madera */}
    <rect y={SUELO - 30} width={1080} height={30} fill="#F7F1E4" />
    <rect y={SUELO} width={1080} height={490} fill="#B98A5B" />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M0 ${SUELO + 30 + i * 56} H1080`} stroke="#A57A4E" strokeWidth={4} />)}
    {/* alfombra */}
    <ellipse cx={420} cy={SUELO + 120} rx={420} ry={110} fill="#A8473A" />
    <ellipse cx={420} cy={SUELO + 120} rx={360} ry={84} fill="none" stroke="#E3B574" strokeWidth={8} strokeDasharray="22 14" />
    {sofa && <g>
      <rect x={SOFA.x - 20} y={SOFA.y - 200} width={420} height={230} rx={40} fill="#4F6C8C" />
      <rect x={SOFA.x - 40} y={SOFA.y} width={460} height={150} rx={30} fill="#5D7EA2" />
      <rect x={SOFA.x - 60} y={SOFA.y - 80} width={80} height={240} rx={30} fill="#4A6584" />
      <rect x={SOFA.x - 20} y={SOFA.y + 150} width={30} height={SUELO - SOFA.y - 150} fill="#3A2A1C" />
      <rect x={SOFA.x + 370} y={SOFA.y + 150} width={30} height={SUELO - SOFA.y - 150} fill="#3A2A1C" />
    </g>}
    {/* juguetes: bloques */}
    {[[250, 0, "#3D7BE0"], [300, 0, "#E5484D"], [275, -46, "#2FB36B"], [340, 0, "#F2C230"]].map(([x, dy, c], i) => <rect key={i} x={x as number} y={SUELO + 60 + (dy as number)} width={44} height={44} rx={6} fill={c as string} stroke="#3A2A1C" strokeWidth={3} />)}
    {children}
  </svg>
);

/* El de 68 que no escala, en el salón. fase 0 = sentado jugando · 1 = se inclina, mano al suelo · 2 = mano al sofá, de rodillas · 3 = empuja (sin levantarse). */
const SENT: Angulos = { torso: -4, cabeza: 22, brazoA: [70, 112], brazoB: [54, 96], piernaA: [92, 88], piernaB: [86, 84] };
const INCL: Angulos = { torso: 34, cabeza: 10, brazoA: [24, 6], brazoB: [10, -4], piernaA: [88, 70], piernaB: [80, 40] };
const RODI: Angulos = { torso: 22, cabeza: -6, brazoA: [96, 70], brazoB: [10, 0], piernaA: [16, -92], piernaB: [4, -96] };
const EMPU: Angulos = { torso: 38, cabeza: -18, brazoA: [104, 64], brazoB: [12, 2], piernaA: [30, -86], piernaB: [8, -94] };
export const S_V = 2.1;
export const viejo = (fase: number) => {
  const f = Math.max(0, Math.min(3, fase)), n = Math.min(2, Math.floor(f)), u = sv(f - n);
  const P = [SENT, INCL, RODI, EMPU], Y = [SUELO + 70, SUELO + 66, SUELO + 70 - 66 * S_V * 0.95, SUELO + 70 - 66 * S_V * 1.02];
  return { a: mix(P[n], P[n + 1], u), y: Y[n] + (Y[n + 1] - Y[n]) * u };
};
export const Viejo: React.FC<{ fase: number; x?: number; cara?: Cara; tiembla?: number }> = ({ fase, x = 470, cara = "normal", tiembla = 0 }) => {
  const { a, y } = viejo(fase);
  return <g><ellipse cx={x + 40} cy={SUELO + 92} rx={170} ry={22} fill="#000" opacity={0.15} /><Escalador x={x + tiembla} y={y} quien="joe" angulos={a} cara={cara} aspecto={VIEJO} s={S_V} /></g>;
};
/** El nieto: sentado jugando (t=0) → se levanta de un salto y se va corriendo a la izquierda. */
export const Nieto: React.FC<{ t: number }> = ({ t }) => {
  const f = useCurrentFrame(), sube = sv(t * 3), corre = cl01(t * 3 - 1) / 2 + cl01(t * 3 - 1) * 0.5;
  const sent: Angulos = { torso: 0, cabeza: 10, brazoA: [80, 120], brazoB: [60, 100], piernaA: [92, 90], piernaB: [80, 80] };
  const pie: Angulos = { torso: 6, cabeza: 0, brazoA: [30 * Math.sin(f / 2), 40], brazoB: [-30 * Math.sin(f / 2), -10], piernaA: [24 * Math.sin(f / 2), 0], piernaB: [-24 * Math.sin(f / 2), -20] };
  const a = mix(sent, pie, sube), x = 200 - corre * 700, y = SUELO + 92 - 12 - sube * 90;
  return <Escalador x={x} y={y} quien="joe" angulos={a} aspecto={NIETO} s={1.25} mira={-1} cara={t > 0.3 ? "risa" : "normal"} />;
};
export const fade = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** Rótulo de edad/grado (arriba a la derecha) que late al cambiar. */
export const Placa: React.FC<{ a: string; b?: string; dk: number; color?: string }> = ({ a, b, dk, color = "#C8402E" }) => (
  <div style={{ position: "absolute", right: 60, top: 520, transform: `scale(${1 + 0.18 * Math.max(0, 1 - dk / 6)})`, transformOrigin: "right center", background: "#fff", borderRadius: 30, padding: "10px 32px 16px", boxShadow: "0 8px 24px rgba(20,33,58,.25)", textAlign: "right" }}>
    <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 96, lineHeight: 1, color: "#0B1624" }}>{a}</div>
    {b && <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64, lineHeight: 1.05, color }}>{b}</div>}
  </div>
);
