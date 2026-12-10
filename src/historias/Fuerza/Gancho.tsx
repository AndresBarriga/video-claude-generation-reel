// Gancho (caída en marcha), contadores y «a pulso».
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import { Polvo } from "../../piezas/kit/Efectos";
import { Camara, Svg, golpe, Sala, EnPared, Txt, Barra, Cruz, Z, COL, EL, PAD, S, type P } from "./comun";
import { estirada, pulso, piesDe } from "./posturas";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TOPE = 470, CAE = 980; // presa de ella (arriba) y presa de la que se suelta él
export const IMPACTO = 13;

/** Él cayendo de espaldas a la colchoneta desde la presa CAE (k = fotogramas desde que se suelta). */
export const Cae: React.FC<{ k: number }> = ({ k }) => {
  const p0 = pulso(CAE), yFin = PAD - 36;
  if (k < IMPACTO) {
    const t = k / IMPACTO, y = p0.hy + (yFin - 60 - p0.hy) * t * t, x = p0.hx - 60 * t;
    return <Escalador quien="joe" aspecto={EL} cuerpo={{ torso: 62, grosor: 1.18 }} x={x} y={y} s={S} rot={-28 * t} pose="cayendo" cara="miedo" pies="#3A3F4B" />;
  }
  const r = Math.min(1, (k - IMPACTO) / 6);
  return <Escalador quien="joe" aspecto={EL} cuerpo={{ torso: 62, grosor: 1.18 }} x={p0.hx - 100} y={yFin} s={S} pose="cayendo" poseB="tumbado" t={r} cara="cerrados" pies="#3A3F4B" />;
};
/** Ella arriba, tocando la última presa. */
export const Arriba: React.FC<{ k?: number }> = ({ k = 0 }) => <EnPared quien="ella" p={estirada(TOPE, Math.min(1, k / 20))} cara="alivio" />;

export const Caida: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), k = f + 4; // ya en el aire en el fotograma 0
  return (
    <Camara d={d} empuje={0.06} entrada={false} sacudida={0} foco="50% 60%">
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${golpe(k, IMPACTO, 18)}px)` }}>
        <Svg><Z z={1.3} cx={600} cy={1000} ty={1080}>
          <Sala presas={[TOPE, 700, CAE]} pies={piesDe(TOPE)} hundido={k >= IMPACTO ? 10 : 0} />
          <Arriba k={f} />
          <Cae k={k} />
          <Polvo x={500} k={k - IMPACTO} suelo={PAD} />
        </Z></Svg>
      </div>
    </Camara>
  );
};

/** Contadores de dominadas: 14 (él, en la colchoneta) y luego 3 (ella, arriba). */
export const Contadores: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), t3 = pal("tres") ?? 18;
  const a = interpolate(f, [0, 8], [0, 1], cl), b = interpolate(f, [t3, t3 + 8], [0, 1], cl);
  return (
    <Camara d={d} empuje={0.04} entrada={false}>
      <Svg><Z z={1.3} cx={600} cy={1000} ty={1080}>
        <Sala presas={[TOPE, 700, CAE]} pies={piesDe(TOPE)} hundido={10} />
        <Arriba k={20 + f} />
        <Cae k={40} />
        <g opacity={a}><Txt x={430} y={1340} t="14" tam={150} col={COL.rojo} /><Txt x={430} y={1395} t="DOMINADAS" tam={40} /></g>
        <g opacity={b}><Txt x={420} y={640} t="3" tam={150} col={COL.verde} /><Txt x={420} y={695} t="DOMINADAS" tam={40} /></g>
      </Z></Svg>
    </Camara>
  );
};

/** ◀◀ y él a pulso: brazos doblados, pies colgando, barra roja de brazos que se llena. */
export const Pulso: React.FC<P & { trampa?: boolean }> = ({ d, trampa }) => {
  const f = useCurrentFrame(), sube = (Math.sin(f / 7) + 1) / 2, rew = !trampa && f < 14;
  const y = 900, p = pulso(y, Math.sin(f / 5) * 10, sube);
  const v = trampa ? 0.92 : interpolate(f, [10, d * 0.8], [0.25, 0.95], cl);
  const z = trampa ? interpolate(f, [0, 20], [1, 1.2], cl) : 1;
  return (
    <Camara d={d} empuje={0.05} entrada={false}>
      <Svg>
        <Z z={1.9 * z} cx={p.hx + 20} cy={trampa ? p.hy + 60 : p.hy - 40}>
          <Sala presas={[y, 640]} pies={[1180, 1300]} />
          <EnPared quien="el" p={p} cara="esfuerzo" />
          {!trampa && <Barra x={p.hx - 90} y={p.hy - 250} w={130} v={v} col={COL.rojo} t="BRAZOS" />}
          {trampa && <><Cruz x={p.hx + 6} y={p.hy + 175} k={(f - 6) / 6} /><Txt x={p.hx - 10} y={p.hy + 260} t="PIES SIN USAR" tam={40} col={COL.rojo} o={interpolate(f, [8, 14], [0, 1], cl)} /></>}
        </Z>
        {!trampa && <Txt x={540} y={1450} t="TODO CON LOS BRAZOS" tam={62} col={COL.rojo} o={interpolate(f, [16, 24], [0, 1], cl)} />}
        {rew && <Txt x={540} y={760} t="◀◀" tam={200} o={1 - f / 14} />}
      </Svg>
    </Camara>
  );
};
export const Trampa: React.FC<P> = (p) => <Pulso {...p} trampa />;
