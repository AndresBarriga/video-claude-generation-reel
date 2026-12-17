import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import { Etiqueta, Chip, clamp, golpe, type P, FondoInfo, INFO, Cielo, Roca, Rayo, Corriente, Escalador1, Companero, correr, Pantalla, tramo, sv, destello, LABIO, SUELO, CIMA } from "./comun";

const YO = { x: 380, y: SUELO - 120 };
/** Cámara: z>1 acerca al punto (cx,cy). */
const Cam: React.FC<{ z: number; cx: number; cy: number; children: React.ReactNode }> = ({ z, cx, cy, children }) => (
  <AbsoluteFill style={{ transform: `translate(${540 - cx}px, ${960 - cy}px) scale(${z})`, transformOrigin: `${cx}px ${cy}px` }}>{children}</AbsoluteFill>
);
/** El sector: dos escaladores corren y se meten bajo el techo (t 0–1). */
export const Sector: React.FC<{ f: number; t: number; rojo?: number; tachado?: number; flash?: number }> = ({ f, t, rojo = 0, tachado = 0, flash = 0 }) => {
  const x1 = 40 + (YO.x - 40) * sv(t), x2 = -40 + 280 * sv(t * 0.95), corre = t < 0.98;
  return (
    <Pantalla>
      <Cielo flash={flash} />
      <Roca rojo={rojo} tachado={tachado} />
      <Companero x={x2} a={corre ? correr(f + 5) : undefined} agachado={corre ? 0 : 1} />
      <Escalador1 x={x1} a={corre ? correr(f) : undefined} agachado={corre ? 0 : 1} cara="miedo" />
    </Pantalla>
  );
};

/** F0: plano cercano de él encogido bajo el borde, roca enorme encima → se abre al sector entero. */
export const PRefugio: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = pal("peor") ?? Math.round(d * 0.75), fA = Math.min(70, fP - 12);
  const k = sv(tramo(f, 18, fA)), z = 2.6 - 1.6 * k;
  return (
    <AbsoluteFill style={{ transform: `translateX(${golpe(f, 1, 6)}px)` }}>
      <Cam z={z} cx={YO.x - 20 + 220 * k} cy={YO.y - 200 + (960 - YO.y + 200) * k}>
        <Sector f={f} t={1} rojo={tramo(f, fP - 2, fP + 4)} flash={destello(f, 1) + destello(f, fP)} />
      </Cam>
      <Etiqueta texto="EL PEOR REFUGIO" top={300} tam={96} desde={0} />
    </AbsoluteFill>
  );
};

export const PPromesa: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fL = pal("llover.") ?? Math.round(d * 0.75);
  return (
    <AbsoluteFill>
      <Sector f={f + 60} t={1} rojo={1} />
      <Etiqueta texto="EL PEOR REFUGIO" top={300} tam={96} desde={-10} />
      {f >= fL - 14 && <Chip texto="al final: el error cuando deja de llover" top={460} tam={50} k={(f - fL + 14) / 8} />}
    </AbsoluteFill>
  );
};

/** Rayo en la cima → la corriente recorre la roca → salta por el aire del borde a él. */
export const PArco: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fR = pal("pared,") ?? 6, fRo = pal("roca") ?? Math.round(d * 0.3), fS = pal("saltar") ?? Math.round(d * 0.5), fT = pal("protegido.") ?? Math.round(d * 0.8);
  const salta = f >= fS;
  const z = 1 + 0.3 * sv(tramo(f, fS, fS + 20));
  return (
    <AbsoluteFill>
      <Cam z={z} cx={540 - 160 * sv(tramo(f, fS, fS + 20))} cy={960 + 120 * sv(tramo(f, fS, fS + 20))}>
        <Pantalla>
          <Cielo flash={destello(f, fR) + destello(f, fS) * 0.6} />
          {f >= fR && <Rayo x0={CIMA.x - 60} y0={-60} x1={CIMA.x} y1={CIMA.y} k={tramo(f, fR, fR + 3)} />}
          <Roca />
          {f >= fRo - 6 && <Corriente k={tramo(f, fRo - 6, fS)} />}
          <Companero x={240} agachado={1} />
          <Escalador1 x={YO.x} agachado={1} cara={salta ? "dolor" : "miedo"} />
          {salta && <g opacity={0.6 + 0.4 * Math.sin(f * 1.7)}><Rayo x0={LABIO.x + 6} y0={LABIO.y + 10} x1={YO.x} y1={YO.y - 40} k={tramo(f, fS, fS + 4)} w={10} seed={7} /><Rayo x0={YO.x} y0={YO.y + 10} x1={YO.x + 30} y1={SUELO} k={tramo(f, fS + 3, fS + 6)} w={8} seed={9} /></g>}
        </Pantalla>
      </Cam>
      <Etiqueta texto={f >= fT ? "DEBAJO DEL TECHO NO ESTÁS PROTEGIDO" : salta ? "Y SALTA POR EL AIRE HASTA TI" : "LA CORRIENTE RECORRE LA ROCA"} top={300} tam={66} desde={f >= fT ? fT : salta ? fS : fRo - 6} />
    </AbsoluteFill>
  );
};

