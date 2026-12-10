// E103 · del gato a la pared. El mismo rocódromo cálido de la escena del gato (colchoneta oscura, magnesio, luces cálidas):
// ahora se ve el muro. TÚ (pelirrojo, sudadera gris) tantea y carga los brazos; LA BUENA (melena canosa, camiseta morada)
// pone el pie a la primera. El gato pasea por la colchoneta (a escala real). Top-rope: cuerda desde arriba al nudo del arnés.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { crearVia, PERFILES, Plano, Persona, Soga, Chip, nudo, accEscalar, POSE, mano, type Via, type Angulos } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";
import { TU, SIETE, POSE_TU, POSE_7C, pie, Mitades, Barra, Rotulo, T, F, ROJO, VERDE, AMA, cl } from "../Sietec/comun";
import { porChapas } from "../../piezas/kit/Cuerda";
import type { Aspecto } from "../../piezas/Rasgos";
/** El que escala bien: chico, sin casco (rocódromo), pelo oscuro corto, camiseta morada (el mismo que se ve de espaldas). */
const BUENA: Aspecto = { ...SIETE, casco: null, pelo: "#2A1C14", peinado: "corto", piel: "#D6A27A", pielSombra: "#B07D57", chaqueta: "#5B3F86", chaquetaSombra: "#432E64" } as Aspecto;
import { Gato } from "./gato";
import { SalaLimpia } from "./SalaLimpia";
import type { P } from "./Huellas";
import { EscenaFrente, posBien, posTu, finBien } from "./Coreo";
import { CHICO, TU_E } from "./Espalda";

export const VIA: Via = crearVia({ perfil: PERFILES.vertical, metros: [2.3, 3.5, 4.7, 5.9, 7.1], presas: [] }); // de primero: chapas lejos de pies y manos (cadera ~4,5 m)
const ASEG = { x: 0, y: 0 }; void ASEG;
const Y = VIA.aM(4.5);

/** Gato a escala real (≈ 1/4 de una persona) andando por la colchoneta. */
const GatoSuelo: React.FC<{ x: number; t: number; v?: number }> = ({ x, t, v = 3.6 }) => {
  const xc = t * 30 * v; // avanza en su propio mundo; aquí solo se usa para el paso
  return <g transform={`translate(${x} ${VIA.suelo}) scale(0.24) translate(${-xc} ${-1290})`}><Gato xc={xc} suelo={1290} t={t} /></g>;
};
/** Presa justo bajo mano/pie (contacto real). */
const Presa: React.FC<{ x: number; y: number; c?: string; r?: number }> = ({ x, y, c = "#E8B828", r = 20 }) => (
  <ellipse cx={x + 8} cy={y + 6} rx={r} ry={r * 0.55} fill={c} stroke={T} strokeWidth={4} />
);
const Escalando: React.FC<{ y: number; ang: Angulos; holds?: Angulos; a: typeof TU; cara?: any; tiembla?: number; c?: string }> = ({ y, ang, holds, a, cara = "normal", tiembla = 0, c = "#E8B828" }) => {
  const h = holds ?? ang, p = VIA.cadera(y), n = nudo(p), mA = mano(h, "A"), mB = mano(h, "B"), pA = pie(h.piernaA), pB = pie(h.piernaB);
  return (
    <g>
      <Presa x={p.x + mA.x} y={p.y + mA.y} c={c} /><Presa x={p.x + mB.x} y={p.y + mB.y} c={c} />
      <Presa x={p.x + pA.x} y={p.y + pA.y + 8} r={16} c={c} /><Presa x={p.x + pB.x} y={p.y + pB.y + 8} r={16} c={c} />
      <Persona p={p} ang={ang} aspecto={a} cara={cara} tiembla={tiembla} />
      {/* de primero: la cuerda sube desde quien asegura (abajo, fuera de cuadro) por las chapas ya pasadas hasta el nudo */}
      <Soga pts={porChapas(VIA, { x: VIA.xF(VIA.suelo) + 360, y: VIA.suelo - 110 }, VIA.chapas.filter((cy) => cy > p.y - 20).length, { x: p.x + tiembla, y: p.y }, { comba: 40 })} />
    </g>
  );
};
const Muro: React.FC<{ y: number; z?: number; dy?: number; dx?: number; children?: React.ReactNode }> = ({ y, z = 1.2, dy = 60, dx = 100, children }) => (
  <Plano via={VIA} cx={VIA.cadera(y).x + dx} cy={y + dy} z={z} decorado="sala" cintas={false} mundo={<SalaLimpia xF={VIA.xF} suelo={VIA.suelo} cintas={VIA.chapas} />}>{children}</Plano>
);
const tantea = (base: Angulos, lift: number): Angulos => ({ ...base, piernaA: [base.piernaA[0] - 22 * lift, base.piernaA[1] - 34 * lift] });
const Clonc: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => k <= 0 || k > 10 ? null : (
  <text x={x} y={y - k * 3} fontFamily={F} fontWeight={900} fontSize={46} fill="#fff" stroke={T} strokeWidth={9} paintOrder="stroke" opacity={1 - k / 10}>¡CLONC!</text>
);

