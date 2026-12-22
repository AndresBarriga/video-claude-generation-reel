// E125 · escenas: gancho · gag1 (bloque) · gag2 (cazo invertido) · gag3 (pie lejos) · gag4 (presa trampa) · leer · giro · cta
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Plano, conMano, conManoB, type Angulos, Envio } from "../../piezas/kit";
import { Escalador } from "../../piezas/Escalador";
import { WV as WVf, WB, viaV, viaB, ikPierna, ASPECTO_B, PIES, Trepa, presasSala } from "../Semana/comun";
import { type P, pop, sale, c01, Pildora, Pared, Mano, Guante, Clic, Regleta, Bloque, Cazo, Flecha, Svg, lp, TINTA, useTiembla } from "./comun";

const STAFF = { chaqueta: "#2B2F36", chaquetaSombra: "#1C1F24", pantalon: "#5A6B7E", casco: null, pelo: "#3A2A1E", peinado: "corto", piel: "#C98A62", pielSombra: "#A86B45", arnes: true } as any;
const RX = 540, RY = 1000; // regleta del primer plano

/** Primer plano: la mano sube a la regleta buena; entra el guante con la llave y el bloque. */
const Escena1: React.FC<{ f: number; kG: number; bloque?: number; sacude?: number }> = ({ f, kG, bloque = 0, sacude = 0 }) => {
  const sube = 0.55 + 0.45 * sale(f / 26), gx = lp(1040, 820, (f - kG) / 12);
  return <Svg>
    <Pared />
    <Regleta x={RX} y={RY} />
    <Mano x={RX - 10} y={lp(1900, 1080, sube) + (bloque > 0.9 ? 0 : 0)} cierra={bloque > 0.9 ? 0.2 : 0.55 * sube} corta={bloque > 0.9 ? 0.55 : 0} />
    {bloque > 0 && <Bloque x={RX} y={RY - 70} dy={lp(-700, 0, bloque)} />}
    {kG < 900 && <g transform={`translate(${sacude} 0)`}><Guante x={gx} y={RY - 260} gira={f > kG ? Math.sin(f * 0.9) * 25 : 0} s={1.05} /></g>}
  </Svg>;
};

export const Gancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kL = pal("llegó") ?? Math.round(d * 0.5), kV = pal("vías.") ?? d - 20;
  return <AbsoluteFill style={{ background: "#E8DCC4" }}>
    <Escena1 f={f} kG={kL - 4} />
    <Pildora x={540} y={600} t="REGLETA PERFECTA" c="#3FA76A" s={50} k={f + 8} />
    <Pildora x={540} y={1560} t="ROUTE SETTER" c="#F2C230" s={64} k={f - kV + 6} />
    <Pildora x={540} y={1660} t="quien monta las vías" s={34} k={f - kV + 10} />
  </AbsoluteFill>;
};

/** Gag 1: le pone un bloque encima; solo cabe la punta de los dedos. */
export const Gag1: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kP = pal("punta") ?? Math.round(d * 0.4), kPr = pal("preciso") ?? Math.round(d * 0.75);
  const baja = sale((f - 4) / 14), clic = f - 18;
  return <AbsoluteFill style={{ background: "#E8DCC4" }}>
    <Svg>
      <Pared />
      <Regleta x={RX} y={RY} />
      <Bloque x={RX} y={RY - 84} dy={lp(-760, 0, baja)} />
      <Mano x={RX - 10} y={lp(1500, 1010, (f - kP + 6) / 12)} cierra={0.1} corta={f >= kP - 6 ? 0.7 : 0} />
      <rect x={RX - 230} y={RY - 84} width={460} height={34} fill="#141B26" opacity={0.25} />
      <Guante x={lp(820, 1500, (f - 34) / 12)} y={RY - 300} gira={clic > 0 && clic < 20 ? (clic % 7) * 12 : 0} />
      <Clic x={760} y={RY - 420} k={clic} /><Clic x={800} y={RY - 470} k={clic - 8} />
    </Svg>
    <Pildora x={540} y={600} t="+ BLOQUE ENCIMA" c="#E2533F" s={50} k={f - 6} />
    <Pildora x={540} y={1460} t="SOLO LA PUNTA DE LOS DEDOS" s={42} k={f - kP} />
    <Pildora x={540} y={1560} t="PRECISIÓN" c="#F2C230" s={54} k={f - kPr} />
  </AbsoluteFill>;
};

