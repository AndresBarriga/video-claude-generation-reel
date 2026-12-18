// E112 v4 «Test de escalador: una sola prueba» (18-dic). Una idea por escena, despacio:
// gancho (cifra de 20 s en el F0) · promesa (barra de niveles tapada) · pasos 1/3–3/3 · estudio (307, chicos = chicas) ·
// niveles (la barra se destapa por tramos) · cierre (ficha y vuelta al F0). Canto de 3 cm; tramos de Climbro.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { F, Svg, Sala, Tabla, enTabla, dePie, Cam, Etiqueta, Crono, Cartel, NORA, IKER, C, S, cl, pop, type P } from "./comun";
import { Espalda, Frente } from "./Cuerpo";
import { Sudor } from "./Inicio";

const colorN = (s: number) => (s < 20 ? C.rojo : s < 40 ? C.ambar : s < 60 ? C.cian : C.verde);
const TRAMOS = [
  { a: 0, b: 20, t: "EMPEZANDO", c: C.rojo },
  { a: 20, b: 40, t: "INTERMEDIO", c: C.ambar },
  { a: 40, b: 60, t: "POR ENCIMA", c: C.cian },
  { a: 60, b: 90, t: "ESCALAS DURO", c: C.verde },
];

/** Barra de niveles 0–90 s. `ver` = cuántos tramos se ven (0–4, fraccional para el pop); `s` = flecha (s). */
export const Niveles: React.FC<{ y: number; ver: number; s?: number; k?: number }> = ({ y, ver, s, k = 99 }) => {
  if (k <= 0) return null;
  const X = (v: number) => 80 + (Math.min(90, v) / 90) * 920, e = pop(k);
  return (
    <svg viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, opacity: Math.min(1, e) }}>
      <rect x={50} y={y - 70} width={980} height={290} rx={22} fill={C.blanco} stroke={C.tinta} strokeWidth={7} />
      {TRAMOS.map((tr, i) => {
        const v = Math.max(0, Math.min(1, ver - i)), on = v > 0;
        return (
          <g key={i}>
            <rect x={X(tr.a)} y={y} width={X(tr.b) - X(tr.a)} height={70} fill={on ? tr.c : "#C9CFD8"} stroke={C.tinta} strokeWidth={5} />
            {on && <text x={(X(tr.a) + X(tr.b)) / 2} y={y + 45} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={27} fill={C.tinta} opacity={v}>{tr.t}</text>}
            {!on && i === Math.floor(ver) && <text x={(X(tr.a) + X(tr.b)) / 2} y={y + 50} textAnchor="middle" fontSize={40}>🔒</text>}
          </g>
        );
      })}
      {[0, 20, 40, 60, 90].map((v) => <text key={v} x={X(v)} y={y + 125} textAnchor="middle" fontFamily={F} fontWeight={800} fontSize={40} fill={C.tinta}>{v === 90 ? "90 s" : v}</text>)}
      <text x={540} y={y + 185} textAnchor="middle" fontFamily={F} fontWeight={700} fontSize={32} fill="#5A6472">canto de 3 cm · dos manos · chicos y chicas</text>
      {s !== undefined && <g transform={`translate(${X(s)} ${y + 35})`}><path d="M0 -42 L-20 -68 H20 Z" fill={colorN(s)} stroke={C.tinta} strokeWidth={5} /><rect x={-5} y={-42} width={10} height={86} fill={C.tinta} /></g>}
    </svg>
  );
};

/** Nora colgada (cuadro común). */
const Colgada: React.FC<{ f: number; s: number; z?: number; cy?: number; arde?: number }> = ({ f, s, z = 1, cy = 900, arde }) => {
  const b = enTabla(540);
  return (
    <Svg><Sala />
      <Cam cx={540} cy={cy} z={z}>
        <Tabla x={540} />
        <Espalda x={b.x} y={b.y} s={S} mi={b.mi} md={b.md} l={NORA} arde={arde ?? 0.45 + 0.3 * Math.sin(f * 0.4)} tiembla={Math.sin(f * 2.4) * (s > 18 ? 4 : 2)} />
        <Sudor x={540} y={b.y - 330 * S / 2.2} f={f} />
      </Cam>
    </Svg>
  );
};

/** «Cuélgate de un canto de tres centímetros. Si te sueltas antes de veinte segundos, tus dedos todavía son de principiante.»
 * F0: cronómetro en rojo corriendo hacia la marca de 20 s; titular completo «MENOS DE 20 s = PRINCIPIANTE». */
export const Gancho4: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fV = pal("veinte") ?? Math.round(d * 0.55);
  const s = interpolate(f, [0, fV + 12, d], [13, 20.4, 22], cl);
  return (
    <>
      <Colgada f={f} s={s} z={interpolate(f, [0, d], [1.0, 1.08], cl)} />
      <Etiqueta t="CANTO DE 3 cm" k={12} />
      <Crono s={s} k={12} color={s < 20 ? C.rojo : C.ambar} />
      <Cartel t={"MENOS DE 20 s\n= PRINCIPIANTE"} x={540} y={1560} k={12} fondo={C.ambar} tam={80} />
    </>
  );
};

