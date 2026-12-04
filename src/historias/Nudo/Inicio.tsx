// E92 · gancho (te interrumpen atándote), el nudo se queda a medias, subes, y el caso de Lynn Hill (Buoux 1989).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Persona, Asegurador, Soga, Reunion, Lupa, Bocadillo, OchoGrande, OchoReal, Expres, porChapas, accEscalar, nudo, caeSuelo, POSE, mix, REPARTO } from "../../piezas/kit";
import { Pared, Arbol, NudoCerca, Chip, Pill, Grande, VIA, XA, AP, ANCLA, ARBOL, IRENE, DANI, ROJO, F, T, cl, pop, type P } from "./comun";

export const NudoMini: React.FC<{ repaso: number; s?: number }> = ({ repaso, s = 0.42 }) => <OchoReal x={0} y={20} s={s * 1.25} repaso={repaso} falta={repaso < 1} arriba={200} />;
const Cintas: React.FC = () => <g>{[0, 1, 2, 3].map((i) => <Expres key={i} x={VIA.xF(VIA.chapas[i])} y={VIA.chapas[i]} />)}</g>;
const Dani: React.FC<{ cara?: any; alza?: number }> = (o) => <Asegurador via={VIA} x={XA} aspecto={DANI} cuerda={false} cara={o.cara ?? "normal"} alza={o.alza ?? 0.5} comba={0.1} />;

/** GANCHO en pantalla partida: arriba, tú a 20 m sentándote para que te bajen; abajo, TU nudo ahora mismo, a medias,
 *  con lo que falta parpadeando en rojo y la interrupción ya en marcha. Al cerrar la escena, el nudo ocupa todo. */
/** Gancho 4-dic: primer plano del ocho a medias; «+20 M» y «por un nudo a medias». */
export const NCae: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fV = pal("veinte") ?? Math.round(d * 0.4), fM = pal("medias.") ?? Math.round(d * 0.85);
  // 0–1,2 s: el nudo a medias se carga y se sale del arnés (sube y desaparece). Luego, de vuelta al nudo a medias, acercándose.
  const kS = f - 4, sale = kS > 0 && f < 34, dy = sale ? -Math.min(2400, 3.2 * kS * kS) : 0, sh = sale && kS < 8 ? Math.sin(f * 2.6) * 10 : 0;
  const z = f < 34 ? 1 : interpolate(f, [34, d], [1, 1.15], cl);
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#F3EFD9, #E3D7B6)" }}>
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <g transform={`translate(${540 + sh} 1100) scale(${z}) translate(-540 -1100)`}>
          {f < 34 ? <>
            {sale && <rect x={400} y={1430} width={300} height={56} rx={20} fill="#3A4150" stroke={T} strokeWidth={8} />}
            <OchoReal x={540} y={1020} s={1.3} repaso={0.4} bucle={!sale} dy={dy} arriba={420} />
          </> : <OchoReal x={540} y={1020} s={1.3} repaso={0.4} falta arriba={420} />}
        </g>
      </svg>
      {sale && kS < 6 && <AbsoluteFill style={{ background: ROJO, opacity: 0.35 * (1 - kS / 6) }} />}
      {f >= 10 && f < 34 && <Pill t="SE SALE DEL ARNÉS" top={1600} k={f - 10} tam={60} />}
      <div style={{ position: "absolute", top: 440, left: 0, width: 1080, textAlign: "center", transform: `scale(${pop(f + 6) * (1 + (f >= fV ? 0.12 * Math.max(0, 1 - (f - fV) / 8) : 0))})`, fontFamily: F, fontWeight: 900, fontSize: 210, color: "#fff", WebkitTextStroke: `13px ${T}`, paintOrder: "stroke" }}>+20 M</div>
      {f >= 34 && <Pill t="POR UN NUDO A MEDIAS" top={1640} k={f - 34} tam={66} />}
      {void fM}
    </AbsoluteFill>
  );
};