/** Grand Teton: arista con cordadas; la corriente baja y las alcanza; contador; luego se separan. */
export const PCaso: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fM = pal("mató") ?? Math.round(d * 0.35), f7 = pal("siete") ?? Math.round(d * 0.55), fS = pal("separaos.") ?? Math.round(d * 0.85);
  const P0 = [[180, 1500], [320, 1300], [470, 1100], [600, 920], [720, 760], [820, 600]] as const;
  const arista = "M-40 1700 L180 1500 L320 1300 L470 1100 L600 920 L720 760 L820 600 L900 420 L1120 380 L1120 1920 L-40 1920 Z";
  const baja = tramo(f, fM - 10, f7 + 6), sep = sv(tramo(f, fS - 4, fS + 14));
  const figs = [[300, 1270], [340, 1240], [460, 1080], [500, 1050], [590, 900], [630, 870], [710, 740], [740, 720]];
  const tocado = (i: number) => baja * 8 > 7 - i;
  return (
    <AbsoluteFill>
      <Pantalla>
        <Cielo flash={destello(f, fM - 10)} />
        <path d={arista} fill="#6F7884" />
        <path d="M-40 1700 L180 1500 L320 1300 L470 1100 L600 920 L720 760 L820 600 L900 420" stroke="#9AA3AE" strokeWidth={10} fill="none" />
        {f >= fM - 10 && <Rayo x0={960} y0={-40} x1={900} y1={420} k={tramo(f, fM - 10, fM - 7)} />}
        {f >= fM - 8 && <path d={`M900 420 ${P0.slice().reverse().map(([x, y]) => `L${x} ${y}`).join(" ")}`} stroke="#FFE27A" strokeWidth={14} strokeDasharray="2400" strokeDashoffset={2400 * (1 - baja)} opacity={0.8} fill="none" />}
        {figs.map(([x, y], i) => { const dx = (i - 3.5) * 70 * sep, dy = -Math.abs(i - 3.5) * 10 * sep; return (
          <g key={i} transform={`translate(${x + dx} ${y + dy})`}>
            {tocado(i) && sep < 0.5 && <circle cx={0} cy={-60} r={50} fill="#E5484D" opacity={0.35} />}
            <Escalador x={0} y={-60} quien="joe" angulos={{ torso: 30, cabeza: -10, brazoA: [150, 160], brazoB: [120, 140], piernaA: [20, -10], piernaB: [-10, -20] }} aspecto={{ chaqueta: i === 6 ? "#E5484D" : ["#E5A524", "#3F8F86", "#3D7BE0"][i % 3], casco: "#F2F2F2", arnes: true } as never} s={0.55} cara={tocado(i) && sep < 0.5 ? "dolor" : "miedo"} />
          </g>); })}
      </Pantalla>
      <Etiqueta texto={f >= fS ? "SEPARAOS" : "GRAND TETON"} top={300} tam={96} desde={f >= fS ? fS : 0} />
      {f >= fM && f < fS && <Chip texto={f >= f7 ? "1 muerta · 7 heridos · un solo rayo" : "1 muerta"} top={460} tam={56} k={(f - fM) / 6} color="#E5484D" />}
      {f >= fS && <Chip texto="que la corriente no pase de uno a otro" top={460} tam={48} k={(f - fS) / 8} />}
    </AbsoluteFill>
  );
};