/** «Al final, en qué nivel estás.» Barra de niveles tapada. */
export const Promesa4: React.FC<P> = () => {
  const f = useCurrentFrame();
  return (
    <>
      <Colgada f={f + 150} s={22} z={0.9} cy={1000} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(30,36,44,0.55)" }} />
      <Cartel t="AL FINAL: TU NIVEL" x={540} y={760} k={f + 3} fondo={C.verde} tam={78} />
      <Niveles y={1080} ver={0} k={f + 6} />
    </>
  );
};

/** «Uno: calienta bien. Dos: dos manos, brazos estirados. Tres: aguanta hasta soltarte y apunta el tiempo. Si te duelen los dedos, para.» */
export const Pasos4: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame();
  const t2 = pal("Dos:") ?? Math.round(d * 0.3), t3 = pal("Tres:") ?? Math.round(d * 0.55), tD = pal("duelen") ?? Math.round(d * 0.82);
  const n = f < t2 ? 1 : f < t3 ? 2 : 3, k = f - (n === 1 ? 0 : n === 2 ? t2 : t3);
  const p = dePie(540, Math.sin(f * 0.6) * 30), b = enTabla(540);
  const s = n === 3 ? interpolate(f, [t3, tD], [5, 38], cl) : 0;
  return (
    <>
      <Svg><Sala />
        {n === 1 ? (
          <Cam cx={540} cy={1150} z={0.9}><Frente x={p.x} y={p.y} s={S} mi={p.mi} md={p.md} l={NORA} cara="normal" /></Cam>
        ) : (
          <Cam cx={540} cy={n === 2 ? 900 : 950} z={n === 2 ? 1.05 : 0.95}>
            <Tabla x={540} />
            <Espalda x={b.x} y={b.y} s={S} mi={b.mi} md={b.md} l={NORA} arde={n === 3 ? Math.min(0.85, (f - t3) / 60) : 0.15} tiembla={n === 3 ? Math.sin(f * 2.4) * 3 : 0} />
            {n === 2 && [-1, 1].map((l) => <path key={l} d={`M${540 + l * 50 * S} ${640 + 20} L${540 + l * 46 * S} ${b.y - 70 * S}`} stroke={C.verde} strokeWidth={10} strokeDasharray="20 14" opacity={Math.min(1, k / 8)} />)}
          </Cam>
        )}
      </Svg>
      <Etiqueta t={`${n}/3`} k={k + 2} color={C.cian} />
      {n === 3 && <Crono s={s} k={f - t3 + 4} color={colorN(s)} />}
      {n === 1 && <Cartel t="CALIENTA BIEN" x={540} y={760} k={k + 2} fondo={C.cian} tam={84} />}
      {n === 1 && <Cartel t={"¿PRIMERA VEZ? CANTO MÁS GRANDE\nY NO LO COMPARES AÚN"} x={540} y={1560} k={k - 12} fondo={C.blanco} tam={44} />}
      {n === 2 && <Cartel t={"DOS MANOS\nBRAZOS ESTIRADOS"} x={540} y={1500} k={k + 2} fondo={C.verde} tam={78} />}
      {n === 3 && f < tD && <Cartel t={"HASTA SOLTARTE\nY APUNTA EL TIEMPO ✍"} x={540} y={1500} k={k + 2} fondo={C.ambar} tam={70} />}
      {n === 3 && f >= tD && <Cartel t="¿TE DUELEN LOS DEDOS? PARA" x={540} y={1500} k={f - tD + 2} fondo={C.rojo} color="#fff" tam={60} />}
    </>
  );
};

/** «En un estudio con trescientos siete escaladores y escaladoras, esta fue la prueba de dedos que más se parecía a su grado.
 * Y vale igual para chicos y chicas.» Cuadrícula de 307 escaladores; se marca la prueba; ♀ = ♂. */
