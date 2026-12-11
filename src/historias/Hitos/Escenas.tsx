// E104 · escenas. Mapa del mundo (x): mirador con torres de selfi y barranco a la izquierda (−900…−300); bifurcación en x≈1500
// (hito bueno a la izquierda del cruce, torre de selfi en el ramal); fila de hitos 1900–3100; pared del sector en 3500.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, Easing } from "remotion";
import { Chip, Bocadillo, Agarre } from "../../piezas/kit";
import { Paisaje, Hito, Gnomo, Lagartija, Andando, Mundo, Cruz, SUELO, IKER, NEREA, Rotulo, VERDE, AMA, ROJO, T, F, cl, ease, lerp, type P } from "./comun";

const BUENO = 1420, TORRE = 1650, FILA = [1900, 2300, 2700, 3100], PARED = 3500, BORDE = -320;
const Senda: React.FC = () => (
  <g fill="none" strokeLinecap="round">
    {/* senda principal: de la izquierda a la pared del sector, pasando por el hito bueno */}
    <path d={`M200 ${SUELO(200) + 30} Q900 ${SUELO(900) + 60} ${BUENO} ${SUELO(BUENO) + 34} T${PARED} ${SUELO(PARED) + 30}`} stroke="#DDD4C4" strokeWidth={52} opacity={1} />
    {/* ramal falso: del cruce hacia el mirador (atrás, a la izquierda) */}
    <path d={`M${BUENO + 60} ${SUELO(BUENO) + 60} Q${TORRE} ${SUELO(TORRE) + 120} ${TORRE + 120} ${SUELO(TORRE) + 210}`} stroke="#DDD4C4" strokeWidth={34} opacity={0.85} strokeDasharray="60 30" />
  </g>
);
const Pared: React.FC<{ noche?: number }> = ({ noche = 0 }) => (
  <g>
    <path d={`M${PARED} ${SUELO(PARED) + 20} L${PARED + 60} 300 L${PARED + 1400} 200 L${PARED + 1400} 2600 L${PARED} 2600 Z`} fill={noche ? "#4B4A55" : "#C7A27A"} stroke={T} strokeWidth={8} />
    {[0, 1, 2].map((i) => <path key={i} d={`M${PARED + 120 + i * 260} ${SUELO(PARED)} L${PARED + 160 + i * 260} 380`} stroke={noche ? "#3A3944" : "#A9845C"} strokeWidth={10} />)}
  </g>
);
/** Barranco del mirador: el suelo se corta en BORDE y cae. */
const Barranco: React.FC = () => (
  <g>
    <path d={`M${BORDE} ${SUELO(BORDE) - 30} L${BORDE} 2600 L-3000 2600 L-3000 ${SUELO(BORDE) - 30} Z`} fill="url(#h-cielo)" />
    <path d={`M-3000 ${SUELO(BORDE) + 520} Q-1800 ${SUELO(BORDE) + 470} ${BORDE - 200} ${SUELO(BORDE) + 560} L${BORDE - 200} 2600 L-3000 2600 Z`} fill="#6F8A6A" opacity={0.85} />
    <path d={`M${BORDE} ${SUELO(BORDE) - 4} L${BORDE - 40} ${SUELO(BORDE) + 300} L${BORDE - 110} ${SUELO(BORDE) + 700} L${BORDE - 60} 2600`} stroke="#5A6470" strokeWidth={26} fill="none" />
    <path d={`M${BORDE} ${SUELO(BORDE) - 6} L${BORDE - 30} ${SUELO(BORDE) + 260} L${BORDE + 10} ${SUELO(BORDE) + 520} L${BORDE - 40} 2600 L${BORDE + 200} 2600 L${BORDE + 200} ${SUELO(BORDE) + 20} Z`} fill="#8F8678" stroke="#5E564B" strokeWidth={8} />
  </g>
);
const TORRES_MIRADOR = [-260, -170, -90, 0, 80, 170, 260];
const Base: React.FC<{ cx: number; noche?: number; children?: React.ReactNode; torres?: boolean; puerta?: number }> = ({ cx, noche = 0, children, torres = true, puerta = 0 }) => (
  <>
    <Paisaje cx={cx} noche={noche} />
    <Barranco />
    <Senda />
    <Pared noche={noche} />
    {TORRES_MIRADOR.map((x, i) => <Hito key={i} x={x} torre s={0.9 + (i % 3) * 0.12} />)}
    <Hito x={BUENO} />
    {puerta > 0 && <g opacity={puerta}><path d={`M${BUENO - 14} ${SUELO(BUENO) - 2} v-26 q14 -14 28 0 v26 Z`} fill="#6B4425" stroke={T} strokeWidth={4} /><circle cx={BUENO + 8} cy={SUELO(BUENO) - 14} r={3} fill={AMA} /></g>}
    {torres && <Hito x={TORRE} torre s={1.3} />}
    {FILA.map((x) => <Hito key={x} x={x} s={0.95} />)}
    {children}
  </>
);

