// Estudio, ella (brazos estirados + peso en los pies), difícil, frase (lado a lado), hazlo y envío.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Partida, Envio, Sello } from "../../piezas/kit/Montaje";
import { Polvo } from "../../piezas/kit/Efectos";
import { Camara, Svg, golpe, Sala, EnPared, Txt, Barra, Diana, Recta, FlechaPeso, Cruz, Z, COL, PAD, hombro, pared, ELLA, CUERPO_ELLA, type P, type Postura } from "./comun";
import { Escalador } from "../../piezas/Escalador";
import { estirada, pulso, piesDe, pulsoPies } from "./posturas";
import { Cae, IMPACTO } from "./Gancho";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Y = 860;

/** Lista en pantalla (abajo a la izquierda): cada línea aparece en su palabra. */
const Lista: React.FC<{ items: [string, number][]; f: number; num?: boolean }> = ({ items, f, num }) => (
  <>{items.map(([t, k], i) => <Txt key={i} x={70} y={1420 + i * 92} t={(num ? `${i + 1} ✓ ` : "✓ ") + t} tam={56} col={COL.verde} ancla="start" o={interpolate(f, [k, k + 6], [0, 1], cl)} />)}</>
);
/** Presa instrumentada: brilla según la fuerza que recibe (k 0–1). Halo de luz + núcleo. */
const Luz: React.FC<{ x: number; y: number; k: number; col: string; r?: number }> = ({ x, y, k, col, r = 46 }) => k <= 0.02 ? null : (
  <g>
    <circle cx={x} cy={y} r={r * (1.2 + k)} fill={col} opacity={0.18 * k} />
    <circle cx={x} cy={y} r={r * (0.7 + 0.5 * k)} fill={col} opacity={0.35 * k} />
    <circle cx={x} cy={y} r={r * 0.45} fill="#fff" opacity={0.5 * k} />
  </g>
);
/** «En un estudio con chicos y chicas que empezaban a escalar, midieron la fuerza que aplicaban en cada presa.
 *  Ellos tiraban más de las manos. Ellas usaban una estrategia más parecida a la de los expertos.»
 *  1) Laboratorio, pantalla partida: cada presa se ilumina según la fuerza (él: manos rojo fuerte, pies apenas; ella: repartido).
 *  2) Gráfico sin cifras «TIRÓN EN LAS MANOS»: ELLOS alto, ELLAS bajo. 3) «Parecida a la de los expertos». Edad solo en pantalla. */
