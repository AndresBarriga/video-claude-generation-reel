// E104 «Hitos» (¿Cuál sigues?). Escenario propio: aproximación a un sector por una pedrera de montaña, luz de mañana
// (y de noche para la bajada con frontales). Reparto: Iker y Nerea con mochilas de cuerda; un gnomo de jardín (cómplice de
// los que hacen torres de piedras para la foto); una lagartija que vive bajo una piedra.
import React from "react";
import { AbsoluteFill, interpolate, random } from "remotion";
import { Escalador, type Cara } from "../../piezas/Escalador";
import type { Aspecto } from "../../piezas/Rasgos";
export { T, F, ROJO, VERDE, AMA, cl, Rotulo, type P } from "../Check/comun";
import { T, VERDE, ROJO, cl } from "../Check/comun";

export const IKER: Aspecto = { chaqueta: "#E8B828", chaquetaSombra: "#B48A16", pantalon: "#33404F", casco: null, pelo: "#2A1C14", peinado: "corto", barba: "#2A1C14", piel: "#B97E55", pielSombra: "#955F3B", manos: "piel" } as Aspecto;
export const NEREA: Aspecto = { chaqueta: "#2FA39A", chaquetaSombra: "#1F7A72", pantalon: "#2B2F3A", casco: null, pelo: "#1B1210", peinado: "coleta", piel: "#E6B58F", pielSombra: "#C48F69", manos: "piel" } as Aspecto;

/** Suelo de la pedrera (mundo): altura del suelo en x (ondulación suave). */
export const SUELO = (x: number) => 1330 + Math.sin(x / 260) * 26 + Math.sin(x / 97) * 8;

/** Cielo, montañas lejanas y la pedrera. `noche` 0–1 oscurece; `cx` = centro de cámara en x (paralaje). */
export const Paisaje: React.FC<{ cx: number; noche?: number; ancho?: number }> = ({ cx, noche = 0, ancho = 4200 }) => {
  const par = cx * 0.35;
  const sky = noche > 0.5 ? ["#0D1630", "#22305A"] : ["#8EC5EC", "#DDEFFA"];
  const pts = Array.from({ length: 80 }, (_, i) => -600 + i * 70);
  return (
    <g>
      <defs><linearGradient id="h-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={sky[0]} /><stop offset="1" stopColor={sky[1]} /></linearGradient></defs>
      <rect x={-1000} y={-600} width={ancho + 2000} height={3200} fill="url(#h-cielo)" />
      {noche > 0.5 && Array.from({ length: 70 }, (_, i) => <circle key={i} cx={-600 + random(`st${i}`) * (ancho + 1200)} cy={-200 + random(`sy${i}`) * 900} r={2 + random(`sr${i}`) * 3} fill="#fff" opacity={0.8} />)}
      <g transform={`translate(${par} 0)`}>
        <path d={`M-1200 980 L-700 520 L-380 760 L0 380 L420 820 L820 470 L1260 840 L1700 430 L2200 860 L2700 500 L3200 880 L3800 560 L4600 900 L4600 1400 L-1200 1400 Z`} fill={noche > 0.5 ? "#26324F" : "#9DB3C8"} />
        <path d={`M-700 520 L-600 610 L-540 590 L-470 650 L-380 760 M0 380 L90 470 L160 450 L240 540 M1700 430 L1800 520 L1860 500 L1950 580`} stroke="#F4F8FB" strokeWidth={0} fill="none" />
        <path d={`M-700 520 L-610 600 L-560 580 L-500 640 L-700 640 Z M0 380 L100 470 L160 452 L230 530 L0 530 Z M1700 430 L1810 520 L1860 505 L1940 580 L1700 580 Z`} fill={noche > 0.5 ? "#4A5878" : "#EEF4F9"} opacity={0.9} />
      </g>
      <path d={`M-1000 ${SUELO(-1000)} ${pts.map((x) => `L${x} ${SUELO(x)}`).join(" ")} L${ancho + 1000} 2600 L-1000 2600 Z`} fill={noche > 0.5 ? "#3A3F4E" : "#A89F92"} />
      <path d={`M-1000 ${SUELO(-1000) + 40} ${pts.map((x) => `L${x} ${SUELO(x) + 40}`).join(" ")}`} stroke={noche > 0.5 ? "#2E3240" : "#958B7D"} strokeWidth={10} fill="none" />
      {Array.from({ length: 140 }, (_, i) => { const x = -800 + random(`bx${i}`) * (ancho + 1400), y = SUELO(x) + 30 + random(`by${i}`) * 560, r = 14 + random(`br${i}`) * 34; return <ellipse key={i} cx={x} cy={y} rx={r * 1.4} ry={r} fill={noche > 0.5 ? "#4A4F60" : ["#B9B0A2", "#8F8678", "#C8C0B3"][i % 3]} stroke={noche > 0.5 ? "#2A2E3A" : "#6E665B"} strokeWidth={4} />; })}
    </g>
  );
};