/** Gag 2: le da la vuelta al cazo → invertido; corte a lateral: pies altos y tirar hacia arriba. */
const VV = viaV(1500), WV = WVf(0);
export const Gag2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kV = pal("vuelta.") ?? 20, kI = pal("invertido:") ?? Math.round(d * 0.5), kA = pal("arriba.") ?? d - 14;
  if (f < kI - 4) {
    const r = 180 * sale((f - kV + 4) / 12);
    return <AbsoluteFill style={{ background: "#E8DCC4" }}>
      <Svg><Pared /><Cazo x={RX} y={RY} rot={r} /><Guante x={lp(1400, 800, f / 10)} y={RY - 40} gira={f > kV - 6 && f < kV + 12 ? Math.sin(f) * 30 : 0} /><Clic x={790} y={RY - 160} k={f - kV + 4} /></Svg>
      <Pildora x={540} y={600} t="¿UN CAZO?" c="#3FA76A" s={56} k={f - 2} />
      <Pildora x={540} y={1460} t="LE DA LA VUELTA" c="#E2533F" s={50} k={f - kV} />
    </AbsoluteFill>;
  }
  // lateral: invertido en pared vertical. Presa en (WV+26, 900): mano por debajo; cadera baja y pies altos en la pared.
  const g = f - kI, sube = sale((g - 6) / 16), H = { x: WV - 96, y: 1010 - 30 * sube };
  let a: Angulos = { torso: -14, cabeza: -40, brazoA: [150, 170], brazoB: [150, 170], piernaA: [90, 0], piernaB: [80, 0] };
  a = conMano(a, WV + 10 - H.x, 922 - H.y, true); a = conManoB(a, WV + 4 - H.x, 930 - H.y, true);
  const fy = lp(1180, 1050, sube);
  a.piernaA = ikPierna(WV + 4 - H.x, fy - H.y, 1); a.piernaB = ikPierna(WV + 4 - H.x, fy + 30 - H.y, 1);
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <Plano via={VV} cx={WV - 40} cy={990} z={2.0} decorado="sala" cintas={false}>
      <path d={`M${WV} 880 Q${WV + 70} 880 ${WV + 74} 920 L${WV + 58} 926 Q${WV + 50} 900 ${WV} 902 Z`} fill="#3FA76A" stroke={TINTA} strokeWidth={4} />
      <Escalador x={H.x} y={H.y} quien="joe" angulos={a} cara="esfuerzo" aspecto={ASPECTO_B} pies={PIES} mira={1} />
      <g opacity={sale((g - 10) / 8)}><Flecha x={WV - 30} y={940} ang={-90} l={170} /></g>
    </Plano>
    <Pildora x={540} y={600} t="INVERTIDO" c="#F2C230" s={60} k={g + 2} />
    <Pildora x={540} y={1440} t="PIES ARRIBA" s={46} k={g - 10} />
    <Pildora x={540} y={1540} t="TIRA HACIA ARRIBA" c="#F2C230" s={46} k={f - kA + 4} />
  </AbsoluteFill>;
};

