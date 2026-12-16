// E111 «Dos formas de llegar a los 68». Un mensaje: lo que te rompe a los 70 es caerte; lo que te sostiene (agarre,
// equilibrio, levantar tu peso) es lo que entrena escalar. Escenas de pared con el KIT (Plano, roca de día) y salón propio en pantalla.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { crearVia, PERFILES, Plano, Roca, mix, accEscalar, Soga, porChapas, type Angulos, type Aspecto } from "../../piezas/kit";
import type { Cara } from "../../piezas/Escalador";
import { Escalador } from "../../piezas/Escalador";
export { C, Etiqueta, clamp, golpe, type P, Chip, Partida, Foco, mix, POSE, type Angulos } from "../../piezas/kit";

export const cl01 = (v: number) => Math.max(0, Math.min(1, v));
export const tramo = (f: number, a: number, b: number) => cl01((f - a) / Math.max(1, b - a));
export const sv = (t: number) => { const x = cl01(t); return x * x * (3 - 2 * x); };

/** Reparto: los dos de 68 (mismo pelo gris), Ian, el nieto y «tú» en la prueba. */
const GRIS = "#C9CDD3";
export const VIEJO: Aspecto = { chaqueta: "#8C7B66", chaquetaSombra: "#6A5B49", pantalon: "#55565C", casco: null, pelo: GRIS, peinado: "corto", gafas: true, arnes: false, piel: "#E2B48E", pielSombra: "#BF8F69", manos: "piel" };
export const SHEFTEL: Aspecto = { chaqueta: "#2F6FB0", chaquetaSombra: "#1F4E80", pantalon: "#2B3442", casco: null, pelo: GRIS, peinado: "corto", barba: GRIS, piel: "#D9A57C", pielSombra: "#B6835C", manos: "piel", arnes: true };
export const IAN: Aspecto = { chaqueta: "#3F8F5C", chaquetaSombra: "#2C6842", pantalon: "#3A3530", casco: null, gorro: "#2F4B6E", pelo: GRIS, peinado: "corto", barba: GRIS, piel: "#C99068", pielSombra: "#A46F4C", manos: "piel", arnes: true };
export const NIETO: Aspecto = { chaqueta: "#F2C230", chaquetaSombra: "#C79A1C", pantalon: "#3D7BE0", casco: null, pelo: "#6B4A2E", peinado: "rizado", piel: "#E9B990", pielSombra: "#C9926A", manos: "piel", arnes: false };
export const TU: Aspecto = { chaqueta: "#3F7F86", chaquetaSombra: "#2A5A60", pantalon: "#2B2F3A", casco: null, pelo: "#7A3B1E", peinado: "rizado", piel: "#B9825A", pielSombra: "#94613E", manos: "piel", arnes: false };

