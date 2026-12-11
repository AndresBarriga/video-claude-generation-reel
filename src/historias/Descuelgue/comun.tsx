// E85 «Te están bajando… y se acaba la cuerda». Hilo visual: EL CONTADOR DE CUERDA (barras SUELO / CUERDA) y el cabo
// que corre hacia el grigri. Roca de día (formato §7: nada oscuro en el arranque). Irene baja, Dani asegura (reparto de E79–E81).
import React from "react";
import { crearVia, PERFILES, Plano, Persona, Asegurador, Soga, Reunion, aparato, nudo, accDescolgar, PM, type Via } from "../../piezas/kit";
import { IRENE_BASE as IRENE, DANI_BASE as DANI, COL, F, pop, cl, c01, Grande, golpe, Svg, type P } from "../Frenada/comun";
export { IRENE, DANI, COL, F, pop, cl, c01, Grande, golpe, Svg, type P };

export const ROJO = "#E5483B", NAR = "#FF6A1F", T = "#050B14";
/** Vía de 16 m: chapas cada 2 m y reunión arriba. Dani asegura en x = XA. */
export const VL: Via = crearVia({ perfil: PERFILES.vertical, metros: [2.5, 4.5, 6.5, 8.5, 10.5, 12.5, 14.5] });
export const XA = 300, ANCLA = { x: VL.xF(VL.aM(16)) - 8, y: VL.aM(16) };
/** Metros del suelo a los pies para la cadera y. */
export const suelo = (y: number) => Math.max(0, VL.metros(y) - 0.8);
/** Cadera para que los pies estén a `m` metros del suelo. */
export const yDe = (m: number) => VL.aM(m + 0.8);
/** Velocidad del descuelgue (m por fotograma) y altura a la que se acaba la cuerda (m de suelo). */
export const V = 0.1, FIN_M = 7;

/** Plano de roca con la vía, la reunión y la cuerda del descuelgue: grigri → chapas → reunión → Irene (cadera p).
 *  `suelta` = la cuerda ya ha salido del grigri (el tramo de abajo cuelga de las chapas y sube con ella). */
export const Bajada: React.FC<{ cx: number; cy: number; z: number; sh?: number; p: { x: number; y: number }; ang: any; cara?: any; rot?: number; aseg?: Partial<React.ComponentProps<typeof Asegurador>>; suelta?: number; sinCuerda?: boolean; escalando?: boolean; children?: React.ReactNode }> = (o) => {
  const ap = aparato(VL, XA), chs = VL.chapas.map((_, i) => VL.mos(i));
  const fin = o.suelta ? { x: ap.x + 40, y: ap.y - 260 - 900 * o.suelta } : ap;
  return (
    <Plano via={VL} cx={o.cx} cy={o.cy} z={o.z} sh={o.sh} decorado="roca">
      <Reunion x={ANCLA.x} y={ANCLA.y} />
      <Asegurador via={VL} x={XA} aspecto={DANI} hacia={chs[0]} comba={0.04} alza={1} pilaR={0.001} {...o.aseg} />
      {!o.sinCuerda && <Soga pts={o.escalando ? [ap, ...chs.filter((c) => c.y > o.p.y + 40), { ...nudo(o.p), sag: 30 }] : [fin, ...chs, ANCLA, { ...nudo(o.p), sag: 6 }]} />}
      <Persona p={o.p} ang={o.ang} aspecto={IRENE} cara={o.cara ?? "normal"} rot={o.rot} />
      {o.children}
    </Plano>
  );
};
/** Irene bajando: pies a `m` metros del suelo. */
export const bajando = (m: number, t = 0) => accDescolgar(VL, yDe(m), yDe(m), t);

