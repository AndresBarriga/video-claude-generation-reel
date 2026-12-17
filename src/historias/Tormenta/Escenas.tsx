import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Etiqueta, Chip, clamp, golpe, type P, FondoInfo, INFO, Cielo, Roca, Rayo, Corriente, Escalador1, Companero, correr, Pantalla, tramo, sv, destello, LABIO, SUELO, CIMA } from "./comun";

/** F0 y eco final: corren hacia el techo bajo la tormenta. */
export const Refugio: React.FC<{ f: number; t: number; rojo?: number; tachado?: number; flash?: number }> = ({ f, t, rojo = 0, tachado = 0, flash = 0 }) => {
  const x1 = 120 + 420 * sv(t), x2 = 20 + 380 * sv(t * 0.95), corre = t < 0.98;
  return (
    <Pantalla>
      <Cielo flash={flash} />
      <Rayo x0={120} y0={-20} x1={60} y1={640} k={1} w={6} seed={3} />
      <Roca rojo={rojo} tachado={tachado} />
      <Companero x={x2} a={corre ? correr(f + 5) : undefined} agachado={corre ? 0 : 1} />
      <Escalador1 x={x1} a={corre ? correr(f) : undefined} agachado={corre ? 0 : 1} cara="miedo" />
    </Pantalla>
  );
};

export const PRefugio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = pal("peor") ?? Math.round(d * 0.75);
  const rojo = tramo(f, fP - 2, fP + 4);
  return (
    <AbsoluteFill style={{ transform: `translateX(${golpe(f, 2, 6)}px)` }}>
      <Refugio f={f} t={tramo(f, 0, fP)} rojo={rojo} flash={destello(f, 2) + destello(f, fP)} />
      <Etiqueta texto={f < fP ? "¿AQUÍ TE REFUGIAS?" : "EL PEOR SITIO"} top={300} tam={96} desde={f < fP ? 0 : fP} />
    </AbsoluteFill>
  );
};

export const PPromesa: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fM = pal("material.") ?? Math.round(d * 0.7);
  return (
    <AbsoluteFill>
      <Refugio f={f + 60} t={1} rojo={1} />
      <Etiqueta texto="EL PEOR SITIO" top={300} tam={96} desde={-10} />
      {f >= fM - 12 && <Chip texto="al final: el error con el material" top={460} tam={54} k={(f - fM + 12) / 8} />}
    </AbsoluteFill>
  );
};

/** Corte lateral: rayo en la cima, la corriente baja por la roca y salta del labio al suelo a través de él. */
export const PArco: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fR = pal("pared,") ?? 6, fRo = pal("roca") ?? Math.round(d * 0.3), fS = pal("salta") ?? Math.round(d * 0.5), fT = pal("tú.") ?? Math.round(d * 0.85);
  const kC = tramo(f, fRo - 6, fS), salta = f >= fS, yo = f >= fT;
  const z = 1 + 0.25 * sv(tramo(f, fS, fT + 10));
  return (
    <AbsoluteFill>
     <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: `${(LABIO.x + 80) / 10.8}% ${(LABIO.y + 120) / 19.2}%` }}>
      <Pantalla>
        <Cielo flash={destello(f, fR) + destello(f, fS) * 0.6} />
        {f >= fR && <Rayo x0={CIMA.x - 80} y0={-30} x1={CIMA.x} y1={CIMA.y} k={tramo(f, fR, fR + 3)} />}
        <Roca />
        {f >= fRo - 6 && <Corriente k={kC} />}
        <Companero x={400} agachado={1} />
        <Escalador1 x={540} agachado={1} cara={salta ? "dolor" : "miedo"} />
        {salta && <g opacity={0.6 + 0.4 * Math.sin(f * 1.7)}><Rayo x0={LABIO.x + 4} y0={LABIO.y + 6} x1={540} y1={SUELO - 150} k={tramo(f, fS, fS + 3)} w={10} seed={7} /><Rayo x0={540} y0={SUELO - 90} x1={580} y1={SUELO} k={tramo(f, fS + 2, fS + 5)} w={10} seed={9} /></g>}
        {yo && <circle cx={550} cy={SUELO - 120} r={120 + 10 * Math.sin(f / 2)} fill="none" stroke="#E5484D" strokeWidth={12} />}
      </Pantalla>
     </AbsoluteFill>
      <Etiqueta texto={yo ? "EL CAMINO MÁS CORTO: TÚ" : salta ? "SALTA DEL BORDE AL SUELO" : "LA CORRIENTE BAJA POR LA ROCA"} top={300} tam={72} desde={yo ? fT : salta ? fS : fRo - 6} />
    </AbsoluteFill>
  );
};

/** Boca de cueva: mismo arco de arriba abajo. */
export const PCueva: React.FC<P> = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Pantalla>
        <Cielo flash={destello(f, 4) * 0.6} />
        <path d={`M0 ${SUELO} L0 700 Q300 560 700 640 L1080 620 L1080 ${SUELO} L760 ${SUELO} Q740 1100 540 1090 Q330 1100 300 ${SUELO} Z`} fill="#7D6E5C" />
        <path d={`M300 ${SUELO} Q330 1100 540 1090 Q740 1100 760 ${SUELO} Z`} fill="#1E1A16" />
        <Escalador1 x={520} agachado={1} cara="dolor" />
        {f >= 4 && <g opacity={0.6 + 0.4 * Math.sin(f * 1.7)}><Rayo x0={540} y0={1094} x1={520} y1={SUELO} k={tramo(f, 4, 7)} w={11} seed={5} /></g>}
      </Pantalla>
      <Etiqueta texto="LA BOCA DE UNA CUEVA, IGUAL" top={300} tam={78} desde={0} />
    </AbsoluteFill>
  );
};