export const NGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fP = pal("pregunta") ?? Math.round(d * 0.6);
  const rep = interpolate(f, [0, fP], [0.32, 0.42], cl);
  const hip = { x: VIA.hipX(ANCLA.y + 190) - 20, y: ANCLA.y + 200 }, z = 1.15;
  const ang = mix(POSE.agarre, POSE.colgado, 0.6 + 0.4 * Math.sin(f / 10) * 0.2);
  return (
    <>
      <div style={{ position: "absolute", top: 0, left: 0, width: 1080, height: 880, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -(960 - 430), left: 0, width: 1080, height: 1920 }}>
          <Pared cx={hip.x - 120} cy={hip.y} z={z}>
            <Reunion x={ANCLA.x} y={ANCLA.y} />
            <Soga pts={[{ x: ANCLA.x + 2, y: ANCLA.y + 2 }, { ...nudo(hip), sag: 6 }]} />
            <Soga pts={[{ x: ANCLA.x - 4, y: ANCLA.y + 4 }, { x: ANCLA.x - 30, y: ANCLA.y + 1400, sag: 40 }]} />
            <Persona p={hip} ang={ang} aspecto={IRENE} cara="normal" />
          </Pared>
        </div>
        <div style={{ position: "absolute", top: 180, left: 60, fontFamily: F, fontWeight: 900, fontSize: 92, color: "#fff", WebkitTextStroke: `9px ${T}`, paintOrder: "stroke" }}>20 M</div>
        <div style={{ position: "absolute", top: 300, left: 112, width: 12, height: 440, background: "#fff", border: `5px solid ${T}` }} />
      </div>
      <div style={{ position: "absolute", top: 880, left: 0, width: 1080, height: 1040, overflow: "hidden", borderTop: `10px solid ${T}` }}>
        <div style={{ position: "absolute", top: -540, left: 0, width: 1080, height: 1920 }}>
          <NudoCerca repaso={rep} f={f} mal pulso />
        </div>
      </div>
      <Grande t="¿LO TERMINASTE?" top={790} k={f + 12} tam={86} fondo="#fff" />
      <Bocadillo x={300} y={1040} texto="¿Me pasas las cintas?" s={Math.min(0.78, pop(f + 8) * 0.78)} />
      {f >= fP + 2 && <Pill t="FALTA ESTO" top={1760} k={f - fP - 2} tam={56} />}
    </>
  );
};

export const NSuelta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("así.") ?? Math.round(d * 0.75);
  const mano = interpolate(f, [2, 18], [1, 0], cl);
  return (
    <>
      <NudoCerca repaso={0.4} mano={mano} f={f} mal={f >= fA - 4} />
      <Chip t="Contestas · gatos · cintas…" k={f - 4} top={470} />
      {f >= fA - 4 && <Pill t="SE QUEDA A MEDIAS" top={1560} k={f - fA + 4} tam={64} />}
    </>
  );
};

export const NSube: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fPa = pal("parecer") ?? Math.round(d * 0.25), fAg = pal("cuelgas.") ?? Math.round(d * 0.85), fN = pal("notas,") ?? Math.round(d * 0.55);
  const a = accEscalar(VIA, VIA.mos(0).y + 120, VIA.mos(1).y + 80, interpolate(f, [0, d], [0, 1], cl));
  return (
    <>
      <Pared cx={XA + 230} cy={VIA.mos(0).y + 120} z={0.85}>
        <Cintas />
        <Dani alza={0.6} />
        <Soga pts={porChapas(VIA, AP, 1, a.p)} />
        <Persona p={a.p} ang={a.ang} aspecto={IRENE} cara="esfuerzo" />
      </Pared>
      <Lupa x={280} y={720} r={190} fondo="#F3EFD9" k={(f - 2) / 6}><NudoMini repaso={0.4} /></Lupa>
      {f >= fPa - 2 && f < fN - 2 && <Pill t="PARECE UN NUDO" top={1400} k={f - fPa + 2} neutro tam={58} />}
      {f >= fN - 2 && f < fAg - 4 && <Pill t="NADA TIRA DE ÉL…" top={1400} k={f - fN + 2} neutro tam={58} />}
      {f >= fAg - 4 && <Pill t="…HASTA QUE TE CUELGAS" top={1400} k={f - fAg + 4} tam={58} />}
    </>
  );
};