/** Cabeza de mayor (mismo sistema que la genérica: radio 30, mira a +x): calvo arriba, pelo blanco a los lados, arrugas. */
export const cabezaVieja = (o: { piel: string; sombra: string; gafas?: boolean; barba?: boolean; cejas?: string; pelo?: string; arrugas?: boolean }): React.FC<{ cara: Cara }> => ({ cara }) => {
  const T = "#141B26", st = { stroke: T, strokeLinecap: "round" as const, fill: "none" };
  const esf = cara === "esfuerzo" || cara === "dolor", risa = cara === "risa";
  return (
    <g transform="translate(0 -14)">
      <path d="M-14 26 L14 26 L17 52 L-17 52 Z" fill={o.sombra} />
      <circle cx={2} cy={-6} r={34} fill={o.piel} />
      <path d="M-12 -14 C-28 -18 -29 10 -13 12 Z" fill={o.piel} stroke={o.sombra} strokeWidth={3} />
      {/* pelo blanco solo a los lados y detrás: calvo arriba */}
      <path d="M-32 -12 C-36 6 -30 22 -18 26 L-14 14 C-20 6 -22 -4 -20 -14 Z" fill="#F1F2F4" />
      <path d="M-30 -16 C-24 -26 -18 -24 -16 -18" stroke="#F1F2F4" strokeWidth={8} fill="none" strokeLinecap="round" />
      {o.pelo ? <path d="M-34 -4 C-38 -30 -18 -46 6 -44 C24 -42 36 -32 36 -22 C26 -28 12 -30 0 -26 C-10 -22 -18 -14 -20 -4 Z" fill={o.pelo} />
        : <ellipse cx={4} cy={-34} rx={12} ry={5} fill="#fff" opacity={0.35} />}
      {o.arrugas !== false && <g><path d="M2 -26 Q14 -29 26 -26 M4 -20 Q14 -22 24 -20" {...st} strokeWidth={2.2} opacity={0.45} />
      <path d="M30 -10 l6 -3 M30 -6 l7 0 M30 -2 l6 3" {...st} strokeWidth={2} opacity={0.45} /></g>}
      {/* cejas blancas y pobladas */}
      <path d={esf ? "M8 -16 L20 -12 M22 -12 L32 -15" : "M8 -14 L20 -15 M22 -15 L32 -13"} stroke={o.cejas ?? "#E6E8EB"} strokeWidth={6} strokeLinecap="round" />
      {/* ojos */}
      {esf ? <path d="M10 -6 l8 2 M24 -4 l7 -2" {...st} strokeWidth={3.5} /> : <g><circle cx={15} cy={-6} r={3.6} fill={T} /><circle cx={28} cy={-6} r={3.4} fill={T} /></g>}
      {o.gafas && <g {...st} strokeWidth={3}><circle cx={15} cy={-6} r={9} /><circle cx={29} cy={-6} r={8} /><path d="M24 -6 h-1 M6 -7 L-10 -10" /></g>}
      {/* nariz grande */}
      <path d="M32 -2 Q42 10 32 14" fill={o.sombra} stroke={T} strokeWidth={2.5} />
      {/* surco nasogeniano */}
      <path d="M22 8 Q18 18 22 26" {...st} strokeWidth={2} opacity={0.4} />
      {o.barba && <path d="M-10 14 C-4 34 10 42 26 40 C34 38 38 30 36 20 C30 26 18 28 8 24 C0 22 -6 18 -10 14 Z" fill="#F1F2F4" />}
      {/* boca */}
      {esf ? <path d="M18 24 Q26 20 32 24" {...st} strokeWidth={3.5} /> : risa ? <path d="M16 20 Q25 30 33 20 Z" fill={T} /> : <path d="M18 22 Q26 26 32 21" {...st} strokeWidth={3.5} />}
    </g>
  );
};
export const CAB_VIEJO = cabezaVieja({ piel: "#E2B48E", sombra: "#BF8F69", gafas: true });
export const CAB_SHEFTEL = cabezaVieja({ piel: "#D9A57C", sombra: "#B6835C", barba: true });
export const CAB_IAN = cabezaVieja({ piel: "#C99068", sombra: "#A46F4C" });
/** Ian a los 50 y pocos: pelo oscuro con canas, sin arrugas. */
export const CAB_IAN50 = cabezaVieja({ piel: "#C99068", sombra: "#A46F4C", pelo: "#4A4038", cejas: "#3A3028", arrugas: false });
/** Cuerpos: el que no escala con barriga y zapatillas de casa; los que escalan, fibrosos con pies de gato. */
export const CUERPO_VIEJO = { torso: 70, grosor: 1.08, brazos: 0.96 };
export const CUERPO_FINO = { torso: 40, grosor: 0.85, brazos: 1.08, manos: 14 };

