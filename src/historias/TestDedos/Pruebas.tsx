// E112 · prueba 1 en montaje (un corte por dato: canto de 3 cm, dos manos, brazos estirados, hasta soltarte), élite (el
// cronómetro se dispara hasta 90–110 s), descanso y prueba 2 (Iker bloqueado; al final, la zona media de la tabla de Climbro).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Tabla, Barra, Persona, colgado, enPie, DE_PIE, Cam, Etiqueta, Crono, Regla, Cartel, colorTiempo, segundos, NORA, IKER, C, S, TABLA, cl, pop, type P } from "./comun";
import { Arde } from "./Inicio";

const Seguridad: React.FC<{ k: number }> = ({ k }) => <Cartel t={"AGARRE ABIERTO · CALIENTA ANTES\nSI EMPIEZAS, CANTO MÁS GRANDE"} x={540} y={1510} k={k} fondo={C.ambar} tam={36} />;

export const Prueba1: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), cortes = [0, pal("tres") ?? 25, pal("dos") ?? 50, pal("estirados") ?? 70, pal("soltarte") ?? 95].map((v, i) => (i ? v - 3 : 0));
  let i = 0; cortes.forEach((v, j) => { if (f >= v) i = j; });
  const k = f - cortes[i], b = colgado(430, 0), s = segundos(f, 0, 1);
  const cam = [{ cx: 520, cy: 900, z: 1.05 }, { cx: 430, cy: TABLA + 40, z: 2.2 }, { cx: 450, cy: TABLA + 80, z: 1.9 }, { cx: 480, cy: 860, z: 1.25 }, { cx: 520, cy: 900, z: 1.15 }][i];
  const zz = cam.z * (1 + k * 0.002);
  return (
    <>
      <Svg><Sala />
        <Cam cx={cam.cx} cy={cam.cy} z={zz}>
          <Tabla x={430} marca={i === 1 ? k / 8 : 0} />
          <Persona p={b.p} a={b.a} quien={NORA} detras={i !== 2} cara="esfuerzo" tiembla={i === 4 ? Math.sin(f * 2.4) * 3 : 0} />
          {i === 3 && <path d={`M${b.p.x - 6} ${TABLA + 10} L${b.p.x} ${b.p.y - 60}`} stroke={C.verde} strokeWidth={10} strokeDasharray="22 14" opacity={Math.min(1, k / 6)} />}
          {i === 4 && <Arde x={b.p.x - 24} y={690} k={k / 10} f={f} />}
        </Cam>
      </Svg>
      <Etiqueta t="PRUEBA 1/2 · DEDOS" k={12} />
      {i === 4 && <Crono s={s} k={k + 1} color={C.blanco} />}
      {i === 1 && <Cartel t="CANTO DE 3 cm" x={540} y={1180} k={k} fondo={C.ambar} tam={64} />}
      {i === 2 && <Cartel t="A DOS MANOS" x={540} y={1180} k={k} fondo={C.cian} tam={64} />}
      {i === 3 && <Cartel t="BRAZOS ESTIRADOS" x={540} y={1380} k={k} fondo={C.verde} tam={60} />}
      {i === 4 && <Cartel t="HASTA SOLTARTE" x={540} y={1380} k={k} fondo={C.rojo} color="#fff" tam={60} />}
      <Seguridad k={12} />
    </>
  );
};
export const Elite: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = pal("noventa") ?? 30, s = interpolate(f, [0, fN, d], [38, 92, 108], cl), b = colgado(430, 0.01 * Math.sin(f * 0.4));
  const enElite = s >= 90;
  return (
    <>
      <Svg><Sala />
        <Cam cx={520} cy={880} z={interpolate(f, [0, d], [1.15, 1.35], cl)}>
          <Tabla x={430} />
          <Persona p={b.p} a={b.a} quien={NORA} detras cara={enElite ? "esfuerzo" : "dolor"} tiembla={Math.sin(f * 2.6) * 5} />
          <Arde x={b.p.x - 24} y={690} k={1} f={f} />
        </Cam>
      </Svg>
      <Etiqueta t="¿Y LOS DE ÉLITE?" k={f + 6} color={C.verde} />
      <Crono s={s} k={12} color={colorTiempo(s)} />
      <Regla s={s} k={12} elite={0.4 + 0.6 * Math.min(1, Math.max(0, (f - fN + 8) / 8))} />
      {enElite && <Cartel t="ÉLITE: 90–110 s" x={540} y={1180} k={f - fN + 4} fondo={C.verde} tam={76} />}
    </>
  );
};
export const Descanso: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame(), fS = pal("segunda") ?? 30, p = enPie(360), sac = Math.sin(f * 0.9) * 30;
  const a = { ...DE_PIE, brazoA: [40 + sac, -20 + sac] as [number, number], brazoB: [-40 - sac, 20 - sac] as [number, number] };
  return (
    <>
      <Svg><Sala />
        <Cam cx={560} cy={1100} z={0.95}>
          <Barra x={820} />
          <Persona p={p} a={a} quien={NORA} cara="alivio" />
        </Cam>
      </Svg>
      <Cartel t="DESCANSA" x={540} y={560} k={f + 4} fondo={C.cian} tam={84} />
      <Cartel t="(O HAZLA OTRO DÍA)" x={540} y={680} k={f - 8} fondo={C.blanco} tam={40} />
      <Etiqueta t="PRUEBA 2/2 →" k={f - fS + 2} color={C.mostaza} />
    </>
  );
};
export const Prueba2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fB = pal("barbilla") ?? 30, fF = pal("baje") ?? 90;
  const cae = interpolate(f, [fF, fF + 8], [1, 0.82], cl), b = colgado(500, cae), s = interpolate(f, [0, fF], [0, 41], cl);
  const z = interpolate(f, [0, fF], [1.25, 1.45], cl);
  return (
    <>
      <Svg><Sala />
        <Cam cx={540} cy={800} z={f > fF + 14 ? 0.95 : z}>
          <Barra x={500} />
          <Persona p={b.p} a={b.a} quien={IKER} cara={f > fF ? "dolor" : "esfuerzo"} tiembla={Math.sin(f * 2.4) * (f > fF - 30 ? 4 : 1)} />
          <path d={`M160 ${TABLA - 20} H840`} stroke={f > fF ? C.rojo : C.verde} strokeWidth={10} strokeDasharray="24 16" opacity={Math.min(1, (f - fB + 4) / 6)} />
        </Cam>
      </Svg>
      <Etiqueta t="PRUEBA 2/2 · BLOQUEO" k={12} color={C.mostaza} />
      <Crono s={s} k={12} color={f > fF ? C.rojo : C.blanco} />
      {f < fF && <Cartel t={"BARBILLA ARRIBA\nCODOS A 90°"} x={540} y={1300} k={f - fB + 2} fondo={C.verde} tam={54} />}
      {f >= fF && <Cartel t={"ZONA MEDIA (TABLA DE CLIMBRO)\nCHICOS: 36–54 s\nCHICAS: 28–43 s"} x={540} y={1330} k={f - fF - 6} fondo={C.blanco} tam={52} />}
    </>
  );
};
export { S, pop };