/** Gag 3: aleja el pie → de agachado con impulso a estirado, estático, abdomen. */
const VB = viaB(1300);
export const Gag3: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kA = pal("aleja.") ?? Math.round(d * 0.3), kE = pal("estático") ?? Math.round(d * 0.65), kAb = pal("abdomen.") ?? d - 12;
  const lej = sale((f - kA + 4) / 14), est = sale((f - kE + 10) / 14);
  const MA = { x: WB(760) + 30, y: 760 }, MB = { x: WB(800) + 26, y: 800 };
  const pieCerca = { x: WB(1000) + 8, y: 1000 }, pieLejos = { x: WB(1160) + 8, y: 1160 };
  const pie = { x: lp(pieCerca.x, pieLejos.x, lej), y: lp(pieCerca.y, pieLejos.y, lej) };
  const H = { x: lp(WB(930) - 90, WB(1000) - 70, est), y: lp(930, 1000, est) };
  let a: Angulos = { torso: lp(14, 26, est), cabeza: -24, brazoA: [150, 170], brazoB: [150, 170], piernaA: [90, 0], piernaB: [80, 0] };
  a = conMano(a, MA.x - H.x, MA.y - H.y, true); a = conManoB(a, MB.x - H.x, MB.y - H.y, true);
  const fp = est > 0.3 ? pie : pieCerca;
  a.piernaA = ikPierna(fp.x - H.x, fp.y - H.y, 1); a.piernaB = ikPierna(fp.x + 6 - H.x, fp.y + 14 - H.y, 1);
  const sh = useTiembla(est * 0.4);
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <Plano via={VB} cx={WB(930) - 30} cy={900} z={1.8} decorado="sala" cintas={false}>
      <ellipse cx={MA.x + 8} cy={MA.y} rx={26} ry={14} fill="#E0703C" stroke={TINTA} strokeWidth={4} />
      <ellipse cx={MB.x + 8} cy={MB.y + 6} rx={22} ry={12} fill="#3D7BE0" stroke={TINTA} strokeWidth={4} />
      <ellipse cx={pie.x + 10} cy={pie.y + 4} rx={18} ry={10} fill="#F2C230" stroke={TINTA} strokeWidth={4} />
      {lej > 0 && lej < 1 && <ellipse cx={pieCerca.x + 10} cy={pieCerca.y + 4} rx={18} ry={10} fill="none" stroke={TINTA} strokeWidth={3} strokeDasharray="6 6" />}
      <g transform={`translate(${sh} 0)`}><Escalador x={H.x} y={H.y} quien="joe" angulos={a} cara={est > 0.5 ? "esfuerzo" : "serio"} aspecto={ASPECTO_B} pies={PIES} mira={1} /></g>
      {est > 0.5 && <ellipse cx={H.x + 10} cy={H.y - 34} rx={22} ry={30} fill="#E2533F" opacity={0.55 + 0.3 * Math.sin(f * 0.4)} />}
    </Plano>
    <Pildora x={540} y={600} t="¿EL PIE BUENO?" c="#3FA76A" s={54} k={f - 2} />
    <Pildora x={540} y={1440} t="LO ALEJA" c="#E2533F" s={50} k={f - kA} />
    <Pildora x={540} y={1540} t="ESTÁTICO + ABDOMEN" c="#F2C230" s={46} k={f - kAb + 8} />
  </AbsoluteFill>;
};

/** Gag 4: dos presas iguales por delante; de perfil, una tiene canto y la otra es lisa → se le va la mano. */
const Blob: React.FC<{ x: number; y: number; c?: string }> = ({ x, y, c = "#C65BA0" }) => <g transform={`translate(${x} ${y})`}><path d="M-120 20 Q-130 -70 -20 -80 Q110 -90 125 0 Q130 70 0 75 Q-110 80 -120 20 Z" fill={c} stroke={TINTA} strokeWidth={7} /><ellipse cx={-40} cy={-40} rx={40} ry={14} fill="#fff" opacity={0.3} /></g>;
export const Gag4: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kB = pal("buena…") ?? Math.round(d * 0.5), kN = pal("es.") ?? d - 10;
  const perfil = f >= kB - 4, resb = sale((f - kN + 6) / 10);
  return <AbsoluteFill style={{ background: "#E8DCC4" }}>
    <Svg>
      <Pared />
      {!perfil ? <><Blob x={300} y={980} /><Blob x={780} y={980} /></> : <g>
        <text x={540} y={760} textAnchor="middle" fontFamily="Figtree" fontWeight={900} fontSize={44} fill={TINTA}>DE PERFIL</text>
        {/* izquierda: con canto (buena) */}
        <rect x={120} y={820} width={30} height={420} fill="#B9A988" />
        <path d="M150 900 Q300 900 330 980 Q300 1010 230 990 L150 1060 Z" fill="#C65BA0" stroke={TINTA} strokeWidth={7} />
        <path d="M180 990 Q240 1000 300 985" stroke="#fff" strokeWidth={6} fill="none" opacity={0.6} />
        {/* derecha: lisa (trampa) */}
        <rect x={600} y={820} width={30} height={420} fill="#B9A988" />
        <path d="M630 900 Q820 930 820 1010 Q800 1090 630 1100 Z" fill="#C65BA0" stroke={TINTA} strokeWidth={7} />
        <g transform={`translate(${lp(770, 790, resb)} ${lp(960, 1140, resb)}) rotate(${lp(-20, -50, resb)})`}><Mano x={0} y={0} s={0.55} cierra={0.7} /></g>
        <g transform="translate(250 960)"><Mano x={0} y={0} s={0.55} cierra={0.8} rot={-15} /></g>
      </g>}
    </Svg>
    {!perfil && <><Pildora x={300} y={1150} t="?" s={60} k={f - 4} /><Pildora x={780} y={1150} t="?" s={60} k={f - 8} /></>}
    {perfil && <><Pildora x={240} y={1320} t="CANTO ✓" c="#3FA76A" s={46} k={f - kB + 6} /><Pildora x={760} y={1320} t="LISA ✗" c="#E2533F" s={46} k={f - kN + 4} /></>}
    <Pildora x={540} y={600} t="EL MÁS MALO" c="#E2533F" s={56} k={f - 2} />
  </AbsoluteFill>;
};