/** Barras del contador (pantalla, a la derecha). `sueloM` y `cuerdaM` en metros; la de cuerda se pone roja al acercarse a 0. */
export const Barras: React.FC<{ sueloM: number; cuerdaM: number; k: number; top?: number }> = ({ sueloM, cuerdaM, k, top = 560 }) => {
  const e = pop(k);
  if (e <= 0) return null;
  const fila = (t: string, v: number, max: number, col: string) => (
    <div style={{ marginBottom: 22 }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: F, fontWeight: 900, fontSize: 40, color: T }}><span>{t}</span><span style={{ color: col }}>{v.toFixed(0)} m</span></div>
      <div style={{ height: 34, borderRadius: 17, background: "#fff", border: `6px solid ${T}`, overflow: "hidden" }}><div style={{ width: `${c01(v / max) * 100}%`, height: "100%", background: col }} /></div>
    </div>
  );
  const rojo = cuerdaM < 1.5;
  return (
    <div style={{ position: "absolute", top, right: 40, width: 330, background: "rgba(255,248,238,.94)", border: `7px solid ${T}`, borderRadius: 34, padding: "18px 22px 0", transform: `scale(${e})`, transformOrigin: "right top", boxShadow: "0 12px 0 rgba(20,33,58,.22)" }}>
      {fila("SUELO", sueloM, 14, "#3D7BE0")}
      {fila("CUERDA", Math.max(0, cuerdaM), 14, rojo ? ROJO : NAR)}
    </div>
  );
};

/** Primer plano del grigri (mundo propio, centrado en 0,0): cuerda tensa hacia arriba y el cabo hacia abajo.
 *  `cabo` = px de cabo que quedan bajo el aparato (≤ 0: el extremo ya ha pasado y sale disparado hacia arriba).
 *  `nudoFin`: hay nudo en el extremo (se queda atascado en el aparato). `corre` mueve las marcas de la cuerda. */
export const GrigriCabo: React.FC<{ cabo: number; corre: number; nudoFin?: boolean; marca?: number }> = ({ cabo, corre, nudoFin, marca }) => {
  const c = nudoFin ? Math.max(70, cabo) : cabo, fuera = c < 0;
  const yFin = fuera ? 60 + c * 6 : 60 + c;
  const cuerdaD = fuera ? `M0 -700 L0 ${yFin}` : `M0 -700 L0 60 Q0 ${60 + Math.min(c, 260) * 0.6} ${-40} ${yFin}`;
  return (
    <g>
      <path d={cuerdaD} stroke={T} strokeWidth={58} fill="none" strokeLinecap="round" />
      <path d={cuerdaD} stroke={NAR} strokeWidth={44} fill="none" strokeLinecap="round" />
      <path d={cuerdaD} stroke="#FFC79E" strokeWidth={7} strokeDasharray="26 40" strokeDashoffset={-corre} fill="none" />
      {marca !== undefined && marca > -700 && marca < yFin && <g><rect x={-30} y={marca - 45} width={60} height={90} fill="#1B1F26" /><rect x={-30} y={marca - 45} width={60} height={90} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="10 8" /></g>}
      {nudoFin && !fuera && <g transform={`translate(${-40} ${yFin})`}><circle r={52} fill={T} /><circle r={42} fill="#E2561A" /><path d="M-26 -10 Q0 -34 26 -10 M-26 12 Q0 -10 26 12" stroke="#FFC79E" strokeWidth={6} fill="none" /></g>}
      {!nudoFin && !fuera && <g transform={`translate(${-40} ${yFin})`}>{[-12, 0, 12].map((dx) => <path key={dx} d={`M${dx} 14 q${dx * 0.6} 22 ${dx * 1.4} 38`} stroke="#FF8A4A" strokeWidth={7} strokeLinecap="round" fill="none" />)}</g>}
      <g transform="translate(0 0)">
        <rect x={-110} y={-170} width={220} height={250} rx={60} fill="#8C9AA8" stroke={T} strokeWidth={14} />
        <rect x={-70} y={-130} width={140} height={70} rx={30} fill="#B9C4CF" />
        <ellipse cx={30} cy={10} rx={46} ry={30} fill="#2B3039" stroke={T} strokeWidth={9} />
      </g>
    </g>
  );
};
export { PM, golpe as sacude };
void cl;
