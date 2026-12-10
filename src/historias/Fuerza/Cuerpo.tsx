// Estudio, ella (brazos estirados + peso en los pies), difícil, frase (lado a lado), hazlo y envío.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { Partida, Envio, Sello } from "../../piezas/kit/Montaje";
import { Polvo } from "../../piezas/kit/Efectos";
import { Camara, Svg, golpe, Sala, EnPared, Txt, Barra, Diana, Recta, FlechaPeso, Cruz, Z, COL, PAD, hombro, pared, type P, type Postura } from "./comun";
import { estirada, pulso, piesDe } from "./posturas";
import { Cae, IMPACTO } from "./Gancho";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const Y = 860;

/** Lista en pantalla (abajo a la izquierda): cada línea aparece en su palabra. */
const Lista: React.FC<{ items: [string, number][]; f: number; num?: boolean }> = ({ items, f, num }) => (
  <>{items.map(([t, k], i) => <Txt key={i} x={70} y={1420 + i * 92} t={(num ? `${i + 1} ✓ ` : "✓ ") + t} tam={56} col={COL.verde} ancla="start" o={interpolate(f, [k, k + 6], [0, 1], cl)} />)}</>
);
/** Sensor bajo una presa: cajita gris con su cable pegado a la pared. */
const Sensor: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 ? null : (
  <g opacity={Math.min(1, k)}>
    <path d={`M${x + 18} ${y + 40} q16 30 4 70`} stroke="#2B2F36" strokeWidth={5} fill="none" />
    <rect x={x - 4} y={y + 18} width={44} height={26} rx={6} fill="#9AA3AD" stroke={COL.tinta} strokeWidth={5} />
    <circle cx={x + 30} cy={y + 31} r={5} fill={k > 1.2 ? "#5CFF8E" : "#3A3F4B"} />
  </g>
);
/** Lectura de fuerza: barra vertical que sale del apoyo hacia arriba (v 0–1). */
const Fuerza: React.FC<{ x: number; y: number; v: number; col: string }> = ({ x, y, v, col }) => v <= 0.01 ? null : (
  <g>
    <rect x={x - 22} y={y - 240 * v} width={44} height={240 * v} rx={10} fill={col} stroke={COL.tinta} strokeWidth={6} />
  </g>
);
/** Él con pies puestos pero a pulso: brazos doblados, cadera lejos; los pies apenas cargan. */
const pulsoPies = (y: number): Postura => { const p = pulso(y); return { ...p, pieA: [pared(y + 300) - 8, y + 300], pieB: [pared(y + 318) - 8, y + 318] }; };
/** «Pusieron sensores en las presas a chicos y chicas que empezaban»: pantalla partida; sensor bajo cada presa;
 *  barras de fuerza: en él, rojas y grandes en las manos; en ella, verdes y grandes en los pies. */
export const Estudio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), tS = pal("sensores") ?? 6, tM = pal("manos") ?? Math.round(d * 0.4), tX = pal("expertos") ?? Math.round(d * 0.8), tE = (pal("ellas") ?? tX - 20);
  const s = (f - tS) / 8, vM = interpolate(f, [tM - 4, tM + 14], [0, 1], cl), vP = interpolate(f, [tE - 2, tE + 16], [0, 1], cl);
  const pe = pulsoPies(Y), pa = estirada(Y);
  const lado = (p: Postura, manos: number, pies: number, colM: string, colP: string) => (
    <>
      {[p.manoA, p.pieA!].map((q, i) => <Sensor key={i} x={q[0] - 20} y={q[1] + (i ? 6 : 14)} k={s} />)}
      <Fuerza x={p.manoA[0] - 90} y={p.manoA[1] + 10} v={manos} col={colM} />
      <Fuerza x={p.pieA![0] - 150} y={p.pieA![1] + 20} v={pies} col={colP} />
    </>
  );
  const izq = <Svg><Z z={1.85} cx={pe.hx - 10} cy={pe.hy + 30}><Sala presas={[Y]} pies={piesDe(Y)} />{lado(pe, 0.15 + 0.85 * vM, 0.15 + 0.1 * vM, COL.rojo, "#9AA3AD")}<EnPared quien="el" p={pe} cara="esfuerzo" /></Z></Svg>;
  const der = <Svg><Z z={1.85} cx={pa.hx + 10} cy={pa.hy + 40}><Sala presas={[Y]} pies={piesDe(Y)} />{lado(pa, 0.15 + 0.15 * vP, 0.15 + 0.8 * vP, "#9AA3AD", COL.verde)}<EnPared quien="ella" p={pa} cara="normal" /></Z></Svg>;
  return (
    <Camara d={d} entrada={false} empuje={0.03}>
      <Partida izq={izq} der={der} rotulos={["ELLOS", "ELLAS"]} sellos={false} top={1560} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Txt x={810} y={1470} t="COMO LOS EXPERTOS" tam={50} col={COL.verde} o={interpolate(f, [tX, tX + 6], [0, 1], cl)} /></svg>
    </Camara>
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
  const p: Postura = { ...p0, pieA: pie, hy: p0.hy - 30 * sube };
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
  const izq = <Svg><Z z={1.55} cx={pe.hx + 30} cy={pe.hy + 20}><Sala presas={[Y]} /><EnPared quien="el" p={pe} /><Cruz x={pe.hx + 6} y={pe.hy + 175} k={(f - 14) / 6} /><Barra x={pe.hx - 70} y={he.y + 10} w={100} v={0.95} col={COL.rojo} o={k(24)} /></Z>
    <Txt x={540} y={520} t="BRAZOS DOBLADOS" tam={48} col={COL.rojo} o={k(4)} /><Txt x={540} y={1420} t="SIN PIES" tam={56} col={COL.rojo} o={k(14)} /></Svg>;
  const der = <Svg><Z z={1.55} cx={pa.hx + 50} cy={pa.hy + 40}><Sala presas={[Y]} pies={piesDe(Y)} /><Recta a={ha} b={pa.manoA} col={COL.verde} k={(f - 4) / 6} /><EnPared quien="ella" p={pa} cara="normal" /><FlechaPeso x={pa.hx - 10} y0={pa.hy + 10} y1={pa.pieA![1] - 40} k={(f - 14) / 8} /><Barra x={pa.hx - 70} y={ha.y + 10} w={100} v={0.35} col={COL.verde} o={k(24)} /></Z>
    <Txt x={540} y={520} t="BRAZOS ESTIRADOS" tam={48} col={COL.verde} o={k(4)} /><Txt x={540} y={1420} t="PESO EN LOS PIES" tam={48} col={COL.verde} o={k(14)} /></Svg>;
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
