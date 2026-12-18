// E112 · prueba 1 en montaje (un corte por dato: canto de 2,5 cm), grado (el cronómetro sube a 103 s), descanso y
// prueba 2 (dominadas seguidas, media 25). Datos: Draga et al. 2024.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { F, Svg, Sala, Tabla, Barra, enTabla, enBarra, dePie, Cam, Etiqueta, Crono, Regla, Cartel, colorTiempo, segundos, NORA, IKER, C, S, TABLA, cl, type P } from "./comun";
import { Espalda, Frente } from "./Cuerpo";
import { Sudor } from "./Inicio";

/** Montaje con un corte por instrucción: calienta · dos manos · brazos estirados · agarre abierto · hasta soltarte · canto más grande. */
export const Prueba1: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), cortes = [0, pal("primera") ?? 16, pal("dos") ?? 40, pal("estirados,") ?? 58, pal("abierto,") ?? 74, pal("soltarte.") ?? 92].map((v, i) => (i ? v - 3 : 0));
  let i = 0; cortes.forEach((v, j) => { if (f >= v) i = j; });
  const k = f - cortes[i], b = enTabla(540), s = segundos(f - cortes[5], 0, 3), p = dePie(540, Math.sin(f * 0.9) * 26);
  const cam = [{ cx: 540, cy: 1150, z: 0.9 }, { cx: 540, cy: TABLA + 80, z: 1.45 }, { cx: 540, cy: 900, z: 0.95 }, { cx: 540, cy: 900, z: 1.05 }, { cx: 540, cy: TABLA + 60, z: 1.7 }, { cx: 540, cy: 900, z: 1.0 }][i];
  return (
    <>
      <Svg><Sala />
        <Cam cx={cam.cx} cy={cam.cy} z={cam.z * (1 + k * 0.002)}>
          {i === 0 ? <Frente x={p.x} y={p.y} s={S} mi={p.mi} md={p.md} l={NORA} cara="esfuerzo" /> : <>
            <Tabla x={540} marca={i === 1 ? k / 8 : 0} />
            {<Espalda x={b.x} y={b.y} s={S} mi={b.mi} md={b.md} l={NORA} arde={i === 5 ? Math.min(0.8, k / 20) : 0} tiembla={i === 5 ? Math.sin(f * 2.4) * 3 : 0} />}
            {i === 3 && [-1, 1].map((l) => <path key={l} d={`M${540 + l * 50 * S} ${TABLA + 20} L${540 + l * 54 * S} ${b.y - 92 * S}`} stroke={C.verde} strokeWidth={12} strokeDasharray="22 14" opacity={Math.min(1, k / 6)} />)}
            {i === 4 && [-1, 1].map((l) => <circle key={l} cx={540 + l * 50 * S} cy={TABLA + 8} r={60} fill="none" stroke={C.cian} strokeWidth={10} opacity={Math.min(1, k / 6)} />)}
          </>}
        </Cam>
      </Svg>
      <Etiqueta t={`PRUEBA 1/2 · ${i + 1}/6`} k={12} />
      {i === 5 && <Crono s={s} k={k + 1} color={C.blanco} />}
      {i === 0 && <Cartel t="CALIENTA" x={540} y={760} k={k} fondo={C.ambar} tam={80} />}
      {i === 1 && <Cartel t={"¿PRIMERA VEZ?\nCANTO MÁS GRANDE"} x={540} y={1250} k={k} fondo={C.ambar} tam={76} />}
      {i === 2 && <Cartel t="A DOS MANOS" x={540} y={1320} k={k} fondo={C.cian} tam={72} />}
      {i === 3 && <Cartel t="BRAZOS ESTIRADOS" x={540} y={1320} k={k} fondo={C.verde} tam={64} />}
      {i === 4 && <Cartel t="AGARRE ABIERTO" x={540} y={1240} k={k} fondo={C.cian} tam={68} />}
      {i === 5 && <Cartel t={k > 40 ? "Y APÚNTALO ✍" : "HASTA SOLTARTE"} x={540} y={1320} k={k > 40 ? k - 40 : k} fondo={k > 40 ? C.ambar : C.rojo} color={k > 40 ? undefined : "#fff"} tam={64} />}
    </>
  );
};
/** «¿Y te dice tu grado? Algo sí: más tiempo suele ir con más grado. Pero no lo es todo.» */
export const Elite: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("trescientos") ?? 30, fT = pal("todo.") ?? Math.round(d * 0.8), s = interpolate(f, [0, fA, fT], [62, 75, 103], cl), b = enTabla(540);
  return (
    <>
      <Svg><Sala />
        <Cam cx={540} cy={900} z={interpolate(f, [0, d], [1.0, 1.12], cl)}>
          <Tabla x={540} />
          <Espalda x={b.x} y={b.y} s={S} mi={b.mi} md={b.md} l={NORA} arde={0.9} tiembla={Math.sin(f * 2.6) * 5} />
          <Sudor x={540} y={b.y - 300} f={f} />
        </Cam>
      </Svg>
      <Etiqueta t="¿DICE TU GRADO?" k={f + 6} color={C.verde} />
      <Crono s={s} k={12} color={colorTiempo(s)} />
      <Regla s={s} k={12} media={1} />
      {f >= fA - 2 && f < fT - 4 && <Cartel t={"307 ESCALADORES Y ESCALADORAS\nCOLGARSE ≈ TU GRADO"} x={540} y={1150} k={f - fA + 4} fondo={C.verde} tam={58} />}
      {f >= fT - 4 && <Cartel t={"NO LO ES TODO:\nTÉCNICA · PIES · CABEZA"} x={540} y={1150} k={f - fT + 8} fondo={C.blanco} tam={60} />}
    </>
  );
};
/** «Descansa unos minutos.» Corte corto: Nora de pie, DESCANSA; asoma PRUEBA 2/2 →. */
export const Descanso: React.FC<P> = () => {
  const f = useCurrentFrame(), p = dePie(540, Math.sin(f * 0.9) * 26);
  return (
    <>
      <Svg><Sala />
        <Cam cx={540} cy={1150} z={0.9 + f * 0.003}>
          <Frente x={p.x} y={p.y} s={S} mi={p.mi} md={p.md} l={NORA} cara="alivio" />
        </Cam>
      </Svg>
      <Cartel t="DESCANSA UNOS MINUTOS" x={540} y={760} k={f + 4} fondo={C.cian} tam={72} />
      <Etiqueta t="PRUEBA 2/2 →" k={f - 10} color={C.mostaza} />
    </>
  );
};
/** «Prueba dos: dominadas seguidas, de brazos estirados a barbilla en la barra, sin balancearte. Media: veinticinco.»
 * Iker en la barra haciendo dominadas (cada vez más lentas), contador de repeticiones, cortes por instrucción y regla
 * del estudio (11–40, media 25) en «veinticinco». */
