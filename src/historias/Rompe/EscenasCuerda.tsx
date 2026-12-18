// E116 · escenas de la cuerda: gancho (F0), promesa, revisión con la mano, alma a la vista.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type P, Pantalla, Mesa, ManoBucle, Titular, Rotulo, Sello, golpe, tramo, sv, cl01, ROJO, Agarre } from "./comun";
import { CuerdaPerfil, ArnesPlano } from "./Material";

/** Plano del gancho: puño con el bucle en punta, aro rojo, titular. `t` = segundos de escena (para el bucle del cierre). */
export const PlanoGancho: React.FC<{ f: number; aro?: number; titulo?: number; punta?: number; dim?: number; dx?: number }> = ({ f, aro = 1, titulo = 1, punta = 1, dim = 0, dx = 0 }) => {
  const empuja = 10 * Math.sin(f / 7);
  return (
    <AbsoluteFill>
      <Pantalla><Mesa />
        <g transform={`translate(${dx} ${empuja * 0.4})`} opacity={1 - dim}><ManoBucle x={540} y={1500} s={1.25} punta={punta} aro={aro} /></g>
      </Pantalla>
      <Titular a="PARECE NUEVA." b="ESTÁ ROTA." k={titulo} />
    </AbsoluteFill>
  );
};

export const PGancho: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fP = pal("punta,") ?? Math.round(d * 0.5), fR = pal("rota.") ?? Math.round(d * 0.85);
  return (
    <AbsoluteFill style={{ transform: `translate(${golpe(f, fR, 10)}px, 0) scale(${1 + 0.03 * sv(tramo(f, 0, d))})` }}>
      <PlanoGancho f={f} aro={f < fP ? 1 : 1 + 0.6 * (1 - tramo(f, fP, fP + 8))} punta={0.9 + 0.1 * sv(tramo(f, 0, 12))} />
    </AbsoluteFill>
  );
};

/** «Y al final, la pieza del arnés…»: chip de promesa → el anillo del arnés en silueta → «?». */
export const PPromesa: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fF = pal("final,") ?? 4, fA = pal("arnés") ?? Math.round(d * 0.4), fN = pal("nadie") ?? Math.round(d * 0.75);
  const k = sv(tramo(f, fA - 4, fA + 10));
  return (
    <AbsoluteFill>
      <PlanoGancho f={f + 30} titulo={1 - tramo(f, fF - 8, fF - 2)} aro={0} dx={-760 * k} />
      <Pantalla>
        <g transform={`translate(${540 + 760 * (1 - k)} 1000)`}>
          <ArnesPlano cx={0} cy={0} s={1.05} mono="#56657A" />
          {f >= fN && <text x={0} y={-10} textAnchor="middle" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={260 * Math.min(1, 0.6 + tramo(f, fN, fN + 6))} fill="#FFC83D" stroke="#050B14" strokeWidth={22} paintOrder="stroke">?</text>}
        </g>
      </Pantalla>
      <Rotulo texto="AL FINAL: EL ARNÉS" top={470} k={tramo(f, fF - 2, fF + 8)} color="#FFC83D" />
    </AbsoluteFill>
  );
};

/** Rayos X: el alma rota bajo una funda sana → la mano recorre la cuerda (blanda, plana) → punta ✗ / U ✓. */
export const PCuerda: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame();
  const fAl = pal("alma.") ?? 30, fPa = pal("pásala") ?? 60, fBl = pal("blanda,") ?? 110, fPl = pal("plana,") ?? 130, fG = pal("golpe,") ?? 160, fRe = pal("retírala.") ?? 190, fS = pal("sana,") ?? 210, fU = pal("u.") ?? 225;
  const rx = sv(tramo(f, 2, fAl)), x0 = 540 - 380 * rx, x1 = 540 + 380 * rx;
  const mano = tramo(f, fPa, fG - 4), xm = 80 + (980 - 80) * mano;
  const fase = f < fG - 4 ? 0 : 1, kP = tramo(f, fG - 4, fG + 6);
  if (fase === 0) return (
    <AbsoluteFill>
      <Pantalla><Mesa />
        <CuerdaPerfil id="rp-c1" y={1060} g={170} rx={f < fPa ? [x0, x1] : undefined} plana={Math.max(tramo(f, fBl - 4, fBl + 6) * 0.5, tramo(f, fPl - 4, fPl + 6))} xp={440} />
        {f >= fPa && <g transform={`translate(${xm} ${1060 + golpe(f, fBl, 4)})`}><Agarre x={0} y={-60} s={1.6} rot={90} cierra={0.85} piel="#C98E66" pielS="#9E6A47" manga="#3B5B8C" /></g>}
      </Pantalla>
      {f < fPa && <Rotulo texto="LA FUNDA TAPA EL ALMA" top={470} k={tramo(f, fAl - 4, fAl + 6)} color="#7FE3FF" />}
      <Rotulo texto="ENTERA, POR LA MANO" top={470} k={tramo(f, fPa - 2, fPa + 8)} />
      <Rotulo texto="BLANDA" top={1330} k={tramo(f, fBl - 2, fBl + 6) * (f < fPl - 2 ? 1 : 0)} color="#FFC83D" />
      <Rotulo texto="PLANA" top={1330} k={tramo(f, fPl - 2, fPl + 6)} color="#FFC83D" />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill>
      <Pantalla><Mesa />
        <g opacity={cl01(kP * 2)}>
          <g opacity={f >= fS - 4 ? 1 : 0.18}><ManoBucle x={290} y={1430} s={0.8} punta={0} /></g>
          <ManoBucle x={790} y={1430} s={0.8} punta={sv(kP)} aro={f >= fRe - 2 ? 1 : 0} />
          <path d="M540 640 V1560" stroke="#050B14" strokeWidth={12} />
        </g>
      </Pantalla>
      <Rotulo texto="SANA: U" top={520} cx={290} k={tramo(f, fS - 4, fS + 6)} color="#8FE0AE" tam={70} />
      <Rotulo texto="EN PUNTA" top={520} cx={790} k={tramo(f, fG - 2, fG + 8)} color={ROJO} tam={70} />
      <Sello x={790} y={700} k={tramo(f, fRe - 2, fRe + 10)} />
      <Sello x={290} y={700} ok k={tramo(f, fU - 4, fU + 8)} />
    </AbsoluteFill>
  );
};

/** «Si ves lo de dentro, el alma, ni lo dudes»: la funda revienta y asoma el alma → ✗. */
export const PAlma: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fV = pal("ves") ?? 4, fA = pal("alma,") ?? Math.round(d * 0.45), fD = pal("dudes.") ?? Math.round(d * 0.8);
  const z = 1 + 0.25 * sv(tramo(f, 0, fA + 6));
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${z}) translateX(${golpe(f, fV + 2, 8)}px)`, transformOrigin: "540px 1020px" }}>
        <Pantalla><Mesa /><CuerdaPerfil id="rp-c2" y={1020} g={190} abierta={sv(tramo(f, fV - 2, fV + 10))} xr={540} /></Pantalla>
      </AbsoluteFill>
      <Rotulo texto="EL ALMA" top={480} k={tramo(f, fA - 2, fA + 8)} color="#fff" />
      <Sello x={540} y={1340} k={tramo(f, fD - 4, fD + 8)} s={1.4} />
    </AbsoluteFill>
  );
};