/* ---------------- pared (mundo del kit) ---------------- */
export const VIA = crearVia({ perfil: ((y: number) => 330 + (y - 150) * 0.72 + 8 * Math.sin(y / 97) + 5 * Math.sin(y / 31)) as typeof PERFILES.vertical, metros: [2.6, 4, 5.4, 6.8, 8.2] });
export const VIA_V = crearVia({ perfil: PERFILES.vertical, metros: [3, 4.5, 6, 7.5, 9] });
/** Escalador mayor subiendo un desplome; t 0–1 a lo largo de la escena. */
/** Fondo fijo (no sigue a la cámara): cielo de tarde, sol, sierra y pinar. Evita huecos al mover la cámara por el desplome. */
export const FondoFijo: React.FC = () => (
  <g>
    <defs><linearGradient id="e111-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FC3E8" /><stop offset="0.7" stopColor="#F4D7A8" /><stop offset="1" stopColor="#F2B77E" /></linearGradient></defs>
    <rect x={-200} y={-200} width={1480} height={2400} fill="url(#e111-cielo)" />
    <circle cx={230} cy={760} r={110} fill="#FFE7B0" opacity={0.9} />
    <path d="M-200 1250 L120 1020 L330 1170 L560 960 L820 1180 L1280 1000 V2200 H-200 Z" fill="#9AA9B8" opacity={0.7} />
    <path d="M-200 1450 Q300 1330 700 1420 T1280 1380 V2200 H-200 Z" fill="#6E9A5C" />
    {Array.from({ length: 16 }, (_, i) => { const x = -120 + i * 90, y = 1440 + (i % 3) * 40; return <path key={i} d={`M${x} ${y + 120} L${x + 34} ${y - 40} L${x + 68} ${y + 120} Z`} fill={i % 2 ? "#3E6E46" : "#4F8352"} />; })}
    <rect x={-200} y={1700} width={1480} height={500} fill="#4F8352" />
  </g>
);
const ext = (x: number, y: number, ang: number, l: number) => ({ x: x + l * Math.sin((ang * Math.PI) / 180), y: y + l * Math.cos((ang * Math.PI) / 180) });
const ang2 = (dx: number, dy: number) => (Math.atan2(dx, dy) * 180) / Math.PI;
/** IK de dos segmentos: ángulos (absolutos, 0 = abajo, 90 = adelante) para llegar de o a t. */
const ik2 = (o: { x: number; y: number }, t: { x: number; y: number }, l1: number, l2: number, codo: 1 | -1): [number, number] => {
  const dx = t.x - o.x, dy = t.y - o.y, dd = Math.min(l1 + l2 - 1, Math.hypot(dx, dy)), base = ang2(dx, dy);
  const a = (Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd)))) * 180) / Math.PI;
  const a1 = base + codo * a, e = ext(o.x, o.y, a1, l1);
  return [a1, ang2(t.x - e.x, t.y - e.y)];
};
/** En el desplome: tronco echado atrás, manos en la pared de arriba, un pie apoyado abajo. */
const enDesplome = (via: ReturnType<typeof crearVia>, p: { x: number; y: number }, a: Angulos, t: number) => {
  const q = { x: p.x + 58, y: p.y };
  const torso = -26 + 6 * Math.sin(t * 9), hom = ext(0, 0, 180 - torso, 88), K = 1.08;
  const yA = -178 + 14 * Math.sin(t * 11), yB = -140 + 14 * Math.cos(t * 11);
  const mA = { x: via.xF(q.y + yA) - q.x + 6, y: yA }, mB = { x: via.xF(q.y + yB) - q.x + 10, y: yB };
  const pA = { x: via.xF(q.y + 92) - q.x - 4, y: 92 };
  const r: Angulos = { ...a, torso, cabeza: -24, brazoA: ik2(hom, mA, 52 * K, 50 * K, -1), brazoB: ik2(hom, mB, 52 * K, 50 * K, -1), piernaA: ik2({ x: 0, y: 0 }, pA, 66, 64, 1), piernaB: [24, -6] };
  return { q, a: r };
};

