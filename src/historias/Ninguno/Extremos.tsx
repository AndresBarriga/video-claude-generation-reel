// E89 · gancho y cierre. Gancho: alguien llega a la reunión, «VÍA HECHA ✓»… y en «después» la pantalla se parte en las cuatro
// reuniones vacías de los casos (escenarios distintos). Cierre: comprueba cuerda atada + por la reunión + cinta dentro, pregunta
// «¿me tienes?» → «¡te tengo!», y el remate «La vía estaba hecha. El peligro no.» con «Mándaselo a quien escala contigo».
import React from "react";
import { useCurrentFrame } from "remotion";
import { conMano, mix, POSE } from "../../piezas/kit";
import { Envio, nudo } from "../../piezas/kit";
import { Encuadre, MUNECOS, HIP, ANCLA, ABAJO, cuerdaBuena, Falla, Grande, COL, F, T, pop, type P } from "./comun";
import { OchoMini } from "./Casos1";

const LUGARES = ["VIRGINIA", "PILOT MOUNTAIN", "VERMONT"];

/** Gancho (reglas de arranque 1-dic): plano CERRADO de ella colgada en la reunión + titular grande con la paradoja desde el
 *  fotograma 0; en «después» la cámara se abre (revelación del vacío) y entran los tres lugares, uno a uno, sobre fondo claro. */
export const NGancho: React.FC<P> = (props) => ((props.e as any)?.arranque === "A" ? <NGanchoA {...props} /> : <NGanchoB {...props} />);

/** Parte común tras «después»: titular, «todos con la vía hecha» y los tres lugares. */
const Reveal: React.FC<{ f: number; fD: number }> = ({ f, fD }) => (
  <>
    <Grande t={"NINGUNO SE CAYÓ\nESCALANDO"} top={420} k={12} tam={92} fondo="#fff" />
    {f >= fD && <Grande t={"TODOS: CON LA VÍA\nYA HECHA"} top={1100} k={12} tam={64} fondo={COL.amarillo} />}
    {LUGARES.map((l, i) => { const k = f - fD - 10 - i * 6; return k > 0 && <div key={l} style={{ position: "absolute", top: 1300 + i * 82, left: 0, right: 0, margin: "0 auto", width: "fit-content", transform: `scale(${pop(k)})`, fontFamily: F, fontWeight: 900, fontSize: 46, color: T, background: "#fff", border: `5px solid ${T}`, borderRadius: 22, padding: "6px 16px", whiteSpace: "nowrap" }}>{l}</div>; })}
  </>
);

/** B · acción desde el fotograma 0: su mano suelta la cinta de anclaje de la reunión; la cámara baja al arnés: no hay
 *  cuerda atada (pulso rojo «SIN ATAR»); empieza a echarse atrás y se congela en rojo justo antes de caer. */
const NGanchoB: React.FC<P> = ({ pal, d }) => {
  // 0–0,3 s: la mano ya en el mosquetón de la cinta. 0,3 s: la suelta y CAE YA (gravedad ×1,4, sin quedarse flotando); la cámara
  // corta al arnés: no hay cuerda atada. Sale de plano en ~0,6 s; queda la reunión vacía hasta «después» (se abre el plano).
  const f = useCurrentFrame(), fD = (pal("después") ?? Math.round(d * 0.5)) - 2, fS = 9;
  const t = Math.max(0, Math.min(1, (f - fD) / 14)), e = 1 - Math.pow(1 - t, 3);
  const p0 = { x: HIP.p.x, y: HIP.p.y - 40 }, k = Math.max(0, f - fS), cayendo = f >= fS;
  const p = { x: p0.x - k * 3, y: p0.y + 0.925 * 1.4 * k * k };
  const mano = { x: ANCLA.x - 6 - p0.x, y: ANCLA.y + 26 - p0.y };
  const ang = cayendo ? mix(HIP.ang, POSE.cae, Math.min(1, k / 4)) : conMano(HIP.ang, mano.x, mano.y);
  const n0 = nudo(p0), cabo = { x: n0.x + 40, y: n0.y + 150 };
  const pre = cayendo ? { x: n0.x - 10, y: n0.y + 40 } : { x: ANCLA.x - 20, y: ANCLA.y + 10 };
  const cx = pre.x + (HIP.p.x + 40 - pre.x) * e, cy = pre.y + (HIP.p.y + 130 - pre.y) * e, z = (cayendo ? 2.3 : 2.6) - (cayendo ? 1.25 : 1.55) * e;
  return (
    <>
      <Encuadre esc="gris" quien={MUNECOS.virginia} p={p} ang={ang} cuerda={[ABAJO, ANCLA, { ...cabo, sag: 30 }]} cara={cayendo ? "miedo" : "normal"} anclada={!cayendo} cx={cx} cy={cy} z={z} sh={cayendo && k < 6 ? Math.sin(k * 2.6) * 10 : 0} sinPersona={k > 26} />
      {!cayendo && <Grande t="SUELTA LA CINTA…" top={1330} k={12} tam={56} fondo="#1B1F26" color="#fff" />}
      {cayendo && f < fD && <Falla t="¿Y LA CUERDA? SIN ATAR" top={1330} k={k + 6} />}
      <Reveal f={f} fD={fD} />
    </>
  );
};

