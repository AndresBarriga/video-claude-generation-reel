// Gancho (caída en marcha), contadores y «a pulso».
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import { Polvo } from "../../piezas/kit/Efectos";
import { Camara, Svg, golpe, Sala, EnPared, Txt, Barra, Cruz, Z, COL, EL, ELLA, PAD, S, CUERPO_EL, CUERPO_ELLA, ik2, type P } from "./comun";
import { estirada, pulso, piesDe, pulsoPies } from "./posturas";
import { pared, type Postura } from "./comun";

const cl = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TOPE = 470, CAE = 980; // presa de ella (arriba) y presa de la que se suelta él
export const IMPACTO = 13;

/** Él cayendo de espaldas a la colchoneta desde la presa CAE (k = fotogramas desde que se suelta). */
export const Cae: React.FC<{ k: number }> = ({ k }) => {
  const p0 = pulso(CAE), yFin = PAD - 36;
  if (k < IMPACTO) {
    const t = k / IMPACTO, y = p0.hy + (yFin - 60 - p0.hy) * t * t, x = p0.hx - 60 * t;
    return <Escalador quien="joe" aspecto={EL} cuerpo={CUERPO_EL} x={x} y={y} s={S} rot={-28 * t} pose="cayendo" cara="miedo" pies="#3A3F4B" />;
  }
  const r = Math.min(1, (k - IMPACTO) / 6);
  return <Escalador quien="joe" aspecto={EL} cuerpo={CUERPO_EL} x={p0.hx - 100} y={yFin} s={S} pose="cayendo" poseB="tumbado" t={r} cara="cerrados" pies="#3A3F4B" />;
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

/** Multipresa de madera (contrachapado) con regletas de campus a la izquierda (él) y un canto liso a la derecha (ella). */
const BARRA = 600, RUNG = [BARRA + 150, BARRA + 75, BARRA];
const Multipresa: React.FC = () => (
  <g>
    <rect x={150} y={BARRA - 70} width={780} height={300} rx={14} fill="#C9935A" stroke={COL.tinta} strokeWidth={8} />
    {RUNG.map((y, i) => <rect key={i} x={230} y={y - 8} width={220} height={22} rx={6} fill="#E7C08A" stroke={COL.tinta} strokeWidth={5} />)}
    <rect x={600} y={BARRA - 8} width={250} height={22} rx={6} fill="#E7C08A" stroke={COL.tinta} strokeWidth={5} />
    <path d={`M150 ${BARRA - 70} V${BARRA - 400} M930 ${BARRA - 70} V${BARRA - 400}`} stroke="#7A5A3A" strokeWidth={14} />
  </g>
);
/** Colgado de dos manos (mA, mB) con la cadera en (hx, hy): brazos por IK, piernas colgando. */
const Colgado: React.FC<{ quien: "el" | "ella"; hx: number; hy: number; mA: [number, number]; mB: [number, number]; cara: any; sw?: number; rodillas?: number }> = ({ quien, hx, hy, mA, mB, cara, sw = 0, rodillas = 0 }) => {
  const sh = { x: hx, y: hy - 88 * S }, k = quien === "el" ? 1 : 0.94;
  const brazoA = ik2(sh.x, sh.y, mA[0], mA[1], 52 * k, 50 * k, S, -1), brazoB = ik2(sh.x, sh.y, mB[0], mB[1], 52 * k, 50 * k, S, -1);
  return <Escalador quien={quien === "el" ? "joe" : "simon"} aspecto={quien === "el" ? EL : ELLA} cuerpo={{ ...(quien === "el" ? CUERPO_EL : CUERPO_ELLA), brazos: k }} x={hx} y={hy} s={S} cara={cara} pies="#3A3F4B" bolsa="#E0A526"
    angulos={{ torso: 0, cabeza: -10, brazoA, brazoB, piernaA: [8 + sw + rodillas * 30, -4 + sw - rodillas * 50], piernaB: [-6 + sw + rodillas * 24, -10 + sw - rodillas * 46] }} />;
};
/** Hip y colgado: up 0 = brazos estirados, 1 = barbilla sobre la regleta. */
const yDe = (mano: number, up: number) => mano + 250 - up * 120;
/** «Ella hace tres. ¿Quién escala mejor?»: él, un par de lances de campus y dominadas a toda velocidad (contador 1→14);
 *  ella al lado, delgada, tres dominadas apretando los dientes (1→3). Los contadores suben con cada repetición. */
export const Contadores: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), xE = 340, xA = 725;
  // él: campus (manos alternas subiendo regletas) y luego dominadas
  const ya = interpolate(f, [2, 6], [RUNG[0], RUNG[1]], cl), yb = interpolate(f, [7, 11], [RUNG[0], RUNG[2]], cl), ya2 = f > 12 ? interpolate(f, [12, 15], [RUNG[1], RUNG[2]], cl) : ya;
  const f0 = 16, per = Math.max(3, Math.floor((d - f0 - 8) / 14)), g = f - f0, nE = g < 0 ? 0 : Math.min(14, Math.floor(g / per) + 1);
  const upE = g < 0 ? 0.35 : nE >= 14 && g >= 14 * per ? 0 : Math.sin(Math.PI * ((g % per) / per));
  const mE = (Math.min(ya2, yb) + Math.max(ya2, yb)) / 2;
  const hyE = g < 0 ? yDe(mE, 0.3) : yDe(RUNG[2], upE);
  // ella: tres repeticiones lentas; la tercera, temblando
  const reps = [[0.1, 0.32], [0.38, 0.62], [0.66, 0.98]].map(([a, b]) => [a * d, b * d]);
  let upA = 0, nA = 0, tiem = 0;
  reps.forEach(([a, b], i) => { if (f >= a) { const u = Math.min(1, (f - a) / (b - a)); upA = Math.max(upA, i < 2 ? Math.sin(Math.PI * u) : Math.sin(Math.PI * Math.min(1, u * 1.15)) * 0.92); if (u > 0.5) nA = i + 1; if (i === 2 && u < 0.9) tiem = Math.sin(f * 2.4) * 4; } });
  const pop = (n: number, t: number) => 1 + 0.25 * Math.max(0, 1 - t / 4);
  return (
    <Camara d={d} empuje={0.03} entrada={false}>
      <Svg><Z z={1.5} cx={535} cy={800} ty={880}>
        <Sala hundido={0} />
        <Multipresa />
        <Colgado quien="el" hx={xE} hy={hyE} mA={[xE - 10, f < 16 ? ya2 : RUNG[2]]} mB={[xE + 14, f < 16 ? yb : RUNG[2]]} cara="esfuerzo" sw={Math.sin(f / 3) * 4} />
        <Colgado quien="ella" hx={xA + tiem} hy={yDe(BARRA, upA)} mA={[xA - 12, BARRA]} mB={[xA + 12, BARRA]} cara="esfuerzo" rodillas={0.5} />
        {nE > 0 && <g transform={`translate(${xE} 1190) scale(${pop(nE, g % per)})`}><Txt x={0} y={0} t={String(nE)} tam={170} col={COL.rojo} /><Txt x={0} y={60} t="DOMINADAS" tam={42} /></g>}
        {nA > 0 && <g transform={`translate(${xA} 1190)`}><Txt x={0} y={0} t={String(nA)} tam={170} col={COL.verde} /><Txt x={0} y={60} t="DOMINADAS" tam={42} /></g>}
      </Z></Svg>
    </Camara>
  );
};

