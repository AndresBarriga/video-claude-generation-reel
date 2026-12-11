// E101 · los tres momentos (chapar, paso difícil, piernas que tiemblan), la caída del principio bien asegurada y el envío.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { Persona, Soga, Chip, Sello, Agarre, accChapar, accEscalar, sogaChapar, porChapas } from "../../piezas/kit";
import { Gym, Nerea, Pips, Rotulo, MovilGrande, VIA, XA, XC, ap, IKER, NEREA, AMA, T, F, cl, type P } from "./comun";
import { Resbalon } from "./Gancho";

const P6 = VIA.cadera(VIA.mos(5).y + 150);

const P5 = VIA.cadera(VIA.mos(4).y + 150);

export const MUno: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("tres") ?? 10, fU = pal("Uno:") ?? Math.round(d * 0.35), fA = pal("acércate") ?? Math.round(d * 0.65);
  const t = interpolate(f, [fU, d - 6], [0, 1], cl), a = accChapar(VIA, P5, 4, t);
  const mv = interpolate(f, [fA - 6, fA + 12], [0, 1], { ...cl, easing: Easing.inOut(Easing.quad) }), x = XA + (XC - XA) * mv;
  const feed = a.lleva ? Math.sin(t * Math.PI * 3) * 0.5 + 0.5 : 0, comba = a.chapada ? 0.4 * Math.max(0, 1 - a.clic / 4) + 0.08 : 0.35;
  const zz = interpolate(mv, [0, 1], [1.25, 0.95]), cy = interpolate(f, [fA - 10, fA + 10], [P5.y + 180, (VIA.suelo + P5.y) / 2 + 120], { ...cl, easing: Easing.inOut(Easing.quad) });
  return (
    <AbsoluteFill>
      <Gym cx={interpolate(mv, [0, 1], [P5.x + 60, 820])} cy={cy} z={zz}>
        <Nerea x={x} comba={comba} feed={feed} alza={1} paso={mv > 0 && mv < 1 ? mv * Math.PI * 3 : 0} />
        <Soga pts={sogaChapar(VIA, VIA.mos(0), 4, P5, a)} />
        <Persona p={P5} ang={a.ang} aspecto={IKER} cara="esfuerzo" />
        {mv > 0 && mv < 1 && <path d={`M${XA + 120} ${VIA.suelo - 40} H${XC + 120}`} stroke={AMA} strokeWidth={14} strokeLinecap="round" opacity={0.9} />}
      </Gym>
      <Pips n={a.chapada ? 1 : 0} k={f - fT + 2} activo={f >= fU ? 1 : -1} />
      <Rotulo t="CUANDO CHAPA" top={1450} k={f - fU} c={AMA} tam={84} />
    </AbsoluteFill>
  );
};

export const MDos: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("difícil,") ?? 10, fP = pal("preparada.") ?? Math.round(d * 0.8);
  const y0 = VIA.mos(5).y + 210, y1 = VIA.mos(5).y + 40, t = interpolate(f, [4, d - 10], [0, 1], { ...cl, easing: Easing.inOut(Easing.quad) });
  const e = accEscalar(VIA, y0, y1, t, 2);
  return (
    <AbsoluteFill>
      <Gym cx={interpolate(f, [fP - 30, fP - 6], [VIA.cadera(y0).x + 60, 820], cl)} cy={interpolate(f, [fP - 30, fP - 6], [y0 + 100, (VIA.suelo + y0) / 2 + 160], { ...cl, easing: Easing.inOut(Easing.quad) })} z={interpolate(f, [fP - 30, fP - 6], [1.3, 0.92], cl)}>
        <Nerea x={XA - 40} comba={0.12} alza={1} dy={14} cara="serio" />
        <Soga pts={porChapas(VIA, VIA.mos(0), 6, e.p, { comba: 6 })} />
        <Persona p={e.p} ang={e.ang} aspecto={IKER} cara="esfuerzo" />
      </Gym>
      <Pips n={f >= fP ? 2 : 1} k={20} activo={2} />
      <Rotulo t="PASO DIFÍCIL" top={1450} k={f - fD + 4} c={AMA} tam={84} />
      <Rotulo t="CUERDA JUSTA" top={1570} k={f - fP + 8} c="#fff" tam={70} />
    </AbsoluteFill>
  );
};

