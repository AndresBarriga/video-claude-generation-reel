// E93 · gancho (mano con mosquetones ante la reunión) y las dos reuniones: abierta y cerrada.
import React from "react";
import { useCurrentFrame } from "remotion";
import { MosquetonGrande, Agarre } from "../../piezas/kit";
import { Roca, ACERO, Anilla, Cuerno, Hilo, Tick, Paso, Chip, Pill, T, ROJO, VERDE, IRENE, pop, mezcla, type P } from "./comun";

export const RGancho: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fS = pal("sobran.") ?? Math.round(d * 0.5), fP = pal("paga") ?? Math.round(d * 0.78);
  const roja = f >= fP;
  return (
    <>
      <Roca>
        <Anilla x={540} y={900} r={190} surco={roja ? mezcla(f, fP, fP + 10) : 0} />
        <Hilo d={`M540 ${710} Q520 640 540 520`} w={46} />
        <Agarre x={360 + 80 * (1 - pop(f + 8))} y={1380} s={0.9} rot={-10} cierra={0.6} piel={IRENE.piel} pielS={IRENE.pielSombra} manga={IRENE.chaqueta} />
        <MosquetonGrande x={470} y={1250} s={0.7} rosca={1} />
        <MosquetonGrande x={600} y={1300} s={0.7} rosca={1} />
        {f >= fS && !roja && <Tick x={820} y={900} ok k={f - fS + 4} />}
        {roja && <Tick x={820} y={900} ok={false} k={f - fP + 4} />}
      </Roca>
      <Chip t="¿SACAS TUS MOSQUETONES?" k={f + 6} top={470} tam={62} />
      {roja && <Pill t="LA QUE PAGA: TU CUERDA" top={1650} k={f - fP} tam={50} />}
    </>
  );
};

export const RAbierta: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fC = pal("cuernos") ?? 10, fM = pal("mosquetones") ?? Math.round(d * 0.45);
  return (
    <>
      <Roca>
        {f >= fC - 6 && <g transform={`translate(0 ${60 * (1 - pop(f - fC + 6))})`}><Cuerno x={290} y={640} s={1.1} /></g>}
        {f >= fM - 6 && <g opacity={pop(f - fM + 6)}>
          <circle cx={790} cy={640} r={34} fill="none" stroke={T} strokeWidth={30} /><circle cx={790} cy={640} r={34} fill="none" stroke={ACERO} strokeWidth={16} />
          <MosquetonGrande x={790} y={870} s={1.7} rosca={1} />
          <g transform="translate(790 1330)"><rect x={-45} y={-110} width={90} height={220} rx={14} fill="#3D7BE0" stroke={T} strokeWidth={8} /><path d="M-80 -140 L80 140 M80 -140 L-80 140" stroke={ROJO} strokeWidth={16} strokeLinecap="round" /></g>
        </g>}
      </Roca>
      <Paso n={1} t="ABIERTA · CUERNOS" k={f + 6} top={470} />
      {f >= fC && <Pill t="CUERNOS" top={1550} k={f - fC} neutro tam={46} />}
      {f >= fM && <Pill t="FIJO, CON CIERRE · NO ES UNA EXPRÉS" top={1650} k={f - fM} neutro tam={42} />}
    </>
  );
};

export const RBaja: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fD = pal("desatarte.") ?? Math.round(d * 0.4), fN = pal("nunca") ?? Math.round(d * 0.62);
  const baja = mezcla(f, 6, fD);
  return (
    <>
      <Roca>
        <Cuerno x={400} y={640} s={1.3} /><Cuerno x={680} y={640} s={1.3} espejo />
        <Hilo d={`M470 1750 L470 1010 Q470 900 540 900 Q610 900 610 1010 L610 ${1750 - 500 * baja}`} w={34} />
        {f >= fN && <g transform="translate(540 480)"><circle r={150} fill="none" stroke={ROJO} strokeWidth={18} /><path d="M-100 100 L100 -100" stroke={ROJO} strokeWidth={18} /><path d="M-40 -40 L0 -90 L40 -40" stroke={T} strokeWidth={14} fill="none" /></g>}
      </Roca>
      <Paso n={1} t="ABIERTA · CUERNOS" k={f + 6} top={470} />
      {f >= fD && <Pill t="SIN DESATARTE" top={1650} k={f - fD} ok tam={52} />}
      {f >= fN && <Pill t="CON CUERNOS, NUNCA POR ENCIMA" top={1500} k={f - fN} tam={44} />}
    </>
  );
};

export const RCerrada: React.FC<P> = ({ pal, d }) => {
  const f = useCurrentFrame(), fA = pal("anclas,") ?? Math.round(d * 0.42), fC = pal("cuerda.") ?? Math.round(d * 0.8);
  const paso2 = f >= fA, ancla = mezcla(f, fA - 14, fA);
  return (
    <>
      <Roca>
        <Anilla x={540} y={950} r={190} />
        <path d={`M540 760 L${540 + 260 * ancla} ${560} L${540 + 260 * ancla} ${420}`} stroke={T} strokeWidth={14} fill="none" opacity={ancla} />
        <Hilo d={`M780 1700 Q700 1300 ${paso2 ? 560 : 800} ${paso2 ? 990 : 1280}`} />
        <Tick x={820} y={1000} ok k={f - fC + 4} />
      </Roca>
      <Paso n={2} t="CERRADA · ANILLAS" k={f + 6} top={470} />
      <Pill t={paso2 ? "2 · PASAS LA CUERDA" : "1 · PRIMERO TE ANCLAS"} top={1650} k={f} ok={paso2} neutro={!paso2} tam={50} />
    </>
  );
};