/** «Los buenos escaladores tienen algo en común con este gato»: seguimos la cuerda a la que el gato acaba de dar el zarpazo
 *  (aún se balancea; el gato, encima del volumen, la mira) y la cámara sube por ella hasta la escaladora buena. */
export const GGiro: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig();
  const s = interpolate(f, [6, d - 24], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const e = accEscalar(VIA, Y + 90, Y - 120, interpolate(f, [0, d], [0, 1], cl), 2);
  const xV = VIA.xF(VIA.suelo) + 250, topV = VIA.suelo - 86;
  const cy = interpolate(s, [0, 1], [VIA.suelo - 140, e.p.y + 120]), z = interpolate(s, [0, 1], [2.4, 1.15]);
  const cx = interpolate(s, [0, 1], [xV + 40, e.p.x + 110]);
  const n = nudo(e.p);
  return (
    <AbsoluteFill>
      <Plano via={VIA} cx={cx} cy={cy} z={z} decorado="sala" cintas={false} mundo={<SalaLimpia xF={VIA.xF} suelo={VIA.suelo} cintas={VIA.chapas} />}>
        <Escalando y={e.p.y} ang={e.ang} a={BUENA} c="#8FE0AE" />
        <path d={`M${xV - 70} ${VIA.suelo} L${xV - 50} ${topV} H${xV + 60} L${xV + 80} ${VIA.suelo} Z`} fill="#6A4A7A" stroke={T} strokeWidth={4} />
        <g transform={`translate(${xV} ${topV}) scale(0.24) translate(${-(f / fps) * 30 * 0.6} -1290)`}><Gato xc={(f / fps) * 30 * 0.6} suelo={1290} t={f / fps} /></g>
        {void n}
      </Plano>
      <Rotulo t="NO DESPERDICIAN NADA" top={1450} k={f - (d - 40)} c={AMA} tam={80} />
    </AbsoluteFill>
  );
};

/** IK de la pierna (muslo 66, pierna 64) hacia un punto relativo a la cadera; rodilla hacia la pared (+x). */
const ikPierna = (dx: number, dy: number): [number, number] => {
  const d = Math.min(Math.hypot(dx, dy), 129), th = Math.atan2(dx, dy) * 180 / Math.PI;
  const c = Math.acos(Math.max(-1, Math.min(1, (66 * 66 + d * d - 64 * 64) / (2 * 66 * d)))) * 180 / Math.PI;
  const a1 = th + c, kx = Math.sin(a1 * Math.PI / 180) * 66, ky = Math.cos(a1 * Math.PI / 180) * 66;
  return [a1, Math.atan2(dx - kx, dy - ky) * 180 / Math.PI];
};
const lerpP = (a: { x: number; y: number }, b: { x: number; y: number }, t: number) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
/** «Tú tanteas el pie tres veces. Ellos lo colocan a la primera»: pantalla partida, de espaldas a la pared, sin rótulos.
 *  Izquierda TÚ: el pie toca tres sitios que no son (deja la marca de goma), la cadera se hunde y tiembla.
 *  Derecha ÉL: cadera primero y luego cada apoyo, uno a uno, justo encima de su presa, sin corregir. */
export const GTantea: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fT = pal("tanteas") ?? 4, fP = pal("primera") ?? Math.round(d * 0.5);
  const tu = posTu(f, fT), bien = posBien(f, fP - 12, 16), cam = { x: 545, y: 870 };
  void d;
  return (
    <AbsoluteFill>
      <Mitades
        izq={<AbsoluteFill><EscenaFrente p={tu.p} a={TU_E} color="#FF8E7E" cam={cam} z={1.7} marcas={tu.marcas} /></AbsoluteFill>}
        der={<AbsoluteFill><EscenaFrente p={bien} a={CHICO} color="#8FE0AE" cam={cam} z={1.7} /></AbsoluteFill>}
      />
    </AbsoluteFill>
  );
};