// 1 · Gancho: la bifurcación; el gnomo, sentado junto al hito bueno como si fuera su casa (con puertecita).
export const HGancho: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), z = interpolate(f, [0, d], [2.45, 2.6], cl);
  return (
    <AbsoluteFill>
      <Mundo cx={1480} cy={SUELO(1480) - 80} z={z}><Base cx={1530} puerta={1}><Gnomo x={BUENO - 90} pose="sentado" s={1.1} /></Base></Mundo>
      <Rotulo t="¿CUÁL SIGUES?" top={1460} k={20} c={AMA} tam={110} />
    </AbsoluteFill>
  );
};

// 2 · «Es un hito. Te lleva al sector… o te pierde. ¿Cuál seguirías?»: llegan Iker y Nerea y dudan entre los dos.
export const HDuda: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fQ = pal("cuál") ?? Math.round(d * 0.6), u = ease(f / (d * 0.5));
  const xI = lerp(800, 1180, u), xN = lerp(680, 1060, u), anda = u < 1;
  const k1 = interpolate(f, [fQ - 4, fQ + 4], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Mundo cx={1330} cy={SUELO(1330) - 200} z={1.45}>
        <Base cx={1440}>
          <Gnomo x={BUENO - 90} pose="sentado" s={1.1} />
          <Andando x={xN} aspecto={NEREA} quien="simon" paso={f * 0.38} quieto={!anda} />
          <Andando x={xI} aspecto={IKER} quien="joe" paso={f * 0.38 + 1.4} quieto={!anda} cara={anda ? "normal" : "serio"} />
          {k1 > 0 && [BUENO, TORRE].map((x, i) => <circle key={i} cx={x} cy={SUELO(x) - 60} r={120} fill="none" stroke={AMA} strokeWidth={12} strokeDasharray="30 20" opacity={k1} />)}
        </Base>
      </Mundo>
      {!anda && <Bocadillo x={560} y={700} texto="¿?" s={interpolate(f, [d * 0.5, d * 0.5 + 6], [0, 1], cl)} />}
    </AbsoluteFill>
  );
};

// 3 · «Saber leerlos te puede ahorrar horas perdido»: dan vueltas, el sol cruza el cielo.
export const HPromesa: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), u = f / d, ang = u * Math.PI * 2;
  const xI = 1250 + Math.cos(ang) * 260, xN = 1120 + Math.cos(ang + 0.6) * 240, mir = Math.sin(ang) > 0 ? -1 : 1;
  return (
    <AbsoluteFill>
      <Mundo cx={1200} cy={SUELO(1200) - 220} z={1.35}>
        <Base cx={1300}>
          <circle cx={lerp(600, 2000, u)} cy={500 - Math.sin(u * Math.PI) * 260} r={60} fill="#FFD66B" />
          <Andando x={xN} aspecto={NEREA} quien="simon" paso={f * 0.5} mira={mir as 1 | -1} cara="miedo" />
          <Andando x={xI} aspecto={IKER} quien="joe" paso={f * 0.5 + 1} mira={mir as 1 | -1} cara="miedo" />
        </Base>
      </Mundo>
      <Rotulo t="HORAS PERDIDO" top={1460} k={f - 2} c="#fff" tam={96} />
    </AbsoluteFill>
  );
};