/** Hito: 4–5 piedras apiladas (estable, ancho de base). `alto` en px; `torre` = torre de selfi (alta, fina, inestable). */
export const Hito: React.FC<{ x: number; y?: number; s?: number; torre?: boolean; marca?: number; caida?: number; extra?: number }> = ({ x, y, s = 1, torre, marca = 0, caida = 0, extra = 0 }) => {
  const yb = y ?? SUELO(x);
  const piedras = torre
    ? [[0, 0, 26, 12], [4, -22, 18, 9], [-3, -40, 15, 8], [5, -56, 13, 7], [-2, -70, 11, 6], [3, -82, 9, 5], [0, -92, 7, 4]]
    : [[0, 0, 46, 20], [-4, -34, 38, 16], [5, -62, 30, 13], [-2, -84, 22, 10], [2, -100, 14, 7]];
  return (
    <g transform={`translate(${x} ${yb}) scale(${s})`}>
      {marca > 0 && <circle cx={0} cy={-50} r={110} fill="none" stroke={VERDE} strokeWidth={14} opacity={Math.min(1, marca)} />}
      <ellipse cx={0} cy={6} rx={torre ? 34 : 58} ry={9} fill="#000" opacity={0.18} />
      {piedras.map(([dx, dy, rx, ry], i) => {
        const fall = caida > 0 && i >= piedras.length - 2 ? caida : 0;
        return <ellipse key={i} cx={dx + fall * 60 * (i % 2 ? 1 : -1)} cy={dy - ry + fall * (40 + i * 20)} rx={rx} ry={ry} fill={["#9C948A", "#B5ADA2", "#8C857B", "#ABA398", "#C2BBB1", "#968F86", "#B0A99F"][i % 7]} stroke={T} strokeWidth={5 / Math.sqrt(s)} transform={`rotate(${fall * 40 * (i % 2 ? 1 : -1)} ${dx} ${dy})`} />;
      })}
      {extra > 0 && <ellipse cx={8} cy={(torre ? -96 : -114) - 60 * (1 - extra)} rx={13} ry={7} fill="#7E776D" stroke={T} strokeWidth={5} />}
    </g>
  );
};

/** Gnomo de jardín (gorro rojo, barba blanca, camisa azul, botas). Mira a +x. `pose`: sentado | pie | selfi | carga | saluda | brazos */
export const Gnomo: React.FC<{ x: number; y?: number; s?: number; pose?: "sentado" | "pie" | "selfi" | "carga" | "saluda" | "brazos" | "pena"; t?: number; mira?: 1 | -1; piedra?: boolean }> = ({ x, y, s = 1, pose = "pie", t = 0, mira = 1, piedra = true }) => {
  const yb = y ?? SUELO(x), sen = pose === "sentado";
  const br = pose === "saluda" ? `M10 -62 L40 -${100 + Math.sin(t / 3) * 14}` : pose === "selfi" ? "M10 -62 L60 -110" : pose === "carga" ? "M10 -62 L30 -100" : pose === "brazos" ? "M10 -62 L-14 -56" : "M10 -62 L28 -40";
  return (
    <g transform={`translate(${x} ${yb}) scale(${s * mira} ${s})`}>
      <ellipse cx={0} cy={4} rx={34} ry={7} fill="#000" opacity={0.18} />
      {/* botas y piernas */}
      {sen ? <g><rect x={-16} y={-22} width={40} height={14} rx={7} fill="#3E5BA8" stroke={T} strokeWidth={4} /><ellipse cx={30} cy={-12} rx={13} ry={9} fill="#5A3A22" stroke={T} strokeWidth={4} /></g>
        : <g><rect x={-14} y={-24} width={10} height={20} fill="#3E5BA8" stroke={T} strokeWidth={4} /><rect x={4} y={-24} width={10} height={20} fill="#3E5BA8" stroke={T} strokeWidth={4} /><ellipse cx={-6} cy={-3} rx={13} ry={7} fill="#5A3A22" stroke={T} strokeWidth={4} /><ellipse cx={14} cy={-3} rx={13} ry={7} fill="#5A3A22" stroke={T} strokeWidth={4} /></g>}
      {/* cuerpo */}
      <path d={`M-24 ${sen ? -20 : -22} Q-28 -70 0 -78 Q28 -70 24 ${sen ? -20 : -22} Z`} fill="#3A7BD5" stroke={T} strokeWidth={5} />
      <rect x={-24} y={sen ? -34 : -36} width={48} height={8} fill="#3B2A1A" />
      {/* brazo */}
      <path d={br} stroke="#3A7BD5" strokeWidth={14} strokeLinecap="round" />
      <path d={br} stroke={T} strokeWidth={0} />
      {pose === "selfi" && <g><path d="M60 -110 L92 -160" stroke="#333" strokeWidth={6} /><rect x={84} y={-186} width={22} height={34} rx={4} fill="#141B26" stroke={T} strokeWidth={3} transform="rotate(-20 95 -170)" /></g>}
      {pose === "carga" && piedra && <ellipse cx={34} cy={-112} rx={26} ry={14} fill="#9C948A" stroke={T} strokeWidth={5} />}
      {/* cara y barba */}
      <circle cx={0} cy={-92} r={18} fill="#F2C8A4" stroke={T} strokeWidth={4} />
      <circle cx={10} cy={-90} r={6} fill="#E89A8A" />
      <path d="M-18 -88 Q0 -40 20 -86 Q4 -78 -18 -88 Z" fill="#F7F4EE" stroke={T} strokeWidth={4} />
      <circle cx={6} cy={-97} r={3} fill={T} />
      {pose === "pena" && <path d="M0 -104 l10 4" stroke={T} strokeWidth={3} />}
      {/* gorro */}
      <path d="M-22 -100 Q-6 -170 26 -184 Q14 -150 22 -100 Z" fill="#D8352A" stroke={T} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );
};

