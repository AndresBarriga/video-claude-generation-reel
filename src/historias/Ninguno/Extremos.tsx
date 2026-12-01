// E89 · gancho y cierre. Gancho: alguien llega a la reunión, «VÍA HECHA ✓»… y en «después» la pantalla se parte en las cuatro
// reuniones vacías de los casos (escenarios distintos). Cierre: comprueba cuerda atada + por la reunión + cinta dentro, pregunta
// «¿me tienes?» → «¡te tengo!», y el remate «La vía estaba hecha. El peligro no.» con «Mándaselo a quien escala contigo».
import React from "react";
import { useCurrentFrame } from "remotion";
import { Envio, nudo } from "../../piezas/kit";
import { Encuadre, MUNECOS, HIP, ANCLA, cuerdaBuena, Falla, Grande, COL, F, T, pop, type P } from "./comun";
import { OchoMini } from "./Casos1";

const LUGARES = ["VIRGINIA", "PILOT MOUNTAIN", "VERMONT"];

/** Gancho (reglas de arranque 1-dic): plano CERRADO de ella colgada en la reunión + titular grande con la paradoja desde el
 *  fotograma 0; en «después» la cámara se abre (revelación del vacío) y entran los tres lugares, uno a uno, sobre fondo claro. */
export const NGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = (pal("después") ?? Math.round(d * 0.5)) - 2;
  const t = Math.max(0, Math.min(1, (f - fD) / 14)), e = 1 - Math.pow(1 - t, 3);
  const cx = HIP.p.x + 40 * e, cy = HIP.p.y - 60 + 190 * e, z = 2.3 - 1.25 * e;
  return (
    <>
      <Encuadre esc="gris" quien={MUNECOS.cierre} cuerda={cuerdaBuena()} cara="alivio" cx={cx} cy={cy} z={z} extra={<OchoMini x={nudo(HIP.p).x} y={nudo(HIP.p).y + 4} />} />
      <Grande t={"NINGUNO SE CAYÓ\nESCALANDO"} top={420} k={12} tam={92} fondo="#fff" />
      {f >= fD && <Grande t={"TODOS: CON LA VÍA\nYA HECHA"} top={1100} k={f - fD} tam={64} fondo={COL.amarillo} />}
      {LUGARES.map((l, i) => { const k = f - fD - 10 - i * 6; return k > 0 && <div key={l} style={{ position: "absolute", top: 1300 + i * 82, left: 0, right: 0, margin: "0 auto", width: "fit-content", transform: `scale(${pop(k)})`, fontFamily: F, fontWeight: 900, fontSize: 46, color: T, background: "#fff", border: `5px solid ${T}`, borderRadius: 22, padding: "6px 16px", whiteSpace: "nowrap" }}>{l}</div>; })}
    </>
  );
};

export const NCierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("atada") ?? 6, fR = pal("reunión,") ?? 30, fM = pal("mosquetón…") ?? 50, fP = pal("pregunta") ?? 70;
  const fE = pal("mándaselo") ?? Math.round(d * 0.7), fH = pal("estaba") ?? Math.round(d * 0.82);
  const fila = (t: string, k: number) => k > 0 && <div style={{ display: "flex", alignItems: "center", gap: 18, transform: `scale(${pop(k)})`, transformOrigin: "left center" }}><div style={{ width: 66, height: 66, borderRadius: 33, background: COL.verde, border: `6px solid ${T}`, color: "#fff", fontFamily: F, fontWeight: 900, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div><div style={{ fontFamily: F, fontWeight: 900, fontSize: 46, color: "#fff", textShadow: "0 3px 8px #000" }}>{t}</div></div>;
  return (
    <>
      <Encuadre esc="gris" quien={MUNECOS.cierre} cuerda={cuerdaBuena()} cara={f > fP + 20 ? "alivio" : "serio"} extra={<OchoMini x={nudo(HIP.p).x} y={nudo(HIP.p).y + 4} />} />
      {f < fH - 2 && <div style={{ position: "absolute", left: 60, top: 1120, display: "flex", flexDirection: "column", gap: 14 }}>
        {fila("Cuerda atada al arnés", f - fA + 2)}
        {fila("Pasada por la reunión", f - fR + 2)}
        {fila("Cinta dentro del mosquetón", f - fM + 2)}
      </div>}
      {f >= fP && f < fH - 2 && <Falla t="¿ME TIENES?" top={560} k={f - fP} ok />}
      {f >= fP + 16 && f < fH - 2 && <Grande t="¡TE TENGO!" top={700} k={f - fP - 16} tam={60} fondo={COL.amarillo} />}
      {f >= fH - 2 && <Grande t={"LA VÍA ESTABA HECHA.\nEL PELIGRO NO."} top={760} k={f - fH + 2} tam={74} fondo="#fff" />}
      <Envio a="quien escala contigo" k={(f - fE + 2) / 8} top={1500} />
    </>
  );
};