// 4 · «Los hitos son señales de piedra… como migas de pan»: siguen la fila hasta el sector; cada hito se ilumina.
export const HMigas: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), u = interpolate(f, [0, d], [0, 1], cl), xI = lerp(1300, 3300, u), xN = xI - 120, cx = xI + 80;
  return (
    <AbsoluteFill>
      <Mundo cx={cx} cy={SUELO(cx) - 180} z={1.5}>
        <Base cx={cx}>
          <path d={`M${BUENO} ${SUELO(BUENO) - 60} ${FILA.map((x) => `L${x} ${SUELO(x) - 60}`).join(" ")} L${PARED - 40} ${SUELO(PARED) - 60}`} stroke={VERDE} strokeWidth={10} strokeDasharray="4 30" strokeLinecap="round" fill="none" opacity={0.9} />
          {[BUENO, ...FILA].map((x) => xI > x - 60 && <circle key={x} cx={x} cy={SUELO(x) - 55} r={90} fill={VERDE} opacity={0.18} />)}
          <Andando x={xN} aspecto={NEREA} quien="simon" paso={f * 0.42} croquis />
          <Andando x={xI} aspecto={IKER} quien="joe" paso={f * 0.42 + 1.4} />
        </Base>
      </Mundo>
      <Rotulo t="COMO MIGAS DE PAN" top={1460} k={f - Math.round(d * 0.55)} c={VERDE} tam={86} />
    </AbsoluteFill>
  );
};

// 5 · «Pero hay una trampa»: corte seco al gnomo haciéndose un selfi con su torre (flash).
export const HTrampa: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), flash = f > d * 0.45 && f < d * 0.45 + 3;
  return (
    <AbsoluteFill>
      <Mundo cx={TORRE - 40} cy={SUELO(TORRE) - 130} z={3.4}><Base cx={TORRE}><Gnomo x={TORRE - 70} pose="selfi" t={f} s={1.1} /></Base></Mundo>
      {flash && <AbsoluteFill style={{ background: "#fff", opacity: 0.8 }} />}
      <Rotulo t="LA TRAMPA" top={1460} k={f + 4} c={ROJO} tam={110} />
    </AbsoluteFill>
  );
};

// 6 · «¿Quién ha hecho el otro? Alguien, para la foto»: el gnomo sube la última piedra a su torre; ellos la siguen y acaban
//     al borde del barranco del mirador (lleno de torres).
export const HFoto: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), a = d * 0.35, u = interpolate(f, [a, d - 4], [0, 1], cl);
  const piedra = interpolate(f, [4, a - 4], [0, 1], cl);
  const xI = lerp(1500, BORDE + 70, ease(u)), xN = xI + 110, cx = f < a ? TORRE - 40 : lerp(TORRE, BORDE + 60, ease(u));
  const llega = u >= 0.98;
  return (
    <AbsoluteFill>
      <Mundo cx={cx} cy={SUELO(cx) - 170} z={f < a ? 2.8 : 1.55}>
        <Base cx={cx} torres>
          {f < a && <Hito x={TORRE} torre s={1.3} extra={piedra} />}
          <Gnomo x={TORRE - 80} pose={f < a ? "carga" : "selfi"} s={1.1} t={f} />
          {f >= a && <><Andando x={xN} aspecto={NEREA} quien="simon" paso={f * 0.45} mira={-1} quieto={llega} cara={llega ? "miedo" : "normal"} /><Andando x={xI} aspecto={IKER} quien="joe" paso={f * 0.45 + 1.4} mira={-1} quieto={llega} cara={llega ? "miedo" : "normal"} /></>}
        </Base>
      </Mundo>
      <Rotulo t="PARA LA FOTO" top={1460} k={f - 6} c={AMA} tam={96} />
      {llega && <Rotulo t="¡ALTO!" top={560} k={f - d + 4} c={ROJO} tam={120} />}
    </AbsoluteFill>
  );
};

