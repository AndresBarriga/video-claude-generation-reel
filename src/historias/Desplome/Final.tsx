// 6 · «El reto: dos semanas en el desplome del roco, un drop knee en cada movimiento en el que no fuerces la rodilla.»
//     Lámina para guardar sobre Fermín repitiendo el drop knee al fondo.
// 7 · «Mándaselo a quien escala los desplomes de frente.» Vuelve al fotograma 0 (bucle).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Fermin } from "../../piezas/Fermin";
import { fuenteTexto, fuenteTitulo } from "../../tema";
import { Cam, COL, Lateral, Titular, Objetivo, Pared, PRESAS, Svg, T, cl, cuerpo, pop, sale, type P } from "./comun";
import { Colgado } from "./Inicio";

export const Ejercicio: React.FC<P> = ({ pal }) => {
  const f = useCurrentFrame();
  const paso = 1.6 + 1.4 * (0.5 - 0.5 * Math.cos(f / 14)), c = cuerpo(paso);
  const items = [["2 SEMANAS", pal("semanas") ?? 10], ["DESPLOME DEL ROCO", pal("roco.") ?? 30], ["AUNQUE NO HAGA FALTA", pal("falta,") ?? 55], ["SIN FORZAR LA RODILLA", pal("rodilla.") ?? 80]] as const;
  return (
    <>
      <Svg>
        <Cam z={1} cx={c.h.x} cy={1100}>
          <Pared presas={PRESAS} />
          <Objetivo f={f} brillo={0.4} />
          <Fermin x={c.h.x} y={c.h.y} s={1.15} pose={c.pose} cara="normal" mira={0} cuerdaX={c.h.x + 10} sombra />
        </Cam>
        <rect x={0} y={0} width={1080} height={1920} fill="#ECE6DC" opacity={0.55} />
      </Svg>
      <div style={{ position: "absolute", left: 90, right: 90, top: 520, background: "#fff", border: `8px solid ${T}`, borderRadius: 34, padding: "34px 40px", transform: `scale(${pop(f + 2)})` }}>
        <div style={{ fontFamily: fuenteTitulo, fontWeight: 900, fontSize: 70, color: T, textAlign: "center", marginBottom: 22 }}>EL RETO</div>
        {items.map(([t, k], i) => <div key={i} style={{ fontFamily: fuenteTexto, fontWeight: 800, fontSize: 44, color: T, padding: "14px 0", borderTop: i ? "3px solid #E5DED2" : "none", opacity: sale((f - k + 4) / 8), transform: `translateX(${(1 - sale((f - k + 4) / 8)) * -40}px)` }}>
          <span style={{ color: i === 3 ? COL.rojo : COL.verde, marginRight: 18 }}>{i === 3 ? "!" : "✓"}</span>{t}</div>)}
      </div>
    </>
  );
};

export const Cierre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  const vuelta = sale((f - (d - 22)) / 14), c = cuerpo(3 - 3 * vuelta, 1 - vuelta);
  return (
    <>
    <Svg>
      {vuelta >= 1 ? <Colgado f={f} z={1.12} /> : <Cam z={interpolate(vuelta, [0, 1], [1.02, 1.12], cl)} cx={c.h.x - 40} cy={1060}>
        <Pared presas={PRESAS} />
        <Objetivo f={f} brillo={vuelta} />
        <Fermin x={c.h.x} y={c.h.y} s={1.15} pose={c.pose} cara="normal" mira={vuelta > 0.5 ? 0 : 1} tinteBrazos={vuelta > 0.5 ? COL.rojo : undefined} cuerdaX={c.h.x + 10} sombra />
      </Cam>}
      <Lateral x={50} y={1120} s={0.95} cerca={1 - vuelta} />
    </Svg>
    {vuelta >= 1 && <Titular l1="NO ES FUERZA:" l2="ES LA CADERA" k2={-99} top={430} oculta2 />}
    </>
  );
};
