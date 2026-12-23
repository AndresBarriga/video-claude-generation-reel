// E125 · piezas comunes: marcador de presas, barra de roce, cambio roco → roca y el bloque visto de lado con el kit.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Plano, REPARTO, crearVia, conMano, conManoB, PC, type Angulos, type Cara } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";
import { Mano3D, type Cam } from "../../piezas/mano3d/Mano3D";
import { COLOR, type Tipo } from "../../piezas/mano3d/estados";
import { fuenteTitulo } from "../../tema";
import { tramo, sv, lerp, Rotulo } from "../Tram/comun";
export { tramo, sv, lerp, Rotulo };

export const VERDE = "#3FD07F", ROJO = "#FF4D4F", TINTA = "#081120";
export const ORDEN: Tipo[] = ["cazo", "regleta", "pinza", "agujero", "romo"];
export const CAMARA: Partial<Record<Tipo, Cam>> = {
  cazo: { pos: [1.6, 4.0, 9.7], mira: [0, -0.1, 0.5] }, regleta: { pos: [1.5, 3.7, 8.6], mira: [-0.05, 0.05, 0.4] },
  pinza: { pos: [-0.2, 5.65, 8.6], mira: [0.1, 0.35, 0.4] }, agujero: { pos: [1.1, 3.4, 8.8], mira: [0, 0.05, 0.5] },
  mono: { pos: [1.1, 3.4, 8.8], mira: [0, 0.05, 0.5] }, romo: { pos: [1.4, 4.6, 10.2], mira: [-0.1, 0.05, 0.6] },
};
/** Plano del bucle: el F0 (la mano se va) y el último fotograma (bien puesta) comparten esta cámara. */
export const CAM_LAZO: Cam = { pos: [1.4, 5.0, 9.6], mira: [-0.05, 0.62, 0.6] };
/** El mismo romo desde el lado del pulgar, a ras: se ve la palma en el aire. */
export const CAM_RAS: Cam = { pos: [-6.4, 1.9, 5.6], mira: [0.05, 0.05, 0.75] };
/** Desde arriba, algo hacia el pulgar: se ven los cuatro dedos separados y el pulgar montando sobre el índice. */
export const CAM_PULGAR: Cam = { pos: [-2.75, 7.15, 5.2], mira: [-0.3, 0.1, 0.4] };
/** Punto del mundo 3D → pantalla, con la misma cámara que Mano3D. */
export const proyecta3 = (p: number[], c: Cam) => {
  const r = (a: number[], b: number[]) => a.map((v, i) => v - b[i]), cr = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], un = (a: number[]) => a.map((v) => v / Math.hypot(...a));
  const z = un(r(c.mira, c.pos)), x = un(cr(z, [0, 1, 0])), y = cr(x, z), d = r(p, c.pos), e = 960 / Math.tan(((c.fov ?? 30) * Math.PI) / 360), q = dot(d, z);
  return { x: 540 + (dot(d, x) / q) * e, y: 960 - (dot(d, y) / q) * e, esc: e / q };
};
/** Acerca la cámara a su objetivo (k 0–1). */
export const acerca = (c: Cam, k: number): Cam => ({ ...c, pos: c.pos.map((v, i) => v + (c.mira[i] - v) * k) });

const silueta: Partial<Record<Tipo, React.ReactNode>> = {
  cazo: <path d="M-30 -8 Q-30 26 0 26 Q30 26 30 -8 Q0 8 -30 -8 Z" />, regleta: <rect x={-32} y={-9} width={64} height={18} rx={6} />,
  pinza: <rect x={-11} y={-32} width={22} height={64} rx={9} />, agujero: <path fillRule="evenodd" d="M0 -29 a29 29 0 1 0 .1 0 Z M0 -10 a10 10 0 1 1 -.1 0 Z" />, romo: <path d="M-32 22 A32 40 0 0 1 32 22 Z" />,
};
/** Progreso fijo: las cinco presas. `n` = presa actual (0–4; −1 ninguna). La quinta es «?» hasta que llega. */
export const Marcador: React.FC<{ n: number; k?: number; nombre?: string; kn?: number }> = ({ n, k = 1, nombre, kn = 1 }) => k <= 0 ? null : (
  <>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: k }}>
      <rect x={210} y={408} width={660} height={100} rx={50} fill="rgba(5,11,20,.86)" />
      {ORDEN.map((t, i) => { const act = i === n, hecho = i < n; return (
        <g key={t} transform={`translate(${290 + i * 125} 458) scale(${act ? 1.16 : 0.86})`} opacity={act || hecho || i === 4 ? 1 : 0.35}>
          <g fill={COLOR[t]} stroke={act ? "#fff" : TINTA} strokeWidth={act ? 5 : 3}>{silueta[t]}</g>
          {i === 4 && n < 4 && <text y={18} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={40} fill="#fff">?</text>}
          {hecho && <path d="M10 14 l9 10 l18 -22" stroke={TINTA} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />}{hecho && <path d="M10 14 l9 10 l18 -22" stroke={VERDE} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
        </g>); })}
    </svg>
    {nombre && <Rotulo texto={nombre} x={540} y={532} k={kn} tam={64} />}
  </>
);