// 7 · «Y en lugares como el Teide… debajo de cada piedra que mueves puede haber un animal viviendo»: cartel de parque
//     nacional; el gnomo levanta una piedra para su torre y debajo había una lagartija, que le mira mal.
export const HTeide: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("animal") ?? Math.round(d * 0.6), alza = interpolate(f, [fA - 14, fA - 2], [0, 1], { ...cl, easing: Easing.out(Easing.cubic) });
  const X = 600, y = SUELO(X);
  return (
    <AbsoluteFill>
      <Mundo cx={X - 60} cy={y - 150} z={2.3}>
        <Base cx={X} torres={false}>
          <g transform={`translate(${X - 230} ${y}) scale(0.8)`}><rect x={-8} y={-200} width={16} height={200} fill="#6B4425" /><rect x={-120} y={-260} width={240} height={90} rx={10} fill="#5B4A2E" stroke={T} strokeWidth={6} /><text x={0} y={-226} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={26} fill="#F2E6C8">PARQUE NACIONAL</text><text x={0} y={-192} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={30} fill="#F2E6C8">DEL TEIDE</text></g>
          <Lagartija x={X + 40} y={y - 10} s={0.9} t={f} enfado={f > fA} />
          <ellipse cx={X + 40} cy={y - 26 - alza * 150} rx={70} ry={34} fill="#9C948A" stroke={T} strokeWidth={6} />
          <Gnomo x={X - 80} pose={alza > 0.5 ? "carga" : "pie"} s={1.0} />
        </Base>
      </Mundo>
      <Rotulo t="ECOSISTEMA FRÁGIL" top={1460} k={f - 4} c={AMA} tam={86} />
    </AbsoluteFill>
  );
};

// 8 · «El bueno es el que sigue la ruta: comprueba con tu croquis… Y si dudas, vuelve al último punto»: vuelven al cruce,
//     el croquis enseña la ruta por el hito bueno (verde) y el gnomo devuelve la piedra a la lagartija.
export const HBueno: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fV = pal("vuelve") ?? Math.round(d * 0.6), u = ease(f / (d * 0.35));
  const xN = lerp(1000, 1260, u), xI = xN + 110, verde = interpolate(f, [d * 0.3, d * 0.42], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Mundo cx={1380} cy={SUELO(1380) - 170} z={1.7}>
        <Base cx={1420}>
          <Hito x={BUENO} marca={verde} />
          <Andando x={xN} aspecto={NEREA} quien="simon" paso={f * 0.42} quieto={u >= 1} croquis />
          <Andando x={xI} aspecto={IKER} quien="joe" paso={f * 0.42 + 1.4} quieto={u >= 1} />
          {f >= fV && <path d={`M${xI + 60} ${SUELO(xI) - 300} Q${(xI + BUENO) / 2} ${SUELO(xI) - 420} ${BUENO + 40} ${SUELO(BUENO) - 180}`} stroke={VERDE} strokeWidth={14} fill="none" strokeDasharray="30 18" />}
        </Base>
      </Mundo>
      {/* croquis en grande: la ruta pasa por el hito del cruce */}
      <div style={{ position: "absolute", left: 700, top: 400, width: 300, height: 370, background: "#F7F4EE", border: `8px solid ${T}`, borderRadius: 18, transform: `rotate(4deg) scale(${interpolate(f, [d * 0.2, d * 0.3], [0, 1], cl)})` }}>
        <svg viewBox="0 0 360 440" width={284} height={354}><path d="M60 400 Q120 300 150 260 T260 80" stroke={ROJO} strokeWidth={10} fill="none" /><path d="M150 260 L270 330" stroke="#999" strokeWidth={6} strokeDasharray="12 10" /><circle cx={150} cy={260} r={16} fill={VERDE} stroke={T} strokeWidth={5} /><text x={30} y={50} fontFamily={F} fontWeight={900} fontSize={34} fill={T}>CROQUIS</text><text x={200} y={70} fontFamily={F} fontWeight={800} fontSize={26} fill={T}>SECTOR</text></svg>
      </div>
      <Rotulo t="SIGUE LA RUTA" top={1460} k={f - Math.round(d * 0.32)} c={VERDE} tam={96} />
      <Rotulo t="SI DUDAS, VUELVE" top={1580} k={f - fV} c="#fff" tam={70} />
    </AbsoluteFill>
  );
};

