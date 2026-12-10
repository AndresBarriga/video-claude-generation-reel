// Estudio, ella (brazos estirados + peso en los pies), difícil, frase (lado a lado), hazlo y envío.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Partida, Envio } from "../../piezas/kit/Montaje";
import { Polvo } from "../../piezas/kit/Efectos";
import { Camara, Svg, golpe, Sala, EnPared, Txt, Barra, Diana, Recta, FlechaPeso, Cruz, Z, COL, PAD, hombro, type P } from "./comun";
import { estirada, pulso, piesDe } from "./posturas";
import { Cae, IMPACTO } from "./Gancho";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Y = 860;

/** Ficha del estudio con dos filas: chicos (barra que crece) y chicas («sin relación»). */
export const Estudio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), tA = pal("chicas") ?? Math.round(d * 0.75);
  const a = interpolate(f, [0, 10], [0, 1], cl), bar = interpolate(f, [12, 40], [0, 1], cl), b = interpolate(f, [tA, tA + 8], [0, 1], cl);
  const fila = (y: number, t: string, col: string) => <div style={{ position: "absolute", left: 120, top: y, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64, color: col }}>{t}</div>;
  return (
    <AbsoluteFill style={{ background: "#F6F1E7" }}>
      <div style={{ position: "absolute", left: 90, right: 90, top: 430, opacity: a, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 58, color: COL.tinta, background: "#fff", border: `8px solid ${COL.tinta}`, borderRadius: 30, padding: "20px 34px", textAlign: "center" }}>CURSO DE ESCALADA · 66 PRINCIPIANTES · 8 SEMANAS</div>
      {fila(760, "CHICOS: ¿la fuerza de brazos decide quién sube?", COL.tinta)}
      <div style={{ position: "absolute", left: 120, top: 920, width: 840 * bar, height: 90, background: COL.rojo, border: `7px solid ${COL.tinta}`, borderRadius: 20 }} />
      <div style={{ position: "absolute", left: 140 + 840 * bar - 120, top: 932, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 56, color: "#fff", opacity: bar }}>SÍ</div>
      <div style={{ opacity: b }}>{fila(1120, "CHICAS: ¿la fuerza de brazos decide?", COL.tinta)}
        <div style={{ position: "absolute", left: 120, top: 1280, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 84, color: COL.verde, border: `9px solid ${COL.verde}`, borderRadius: 24, padding: "4px 30px", transform: `rotate(-4deg) scale(${0.8 + 0.2 * b})` }}>SIN RELACIÓN</div>
      </div>
    </AbsoluteFill>
  );
};

/** Ella: brazos estirados (línea recta en el brazo) + peso en los pies (flecha) + barra verde de piernas. */
export const Ella: React.FC<P & { hazlo?: boolean }> = ({ d, pal, hazlo }) => {
  const f = useCurrentFrame(), p = estirada(Y, (Math.sin(f / 9) + 1) / 4), h = hombro(p.hx, p.hy, p.torso);
  const t1 = hazlo ? pal("estirados") ?? 10 : 6, t2 = hazlo ? pal("pies") ?? 30 : pal("pies") ?? 30, t3 = hazlo ? pal("piernas") ?? 50 : pal("piernas") ?? 50;
  const pies = piesDe(Y), pie = p.pieA!;
  return (
    <Camara d={d} empuje={0.05} entrada={false} foco="60% 55%">
      <Svg><Z z={1.85} cx={p.hx + 30} cy={p.hy + 20}>
        <Sala presas={[Y, 600]} pies={pies} />
        <Recta a={h} b={p.manoA} col={COL.verde} k={(f - t1) / 8} />
        <EnPared quien="ella" p={p} cara="normal" />
        <Txt x={h.x - 40} y={p.manoA[1] - 50} t="BRAZOS ESTIRADOS" tam={34} col={COL.verde} o={interpolate(f, [t1, t1 + 6], [0, 1], cl)} />
        <Diana x={pie[0] - 10} y={pie[1]} k={(f - t2) / 8 * 0.6} />
        <FlechaPeso x={p.hx - 10} y0={p.hy + 10} y1={pie[1] - 40} k={(f - t2) / 10} />
        <Txt x={p.hx + 10} y={pie[1] + 110} t="PESO EN LOS PIES" tam={34} col={COL.verde} o={interpolate(f, [t2 + 4, t2 + 10], [0, 1], cl)} />
        <Barra x={p.hx - 110} y={p.hy + 60} w={110} v={interpolate(f, [t3, t3 + 20], [0.2, 0.9], cl)} col={COL.verde} t="PIERNAS" o={interpolate(f, [t3, t3 + 6], [0, 1], cl)} />
      </Z>
        {hazlo && [["1", t1], ["2", t2], ["3", t3]].map(([n, t], i) => <Txt key={i} x={120} y={560 + i * 150} t={`${n} ✓`} tam={110} col={COL.verde} o={interpolate(f, [Number(t), Number(t) + 6], [0, 1], cl)} />)}
      </Svg>
    </Camara>
  );
};
export const Hazlo: React.FC<P> = (p) => <Ella {...p} hazlo />;

