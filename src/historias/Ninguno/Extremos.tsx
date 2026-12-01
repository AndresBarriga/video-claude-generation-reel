// E89 · gancho y cierre. Gancho: alguien llega a la reunión, «VÍA HECHA ✓»… y en «después» la pantalla se parte en las cuatro
// reuniones vacías de los casos (escenarios distintos). Cierre: comprueba cuerda atada + por la reunión + cinta dentro, pregunta
// «¿me tienes?» → «¡te tengo!», y el remate «La vía estaba hecha. El peligro no.» con «Mándaselo a quien escala contigo».
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Envio, nudo } from "../../piezas/kit";
import { Encuadre, Vacio, MUNECOS, HIP, cuerdaBuena, Falla, Grande, COL, F, T, pop, type P, type Escenario } from "./comun";
import { OchoMini } from "./Casos1";

const CUATRO: [Escenario, string][] = [["gris", "VIRGINIA"], ["arenisca", "PILOT MOUNTAIN"], ["desierto", "ARIZONA"], ["bosque", "VERMONT"]];

export const NGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = (pal("después") ?? Math.round(d * 0.5)) - 3;
  if (f < fD) return (
    <>
      <Encuadre esc="gris" quien={MUNECOS.cierre} cuerda={cuerdaBuena()} cara="alivio" z={1.35 + 0.004 * f} extra={<OchoMini x={nudo(HIP.p).x} y={nudo(HIP.p).y + 4} />} />
      <Grande t="VÍA HECHA ✓" top={1330} k={f + 10} tam={84} fondo={COL.verde} color="#fff" />
    </>
  );
  const k = f - fD;
  return (
    <AbsoluteFill style={{ background: T }}>
      {CUATRO.map(([esc, lugar], i) => {
        const e = pop((k - i * 3) * 1.3);
        return e <= 0 ? null : (
          <div key={lugar} style={{ position: "absolute", left: (i % 2) * 540 + 8, top: 380 + Math.floor(i / 2) * 560, width: 524, height: 548, overflow: "hidden", borderRadius: 26, transform: `scale(${e})` }}>
            <div style={{ position: "absolute", left: -250, top: -185, width: 1080, height: 1920, transform: "scale(0.75)", transformOrigin: "0 0" }}><Vacio esc={esc} k={20} /></div>
            <div style={{ position: "absolute", bottom: 14, left: 0, right: 0, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 40, color: "#fff", textShadow: "0 3px 8px #000" }}>{lugar}</div>
          </div>
        );
      })}
    </AbsoluteFill>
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