export const Estudio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), tF = pal("fuerza") ?? Math.round(d * 0.3), tE = pal("ellos") ?? Math.round(d * 0.55), tX = pal("expertos.") ?? Math.round(d * 0.88);
  const luz = interpolate(f, [tF - 2, tF + 10], [0, 1], cl), puls = 0.85 + 0.15 * Math.sin(f / 3);
  const pe = pulsoPies(Y), pa = estirada(Y);
  if (f < tE - 4) {
    const izq = <Svg><Z z={1.85} cx={pe.hx - 10} cy={pe.hy + 30}><Sala presas={[Y]} pies={piesDe(Y)} />
      <Luz x={pe.manoA[0] - 8} y={pe.manoA[1]} k={luz * puls} col={COL.rojo} r={60} /><Luz x={pe.pieA![0]} y={pe.pieA![1] + 8} k={luz * 0.25} col={COL.rojo} />
      <EnPared quien="el" p={pe} cara="esfuerzo" /></Z></Svg>;
    const der = <Svg><Z z={1.85} cx={pa.hx + 10} cy={pa.hy + 40}><Sala presas={[Y]} pies={piesDe(Y)} />
      <Luz x={pa.manoA[0] - 8} y={pa.manoA[1]} k={luz * 0.5 * puls} col={COL.verde} /><Luz x={pa.pieA![0]} y={pa.pieA![1] + 8} k={luz * 0.7 * puls} col={COL.verde} /><Luz x={pa.pieB![0]} y={pa.pieB![1] + 8} k={luz * 0.6 * puls} col={COL.verde} />
      <EnPared quien="ella" p={pa} cara="normal" /></Z></Svg>;
    return (
      <Camara d={d} entrada={false} empuje={0.03}>
        <Partida izq={izq} der={der} rotulos={["ELLOS", "ELLAS"]} sellos={false} top={1560} />
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <g opacity={interpolate(f, [2, 10], [0, 1], cl)}><rect x={200} y={410} width={680} height={96} rx={48} fill="#0B1624" opacity={0.85} /><Txt x={540} y={476} t="PRINCIPIANTES · 10–15 AÑOS" tam={44} col="#fff" /></g>
          <Txt x={540} y={1440} t="FUERZA EN CADA PRESA" tam={52} col={COL.amarillo} o={luz} />
        </svg>
      </Camara>
    );
  }
  // gráfico
  const g = f - (tE - 4), bE = interpolate(g, [2, 18], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) }), bA = interpolate(g, [12, 28], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) }), kX = interpolate(f, [tX - 2, tX + 8], [0, 1], cl);
  const barra = (x: number, h: number, col: string, t: string, k: number) => (
    <g>
      <rect x={x - 110} y={1300 - 620 * h * k} width={220} height={620 * h * k} rx={18} fill={col} stroke={COL.tinta} strokeWidth={9} />
      <Txt x={x} y={1400} t={t} tam={70} col={col} />
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#F6F1E7" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <Txt x={540} y={520} t="TIRÓN EN LAS MANOS" tam={74} col={COL.tinta} />
        <text x={540} y={590} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={700} fontSize={38} fill="#5A6270">principiantes · esquema, sin cifras</text>
        <path d="M150 1300 H930" stroke={COL.tinta} strokeWidth={10} strokeLinecap="round" />
        {barra(360, 0.95, COL.rojo, "ELLOS", bE)}
        {barra(720, 0.45, COL.verde, "ELLAS", bA)}
        <g opacity={kX} transform={`rotate(-6 720 ${1300 - 620 * 0.45 - 110})`}>
          <rect x={470} y={1300 - 620 * 0.45 - 200} width={500} height={150} rx={22} fill="#fff" stroke={COL.verde} strokeWidth={9} />
          <Txt x={720} y={1300 - 620 * 0.45 - 137} t="ESTRATEGIA PARECIDA" tam={40} col={COL.verde} />
          <Txt x={720} y={1300 - 620 * 0.45 - 82} t="A LA DE LOS EXPERTOS" tam={40} col={COL.verde} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Ella: «pies primero y equilibrio» (escena ella) y los 4 consejos con su indicador (escena hazlo):
 *  1 brazos estirados (recta en el brazo) · 2 peso en los pies (flecha) · 3 primero los pies (el pie sube antes que la mano, diana)
 *  · 4 pasos cortos (flecha corta de la mano a la siguiente presa, cerca). */
export const Ella: React.FC<P & { hazlo?: boolean }> = ({ d, pal, hazlo }) => {
  const f = useCurrentFrame(), p0 = estirada(Y, (Math.sin(f / 9) + 1) / 4), h = hombro(p0.hx, p0.hy, p0.torso);
  const t1 = hazlo ? pal("estirados") ?? 10 : 6, t2 = hazlo ? pal("peso") ?? 30 : pal("equilibrio") ?? 40, t3 = hazlo ? pal("primero") ?? 50 : pal("pies") ?? 20, t4 = hazlo ? pal("cortos") ?? 70 : 9999;
  // «primero los pies»: el pie A sube a una presa más alta antes que nada
  const sube = interpolate(f, [t3 + 2, t3 + 14], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) }), alto = p0.pieA![1] - 90;
  const pie: [number, number] = [pared(p0.pieA![1] - 90 * sube) - 8, p0.pieA![1] - 90 * sube - Math.sin(Math.PI * sube) * 20];
  const paso = hazlo ? interpolate(f, [t4 + 4, t4 + 18], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) }) : 0, sigY = Y - 120;
  const p: Postura = { ...p0, pieA: pie, hy: p0.hy - 30 * sube - 60 * paso, hx: p0.hx + 6 * paso, manoA: [pared(Y - 120 * paso) - 10 - Math.sin(Math.PI * paso) * 26, Y - 120 * paso - Math.sin(Math.PI * paso) * 10] };
  void sigY;
  const sig = Y - 120;
  return (
    <Camara d={d} empuje={0.05} entrada={false} foco="60% 55%">
      <Svg><Z z={1.7} cx={p.hx - 20} cy={p.hy - 40}>
        <Sala presas={hazlo ? [Y, sig] : [Y, 600]} pies={[...piesDe(Y), alto]} />
        <Recta a={h} b={p.manoA} col={COL.verde} k={(f - t1) / 8} />
        <EnPared quien="ella" p={p} cara="normal" />
        
        <Diana x={pared(alto) - 18} y={alto} k={(f - t3) / 8 * 0.6} />
        
        <FlechaPeso x={p.hx - 10} y0={p.hy + 10} y1={pie[1] - 40} k={(f - t2) / 10} />
        
        {hazlo && f >= t4 && <g opacity={interpolate(f, [t4, t4 + 6], [0, 1], cl)}><path d={`M${p.manoA[0] - 40} ${p.manoA[1] - 10} L${pared(sig) - 40} ${sig + 20}`} stroke={COL.verde} strokeWidth={14} strokeLinecap="round" /><path d={`M${pared(sig) - 62} ${sig + 44} L${pared(sig) - 40} ${sig + 14} L${pared(sig) - 14} ${sig + 40}`} stroke={COL.verde} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
      </Z>
        {hazlo ? <Lista num f={f} items={[["BRAZOS ESTIRADOS", t1], ["PESO EN LOS PIES", t2], ["PRIMERO LOS PIES", t3], ["PASOS CORTOS", t4]]} /> : <Lista f={f} items={[["BRAZOS ESTIRADOS", t1], ["PRIMERO LOS PIES", t3], ["EQUILIBRIO", t2]]} />}
      </Svg>
    </Camara>
  );
};
export const Hazlo: React.FC<P> = (p) => <Ella {...p} hazlo />;