export const Prueba2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fE = pal("estirados") ?? Math.round(d * 0.3), fB = pal("barbilla") ?? Math.round(d * 0.45), fS = pal("balancearte.") ?? Math.round(d * 0.6), fN = pal("veinticinco.") ?? Math.round(d * 0.85);
  const reps = interpolate(f, [0, fN, d], [0, 25, 26], cl), n = Math.floor(reps), fase = reps - n, sube = Math.sin(fase * Math.PI);
  const b = enBarra(540, sube), z = interpolate(f, [0, d], [1.05, 0.95], cl);
  return (
    <>
      <Svg><Sala />
        <Cam cx={540} cy={860} z={z}>
          <Barra x={540} />
          <Frente x={b.x} y={b.y} s={S} mi={b.mi} md={b.md} l={IKER} cara={reps > 18 ? "dolor" : "esfuerzo"} tiembla={reps > 18 ? Math.sin(f * 2.4) * 3 : 0} />
          {f >= fB - 2 && f < fS + 10 && <path d={`M150 ${TABLA - 4} H930`} stroke={C.verde} strokeWidth={10} strokeDasharray="24 16" />}
        </Cam>
      </Svg>
      <Etiqueta t="PRUEBA 2/2 · DOMINADAS" k={12} color={C.mostaza} />
      <div style={{ position: "absolute", right: 50, top: 440, fontFamily: F, fontWeight: 800, fontSize: 110, lineHeight: 1, color: C.tinta, background: n >= 25 ? C.verde : C.blanco, border: `6px solid ${C.tinta}`, borderRadius: 22, padding: "6px 26px 14px" }}>×{n}</div>
      {f < fE - 2 && <Cartel t="SEGUIDAS, HASTA NO PODER" x={540} y={1200} k={f + 4} fondo={C.ambar} tam={56} />}
      {f >= fE - 2 && f < fB - 2 && <Cartel t="BRAZOS ESTIRADOS ↓" x={540} y={1200} k={f - fE + 4} fondo={C.verde} tam={60} />}
      {f >= fB - 2 && f < fS - 2 && <Cartel t="BARBILLA EN LA BARRA ↑" x={540} y={1200} k={f - fB + 4} fondo={C.verde} tam={60} />}
      {f >= fS - 2 && f < fN - 2 && <Cartel t="SIN BALANCEARTE" x={540} y={1200} k={f - fS + 4} fondo={C.rojo} color="#fff" tam={60} />}
      <Regla s={reps} k={f - fN + 4} lo={11} hi={40} med={25} max={45} u="" media={(f - fN + 4) / 6} />
      {f >= fN - 2 && <Cartel t="MEDIA: 25" x={540} y={1200} k={f - fN + 4} fondo={C.verde} tam={80} />}
    </>
  );
};
