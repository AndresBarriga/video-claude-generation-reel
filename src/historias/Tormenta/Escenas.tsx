import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Escalador } from "../../piezas/Escalador";
import { Etiqueta, Chip, clamp, golpe, type P, FondoInfo, INFO, Cielo, Roca, Rayo, Corriente, Escalador1, Companero, correr, Pantalla, tramo, sv, destello, LABIO, SUELO, CIMA } from "./comun";

const YO = { x: 600, y: SUELO - 120 };
/** Cámara: z>1 acerca al punto (cx,cy). */
const Cam: React.FC<{ z: number; cx: number; cy: number; children: React.ReactNode }> = ({ z, cx, cy, children }) => {
  const hx = 540 / z, hy = 960 / z, x = Math.max(hx, Math.min(1080 - hx, cx)), y = Math.max(hy, Math.min(1920 - hy, cy));
  return <AbsoluteFill style={{ transform: `scale(${z}) translate(${540 / z - x}px, ${960 / z - y}px)`, transformOrigin: "0 0" }}>{children}</AbsoluteFill>;
};
/** El sector: dos escaladores corren y se meten bajo el techo (t 0–1). */
export const Sector: React.FC<{ f: number; t: number; rojo?: number; tachado?: number; flash?: number }> = ({ f, t, rojo = 0, tachado = 0, flash = 0 }) => {
  const x1 = 40 + (YO.x - 40) * sv(t), x2 = -40 + (YO.x - 120 + 40) * sv(t * 0.95), corre = t < 0.98;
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
  const f = useCurrentFrame(), fL = pal("guía.") ?? Math.round(d * 0.75);
  return (
    <AbsoluteFill>
      <Sector f={f + 60} t={1} rojo={1} />
      <Etiqueta texto="EL PEOR REFUGIO" top={300} tam={96} desde={-10} />
      {f >= fL - 14 && <Chip texto="al final: el error que casi mata a un guía" top={460} tam={50} k={(f - fL + 14) / 8} />}
    </AbsoluteFill>
  );
};

/** Rayo en la cima → la corriente recorre la roca → salta por el aire del borde a él. */
export const PArco: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fR = pal("pared,") ?? 6, fRo = pal("roca") ?? Math.round(d * 0.3), fS = pal("salta") ?? Math.round(d * 0.5), fT = pal("medio.") ?? Math.round(d * 0.8);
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
          <Companero x={YO.x - 120} agachado={1} />
          <Escalador1 x={YO.x} agachado={1} cara={salta ? "dolor" : "miedo"} />
          {salta && <g opacity={0.6 + 0.4 * Math.sin(f * 1.7)}><Rayo x0={560} y0={955} x1={YO.x - 20} y1={YO.y - 50} k={tramo(f, fS, fS + 4)} w={10} seed={7} /><Rayo x0={YO.x} y0={YO.y + 10} x1={YO.x + 30} y1={SUELO} k={tramo(f, fS + 3, fS + 6)} w={8} seed={9} /></g>}
        </Pantalla>
      </Cam>
      <Etiqueta texto={f >= fT ? "Y TÚ ESTÁS EN MEDIO" : salta ? "SALTA DEL BORDE AL SUELO" : "LA CORRIENTE BAJA POR LA ROCA"} top={300} tam={66} desde={f >= fT ? fT : salta ? fS : fRo - 6} />
    </AbsoluteFill>
  );
};

/** Salen de debajo, se alejan de la pared hacia el coche y se separan. */
export const PHuida: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fD = pal("debajo,") ?? 8, fC = pal("coche.") ?? Math.round(d * 0.6), fS = pal("separaos.") ?? Math.round(d * 0.85);
  const k = sv(tramo(f, fD - 4, fC + 6)), sep = sv(tramo(f, fS - 4, fS + 12));
  const xa = YO.x - 470 * k, xb = YO.x - 120 - 230 * k + 140 * sep;
  return (
    <AbsoluteFill>
      <Pantalla>
        <Cielo flash={destello(f, fD)} />
        <Roca />
        <g opacity={f >= fC - 10 ? 1 : 0.3}><rect x={-80} y={SUELO - 120} width={240} height={110} rx={30} fill="#3D7BE0" /><path d={`M-40 ${SUELO - 120} L0 ${SUELO - 190} H110 L140 ${SUELO - 120} Z`} fill="#6E9BE8" /><circle cx={-20} cy={SUELO} r={30} fill="#141B26" /><circle cx={110} cy={SUELO} r={30} fill="#141B26" /></g>
        <Escalador1 x={xa} a={k > 0 && k < 1 ? correr(f) : undefined} mira={-1} cara="miedo" agachado={k === 0 ? 1 : 0} />
        <Companero x={xb} a={k > 0 && k < 1 ? correr(f + 4) : undefined} agachado={k === 0 ? 1 : 0} mira={-1} />
        {sep > 0.3 && <path d={`M${xa + 30} ${SUELO - 230} H${xb - 30}`} stroke="#fff" strokeWidth={6} strokeDasharray="14 10" markerEnd="" opacity={sep} />}
      </Pantalla>
      <Etiqueta texto={f >= fS ? "Y SEPARAOS" : f >= fC ? "AL COCHE" : "SAL DE DEBAJO"} top={300} tam={96} desde={f >= fS ? fS : f >= fC ? fC : 0} />
      {f >= fC && f < fS && <Chip texto="fuera no hay sitio seguro" top={460} tam={50} k={(f - fC) / 8} />}
      {f >= fS && <Chip texto="que la corriente no pase de uno a otro" top={460} tam={46} k={(f - fS) / 8} />}
    </AbsoluteFill>
  );
};