/** Ella escalando DE VERDAD: en cada paso sube un pie, el otro, la cadera, una mano, la otra (cada apoyo a su presa). */
const PASO = 110;
const escala = (u: number): Postura => {
  const n = Math.floor(u), t = u - n, A = estirada(Y - PASO * n), B = estirada(Y - PASO * (n + 1));
  const e = (a: number, b: number) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; };
  const L = (p: [number, number], q: [number, number], k: number, sx: number, sy: number): [number, number] => [p[0] + (q[0] - p[0]) * k + sx * Math.sin(Math.PI * k), p[1] + (q[1] - p[1]) * k + sy * Math.sin(Math.PI * k)];
  const kPA = e(0, 0.18), kPB = e(0.18, 0.36), kC = e(0.32, 0.6), kMA = e(0.58, 0.78), kMB = e(0.78, 0.98);
  return { hx: A.hx + (B.hx - A.hx) * kC, hy: A.hy + (B.hy - A.hy) * kC, torso: A.torso,
    pieA: L(A.pieA!, B.pieA!, kPA, -18, -16), pieB: L(A.pieB!, B.pieB!, kPB, -18, -16), manoA: L(A.manoA, B.manoA, kMA, -26, -14), manoB: L(A.manoB, B.manoB, kMB, -26, -14) };
};
/** «Y cuando el bloque se pone difícil…»: él vuelve a caer («¡pum!»); ella sube, apoyo a apoyo. Pantalla partida. */
export const Dificil: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), k = f - 10, u = interpolate(f, [4, d - 6], [0, 2.99], cl), p = escala(u);
  const ys = [0, 1, 2, 3].map((i) => Y - PASO * i);
  const izq = <div style={{ position: "absolute", inset: 0, transform: `translateY(${golpe(k, IMPACTO, 16)}px)` }}><Svg><Z z={1.3} cx={600} cy={1150}><Sala presas={[980, 700]} pies={[1290, 1310]} hundido={k >= IMPACTO ? 10 : 0} />{k < 0 ? <EnPared quien="el" p={pulsoPies(980)} cara="miedo" /> : <Cae k={k} />}<Polvo x={500} k={k - IMPACTO} suelo={PAD} /></Z></Svg></div>;
  const der = <Svg><Z z={1.5} cx={p.hx + 60} cy={p.hy + 20}><Sala presas={ys} pies={ys.flatMap((y) => piesDe(y))} /><EnPared quien="ella" p={p} cara="normal" /></Z></Svg>;
  return <Camara d={d} entrada={false}><Partida izq={izq} der={der} sellos={false} /></Camara>;
};

