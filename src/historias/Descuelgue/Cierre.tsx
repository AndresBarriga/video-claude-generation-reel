// E85 · escena 8. Mismo plano que el gancho: la cuerda se acaba otra vez… y el nudo para en el grigri. Irene queda colgada,
// entera (no llega al suelo: el nudo te PARA, no te baja). «Mándaselo a quien te baja» y bucle al fotograma 0 del gancho.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Lupa, Envio, bucle } from "../../piezas/kit";
import { Bajada, Barras, GrigriCabo, V, FIN_M, bajando, Grande, COL, type P } from "./comun";

export const DCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fFin = 26, fV = pal("vigilar") ?? 40, fM = pal("mándaselo") ?? 100, b = bucle(f, d, 12);
  const m = f < fFin ? FIN_M + V * (fFin - f) : FIN_M, cuerda = m - FIN_M, para = f >= fFin;
  const rebote = para && f < fFin + 14 ? Math.sin((f - fFin) * 1.6) * 30 * (1 - (f - fFin) / 14) : 0;
  const a = bajando(m, f / 40), p = { x: a.p.x, y: a.p.y + rebote };
  // al final vuelve el plano del gancho (Irene más arriba, contador lleno) para empalmar con el fotograma 0
  const g = bajando(12.2);
  return (
    <>
      <AbsoluteFill style={{ opacity: 1 - b }}>
        <Bajada cx={560} cy={a.p.y + 120} z={1.25} p={p} ang={a.ang} cara={para ? "alivio" : "miedo"} />
        <Barras sueloM={m} cuerdaM={cuerda} k={20} />
        <Lupa x={300} y={1300} r={210} fondo={para ? "#D7F0DF" : "#DDE7F1"} k={1}>
          <g transform="scale(0.55) translate(0 -60)"><GrigriCabo cabo={Math.max(70, cuerda * 95 + 70)} corre={(para ? fFin : f) * 30} nudoFin /></g>
        </Lupa>
        {f < fV - 2 && <Grande t="EL NUDO TE PARA" top={1560} k={f - fFin} tam={64} fondo={COL.verde} color="#fff" />}
        {f < fM - 2 && <Grande t="VIGILA EL EXTREMO" top={1560} k={f - fV + 2} tam={64} fondo={COL.amarillo} />}
        <Envio a="quien te asegura" k={(f - fM + 2) / 8} top={1570} />
      </AbsoluteFill>
      {b > 0 && <AbsoluteFill style={{ opacity: b }}><Bajada cx={560} cy={g.p.y + 120} z={1.25} p={g.p} ang={g.ang} /></AbsoluteFill>}
    </>
  );
};