// 9 · «Así que no construyas tus propias torres y no modifiques los hitos»: mano que añade una piedra (✗) y el gnomo
//     desmonta su torre con pena.
export const HRegla: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), m = d * 0.5, ex = interpolate(f, [4, m - 6], [0, 1], cl), caida = interpolate(f, [m, d - 6], [0, 1], cl);
  return (
    <AbsoluteFill>
      <Mundo cx={f < m ? BUENO : TORRE} cy={SUELO(BUENO) - 120} z={2.6}>
        <Base cx={BUENO} torres={f >= m ? false : true}>
          {f < m ? <><Hito x={BUENO} extra={ex} /><Agarre x={BUENO + 70} y={SUELO(BUENO) - 150 - 70 * (1 - ex)} s={0.55} rot={-130} cierra={0.6} piel={NEREA.piel as string} pielS={(NEREA as any).pielSombra} manga={NEREA.chaqueta as string} /><Cruz x={BUENO} y={SUELO(BUENO) - 60} k={(f - m * 0.7) / 4} /></>
            : <><Hito x={TORRE} torre s={1.3} caida={caida} /><Gnomo x={TORRE - 80} pose="pena" s={1.1} /></>}
        </Base>
      </Mundo>
      <Rotulo t={f < m ? "NO LOS MODIFIQUES" : "NI HAGAS EL TUYO"} top={1460} k={f < m ? f - 2 : f - m} c={AMA} tam={90} />
    </AbsoluteFill>
  );
};

// 10 · «Porque cuando bajes de la vía de noche…»: de noche, bajan con frontales de hito en hito hacia la izquierda.
export const HNoche: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), u = interpolate(f, [0, d], [0, 1], cl), xI = lerp(3200, 2100, u), xN = xI + 120, cx = xI - 100;
  return (
    <AbsoluteFill>
      <Mundo cx={cx} cy={SUELO(cx) - 190} z={1.6}>
        <Base cx={cx} noche={1} torres={false}>
          {FILA.map((x) => Math.abs(x - xI) < 500 && <circle key={x} cx={x} cy={SUELO(x) - 55} r={80} fill="#FFF3C4" opacity={0.35 * (1 - Math.abs(x - xI) / 500)} />)}
          <Andando x={xI} aspecto={IKER} quien="joe" paso={f * 0.4} mira={-1} frontal />
          <Andando x={xN} aspecto={NEREA} quien="simon" paso={f * 0.4 + 1.4} mira={-1} frontal />
        </Base>
      </Mundo>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 60%, rgba(0,0,0,0) 30%, rgba(0,0,10,.55) 85%)" }} />
    </AbsoluteFill>
  );
};

// 11 · Cierre: el gnomo, otra vez sentado en su «casa», saluda; CTA.
export const HCierre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Mundo cx={1460} cy={SUELO(1460) - 90} z={2.8}><Base cx={1480} torres={false} puerta={1}><Gnomo x={BUENO - 90} pose="saluda" t={f} s={1.1} /></Base></Mundo>
      <Chip texto="Mándaselo a quien hace" tam={56} k={interpolate(f, [2, 10], [0, 1], cl)} top={1480} />
      <Chip texto="torres de piedras en cada excursión" tam={56} k={interpolate(f, [4, 12], [0, 1], cl)} top={1580} />
      {void d}{void T}
    </AbsoluteFill>
  );
};
