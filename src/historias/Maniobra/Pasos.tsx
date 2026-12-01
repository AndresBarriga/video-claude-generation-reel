// E86 · los cuatro golpes: ánclate (y el portamaterial), bucle por dentro, nudo al arnés, cargar y soltar.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Lupa, Reunion, nudo, Bocadillo, mix, POSE } from "../../piezas/kit";
import { Encuadre, Marcador, Golpe, Pill, Bucle, Zoom, ArnesCerca, OchoMini, cuerdaNudo, HIP, ANCLA, ABAJO, COL, F, T, VERDE, ROJO, cl, pop, type P } from "./comun";

export const MAncla: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("corto,") ?? 10, fS = pal("seguro.") ?? 40, fA = pal("arnés,") ?? Math.round(d * 0.4);
  const fP = pal("portamaterial:") ?? Math.round(d * 0.5), fR = pal("rompe") ?? Math.round(d * 0.65), fM = pal("muerto") ?? Math.round(d * 0.85);
  const rompe = interpolate(f, [fR, fR + 10], [0, 1], cl);
  return (
    <>
      <Encuadre cuerda={cuerdaNudo()} cabo={f >= fC} />
      <Marcador cabo={f >= fS ? 1 : 0} cuerda={1} f={f} />
      <Golpe n={1} t="ÁNCLATE" k={f + 6} />
      {f >= fC && f < fA - 4 && <Pill t="CORTO · SEGURO CERRADO" top={1300} k={f - fC} ok tam={50} />}
      {f >= fA - 4 && (
        <Lupa x={540} y={1050} r={250} fondo="#EEF2F6" k={(f - fA + 4) / 6}>
          <g transform="scale(0.8)"><ArnesCerca en={f >= fP ? "porta" : "ventral"} rompe={rompe} /></g>
        </Lupa>
      )}
      {f >= fA - 4 && f < fP && <Pill t="AL ANILLO DEL ARNÉS" top={1330} k={f - fA + 4} ok tam={52} />}
      {f >= fP && f < fR && <Pill t="AL PORTAMATERIAL" top={1330} k={f - fP} tam={52} />}
      {f >= fR && <Pill t="SE ROMPE AL CARGARLO" top={1330} k={f - fR} tam={52} />}
      {f >= fM - 2 && <div style={{ position: "absolute", top: 1240, left: 0, right: 0, textAlign: "center", fontFamily: F, fontWeight: 900, fontSize: 44, color: "#fff", textShadow: "0 3px 10px #000", opacity: pop(f - fM + 2) }}>Ha muerto gente así</div>}
    </>
  );
};

export const MBucle: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fB = pal("bucle") ?? 8, fD = pal("dentro") ?? 30, fO = pal("olvidó:") ?? Math.round(d * 0.55), fPe = pal("pero") ?? Math.round(d * 0.8);
  const t = interpolate(f, [fB, fB + 26], [0, 1], cl), mal = f >= fO;
  return (
    <>
      <div style={{ filter: mal ? "grayscale(0.85)" : "none" }}>
        <Encuadre cuerda={cuerdaNudo()} extra={<Bucle t={mal ? 1 : t} dentro={!mal} ocho={mal} />} nudoPropio={!mal} cabo={!mal} />
      </div>
      <Marcador cabo={mal ? 0 : 1} cuerda={1} f={f} />
      <Golpe n={2} t="BUCLE POR LAS ANILLAS" k={f + 6} />
      <Lupa x={760} y={1080} r={210} fondo={mal ? "#E6E6E6" : "#EEF2F6"} k={(f - fD + 6) / 6}>
        <Zoom cx={ANCLA.x} cy={ANCLA.y - 30} s={2.4}>
          <Reunion x={ANCLA.x} y={ANCLA.y} />
          <Bucle t={1} dentro={!mal} />
          <circle cx={ANCLA.x} cy={ANCLA.y} r={36} fill="none" stroke={mal ? ROJO : VERDE} strokeWidth={6} strokeDasharray="10 6" />
        </Zoom>
      </Lupa>
      {!mal && <Pill t="POR DENTRO" top={1330} k={f - fD + 4} ok />}
      {mal && f < fPe && <Pill t="CHAPADO AL ARNÉS…" top={1330} k={f - fO} ok tam={52} />}
      {f >= fPe && <Pill t="NO PASABA POR LAS ANILLAS" top={1330} k={f - fPe} tam={50} />}
    </>
  );
};