/** Lado a lado, congelado: las tres ideas rotuladas en cada uno. */
export const Frase: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), k = (t: number) => interpolate(f, [t, t + 6], [0, 1], cl);
  const pe = pulsoPies(Y), pa = estirada(Y), he = hombro(pe.hx, pe.hy, pe.torso), ha = hombro(pa.hx, pa.hy, pa.torso);
  const izq = <Svg><Z z={1.55} cx={pe.hx + 30} cy={pe.hy + 20}><Sala presas={[Y]} pies={[Y + 300, Y + 318]} /><EnPared quien="el" p={pe} /><Barra x={pe.hx - 70} y={he.y + 10} w={100} v={0.95} col={COL.rojo} o={k(24)} /></Z>
    <Txt x={540} y={500} t="CONFÍA EN" tam={48} col={COL.rojo} o={k(4)} /><Txt x={540} y={556} t="SUS BRAZOS" tam={48} col={COL.rojo} o={k(4)} /><Txt x={540} y={1420} t="PIES A MEDIAS" tam={50} col={COL.rojo} o={k(14)} /></Svg>;
  const der = <Svg><Z z={1.55} cx={pa.hx + 50} cy={pa.hy + 40}><Sala presas={[Y]} pies={piesDe(Y)} /><Recta a={ha} b={pa.manoA} col={COL.verde} k={(f - 4) / 6} /><EnPared quien="ella" p={pa} cara="normal" /><FlechaPeso x={pa.hx - 10} y0={pa.hy + 10} y1={pa.pieA![1] - 40} k={(f - 14) / 8} /><Barra x={pa.hx - 70} y={ha.y + 10} w={100} v={0.35} col={COL.verde} o={k(24)} /></Z>
    <Txt x={540} y={520} t="BRAZOS ESTIRADOS" tam={48} col={COL.verde} o={k(4)} /><Txt x={540} y={1420} t="PESO EN LOS PIES" tam={48} col={COL.verde} o={k(14)} /></Svg>;
  return <Camara d={d} entrada={false} empuje={0.03}><Partida izq={izq} der={der} rotulos={["A PULSO", "CON LOS PIES"]} sellos={false} top={1560} /></Camara>;
};

/** Cierre: ella sentada arriba del bloque; abajo, él se cuelga de la presa de salida y sigue con dominadas (15, 16, 17, 18),
 *  se suelta, cae de espaldas («¡pum!») y ella se ríe. Callback al gancho. */
const TOPE = 540, PRESA = 1000;
export const EnvioE: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), per = 11, n0 = 15, reps = 4, f0 = 6, fSuelta = f0 + reps * per + 4, k = f - fSuelta, cae = k >= 0;
  const g = f - f0, rep = Math.max(0, Math.min(reps - 1, Math.floor(g / per))), sube = g < 0 || cae ? 0 : Math.sin(Math.PI * ((g % per) / per)) * (rep === reps - 1 ? 0.7 : 1);
  const cnt = g < 0 ? 0 : n0 + Math.min(reps - 1, Math.floor(g / per)), pop = 1 + 0.25 * Math.max(0, 1 - (g % per) / 4);
  const ríe = k >= IMPACTO, sac = ríe ? Math.sin(f * 1.6) * 3 : 0, xT = pared(TOPE);
  return (
    <Camara d={d} entrada={false} empuje={0.03}>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${golpe(k, IMPACTO, 14)}px)` }}>
        <Svg><Z z={1.1} cx={640} cy={900} ty={1010}>
          <Sala presas={[PRESA]} hundido={cae && k >= IMPACTO ? 10 : 0} />
          {/* el bloque termina aquí: borde de arriba, y encima la nave */}
          <rect x={xT - 4} y={-400} width={1500} height={TOPE + 400} fill="#EADBC4" />
          <path d={`M${xT - 10} ${TOPE} L1400 ${TOPE - 30} L1400 ${TOPE + 14} L${xT - 6} ${TOPE + 20} Z`} fill="#B98A52" stroke={COL.tinta} strokeWidth={6} />
          {/* ella, sentada en el borde con las piernas colgando hacia la colchoneta */}
          <g transform={`translate(${sac} ${-Math.abs(sac)})`}><Escalador quien="simon" aspecto={ELLA} cuerpo={{ ...CUERPO_ELLA, brazos: 0.94 }} x={xT + 46} y={TOPE + 6} s={1.35} mira={-1} cara={ríe ? "risa" : "normal"}
            angulos={{ torso: ríe ? -16 : -6, cabeza: ríe ? -22 : 14, brazoA: [-40, -20], brazoB: ríe ? [-150, -110] : [-30, -10], piernaA: [80, 10], piernaB: [70, 0] }} pies="#3A3F4B" /></g>
          {ríe && <Txt x={xT - 250} y={TOPE - 40} t="¡JAJAJA!" tam={64} col="#fff" o={interpolate(k, [IMPACTO, IMPACTO + 4], [0, 1], cl)} />}
          {!cae ? <EnPared quien="el" p={pulso(PRESA, Math.sin(f / 5) * 6, sube * 1.6)} cara="esfuerzo" /> : <Cae k={k} />}
          <Polvo x={500} k={k - IMPACTO} suelo={PAD} />
          {cnt > 0 && !cae && <g transform={`translate(330 1250) scale(${pop})`}><Txt x={0} y={0} t={String(cnt)} tam={150} col={COL.rojo} /></g>}
        </Z></Svg>
      </div>
      <Envio a="quien escala a puro bíceps" k={interpolate(f, [4, 14], [0, 1], cl)} top={1730} />
    </Camara>
  );
};