/** A · la cara alterna cada 0,5 s entre alivio y «muerto» (ojos en X, boca torcida) con el fotograma en gris y viñeta roja. */
const NGanchoA: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = (pal("después") ?? Math.round(d * 0.5)) - 2;
  const t = Math.max(0, Math.min(1, (f - fD) / 14)), e = 1 - Math.pow(1 - t, 3);
  const cx = HIP.p.x + 40 * e, cy = HIP.p.y - 60 + 190 * e, z = 2.3 - 1.25 * e;
  // Antes de «después»: la cara alterna cada 0,5 s entre alivio (VÍA HECHA ✓) y KO (ojos en X) con destello rojo; empuje lento
  // de cámara y balanceo: tensión desde el fotograma 0 (idea de Andrés, 1-dic).
  const ko = f < fD && Math.floor(f / 15) % 2 === 1, sw = Math.sin(f / 7) * 6;
  return (
    <>
      <div style={{ position: "absolute", inset: 0, filter: ko ? "grayscale(1) brightness(0.72) contrast(1.15)" : undefined }}>
        <Encuadre esc="vivo" quien={MUNECOS.cierre} cuerda={cuerdaBuena()} cara={ko ? "muerto" : "alivio"} cx={cx + sw} cy={cy} z={z + (f < fD ? 0.006 * f : 0)} sh={ko && f % 15 < 3 ? 8 : 0} extra={<OchoMini x={nudo(HIP.p).x} y={nudo(HIP.p).y + 4} />} />
      </div>
      {ko && <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 50%, rgba(229,72,59,0) 35%, rgba(229,72,59,.55) 100%)" }} />}
      {f < fD && <Grande t={ko ? "✗" : "VÍA HECHA ✓"} top={1330} k={12} tam={ko ? 110 : 80} fondo={ko ? "#E5483B" : COL.verde} color="#fff" />}
      <Reveal f={f} fD={fD} />
    </>
  );
};

export const NCierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("atada") ?? 6, fR = pal("reunión,") ?? 30, fM = pal("mosquetón…") ?? 50, fP = pal("pregunta") ?? 70;
  const fE = pal("mándaselo") ?? Math.round(d * 0.7), fH = pal("estaba") ?? Math.round(d * 0.82);
  const fila = (t: string, k: number) => k > 0 && <div style={{ display: "flex", alignItems: "center", gap: 18, transform: `scale(${pop(k)})`, transformOrigin: "left center" }}><div style={{ width: 66, height: 66, borderRadius: 33, background: COL.verde, border: `6px solid ${T}`, color: "#fff", fontFamily: F, fontWeight: 900, fontSize: 44, display: "flex", alignItems: "center", justifyContent: "center" }}>✓</div><div style={{ fontFamily: F, fontWeight: 900, fontSize: 46, color: "#fff", textShadow: "0 3px 8px #000" }}>{t}</div></div>;
  return (
    <>
      <Encuadre esc="vivo" quien={MUNECOS.cierre} cuerda={cuerdaBuena()} cara={f > fP + 20 ? "alivio" : "serio"} extra={<OchoMini x={nudo(HIP.p).x} y={nudo(HIP.p).y + 4} />} />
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