/** «Al principio las presas son buenas: subes a pulso»: él sube tres movimientos SOLO de brazos (pies colgando, balanceando)
 *  por cantos grandes y acaba con una dominada en el último. La barra BRAZOS se llena con cada movimiento. */
const JUGS = [1040, 930, 820, 710];
export const Pulso: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), rew = f < 14, u = f / d;
  const ease = (a: number, b: number) => { const t = Math.max(0, Math.min(1, (u - a) / (b - a))); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  // mano A: 0→1 (930), luego 2→3 (710); mano B: 0→2 (820)
  const m1 = ease(0.08, 0.22), m2 = ease(0.28, 0.42), m3 = ease(0.48, 0.62);
  const yA = m3 > 0 ? JUGS[1] + (JUGS[3] - JUGS[1]) * m3 : JUGS[0] + (JUGS[1] - JUGS[0]) * m1;
  const yB = JUGS[0] + (JUGS[2] - JUGS[0]) * m2;
  const lanceA = Math.sin(Math.PI * (m3 > 0 && m3 < 1 ? m3 : m1 > 0 && m1 < 1 ? m1 : 0)), lanceB = Math.sin(Math.PI * (m2 > 0 && m2 < 1 ? m2 : 0));
  // al final: la mano B se junta en el canto de arriba y hace una dominada
  const junta = ease(0.66, 0.74), yB2 = yB + (JUGS[3] - yB) * junta;
  const dom = u > 0.76 ? Math.sin(Math.PI * Math.min(1, (u - 0.76) / 0.2)) : 0;
  const bloq = Math.max(lanceA, lanceB); // al lanzar una mano, la otra bloquea y el cuerpo sube
  const yMed = (yA + yB2) / 2, yBaja = Math.max(yA, yB2);
  const hy = yBaja + 175 - bloq * 55 - dom * 120, hx = pared(yMed) - 66;
  const p: Postura = { hx, hy, torso: -14, manoA: [pared(yA) - 10 - lanceA * 30, yA], manoB: [pared(yB2) - 14 - lanceB * 30, yB2], cuelga: Math.sin(f / 4.5) * 16 };
  const v = Math.min(0.97, 0.25 + 0.18 * (m1 + m2 + m3) + 0.2 * junta);
  const cy = interpolate(u, [0, 1], [JUGS[0] + 60, JUGS[3] + 110], cl);
  return (
    <Camara d={d} empuje={0.03} entrada={false}>
      <Svg>
        <Z z={1.7} cx={pared(cy) - 90} cy={cy}>
          <Sala presas={JUGS} pies={[1300, 1420]} r={44} />
          <EnPared quien="el" p={p} cara="esfuerzo" />
          <Barra x={hx - 120} y={hy - 300} w={140} v={v} col={COL.rojo} t="BRAZOS" />
        </Z>
        <Txt x={540} y={1460} t="TODO CON LOS BRAZOS" tam={62} col={COL.rojo} o={interpolate(f, [16, 24], [0, 1], cl)} />
        {rew && <Txt x={540} y={760} t="◀◀" tam={200} o={1 - f / 14} />}
      </Svg>
    </Camara>
  );
};
/** «Y funciona. Ese es el problema.»: los pies están puestos, pero apenas cargan (cadera lejos, brazos doblados). */
export const Trampa: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), y = 900, p = pulsoPies(y), z = interpolate(f, [0, 20], [1.7, 2.0], cl);
  void d;
  return (
    <Camara d={d} empuje={0.04} entrada={false}>
      <Svg>
        <Z z={z} cx={p.hx + 20} cy={p.hy + 80}>
          <Sala presas={[y, 640]} pies={[y + 300, y + 318]} r={44} />
          <EnPared quien="el" p={p} cara="esfuerzo" />
          <Barra x={p.hx - 60} y={p.pieA![1] + 70} w={120} v={interpolate(f, [6, 16], [0, 0.18], cl)} col="#9AA3AD" />
        </Z>
        <Txt x={540} y={1450} t="PIES A MEDIAS" tam={70} col={COL.rojo} o={interpolate(f, [8, 14], [0, 1], cl)} />
        <Txt x={540} y={1540} t="CONFÍA EN SUS BRAZOS" tam={56} col={COL.rojo} o={interpolate(f, [2, 8], [0, 1], cl)} />
      </Svg>
    </Camara>
  );
};
