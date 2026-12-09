// E90 · el caso (California, AAC 2022): cinta encima de otra, cuerda al revés, sin chapar la 1.ª → cae, la cinta salta, los dos
// al suelo. Luego los 3 pasos (la lista ✗ se vuelve ✓) y el cierre.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Persona, Soga, Expres, Polvo, Destello, Lupa, Bocadillo, caeSuelo, accEscalar, accChapar, sogaChapar, porChapas, POSE, REPARTO } from "../../piezas/kit";
import { Pared, PaloMundo, CintaLado, Lista, Chip, Pill, Grande, VIA, XA, AP, XI, COL, F, T, VERDE, cl, pop, type P } from "./comun";
import { Dani, Irene, P0 } from "./Inicio";

export const M1 = VIA.mos(0), M2 = VIA.mos(1);
export const CH1 = { x: VIA.xF(VIA.chapas[0]), y: VIA.chapas[0] }, CH2 = { x: VIA.xF(VIA.chapas[1]), y: VIA.chapas[1] };
const EL = REPARTO.el, ASE = REPARTO.tu;
const ERR = ["CINTA ENCIMA DE OTRA", "CUERDA AL REVÉS", "SIN CHAPAR LA 1.ª"];
/** Dos cintas en la misma chapa (mundo): la de antes (azul) y la nueva colgada encima (roja). */
export const DosCintas: React.FC<{ cae?: number }> = ({ cae = -1 }) => {
  // la cinta roja salta de la chapa y cae con gravedad hasta el suelo, donde se queda
  const yMax = VIA.suelo - CH2.y - 46, kL = Math.sqrt(yMax / 1.6), k = Math.min(cae, kL);
  const tr = cae < 0 ? undefined : `translate(${-5 * k} ${Math.min(1.6 * k * k, yMax)}) rotate(${Math.min(cae * 12, 100)} ${CH2.x + 8} ${CH2.y + 40})`;
  return (
  <g>
    <circle cx={CH2.x + 4} cy={CH2.y} r={11} fill="#B8C0C8" stroke={T} strokeWidth={4} />
    <Expres x={CH2.x} y={CH2.y} />
    <g transform={tr}>{/* solo la cinta (sin chapa): la chapa se queda en la pared */}
      <ellipse cx={CH2.x + 10} cy={CH2.y + 4} rx={9} ry={14} fill="none" stroke="#C9D1D8" strokeWidth={5} />
      <path d={`M${CH2.x + 10} ${CH2.y + 14} L${CH2.x + 4} ${CH2.y + 42}`} stroke="#E5483B" strokeWidth={12} strokeLinecap="round" />
      <ellipse cx={CH2.x + 2} cy={CH2.y + 48} rx={9} ry={15} fill="none" stroke="#C9D1D8" strokeWidth={5} /></g>
  </g>
  );
};

export const PCaso: React.FC<P> = ({ pal, d, e }) => {
  const rebobina = !!(e as { rebobina?: boolean } | undefined)?.rebobina;
  const f = useCurrentFrame(), fCh = pal("chaparon") ?? 50, fEn = pal("encima") ?? 120, fRe = pal("revés,") ?? 170, fPe = pal("pensó:") ?? 200, fNi = pal("Ni") ?? Math.round(d * 0.85);
  const sube = interpolate(f, [fCh, fCh + 22], [0, 1], cl), hip = fNi > 0 && f >= fNi ? accEscalar(VIA, VIA.pie, M1.y - 40, interpolate(f, [fNi, d], [0, 1], cl)) : { p: { x: XI, y: VIA.pie }, ang: POSE.pie };
  const est = (i: number, fx: number): [string, number, number] => [ERR[i], f >= fx ? -1 : 0, f - fx];
  const tip = { x: XI + 70 + (CH2.x + 4 - XI - 70) * sube, y: VIA.pie - 520 + (CH2.y - 2 - VIA.pie + 520) * sube };
  return (
    <>
      <Pared cx={XI - 220} cy={VIA.pie - 530} z={1.2}>
        <DosCintas />
        <circle cx={CH1.x + 4} cy={CH1.y} r={11} fill="#B8C0C8" stroke={T} strokeWidth={4} />
        <Dani aspecto={ASE} alza={0.6} comba={0.2} />
        <Soga pts={[AP, { x: CH2.x + 2, y: CH2.y + 48, sag: 20 }, { x: hip.p.x + 18, y: hip.p.y - 6, sag: 30 }]} />
        <Persona p={hip.p} ang={hip.ang} aspecto={EL} cara="normal" />
        {f < fNi && sube < 1 && f >= fCh - 4 && <PaloMundo de={{ x: XI + 40, y: VIA.pie - 110 }} a={tip} color="#E5483B" />}
      </Pared>
      {rebobina && f < 10 && <Pill t="◀◀" top={820} k={f + 8} neutro tam={140} />}
      <Chip t="CALIFORNIA · 2022" k={f + 4} />
      {f < fCh && <Pill t="MAL USADO, NO TE SALVA" top={1330} k={f} tam={56} />}
      <Lista items={[est(0, fEn), est(1, fRe), est(2, fNi)]} top={560} />
      {f >= fEn - 2 && f < fNi && (
        <Lupa x={760} y={1150} r={210} fondo="#EEF2F6" k={(f - fEn + 2) / 6}>
          {f < fRe ? <g transform={`scale(2.6) translate(${-CH2.x} ${-CH2.y - 30})`}><DosCintas /></g> : <g transform="scale(0.62)"><CintaLado mal /></g>}
        </Lupa>
      )}
      {f >= fPe && f < fNi && <Bocadillo x={360} y={1420} texto="«Ya lo arreglo cuando llegue»" s={Math.min(0.75, pop(f - fPe) * 0.75)} />}
    </>
  );
};