/** Jerarquía: coche/edificio = seguro · terreno menos expuesto = solo menos riesgo. */
export const PReglas: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fT = pal("trueno,") ?? 6, fC = pal("coche") ?? Math.round(d * 0.35), fN = pal("llegas,") ?? Math.round(d * 0.6), fP = pal("paredes.") ?? Math.round(d * 0.9);
  const anda = tramo(f, fT + 10, fC + 10), s = Math.sin(f / 2.6);
  return (
    <AbsoluteFill>
      <Pantalla>
        <Cielo flash={destello(f, fT)} />
        <path d={`M720 ${SUELO} L700 600 L1120 520 L1120 ${SUELO} Z`} fill="#8A7A66" opacity={0.9} />
        <g transform={`translate(0 0)`} opacity={f >= fC - 6 ? 1 : 0.35}>
          <rect x={60} y={SUELO - 120} width={300} height={110} rx={30} fill="#3D7BE0" /><path d={`M110 ${SUELO - 120} L150 ${SUELO - 190} H290 L330 ${SUELO - 120} Z`} fill="#6E9BE8" />
          <circle cx={120} cy={SUELO} r={34} fill="#141B26" /><circle cx={300} cy={SUELO} r={34} fill="#141B26" />
        </g>
        <Escalador1 x={680 - 260 * sv(anda)} a={anda > 0 && anda < 1 ? correr(f) : undefined} mira={-1} cara="miedo" />
        {f >= fN && <g opacity={Math.min(1, (f - fN) / 6)}><path d={`M380 ${SUELO} Q540 ${SUELO - 70} 700 ${SUELO}`} fill="#4E5E3E" /></g>}
      </Pantalla>
      <Etiqueta texto={f < fC ? "SI OYES EL TRUENO, YA ESTÁS A SU ALCANCE" : "DEJA LA VÍA"} top={300} tam={f < fC ? 64 : 96} desde={f < fC ? 0 : fC} />
      {f >= fC && <div style={{ position: "absolute", left: 60, top: 470, display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 52, color: "#fff", background: "#2FB36B", borderRadius: 34, padding: "6px 26px 12px", border: "6px solid #050B14", transform: `scale(${Math.min(1, (f - fC) / 5)})`, transformOrigin: "left center" }}>✓ SEGURO: coche o edificio</div>
        {f >= fN && <div style={{ fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 46, color: "#050B14", background: "#F5A524", borderRadius: 34, padding: "6px 26px 12px", border: "6px solid #050B14", transform: `scale(${Math.min(1, (f - fN) / 5)})`, transformOrigin: "left center", maxWidth: 900 }}>~ SOLO MENOS RIESGO: terreno bajo, lejos de crestas, árboles sueltos y paredes</div>}
      </div>}
    </AbsoluteFill>
  );
};

/** Sale el sol y vuelven a la pared → ✗ → reloj 30:00. */
export const PVuelta: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fA = pal("alcanzarte.") ?? Math.round(d * 0.35), fM = pal("media") ?? Math.round(d * 0.55);
  const sol = 1 - tramo(f, fA - 6, fA + 4) * 0.7, vuelve = sv(tramo(f, 0, fA));
  const min = Math.max(0, 30 - Math.floor(tramo(f, fM, d) * 4)), reloj = f >= fM;
  return (
    <AbsoluteFill>
      <Pantalla>
        <rect width={1080} height={1920} fill="#8FB9DC" />
        <rect width={1080} height={1920} fill="#141B2A" opacity={1 - sol} />
        <circle cx={880} cy={380} r={110} fill="#FFE7A0" opacity={sol} />
        <rect y={SUELO} width={1080} height={700} fill="#5B5A44" />
        <Roca />
        <Escalador1 x={-40 + 380 * vuelve} a={vuelve < 1 ? correr(f) : undefined} cara={f >= fA ? "miedo" : "alivio"} />
        <Companero x={-140 + 380 * vuelve} a={vuelve < 1 ? correr(f + 4) : undefined} />
        {f >= fA - 6 && f < fA + 30 && <Rayo x0={1000} y0={-30} x1={930} y1={600} k={tramo(f, fA - 6, fA - 3)} w={8} />}
      </Pantalla>
      {f >= fA && !reloj && <div style={{ position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 260, color: INFO.rojo, transform: `scale(${Math.min(1, (f - fA) / 5)})` }}>✗</div>}
      {reloj && <div style={{ position: "absolute", left: 0, right: 0, top: 560, display: "flex", justifyContent: "center" }}><div style={{ background: "#fff", borderRadius: 40, padding: "10px 46px 18px", border: "8px solid #050B14", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 140, color: "#050B14" }}>{min}:00</div></div>}
      <Etiqueta texto={reloj ? "30 MIN DESDE EL ÚLTIMO TRUENO" : "DEJA DE LLOVER…"} top={300} tam={reloj ? 70 : 96} desde={reloj ? fM : 0} />
    </AbsoluteFill>
  );
};

export const PCierre: React.FC<P> = ({ d }) => {
  const f = useCurrentFrame();
  if (f >= d - 14) return <AbsoluteFill><Cam z={2.6} cx={YO.x - 20} cy={YO.y - 200}><Sector f={f} t={1} /></Cam><Etiqueta texto="EL PEOR REFUGIO" top={300} tam={96} desde={-10} /></AbsoluteFill>;
  return (
    <AbsoluteFill>
      <Sector f={f} t={1} tachado={Math.min(1, f / 6)} />
      <Etiqueta texto="AQUÍ NO" top={300} tam={110} desde={0} />
      <Chip texto="mándaselo a tu compañero de cordada" top={460} tam={50} k={(f - 10) / 8} />
    </AbsoluteFill>
  );
};
