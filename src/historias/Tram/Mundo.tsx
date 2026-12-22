// E119 · el sistema completo en la cueva: asegurador, cuerdas, exprés de la vía que quedan, escalador con (o sin) exprés del tram.
import React from "react";
import { Plano, Asegurador, Persona, Soga, Expres, Reunion, aparato, nudo, POSE, conMano, conManoB, REPARTO, type Cara, type Angulos } from "../../piezas/kit";
import { VIA, ANCLA, ASE_X, FondoMar, Kalymnos, CintaEntre, lerp, rotar, anillo, local, type Pt } from "./comun";

export type Estado = {
  /** exprés de la vía aún puestas (desde abajo). */ n: number;
  /** con tram: posición en la cuerda del asegurador, 0 = última exprés puesta · 1 = reunión. */ s?: number;
  tram?: boolean; /** 0–1: la exprés del tram se separa de la cuerda (soltada). */ suelta?: number;
  /** sin tram: cadera explícita. */ libre?: Pt;
  /** con tram puesto pero cadera explícita (pisa el suelo sin desengancharse). */ pie?: Pt;
  manos?: "tram" | "rema" | "chapa" | "colgado"; rema?: number; cara?: Cara; balanceo?: number;
  /** resalta: «cuerda» del asegurador · «holgura». */ brillo?: "cuerda" | "holgura"; /** exprés a la cuerda dibujada más grande (F0) */ grande?: boolean; /** pose a mano (sustituye a `manos`) */ pose?: Angulos; /** otra exprés del anillo a la chapa i (conexión directa) */ directa?: number; directaK?: number;
  /** la exprés de la pared i se va de la chapa al arnés (k 0–1) */ quitando?: { i: number; k: number }; /** silueta fantasma (trayectoria de caída) */ fantasma?: { p: Pt; rot: number; op: number }[]; /** sin la escaladora (escena de segundo) */ oculto?: boolean; /** primera exprés que queda (de segundo se quitan las de abajo) */ desde?: number;
};

/** Cálculo del cuerpo y las cuerdas para un estado. */
export const sistema = (e: Estado) => {
  const base = e.n > 0 ? VIA.mos(e.n - 1) : aparato(VIA, ASE_X);
  const T0 = lerp(base, ANCLA, e.s ?? 0.2); const T: Pt = { x: T0.x, y: T0.y + 200 * Math.sin(Math.PI * (e.s ?? 0.2)) };
  let an: Pt, rot: number;
  if (e.libre || e.pie) { rot = -8 + (e.balanceo ?? 0); an = anillo((e.libre ?? e.pie)!, rot); }
  else { an = { x: T.x - 12, y: T.y + 100 }; const d = { x: ANCLA.x - an.x, y: ANCLA.y - an.y }; rot = Math.max(-38, Math.min(20, 0.55 * (Math.atan2(d.x, -d.y) * 180) / Math.PI)) + (e.balanceo ?? 0); }
  const off = anillo({ x: 0, y: 0 }, rot), p: Pt = e.libre ?? e.pie ?? { x: an.x - off.x, y: an.y - off.y };
  const nu = (() => { const v = rotar(nudo({ x: 0, y: 0 }), rot); return { x: p.x + v.x, y: p.y + v.y }; })();
  return { base, T, an, rot, p, nu };
};

export const Mundo: React.FC<{ e: Estado; cx: number; cy: number; z: number; sh?: number; extra?: React.ReactNode; delante?: React.ReactNode }> = ({ e, cx, cy, z, sh = 0, extra, delante }) => {
  const { base, T, an, rot, p, nu } = sistema(e);
  const conTram = e.tram && !e.libre, su = e.suelta ?? 0;
  const bT: Pt = { x: T.x - 26 * su, y: T.y + 50 * su }; // mosquetón del tram al soltarse
  let ang = { ...POSE.colgado, cabeza: -18 };
  const m = e.manos ?? "colgado";
  if (m === "tram") ang = conMano(ang, ...(Object.values(local(p, rot, lerp(an, bT, 0.55))) as [number, number]));
  if (m === "rema") { const k = e.rema ?? 0, a = lerp(T, base, 0.12 + 0.1 * Math.sin(k * Math.PI * 2)), b = lerp(T, base, 0.22 - 0.1 * Math.sin(k * Math.PI * 2)); const la = local(p, rot, a), lb = local(p, rot, b); ang = conManoB(conMano(ang, la.x, la.y), lb.x, lb.y); }
  if (m === "chapa" && e.n > 0) { const q = VIA.mos(e.n - 1), lq = local(p, rot, q); ang = conMano(ang, lq.x, lq.y); }
  if (e.pose) ang = e.pose;
  const cuerdaAse: Pt[] = e.oculto ? [aparato(VIA, ASE_X), { ...ANCLA, sag: 40 }] : [aparato(VIA, ASE_X), ...Array.from({ length: e.n }, (_, i) => ({ ...VIA.mos(i), sag: i ? 0 : 30 })).filter((_, i) => !(e.quitando && e.quitando.i === i && e.quitando.k > 0.08)), ...(conTram && su < 1 ? [{ ...T, sag: 0 }] : []), { ...ANCLA, sag: conTram ? 0 : 20 }];
  const cuerdaEsc: Pt[] = [ANCLA, { ...nu, sag: 10 }];
  return (
    <Plano via={VIA} cx={cx} cy={cy} z={z} sh={sh} cintas={false} fondo={<FondoMar cx={cx} cy={cy} z={z} />} mundo={<Kalymnos />}>
      <Reunion x={ANCLA.x} y={ANCLA.y} />
      {VIA.chapas.map((y, i) => i >= (e.desde ?? 0) && i < e.n && !(e.quitando && e.quitando.i === i) && <Expres key={i} x={VIA.xF(y)} y={y} />)}
      {e.quitando && (() => { const y = VIA.chapas[e.quitando.i], k = e.quitando.k, dest = { x: an.x - 30, y: an.y + 10 }, o = { x: VIA.xF(y), y }; return <g transform={`translate(${(dest.x - o.x - 10) * k} ${(dest.y - o.y - 40) * k}) rotate(${-25 * k} ${o.x} ${o.y})`}><Expres x={o.x} y={o.y} /></g>; })()}
      {extra}
      <Asegurador via={VIA} x={ASE_X} hacia={e.n > 0 ? VIA.mos(0) : ANCLA} alza={1} cuerda={false} aspecto={REPARTO.el} />
      <Soga pts={cuerdaAse} brillo={e.brillo === "cuerda" ? 1 : 0} />
      {e.brillo === "holgura" && <Soga pts={[base, { ...T, sag: 0 }, ANCLA]} fantasma />}
      {e.fantasma?.map((g, i) => <g key={`f${i}`} opacity={g.op}><Persona p={g.p} ang={POSE.colgado} rot={g.rot} aspecto={REPARTO.ella} cara="miedo" /></g>)}
      {!e.oculto && <><Soga pts={cuerdaEsc} /><Persona p={p} ang={ang} rot={rot} aspecto={REPARTO.ella} cara={e.cara ?? "esfuerzo"} />{conTram && <CintaEntre a={an} b={su > 0 ? bT : T} s={e.grande ? 1.6 : 1.25} color="#2BD47A" />}{e.directa !== undefined && (e.directaK ?? 1) > 0 && <CintaEntre a={an} b={lerp(an, VIA.mos(e.directa), e.directaK ?? 1)} color="#8E5BD8" />}</>}
      {delante}
    </Plano>
  );
};
