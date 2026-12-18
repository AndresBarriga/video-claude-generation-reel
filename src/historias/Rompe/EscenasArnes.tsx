// E116 · escenas del arnés: Skinner en el Leaning Tower (sin cuerpo ni caída), revisión del arnés con lupas, cierre = F0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type P, Pantalla, Mesa, Rotulo, Sello, Lupa, Chip, golpe, tramo, sv, AMBAR, T, ROJO } from "./comun";
import { AnilloCerca, ArnesPlano } from "./Material";
import { PlanoGancho } from "./EscenasCuerda";
import { C, Foco } from "../../piezas/kit";

const CUERDA = 380, ANCLA = 1130, SUELO = 1600;
/** Valle al anochecer con el Leaning Tower en silueta (desplomado a la izquierda) y la cuerda fija colgando en el aire. */
const Valle: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <defs><linearGradient id="rp-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1D2040" /><stop offset="0.6" stopColor="#5A3E62" /><stop offset="1" stopColor="#E08A5C" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#rp-cielo)" />
    {[[180, 300], [760, 220], [930, 380]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="#fff" opacity={0.5 + 0.3 * Math.sin(f / 9 + i)} />)}
    <path d="M-40 1640 L-40 700 Q60 640 140 760 L230 1640 Z" fill="#2B2A4A" />
    <path d="M1120 1640 L1120 820 Q1060 760 1010 860 L960 1640 Z" fill="#2B2A4A" />
    <path d="M990 1610 L1010 1020 L960 600 L870 420 L470 395 L360 450 L350 520 L430 800 L560 1180 L660 1610 Z" fill="#1A2236" />
    <path d="M350 520 L430 800 L560 1180 L660 1610" stroke="#3B4766" strokeWidth={10} fill="none" />
    <path d="M360 450 L470 395 L870 420" stroke="#4A5677" strokeWidth={8} fill="none" />
    {[[620, 700], [760, 980], [840, 640], [700, 1300], [880, 1200]].map(([x, y], i) => <path key={i} d={`M${x} ${y} l30 90 m40 -60 l10 70`} stroke="#283350" strokeWidth={7} />)}
    <rect y={SUELO} width={1080} height={400} fill="#0E1320" />
    {Array.from({ length: 22 }, (_, i) => { const x = i * 52 - 20, hh = 90 + ((i * 37) % 60); return <path key={i} d={`M${x} ${SUELO + 20} l26 ${-hh} l26 ${hh} Z`} fill="#0B101B" />; })}
    <path d={`M${CUERDA} 505 V${SUELO}`} stroke={T} strokeWidth={14} />
    <path d={`M${CUERDA} 505 V${SUELO}`} stroke={C.cuerda} strokeWidth={7} />
    <circle cx={CUERDA} cy={505} r={12} fill="#C8D0D9" stroke={T} strokeWidth={5} />
  </g>
);
/** Lo que se ve en la lupa: cuerda → aparato → mosquetón → anillo del arnés. */
const Detalle: React.FC<{ gasto: number; rompe: number }> = ({ gasto, rompe }) => (
  <g>
    <rect x={-260} y={-260} width={520} height={520} fill="#2E3550" />
    <path d="M0 -260 V-190" stroke={T} strokeWidth={36} /><path d="M0 -260 V-190" stroke={C.cuerda} strokeWidth={24} />
    <rect x={-40} y={-205} width={80} height={62} rx={18} fill="#9AA3AE" stroke={T} strokeWidth={8} />
    <path d="M-14 -150 Q-40 -60 -50 40" stroke={T} strokeWidth={30} fill="none" /><path d="M-14 -150 Q-40 -60 -50 40" stroke={C.cuerda} strokeWidth={18} fill="none" />
    <ellipse cx={0} cy={-115} rx={26} ry={44} fill="none" stroke={T} strokeWidth={20} /><ellipse cx={0} cy={-115} rx={26} ry={44} fill="none" stroke="#C8D0D9" strokeWidth={10} />
    <g transform="translate(0 60) scale(0.72)"><AnilloCerca gasto={gasto} rompe={rompe} /></g>
  </g>
);
export const PSkinner: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame();
  const fSk = pal("skinner,") ?? 30, fRa = pal("rápel") ?? 90, fRo = pal("rompió") ?? 120, fCi = pal("ciento") ?? 170, fGa = pal("gastado") ?? 230, fPe = pal("pedido.") ?? 290;
  const z = 1.18 - 0.18 * sv(tramo(f, 0, 40)), kL = sv(tramo(f, fRa - 6, fRa + 8)), rompe = tramo(f, fRo, fRo + 6), cota = sv(tramo(f, fCi - 4, fCi + 14));
  const flash = f >= fRo && f < fRo + 6 ? 1 - (f - fRo) / 6 : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${z}) translate(${golpe(f, fRo, 12)}px, 0)`, transformOrigin: "540px 1000px" }}>
        <Pantalla>
          <Valle f={f} />
          {kL > 0 && <path d={`M${CUERDA} ${ANCLA} L${540} ${1060}`} stroke="#FFE3A0" strokeWidth={6} strokeDasharray="14 10" opacity={kL} />}
          <circle cx={CUERDA} cy={ANCLA} r={16} fill="#FFE3A0" opacity={kL} />
          {cota > 0 && <g opacity={cota}>
            <path d={`M280 ${ANCLA} V${ANCLA + (SUELO - ANCLA) * cota}`} stroke="#fff" strokeWidth={8} strokeDasharray="22 14" />
            <path d={`M250 ${ANCLA} h60 M250 ${SUELO} h60`} stroke="#fff" strokeWidth={8} />
          </g>}
        </Pantalla>
      </AbsoluteFill>
      {cota > 0.3 && <Rotulo texto="+150 m" top={1300} cx={190} k={tramo(f, fCi + 2, fCi + 12)} tam={72} />}
      <Lupa x={770} y={1050} r={250} k={kL} fondo="#2E3550"><Detalle gasto={0.6 + 0.4 * tramo(f, fGa - 2, fGa + 6)} rompe={rompe} /></Lupa>
      {f >= fGa - 2 && <div style={{ position: "absolute", left: 770 - 250, top: 1050 - 250, width: 500, height: 500, borderRadius: "50%", boxShadow: `0 0 0 ${10 + 6 * Math.sin(f / 3)}px ${AMBAR}`, opacity: tramo(f, fGa - 2, fGa + 6) }} />}
      <AbsoluteFill style={{ background: "#fff", opacity: flash * 0.7 }} />
      <Rotulo texto="2006 · YOSEMITE" top={470} k={tramo(f, fSk - 4, fSk + 6) * (f < fPe - 4 ? 1 : 0)} />
      <Rotulo texto="EL NUEVO YA ESTABA PEDIDO" top={470} k={tramo(f, fPe - 4, fPe + 6)} color={AMBAR} tam={58} />
    </AbsoluteFill>
  );
};

/** Revisión del arnés: dónde roza → lupa en el anillo ✓ → lupa en el encordamiento ✓ → deshilachado ✗ → «SE CAMBIA HOY». */
export const PRevisa: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fRz = pal("roza:") ?? 10, fAn = pal("anillo") ?? 40, fEn = pal("encordas.") ?? 70, fDe = pal("deshilachado,") ?? 110, fH = pal("hoy,") ?? 140;
  const kA = sv(tramo(f, fAn - 4, fAn + 8)), kB = sv(tramo(f, fEn - 4, fEn + 8)), mal = tramo(f, fDe - 2, fDe + 8);
  const S = 1.05, CY = 860;
  return (
    <AbsoluteFill>
      <Pantalla><Mesa />
        <ArnesPlano cx={540} cy={CY} s={S} fallo={mal} />
        <Foco x={540} y={CY - 125 * S} r={70} k={tramo(f, fRz - 2, fRz + 6)} />
        <Foco x={540} y={CY + 165 * S} r={70} k={tramo(f, fRz + 4, fRz + 12)} />
        {kA > 0 && <path d={`M540 ${CY - 125 * S} L330 1240`} stroke="#FFE3A0" strokeWidth={5} strokeDasharray="12 9" opacity={kA} />}
        {kB > 0 && <path d={`M540 ${CY + 165 * S} L760 1240`} stroke="#FFE3A0" strokeWidth={5} strokeDasharray="12 9" opacity={kB} />}
      </Pantalla>
      <Lupa x={290} y={1380} r={180} k={kA} fondo="#1B3036"><g transform="translate(0 40) scale(0.62)"><AnilloCerca /></g></Lupa>
      <Lupa x={790} y={1380} r={180} k={kB} fondo="#1B3036"><g transform="translate(0 290) scale(2.3)"><ArnesPlano cx={0} cy={0} s={1} fallo={mal} /></g></Lupa>
      <Sello x={420} y={1250} ok k={tramo(f, fAn + 4, fAn + 14)} s={0.7} />
      <Sello x={920} y={1250} ok={f < fDe - 2} k={f < fDe - 2 ? tramo(f, fEn + 4, fEn + 14) : tramo(f, fDe - 2, fDe + 10)} s={0.7} />
      <Rotulo texto="SE CAMBIA HOY" top={470} k={tramo(f, fH - 4, fH + 6)} color={ROJO} tam={80} />
    </AbsoluteFill>
  );
};

/** Cierre: vuelve al plano del F0 (mismo encuadre) con el envío; el último fotograma es el F0. */
export const PCierre: React.FC<P> = ({ d, pal }) => {
  const f = useCurrentFrame(), fC = pal("compañero,") ?? 10, fD = pal("dos.") ?? Math.round(d * 0.6), fin = d - 1, fT = fin - 16;
  return (
    <AbsoluteFill>
      <PlanoGancho f={f - fin} titulo={tramo(f, fT, fT + 10)} aro={tramo(f, fT + 4, fT + 12)} punta={0.9} />
      <Chip texto="Mándaselo a tu compañero" top={1440} tam={58} k={tramo(f, fC - 4, fC + 6) * (1 - tramo(f, Math.max(fD + 6, fT - 8), fT))} />
    </AbsoluteFill>
  );
};