export const NHill: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fSu = pal("Subió") ?? pal("subió") ?? 4, fSi = pal("atrás") ?? Math.round(d * 0.3);
  const fAr = pal("arnés.") ?? Math.round(d * 0.5), fArb = pal("árbol") ?? Math.round(d * 0.7), fS = pal("sobrevivió.") ?? Math.round(d * 0.88);
  const top = { x: VIA.hipX(ANCLA.y + 190), y: ANCLA.y + 190 };
  const sube = f < fSi ? accEscalar(VIA, VIA.mos(2).y + 80, ANCLA.y + 190, interpolate(f, [fSu - 4, fSi - 4], [0, 1], cl)) : null;
  const sienta = interpolate(f, [fSi, fSi + 12], [0, 1], cl);
  const k = f - fAr; // caída al suelo atravesando el árbol
  const c = caeSuelo(VIA, Math.max(0, k) * 0.9, { x: top.x - 30, y: top.y + 10 }, POSE.colgado, ARBOL.x + 40);
  const p = k > 0 ? c : sube ? sube.p : { x: top.x - 30 * sienta, y: top.y + 10 * sienta };
  const ang = k > 0 ? c.ang : sube ? sube.ang : mix(POSE.agarre, POSE.colgado, sienta);
  const rot = k > 0 ? c.rot : 0;
  const cabo = { x: ANCLA.x - 6, y: ANCLA.y + Math.min(600, Math.max(0, k) * 22) };
  const cuerda = k > 0 ? [AP, ...[0, 1, 2, 3].map((i) => VIA.mos(i)), ANCLA, { ...cabo, sag: 20 }] : [AP, ...[0, 1, 2, 3].map((i) => VIA.mos(i)).filter((m) => m.y > p.y), ...(sube ? [] : [ANCLA]), { ...nudo(p), sag: 10 }];
  const enArbol = k > 0 && Math.abs(p.y - ARBOL.y) < 200;
  const z = 0.74, cy = interpolate(f, [fAr, fAr + 30], [VIA.aM(8.5), VIA.aM(5)], cl);
  return (
    <>
      <Pared cx={XA + 290} cy={cy} z={z} sh={c.j >= 0 && c.j < 8 ? Math.sin(c.j * 2.4) * 10 : enArbol ? Math.sin(f * 3) * 6 : 0}>
        <g transform={enArbol ? `translate(${ARBOL.x} ${ARBOL.y + 200}) rotate(${Math.sin(f * 2) * 3}) translate(${-ARBOL.x} ${-ARBOL.y - 200})` : undefined}><Arbol /></g>
        <Reunion x={ANCLA.x} y={ANCLA.y} />
        <Cintas />
        <Dani cara={k > 0 ? "miedo" : "normal"} alza={1} />
        <Soga pts={cuerda} />
        <Persona p={p} ang={ang} rot={rot} aspecto={REPARTO.ase} cara={k > 0 ? (c.j >= 0 ? "dolor" : "miedo") : "normal"} />
      </Pared>
      <Chip t="LYNN HILL · FRANCIA · 1989" k={f + 6} />
      {f >= fAr - 2 && f < fArb - 2 && <Pill t="LA CUERDA SALE DEL ARNÉS" top={1400} k={f - fAr + 2} tam={50} />}
      {f >= fAr && <div style={{ position: "absolute", top: 620, left: 70, transform: `scale(${pop(f - fAr)})`, fontFamily: F, fontWeight: 900, fontSize: 140, color: "#fff", WebkitTextStroke: `10px ${T}`, paintOrder: "stroke" }}>+20 M</div>}
      {f >= fArb - 2 && f < fS - 2 && <Pill t="UN ÁRBOL FRENÓ LA CAÍDA" top={1400} k={f - fArb + 2} neutro tam={52} />}
      {f >= fS - 2 && <Pill t="SOBREVIVIÓ" top={1400} k={f - fS + 2} ok tam={60} />}
      {void ROJO}
    </>
  );
};

export const NCaso: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("distrajo…") ?? pal("distrajo") ?? Math.round(d * 0.55), fT = pal("terminó.") ?? Math.round(d * 0.85);
  const rep = interpolate(f, [0, fD], [0.15, 0.4], cl), mano = interpolate(f, [fD, fD + 12], [1, 0], cl);
  return (
    <>
      <NudoCerca repaso={rep} mano={mano} f={f} mal={f >= fT - 4} pulso />
      <Chip t="LYNN HILL · FRANCIA · 1989" k={f + 6} top={470} />
      {f >= fD - 2 && f < fT - 4 && <Pill t="SE DISTRAJO" top={1600} k={f - fD + 2} neutro tam={60} />}
      {f >= fT - 4 && <Pill t="SIN TERMINAR" top={1600} k={f - fT + 4} tam={64} />}
    </>
  );
};