/** Barra de roce (el medidor del vídeo). v 0–1. */
/** `carga`: la misma barra al revés (cuánto cargan los dedos): poco = gris, mucho = ámbar. No es un «mal». */
export const Roce: React.FC<{ v: number; k?: number; carga?: boolean }> = ({ v, k = 1, carga }) => {
  const h = 460, c = carga ? (v > 0.55 ? "#FFB020" : "#C9D2DC") : v > 0.66 ? VERDE : v > 0.33 ? "#FFC83D" : ROJO;
  return k <= 0 ? null : (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: k }}>
      <rect x={70} y={720} width={78} height={h + 16} rx={26} fill="rgba(5,11,20,.86)" stroke="#fff" strokeWidth={5} />
      <rect x={82} y={732 + (h - 8) * (1 - v)} width={54} height={Math.max(10, (h - 8) * v)} rx={16} fill={c} />
      {[0.33, 0.66].map((t) => <path key={t} d={`M82 ${732 + (h - 8) * (1 - t)} h54`} stroke="#fff" strokeWidth={3} opacity={0.5} />)}
      <g transform={`translate(${carga ? 118 : 109} ${720 + h + 66})`}><rect x={carga ? -72 : -62} y={-34} width={carga ? 144 : 124} height={54} rx={18} fill="rgba(5,11,20,.86)" /><text y={8} textAnchor="middle" fontFamily={fuenteTitulo} fontWeight={800} fontSize={38} fill="#fff">{carga ? "CARGA" : "ROCE"}</text></g>
    </svg>
  );
};

type M3 = React.ComponentProps<typeof Mano3D>;
/** Misma mano, cambia la pared: roco → roca (o al revés con `inversa`) abriendo un círculo desde la presa. w 0–1. */
export const Cambio: React.FC<M3 & { w: number; inversa?: boolean; centro?: { x: number; y: number } }> = ({ w, inversa, centro = { x: 500, y: 760 }, ...m }) => {
  const r = w * 1500;
  return (
    <AbsoluteFill>
      {w < 1 && <Mano3D {...m} roca={!!inversa} />}
      {w > 0 && <Mano3D {...m} roca={!inversa} circulo={w < 1 ? { ...centro, r } : undefined} />}
      {w > 0 && w < 1 && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><circle cx={centro.x} cy={centro.y} r={r} fill="none" stroke="#fff" strokeWidth={26 * (1 - w) + 4} /></svg>}
    </AbsoluteFill>
  );
};