export const PCae: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fSa = pal("saltó") ?? 20, fSu = pal("suelo.") ?? Math.round(d * 0.8);
  const p0 = { x: VIA.hipX(M2.y - 40), y: M2.y - 40 }, ang0 = POSE.agarre;
  const kT = 8, k = f - 2, tenso = k > kT && f < fSa;
  const caidaA = { x: p0.x, y: p0.y + Math.min(k, kT) * 14 };
  const kS = Math.max(0, f - fSa), c = caeSuelo(VIA, kS, caidaA, POSE.cae, caidaA.x - 60);
  const p = f < fSa ? (k > 0 ? caidaA : p0) : c, ang = f < fSa ? (k > 0 ? POSE.cae : ang0) : c.ang;
    return (
    <>
      <Pared cx={XI - 220} cy={VIA.pie - 530} z={1.2} sh={tenso ? Math.sin(f * 2.2) * 6 : c.j >= 0 && c.j < 8 ? Math.sin(c.j * 2.4) * 10 : 0}>
        <DosCintas cae={f >= fSa ? f - fSa : -1} />
        <circle cx={CH1.x + 4} cy={CH1.y} r={11} fill="#B8C0C8" stroke={T} strokeWidth={4} />
        <Dani aspecto={ASE} alza={1} comba={0.05} cara={f >= fSa ? "dolor" : "miedo"} />
        <Soga pts={f < fSa ? [AP, { x: CH2.x + 2, y: CH2.y + 48 }, { x: p.x + 18, y: p.y - 6 }] : [AP, { x: p.x + 18, y: p.y - 6, sag: 80 }]} />
        <Persona p={p} ang={ang} aspecto={EL} cara={c.j >= 0 ? "dolor" : "miedo"} rot={f >= fSa ? c.rot : 0} />
        <Destello x={CH2.x} y={CH2.y + 20} k={f - fSa} r={70} />
        <Polvo x={p.x} k={c.j} suelo={VIA.suelo} />
      </Pared>
      {f >= fSa && f < fSu && <Pill t="LA CINTA SALTA DE LA CHAPA" top={1330} k={f - fSa} tam={50} />}
      {f >= fSu - 2 && <Pill t="LOS DOS AL SUELO" top={1330} k={f - fSu + 2} tam={60} />}
    </>
  );
};

export const PUno: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fH = pal("hacia") ?? 60, fR = pal("roca.") ?? 100, fB = pal("bájala") ?? Math.round(d * 0.8);
  const lado = (mal: boolean, x: number, k: number) => k <= 0 ? null : (
    <div style={{ position: "absolute", left: x, top: 640, width: 470, height: 600, background: "#fff", border: `9px solid ${T}`, borderRadius: 40, overflow: "hidden", transform: `scale(${pop(k)})` }}>
      <svg viewBox="-235 -300 470 600" width={470} height={600}><CintaLado mal={mal} /></svg>
      <div style={{ position: "absolute", bottom: 14, left: 0, right: 0, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 40, color: mal ? "#C0392B" : VERDE }}>{mal ? "✗ PEGADA A LA ROCA" : "✓ HACIA TI"}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: COL.crema }}>
      <Pill t="1 · MIRA LA CUERDA DESDE ABAJO" top={470} k={f + 6} neutro tam={48} />
      {lado(false, 50, Math.max(f - 4, f - fH + 6))}
      {lado(true, 560, f - fR + 6)}
      {f >= fB && <Pill t="SI NO: BÁJALA Y VUELVE A CHAPAR" top={1330} k={f - fB} tam={46} />}
    </AbsoluteFill>
  );
};

