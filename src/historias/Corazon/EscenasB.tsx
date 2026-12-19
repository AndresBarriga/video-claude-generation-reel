// E118 · bisagra («se entrena»), tres trucos (candados que se abren), cierre = F0.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { type P, Pantalla, Ecg, Rotulo, Numero, Candado, useRitmo, useT, tramo, sv, cl01, ROJO, VERDE, AMBAR, PICTO, CUERDA } from "./comun";
import { PlanoF0 } from "./EscenasA";

export const PBisagra: React.FC<P> = ({ d, pal, capa, ini }) => {
  const r = useRitmo(), f = useCurrentFrame(), t = useT(ini), fAv = pal("avanzados,") ?? 10, fAp = pal("aparece.") ?? Math.round(d * 0.6), fE = pal("entrena.") ?? Math.round(d * 0.85);
  const igual = sv(tramo(f, fAv, fAp + 6));
  const yR = 1230 - 300 * igual;
  if (capa === "texto") return (
    <AbsoluteFill>
      <Rotulo texto="AVANZADOS: IGUAL" top={470} k={tramo(f, fAv - 2, fAv + 8)} color={VERDE} tam={66} />
      <div style={{ position: "absolute", left: 100, top: 715, fontFamily: "Figtree", fontWeight: 800, fontSize: 38, color: VERDE }}>TOP ROPE</div>
      <div style={{ position: "absolute", left: 100, top: yR - 190, fontFamily: "Figtree", fontWeight: 800, fontSize: 38, color: igual > 0.6 ? VERDE : ROJO, opacity: 1 - sv(tramo(f, fAp - 4, fAp + 6)) }}>DE PRIMERO</div>
      <Numero texto="SE ENTRENA" top={1330} k={tramo(f, fE - 2, fE + 8)} color={VERDE} tam={130} sub="LA CABEZA · POCO A POCO" />
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill><Pantalla>
      <rect x={60} y={690} width={880} height={620} rx={30} fill="#0F1A2C" stroke="#22324D" strokeWidth={4} />
      <Ecg y={900} x0={100} x1={900} amp={90} t={t} tension={0.15} latidos={r.calma} grosor={9} />
      <Ecg y={yR} x0={100} x1={900} amp={90 + 80 * (1 - igual)} t={t} tension={0.95 - 0.8 * igual} grosor={9} />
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
/** Truco 3: técnica de chapar, repetida y alternando manos. Cinta grande; la cuerda (doblada en bucle) entra por el gatillo. */
const Chapaje: React.FC<{ k: number; f: number; per?: number }> = ({ k, f, per = 26 }) => {
  const u = (f % per) / per, n = Math.floor(f / per), izq = n % 2 === 0;
  const ap = sv(u / 0.5), gat = u < 0.45 ? 0 : u < 0.7 ? Math.sin(((u - 0.45) / 0.25) * Math.PI) : 0, dentro = u >= 0.62;
  const bx = dentro ? 540 : 330 + 175 * ap, by = dentro ? 1150 : 1260 - 90 * ap;
  const cab = (dd: string) => <><path d={dd} stroke="#050B14" strokeWidth={30} fill="none" strokeLinecap="round" /><path d={dd} stroke={CUERDA} strokeWidth={18} fill="none" strokeLinecap="round" /></>;
  return (
    <g opacity={cl01(k * 3)}>
      <rect x={60} y={660} width={880} height={780} rx={30} fill="#0F1A2C" stroke="#22324D" strokeWidth={4} />
      <circle cx={540} cy={720} r={20} fill="#AEB8C6" stroke="#050B14" strokeWidth={7} />
      <ellipse cx={540} cy={800} rx={34} ry={62} fill="none" stroke="#050B14" strokeWidth={24} /><ellipse cx={540} cy={800} rx={34} ry={62} fill="none" stroke={AMBAR} strokeWidth={12} />
      <rect x={524} y={850} width={32} height={110} rx={12} fill="#4A90E2" stroke="#050B14" strokeWidth={7} />
      <path d="M540 960 C470 960 470 1200 540 1210 C610 1200 610 1060 590 1010" stroke="#050B14" strokeWidth={26} fill="none" /><path d="M540 960 C470 960 470 1200 540 1210 C610 1200 610 1060 590 1010" stroke={AMBAR} strokeWidth={13} fill="none" />
      <g transform={`rotate(${-38 * gat} 590 1010)`}><path d="M590 1010 L555 970" stroke="#050B14" strokeWidth={24} strokeLinecap="round" /><path d="M590 1010 L555 970" stroke={AMBAR} strokeWidth={11} strokeLinecap="round" /></g>
      {cab(`M${bx - 130} 1440 L${bx - 26} ${by + 50} C${bx - 26} ${by - 22} ${bx + 26} ${by - 22} ${bx + 26} ${by + 50} L${bx - 50} 1440`)}
      <g transform={`translate(${bx + (izq ? -6 : 6)} ${by + 92}) scale(${izq ? 1 : -1} 1)`}>
        <ellipse cx={-22} cy={14} rx={44} ry={34} fill={PICTO} stroke="#050B14" strokeWidth={7} />
        <path d="M-40 -6 Q-10 -34 20 -10" stroke="#050B14" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M-40 -6 Q-10 -34 20 -10" stroke={PICTO} strokeWidth={14} fill="none" strokeLinecap="round" />
        <path d="M-60 40 L-110 120" stroke="#050B14" strokeWidth={46} strokeLinecap="round" /><path d="M-60 40 L-110 120" stroke={PICTO} strokeWidth={32} strokeLinecap="round" />
      </g>
      {u > 0.62 && u < 0.8 && <circle cx={575} cy={1000} r={40 + 120 * (u - 0.62)} fill="none" stroke="#fff" strokeWidth={6} opacity={1 - (u - 0.62) / 0.18} />}
      <text x={880} y={740} textAnchor="end" fontFamily="Bricolage Grotesque" fontWeight={800} fontSize={60} fill={VERDE}>×{n + 1}</text>
      <text x={120} y={740} fontFamily="Figtree" fontWeight={800} fontSize={36} fill={izq ? PICTO : AMBAR}>{izq ? "MANO IZQ." : "MANO DCHA."}</text>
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
      {n === 1 && <div style={{ position: "absolute", top: 1270, left: 90, right: 150, textAlign: "center", fontFamily: "Figtree", fontWeight: 700, fontSize: 42, lineHeight: 1.25, color: "#D5DCE6", opacity: tramo(f, fG + 12, fG + 22) }}>Si la vía no te exige, la cabeza solo tiene que aprender lo nuevo: chapar, confiar y caer.</div>}
      {n === 2 && <Rotulo texto="ANTES, EN TOP ROPE" top={1470} k={tramo(f, fAn - 2, fAn + 8)} color={VERDE} tam={50} />}
      {n === 3 && <Rotulo texto="EL QUE CASI NADIE HACE" top={1470} k={tramo(f, fN - 2, fN + 8) * (f < fS - 2 ? 1 : 0)} color={AMBAR} tam={46} />}
      {n === 3 && <Rotulo texto="EN EL SUELO · CON LAS DOS MANOS" top={1470} k={tramo(f, fS - 2, fS + 8)} color={VERDE} tam={46} />}
    </AbsoluteFill>
  );
  return (
    <AbsoluteFill><Pantalla>
      {[0, 1, 2].map((i) => <Candado key={i} x={420 + i * 120} y={600} s={0.55} abierto={tramo(f, [f1, f2, f3][i] + 2, [f1, f2, f3][i] + 10)} />)}
      {n === 2 && <Croquis k={tramo(f, f2, f2 + 10)} marca={sv(tramo(f, fCh - 6, fCh + 14))} />}
      {n === 3 && <Chapaje k={tramo(f, f3, f3 + 10)} f={Math.max(0, f - f3 - 6)} />}
    </Pantalla></AbsoluteFill>
  );
};

/** Cierre: vuelve al F0; el envío ocupa el sitio del titular y al final vuelve el titular (bucle). */
export const PCierre: React.FC<P> = ({ d, capa, ini }) => {
  const f = useCurrentFrame(), t = useT(ini), fin = d - 1, fT = fin - 14;
  if (capa === "dibujo") return <AbsoluteFill><PlanoF0 t={t} capa="dibujo" op={tramo(f, 0, 6)} /></AbsoluteFill>;
  const kE = tramo(f, 2, 10) * (1 - tramo(f, fT - 8, fT));
  return (
    <AbsoluteFill>
      <PlanoF0 t={t} capa="texto" titulo={tramo(f, fT, fT + 10)} op={tramo(f, 0, 6)} />
      {kE > 0 && <div style={{ position: "absolute", top: 450, left: 60, right: 60, textAlign: "center", opacity: kE, fontFamily: "Bricolage Grotesque", fontWeight: 800, fontSize: 64, lineHeight: 1.1, color: "#fff", WebkitTextStroke: "6px #050B14", paintOrder: "stroke fill" }}>Mándaselo a quien de primero<br /><span style={{ color: ROJO }}>se queda tieso</span></div>}
    </AbsoluteFill>
  );
};
