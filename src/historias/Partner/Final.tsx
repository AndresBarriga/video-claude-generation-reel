// E97 · el quinto punto (el tirón), «al revés no bloquea» (y vuelve la caída), choque de puños y cierre con Zoe escalando.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { Agarre, Destello, Persona, Asegurador, Soga, Bocadillo, Envio, Chip, Expres, Lupa, accEscalar, accAseg, porChapas, aparato, nudo, conMano, mano, POSE } from "../../piezas/kit";
import { Caida } from "./Gancho";
import { Pared, Hud, Grigri, Rotulo, Fondo, VIA, XA, AP, ZOE, BRUNO, VERDE, ROJO, AMA, T, F, cl, pop, type P } from "./comun";

/** GriGri con las dos manos: la de Zoe tira de la cuerda de arriba (`tira` px), la de freno de Bruno sujeta abajo. */
const ConManos: React.FC<{ x: number; y: number; s: number; tira: number; reves?: boolean; corre?: number; marca?: number; clac?: number }> = ({ x, y, s, tira, reves, corre = 0, marca = 0, clac = -1 }) => (
  <g>
    <g transform={`translate(0 ${-tira * 0.25})`}><Grigri x={x} y={y} s={s} reves={reves} corre={corre} marca={marca} /></g>
    <Agarre x={x + 30 * s} y={y + 520 * s} s={0.55 * s / 0.9} rot={90} cierra={1} piel={BRUNO.piel} pielS={BRUNO.pielSombra} manga={BRUNO.chaqueta} />
    <Agarre x={x - 40 * s} y={y - 430 * s - tira} s={0.55 * s / 0.9} rot={-90} cierra={1} piel={ZOE.piel} pielS={ZOE.pielSombra} manga={ZOE.chaqueta} />
    <Destello x={x - 20 * s} y={y - 150 * s - tira * 0.25} k={clac} r={110 * s} color={AMA} />
  </g>
);

/** «Y el último no se ve: se nota.» A pie de vía, sin chapar nada: la cuerda va del GriGri de Bruno al nudo de Zoe.
 *  Al «Tirón», Zoe tira seco de su lado: el GriGri bloquea (lupa: clac) y Bruno da un tironcito hacia ella. Mano de freno siempre en la cuerda. */
export const KTiron: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = pal("nota.") ?? Math.round(d * 0.35), fT = pal("Tirón") ?? Math.round(d * 0.45);
  const tira = interpolate(f, [fT, fT + 4, fT + 10], [0, 1, 0.8], { ...cl, easing: Easing.out(Easing.quad) });
  const arrastra = f < fT + 3 ? 0 : 38 * (1 - Math.exp(-(f - fT - 3) / 2.5)) * Math.exp(-(f - fT - 3) / 22);
  const pz = VIA.cadera(VIA.pie), base = { ...POSE.pie, torso: 4 + 12 * tira };
  const ang = conMano(base, -95 + 55 * tira, -40 + 10 * tira), h = mano(ang), m = { x: pz.x + h.x, y: pz.y + h.y };
  const xa = XA + arrastra, ap = aparato(VIA, xa, 0);
  return (
    <AbsoluteFill>
      <Pared cx={(pz.x + XA) / 2 + 10} cy={VIA.pie - 60} z={interpolate(f, [0, d], [1.75, 1.9], cl)} sh={f >= fT + 3 && f < fT + 8 ? Math.sin(f * 2.6) * 6 : 0}>
        <Asegurador via={VIA} x={xa} hacia={pz} aspecto={BRUNO} cuerda={false} cara={f >= fT + 3 ? "esfuerzo" : "serio"} paso={arrastra / 30} comba={0} alza={0} />
        <Soga pts={[ap, { ...m, sag: tira > 0.5 ? 2 : 30 }, { ...nudo(pz), sag: 14 }]} />
        <Persona p={pz} ang={ang} aspecto={ZOE} cara={f >= fT ? "esfuerzo" : "normal"} />
      </Pared>
      <Lupa x={540} y={1430} r={125} k={interpolate(f, [fT - 8, fT], [0, 1], cl)} fondo="#C7CDD4">
        <g transform="translate(0 30)"><Grigri x={0} y={0} s={0.32} marca={f >= fT + 4 ? 1 : 0} /></g>
        <Destello x={-8} y={-20} k={f - fT - 4} r={55} color={AMA} />
      </Lupa>
      {f < fN - 2 && <Rotulo t="NO SE VE…" top={590} k={f + 4} c="#fff" tam={78} />}
      {f >= fN - 2 && f < fT && <Rotulo t="SE NOTA" top={590} k={f - fN + 2} c={AMA} tam={90} />}
      {f >= fT && <Rotulo t="5 · TIRÓN SECO" top={590} k={f - fT} c={f >= fT + 4 ? VERDE : "#fff"} tam={66} />}
      <Hud n={f >= fT + 4 ? 5 : 4} k={10} lado={1} />
    </AbsoluteFill>
  );
};