export const MOcho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fN = pal("nudo") ?? 8, fCh = pal("chapado") ?? 40, fV = pal("alta,") ?? Math.round(d * 0.75);
  const n = nudo(HIP.p);
  return (
    <>
      <Encuadre cuerda={cuerdaNudo()} extra={<Bucle t={1} ocho={f >= fN} />} />
      <Marcador cabo={1} cuerda={1} f={f} />
      <Golpe n={3} t="NUDO AL ARNÉS" k={f + 6} />
      {f >= fN && f < fV - 6 && (
        <Lupa x={380} y={1060} r={210} fondo="#EEF2F6" k={(f - fN) / 6}>
          <Zoom cx={n.x - 10} cy={n.y + 20} s={3}>
            <Bucle t={1} ocho={true} />
            <OchoMini x={n.x} y={n.y + 4} />
          </Zoom>
        </Lupa>
      )}
      {f >= fCh && f < fV - 6 && <Pill t="AL ARNÉS, CON SEGURO" top={1330} k={f - fCh} ok tam={52} />}
      {f >= fV - 6 && <Bocadillo x={540} y={900} texto="«Bucle… nudo… chapado»" s={Math.min(1, pop(f - fV + 6))} />}
      {f >= fV - 6 && <Pill t="🗣️ DILO EN VOZ ALTA" top={1330} k={f - fV + 6} neutro tam={56} />}
    </>
  );
};

export const MCarga: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fPi = pal("pilla!»,") ?? 6, fT = pal("tengo!»") ?? 30, fSi = pal("siéntate") ?? 50, fAg = pal("aguanta.") ?? 80;
  const fQ = pal("quitas") ?? Math.round(d * 0.55), fDe = pal("deshaces") ?? Math.round(d * 0.65), fNu = pal("Nunca") ?? Math.round(d * 0.82);
  const sienta = interpolate(f, [fSi, fSi + 16], [0, 1], cl), p = { x: HIP.p.x - 18 * sienta, y: HIP.p.y + 16 * sienta };
  const ang = mix(HIP.ang, { ...POSE.colgado, piernaA: [84, 62], piernaB: [70, 48] } as any, sienta * 0.5);
  const sinCabo = f >= fQ, desatada = f >= fDe, n = nudo(p);
  const cuerda = desatada ? [ABAJO, { x: ANCLA.x + 2, y: ANCLA.y - 4 }, { x: n.x - 10, y: n.y + 14, sag: 8 }] : cuerdaNudo(p);
  if (f >= fNu - 4) return <Partida f={f - fNu + 4} />;
  return (
    <>
      <Encuadre p={p} ang={ang} cuerda={cuerda} cabo={!sinCabo} nudoPropio={!desatada} cara={sienta > 0.5 ? "alivio" : "normal"} extra={<Bucle t={desatada ? 0 : 1} p={p} ocho />} />
      <Marcador cabo={sinCabo ? 0 : 1} cuerda={1} f={f} />
      <Golpe n={4} t="CARGA Y SUELTA" k={f + 6} />
      {f >= fPi && f < fSi && <Bocadillo x={400} y={760} texto="¡PILLA!" s={Math.min(1, pop(f - fPi))} />}
      {f >= fT && f < fAg + 10 && <Bocadillo x={600} y={1240} texto="¡TE TENGO!" s={Math.min(1, pop(f - fT))} cola="arriba" />}
      {f >= fAg - 4 && f < fQ && <Pill t="NOTA QUE TE AGUANTA" top={1330} k={f - fAg + 4} ok tam={52} />}
      {f >= fQ && f < fDe && <Pill t="QUITAS EL CABO" top={1330} k={f - fQ} neutro tam={56} />}
      {f >= fDe && <Pill t="DESHACES TU NUDO" top={1330} k={f - fDe} neutro tam={56} />}
    </>
  );
};

/** Pantalla partida: las dos formas. Izquierda (volver a atarte): la luz CUERDA se apaga un rato. Derecha: nunca. */
const Partida: React.FC<{ f: number }> = ({ f }) => {
  const lado = (t: string, sub: string, apaga: boolean, x: number) => {
    const off = apaga && f > 14 && f < 44;
    return (
      <div style={{ position: "absolute", left: x, top: 520, width: 470, height: 760, background: "#fff", border: `9px solid ${T}`, borderRadius: 40, transform: `scale(${pop(f + 6)})`, display: "flex", flexDirection: "column", alignItems: "center", padding: 26, boxSizing: "border-box" }}>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 44, color: T, textAlign: "center" }}>{t}</div>
        <div style={{ fontFamily: F, fontWeight: 700, fontSize: 32, color: T, opacity: 0.7, textAlign: "center", marginTop: 8 }}>{sub}</div>
        <div style={{ marginTop: 60, width: 200, height: 200, borderRadius: 100, border: `12px solid ${T}`, background: off ? "#9AA3AD" : VERDE, boxShadow: off ? "none" : `0 0 50px ${VERDE}` }} />
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 44, color: T, marginTop: 24 }}>CUERDA</div>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 40, color: off ? ROJO : VERDE, marginTop: 30 }}>{apaga ? (off ? "SOLO EL CABO" : "") : "SIEMPRE"}</div>
      </div>
    );
  };
  return (
    <AbsoluteFill style={{ background: COL.crema }}>
      {lado("VOLVER A ATARTE", "la otra forma", true, 50)}
      {lado("NUDO EN EL BUCLE", "sin desatarte", false, 560)}
      <Pill t="NUNCA HAS ESTADO SIN CUERDA" top={1360} k={f - 20} ok tam={50} />
    </AbsoluteFill>
  );
};
void T;