export const Pared: React.FC<{ t: number; quien?: Aspecto; vertical?: boolean; z?: number; dx?: number; dy?: number; extra?: (p: { x: number; y: number }, a: Angulos) => React.ReactNode; cara?: Cara; Cabeza?: React.FC<{ cara: Cara }>; decorado?: "cueva" | "roca" | "sala"; cuerda?: boolean; foco?: "mano" | "pie" }> = ({ t, quien = SHEFTEL, vertical, z = 1.55, dx = 0, dy = 0, extra, cara = "esfuerzo", Cabeza = CAB_SHEFTEL, decorado, cuerda = true, foco }) => {
  const via = vertical ? VIA_V : VIA, y0 = via.suelo - 1150, y1 = via.suelo - 1450;
  const r0 = accEscalar(via, y0, y1, t, 4);
  const dsp = !vertical ? enDesplome(via, r0.p, r0.ang, t) : { q: r0.p, a: r0.ang };
  const p = dsp.q, ang = dsp.a;
  const n = via.chapas.filter((y) => y > p.y + 30).length;
  const hom = ext(0, 0, 180 - ang.torso, 88), codo = ext(hom.x, hom.y, ang.brazoA[0], 56), mn = ext(codo.x, codo.y, ang.brazoA[1], 54);
  const rod = ext(0, 0, ang.piernaA[0], 66), pi = ext(rod.x, rod.y, ang.piernaA[1], 64);
  const fx = foco === "mano" ? p.x + mn.x - 30 : foco === "pie" ? p.x + pi.x + 40 : p.x + 70 + dx, fy = foco === "mano" ? p.y + mn.y + 15 : foco === "pie" ? p.y + pi.y + 40 : p.y + 60 + dy;
  const dec = decorado ?? "roca", naranja = !vertical && dec === "roca";
  const ys = Array.from({ length: 60 }, (_, i) => -300 + i * 52), perfil = ys.map((y) => `${via.xF(y)} ${y}`).join(" L");
  return (
    <Plano via={via} cx={fx} cy={fy} z={z} decorado={dec} fondo={dec === "roca" ? <FondoFijo /> : undefined}
      mundo={naranja ? <g><path d={`M${perfil} L3200 ${via.suelo + 400} L3200 -300 Z`} fill="#C9A07A" /><Roca xF={via.xF} suelo={via.suelo} cintas={via.chapas} magnesio={via.presas} /><path d={`M${perfil} L3200 ${via.suelo + 400} L3200 -300 Z`} fill="#E0722A" opacity={0.42} style={{ mixBlendMode: "multiply" }} />{Array.from({ length: 7 }, (_, i) => { const y0 = 200 + i * 330; return <path key={i} d={`M${via.xF(y0) + 40 + (i % 3) * 120} ${y0} q-30 160 10 320`} stroke="#7A3A16" strokeWidth={30} opacity={0.25} strokeLinecap="round" fill="none" />; })}</g> : undefined}>
      {cuerda && <Soga pts={porChapas(via, { x: via.xF(via.suelo) - 420, y: via.suelo - 120 }, n, p, { comba: 30 })} />}
      <Escalador x={p.x} y={p.y} quien="joe" angulos={ang} aspecto={quien} cara={cara} Cabeza={Cabeza} cuerpo={CUERPO_FINO} pies="#E0B23A" bolsa="#3A4A63" />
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
    {/* bastón apoyado en el sofá */}
    {sofa && <path d={`M${SOFA.x - 70} ${SUELO} L${SOFA.x - 40} ${SOFA.y - 60} q6 -30 30 -24`} stroke="#5B3B22" strokeWidth={14} fill="none" strokeLinecap="round" />}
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
  return <g><ellipse cx={x + 40} cy={SUELO + 92} rx={170} ry={22} fill="#000" opacity={0.15} /><Escalador x={x + tiembla} y={y} quien="joe" angulos={{ ...a, cabeza: a.cabeza + 10 }} cara={cara} aspecto={VIEJO} s={S_V} Cabeza={CAB_VIEJO} cuerpo={CUERPO_VIEJO} pies="#7A4A3A" /></g>;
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
