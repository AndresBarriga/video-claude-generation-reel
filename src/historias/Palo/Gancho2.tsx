// E90B · gancho nuevo («empezar por el final»): fotograma 0 = primer plano de la 2.ª chapa con la cinta roja saltando,
// rótulo grande «LOS DOS AL SUELO»; la cámara abre y se ven caer los dos al suelo. Con «palo», el palo fantasma señala la chapa.
import React from "react";
import { interpolate, useCurrentFrame, Easing } from "remotion";
import { Persona, Soga, Polvo, Destello, caeSuelo, POSE, REPARTO } from "../../piezas/kit";
import { Pared, PaloMundo, Pill, VIA, AP, XI, T, cl, type P } from "./comun";
import { Dani } from "./Inicio";
import { DosCintas, M2, CH1, CH2 } from "./Caso";

const EL = REPARTO.el, ASE = REPARTO.tu;

export const PGancho2: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fPa = pal("palo.") ?? pal("palo") ?? Math.round(d * 0.8);
  const fSa = 2; // la cinta salta casi en el fotograma 0
  const p0 = { x: VIA.hipX(M2.y - 40), y: M2.y - 40 };
  const kS = Math.max(0, f - fSa), c = caeSuelo(VIA, kS, p0, POSE.cae, p0.x - 60);
  // cámara: primer plano de la chapa (z 3) → plano de los dos en el suelo (z 1.2)
  const t = interpolate(f, [4, 26], [0, 1], { ...cl, easing: Easing.inOut(Easing.cubic) });
  const cx = CH2.x - 40 + (XI - 220 - (CH2.x - 40)) * t, cy = CH2.y - 170 + (VIA.pie - 530 - CH2.y + 170) * t, z = 3 - 1.8 * t;
  const sh = c.j >= 0 && c.j < 8 ? Math.sin(c.j * 2.4) * 10 : 0;
  return (
    <>
      <Pared cx={cx} cy={cy} z={z} sh={sh}>
        <DosCintas cae={f - fSa} />
        <circle cx={CH1.x + 4} cy={CH1.y} r={11} fill="#B8C0C8" stroke={T} strokeWidth={4} />
        <Dani aspecto={ASE} alza={1} comba={0.05} cara={c.j >= 0 ? "dolor" : "miedo"} />
        <Soga pts={[AP, { x: c.x + 18, y: c.y - 6, sag: 80 }]} />
        <Persona p={c} ang={c.ang} aspecto={EL} cara={c.j >= 0 ? "dolor" : "miedo"} rot={c.rot} />
        <Destello x={CH2.x} y={CH2.y + 20} k={f - fSa} r={70} />
        <Polvo x={c.x} k={c.j} suelo={VIA.suelo} />
        {f >= fPa - 4 && <PaloMundo de={{ x: XI + 40, y: VIA.pie - 110 }} a={{ x: CH2.x + 4, y: CH2.y + 2 }} fantasma color="#E5483B" />}
      </Pared>
      <Pill t="LOS DOS AL SUELO" top={470} k={f + 8} tam={78} />
      {f >= fPa - 4 && <Pill t="CHAPADA CON EL PALO" top={1330} k={f - fPa + 4} neutro tam={54} />}
    </>
  );
};