/* ---- el bloque de lado, con el kit ---- */
export const BL = crearVia({ perfil: (y) => 600 + (y - 2090) * 0.2 + 5 * Math.sin(y / 60), suelo: 2650 });
export const MATY = 2590;
const GR = { a: "#B9C6D6", b: "#8496AB", s: "#5E6E82" };
/** Presa vista de lado, pegada a la pared a la altura y. */
export const PresaLado: React.FC<{ t: "cazo" | "romo" | "pie"; y: number; roca?: boolean; color?: string }> = ({ t, y, roca, color }) => {
  const x = BL.xF(y), c = roca ? GR.a : color ?? COLOR[t === "pie" ? "regleta" : t];
  const d = t === "romo" ? "M14 -70 Q-74 -66 -78 0 Q-74 62 14 74 Z" : t === "cazo" ? "M12 -30 Q-20 -8 -52 -34 Q-84 -46 -76 -8 Q-60 44 12 52 Z" : "M8 -13 L-30 -11 Q-42 0 -28 10 L8 20 Z";
  return <g transform={`translate(${x} ${y})`}><path d={d} fill={c} stroke={PC.tinta} strokeWidth={5} strokeLinejoin="round" />{t !== "pie" && <path d={t === "romo" ? "M10 72 Q-60 62 -76 10 Q-40 44 10 44 Z" : "M10 50 Q-54 42 -74 0 Q-40 24 10 24 Z"} fill={roca ? GR.b : "#000"} opacity={roca ? 0.9 : 0.22} />}{t === "romo" && <path d="M-46 -52 Q-14 -66 8 -66" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} fill="none" />}{!roca && t === "romo" && <circle cx={-46} cy={16} r={9} fill="#AEB6C0" stroke={PC.tinta} strokeWidth={4} />}</g>;
};
const rad = Math.PI / 180;
/** Pierna: rodilla hacia la pared. */
export const ikPierna = (dx: number, dy: number): [number, number] => { const L1 = 66, L2 = 64, d = Math.min(L1 + L2 - 1, Math.max(20, Math.hypot(dx, dy))), b = Math.atan2(dx, dy), al = Math.acos(Math.max(-1, Math.min(1, (L1 * L1 + d * d - L2 * L2) / (2 * L1 * d)))), a = b + al; return [a / rad, Math.atan2(dx - Math.sin(a) * L1, dy - Math.cos(a) * L1) / rad]; };
export type Pt2 = { x: number; y: number };
export type Cuerpo = { hip: Pt2; mano: Pt2; manoB?: Pt2 | null; pieA?: Pt2 | null; pieB?: Pt2 | null; torso?: number; cabeza?: number; cara?: Cara; sueltaA?: [number, number]; sueltaB?: [number, number]; brazoB?: [number, number]; tiembla?: number };
/** Bloque: sin casco ni arnés, con pies de gato. Con tinta, para que case con las manos en 3D. */
export const ELLA = { ...REPARTO.ella, casco: null, arnes: false as const, manos: "piel" as const };
export const Bloque: React.FC<{ c: Cuerpo; roca?: boolean; cam: { cx: number; cy: number; z: number }; sh?: number; detras?: React.ReactNode; children?: React.ReactNode }> = ({ c, roca, cam, sh = 0, detras, children }) => {
  let a: Angulos = { torso: c.torso ?? 6, cabeza: c.cabeza ?? -20, brazoA: [160, 175], brazoB: c.brazoB ?? [-14, 6], piernaA: c.pieA ? ikPierna(c.pieA.x - c.hip.x, c.pieA.y - c.hip.y) : c.sueltaA ?? [14, -4], piernaB: c.pieB ? ikPierna(c.pieB.x - c.hip.x, c.pieB.y - c.hip.y) : c.sueltaB ?? [-6, -14] };
  a = conMano(a, c.mano.x - c.hip.x, c.mano.y - c.hip.y, true); if (c.manoB) a = conManoB(a, c.manoB.x - c.hip.x, c.manoB.y - c.hip.y, true);
  return (
    <Plano via={BL} {...cam} sh={sh} decorado={roca ? "roca" : "sala"} cintas={false}>
      {roca && <path d={`M-400 2420 Q180 2380 420 2280 T${BL.xF(2200) + 60} 2200 V2760 H-400 Z`} fill="#5C8B6C" />}
      {roca && <path d={`M${Array.from({ length: 40 }, (_, i) => 1000 + i * 45).map((y) => `${BL.xF(y)} ${y}`).join(" L")} L1700 2755 L1700 1000 Z`} fill={GR.b} stroke={PC.tinta} strokeWidth={5} />}
      {roca && Array.from({ length: 90 }).map((_, i) => { const y = 1500 + ((i * 137) % 1100), x = BL.xF(y) + 22 + ((i * 89) % 520); return <ellipse key={i} cx={x} cy={y} rx={5 + (i % 4) * 2} ry={4} fill={i % 3 ? GR.s : GR.a} opacity={0.6} />; })}
      {roca && [1700, 1880, 2230, 2420].map((y, i) => <path key={y} d={`M${BL.xF(y)} ${y} q120 ${i % 2 ? 30 : -26} 260 8 t300 ${i % 2 ? -20 : 24}`} stroke={GR.s} strokeWidth={7} fill="none" opacity={0.8} />)}
      {/* colchoneta (roco) o colchonetas portátiles (roca) */}
      {[0, 1].map((i) => <g key={i} transform={`translate(${130 + i * 262} ${MATY + (roca ? i * 3 : 0)})`}><rect width={258} height={66} rx={12} fill={roca ? ["#C2553F", "#2F6F8F"][i] : "#2F5C96"} stroke={PC.tinta} strokeWidth={5} /><rect x={5} y={5} width={248} height={14} rx={7} fill="#fff" opacity={0.22} />{roca && <path d="M129 4 V62" stroke={PC.tinta} strokeWidth={4} opacity={0.6} />}</g>)}
      {detras}
      <Escalador x={c.hip.x + (c.tiembla ?? 0)} y={c.hip.y} quien="joe" angulos={a} aspecto={ELLA} cara={c.cara ?? "esfuerzo"} tinta={3.2} pies="#D8453C" />
      {children}
    </Plano>
  );
};
export const mezclaC = (a: Cuerpo, b: Cuerpo, t: number): Cuerpo => { const L = (p?: Pt2 | null, q?: Pt2 | null) => (p && q ? { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t } : t < 0.5 ? p : q); return { ...(t < 0.5 ? a : b), hip: L(a.hip, b.hip)!, mano: L(a.mano, b.mano)!, manoB: L(a.manoB, b.manoB), pieA: L(a.pieA, b.pieA), pieB: L(a.pieB, b.pieB), torso: (a.torso ?? 6) + ((b.torso ?? 6) - (a.torso ?? 6)) * t, cabeza: (a.cabeza ?? -20) + ((b.cabeza ?? -20) - (a.cabeza ?? -20)) * t }; };