/** Vedauwoo, 2005: el guía pone a salvo a los chicos, vuelve a por su material y rapela; el rayo cae a su lado. */
const PARED_V = "M560 1360 L600 -40 L1200 -40 L1200 1360 Z";
export const PGuia: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fCh = pal("chicos…") ?? Math.round(d * 0.25), fM = pal("material.") ?? Math.round(d * 0.5), fC = pal("centímetros") ?? Math.round(d * 0.8);
  const vuelve = f >= fCh, bajada = sv(tramo(f, fM - 6, fC - 2));
  const yG = 520 + 380 * bajada, rap = { torso: -12, cabeza: 10, brazoA: [150, 160] as [number, number], brazoB: [40, 20] as [number, number], piernaA: [84, 70] as [number, number], piernaB: [76, 60] as [number, number] };
  const g = { chaqueta: "#C8402E", chaquetaSombra: "#8E2A1F", pantalon: "#2B3442", casco: "#F2F2F2", arnes: true };
  return (
    <AbsoluteFill>
      <Pantalla>
        <Cielo flash={destello(f, fC)} />
        <path d={PARED_V} fill="#9C8C78" />
        {[260, 520, 780].map((y) => <rect key={y} x={600 - 4} y={y} width={30} height={14} rx={4} fill="#C9CDD3" />)}
        {vuelve && <path d={`M610 -40 L610 ${yG + 20}`} stroke="#E5A524" strokeWidth={6} />}
        {vuelve ? <Escalador x={560} y={yG} quien="joe" angulos={rap} aspecto={g as never} s={1.0} cara={f >= fC ? "dolor" : "esfuerzo"} mira={1} />
          : <Escalador x={520 - 260 * tramo(f, 0, fCh)} y={SUELO - 128} quien="joe" angulos={correr(f)} aspecto={g as never} s={1.0} cara="miedo" mira={-1} />}
        {[0, 1, 2].map((i) => <Escalador key={i} x={420 - i * 70 - 220 * tramo(f, 0, fCh) - (vuelve ? 400 * tramo(f, fCh, fM) : 0)} y={SUELO - 128 * 0.72} quien="joe" angulos={correr(f + i * 3)} aspecto={{ chaqueta: ["#F2C230", "#3D7BE0", "#2FB36B"][i], casco: null } as never} s={0.72} mira={-1} cara="miedo" />)}
        {f >= fC && <Rayo x0={700} y0={-40} x1={640} y1={yG - 90} k={tramo(f, fC, fC + 3)} />}
        {f >= fC && <circle cx={600} cy={yG - 120} r={70 + 8 * Math.sin(f / 2)} fill="none" stroke="#E5484D" strokeWidth={10} />}
      </Pantalla>
      <Etiqueta texto={f >= fC ? "A CENTÍMETROS DE SU CABEZA" : vuelve ? "VUELVE A POR SU MATERIAL" : "VEDAUWOO, 2005"} top={300} tam={f >= fC ? 72 : 84} desde={f >= fC ? fC : vuelve ? fCh : 0} />
      {f >= fC + 10 && <Chip texto="sobrevivió, con una lesión cerebral" top={460} tam={50} k={(f - fC - 10) / 8} color="#E5484D" />}
    </AbsoluteFill>
  );
};

/** Las cintas en la pared y el reloj de 30 minutos. */
export const PReloj: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fM = pal("media") ?? Math.round(d * 0.4);
  const min = Math.max(0, 30 - Math.floor(tramo(f, fM, d) * 3));
  return (
    <AbsoluteFill>
      <Pantalla>
        <Cielo />
        <path d={PARED_V} fill="#9C8C78" />
        {[260, 520, 780, 1040].map((y) => <g key={y}><rect x={596} y={y} width={30} height={14} rx={4} fill="#C9CDD3" /><path d={`M612 ${y + 14} v70`} stroke="#E5484D" strokeWidth={10} /><circle cx={612} cy={y + 96} r={14} fill="none" stroke="#C9CDD3" strokeWidth={6} /></g>)}
        {f < fM && f >= 4 && <path d="M500 380 l220 220 M720 380 l-220 220" stroke="#E5484D" strokeWidth={26} strokeLinecap="round" opacity={Math.min(1, (f - 4) / 4)} />}
      </Pantalla>
      {f >= fM && <div style={{ position: "absolute", left: 0, right: 0, top: 620, display: "flex", justifyContent: "center" }}><div style={{ background: "#fff", borderRadius: 40, padding: "10px 46px 18px", border: "8px solid #050B14", fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 140, color: "#050B14" }}>{min}:00</div></div>}
      <Etiqueta texto={f >= fM ? "30 MIN DESDE EL ÚLTIMO TRUENO" : "NI A POR LAS CINTAS"} top={300} tam={f >= fM ? 70 : 96} desde={f >= fM ? fM : 0} />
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
      <Chip texto="con truenos: ni debajo, ni a por las cintas" top={460} tam={48} k={(f - 6) / 8} />
    </AbsoluteFill>
  );
};