/** Leer antes de subir: lupa sobre magnesio y goma. */
export const Leer: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kM = pal("magnesio") ?? 20, kP = pal("puntera.") ?? Math.round(d * 0.65), kT = pal("talón.") ?? d - 14;
  const fase = f < kP - 18 ? 0 : f < kT - 14 ? 1 : 2;
  const L = [{ x: 330, y: 820 }, { x: 700, y: 1120 }, { x: 380, y: 1330 }][fase];
  return <AbsoluteFill style={{ background: "#E8DCC4" }}>
    <Svg>
      <Pared />
      <Blob x={330} y={820} c="#3D7BE0" /><ellipse cx={310} cy={790} rx={70} ry={26} fill="#fff" opacity={0.85} /><ellipse cx={250} cy={800} rx={30} ry={18} fill="#fff" opacity={0.7} />
      <Blob x={700} y={1120} c="#F2C230" /><path d="M620 1190 Q700 1215 780 1188 L770 1210 Q700 1230 630 1210 Z" fill="#1E1E22" opacity={0.85} />
      <Blob x={380} y={1330} c="#3FA76A" /><path d="M505 1290 Q520 1330 505 1372 L490 1365 Q500 1330 490 1295 Z" fill="#1E1E22" opacity={0.85} />
      <g transform={`translate(${L.x + 40} ${L.y + 10})`} opacity={sale((f - kM + 4) / 6)}>
        <circle r={190} fill="none" stroke={TINTA} strokeWidth={16} /><circle r={190} fill="#fff" opacity={0.12} />
        <rect x={120} y={120} width={150} height={40} rx={20} fill={TINTA} transform="rotate(45 120 120)" />
      </g>
    </Svg>
    <Pildora x={540} y={600} t="LÉELO ANTES DE SUBIR" c="#F2C230" s={50} k={f - 2} />
    {fase === 0 && <Pildora x={540} y={1560} t="MAGNESIO = DÓNDE SE AGARRA" s={40} k={f - kM} />}
    {fase === 1 && <Pildora x={540} y={1560} t="GOMA DEBAJO → PUNTERA" s={44} k={f - kP + 18} />}
    {fase === 2 && <Pildora x={540} y={1560} t="GOMA AL LADO → TALÓN" s={44} k={f - kT + 14} />}
  </AbsoluteFill>;
};

/** Giro: el escalador la saca, quien monta aplaude abajo. */
const VBg = viaB(1300), PB = presasSala(WB, 1300);
export const Giro: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), kS = pal("saques.") ?? d - 16;
  const p = 2 + Math.min(4.4, f / 16);
  return <AbsoluteFill style={{ background: "#2E3948" }}>
    <Plano via={VBg} cx={600} cy={1000} z={1.1} decorado="sala" cintas={false}>
      <Trepa muro={WB} presas={PB} p={p} esf={0.5} cara={f > kS - 10 ? "alivio" : "esfuerzo"} aspecto={ASPECTO_B} />
      <Escalador x={WB(1300) - 330} y={1300 - 128} quien="simon" pose={f > kS - 12 ? "celebrando" : "pie"} aspecto={STAFF} mira={1} cara="risa" />
    </Plano>
    <Pildora x={540} y={1450} t="NO ES PARA FASTIDIAR" s={46} k={f - 4} />
    <Pildora x={540} y={1550} t="ES PARA QUE LO SAQUES" c="#3FA76A" s={46} k={f - kS + 8} />
  </AbsoluteFill>;
};

/** CTA: vuelve a la regleta buena del principio (bucle). */
export const Cta: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ background: "#E8DCC4" }}>
    <Escena1 f={Math.min(f, 26)} kG={999} />
    <Envio a="quien culpa a la vía" k={f / 12} top={1500} />
    <Pildora x={540} y={600} t="REGLETA PERFECTA" c="#3FA76A" s={50} k={d - f - 6} />
  </AbsoluteFill>;
};