/** Flecha de carga (mundo) hacia abajo. */
const Carga: React.FC<{ x: number; y: number; l: number; c: string }> = ({ x, y, l, c }) => l < 4 ? null : (
  <g>
    <path d={`M${x} ${y} V${y + l}`} stroke={T} strokeWidth={28} strokeLinecap="round" /><path d={`M${x} ${y} V${y + l}`} stroke={c} strokeWidth={16} strokeLinecap="round" />
    <path d={`M${x - 24} ${y + l - 20} L${x} ${y + l + 8} L${x + 24} ${y + l - 20}`} fill="none" stroke={T} strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" />
    <path d={`M${x - 24} ${y + l - 20} L${x} ${y + l + 8} L${x + 24} ${y + l - 20}`} fill="none" stroke={c} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
/** «Mientras tú buscas dónde ponerlo…»: TÚ con un pie en el aire; las flechas pasan a las manos; medidor de antebrazos. */
export const GCompensa: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("compensar.") ?? Math.round(d * 0.3), fB = pal("brazos.") ?? Math.round(d * 0.55), fA = pal("antebrazos") ?? Math.round(d * 0.8);
  const lift = 0.5 + 0.5 * Math.sin(f * 0.25), p = VIA.cadera(Y), mA = mano(POSE_TU, "A"), mB = mano(POSE_TU, "B"), pB = pie(POSE_TU.piernaB);
  const kM = interpolate(f, [fC - 6, fB + 6], [0, 1], cl), carga = interpolate(f, [0, fA + 10], [0.25, 0.95], cl);
  return (
    <AbsoluteFill>
      <Muro y={Y} z={1.55} dy={20} dx={40}>
        <Escalando y={Y} ang={tantea(POSE_TU, lift * 0.8)} holds={POSE_TU} a={TU} cara={carga > 0.7 ? "miedo" : "esfuerzo"} tiembla={carga > 0.7 ? Math.sin(f * 2.2) * 4 : 0} c="#FF8E7E" />
        <Carga x={p.x - 62} y={p.y + mA.y + 30} l={40 + 110 * kM} c={ROJO} />
        <Carga x={p.x + pB.x - 40} y={p.y + pB.y + 30} l={70} c={AMA} />
      </Muro>
      <Barra x={930} y={1050} h={300} v={carga} c={carga > 0.7 ? ROJO : AMA} t="ANTEBRAZOS" />
      <Chip texto="PIE EN EL AIRE → LO PAGAN TUS BRAZOS" top={470} k={interpolate(f, [fB - 4, fB + 4], [0, 1], cl)} tam={40} color="rgba(229,72,59,.92)" />
      <Rotulo t="CARGADOS ANTES DE TIEMPO" top={1450} k={f - fA + 3} c="#fff" tam={64} />
    </AbsoluteFill>
  );
};

/** «Los que escalan duro tienen fuerza, sí. Pero también saben dónde poner cada gramo»: él, de espaldas, sube la secuencia entera
 *  (pie, pie, mano, mano, pie, pie) y acaba con un movimiento largo y lento a una presa lejana. La cámara sigue la cadera. */
export const GFuerza: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fG = pal("pies") ?? Math.round(d * 0.7);
  const t0 = Math.max(0, Math.min(6, d - finBien(0, 13) - 6)), p = posBien(f, t0, 13);
  const q = posBien(Math.max(0, f - 10), t0, 13); // cámara con retraso: sigue suave
  return (
    <AbsoluteFill>
      <EscenaFrente p={p} a={CHICO} color="#8FE0AE" cam={{ x: 535, y: q.cad.y - 70 }} z={1.45} />
      <Rotulo t="SABEN USAR LOS PIES" top={1450} k={f - fG + 3} c={AMA} tam={70} />
    </AbsoluteFill>
  );
};