/** Tres reglas, una por frase. */
export const PReglas: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), w = [pal("trueno,") ?? 8, pal("techos,") ?? Math.round(d * 0.35), pal("cuerda:") ?? Math.round(d * 0.7)];
  const R: [string, string, string][] = [["⚡", "Al primer trueno, abajo", "no esperes a que esté encima"], ["⛰", "Lejos de techos, crestas y árboles sueltos", "y de bocas de cueva"], ["〰", "Recoge la cuerda", "mojada, conduce"]];
  return (
    <AbsoluteFill>
      <FondoInfo />
      <Etiqueta texto="LO QUE SÍ" top={300} tam={100} desde={-6} />
      <div style={{ position: "absolute", left: 70, right: 70, top: 470, display: "flex", flexDirection: "column", gap: 34 }}>
        {R.map(([ic, a, b], i) => { const k = interpolate(f, [w[i] - 4, w[i] + 4], [0, 1], clamp); return (
          <div key={i} style={{ display: "flex", gap: 28, alignItems: "center", background: "#fff", borderRadius: 30, padding: "26px 30px", opacity: k, transform: `translateY(${(1 - k) * 30}px)`, boxShadow: "0 8px 24px rgba(0,0,0,.25)" }}>
            <div style={{ width: 120, height: 120, borderRadius: 60, background: i === 0 ? "#F5A524" : i === 1 ? INFO.rojo : "#3D7BE0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 70, color: "#fff", fontFamily: "Bricolage Grotesque", fontWeight: 800 }}>{i + 1}</div>
            <div><div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 54, lineHeight: 1.05, color: "#050B14" }}>{a}</div><div style={{ fontFamily: "Figtree", fontWeight: 700, fontSize: 40, color: "#5A6474", marginTop: 6 }}>{b} {ic}</div></div>
          </div>); })}
      </div>
    </AbsoluteFill>
  );
};

/** Se quita las cintas a toda prisa → ✗ «el metal no atrae el rayo» → «lo que importa: dónde estás». */
export const PMaterial: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("atrae") ?? Math.round(d * 0.25), fT = pal("tiempo") ?? Math.round(d * 0.5), fE = pal("estás.") ?? Math.round(d * 0.85);
  const s = Math.sin(f / 2);
  const a = { torso: 20, cabeza: 20, brazoA: [40 + 40 * s, 80] as [number, number], brazoB: [30 - 40 * s, 70] as [number, number], piernaA: [4, 0] as [number, number], piernaB: [-6, -4] as [number, number] };
  return (
    <AbsoluteFill>
      <Pantalla>
        <Cielo flash={destello(f, fA) * 0.5} />
        <Roca tachado={f >= fE ? 1 : 0} />
        <Escalador1 x={220} a={f < fT + 10 ? a : undefined} cara="esfuerzo" />
        {f < fT + 10 && [0, 1, 2].map((i) => { const t = ((f + i * 9) % 26) / 26; return <g key={i} transform={`translate(${260 + t * 160} ${SUELO - 300 + t * t * 280}) rotate(${t * 300})`}><rect x={-6} y={-30} width={12} height={60} rx={5} fill="#C9CDD3" /><circle cx={0} cy={-36} r={12} fill="none" stroke="#C9CDD3" strokeWidth={6} /></g>; })}
        {f >= fE && <g><circle cx={160} cy={SUELO - 30} r={8} fill="#2FB36B" /></g>}
      </Pantalla>
      {f >= fA && f < fE && <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 260, color: INFO.rojo, transform: `scale(${Math.min(1, (f - fA) / 5)})` }}>✗</div>}
      <Etiqueta texto={f < fA ? "¿Y EL MATERIAL?" : f < fE ? "EL METAL NO ATRAE EL RAYO" : "LO QUE IMPORTA: DÓNDE ESTÁS"} top={300} tam={f < fA ? 96 : 70} desde={f < fA ? 0 : f < fE ? fA : fE} />
      {f >= fT && f < fE && <Chip texto="no pierdas tiempo quitándotelo" top={460} tam={54} k={(f - fT) / 8} />}
    </AbsoluteFill>
  );
};

export const PCierre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  if (f >= d - 14) return <AbsoluteFill><Refugio f={f} t={0} /><Etiqueta texto="¿AQUÍ TE REFUGIAS?" top={300} tam={96} desde={-10} /></AbsoluteFill>;
  return (
    <AbsoluteFill>
      <Refugio f={f} t={1} tachado={Math.min(1, f / 6)} />
      <Etiqueta texto="AQUÍ NO" top={300} tam={110} desde={0} />
      <Chip texto="mándaselo a tu compañero de cordada" top={460} tam={50} k={(f - 10) / 8} />
    </AbsoluteFill>
  );
};
