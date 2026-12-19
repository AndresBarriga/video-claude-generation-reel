// E118 · bisagra («se entrena»), tres trucos (candados que se abren), cierre = F0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type P, Pantalla, Ecg, Rotulo, Numero, Candado, Titular, useT, tramo, sv, cl01, ROJO, VERDE, AMBAR, PICTO, CUERDA } from "./comun";
import { PlanoF0 } from "./EscenasA";

export const PBisagra: React.FC<P> = ({ d, pal, capa, ini }) => {
  const f = useCurrentFrame(), t = useT(ini), fAv = pal("avanzados,") ?? 10, fAp = pal("aparece.") ?? Math.round(d * 0.6), fE = pal("entrena.") ?? Math.round(d * 0.85);
  const igual = sv(tramo(f, fAv, fAp + 6));
  if (capa === "texto") return (
    <AbsoluteFill>
      <Rotulo texto="AVANZADOS: IGUAL" top={470} k={tramo(f, fAv - 2, fAv + 8)} color={VERDE} tam={66} />
      <Numero texto="SE ENTRENA" top={1330} k={tramo(f, fE - 2, fE + 8)} color={VERDE} tam={130} />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill><Pantalla>
      <rect x={90} y={720} width={900} height={520} rx={30} fill="#0F1A2C" stroke="#22324D" strokeWidth={4} />
      <text x={130} y={790} fontFamily="Figtree" fontWeight={800} fontSize={34} fill={VERDE}>TOP ROPE</text>
      <text x={950} y={790} textAnchor="end" fontFamily="Figtree" fontWeight={800} fontSize={34} fill={igual > 0.5 ? VERDE : ROJO}>DE PRIMERO</text>
      <g transform="translate(0 -20)"><Ecg y={1080} amp={120} t={t} tension={0.2} grosor={9} /></g>
      <g transform="translate(0 20)" opacity={0.9}><Ecg y={1080} amp={120} t={t + 0.13} tension={0.95 - 0.75 * igual} grosor={9} /></g>
    </Pantalla></AbsoluteFill>
  );
};

/** Croquis de la vía con las chapas numeradas. */
const Croquis: React.FC<{ k: number; marca: number }> = ({ k, marca }) => {
  const ch = [[600, 1330], [470, 1180], [610, 1030], [500, 880], [620, 740]];
  return (
    <g opacity={cl01(k * 3)}>
      <rect x={330} y={660} width={420} height={780} rx={30} fill="#1A2638" stroke="#2C3D57" strokeWidth={5} />
      <path d={`M540 1440 ${ch.map(([x, y]) => `L${x} ${y}`).join(" ")} L560 680`} stroke="#AEB8C6" strokeWidth={6} strokeDasharray="16 12" fill="none" strokeDashoffset={-200 * sv(k)} />
      {ch.map(([x, y], i) => { const on = marca > i / ch.length; return <g key={i}><circle cx={x} cy={y} r={34} fill={on ? AMBAR : "#3A4A63"} stroke="#050B14" strokeWidth={6} /><text x={x} y={y + 13} textAnchor="middle" fontFamily="Figtree" fontWeight={800} fontSize={36} fill="#050B14">{i + 1}</text></g>; })}
    </g>
  );
};
/** Pictograma de pie en el suelo chapando una cinta con las dos manos. */
const EnElSuelo: React.FC<{ k: number; t: number }> = ({ k, t }) => {
  const L = (dd: string, w = 30) => <><path d={dd} stroke="#050B14" strokeWidth={w + 12} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={dd} stroke={PICTO} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>;
  const mueve = 6 * Math.sin(t * 5);
  return (
    <g opacity={cl01(k * 3)}>
      <rect x={640} y={640} width={300} height={800} fill="#1A2638" /><path d="M60 1440 H1020" stroke="#AEB8C6" strokeWidth={8} />
      <circle cx={700} cy={960} r={13} fill="#AEB8C6" stroke="#050B14" strokeWidth={5} />
      <ellipse cx={700} cy={1010} rx={15} ry={28} fill="none" stroke={AMBAR} strokeWidth={8} /><rect x={693} y={1034} width={14} height={34} rx={6} fill="#4A90E2" /><ellipse cx={700} cy={1094} rx={16} ry={30} fill="none" stroke={AMBAR} strokeWidth={8} />
      {L("M430 1430 L450 1310 L440 1220")}{L("M490 1430 L470 1310 L470 1220")}
      {L("M455 1220 L455 1060", 54)}
      {L(`M470 1080 L590 ${1050 + mueve} L672 ${1098 + mueve}`, 26)}{L(`M440 1080 L560 ${1130 - mueve} L676 ${1112 - mueve}`, 26)}
      <circle cx={455} cy={1000} r={36} fill={PICTO} stroke="#050B14" strokeWidth={9} />
      <rect x={425} y={1206} width={60} height={20} rx={7} fill="#5B6B80" stroke="#050B14" strokeWidth={4} />
      <path d={`M455 1216 Q560 1240 676 ${1112 - mueve}`} stroke="#050B14" strokeWidth={16} fill="none" /><path d={`M455 1216 Q560 1240 676 ${1112 - mueve}`} stroke={CUERDA} strokeWidth={8} fill="none" />
      <path d="M455 1216 Q470 1340 560 1438 L900 1438" stroke="#050B14" strokeWidth={16} fill="none" /><path d="M455 1216 Q470 1340 560 1438 L900 1438" stroke={CUERDA} strokeWidth={8} fill="none" />
    </g>
  );
};