/** Cierre: «que no se oiga ningún pie» (altavoz tachado) y el amigo que se oye desde la recepción (la recepcionista gira la cabeza). */
export const GCierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), { fps } = useVideoConfig(), fN = pal("pie.") ?? Math.round(d * 0.3), fM = pal("mándaselo") ?? Math.round(d * 0.45);
  const tacha = interpolate(f, [fN - 4, fN + 6], [0, 1], cl), rec = f >= fM - 6;
  if (!rec) {
    // primer plano de los pies del chico, de espaldas: pie a pie, cada uno a la primera y en silencio (plano nuevo, no repite el de los antebrazos)
    const p = posBien(f, -6, 20);
    return (
      <AbsoluteFill>
        <EscenaFrente p={p} a={CHICO} color="#8FE0AE" cam={{ x: 600, y: 1140 }} z={2.0} />
        <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <g transform="translate(880 900)"><circle r={100} fill="#F7F4EE" stroke={T} strokeWidth={10} /><path d="M-60 -25 H-25 L15 -60 V60 L-25 25 H-60 Z" fill={T} /><path d="M35 -30 q25 30 0 60 M55 -50 q45 50 0 100" stroke={T} strokeWidth={10} fill="none" strokeLinecap="round" />
            {tacha > 0 && <path d={`M-80 -80 L${-80 + 160 * tacha} ${-80 + 160 * tacha}`} stroke={ROJO} strokeWidth={22} strokeLinecap="round" />}</g>
        </svg>
        <Chip texto="PRÓXIMO CALENTAMIENTO" top={470} k={interpolate(f, [2, 10], [0, 1], cl)} tam={44} />
        <Rotulo t="QUE NO SE OIGA NINGÚN PIE" top={1450} k={f - fN + 4} c={AMA} tam={68} />
      </AbsoluteFill>
    );
  }
  // recepción: mostrador en primer plano; la recepcionista detrás (solo de cintura para arriba) y el gato sobre el mostrador.
  // «¡CLONC!» llega desde la pared del fondo y ella gira la cabeza.
  const g = f - (fM - 6), gira = interpolate(g, [10, 18], [0, 1], cl), tg = f / fps;
  // gato: anda por el mostrador, se para en el borde, se agacha y salta abajo (último plano)
  const fJ = d - 44, gJ = fJ - (fM - 6), xAnda = Math.min(600, 330 + Math.max(0, g) * 2.6), anda = xAnda < 600 && g < gJ;
  const uJ = interpolate(f, [fJ, fJ + 18], [0, 1], cl), agachaG = interpolate(f, [fJ - 9, fJ - 2, fJ, fJ + 3], [0, 1, 1, 0], cl) + interpolate(f, [fJ + 18, fJ + 21, fJ + 28], [0, 0.9, 0], cl);
  const xG = xAnda + uJ * 330 + (f > fJ + 24 ? (f - fJ - 24) * 9 : 0), yG = 1244 + uJ * (1790 - 1244) - Math.sin(Math.PI * uJ) * 210;
  const xcG = anda ? (330 + Math.max(0, g) * 2.6) / 0.42 : f > fJ + 24 ? (600 + (f - fJ - 24) * 9) / 0.42 : 600 / 0.42;
  const aireG = uJ > 0 && uJ < 1 ? Math.sin(Math.PI * uJ) : 0, rotG = uJ > 0 && uJ < 1 ? interpolate(uJ, [0, 0.5, 1], [-18, 4, 22]) : 0;
  return (
    <AbsoluteFill style={{ background: "#3A3240" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={560} y={300} width={520} height={980} fill="#3E6E8E" />
        {[[640, 440], [820, 520], [980, 400], [700, 700], [900, 780], [660, 960], [1000, 1040], [820, 1160]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={30} ry={18} fill={["#E8B828", "#D9483B", "#5FA37A", "#F2F2F2"][i % 4]} stroke={T} strokeWidth={4} />)}
        <rect x={0} y={1280} width={1080} height={640} fill="#262230" />
        <g transform="translate(300 1330) scale(1.7)">
          <Escalador x={0} y={0} quien="joe" angulos={{ ...POSE.pie, cabeza: -6 + 50 * gira }} cara={gira > 0.5 ? "miedo" : "normal"} aspecto={{ ...SIETE, chaqueta: "#2F7A68", chaquetaSombra: "#205546", pelo: "#3A2418", peinado: "coleta", casco: null } as any} mira={gira > 0.5 ? 1 : -1} />
        </g>
        <rect x={-20} y={1240} width={760} height={420} rx={18} fill="#8A5A3A" stroke={T} strokeWidth={10} />
        <rect x={-20} y={1240} width={760} height={52} fill="#A36D48" stroke={T} strokeWidth={10} />
        <text x={360} y={1460} textAnchor="middle" fontFamily={F} fontWeight={900} fontSize={60} fill="#F2E3C8">RECEPCIÓN</text>
        <g transform={`translate(${xG} ${yG}) scale(0.42) translate(${-xcG} -1290)`}><Gato xc={xcG} suelo={1290} t={tg} aire={aireG} rot={rotG} agacha={Math.min(1, agachaG)} /></g>
        {g > 8 && g < 34 && <text x={640} y={620} fontFamily={F} fontWeight={900} fontSize={110} fill="#fff" stroke={T} strokeWidth={14} paintOrder="stroke" opacity={interpolate(g, [8, 12, 28, 34], [0, 1, 1, 0], cl)}>¡CLONC!</text>}
      </svg>
      <Chip texto="Mándaselo al que se le oye pisar desde la recepción" top={1490} k={interpolate(g, [2, 10], [0, 1], cl)} tam={36} />
    </AbsoluteFill>
  );
};
