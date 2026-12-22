// E124 · apertura (calcada de E108): seis colgadas, ocho dominadas, diez elevaciones, quince flexiones, tres minutos de travesía, tres rondas.
// E108 · apertura: un corte por ejercicio, cada uno al decirlo, con su etiqueta y su contador ya en la cifra del reto.
// Fotograma 0: el atleta grande a media dominada, «DOMINADAS ×10». Cierra con la pose y la insignia «ESCALADOR».
import React from "react";
import { useCurrentFrame } from "remotion";
import { Svg, Sala, Chip, Contador, Check, rep, reloj, COL, type P } from "./comun";
import { Mover, Camara, ETIQUETA, conBarra, conRegleta, type Ejer } from "./Mover";

type Corte = { w: string; e: Ejer; n?: number; chip?: string; t?: string };
const CORTES: Corte[] = [
  { w: "", e: "colgadas", n: 6 },
  { w: "ocho", e: "dominadas", n: 8 },
  { w: "diez", e: "rodillas", n: 10 },
  { w: "quince", e: "flexiones", n: 15 },
  { w: "travesía", e: "travesia", t: reloj(180) },
  { w: "repites", e: "dominadas", chip: "RONDA 3/3", n: 3, t: "×3" },
  { w: "escalador.", e: "posa" },
];

export const Apertura: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame();
  const ini = CORTES.map((c, i) => (i === 0 ? 0 : pal(c.w) ?? 9999));
  let i = 0; ini.forEach((v, j) => { if (f >= v) i = j; });
  const c = CORTES[i], f0 = ini[i], k = f - f0;
  const v = c.e === "posa" ? 0 : c.e === "travesia" ? k / 18 : c.e === "colgadas" ? ((f % 30) / 30) : rep(f + (i === 0 ? 9 : 0), f0, f0 + 300, 300 / 20).v;
  const fin = c.e === "posa";
  return (
    <>
      <Svg>
        <Camara e={c.e}><Sala barra={conBarra(c.e)} regleta={conRegleta(c.e)} />
        <Mover e={c.e} v={v} f={f} arde={c.e === "colgadas" ? 0.5 : 0} /></Camara>
      </Svg>
      {!fin && <Chip key={"c" + i} texto={c.chip ?? ETIQUETA[c.e]} k={i === 0 ? 12 : k + 1} />}
      {!fin && <Contador key={"n" + i} n={c.n ?? 0} texto={c.t} k={i === 0 ? 12 : k + 1} dk={k} color={c.chip ? COL.verde : COL.tinta} />}
      {fin && <Check texto="ESCALADOR" k={k + 1} top={560} color="#E0A21B" icono="★" />}
    </>
  );
};