export const Estudio4: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), tP = pal("prueba") ?? Math.round(d * 0.5), tC = pal("chicos") ?? Math.round(d * 0.8);
  // 24 escaladores dibujados (6×4), chicas y chicos; el contador sube hasta 307
  const n = Math.min(307, Math.round(interpolate(f, [0, 28], [0, 307], cl)));
  const dots = [];
  for (let i = 0; i < 24; i++) {
    const cx = 150 + (i % 6) * 156, cy = 720 + Math.floor(i / 6) * 190, chica = [0, 2, 3, 7, 9, 10, 14, 16, 19, 21, 22].includes(i);
    const e = pop(f - i * 1.1 + 2), col = chica ? C.fresa : C.mostaza, piel = ["#F0C5A0", "#9C6644", "#D9A47C", "#C68A5E"][i % 4];
    if (e <= 0) continue;
    dots.push(<g key={i} transform={`translate(${cx} ${cy}) scale(${e})`}>
      <path d="M-34 -58 L-46 -96 M34 -58 L46 -96" stroke={piel} strokeWidth={13} strokeLinecap="round" />
      <rect x={-34} y={-66} width={68} height={70} rx={22} fill={col} stroke={C.tinta} strokeWidth={4} />
      <rect x={-28} y={2} width={24} height={52} rx={10} fill="#2A2F3A" /><rect x={4} y={2} width={24} height={52} rx={10} fill="#2A2F3A" />
      <circle cy={-88} r={24} fill={piel} stroke={C.tinta} strokeWidth={4} />
      <path d={chica ? "M-24 -96 Q0 -124 24 -96 L26 -70 Q30 -60 20 -62 L18 -90 Q0 -100 -18 -90 L-20 -62 Q-30 -60 -26 -70 Z" : "M-24 -94 Q0 -122 24 -94 Q0 -104 -24 -94 Z"} fill="#3A2618" />
    </g>);
  }
  return (
    <>
      <Svg><Sala /><rect width={1080} height={1920} fill="#1E242C" opacity={0.6} />{dots}</Svg>
      <Cartel t={`×${Math.max(1, Math.round(n / 24))}`} x={960} y={1480} k={f - 20} fondo={C.blanco} tam={44} />
      <Cartel t={`${n} ESCALADORES Y ESCALADORAS`} x={540} y={560} k={f + 3} fondo={C.blanco} tam={50} />
      {f >= tP && f < tC && <Cartel t={"COLGARSE:\nLA PRUEBA DE DEDOS\nQUE MÁS SE PARECE A TU GRADO"} x={540} y={1610} k={f - tP + 2} fondo={C.verde} tam={52} />}
      {f >= tC && <Cartel t={"CHICAS = CHICOS\nMISMA TABLA"} x={540} y={1610} k={f - tC + 2} fondo={C.ambar} tam={68} />}
    </>
  );
};

/** «Menos de veinte segundos: empezando. De veinte a cuarenta: intermedio. De cuarenta a sesenta: por encima de la media.
 * Más de un minuto: ya escalas duro.» La barra se destapa por tramos y la flecha cae en cada uno. */
export const Niveles4: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame();
  const t = [0, pal("intermedio.") ?? Math.round(d * 0.3), pal("media.") ?? Math.round(d * 0.6), pal("duro.") ?? Math.round(d * 0.85)];
  const i = t.filter((x) => f >= x - 8).length - 1;
  const ver = i + Math.min(1, (f - t[i] + 8) / 8);
  const sMeta = [12, 30, 50, 75][i], sPrev = i ? [12, 30, 50, 75][i - 1] : 0;
  const s = interpolate(f, [t[i] - 8, t[i] + 6], [sPrev, sMeta], cl);
  return (
    <>
      <Colgada f={f} s={s} z={0.75} cy={1020} arde={0.2 + 0.15 * i} />
      <Crono s={s} k={99} color={colorN(s)} />
      <Niveles y={1150} ver={ver} s={s} />
    </>
  );
};

/** «Apúntalo, repítelo en un mes y mándaselo a quien escala contigo, a ver quién aguanta más.» Ficha; vuelve al F0. */
export const Cta4: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fQ = pal("quién") ?? Math.round(d * 0.6), vuelta = f >= d - 14;
  const n = enTabla(-60), i = enTabla(1060);
  if (vuelta) return (<>
    <Colgada f={0} s={13} z={1.0} />
    <Etiqueta t="CANTO DE 3 cm" k={12} /><Crono s={13} k={12} color={C.rojo} />
    <Cartel t={"MENOS DE 20 s\n= PRINCIPIANTE"} x={540} y={1560} k={12} fondo={C.ambar} tam={80} />
  </>);
  return (
    <>
      <Svg><Sala />
        <Cam cx={500} cy={960} z={0.5}>
          <Tabla x={-60} /><Espalda x={n.x} y={n.y} s={S} mi={n.mi} md={n.md} l={NORA} arde={0.6} tiembla={Math.sin(f * 2.4) * 2} />
          <Tabla x={1060} /><Espalda x={i.x} y={i.y} s={S} mi={i.mi} md={i.md} l={IKER} arde={0.7} tiembla={Math.sin(f * 2.6) * 3} />
        </Cam>
      </Svg>
      <Cartel t={"CANTO 3 cm: ___ s\nREPÍTELO EN 1 MES: ___ s"} x={540} y={1560} k={f + 2} fondo={C.blanco} tam={56} />
      {f >= fQ && <Cartel t="¿QUIÉN AGUANTA MÁS?" x={540} y={560} k={f - fQ + 2} fondo={C.ambar} tam={72} />}
    </>
  );
};