/** «Si no bloquea, está al revés.» Lado a lado con el mismo tirón: bien (bloquea) / al revés (corre). Al final vuelve la caída. */
export const KReves: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fR = pal("revés.") ?? Math.round(d * 0.6), fCaida = d - 16;
  if (f >= fCaida) return <AbsoluteFill><Caida k={(f - fCaida) * 3 + 18} filtro="saturate(1.3)" /><AbsoluteFill style={{ background: ROJO, opacity: 0.22 }} /></AbsoluteFill>;
  const tira = interpolate(f, [4, 8, 12], [0, 120, 70], cl);
  return (
    <Fondo c="#C7CDD4">
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <ConManos x={290} y={1000} s={0.62} tira={tira} clac={f - 8} marca={1} />
        <ConManos x={790} y={1000} s={0.62} tira={f > 8 ? tira + (f - 8) * 6 : tira} reves corre={f > 6 ? (f - 6) * 70 : 0} marca={1} />
      </svg>
      <Rotulo t="BLOQUEA ✓" top={560} k={f - 8} c={VERDE} tam={50} />
      <div style={{ position: "absolute", top: 560, left: 540, width: 540, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 50, color: ROJO, WebkitTextStroke: `8px ${T}`, paintOrder: "stroke", opacity: f >= fR - 4 ? 1 : 0, transform: `scale(${pop(f - fR + 4)})` }}>AL REVÉS ✕</div>
      <div style={{ position: "absolute", top: 560, left: 0, width: 540, height: 70, background: "transparent" }} />
    </Fondo>
  );
};

/** Choque de puños a pie de vía y «¡Diviértete!». */
export const KPunos: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fP = pal("puños.") ?? Math.round(d * 0.35), fD = pal("¡Diviértete!") ?? pal("Diviértete!") ?? Math.round(d * 0.6);
  const t = interpolate(f, [0, fP], [0, 1], { ...cl, easing: Easing.in(Easing.quad) }), rebote = f > fP ? 26 * Math.exp(-(f - fP) / 5) : 0;
  const xz = 120 + 300 * t - rebote, xb = 960 - 300 * t + rebote;
  return (
    <AbsoluteFill>
      <Pared cx={(VIA.xF(VIA.pie) + XA) / 2} cy={VIA.pie - 200} z={1.6} filtro="blur(6px) brightness(1.05)" />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Agarre x={xz} y={1010} s={1.05} cierra={1} piel={ZOE.piel} pielS={ZOE.pielSombra} manga={ZOE.chaqueta} />
        <Agarre x={xb} y={1010} s={1.05} espejo cierra={1} piel={BRUNO.piel} pielS={BRUNO.pielSombra} manga={BRUNO.chaqueta} />
        <Destello x={540} y={1000} k={f - fP} r={140} color={AMA} />
      </svg>
      {f >= fD - 2 && <Bocadillo x={720} y={720} texto="¡Diviértete!" s={pop(f - fD + 2)} />}
      <Hud n={5} k={10} />
    </AbsoluteFill>
  );
};

/** Cierre: Zoe empieza a escalar, Bruno da cuerda; «Mándaselo a quien te asegura» y «Y guárdalo». */
export const KCierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fG = pal("guárdalo.") ?? Math.round(d * 0.75);
  const e = accEscalar(VIA, VIA.pie - 40, VIA.mos(0).y + 160, f / d), a = accAseg("dar", (f % 30) / 30);
  return (
    <AbsoluteFill>
      <Pared cx={(e.p.x + XA) / 2 + 40} cy={VIA.pie - 420} z={1.05}>
        {[0, 1, 2].map((i) => <Expres key={i} x={VIA.xF(VIA.chapas[i])} y={VIA.chapas[i]} />)}
        <Asegurador via={VIA} x={XA} aspecto={BRUNO} cuerda={false} cara="normal" {...a} />
        <Soga pts={porChapas(VIA, AP, 0, e.p)} />
        <Persona p={e.p} ang={e.ang} aspecto={ZOE} cara="esfuerzo" />
      </Pared>
      <Envio a="quien te asegura" k={pop(f + 2)} top={1240} />
      {f >= fG - 2 && <Chip texto="🔖 Y guárdalo" k={pop(f - fG + 2)} top={1360} />}
      <Hud n={5} k={10} />
      {void POSE}
    </AbsoluteFill>
  );
};
