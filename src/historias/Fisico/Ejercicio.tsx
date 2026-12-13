// E108 · un ejercicio explicado: el atleta lo hace en bucle, el contador sube hasta la cifra del reto y, al decir
// el detalle técnico, sale la guía verde (línea de la barbilla, plomada sin balanceo, pecho al suelo, brazos y piernas arriba).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Chip, Contador, Check, rep, reloj, cl, sale, COL, BARRA, SUELO, type P } from "./comun";
import { Mover, Camara, ETIQUETA, conBarra, type Ejer } from "./Mover";

type Conf = { e: Ejer; de: number; a: number; w: string; ok: string; periodo: number; m: string[] };
const CONF: Record<string, Conf> = {
  dominadas: { e: "dominadas", de: 8, a: 10, w: "barbilla", ok: "BARBILLA ARRIBA", periodo: 34 , m: ["ESPALDA", "BÍCEPS"] },
  rodillas: { e: "rodillas", de: 18, a: 20, w: "balancearte", ok: "SIN BALANCEO", periodo: 34 , m: ["ABDOMINALES"] },
  flexiones: { e: "flexiones", de: 28, a: 30, w: "roce", ok: "CASI AL SUELO", periodo: 30 , m: ["PECHO", "TRÍCEPS"] },
  superman: { e: "superman", de: 38, a: 40, w: "segundo", ok: "1 SEGUNDO ARRIBA", periodo: 44 , m: ["LUMBARES", "GLÚTEOS"] },
  colgado: { e: "colgado", de: 0, a: 59, w: "ardan", ok: "", periodo: 1 , m: ["ANTEBRAZOS"] },
};

/** Músculos que trabajan (debajo de la etiqueta), con el punto rojo que late como el músculo. */
const Musculos: React.FC<{ nombres: string[]; k: number; f: number }> = ({ nombres, k, f }) => k <= 0 ? null : (
  <div style={{ position: "absolute", left: 60, top: 650, display: "flex", flexDirection: "column", gap: 10 }}>
    {nombres.map((n, i) => <div key={n} style={{ display: "flex", alignItems: "center", gap: 12, transform: `translateX(${-40 * (1 - sale((k - i * 4) / 8))}px)`, opacity: sale((k - i * 4) / 6), fontFamily: "Figtree", fontWeight: 800, fontSize: 46, color: COL.tinta, background: "rgba(255,255,255,.92)", borderRadius: 24, padding: "4px 22px 6px 14px", width: "fit-content" }}>
      <span style={{ width: 26, height: 26, borderRadius: 13, background: COL.rojo, opacity: 0.6 + 0.4 * Math.sin(f * 0.32) }} />{n}
    </div>)}
  </div>
);

/** Guía verde sobre el gesto. */
const Guia: React.FC<{ e: Ejer; k: number }> = ({ e, k }) => {
  if (k <= 0) return null;
  const o = Math.min(1, k / 6), g = { stroke: COL.verde, strokeWidth: 10, strokeDasharray: "26 18", fill: "none", strokeLinecap: "round" as const, opacity: o };
  if (e === "dominadas") return <path d={`M${120} ${BARRA - 40} H${120 + 840 * sale(k / 10)}`} {...g} />;
  if (e === "rodillas") return <path d={`M${500} ${BARRA + 20} V${BARRA + 20 + 760 * sale(k / 10)}`} {...g} />;
  if (e === "flexiones") return <circle cx={640} cy={SUELO - 40} r={80 * sale(k / 8)} {...g} strokeDasharray="0" />;
  if (e === "superman") return <g opacity={o}>{[[220, SUELO - 120], [860, SUELO - 120]].map(([x, y], i) => <path key={i} d={`M${x} ${y + 40} V${y - 40 * sale(k / 8)} m-26 26 l26 -26 l26 26`} stroke={COL.verde} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</g>;
  return null;
};

export const Ejercicio: React.FC<P> = ({ e, d, pal }) => {
  const f = useCurrentFrame(), c = CONF[e.visual ?? "dominadas"], fw = pal(c.w) ?? d - 30;
  let v = 0, n = c.de, arde = 0, txt: string | undefined, dk = 99;
  if (c.e === "colgado") {
    const s = interpolate(f, [0, d - 10], [1, 59], cl); txt = reloj(s); arde = interpolate(f, [fw - 6, fw + 10], [0, 1], cl);
  } else {
    const r = rep(f, 0, (c.a - c.de) * c.periodo, c.a - c.de);
    n = Math.min(c.a, c.de + r.n); v = n >= c.a ? interpolate(f, [(c.a - c.de) * c.periodo, (c.a - c.de) * c.periodo + 12], [0, 1], cl) : r.v;
    if (c.e === "superman") v = Math.min(1, v * 1.4);
    dk = n > c.de && n <= c.a && f < (c.a - c.de) * c.periodo + 6 ? f % c.periodo : 99;
  }
  // tras la última repetición se queda en la posición clave (barbilla arriba, rodillas arriba, pecho abajo, despegado)
  return (
    <>
      <Svg>
        <Camara e={c.e}><Sala barra={conBarra(c.e)} />
        <Mover e={c.e} v={v} f={f} arde={arde} />
        <Guia e={c.e} k={f - fw + 2} /></Camara>
      </Svg>
      <Chip texto={ETIQUETA[c.e]} k={12} />
      <Musculos nombres={c.m} k={f - 6} f={f} />
      <Contador n={n} texto={txt} k={12} dk={dk} color={c.e === "colgado" && arde > 0.5 ? COL.rojo : n >= c.a ? COL.verde : COL.tinta} />
      {c.ok && <Check texto={c.ok} k={f - fw + 2} />}
      {c.e === "colgado" && <Check texto="ARDEN" k={f - fw - 2} color={COL.rojo} icono="!" />}
    </>
  );
};
