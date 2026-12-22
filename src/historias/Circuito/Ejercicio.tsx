// E108 · un ejercicio explicado: el atleta lo hace en bucle, el contador sube hasta la cifra del reto y, al decir
// el detalle técnico, sale la guía verde (línea de la barbilla, plomada sin balanceo, pecho al suelo, brazos y piernas arriba).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Svg, Sala, Chip, Contador, Check, rep, reloj, cl, sale, COL, BARRA, SUELO, type P } from "./comun";
import { Mover, Camara, ETIQUETA, conBarra, conRegleta, type Ejer } from "./Mover";

type Conf = { e: Ejer; de: number; a: number; w: string; ok: string; periodo: number; m: string[] };
const CONF: Record<string, Conf> = {
  colgadas: { e: "colgadas", de: 0, a: 6, w: "caliente:", ok: "YA EN CALIENTE", periodo: 30, m: ["DEDOS", "ANTEBRAZOS"] },
  piernas: { e: "rodillas", de: 0, a: 10, w: "balancearte.", ok: "SIN BALANCEO", periodo: 18, m: ["ABDOMINALES"] },
  travesia: { e: "travesia", de: 0, a: 0, w: "bajar.", ok: "FÁCIL Y SIN BAJAR", periodo: 1, m: ["ANTEBRAZOS", "PIES"] },
  dominadas: { e: "dominadas", de: 0, a: 8, w: "despacio.", ok: "SUBES RÁPIDO · BAJAS DESPACIO", periodo: 16, m: ["ESPALDA", "BÍCEPS"] },
  rodillas: { e: "rodillas", de: 18, a: 20, w: "balancearte", ok: "SIN BALANCEO", periodo: 34 , m: ["ABDOMINALES"] },
  flexiones: { e: "flexiones", de: 0, a: 15, w: "tira.", ok: "ESCALAR SOLO TIRA", periodo: 8, m: ["PECHO", "TRÍCEPS"] },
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
  let v = 0, n = c.de, arde = 0, txt: string | undefined, dk = 99, caja = 0;
  if (c.e === "travesia") {
    const s = interpolate(f, [0, d - 6], [180, 0], cl); txt = reloj(s); v = f / 16; arde = interpolate(f, [0, d], [0, 0.8], cl);
  } else if (c.e === "colgadas") {
    // 7 s colgado / 3 s abajo, acelerado: 30 fotogramas por repetición
    const r = Math.min(c.a, Math.floor(f / c.periodo)); n = Math.min(c.a, r + 1); v = (f % c.periodo) / c.periodo; txt = v < 0.7 ? `${n}/6 · 7s` : `${n}/6 · 3s`;
    arde = interpolate(f, [0, d], [0.1, 0.7], cl); caja = sale((f - (pal("apoyados.") ?? d) + 10) / 10); dk = f % c.periodo;
  } else {
    const r = rep(f, 0, (c.a - c.de) * c.periodo, c.a - c.de);
    n = Math.min(c.a, c.de + r.n); v = n >= c.a ? interpolate(f, [(c.a - c.de) * c.periodo, (c.a - c.de) * c.periodo + 12], [0, 1], cl) : r.v;
    dk = n > c.de && n <= c.a && f < (c.a - c.de) * c.periodo + 6 ? f % c.periodo : 99;
  }
  return (
    <>
      <Svg>
        <Camara e={c.e}><Sala barra={conBarra(c.e)} regleta={conRegleta(c.e)} caja={caja} />
        <Mover e={c.e} v={v} f={f} arde={arde} apoya={caja} />
        <Guia e={c.e} k={f - fw + 2} /></Camara>
      </Svg>
      <Chip texto={ETIQUETA[c.e]} k={12} />
      <Musculos nombres={c.m} k={f - 6} f={f} />
      <Contador n={n} texto={txt} k={12} dk={dk} color={n >= c.a && c.a > 0 ? COL.verde : COL.tinta} />
      {c.ok && !(c.e === "colgadas" && caja > 0.3) && <Check texto={c.ok} k={f - (c.e === "colgadas" ? 8 : fw - 2)} top={c.e === "flexiones" ? 800 : c.e === "colgadas" ? 1180 : 1360} />}
      {c.e === "colgadas" && caja > 0.3 && <Check texto="SI CUESTA: PIES APOYADOS" k={f - (pal("apoyados.") ?? d) + 12} top={1180} color={COL.acero} icono="↓" />}
    </>
  );
};