export const MTres: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("tiemblan") ?? 20, fC = pal("caída.") ?? Math.round(d * 0.85);
  const p = VIA.cadera(VIA.mos(5).y + 120), a = accEscalar(VIA, p.y, p.y, 0.4, 2);
  const tiembla = f >= fT - 4 ? Math.sin(f * 2.3) * 7 : 0, zz = interpolate(f, [0, d], [2.0, 2.25], cl);
  return (
    <AbsoluteFill>
      <Gym cx={interpolate(f, [fC - 26, fC - 4], [p.x + 40, 820], { ...cl, easing: Easing.inOut(Easing.quad) })} cy={interpolate(f, [fC - 26, fC - 4], [p.y + 210, (VIA.suelo + p.y) / 2 + 150], { ...cl, easing: Easing.inOut(Easing.quad) })} z={interpolate(f, [fC - 26, fC - 4], [zz, 0.9], cl)}>
        <Nerea x={XA - 30} comba={0.08} alza={1} dy={18} cara="serio" cuerda={false} />
        <Soga pts={porChapas(VIA, ap(XA - 30, 18), 6, p, { comba: 6 })} />
        <Persona p={p} ang={a.ang} aspecto={IKER} cara={f >= fT ? "miedo" : "esfuerzo"} tiembla={tiembla} />
        {f >= fT && [0, 1, 2].map((i) => <path key={i} d={`M${p.x + 90 + i * 22} ${p.y + 120 + i * 40} q14 -14 0 -28 q-14 -14 0 -28`} stroke={AMA} strokeWidth={8} fill="none" opacity={(Math.floor(f / 4) + i) % 2 ? 1 : 0.4} />)}
      </Gym>
      <Pips n={f >= fC ? 3 : 2} k={20} activo={3} />
      <div style={{ position: "absolute", top: 1380, width: 1080, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 170, color: AMA, WebkitTextStroke: `10px ${T}`, paintOrder: "stroke", opacity: f >= fT ? 1 : 0, transform: `scale(${interpolate(f, [fT, fT + 5], [0.5, 1], cl)})` }}>⚠</div>
      <Rotulo t="LE TIEMBLAN LAS PIERNAS" top={1620} k={f - fT + 2} c="#fff" tam={66} />
    </AbsoluteFill>
  );
};

/** «El móvil, cuando baje»: el mismo plano del gancho. Él vuelve a resbalar en la 6.ª, pero ahora la cuerda está justa y se para
 *  arriba; en primer plano, la pantalla se apaga y la mano baja el móvil (sale de cuadro). Cierra el bucle del principio. */
export const MFinal: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), k = Math.max(0, f - 3);
  const apagado = interpolate(f, [2, 9], [0, 1], cl), baja = interpolate(f, [8, d - 4], [0, 1], { ...cl, easing: Easing.in(Easing.cubic) });
  return (
    <AbsoluteFill>
      <Gym cx={P6.x - 60} cy={P6.y + 120} z={1.55}>
        <Resbalon tChapa={0.6} k={k} comba={0.1} sacada={0.9} dina={0.7} />
      </Gym>
      <div style={{ transform: `translateY(${baja * 700}px)` }}>
        <MovilGrande x={300} y={1700} s={0.72} rot={-9 + baja * 14} apagado={apagado} />
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <Agarre x={220} y={1880} s={1.05} rot={-62} cierra={0.55} piel={NEREA.piel} pielS={NEREA.pielSombra} manga={NEREA.chaqueta} />
        </svg>
      </div>
      <Sello x={860} y={1560} ok k={interpolate(f, [d - 18, d - 10], [0, 1], cl)} s={0.9} />
    </AbsoluteFill>
  );
};

export const MCierre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), y0 = VIA.mos(5).y + 120, e = accEscalar(VIA, y0, y0 - 200, f / d, 2);
  return (
    <AbsoluteFill>
      <Gym cx={810} cy={(VIA.suelo + y0) / 2 + 80} z={0.86}>
        <Nerea x={XA - 40} comba={0.1} alza={1} cara="normal" />
        <Soga pts={porChapas(VIA, VIA.mos(0), 6, e.p, { comba: 6 })} />
        <Persona p={e.p} ang={e.ang} aspecto={IKER} cara="normal" />
      </Gym>
      <Chip texto="Mándaselo a quien te asegura" tam={56} k={interpolate(f, [2, 10], [0, 1], cl)} top={1500} />
      <Chip texto="mirando el móvil 📱" tam={56} k={interpolate(f, [4, 12], [0, 1], cl)} top={1600} />
    </AbsoluteFill>
  );
};