export const PTrucos: React.FC<P> = ({ d, pal, capa, ini }) => {
  const f = useCurrentFrame(), t = useT(ini);
  const f1 = 0, fG = pal("grados") ?? 30, f2 = pal("dos:") ?? Math.round(d * 0.33), fAn = pal("antes") ?? Math.round(d * 0.45), fCh = pal("chapar.") ?? Math.round(d * 0.55), f3 = pal("tres,") ?? Math.round(d * 0.62), fN = pal("nadie") ?? Math.round(d * 0.72), fS = pal("suelo,") ?? Math.round(d * 0.85);
  const n = f < f2 ? 1 : f < f3 ? 2 : 3, ini2 = n === 1 ? f1 : n === 2 ? f2 : f3;
  if (capa === "texto") return (
    <AbsoluteFill>
      <Rotulo texto={`TRUCO ${n}/3`} top={470} k={tramo(f, ini2, ini2 + 6)} color={AMBAR} tam={56} />
      {n === 1 && <Numero texto="6b → 6a" top={820} k={tramo(f, 4, 12)} color={VERDE} tam={200} sub="TUS PRIMERAS DE PRIMERO" />}
      {n === 1 && <Rotulo texto="UN PAR DE GRADOS POR DEBAJO" top={1160} k={tramo(f, fG - 2, fG + 8)} tam={46} />}
      {n === 2 && <Rotulo texto="ANTES, EN TOP ROPE" top={1470} k={tramo(f, fAn - 2, fAn + 8)} color={VERDE} tam={50} />}
      {n === 3 && <Rotulo texto="EL QUE CASI NADIE HACE" top={1470} k={tramo(f, fN - 2, fN + 8) * (f < fS - 2 ? 1 : 0)} color={AMBAR} tam={46} />}
      {n === 3 && <Rotulo texto="EN EL SUELO · DOS MANOS" top={1470} k={tramo(f, fS - 2, fS + 8)} color={VERDE} tam={50} />}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill><Pantalla>
      {[0, 1, 2].map((i) => <Candado key={i} x={420 + i * 120} y={600} s={0.55} abierto={tramo(f, [f1, f2, f3][i] + 2, [f1, f2, f3][i] + 10)} />)}
      {n === 2 && <Croquis k={tramo(f, f2, f2 + 10)} marca={sv(tramo(f, fCh - 6, fCh + 14))} />}
      {n === 3 && <EnElSuelo k={tramo(f, f3, f3 + 10)} t={t} />}
    </Pantalla></AbsoluteFill>
  );
};

/** Cierre: vuelve al F0; el envío ocupa el sitio del titular y al final vuelve el titular (bucle). */
export const PCierre: React.FC<P> = ({ d, pal, capa, ini }) => {
  const f = useCurrentFrame(), t = useT(ini), fin = d - 1, fT = fin - 14;
  if (capa === "dibujo") return <AbsoluteFill><PlanoF0 t={t} capa="dibujo" op={tramo(f, 0, 6)} /></AbsoluteFill>;
  const kE = tramo(f, 2, 10) * (1 - tramo(f, fT - 8, fT));
  return (
    <AbsoluteFill>
      {kE > 0 && <div style={{ position: "absolute", top: 450, left: 60, right: 60, textAlign: "center", opacity: kE, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64, lineHeight: 1.1, color: "#fff", WebkitTextStroke: "6px #050B14", paintOrder: "stroke fill" }}>Mándaselo a quien de primero<br /><span style={{ color: ROJO }}>se queda tieso</span></div>}
      <Titular a="MISMA VÍA." b="OTRO CORAZÓN." top={440} tam={104} k={tramo(f, fT, fT + 10)} />
    </AbsoluteFill>
  );
};