/** Lagartija (vista desde arriba-lado), con la cola en ondas. `huye` 0–1 sale de debajo de la piedra. */
export const Lagartija: React.FC<{ x: number; y: number; s?: number; t?: number; mira?: 1 | -1; enfado?: boolean }> = ({ x, y, s = 1, t = 0, mira = 1, enfado }) => {
  const w = Math.sin(t / 2) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * mira} ${s})`}>
      <path d={`M-60 0 Q-90 ${w} -120 ${-w} Q-140 ${w * 2} -160 0`} stroke="#5E9E3E" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d={`M-60 0 Q-90 ${w} -120 ${-w} Q-140 ${w * 2} -160 0`} stroke={T} strokeWidth={0} />
      <ellipse cx={-20} cy={0} rx={46} ry={14} fill="#6DB54A" stroke={T} strokeWidth={5} />
      <ellipse cx={34} cy={-2} rx={18} ry={11} fill="#6DB54A" stroke={T} strokeWidth={5} />
      <path d="M-40 10 l-10 16 M-4 10 l8 16 M-40 -10 l-10 -16 M-4 -10 l8 -16" stroke="#4E8A32" strokeWidth={6} strokeLinecap="round" />
      <circle cx={40} cy={-6} r={4} fill={T} />
      {enfado && <path d="M33 -14 l12 4" stroke={T} strokeWidth={4} strokeLinecap="round" />}
    </g>
  );
};

/** Persona andando por la pedrera (mira a +x o −x). `paso` fase de la zancada; `quieto` sin zancada. */
export const Andando: React.FC<{ x: number; aspecto: Aspecto; quien: "joe" | "simon"; paso: number; mira?: 1 | -1; cara?: Cara; croquis?: boolean; frontal?: boolean; quieto?: boolean; mochila?: string; s?: number }> = ({ x, aspecto, quien, paso, mira = 1, cara = "normal", croquis, frontal, quieto, mochila = "#3A4656", s = 1.25 }) => {
  const sp = quieto ? 0 : Math.sin(paso), hip = SUELO(x) - 128 * s - Math.abs(sp) * 4;
  const brA: [number, number] = croquis ? [70, 60] : [12 - 26 * sp, -4], brB: [number, number] = croquis ? [60, 70] : [-10 + 26 * sp, -6];
  return (
    <g>
      <Escalador x={x} y={hip} s={s} quien={quien} aspecto={aspecto} mira={mira} cara={cara} mochila={mochila} frontal={frontal}
        angulos={{ torso: 6, cabeza: croquis ? 22 : 0, brazoA: brA, brazoB: brB, piernaA: [10 + 26 * sp, -14 * Math.max(0, -sp)], piernaB: [-10 - 26 * sp, -14 * Math.max(0, sp)] }} />
      {croquis && <g transform={`translate(${x + 62 * s * mira} ${hip - 70 * s}) rotate(${-10 * mira})`}><rect x={-30} y={-40} width={60} height={80} rx={4} fill="#F7F4EE" stroke={T} strokeWidth={4} /><path d="M-18 24 L-4 4 L6 10 L18 -26" stroke={ROJO} strokeWidth={4} fill="none" /><circle cx={-4} cy={4} r={4} fill={T} /><circle cx={6} cy={10} r={4} fill={T} /></g>}
    </g>
  );
};

/** Lienzo de mundo con cámara (cx, cy, z). */
export const Mundo: React.FC<{ cx: number; cy: number; z: number; children: React.ReactNode }> = ({ cx, cy, z, children }) => (
  <AbsoluteFill><svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g></svg></AbsoluteFill>
);
export const Cruz: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 90 }) => k <= 0 ? null : (
  <g opacity={Math.min(1, k)}><path d={`M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`} stroke={T} strokeWidth={36} strokeLinecap="round" /><path d={`M${x - r} ${y - r} L${x + r} ${y + r} M${x + r} ${y - r} L${x - r} ${y + r}`} stroke={ROJO} strokeWidth={20} strokeLinecap="round" /></g>
);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));
export const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
void interpolate; void cl;