export const PDosTres: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("Dos:") ?? 4, fT = pal("Tres:") ?? Math.round(d * 0.45);
  const t = interpolate(f, [fT, d], [0, 1], cl), y = M1.y + 260 - 120 * Math.min(1, t * 1.4), hip = VIA.cadera(y);
  const a = accChapar(VIA, hip, 0, interpolate(f, [fT + 20, d - 6], [0, 1], cl));
  return (
    <>
      <Pared cx={XI - 220} cy={M1.y + 150} z={1.15}>
        <circle cx={CH2.x + 4} cy={CH2.y} r={11} fill="#B8C0C8" stroke={T} strokeWidth={4} />
        <Expres x={CH2.x} y={CH2.y} />
        <Expres x={CH1.x} y={CH1.y} />
        <Dani alza={1} comba={0.2} />
        <Soga pts={a.chapada ? [AP, M1, { ...M2 }, { x: hip.x + 18, y: hip.y - 6, sag: 20 }] : [AP, { ...M2 }, { x: hip.x + 18, y: hip.y - 6, sag: 20 }]} />
        <Irene p={hip} ang={a.ang} cara="esfuerzo" />
      </Pared>
      <Lista items={[["MIRA LA CUERDA DESDE ABAJO", 1, 20], ["UNA CINTA POR CHAPA", f >= fD ? 1 : 0, f - fD], ["CHAPA LA 1.ª TAMBIÉN", f >= fT ? 1 : 0, f - fT]]} top={1150} />
      {void sogaChapar}{void porChapas}
    </>
  );
};

export const PCierre: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fM = pal("mándaselo") ?? Math.round(d * 0.45), fin = d - 10;
  if (f >= fin) return <Gancho0 />;
  return (
    <AbsoluteFill style={{ background: COL.crema }}>
      <Grande t={"CHAPAR DESDE EL SUELO\nNO ES DE COBARDES"} top={430} k={f + 10} tam={66} fondo={COL.amarillo} />
      <div style={{ position: "absolute", top: 720, left: 60, right: 60, background: "#fff", border: `9px solid ${T}`, borderRadius: 40, padding: "26px 32px", transform: `scale(${pop(f + 4)})` }}>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 50, color: T, marginBottom: 14 }}>CON EL PALO</div>
        {["Mira la cuerda desde abajo: hacia ti", "Una cinta por chapa", "Al llegar a la 1.ª, chápala también"].map((t, i) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
            <div style={{ minWidth: 58, height: 58, borderRadius: 29, background: VERDE, border: `6px solid ${T}`, color: "#fff", fontFamily: F, fontWeight: 900, fontSize: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>{i + 1}</div>
            <div style={{ fontFamily: F, fontWeight: 800, fontSize: 40, color: T }}>{t}</div>
          </div>
        ))}
      </div>
      {f >= fM - 2 && <div style={{ position: "absolute", top: 1300, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: Math.min(1, (f - fM + 2) / 6) }}><div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 46, color: "#fff", background: "rgba(5,11,20,.86)", borderRadius: 40, padding: "14px 36px", textAlign: "center", lineHeight: 1.2 }}>Mándaselo al que dice<br />que el palo es de cobardes</div></div>}
    </AbsoluteFill>
  );
};
/** Último plano = primer plano (bucle). */
const Gancho0: React.FC = () => {
  const a = accChapar(VIA, P0, 1, 0.55, { temblor: 0.4 });
  return (
    <Pared cx={P0.x - 250} cy={P0.y + 250} z={1.18}>
      <circle cx={CH2.x + 4} cy={CH2.y} r={11} fill="#B8C0C8" stroke={T} strokeWidth={4} />
      <Expres x={CH1.x} y={CH1.y} />
      <Dani alza={1} comba={0.5} />
      <Irene p={P0} ang={a.ang} cara="miedo" />
      <Soga pts={sogaChapar(VIA, AP, 1, P0, a)} />
    </Pared>
  );
};
void XA; void M2;
