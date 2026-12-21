// E120 · las tres claves, sobre el MISMO desplome con una lupa en el talón (Andrés 21-dic):
// 1 talón encima, no el tobillo · 2 gira el pie de lado y baja la punta (la goma se clava); recto y flojo, resbala · 3 tira.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Plano } from "../../piezas/kit";
import { type P, Escenario, cuerpo, Tu, PresasVia, VIA, W, lpt, suave, c01, sale, pieA, type Pt } from "./comun";
import { Clave, Marca } from "./Hud";
import { Lupa } from "./Lupa";

const DEC = "roca" as const;
type Cuerpo = ReturnType<typeof cuerpo>;
type PG = { gira?: number; lado?: number; goma?: number; dx?: number; dy?: number };
const Mundo: React.FC<{ c: Cuerpo; pg?: PG; cx: number; cy: number; z: number; extra?: React.ReactNode }> = ({ c, pg, cx, cy, z, extra }) => (
  <Escenario cx={cx} cy={cy} z={z} h={c.h}><Tu h={c.h} a={c.a} pg={pg} />{extra}</Escenario>
);
const enPantalla = (q: Pt, cam: { cx: number; cy: number; z: number }) => ({ px: (q.x - cam.cx) * cam.z + 540, py: (q.y - cam.cy) * cam.z + 960 });
const CAM = { cx: 500, cy: 940, z: 1.6 };
const LUPA = { sx: 600, sy: 1290, R: 205 };
const MY = 1550; // la marca ✓/✗ va sobre el borde de abajo de la lupa

/** 23–29 s · Clave 1: el talón encima de la presa, no el tobillo. */
export const Clave1: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kT = pal("talón") ?? Math.round(d * 0.5), kO = pal("tobillo.") ?? Math.round(d * 0.8);
  const c = cuerpo(1), mal = suave((f - kO) / 10); // al decir «tobillo» el pie entra de más: el tobillo sobre la presa
  const fp = pieA(c.h, c.a).p;
  return <AbsoluteFill>
    <Mundo c={c} cx={CAM.cx} cy={CAM.cy} z={CAM.z} />
    <Lupa {...LUPA} {...enPantalla(fp, CAM)} k={f - 6} tobillo={mal} anillo={{ c: mal > 0.5 ? "#E2533F" : "#2FA866", o: c01((f - kT) / 6) }} />
    <Clave n={1} t="TALÓN" k={f - 2} c="#5FD3C2" />
    <Marca x={540} y={MY} ok t="TALÓN ENCIMA" k={f < kO ? f - kT : -1} />
    <Marca x={540} y={MY} ok={false} t="TOBILLO, NO" k={f - kO} />
  </AbsoluteFill>;
};

/** 29–35 s · Clave 2: gira el pie de lado y baja la punta → la goma se clava. «Recto y flojo» → resbala. */
export const Clave2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kG = pal("gira") ?? 8, kB = pal("baja") ?? Math.round(d * 0.3), kM = pal("Recto") ?? Math.round(d * 0.62), kR = pal("resbala.") ?? Math.round(d * 0.85);
  // de lado en cuanto sale la tarjeta («gira el pie de lado») · la punta baja con «baja la punta» · con «recto» vuelve a recto
  const malo = suave((f - kM) / 8), lado = suave((f - 2) / 10) * (1 - malo), bien = suave((f - kB) / 12) * (1 - malo), cae = sale((f - kR) / 12);
  const c = cuerpo(1 - 0.5 * cae, { pieA: 1 - 0.35 * cae }), c1 = cuerpo(1);
  const fp = pieA(c1.h, c1.a).p;
  const goma = c01((f - kB - 12) / 8) * (1 - c01((f - kM + 4) / 6));
  return <AbsoluteFill>
    <Mundo c={c} cx={CAM.cx} cy={CAM.cy} z={CAM.z} />
    <Lupa {...LUPA} {...enPantalla(fp, CAM)} k={f + 10} gira={75 * bien} lado={lado} goma={goma} cae={cae} />
    <Clave n={2} t="DE LADO · PUNTA ABAJO" k={f - 2} c="#E2533F" />
    <Marca x={540} y={MY} ok t="LA GOMA SE CLAVA" k={f < kM ? f - kB - 14 : -1} />
    <Marca x={540} y={MY} ok={false} t="RECTO Y FLOJO" k={f - kM} />
  </AbsoluteFill>;
};

/** 35–40 s · Clave 3: tira (como llevar el talón al culo) y la cadera entra → «solo apoyado»: la cadera sale y el talón se va. */
export const Clave3: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kT = pal("tira,") ?? 6, kC = pal("culo.") ?? Math.round(d * 0.45), kA = pal("Solo") ?? Math.round(d * 0.62);
  const flojo = suave((f - kA) / 14), t = (0.3 + 0.7 * suave((f - kT) / 22)) * (1 - 0.7 * flojo);
  const c = cuerpo(t, { pieA: 1 - 0.12 * flojo }), fa = pieA(c.h, c.a), curl = sale((f - kT) / 14) * (1 - flojo);
  const m = lpt(fa.k, c.h, 0.5);
  const extra = <g>
    {curl > 0 && <g opacity={curl}><path d={`M${fa.k.x} ${fa.k.y} L${c.h.x} ${c.h.y}`} stroke="#E2533F" strokeWidth={22} strokeLinecap="round" opacity={0.45} />
      <path d={`M${fa.p.x - 4} ${fa.p.y + 14} Q${m.x + 30} ${m.y + 50} ${c.h.x + 8} ${c.h.y + 22}`} stroke="#2FA866" strokeWidth={8} fill="none" strokeLinecap="round" /></g>}
    <path d={`M${c.h.x + 14} ${c.h.y} L${W(c.h.y) - 6} ${c.h.y}`} stroke={W(c.h.y) - c.h.x > 120 ? "#E2533F" : "#2FA866"} strokeWidth={6} strokeDasharray="12 9" />
  </g>;
  return <AbsoluteFill>
    <Mundo c={c} cx={560} cy={880} z={2.5} extra={extra} />
    <Clave n={3} t="TIRA" k={f - 2} c="#8E7CC3" />
    <Marca x={540} y={MY} ok t="TALÓN AL CULO" k={f < kA ? f - kC : -1} />
    <Marca x={540} y={MY} ok={false} t="SOLO APOYADO" k={f - kA} />
  </AbsoluteFill>;
};