/** Bloque difícil: él vuelve a caer («¡pum!»); ella pasa. Pantalla partida. */
export const Dificil: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), k = f - 10;
  const izq = <div style={{ position: "absolute", inset: 0, transform: `translateY(${golpe(k, IMPACTO, 16)}px)` }}><Svg><Z z={1.3} cx={600} cy={1150}><Sala presas={[980, 700]} hundido={k >= IMPACTO ? 10 : 0} />{k < 0 ? <EnPared quien="el" p={pulso(980, Math.sin(f) * 18)} cara="miedo" /> : <Cae k={k} />}<Polvo x={500} k={k - IMPACTO} suelo={PAD} /></Z></Svg></div>;
  const der = <Svg><Z z={1.5} cx={640} cy={Y + 150}><Sala presas={[Y - f * 3, 700]} pies={piesDe(Y - f * 3)} /><EnPared quien="ella" p={estirada(Y - f * 3, 0.5)} cara="normal" /></Z></Svg>;
  return <Camara d={d} entrada={false}><Partida izq={izq} der={der} sellos={false} /></Camara>;
};

/** Lado a lado, congelado: las tres ideas rotuladas en cada uno. */
export const Frase: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), k = (t: number) => interpolate(f, [t, t + 6], [0, 1], cl);
  const pe = pulso(Y), pa = estirada(Y), he = hombro(pe.hx, pe.hy, pe.torso), ha = hombro(pa.hx, pa.hy, pa.torso);
  const izq = <Svg><Z z={1.55} cx={pe.hx + 30} cy={pe.hy + 20}><Sala presas={[Y]} /><EnPared quien="el" p={pe} /><Txt x={pe.hx + 10} y={he.y - 70} t="BRAZOS DOBLADOS" tam={30} col={COL.rojo} o={k(4)} /><Cruz x={pe.hx + 6} y={pe.hy + 175} k={(f - 14) / 6} /><Txt x={pe.hx + 10} y={pe.hy + 250} t="SIN PIES" tam={34} col={COL.rojo} o={k(14)} /><Barra x={pe.hx - 70} y={he.y + 10} w={100} v={0.95} col={COL.rojo} o={k(24)} /></Z></Svg>;
  const der = <Svg><Z z={1.55} cx={pa.hx + 50} cy={pa.hy + 40}><Sala presas={[Y]} pies={piesDe(Y)} /><Recta a={ha} b={pa.manoA} col={COL.verde} k={(f - 4) / 6} /><EnPared quien="ella" p={pa} cara="normal" /><Txt x={pa.hx + 30} y={ha.y - 70} t="BRAZOS ESTIRADOS" tam={30} col={COL.verde} o={k(4)} /><FlechaPeso x={pa.hx - 10} y0={pa.hy + 10} y1={pa.pieA![1] - 40} k={(f - 14) / 8} /><Txt x={pa.hx + 40} y={pa.pieA![1] + 110} t="PESO EN LOS PIES" tam={30} col={COL.verde} o={k(14)} /><Barra x={pa.hx - 70} y={ha.y + 10} w={100} v={0.35} col={COL.verde} o={k(24)} /></Z></Svg>;
  return <Camara d={d} entrada={false} empuje={0.03}><Partida izq={izq} der={der} rotulos={["A PULSO", "CON LOS PIES"]} sellos={false} top={1560} /></Camara>;
};

/** Cierre: los dos arriba + envío. */
export const EnvioE: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <Camara d={d} entrada={false}>
      <Svg><Z z={1.4} cx={620} cy={860}><Sala presas={[470, 700]} pies={piesDe(470)} /><EnPared quien="ella" p={estirada(470, 1)} cara="alivio" /><EnPared quien="el" p={{ ...estirada(700), hx: estirada(700).hx - 20 }} cara="alivio" /></Z></Svg>
      <Envio a="quien escala a puro bíceps" k={interpolate(f, [4, 14], [0, 1], cl)} top={1480} />
    </Camara>
  );
};
